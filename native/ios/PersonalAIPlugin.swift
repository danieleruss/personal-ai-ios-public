import Capacitor
import AVFoundation
import Speech
import Vision
import ImageIO
import CoreImage
import PDFKit
import UIKit
import CoreLocation
import MapKit
import UserNotifications
import WidgetKit
import AppIntents
import EventKit
#if canImport(AlarmKit)
import AlarmKit
import SwiftUI
#endif

private struct PersonalAIGeofenceRecord: Codable {
    let id: String
    let latitude: Double
    let longitude: Double
    let radius: Double
    let place: String
    let title: String
    let channel: String
    let taskIds: [String]?
    let alarmTaskIds: [String]?
    let direction: String?
    var isExitBoundary: Bool { direction == "exit" }
    var regionIdentifier: String { "personalai-" + id.replacingOccurrences(of: "[^A-Za-z0-9-]", with: "-", options: .regularExpression) }
}

private let personalAIMaxMonitoredRegions = 20

private enum PersonalAIAlarmCompletionStore {
    private static let lock = NSLock()
    private static func url() throws -> URL {
        try FileManager.default.url(for: .applicationSupportDirectory, in: .userDomainMask, appropriateFor: nil, create: true)
            .appendingPathComponent("personal-ai-alarm-completions.json")
    }
    static func append(_ ids: [String]) throws {
        lock.lock(); defer { lock.unlock() }
        let file = try url()
        var pending = Set<String>()
        if let data = try? Data(contentsOf: file), let stored = try? JSONDecoder().decode([String].self, from: data) { pending.formUnion(stored) }
        pending.formUnion(ids.filter { !$0.isEmpty })
        let data = try JSONEncoder().encode(pending.sorted())
        try data.write(to: file, options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication])
    }
    static func pending() throws -> [String] {
        lock.lock(); defer { lock.unlock() }
        let file = try url()
        guard let data = try? Data(contentsOf: file) else { return [] }
        return try JSONDecoder().decode([String].self, from: data)
    }
    static func acknowledge(_ ids: [String]) throws {
        lock.lock(); defer { lock.unlock() }
        let file = try url()
        guard let data = try? Data(contentsOf: file) else { return }
        let pending = Set(try JSONDecoder().decode([String].self, from: data))
        let remaining = pending.subtracting(ids)
        if remaining.isEmpty { try FileManager.default.removeItem(at: file) }
        else { try JSONEncoder().encode(remaining.sorted()).write(to: file, options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication]) }
    }
}

