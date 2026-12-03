import EventKit

@MainActor
final class PersonalAIEventStore {
    let store = EKEventStore()
    private let title = "Personal AI"

    private func failure(_ message: String) -> NSError {
        NSError(domain: "PersonalAI.EventKit", code: 1, userInfo: [NSLocalizedDescriptionKey: message])
    }

    func permission(for kind: String, request: Bool) async throws -> String {
        let type = try entity(kind)
        guard #available(iOS 17.0, *) else { return "unsupported" }
        let initial = EKEventStore.authorizationStatus(for: type)
        if request && (initial == .notDetermined || initial == .writeOnly) {
            if type == .event { _ = try await store.requestFullAccessToEvents() }
            else { _ = try await store.requestFullAccessToReminders() }
        }
        switch EKEventStore.authorizationStatus(for: type) {
        case .fullAccess: return "granted"
        case .notDetermined: return "prompt"
        default: return "denied"
        }
    }

    private func entity(_ kind: String) throws -> EKEntityType {
        switch kind {
        case "events": return .event
        case "reminders": return .reminder
        default: throw failure("Tipo di sincronizzazione non riconosciuto.")
        }
    }

    private func collection(_ kind: String, create: Bool) throws -> EKCalendar {
        let type = try entity(kind)
        guard #available(iOS 17.0, *), EKEventStore.authorizationStatus(for: type) == .fullAccess else {
            throw failure("Consenti l’accesso completo dalle Impostazioni di iOS.")
        }
        let setting = "PersonalAI.EventKit.collection." + kind
        if let identifier = UserDefaults.standard.string(forKey: setting) {
            guard let existing = store.calendar(withIdentifier: identifier), existing.allowsContentModifications else {
                throw failure("Il calendario o la lista Personal AI non è disponibile. Controlla l’account nelle Impostazioni di iOS.")
            }
            return existing
        }
        guard create else { throw failure("Collega la raccolta Personal AI per continuare.") }
        let matching = store.calendars(for: type).filter { $0.title == title && $0.allowsContentModifications }
        if matching.count == 1, let existing = matching.first {
            UserDefaults.standard.set(existing.calendarIdentifier, forKey: setting)
            return existing
        }
        guard matching.isEmpty else { throw failure("Esistono più raccolte Personal AI. Rinomina le copie nelle app Apple.") }
        let fallback = type == .event ? store.defaultCalendarForNewEvents : store.defaultCalendarForNewReminders()
        guard let source = fallback?.source ?? store.sources.first(where: { $0.sourceType == .local }) else {
            throw failure("Configura un account Calendario o Promemoria su questo iPhone.")
        }
        let calendar = EKCalendar(for: type, eventStore: store)
        calendar.source = source
        calendar.title = title
        try store.saveCalendar(calendar, commit: true)
        UserDefaults.standard.set(calendar.calendarIdentifier, forKey: setting)
        return calendar
    }

    private func key(_ item: EKCalendarItem) -> String {
        if let url = item.url, url.scheme == "personalai-sync", let host = url.host { return host }
        return item.calendarItemIdentifier
    }

    private func fields(_ item: EKCalendarItem) -> JSObject {
        var data: JSObject = ["title": item.title ?? "", "notes": item.notes ?? ""]
        if let event = item as? EKEvent {
            data["place"] = event.location ?? ""
            data["start"] = (event.startDate.timeIntervalSince1970 * 1000).rounded()
            data["end"] = (event.endDate.timeIntervalSince1970 * 1000).rounded()
            data["allDay"] = event.isAllDay
        }
        if let reminder = item as? EKReminder {
            let components = reminder.dueDateComponents
            var due = ""
            if let year = components?.year, let month = components?.month, let day = components?.day {
                due = String(format: "%04d-%02d-%02d", year, month, day)
            }
            data["due"] = due
            if let hour = components?.hour { data["time"] = String(format: "%02d:%02d", hour, components?.minute ?? 0) }
            else { data["time"] = "" }
            data["done"] = reminder.isCompleted
        }
        return data
    }

    private func snapshot(_ item: EKCalendarItem) throws -> JSObject {
        let values = fields(item)
        let encoded = try JSONSerialization.data(withJSONObject: values, options: .sortedKeys)
        let revision = String(item.lastModifiedDate?.timeIntervalSince1970 ?? 0) + ":" + encoded.base64EncodedString()
        let recurring = item.hasRecurrenceRules || (item as? EKEvent)?.isDetached == true
        return ["key": key(item), "nativeId": item.calendarItemIdentifier, "revision": revision,
                "fields": values, "readOnly": recurring]
    }

    private func fetchReminders(_ predicate: NSPredicate) async throws -> [EKReminder] {
        let unavailable = failure("Promemoria di iOS non disponibile.")
        return try await withCheckedThrowingContinuation { (continuation: CheckedContinuation<[EKReminder], Error>) in
            store.fetchReminders(matching: predicate) { reminders in
                if let reminders { continuation.resume(returning: reminders) }
                else { continuation.resume(throwing: unavailable) }
            }
        }
    }

    // Include all writable calendars and lists so changes from Apple apps appear in Personal AI.
    func read(kind: String, known: [String]) async throws -> JSObject {
        let calendar = try collection(kind, create: true)
        let type = try entity(kind)
        let writable = store.calendars(for: type).filter { $0.allowsContentModifications }
        var items: [EKCalendarItem] = []
        let now = Date()
        if kind == "events" {
            let range = store.predicateForEvents(withStart: now.addingTimeInterval(-365 * 86400),
                end: now.addingTimeInterval(730 * 86400), calendars: writable)
            items = store.events(matching: range)
        } else {
            let others = writable.filter { $0.calendarIdentifier != calendar.calendarIdentifier }
            var predicates = [store.predicateForReminders(in: [calendar])]
            if !others.isEmpty {
                predicates.append(store.predicateForIncompleteReminders(withDueDateStarting: nil, ending: nil, calendars: others))
                predicates.append(store.predicateForCompletedReminders(withCompletionDateStarting: now.addingTimeInterval(-30 * 86400),
                    ending: now, calendars: others))
            }
            for predicate in predicates {
                let reminders = try await fetchReminders(predicate)
                items += reminders as [EKCalendarItem]
            }
        }
        // Keep previously linked items outside the discovery window visible to reconciliation.
        items += known.compactMap { store.calendarItem(withIdentifier: $0) }
            .filter { $0.calendar.allowsContentModifications }
        var records: [String: JSObject] = [:]
        for item in items { records[key(item)] = try snapshot(item) }
        return ["scope": calendar.calendarIdentifier, "items": Array(records.values)]
    }

    func write(kind: String, scope: String, operations: [JSObject], zone: String) throws -> [JSObject] {
        let calendar = try collection(kind, create: false)
        guard scope == calendar.calendarIdentifier else { throw failure("La raccolta iOS è cambiata.") }
        var changed: [JSObject] = []
        for operation in operations {
            guard let identifier = operation["key"] as? String else { continue }
            let nativeId = operation["nativeId"] as? String
            let existing = nativeId.flatMap { store.calendarItem(withIdentifier: $0) }
            if nativeId != nil {
                guard let existing, existing.calendar.allowsContentModifications, key(existing) == identifier else {
                    throw failure("Un elemento iOS è cambiato. La sincronizzazione verrà riprovata.")
                }
                let record = try snapshot(existing)
                guard record["revision"] as? String == operation["expected"] as? String,
                      record["readOnly"] as? Bool == false else {
                    throw failure("Un elemento iOS è cambiato. La sincronizzazione verrà riprovata.")
                }
            }
            if operation["remove"] as? Bool == true {
                if let event = existing as? EKEvent { try store.remove(event, span: .thisEvent, commit: true) }
                if let reminder = existing as? EKReminder { try store.remove(reminder, commit: true) }
                changed.append(["key": identifier, "remove": true])
                continue
            }
            guard let data = operation["fields"] as? JSObject,
                  let name = data["title"] as? String, !name.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty else {
                throw failure("Inserisci un titolo per sincronizzare l’elemento.")
            }
            if existing == nil, kind == "events", let start = data["start"] as? Double {
                let date = Date(timeIntervalSince1970: start / 1000)
                let range = store.predicateForEvents(withStart: date.addingTimeInterval(-86400),
                    end: date.addingTimeInterval(86400), calendars: [calendar])
                if let created = store.events(matching: range).first(where: { key($0) == identifier }) {
                    changed.append(try snapshot(created))
                    continue
                }
            }
            let item: EKCalendarItem
            if let existing { item = existing }
            else if kind == "events" { item = EKEvent(eventStore: store) }
            else { item = EKReminder(eventStore: store) }
            if existing == nil { item.calendar = calendar }
            item.title = name
            item.notes = data["notes"] as? String
            if existing == nil { item.url = URL(string: "personalai-sync://" + identifier) }
            if let event = item as? EKEvent {
                guard let start = data["start"] as? Double, let end = data["end"] as? Double,
                      start.isFinite, end.isFinite, end > start else { throw failure("Data evento non valida.") }
                event.startDate = Date(timeIntervalSince1970: start / 1000)
                event.endDate = Date(timeIntervalSince1970: end / 1000)
                event.isAllDay = data["allDay"] as? Bool == true
                if existing == nil { event.timeZone = TimeZone(identifier: zone) }
                event.location = data["place"] as? String
                try store.save(event, span: .thisEvent, commit: true)
            }
            if let reminder = item as? EKReminder {
                reminder.dueDateComponents = try dueComponents(data, zone: zone)
                let completed = data["done"] as? Bool == true
                if reminder.isCompleted != completed { reminder.isCompleted = completed }
                try store.save(reminder, commit: true)
            }
            changed.append(try snapshot(item))
        }
        return changed
    }

    private func dueComponents(_ fields: JSObject, zone: String) throws -> DateComponents? {
        guard let due = fields["due"] as? String, !due.isEmpty else { return nil }
        let parts = due.split(separator: "-").compactMap { Int($0) }
        guard parts.count == 3 else { throw failure("Scadenza non valida.") }
        var calendar = Calendar(identifier: .gregorian)
        calendar.timeZone = TimeZone(identifier: zone) ?? .current
        var result = DateComponents(calendar: calendar, year: parts[0], month: parts[1], day: parts[2])
        if let time = fields["time"] as? String, !time.isEmpty {
            let clock = time.split(separator: ":").compactMap { Int($0) }
            guard clock.count == 2, (0...23).contains(clock[0]), (0...59).contains(clock[1]) else {
                throw failure("Orario promemoria non valido.")
            }
            result.timeZone = calendar.timeZone
            result.hour = clock[0]
            result.minute = clock[1]
        }
        return result
    }
}
