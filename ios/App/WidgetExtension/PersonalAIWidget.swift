import SwiftUI
import WidgetKit
#if canImport(AlarmKit)
import AlarmKit
import ActivityKit
#endif

struct PersonalAIRemindersEntry: TimelineEntry {
    let date: Date
    let reminders: [PersonalAIReminder]
    let hasSnapshot: Bool
}

struct PersonalAIRemindersProvider: TimelineProvider {
    func placeholder(in context: Context) -> PersonalAIRemindersEntry {
        PersonalAIRemindersEntry(date: Date(), reminders: [
            PersonalAIReminder(id: "sample", title: "Chiamare il medico", due: nil, time: nil, place: nil, done: false)
        ], hasSnapshot: true)
    }

    func getSnapshot(in context: Context, completion: @escaping (PersonalAIRemindersEntry) -> Void) {
        completion(PersonalAIRemindersEntry(date: Date(), reminders: PersonalAIWidgetData.reminders(), hasSnapshot: PersonalAIWidgetData.hasSnapshot))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<PersonalAIRemindersEntry>) -> Void) {
        let now = Date()
        let entry = PersonalAIRemindersEntry(date: now, reminders: PersonalAIWidgetData.reminders(), hasSnapshot: PersonalAIWidgetData.hasSnapshot)
        completion(Timeline(entries: [entry], policy: .after(now.addingTimeInterval(30 * 60))))
    }
}

private struct WidgetPalette {
    let background: Color
    let card: Color
    let ink: Color
    let secondary: Color
    let accent: Color
    let accentSoft: Color
    let line: Color

    init(_ scheme: ColorScheme) {
        if scheme == .dark {
            background = Color(red: 0.051, green: 0.086, blue: 0.125) // #0d1620
            card = Color(red: 0.086, green: 0.141, blue: 0.196) // #162432
            ink = Color(red: 0.949, green: 0.969, blue: 0.988) // #f2f7fc
            secondary = Color(red: 0.824, green: 0.878, blue: 0.925) // #d2e0ec
            accent = Color(red: 0.604, green: 0.847, blue: 1.0) // #9ad8ff
            accentSoft = Color(red: 0.137, green: 0.243, blue: 0.325) // #233e53
            line = Color(red: 0.231, green: 0.322, blue: 0.4) // #3b5266
        } else {
            background = Color(red: 0.953, green: 0.969, blue: 0.984) // #f3f7fb
            card = .white
            ink = Color(red: 0.078, green: 0.169, blue: 0.239) // #142b3d
            secondary = Color(red: 0.239, green: 0.325, blue: 0.4) // #3d5366
            accent = Color(red: 0.09, green: 0.396, blue: 0.561) // #17658f
            accentSoft = Color(red: 0.882, green: 0.937, blue: 0.973) // #e1eff8
            line = Color(red: 0.776, green: 0.839, blue: 0.89) // #c6d6e3
        }
    }
}

struct PersonalAIRemindersWidgetView: View {
    @Environment(\.widgetFamily) private var family
    @Environment(\.colorScheme) private var colorScheme
    let entry: PersonalAIRemindersEntry

    private var palette: WidgetPalette { WidgetPalette(colorScheme) }
    private var next: PersonalAIReminder? { entry.reminders.first }