@objc(PersonalAIPlugin)
public class PersonalAIPlugin: CAPPlugin, CAPBridgedPlugin, AVSpeechSynthesizerDelegate, UIImagePickerControllerDelegate, UINavigationControllerDelegate, CLLocationManagerDelegate {
    public let identifier = "PersonalAIPlugin"
    public let jsName = "PersonalAI"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "startListening", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stopListening", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "speak", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stopSpeaking", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "recognizeImage", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "recognizePDF", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "takePhoto", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "requestLocationPermission", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "currentLocation", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "searchPlaces", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "syncGeofences", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "appleSyncPermission", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "readAppleItems", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "writeAppleItems", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "consumeAlarmCompletions", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "ackAlarmCompletions", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "pendingWidgetCompletions", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "ackWidgetCompletions", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "saveState", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "markReady", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "alarmPermission", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "testAlarm", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "syncAlarms", returnType: CAPPluginReturnPromise)
    ]

    private var engine: AVAudioEngine?
    private var request: SFSpeechAudioBufferRecognitionRequest?
    private var recognitionTask: SFSpeechRecognitionTask?
    private var recognizer: SFSpeechRecognizer?
    private var session: String?
    private var tapInstalled = false
    private var silenceTimer: DispatchWorkItem?
    private var finishTimer: DispatchWorkItem?
    private var cancelledSessions = Set<String>()
    private var pendingSessions = Set<String>()
    private var lifecycleObservers: [NSObjectProtocol] = []
    @MainActor private lazy var appleEventStore = PersonalAIEventStore()

    @objc func appleSyncPermission(_ call: CAPPluginCall) {
        Task { @MainActor in
            do {
                let status = try await appleEventStore.permission(for: call.getString("kind") ?? "", request: call.getBool("request") ?? false)
                call.resolve(["status": status])
            } catch { call.reject(error.localizedDescription) }
        }
    }

    @objc func readAppleItems(_ call: CAPPluginCall) {
        Task { @MainActor in
            do {
                let result = try await appleEventStore.read(kind: call.getString("kind") ?? "", known: call.getArray("known", String.self) ?? [])
                call.resolve(result)
            } catch { call.reject(error.localizedDescription) }
        }
    }

    @objc func writeAppleItems(_ call: CAPPluginCall) {
        Task { @MainActor in
            do {
                let items = try appleEventStore.write(kind: call.getString("kind") ?? "", scope: call.getString("scope") ?? "",
                    operations: call.getArray("operations", JSObject.self) ?? [], zone: call.getString("zone") ?? "Europe/Rome")
                call.resolve(["items": items])
            } catch { call.reject(error.localizedDescription) }
        }
    }
    private let synthesizer = AVSpeechSynthesizer()
    private var speechCalls: [ObjectIdentifier: CAPPluginCall] = [:]
    private var photoCall: CAPPluginCall?
    private var locationManager: CLLocationManager?
    private var locationCalls: [CAPPluginCall] = []
    private var currentLocationCalls: [CAPPluginCall] = []
    private var geofenceRecords: [String: PersonalAIGeofenceRecord] = [:]

    private var geofenceURL: URL? {
        try? FileManager.default.url(for: .applicationSupportDirectory, in: .userDomainMask, appropriateFor: nil, create: true)
            .appendingPathComponent("personal-ai-geofences.json")
    }

    private func locationAuthorizationName(_ status: CLAuthorizationStatus) -> String {
        switch status {
        case .authorizedAlways: return "always"
        case .authorizedWhenInUse: return "whenInUse"
        case .denied: return "denied"
        case .restricted: return "restricted"
        case .notDetermined: return "notDetermined"
        @unknown default: return "unknown"
        }
    }

    private func restoreGeofences() {
        guard let url = geofenceURL, let data = try? Data(contentsOf: url), let records = try? JSONDecoder().decode([PersonalAIGeofenceRecord].self, from: data) else { return }
        geofenceRecords = Dictionary(uniqueKeysWithValues: records.filter { $0.channel == "alarm" || $0.channel == "both" }.map { ($0.id, $0) })
        DispatchQueue.main.async { self.registerStoredGeofences() }
    }

    private func saveGeofences() {
        guard let url = geofenceURL, let data = try? JSONEncoder().encode(Array(geofenceRecords.values)) else { return }
        // The OS may relaunch the app for a region event while the phone is
        // locked. Keep geofence metadata protected at rest but readable after
        // the first unlock of the current boot.
        try? data.write(to: url, options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication])
    }

    @discardableResult private func registerStoredGeofences() -> Set<String> {
        guard let manager = locationManager, manager.authorizationStatus == .authorizedAlways else { return [] }
        guard CLLocationManager.isMonitoringAvailable(for: CLCircularRegion.self), manager.maximumRegionMonitoringDistance > 0 else { return [] }
        let desired = Array(geofenceRecords.values.sorted { $0.id < $1.id }.prefix(personalAIMaxMonitoredRegions))
        let desiredIds = Set<String>(desired.map { $0.regionIdentifier })
        for region in manager.monitoredRegions where region.identifier.hasPrefix("personalai-") && !desiredIds.contains(region.identifier) {
            manager.stopMonitoring(for: region)
        }
        for record in desired {
            let center = CLLocationCoordinate2D(latitude: record.latitude, longitude: record.longitude)
            let radius = min(max(100, record.radius), manager.maximumRegionMonitoringDistance)
            if let current = manager.monitoredRegions.first(where: { $0.identifier == record.regionIdentifier }) as? CLCircularRegion {
                if current.center.latitude == center.latitude && current.center.longitude == center.longitude && current.radius == radius { continue }
                manager.stopMonitoring(for: current)
            }
            let region = CLCircularRegion(center: center, radius: radius, identifier: record.regionIdentifier)
            region.notifyOnEntry = !record.isExitBoundary
            region.notifyOnExit = record.isExitBoundary
            manager.startMonitoring(for: region)
        }
        let monitored = Set(manager.monitoredRegions.map(\.identifier))
        return Set(desired.filter { monitored.contains($0.regionIdentifier) }.map(\.id))
    }

    @objc func currentLocation(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard let manager = self.locationManager, [.authorizedAlways, .authorizedWhenInUse].contains(manager.authorizationStatus) else {
                call.reject("Consenti la posizione nelle impostazioni di iPhone.", "LOCATION_PERMISSION"); return
            }
            self.currentLocationCalls.append(call)
            if self.currentLocationCalls.count == 1 { manager.requestLocation() }
            DispatchQueue.main.asyncAfter(deadline: .now() + 12) {
                if let index = self.currentLocationCalls.firstIndex(where: { $0 === call }) {
                    self.currentLocationCalls.remove(at: index).reject("Posizione non disponibile. Riprova all’aperto.", "LOCATION_TIMEOUT")
                }
            }
        }
    }

    public func locationManager(_ manager: CLLocationManager, didUpdateLocations locations: [CLLocation]) {
        guard let location = locations.last else { return }
        let pending = currentLocationCalls
        currentLocationCalls.removeAll()
        pending.forEach { $0.resolve(["latitude": location.coordinate.latitude, "longitude": location.coordinate.longitude]) }
    }

    public func locationManager(_ manager: CLLocationManager, didFailWithError error: Error) {
        let pending = currentLocationCalls
        currentLocationCalls.removeAll()
        pending.forEach { $0.reject(error.localizedDescription, "LOCATION_UNAVAILABLE") }
    }

    @objc func searchPlaces(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            let query = (call.getString("query") ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
            let center: CLLocationCoordinate2D? = call.getDouble("latitude").flatMap { latitude in
                call.getDouble("longitude").map { CLLocationCoordinate2D(latitude: latitude, longitude: $0) }
            }
            let search: MKLocalSearch
            if query.isEmpty, let center, CLLocationCoordinate2DIsValid(center) {
                search = MKLocalSearch(request: MKLocalPointsOfInterestRequest(center: center, radius: 3000))
            } else if !query.isEmpty {
                let request = MKLocalSearch.Request()
                request.naturalLanguageQuery = query
                if let center, CLLocationCoordinate2DIsValid(center) {
                    request.region = MKCoordinateRegion(center: center, latitudinalMeters: 12000, longitudinalMeters: 12000)
                }
                search = MKLocalSearch(request: request)
            } else {
                call.resolve(["features": []]); return
            }
            search.start { response, error in
                if let error, (error as? MKError)?.code != .placemarkNotFound {
                    call.reject(error.localizedDescription, "PLACE_SEARCH"); return
                }
                var results: [JSObject] = []
                for item in (response?.mapItems ?? []).prefix(10) {
                    let point = item.placemark.coordinate
                    let address = [item.placemark.thoroughfare, item.placemark.subThoroughfare, item.placemark.postalCode, item.placemark.locality].compactMap { $0 }.joined(separator: " ")
                    results.append(["geometry": ["coordinates": [point.longitude, point.latitude]], "properties": ["name": item.name ?? "Luogo", "address": address]])
                }
                call.resolve(["features": results])
            }
        }
    }

    private func geofenceContent(_ record: PersonalAIGeofenceRecord) -> UNMutableNotificationContent {
        let content = UNMutableNotificationContent()
        content.title = record.isExitBoundary ? "Stai uscendo da \(record.place)" : "Sei vicino a \(record.place)"
        content.body = record.title
        content.sound = .default
        content.userInfo = ["personalAIId": record.id, "kind": "location-reminder"]
        return content
    }

    private func deliverGeofenceNotification(_ record: PersonalAIGeofenceRecord) {
        UNUserNotificationCenter.current().add(UNNotificationRequest(identifier: "personalai-location-\(record.id)-\(UUID().uuidString)", content: geofenceContent(record), trigger: nil))
    }

    @objc func requestLocationPermission(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard CLLocationManager.locationServicesEnabled() else { call.resolve(["authorization": "disabled"]); return }
            guard let manager = self.locationManager else { call.reject("Servizio di posizione non pronto."); return }
            let always = call.getBool("always") ?? false
            if manager.authorizationStatus == .notDetermined || (always && manager.authorizationStatus == .authorizedWhenInUse) {
                self.locationCalls.append(call)
                if always { manager.requestAlwaysAuthorization() }
                else { manager.requestWhenInUseAuthorization() }
                DispatchQueue.main.asyncAfter(deadline: .now() + (always ? 45 : 30)) {
                    if let index = self.locationCalls.firstIndex(where: { $0 === call }) {
                        self.locationCalls.remove(at: index).resolve(["authorization": self.locationAuthorizationName(manager.authorizationStatus)])
                    }
                }
            } else {
                call.resolve(["authorization": self.locationAuthorizationName(manager.authorizationStatus)])
            }
        }
    }

    @objc func syncGeofences(_ call: CAPPluginCall) {
        Task { @MainActor in
            let enabled = call.getBool("enabled") ?? false
            let values = call.getArray("geofences", JSObject.self) ?? []
            let records: [PersonalAIGeofenceRecord] = enabled ? Array(values.prefix(personalAIMaxMonitoredRegions)).compactMap { item in
                    guard let id = item["id"] as? String,
                          let latitude = item["latitude"] as? Double,
                          let longitude = item["longitude"] as? Double,
                          latitude.isFinite, longitude.isFinite,
                          (-90...90).contains(latitude), (-180...180).contains(longitude) else { return nil }
                    let record = PersonalAIGeofenceRecord(id: id, latitude: latitude, longitude: longitude, radius: max(100, item["radiusMeters"] as? Double ?? 250), place: item["place"] as? String ?? "luogo salvato", title: item["title"] as? String ?? "Hai un promemoria", channel: item["channel"] as? String ?? "push", taskIds: item["taskIds"] as? [String] ?? [], alarmTaskIds: item["alarmTaskIds"] as? [String] ?? [], direction: item["direction"] as? String ?? "enter")
                    return record
            } : []
            self.geofenceRecords = Dictionary(records.filter { $0.channel == "alarm" || $0.channel == "both" }.map { ($0.id, $0) }, uniquingKeysWith: { first, _ in first })
            self.saveGeofences()
            guard let manager = self.locationManager else { call.reject("Servizio di posizione non pronto."); return }
            let maximum = manager.maximumRegionMonitoringDistance
            guard CLLocationManager.isMonitoringAvailable(for: CLCircularRegion.self), maximum >= 100 else {
                call.resolve(["authorization": self.locationAuthorizationName(manager.authorizationStatus), "registered": 0, "limit": personalAIMaxMonitoredRegions, "supported": false, "maximumRadiusMeters": 0])
                return
            }
            let status = manager.authorizationStatus
            let registeredAlarmIds: Set<String>
            if status == .authorizedAlways {
                registeredAlarmIds = self.registerStoredGeofences()
            } else {
                registeredAlarmIds = []
                for region in manager.monitoredRegions where region.identifier.hasPrefix("personalai-") { manager.stopMonitoring(for: region) }
            }
            let center = UNUserNotificationCenter.current()
            let prefix = "personalai-place-"
            let pending = await center.pendingNotificationRequests().filter { $0.identifier.hasPrefix(prefix) }
            let settings = await center.notificationSettings()
            let canNotify = [.authorized, .provisional].contains(settings.authorizationStatus)
            // iOS background location alerts need Always authorization. Do not
            // report a When-In-Use registration as reliable while the app is closed.
            let push = canNotify && status == .authorizedAlways ? records.filter { $0.channel == "push" || $0.channel == "both" } : []
            let desiredIds = Set(push.map { prefix + $0.regionIdentifier })
            center.removePendingNotificationRequests(withIdentifiers: pending.filter { !desiredIds.contains($0.identifier) }.map { $0.identifier })
            var registeredIds = Set<String>()
            registeredIds.formUnion(registeredAlarmIds)
            for record in push {
                let identifier = prefix + record.regionIdentifier
                let coordinate = CLLocationCoordinate2D(latitude: record.latitude, longitude: record.longitude)
                let radius = min(max(100, record.radius), maximum)
                if let old = pending.first(where: { $0.identifier == identifier }),
                   let oldRegion = (old.trigger as? UNLocationNotificationTrigger)?.region as? CLCircularRegion,
                   oldRegion.center.latitude == coordinate.latitude, oldRegion.center.longitude == coordinate.longitude,
                   oldRegion.radius == radius, oldRegion.notifyOnEntry == !record.isExitBoundary,
                   oldRegion.notifyOnExit == record.isExitBoundary, old.content.body == record.title,
                   old.content.title == (record.isExitBoundary ? "Stai uscendo da \(record.place)" : "Sei vicino a \(record.place)") {
                    registeredIds.insert(record.id)
                    continue
                }
                center.removePendingNotificationRequests(withIdentifiers: [identifier])
                let region = CLCircularRegion(center: coordinate, radius: radius, identifier: identifier)
                region.notifyOnEntry = !record.isExitBoundary
                region.notifyOnExit = record.isExitBoundary
                let trigger = UNLocationNotificationTrigger(region: region, repeats: true)
                do {
                    try await center.add(UNNotificationRequest(identifier: identifier, content: self.geofenceContent(record), trigger: trigger))
                    registeredIds.insert(record.id)
                } catch {
                    self.notifyListeners("locationReminderError", data: ["message": error.localizedDescription])
                }
            }
            call.resolve(["authorization": self.locationAuthorizationName(status), "registered": registeredIds.count, "limit": personalAIMaxMonitoredRegions, "supported": true, "maximumRadiusMeters": maximum])
        }
    }

    @objc func consumeAlarmCompletions(_ call: CAPPluginCall) {
        do { call.resolve(["taskIds": try PersonalAIAlarmCompletionStore.pending()]) }
        catch { call.reject(error.localizedDescription, "ALARM_COMPLETION_READ") }
    }

    @objc func ackAlarmCompletions(_ call: CAPPluginCall) {
        do { try PersonalAIAlarmCompletionStore.acknowledge(call.getArray("taskIds", String.self) ?? []); call.resolve() }
        catch { call.reject(error.localizedDescription, "ALARM_COMPLETION_ACK") }
    }

    @objc func pendingWidgetCompletions(_ call: CAPPluginCall) {
        let defaults = PersonalAIAppGroup.defaults
        let ids = defaults?.stringArray(forKey: "personalAI.widget.pendingCompletions") ?? []
        call.resolve(["taskIds": ids])
    }

    @objc func ackWidgetCompletions(_ call: CAPPluginCall) {
        let defaults = PersonalAIAppGroup.defaults
        let completed = Set(call.getArray("taskIds", String.self) ?? [])
        let pending = defaults?.stringArray(forKey: "personalAI.widget.pendingCompletions") ?? []
        defaults?.set(pending.filter { !completed.contains($0) }, forKey: "personalAI.widget.pendingCompletions")
        call.resolve()
    }

    public func locationManagerDidChangeAuthorization(_ manager: CLLocationManager) {
        let status = locationAuthorizationName(manager.authorizationStatus)
        let pending = locationCalls.filter { !(($0.getBool("always") ?? false) && manager.authorizationStatus == .authorizedWhenInUse) }
        locationCalls.removeAll { call in pending.contains(where: { $0 === call }) }
        pending.forEach { $0.resolve(["authorization": status]) }
        if manager.authorizationStatus == .authorizedAlways { registerStoredGeofences() }
    }

    public func locationManager(_ manager: CLLocationManager, didEnterRegion region: CLRegion) {
        guard let record = geofenceRecords.values.first(where: { $0.regionIdentifier == region.identifier }), !record.isExitBoundary else { return }
        deliverLocationAlarm(record)
    }

    public func locationManager(_ manager: CLLocationManager, didExitRegion region: CLRegion) {
        guard let record = geofenceRecords.values.first(where: { $0.regionIdentifier == region.identifier }), record.isExitBoundary else { return }
        deliverLocationAlarm(record)
    }

    public func locationManager(_ manager: CLLocationManager, didStartMonitoringFor region: CLRegion) {
        // Ask for the initial state once for a new arrival boundary. This also
        // handles a reminder created while the user is already inside its radius.
        if geofenceRecords.values.contains(where: { $0.regionIdentifier == region.identifier && !$0.isExitBoundary }) {
            manager.requestState(for: region)
        }
    }

    public func locationManager(_ manager: CLLocationManager, didDetermineState state: CLRegionState, for region: CLRegion) {
        guard state == .inside,
              let record = geofenceRecords.values.first(where: { $0.regionIdentifier == region.identifier }),
              !record.isExitBoundary else { return }
        deliverLocationAlarm(record)
    }

    private func deliverLocationAlarm(_ record: PersonalAIGeofenceRecord) {
        Task { @MainActor in
            #if canImport(AlarmKit)
            if (record.channel == "alarm" || record.channel == "both"), #available(iOS 26.0, *) {
                do {
                    try await PersonalAIAlarmService.shared.ringOnArrival(title: record.title, taskIds: record.alarmTaskIds ?? [], locationBased: true)
                    return
                } catch {
                    self.notifyListeners("locationReminderError", data: ["message": error.localizedDescription])
                }
            }
            #endif
            if record.channel == "alarm" { self.deliverGeofenceNotification(record) }
        }
        notifyListeners("locationReminder", data: ["id": record.id, "place": record.place, "title": record.title])
    }

    public func locationManager(_ manager: CLLocationManager, monitoringDidFailFor region: CLRegion?, withError error: Error) {
        notifyListeners("locationReminderError", data: ["message": error.localizedDescription])
    }

    override public func load() {
        lifecycleObservers.append(NotificationCenter.default.addObserver(forName: .EKEventStoreChanged, object: nil, queue: .main) { [weak self] _ in
            self?.notifyListeners("appleDataChanged", data: [:])
        })
        lifecycleObservers.append(NotificationCenter.default.addObserver(forName: UIApplication.didBecomeActiveNotification, object: nil, queue: .main) { [weak self] _ in
            self?.notifyListeners("appleDataChanged", data: [:])
        })
        let manager = CLLocationManager()
        manager.delegate = self
        locationManager = manager
        restoreGeofences()
        lifecycleObservers.append(NotificationCenter.default.addObserver(forName: UIApplication.didEnterBackgroundNotification, object: nil, queue: .main) { [weak self] _ in
            guard let self = self else { return }
            self.cancelSpeech()
            if let token = self.session {
                self.notifyListeners("speechEvent", data: ["session": token, "type": "error", "error": "interrupted"])
                self.finishSession(token)
            }
        })
        lifecycleObservers.append(NotificationCenter.default.addObserver(forName: AVAudioSession.interruptionNotification, object: nil, queue: .main) { [weak self] notification in
            guard let self = self, let type = notification.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt, type == AVAudioSession.InterruptionType.began.rawValue else { return }
            self.cancelSpeech()
            if let token = self.session {
                self.notifyListeners("speechEvent", data: ["session": token, "type": "error", "error": "interrupted"])
                self.finishSession(token)
            }
        })
    }

    @objc func takePhoto(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard UIImagePickerController.isSourceTypeAvailable(.camera) else {
                call.reject("La fotocamera non è disponibile su questo dispositivo.", "CAMERA_UNAVAILABLE"); return
            }
            guard self.photoCall == nil, let presenter = self.bridge?.viewController else {
                call.reject("La fotocamera è già in uso o la schermata non è pronta.", "CAMERA_BUSY"); return
            }
            let picker = UIImagePickerController()
            picker.sourceType = .camera
            picker.cameraCaptureMode = .photo
            picker.mediaTypes = ["public.image"]
            picker.allowsEditing = false
            picker.delegate = self
            self.photoCall = call
            presenter.present(picker, animated: true)
        }
    }

    public func imagePickerController(_ picker: UIImagePickerController, didFinishPickingMediaWithInfo info: [UIImagePickerController.InfoKey: Any]) {
        let call = photoCall
        photoCall = nil
        picker.dismiss(animated: true) {
            guard let image = info[.originalImage] as? UIImage, let data = image.jpegData(compressionQuality: 0.9) else {
                call?.reject("Non riesco a leggere la foto scattata.", "CAMERA_IMAGE_INVALID"); return
            }
            call?.resolve(["cancelled": false, "base64": data.base64EncodedString(), "mimeType": "image/jpeg", "fileName": "PersonalAI-\(UUID().uuidString).jpg"])
        }
    }

    public func imagePickerControllerDidCancel(_ picker: UIImagePickerController) {
        let call = photoCall
        photoCall = nil
        picker.dismiss(animated: true) { call?.resolve(["cancelled": true]) }
    }

    @objc func startListening(_ call: CAPPluginCall) {
        let token = call.getString("session") ?? UUID().uuidString
        let language = call.getString("language") ?? "it-IT"
        let continuous = call.getBool("continuous") ?? false
        DispatchQueue.main.async { self.pendingSessions.insert(token) }
        SFSpeechRecognizer.requestAuthorization { status in
            guard status == .authorized else {
                DispatchQueue.main.async { self.pendingSessions.remove(token); self.cancelledSessions.remove(token) }
                call.reject("Consenti il riconoscimento vocale nelle impostazioni iPhone.", "PERMISSION_DENIED")
                return
            }
            AVAudioSession.sharedInstance().requestRecordPermission { allowed in
                DispatchQueue.main.async {
                    self.pendingSessions.remove(token)
                    guard allowed else { call.reject("Consenti il microfono.", "PERMISSION_DENIED"); return }
                    if self.cancelledSessions.remove(token) != nil { call.resolve(["started": false]); return }
                    guard self.session == nil else { call.reject("Microfono già in uso.", "BUSY"); return }
                    guard let recognizer = SFSpeechRecognizer(locale: Locale(identifier: language)), recognizer.isAvailable else {
                        call.reject("Riconoscimento italiano non disponibile.", "UNAVAILABLE"); return
                    }
                    do {
                        self.cancelSpeech()
                        let audioSession = AVAudioSession.sharedInstance()
                        try audioSession.setCategory(.playAndRecord, mode: .measurement, options: [.defaultToSpeaker, .allowBluetooth])
                        try audioSession.setActive(true)
                        let engine = AVAudioEngine()
                        let request = SFSpeechAudioBufferRecognitionRequest()
                        request.shouldReportPartialResults = true
                        if recognizer.supportsOnDeviceRecognition { request.requiresOnDeviceRecognition = true }
                        let input = engine.inputNode
                        let format = input.outputFormat(forBus: 0)
                        guard format.sampleRate > 0 && format.channelCount > 0 else { throw NSError(domain: "PersonalAI", code: 1, userInfo: [NSLocalizedDescriptionKey: "Microfono non disponibile."]) }
                        self.engine = engine
                        self.request = request
                        self.recognizer = recognizer
                        self.session = token
                        input.installTap(onBus: 0, bufferSize: 1024, format: format) { buffer, _ in request.append(buffer) }
                        self.tapInstalled = true
                        self.recognitionTask = recognizer.recognitionTask(with: request) { result, error in
                            DispatchQueue.main.async {
                                guard self.session == token else { return }
                                if let result = result {
                                    self.notifyListeners("speechEvent", data: ["session": token, "type": "result", "text": result.bestTranscription.formattedString, "final": result.isFinal])
                                    if result.isFinal { self.finishSession(token); return }
                                    if !continuous {
                                        self.silenceTimer?.cancel()
                                        let timer = DispatchWorkItem { self.stopCapture(token) }
                                        self.silenceTimer = timer
                                        DispatchQueue.main.asyncAfter(deadline: .now() + 1.3, execute: timer)
                                    }
                                }
                                if error != nil {
                                    self.notifyListeners("speechEvent", data: ["session": token, "type": "error", "error": "no-speech"])
                                    self.finishSession(token)
                                }
                            }
                        }
                        engine.prepare()
                        try engine.start()
                        call.resolve(["started": true])
                    } catch {
                        self.finishSession(token)
                        call.reject(error.localizedDescription, "AUDIO_ERROR")
                    }
                }
            }
        }
    }

    @objc func stopListening(_ call: CAPPluginCall) {
        let token = call.getString("session") ?? ""
        DispatchQueue.main.async {
            if self.session == token { self.stopCapture(token) }
            else if self.pendingSessions.contains(token) { self.cancelledSessions.insert(token) }
            call.resolve()
        }
    }

    private func stopCapture(_ token: String) {
        guard session == token else { return }
        silenceTimer?.cancel()
        engine?.stop()
        if tapInstalled { engine?.inputNode.removeTap(onBus: 0); tapInstalled = false }
        request?.endAudio()
        finishTimer?.cancel()
        let timer = DispatchWorkItem { self.finishSession(token) }
        finishTimer = timer
        DispatchQueue.main.asyncAfter(deadline: .now() + 1.5, execute: timer)
    }

    private func finishSession(_ token: String) {
        guard session == token else { return }
        session = nil
        silenceTimer?.cancel()
        finishTimer?.cancel()
        engine?.stop()
        if tapInstalled { engine?.inputNode.removeTap(onBus: 0); tapInstalled = false }
        request?.endAudio()
        recognitionTask?.cancel()
        recognitionTask = nil
        request = nil
        engine = nil
        recognizer = nil
        try? AVAudioSession.sharedInstance().setActive(false, options: .notifyOthersOnDeactivation)
        notifyListeners("speechEvent", data: ["session": token, "type": "end"])
    }

    private func cancelSpeech() {
        for call in speechCalls.values { call.resolve(["cancelled": true]) }
        speechCalls.removeAll()
        synthesizer.stopSpeaking(at: .immediate)
    }

    private func preferredItalianSpeechVoice(language: String) -> AVSpeechSynthesisVoice? {
        let allVoices = AVSpeechSynthesisVoice.speechVoices()
        let exactMatches = allVoices.filter { $0.language.caseInsensitiveCompare(language) == .orderedSame }
        let italianVoices = exactMatches.isEmpty
            ? allVoices.filter { $0.language.lowercased().hasPrefix("it-") }
            : exactMatches
        return italianVoices.sorted { left, right in
            if left.quality.rawValue != right.quality.rawValue {
                return left.quality.rawValue > right.quality.rawValue
            }
            func naturalVoiceScore(_ voice: AVSpeechSynthesisVoice) -> Int {
                let details = "\(voice.name) \(voice.identifier)".lowercased()
                return (details.contains("siri") ? 8 : 0)
                    + (details.range(of: "natural|neural|premium|enhanced", options: .regularExpression) != nil ? 4 : 0)
                    + (details.range(of: "alice|lucia|federica", options: .regularExpression) != nil ? 2 : 0)
            }
            return naturalVoiceScore(left) > naturalVoiceScore(right)
        }.first ?? AVSpeechSynthesisVoice(language: language)
    }

    @objc func speak(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.cancelSpeech()
            let utterance = AVSpeechUtterance(string: call.getString("text") ?? "")
            let language = call.getString("language") ?? "it-IT"
            utterance.voice = self.preferredItalianSpeechVoice(language: language)
            utterance.rate = AVSpeechUtteranceDefaultSpeechRate * 0.92
            utterance.pitchMultiplier = 1.02
            self.synthesizer.delegate = self
            self.speechCalls[ObjectIdentifier(utterance)] = call
            do {
                try AVAudioSession.sharedInstance().setCategory(.playback, mode: .spokenAudio, options: [.duckOthers])
                try AVAudioSession.sharedInstance().setActive(true)
                self.synthesizer.speak(utterance)
            } catch {
                self.speechCalls.removeValue(forKey: ObjectIdentifier(utterance))
                call.reject(error.localizedDescription)
            }
        }
    }

    @objc func stopSpeaking(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.cancelSpeech()
            if self.session == nil { try? AVAudioSession.sharedInstance().setActive(false, options: .notifyOthersOnDeactivation) }
            call.resolve()
        }
    }
    public func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didFinish utterance: AVSpeechUtterance) {
        speechCalls.removeValue(forKey: ObjectIdentifier(utterance))?.resolve(["cancelled": false])
        if speechCalls.isEmpty && session == nil { try? AVAudioSession.sharedInstance().setActive(false, options: .notifyOthersOnDeactivation) }
    }
    public func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didCancel utterance: AVSpeechUtterance) {
        speechCalls.removeValue(forKey: ObjectIdentifier(utterance))?.resolve(["cancelled": true])
    }

    @objc func recognizeImage(_ call: CAPPluginCall) {
        guard let encoded = call.getString("data"), let data = Data(base64Encoded: encoded) else { call.reject("Immagine non leggibile."); return }
        DispatchQueue.global(qos: .userInitiated).async {
            do {
                let source = CGImageSourceCreateWithData(data as CFData, nil)
                let properties = source.flatMap { CGImageSourceCopyPropertiesAtIndex($0, 0, nil) as? [CFString: Any] }
                let raw = (properties?[kCGImagePropertyOrientation] as? NSNumber)?.uint32Value ?? 1
                let orientation = CGImagePropertyOrientation(rawValue: raw) ?? .up
                let customWords = ["POLIZZA", "CONTRAENTE", "TARGA", "SCADENZA", "SCADE", "DECORRENZA", "ASSICURAZIONE", "ASSICURATIVO", "VERTI", "MOTOPLATINUM", "YAMAHA", "LIBRETTO", "CARTA", "CIRCOLAZIONE", "CODICE FISCALE"]
                func recognize(_ handler: VNImageRequestHandler, correction: Bool) throws -> ([VNRecognizedTextObservation], Double, Double) {
                    let request = VNRecognizeTextRequest()
                    request.recognitionLevel = .accurate
                    request.usesLanguageCorrection = correction
                    request.minimumTextHeight = 0.004
                    request.customWords = customWords
                    let supported = try request.supportedRecognitionLanguages()
                    request.recognitionLanguages = ["it-IT", "en-US"].filter { supported.contains($0) }
                    try handler.perform([request])
                    let observations = request.results ?? []
                    let recognized = observations.compactMap { $0.topCandidates(1).first }
                    let confidence = recognized.isEmpty ? 0 : recognized.reduce(0.0) { $0 + Double($1.confidence) * 100 } / Double(recognized.count)
                    let text = recognized.map(\.string).joined(separator: "\n").uppercased()
                    let labelPattern = try NSRegularExpression(pattern: "POLIZZA|CONTRAENTE|TARGA|SCAD|DECOR|VALID|ASSICUR|PREMIO|YAMAHA|MOTOPLATINUM|CODICE FISCALE")
                    let datePattern = try NSRegularExpression(pattern: "\\b\\d{1,2}[./ -]\\d{1,2}[./ -](?:19|20|21)\\d{2}\\b")
                    let range = NSRange(text.startIndex..<text.endIndex, in: text)
                    let labels = labelPattern.numberOfMatches(in: text, range: range)
                    let dates = datePattern.numberOfMatches(in: text, range: range)
                    let coverage = min(10, Double(text.count) / 50.0)
                    let quality = confidence + Double(min(labels, 10)) * 3 + Double(min(dates, 6)) * 4 + coverage
                    return (observations, confidence, quality)
                }
                var variants: [( [VNRecognizedTextObservation], Double, Double)] = []
                variants.append(try recognize(VNImageRequestHandler(data: data, orientation: orientation, options: [:]), correction: false))
                variants.append(try recognize(VNImageRequestHandler(data: data, orientation: orientation, options: [:]), correction: true))
                if let cg = source.flatMap({ CGImageSourceCreateImageAtIndex($0, 0, nil) }) {
                    let oriented = CIImage(cgImage: cg).oriented(forExifOrientation: Int32(raw))
                    let enhanced = oriented.applyingFilter("CIColorControls", parameters: [kCIInputContrastKey: 1.32, kCIInputSaturationKey: 0.0, kCIInputBrightnessKey: 0.015]).applyingFilter("CISharpenLuminance", parameters: [kCIInputSharpnessKey: 0.55])
                    if let enhancedCG = CIContext().createCGImage(enhanced, from: enhanced.extent) {
                        variants.append(try recognize(VNImageRequestHandler(cgImage: enhancedCG, options: [:]), correction: false))
                        variants.append(try recognize(VNImageRequestHandler(cgImage: enhancedCG, options: [:]), correction: true))
                    }
                }
                guard let best = variants.max(by: { $0.2 < $1.2 }) else { call.resolve(["text": "", "confidence": 0, "blocks": []]); return }
                let lines = best.0.compactMap { $0.topCandidates(1).first }
                let words: [[String: Any]] = lines.flatMap { line in
                    line.string.split(whereSeparator: { $0.isWhitespace }).map { ["text": String($0), "confidence": Double(line.confidence) * 100] }
                }
                call.resolve(["text": lines.map { $0.string }.joined(separator: "\n"), "confidence": best.1, "blocks": [["words": words]]])
            } catch { call.reject(error.localizedDescription, "OCR_ERROR") }
        }
    }

    @objc func recognizePDF(_ call: CAPPluginCall) {
        guard let encoded = call.getString("data"), let data = Data(base64Encoded: encoded), let pdf = PDFDocument(data: data) else {
            call.reject("Il PDF non si apre o non contiene pagine leggibili.", "PDF_READ_ERROR"); return
        }
        DispatchQueue.global(qos: .userInitiated).async {
            let pages: [[String: Any]] = (0..<min(pdf.pageCount, 20)).compactMap { index in
                guard let page = pdf.page(at: index) else { return nil }
                let image = page.thumbnail(of: CGSize(width: 2200, height: 3000), for: .mediaBox)
                guard let cgImage = image.cgImage else { return ["text": page.string ?? "", "confidence": 0, "blocks": []] }
                do {
                    let request = VNRecognizeTextRequest()
                    request.recognitionLevel = .accurate
                    request.usesLanguageCorrection = false
                    let supported = try request.supportedRecognitionLanguages()
                    request.recognitionLanguages = ["it-IT", "en-US"].filter { supported.contains($0) }
                    try VNImageRequestHandler(cgImage: cgImage).perform([request])
                    let lines = (request.results ?? []).compactMap { $0.topCandidates(1).first }
                    let visionText = lines.map { $0.string }.joined(separator: "\n")
                    let text = visionText.isEmpty ? (page.string ?? "") : visionText
                    let confidence = lines.isEmpty ? (text.isEmpty ? 0 : 55) : lines.reduce(0.0) { $0 + Double($1.confidence) * 100 } / Double(lines.count)
                    let words = lines.flatMap { line in line.string.split(whereSeparator: { $0.isWhitespace }).map { ["text": String($0), "confidence": Double(line.confidence) * 100] } }
                    return ["text": text.isEmpty ? (page.string ?? "") : text, "confidence": confidence, "blocks": [["words": words]]]
                } catch { return ["text": page.string ?? "", "confidence": 0, "blocks": []] }
            }
            call.resolve(["pageCount": pdf.pageCount, "pages": pages])
        }
    }

    @objc func saveState(_ call: CAPPluginCall) {
        guard let data = call.getString("data")?.data(using: .utf8) else { call.reject("Dati non validi."); return }
        do {
            let url = try FileManager.default.url(for: .documentDirectory, in: .userDomainMask, appropriateFor: nil, create: true).appendingPathComponent("personal-ai-state.json")
            try data.write(to: url, options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication])
            let widgetSynced = updateWidgetSnapshot(from: data)
            call.resolve(["widgetSynced": widgetSynced, "widgetGroup": PersonalAIAppGroup.identifier ?? ""])
        } catch { call.reject(error.localizedDescription) }
    }

    private func updateWidgetSnapshot(from data: Data) -> Bool {
        guard let defaults = PersonalAIAppGroup.defaults,
              let root = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let saved = root["saved"] as? [String: Any],
              let tasks = saved["tasks"] as? [[String: Any]] else { return false }
        let reminders: [[String: Any]] = tasks.compactMap { task in
            guard let rawID = task["id"], let title = task["title"] as? String else { return nil }
            var reminder: [String: Any] = ["id": String(describing: rawID), "title": title, "done": task["done"] as? Bool ?? false]
            if let due = task["due"] as? String { reminder["due"] = due }
            if let time = task["time"] as? String { reminder["time"] = time }
            if let place = task["place"] as? String { reminder["place"] = place }
            return reminder
        }
        guard let snapshot = try? JSONSerialization.data(withJSONObject: reminders) else { return false }
        defaults.set(snapshot, forKey: "personalAI.widget.reminders")
        WidgetCenter.shared.reloadTimelines(ofKind: "PersonalAIRemindersWidget")
        return true
    }

    @objc func markReady(_ call: CAPPluginCall) {
        // The cloud simulator sets this flag. Personal installations create no
        // QA files and perform no extra actions at startup.
        guard ProcessInfo.processInfo.environment["PERSONAL_AI_UI_TEST"] == "1" else { call.resolve(); return }
        do {
            let data = try JSONSerialization.data(withJSONObject: ["ready": true, "screen": call.getString("screen") ?? "unknown"])
            let url = try FileManager.default.url(for: .cachesDirectory, in: .userDomainMask, appropriateFor: nil, create: true).appendingPathComponent("personal-ai-qa.json")
            try data.write(to: url, options: .atomic)
            call.resolve(["darkPreview": ProcessInfo.processInfo.environment["PERSONAL_AI_DARK_PREVIEW"] == "1"])
        } catch { call.reject(error.localizedDescription) }
    }

    @objc func alarmPermission(_ call: CAPPluginCall) {
        Task { @MainActor in
            #if canImport(AlarmKit)
            if #available(iOS 26.0, *) {
                guard let usage = Bundle.main.object(forInfoDictionaryKey: "NSAlarmKitUsageDescription") as? String, !usage.isEmpty else {
                    call.resolve(["supported": false, "permission": "unavailable", "reason": "Descrizione del consenso sveglie non configurata."]); return
                }
                do {
                    let result = try await PersonalAIAlarmService.shared.permission(request: call.getBool("request") ?? false)
                    call.resolve(["supported": true, "permission": result])
                } catch { call.reject(error.localizedDescription, "ALARM_PERMISSION") }
                return
            }
            #endif
            call.resolve(["supported": false, "permission": "unsupported", "reason": "Le sveglie di sistema richiedono iOS 26 o successivo."])
        }
    }

    @objc func testAlarm(_ call: CAPPluginCall) {
        Task { @MainActor in
            #if canImport(AlarmKit)
            if #available(iOS 26.0, *) {
                do {
                    let permission = try await PersonalAIAlarmService.shared.permission(request: true)
                    guard permission == "granted" else { call.reject("Consenti Personal AI in Impostazioni → App → Sveglie.", "ALARM_PERMISSION"); return }
                    try await PersonalAIAlarmService.shared.ringOnArrival(title: "Prova sveglia Personal AI", taskIds: [])
                    call.resolve(["scheduled": true, "delaySeconds": 3])
                } catch { call.reject(error.localizedDescription, "ALARM_TEST_ERROR") }
                return
            }
            #endif
            call.reject("La prova della sveglia di sistema richiede iOS 26 o successivo.", "ALARM_UNSUPPORTED")
        }
    }

    @objc func syncAlarms(_ call: CAPPluginCall) {
        Task { @MainActor in
            #if canImport(AlarmKit)
            if #available(iOS 26.0, *) {
                do {
                    call.resolve(try await PersonalAIAlarmService.shared.synchronize(call.getArray("alarms", JSObject.self) ?? [], activeSources: Set(call.getArray("activeSources", String.self) ?? [])))
                } catch { call.reject(error.localizedDescription, "ALARM_SCHEDULE") }
                return
            }
            #endif
            call.resolve(["supported": false, "permission": "unsupported", "scheduled": [], "failures": []])
        }
    }
}

