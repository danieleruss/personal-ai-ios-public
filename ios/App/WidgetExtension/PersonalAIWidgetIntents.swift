import AppIntents
import Foundation
import WidgetKit
#if canImport(AlarmKit)
import AlarmKit
@available(iOS 26.0, *)
struct PersonalAIAlarmMetadata: AlarmMetadata {}

@available(iOS 26.0, *)
struct PersonalAIAlarmCountdownIntent: LiveActivityIntent {
    static var title: LocalizedStringResource = "Controlla il conto alla rovescia"
    static var openAppWhenRun = false
    static let supportedModes: IntentModes = .background

    @Parameter(title: "Sveglia") var alarmId: String
    @Parameter(title: "Riprendi") var resume: Bool

    init() { alarmId = ""; resume = false }
    init(id: UUID, resume: Bool) { alarmId = id.uuidString; self.resume = resume }

    @MainActor
    func perform() async throws -> some IntentResult {
        guard let id = UUID(uuidString: alarmId) else { return .result() }
        if resume { try AlarmManager.shared.resume(id: id) }
        else { try AlarmManager.shared.pause(id: id) }
        return .result()
    }
}
#endif

enum PersonalAIAppGroup {
    static let identifier: String? = {
        var candidates = ["group.it.personalai.memo"]
        if let bundleID = Bundle.main.bundleIdentifier {
            let hostID = bundleID.hasSuffix(".widget") ? String(bundleID.dropLast(".widget".count)) : bundleID
            candidates.append("group." + hostID)
        }
        if let profileURL = Bundle.main.url(forResource: "embedded", withExtension: "mobileprovision"),
           let data = try? Data(contentsOf: profileURL),
           let xml = String(data: data, encoding: .isoLatin1),
           let start = xml.range(of: "<plist"),
           let end = xml.range(of: "</plist>", range: start.lowerBound..<xml.endIndex),
           let profileData = String(xml[start.lowerBound..<end.upperBound]).data(using: .utf8),
           let profile = try? PropertyListSerialization.propertyList(from: profileData, format: nil) as? [String: Any],
           let entitlements = profile["Entitlements"] as? [String: Any],
           let groups = entitlements["com.apple.security.application-groups"] as? [String] {
            candidates.insert(contentsOf: groups, at: 0)
        }
        return candidates.first { FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: $0) != nil }
    }()
    static var defaults: UserDefaults? { identifier.flatMap(UserDefaults.init(suiteName:)) }
}

enum PersonalAIWidgetData {
    static let widgetKind = "PersonalAIRemindersWidget"
    static let remindersKey = "personalAI.widget.reminders"
    static let pendingCompletionsKey = "personalAI.widget.pendingCompletions"

    static var hasSnapshot: Bool { PersonalAIAppGroup.defaults?.data(forKey: remindersKey) != nil }

    static func reminders() -> [PersonalAIReminder] {
        guard let data = PersonalAIAppGroup.defaults?.data(forKey: remindersKey),
              let values = try? JSONDecoder().decode([PersonalAIReminder].self, from: data) else { return [] }
        return values.filter { !$0.done }.sorted {
            let first = ($0.due ?? "9999-99-99") + " " + ($0.time ?? "99:99")
            let second = ($1.due ?? "9999-99-99") + " " + ($1.time ?? "99:99")
            return first == second ? $0.title.localizedStandardCompare($1.title) == .orderedAscending : first < second
        }
    }

    static func complete(_ id: String) {
        guard !id.isEmpty, let defaults = PersonalAIAppGroup.defaults else { return }
        // Queue the completion even if the widget snapshot is missing or stale.
        var pending = defaults.stringArray(forKey: pendingCompletionsKey) ?? []
        if !pending.contains(id) { pending.append(id) }
        defaults.set(pending, forKey: pendingCompletionsKey)
        guard let data = defaults.data(forKey: remindersKey),
              var values = try? JSONDecoder().decode([PersonalAIReminder].self, from: data),
              let index = values.firstIndex(where: { $0.id == id }) else {
            WidgetCenter.shared.reloadTimelines(ofKind: widgetKind)
            return
        }
        values[index].done = true
        guard let updated = try? JSONEncoder().encode(values) else { return }
        defaults.set(updated, forKey: remindersKey)
        WidgetCenter.shared.reloadTimelines(ofKind: widgetKind)
    }
}

struct PersonalAIReminder: Codable, Identifiable {
    var id: String
    var title: String
    var due: String?
    var time: String?
    var place: String?
    var done: Bool
}

@available(iOS 17.0, *)
struct CompletePersonalAIReminderIntent: AppIntent {
    static var title: LocalizedStringResource = "Completa promemoria"
    static var description = IntentDescription("Segna il promemoria selezionato come completato.")
    static var openAppWhenRun = false

    @Parameter(title: "Promemoria ID") var reminderID: String

    init() { reminderID = "" }
    init(reminderID: String) { self.reminderID = reminderID }

    func perform() async throws -> some IntentResult {
        PersonalAIWidgetData.complete(reminderID)
        return .result()
    }
}