    private func dateLine(_ reminder: PersonalAIReminder) -> String {
        let dateText: String? = reminder.due.flatMap { raw in
            guard let day = Self.isoDate.date(from: raw) else { return raw }
            if Calendar.current.isDateInToday(day) { return "Oggi" }
            if Calendar.current.isDateInTomorrow(day) { return "Domani" }
            return day.formatted(.dateTime.weekday(.abbreviated).day().month(.abbreviated))
        }
        let clock = reminder.time.flatMap { value -> String? in
            guard value != "Senza orario", value.range(of: #"^([01]?\d|2[0-3]):[0-5]\d$"#, options: .regularExpression) != nil else { return nil }
            return value
        }
        return [dateText, clock].compactMap { $0 }.joined(separator: " · ")
    }

    private static let isoDate: DateFormatter = {
        let formatter = DateFormatter()
        formatter.calendar = Calendar(identifier: .gregorian)
        formatter.locale = Locale(identifier: "en_US_POSIX")
        formatter.timeZone = TimeZone(secondsFromGMT: 0)
        formatter.dateFormat = "yyyy-MM-dd"
        return formatter
    }()

    var body: some View {
        Group {
            if !entry.hasSnapshot {
                missingSnapshot
            } else { switch family {
            case .accessoryInline:
                Text(next.map { "\(entry.reminders.count) da fare · \($0.title)" } ?? "Personal AI · tutto fatto")
                    .lineLimit(1)
                    .privacySensitive()
            case .accessoryCircular:
                if entry.reminders.isEmpty {
                    Image(systemName: "checkmark.circle.fill")
                        .accessibilityLabel("Tutto completato")
                } else {
                    Text("\(entry.reminders.count)")
                        .font(.system(size: 20, weight: .bold, design: .rounded))
                        .accessibilityLabel("\(entry.reminders.count) attività da completare")
                }
            case .accessoryRectangular:
                lockScreenRectangular
            default:
                homeWidget
            } }
        }
        .containerBackground(for: .widget) {
            family == .accessoryInline || family == .accessoryCircular || family == .accessoryRectangular
                ? Color.clear
                : palette.background
        }
        .invalidatableContent()
    }

    private var missingSnapshot: some View {
        VStack(alignment: .leading, spacing: 5) {
            Label("PERSONAL AI", systemImage: "sparkles")
                .font(.system(size: 11, weight: .bold, design: .rounded))
            Text("Attività non sincronizzate")
                .font(.system(size: 12, weight: .semibold, design: .rounded))
                .lineLimit(2)
            if family == .systemSmall || family == .systemMedium {
                Text("Apri l’app e controlla la firma dei widget nelle impostazioni.")
                    .font(.system(size: 10, design: .rounded))
                    .lineLimit(3)
            }
        }
        .foregroundStyle(palette.ink)
        .padding(12)
    }

    @ViewBuilder private var homeWidget: some View {
        if family == .systemMedium {
            mediumWidget
        } else {
            smallWidget
        }
    }

    private var brandHeader: some View {
        HStack(spacing: 7) {
            Image(systemName: "sparkles")
                .font(.system(size: 11, weight: .bold))
                .foregroundStyle(palette.accent)
                .frame(width: 24, height: 24)
                .background(palette.accentSoft, in: RoundedRectangle(cornerRadius: 8, style: .continuous))
            Text("PERSONAL AI")
                .font(.system(size: 10, weight: .bold, design: .rounded))
                .tracking(0.7)
                .foregroundStyle(palette.ink)
            Spacer(minLength: 2)
            Text("\(entry.reminders.count) DA FARE")
                .font(.system(size: 9, weight: .bold, design: .rounded))
                .foregroundStyle(palette.accent)
                .padding(.horizontal, 8)
                .padding(.vertical, 5)
                .background(palette.accentSoft, in: Capsule())
        }
    }

    private var smallWidget: some View {
        VStack(alignment: .leading, spacing: 0) {
            brandHeader
            Spacer(minLength: 8)
            if let next {
                Text("PROSSIMA ATTIVITÀ")
                    .font(.system(size: 9, weight: .bold, design: .rounded))
                    .tracking(0.65)
                    .foregroundStyle(palette.accent)
                Text(next.title)
                    .font(.system(size: 17, weight: .semibold, design: .rounded))
                    .foregroundStyle(palette.ink)
                    .lineLimit(2)
                    .fixedSize(horizontal: false, vertical: true)
                    .padding(.top, 4)
                    .privacySensitive()
                Spacer(minLength: 5)
                HStack(alignment: .center, spacing: 6) {
                    detailIcon
                    Text(detailLine(next))
                        .font(.system(size: 10, weight: .medium, design: .rounded))
                        .foregroundStyle(palette.secondary)
                        .lineLimit(1)
                        .privacySensitive()
                    Spacer(minLength: 0)
                    completeButton(next, label: "Fatto", compact: true)
                }
            } else {
                Spacer(minLength: 0)
                Text("Giornata libera")
                    .font(.system(size: 19, weight: .semibold, design: .rounded))
                    .foregroundStyle(palette.ink)
                Text("Non hai attività in sospeso")
                    .font(.system(size: 11, weight: .medium, design: .rounded))
                    .foregroundStyle(palette.secondary)
                    .padding(.top, 4)
                Spacer(minLength: 0)
                Label("Tutto completato", systemImage: "checkmark.circle.fill")
                    .font(.system(size: 10, weight: .semibold, design: .rounded))
                    .foregroundStyle(palette.accent)
            }
        }
        .padding(13)
    }

    private var mediumWidget: some View {
        VStack(alignment: .leading, spacing: 8) {
            brandHeader
            if entry.reminders.isEmpty {
                Spacer(minLength: 0)
                Label("Nessuna attività in sospeso", systemImage: "checkmark.circle.fill")
                    .font(.system(size: 14, weight: .semibold, design: .rounded))
                    .foregroundStyle(palette.ink)
                Text("Aggiungi un promemoria dalla chat")
                    .font(.system(size: 11, weight: .medium, design: .rounded))
                    .foregroundStyle(palette.secondary)
                Spacer(minLength: 0)
            } else {
                VStack(spacing: 0) {
                    ForEach(Array(entry.reminders.prefix(2))) { reminder in
                        reminderRow(reminder)
                        if reminder.id != entry.reminders.prefix(2).last?.id {
                            Rectangle().fill(palette.line.opacity(0.7)).frame(height: 1).padding(.leading, 30)
                        }
                    }
                }
                Spacer(minLength: 0)
                HStack(spacing: 5) {
                    Image(systemName: "arrow.up.right")
                        .font(.system(size: 9, weight: .bold))
                    Text(entry.reminders.count > 2 ? "+\(entry.reminders.count - 2) altre attività" : "Le tue attività, sempre a portata di mano")
                        .font(.system(size: 10, weight: .medium, design: .rounded))
                    Spacer(minLength: 0)
                }
                .foregroundStyle(palette.secondary)
            }
        }
        .padding(14)
    }

    private func reminderRow(_ reminder: PersonalAIReminder) -> some View {
        HStack(spacing: 9) {
            Button(intent: CompletePersonalAIReminderIntent(reminderID: reminder.id)) {
                Image(systemName: "circle")
                    .font(.system(size: 18, weight: .regular))
                    .foregroundStyle(palette.accent)
                    .frame(width: 24, height: 28)
                    .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .accessibilityLabel("Completa \(reminder.title)")
            VStack(alignment: .leading, spacing: 3) {
                Text(reminder.title)
                    .font(.system(size: 12, weight: .semibold, design: .rounded))
                    .foregroundStyle(palette.ink)
                    .lineLimit(1)
                    .privacySensitive()
                Text(detailLine(reminder))
                    .font(.system(size: 10, weight: .medium, design: .rounded))
                    .foregroundStyle(palette.secondary)
                    .lineLimit(1)
                    .privacySensitive()
            }
            Spacer(minLength: 0)
        }
        .frame(maxWidth: .infinity, minHeight: 34, alignment: .leading)
    }

    private var lockScreenRectangular: some View {
        Group {
            if let next {
                VStack(alignment: .leading, spacing: 3) {
                    HStack(spacing: 4) {
                        Image(systemName: "sparkles")
                        Text("PERSONAL AI")
                            .tracking(0.6)
                        Spacer(minLength: 0)
                        Text("\(entry.reminders.count) DA FARE")
                    }
                    .font(.system(size: 9, weight: .bold, design: .rounded))
                    .foregroundStyle(.secondary)
                    Text(next.title)
                        .font(.system(size: 14, weight: .semibold, design: .rounded))
                        .lineLimit(1)
                        .privacySensitive()
                    Button(intent: CompletePersonalAIReminderIntent(reminderID: next.id)) {
                        Label("Completa · \(detailLine(next))", systemImage: "checkmark.circle.fill")
                            .font(.system(size: 10, weight: .semibold, design: .rounded))
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel("Completa \(next.title)")
                }
                .privacySensitive()
            } else {
                Label("Tutto completato", systemImage: "checkmark.circle.fill")
                    .font(.system(size: 13, weight: .semibold, design: .rounded))
            }
        }
    }

    private var detailIcon: some View {
        Image(systemName: next?.place?.isEmpty == false ? "mappin.and.ellipse" : "calendar")
            .font(.system(size: 10, weight: .semibold))
            .foregroundStyle(palette.accent)
    }

    private func detailLine(_ reminder: PersonalAIReminder) -> String {
        let date = dateLine(reminder)
        let place = reminder.place?.trimmingCharacters(in: .whitespacesAndNewlines) ?? ""
        return [date.isEmpty ? nil : date, place.isEmpty ? nil : place].compactMap { $0 }.joined(separator: " · ").ifEmpty("Senza scadenza")
    }

    private func completeButton(_ reminder: PersonalAIReminder, label: String, compact: Bool) -> some View {
        Button(intent: CompletePersonalAIReminderIntent(reminderID: reminder.id)) {
            Label(label, systemImage: "checkmark")
                .font(.system(size: compact ? 10 : 11, weight: .bold, design: .rounded))
                .foregroundStyle(.white)
                .padding(.horizontal, compact ? 9 : 11)
                .padding(.vertical, compact ? 6 : 8)
                .background(Color(red: 0.09, green: 0.396, blue: 0.561), in: Capsule())
        }
        .buttonStyle(.plain)
        .accessibilityLabel("Segna come completato: \(reminder.title)")
    }
}

private extension String {
    func ifEmpty(_ fallback: String) -> String { isEmpty ? fallback : self }
}

struct PersonalAIRemindersWidget: Widget {
    static let kind = PersonalAIWidgetData.widgetKind

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: Self.kind, provider: PersonalAIRemindersProvider()) { entry in
            PersonalAIRemindersWidgetView(entry: entry)
        }
        .configurationDisplayName("Promemoria Personal AI")
        .description("Le attività urgenti e i promemoria, sempre a portata di mano.")
        .supportedFamilies([.systemSmall, .systemMedium, .accessoryInline, .accessoryCircular, .accessoryRectangular])
    }
}

#if canImport(AlarmKit)
@available(iOS 26.0, *)
struct PersonalAIAlarmLiveActivity: Widget {
    var body: some WidgetConfiguration {
        ActivityConfiguration(for: AlarmAttributes<PersonalAIAlarmMetadata>.self) { context in
            HStack {
                Label("Promemoria Personal AI", systemImage: "alarm.fill")
                Spacer()
                countdownControl(context.state)
            }.padding()
        } dynamicIsland: { context in
            DynamicIsland {
                DynamicIslandExpandedRegion(.center) { Label("Promemoria", systemImage: "alarm.fill") }
                DynamicIslandExpandedRegion(.bottom) { countdownControl(context.state) }
            } compactLeading: {
                Image(systemName: "alarm.fill")
            } compactTrailing: {
                if case let .countdown(countdown) = context.state.mode {
                    Text(countdown.fireDate, style: .timer).monospacedDigit().frame(maxWidth: 48)
                }
            } minimal: {
                Image(systemName: "alarm.fill")
            }
        }
    }

    @ViewBuilder
    private func countdownControl(_ state: AlarmPresentationState) -> some View {
        switch state.mode {
        case .countdown:
            Button(intent: PersonalAIAlarmCountdownIntent(id: state.alarmID, resume: false)) {
                Label("Pausa", systemImage: "pause.fill")
            }.buttonStyle(.bordered)
        case .paused:
            Button(intent: PersonalAIAlarmCountdownIntent(id: state.alarmID, resume: true)) {
                Label("Riprendi", systemImage: "play.fill")
            }.buttonStyle(.bordered)
        default:
            EmptyView()
        }
    }
}
#endif

@main
struct PersonalAIWidgetBundle: WidgetBundle {
    var body: some Widget {
        PersonalAIRemindersWidget()
        #if canImport(AlarmKit)
        if #available(iOS 26.0, *) { PersonalAIAlarmLiveActivity() }
        #endif
    }
}