#if canImport(AlarmKit)
@available(iOS 26.0, *)
private struct CompletePersonalAIRemindersIntent: LiveActivityIntent {
    static var title: LocalizedStringResource = "Completa promemoria"
    static var openAppWhenRun = false
    static let supportedModes: IntentModes = .background
    @Parameter(title: "Promemoria") var taskIds: String
    init() { taskIds = "" }
    init(taskIds: String) { self.taskIds = taskIds }
    func perform() async throws -> some IntentResult {
        let ids = taskIds.split(separator: ",").map(String.init)
        ids.forEach(PersonalAIWidgetData.complete)
        // The App Group queue is the durable handoff to the app. The private
        // container is an extra recovery path, so its failure must not prevent
        // AlarmKit from stopping the alarm or retaining the completion queue.
        try? PersonalAIAlarmCompletionStore.append(ids)
        return .result()
    }
}

@available(iOS 26.0, *)
private struct SnoozePersonalAIAlarmIntent: LiveActivityIntent {
    static var title: LocalizedStringResource = "Rimanda promemoria"
    static var openAppWhenRun = false
    static let supportedModes: IntentModes = .background
    @Parameter(title: "Sveglia") var alarmId: String
    @Parameter(title: "Promemoria") var taskIds: String
    @Parameter(title: "Titolo") var alarmTitle: String
    @Parameter(title: "Fino al prossimo ingresso") var locationBased: Bool
    init() { alarmId = ""; taskIds = ""; alarmTitle = "Promemoria"; locationBased = false }
    init(alarmId: String, taskIds: String, alarmTitle: String, locationBased: Bool) {
        self.alarmId = alarmId; self.taskIds = taskIds; self.alarmTitle = alarmTitle; self.locationBased = locationBased
    }
    func perform() async throws -> some IntentResult {
        guard let id = UUID(uuidString: alarmId) else { return .result() }
        try await PersonalAIAlarmService.shared.snooze(id: id, title: alarmTitle, taskIds: taskIds.split(separator: ",").map(String.init), locationBased: locationBased)
        return .result()
    }
}

@available(iOS 26.0, *)
@MainActor private final class PersonalAIAlarmService {
    static let shared = PersonalAIAlarmService()
    private struct Record: Codable {
        let id: String
        let key: String
        let source: String
        let at: Double
        let title: String
        let taskIds: [String]?
        let snoozed: Bool?
        let presentationVersion: Int?
    }
    private func storeURL() throws -> URL {
        try FileManager.default.url(for: .documentDirectory, in: .userDomainMask, appropriateFor: nil, create: true).appendingPathComponent("personal-ai-alarms.json")
    }
    func permission(request: Bool) async throws -> String {
        let state = request ? try await AlarmManager.shared.requestAuthorization() : AlarmManager.shared.authorizationState
        switch state {
        case .authorized: return "granted"
        case .denied: return "denied"
        case .notDetermined: return "prompt"
        @unknown default: return "unavailable"
        }
    }
    private func configuration(id: UUID, title: String, date: Date, taskIds: [String], locationBased: Bool = false) -> AlarmManager.AlarmConfiguration<PersonalAIAlarmMetadata> {
        let snooze = AlarmButton(text: locationBased ? "Rimanda alla prossima volta" : "Rimanda 5 min", textColor: .white, systemImageName: locationBased ? "location.circle" : "clock.arrow.circlepath")
        let alert: AlarmPresentation.Alert
        if #available(iOS 26.1, *) {
            alert = AlarmPresentation.Alert(title: LocalizedStringResource("\(title)"), secondaryButton: snooze, secondaryButtonBehavior: locationBased ? .custom : .countdown)
        } else {
            let stop = AlarmButton(text: "Ferma", textColor: .white, systemImageName: "stop.circle")
            alert = AlarmPresentation.Alert(title: LocalizedStringResource("\(title)"), stopButton: stop, secondaryButton: snooze, secondaryButtonBehavior: locationBased ? .custom : .countdown)
        }
        let pause = AlarmButton(text: "Pausa", textColor: .white, systemImageName: "pause.fill")
        let resume = AlarmButton(text: "Riprendi", textColor: .white, systemImageName: "play.fill")
        let countdown = locationBased ? nil : AlarmPresentation.Countdown(title: LocalizedStringResource("\(title)"), pauseButton: pause)
        let paused = locationBased ? nil : AlarmPresentation.Paused(title: LocalizedStringResource("\(title)"), resumeButton: resume)
        let presentation = AlarmPresentation(alert: alert, countdown: countdown, paused: paused)
        let attributes = AlarmAttributes<PersonalAIAlarmMetadata>(presentation: presentation, tintColor: Color.blue)
        let ids = taskIds.joined(separator: ",")
        let duration = locationBased ? nil : Alarm.CountdownDuration(preAlert: nil, postAlert: 5 * 60)
        return AlarmManager.AlarmConfiguration(countdownDuration: duration, schedule: .fixed(date), attributes: attributes,
                      stopIntent: CompletePersonalAIRemindersIntent(taskIds: ids),
                      secondaryIntent: locationBased ? SnoozePersonalAIAlarmIntent(alarmId: id.uuidString, taskIds: ids, alarmTitle: title, locationBased: true) : nil,
                      sound: .default)
    }
    func ringOnArrival(title: String, taskIds: [String], locationBased: Bool = false) async throws {
        let id = UUID()
        _ = try await AlarmManager.shared.schedule(id: id, configuration: configuration(id: id, title: title, date: Date().addingTimeInterval(3), taskIds: taskIds, locationBased: locationBased))
    }
    func snooze(id: UUID, title: String, taskIds: [String], locationBased: Bool) async throws {
        guard locationBased else { return }
        // Location alarms stay linked to their original geofence. Dismiss this
        // ring without completing the task; Core Location rings it next crossing.
        try AlarmManager.shared.stop(id: id)
    }
    func synchronize(_ requests: [JSObject], activeSources: Set<String>) async throws -> JSObject {
        let status = try await permission(request: false)
        guard status == "granted" else { return ["supported": true, "permission": status, "scheduled": [], "failures": []] }
        let manager = AlarmManager.shared
        let actual = Dictionary(uniqueKeysWithValues: try manager.alarms.map { ($0.id.uuidString.lowercased(), $0) })
        let url = try storeURL()
        var records: [String: Record] = [:]
        if FileManager.default.fileExists(atPath: url.path) { records = try JSONDecoder().decode([String: Record].self, from: Data(contentsOf: url)) }
        let desired = Set(requests.compactMap { ($0["id"] as? String)?.lowercased() })
        let desiredSources = Set(requests.compactMap { $0["source"] as? String })
        for (key, record) in records where !desired.contains(key) {
            if let alarm = actual[key], activeSources.contains(record.source) {
                // A native five-minute snooze keeps the same alarm in countdown.
                // Preserve it while its task remains active, even after the due time.
                switch alarm.state {
                case .alerting, .countdown, .paused:
                    continue
                default:
                    break
                }
            }
            let taskSources = Set((record.taskIds ?? []).map { "task:" + $0 })
            if record.snoozed == true, actual[key] != nil, !taskSources.isDisjoint(with: activeSources) { continue }
            if let id = UUID(uuidString: key), actual[key] != nil { try manager.cancel(id: id) }
            records.removeValue(forKey: key)
        }
        var scheduled: [String] = []
        var failures: [JSObject] = []
        for request in requests {
            guard let textID = request["id"] as? String, let id = UUID(uuidString: textID), let key = request["key"] as? String, let at = request["at"] as? Double, at > Date().timeIntervalSince1970 else { continue }
            let storageKey = textID.lowercased()
            let title = request["title"] as? String ?? "Promemoria"
            let source = request["source"] as? String ?? ""
            let taskIds = request["taskIds"] as? [String] ?? []
            if let record = records[storageKey], actual[storageKey] != nil,
               record.at == at, record.title == title, record.presentationVersion == 2 { scheduled.append(key); continue }
            do {
                if actual[storageKey] != nil { try manager.cancel(id: id) }
                let configuration = configuration(id: id, title: title, date: Date(timeIntervalSince1970: at), taskIds: taskIds)
                _ = try await manager.schedule(id: id, configuration: configuration)
                records[storageKey] = Record(id: storageKey, key: key, source: source, at: at, title: title, taskIds: taskIds, snoozed: false, presentationVersion: 2)
                scheduled.append(key)
            } catch {
                records.removeValue(forKey: storageKey)
                failures.append(["key": key, "message": error.localizedDescription])
            }
        }
        try JSONEncoder().encode(records).write(to: url, options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication])
        return ["supported": true, "permission": status, "scheduled": scheduled, "failures": failures]
    }
}
#endif

class MainViewController: CAPBridgeViewController {
    override func capacitorDidLoad() { bridge?.registerPluginInstance(PersonalAIPlugin()) }

    override func viewDidLoad() {
        super.viewDidLoad()
        guard #available(iOS 17.0, *), let webView else { return }

        let container = UIView(frame: webView.frame)
        container.backgroundColor = webView.backgroundColor
        view = container
        webView.translatesAutoresizingMaskIntoConstraints = false
        container.addSubview(webView)

        let keyboard = container.keyboardLayoutGuide
        keyboard.usesBottomSafeArea = false
        NSLayoutConstraint.activate([
            webView.topAnchor.constraint(equalTo: container.topAnchor),
            webView.leadingAnchor.constraint(equalTo: container.leadingAnchor),
            webView.trailingAnchor.constraint(equalTo: container.trailingAnchor),
            webView.bottomAnchor.constraint(equalTo: keyboard.topAnchor)
        ])
    }
}
