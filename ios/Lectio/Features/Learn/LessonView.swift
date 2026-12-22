import LectioCore
import SwiftUI

/// One lesson, full screen: what it teaches, its steps one at a time, then a
/// result — the web's LessonPlayer. An exercise answered wrong comes back
/// once at the end; only the first try counts toward the score.
///
/// The page is parchment; the controls that float over it (close, Continue,
/// the feedback panel) are glass.
struct LessonView: View {
    @Environment(AppModel.self) private var model
    @Environment(\.dismiss) private var dismiss
    let place: LessonPlace

    private enum Phase { case intro, steps, done }

    @State private var phase: Phase = .intro
    @State private var queue: [Int] = []
    @State private var pos = 0
    @State private var firstTry: [Int: Bool] = [:]
    @State private var requeued: Set<Int> = []
    @State private var result: Bool?
    @State private var score = 0.0

    private var lesson: Lesson { place.lesson }
    /// What kind of lesson this is: one of the course's, or one made on the
    /// spot (a review, the Sententia of the day, a derivatives round, a
    /// sentence-builder round), known by its id.
    private enum Kind { case course, review, daily, derivatives, sentences }

    private var kind: Kind {
        let id = lesson.id
        if Course.isReview(id) { return .review }
        if Daily.isDaily(id) { return .daily }
        if Course.isDerivatives(id) { return .derivatives }
        if SentenceBuilder.isSentences(id) { return .sentences }
        return .course
    }

    private var isDaily: Bool { kind == .daily }
    /// A lesson of the Greek course.
    private var isGreek: Bool { model.content?.isGreekLesson(lesson.id) ?? false }

    /// Done, on the result screen: close the lesson. After a course lesson
    /// that's a natural pause, so the day's one full-screen ad (if the ad
    /// policy allows it) is offered once the lesson has gone.
    private func finish() {
        dismiss()
        if kind == .course { model.ads.lessonFinished() }
    }
    /// Made on the spot rather than one of the course's lessons.
    private var isSession: Bool { kind != .course }

    private var eyebrow: String {
        switch kind {
        case .course:
            let course = isGreek ? "Greek · " : ""
            if place.isExam { return "\(course)\(place.level.title) · Level exam" }
            return "\(course)\(place.level.title) · Unit \(place.unit.n) · \(lesson.isTest ? "Unit test" : "Lesson \(place.number)")"
        case .review: return "Review · from lessons you have finished"
        case .derivatives: return "Vocabulary · Latin inside English"
        case .sentences: return "Sentence builder · from the course"
        case .daily:
            let day = Daily.day(ofLesson: lesson.id)
            let date = StudyDates.dayNumber(day).map { Date(timeIntervalSince1970: Double($0) * 86_400 + 43_200) }
            let f = DateFormatter()
            f.timeZone = TimeZone(identifier: "UTC")
            f.setLocalizedDateFormatFromTemplate("EEEEMMMMd")
            return "Sententia · \(date.map(f.string(from:)) ?? day)"
        }
    }

    private var aimsLabel: String {
        switch kind {
        case .course: "You will be able to"
        case .daily: "In three minutes"
        case .review, .derivatives, .sentences: "What it's for"
        }
    }

    private var doneLabel: String {
        switch kind {
        case .course: "Lesson complete"
        case .review: "Review complete"
        case .daily: "Today's line, done"
        case .derivatives, .sentences: "Round complete"
        }
    }

    /// The result's second button: a fresh round for a generated lesson,
    /// otherwise the same lesson again.
    private var again: (label: String, action: () -> Void) {
        switch kind {
        case .review: ("Another review", { model.openReview() })
        case .derivatives: ("Another round", { model.openDerivatives() })
        case .sentences: ("Another round", { model.openSentences() })
        case .course, .daily: ("Do it again", { start() })
        }
    }
    /// Steps this build can show (content from a newer website may have kinds it doesn't know).
    private var playable: [Int] { lesson.steps.indices.filter { lesson.steps[$0] != .unknown } }
    private var exerciseCount: Int { playable.filter { lesson.steps[$0].isExercise }.count }

    var body: some View {
        NavigationStack {
            Group {
                switch phase {
                case .intro: intro
                case .steps: stepsView
                case .done: done
                }
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .background(Palette.parchment.ignoresSafeArea())
            .toolbar {
                ToolbarItem(placement: .topBarLeading) {
                    Button("Close", systemImage: "xmark") { dismiss() }
                }
                if phase == .steps {
                    ToolbarItem(placement: .principal) {
                        ProgressView(value: Double(pos), total: Double(max(queue.count, 1)))
                            .tint(Palette.rubric)
                            .frame(width: 180)
                            .accessibilityLabel("Step \(pos + 1) of \(queue.count)")
                    }
                    ToolbarItem(placement: .topBarTrailing) {
                        Text("\(pos + 1) / \(queue.count)").font(.caption.monospacedDigit()).foregroundStyle(Palette.inkMuted)
                    }
                }
            }
            .navigationBarTitleDisplayMode(.inline)
        }
        .sensoryFeedback(trigger: result) { _, new in
            switch new {
            case .some(true): .success
            case .some(false): .error
            case .none: nil
            }
        }
    }

    /* -------------------------------------------------------------- */
    /* Intro                                                            */
    /* -------------------------------------------------------------- */

    private var intro: some View {
        let previous = isSession ? nil : model.progress.lessons[lesson.id]
        return ScrollView {
            VStack(alignment: .leading, spacing: 22) {
                VStack(alignment: .leading, spacing: 8) {
                    Text(eyebrow).rubricLabel()
                    Text(rich: lesson.title)
                        .font(.system(.largeTitle, design: .serif))
                        .foregroundStyle(Palette.ink)
                    Text(rich: lesson.summary)
                        .font(.prose(.title3))
                        .foregroundStyle(Palette.ink2)
                }

                VStack(alignment: .leading, spacing: 8) {
                    Text(aimsLabel).quietLabel()
                    ForEach(lesson.objectives, id: \.self) { o in
                        HStack(alignment: .firstTextBaseline, spacing: 10) {
                            Text("·").foregroundStyle(Palette.rubric)
                            Text(rich: o).font(.prose(.body)).foregroundStyle(Palette.ink)
                        }
                    }
                }

                if !lesson.words.isEmpty {
                    VStack(alignment: .leading, spacing: 0) {
                        Text("New words").quietLabel().padding(.bottom, 8)
                        ForEach(lesson.words, id: \.latin) { w in
                            let greekWord = LessonCheck.hasGreek(w.latin)
                            let wordFont: Font = greekWord ? .latin(20, relativeTo: .body) : .latinItalic(19, relativeTo: .body)
                            Hairline(color: Palette.hair)
                            VStack(alignment: .leading, spacing: 2) {
                                Text("\(Text(w.latin).font(wordFont).foregroundStyle(Palette.ink))  \(Text(w.english).foregroundStyle(Palette.ink2))")
                                    .font(.prose(.body))
                                if greekWord {
                                    SpeakButton(text: w.latin.components(separatedBy: ",")[0], rate: 0.7)
                                }
                                if let d = w.derivatives, !d.isEmpty {
                                    Text("English: \(d.joined(separator: ", "))").font(.footnote).foregroundStyle(Palette.inkMuted)
                                }
                            }
                            .padding(.vertical, 8)
                        }
                    }
                }

                if let previous {
                    Label("Finished · best \(Int((previous.best * 100).rounded()))%", systemImage: "checkmark.seal")
                        .font(.subheadline)
                        .foregroundStyle(Palette.correct)
                }
            }
            .padding(20)
            .frame(maxWidth: 640, alignment: .leading)
            .frame(maxWidth: .infinity)
        }
        .safeAreaInset(edge: .bottom) {
            Button {
                start()
            } label: {
                Text(previous == nil ? "Begin · \(lesson.minutes) min" : "Do it again · \(lesson.minutes) min")
                    .font(.headline)
                    .frame(maxWidth: 520)
                    .padding(.vertical, 8)
            }
            .glassButton(prominent: true)
            .keyboardShortcut(.return, modifiers: [])
            .padding(.horizontal, 20)
            .padding(.bottom, 8)
        }
    }

    private func start() {
        queue = playable
        pos = 0
        firstTry = [:]
        requeued = []
        result = nil
        withAnimation(.spring(duration: 0.4)) { phase = queue.isEmpty ? .done : .steps }
    }

    /* -------------------------------------------------------------- */
    /* Steps                                                            */
    /* -------------------------------------------------------------- */

    private var stepsView: some View {
        let index = queue.isEmpty ? 0 : queue[min(pos, queue.count - 1)]
        let step = lesson.steps[index]
        return ScrollView {
            VStack(alignment: .leading, spacing: 18) {
                if (queue.firstIndex(of: index) ?? pos) < pos { Text("Once more").rubricLabel() }
                StepContent(step: step, result: result, answer: { answered(index, right: $0) })
            }
            .padding(20)
            .padding(.bottom, 20)
            .frame(maxWidth: 680, alignment: .leading)
            .frame(maxWidth: .infinity)
            .id(pos)
            .transition(.asymmetric(insertion: .move(edge: .trailing).combined(with: .opacity), removal: .opacity))
        }
        .scrollDismissesKeyboard(.interactively)
        .safeAreaInset(edge: .bottom) {
            if !step.isExercise {
                ContinueBar(action: advance)
            } else if let result {
                FeedbackPanel(right: result, step: step, onContinue: advance)
            }
        }
        .animation(.spring(duration: 0.35), value: result)
    }

    private func answered(_ index: Int, right: Bool) {
        result = right
        if firstTry[index] == nil { firstTry[index] = right }
        if !right && !requeued.contains(index) {
            requeued.insert(index)
            // Again at the end, but before any closing steps after the last
            // exercise (the Sententia's translation), which stay last.
            let lastExercise = lesson.steps.lastIndex(where: \.isExercise) ?? -1
            if let outro = queue.indices.first(where: { $0 > pos && queue[$0] > lastExercise }) {
                queue.insert(index, at: outro)
            } else {
                queue.append(index)
            }
        }
    }

    private func advance() {
        if pos + 1 < queue.count {
            withAnimation(.spring(duration: 0.4)) {
                result = nil
                pos += 1
            }
            return
        }
        let right = firstTry.values.filter { $0 }.count
        score = LessonCheck.score(right: right, of: exerciseCount)
        model.completeLesson(lesson, score: score)
        withAnimation(.spring(duration: 0.45)) {
            result = nil
            phase = .done
        }
    }

    /* -------------------------------------------------------------- */
    /* Result                                                           */
    /* -------------------------------------------------------------- */

    private var done: some View {
        let right = firstTry.values.filter { $0 }.count
        let deck = lesson.words.filter { $0.vocabId != nil }
        let next = isSession ? nil : model.lessonAfter(lesson.id)
        let (latinVerdict, gloss) = score >= 0.9 ? ("Optimē!", "Excellent.") : score >= 0.7 ? ("Bene!", "Well done.") : ("Satis.", "Enough for now. It's worth another go.")
        let verdict = isGreek ? (model.content?.greek?.verdict(score) ?? latinVerdict) : latinVerdict
        let isExam = !isSession && place.isExam
        return ScrollView {
            VStack(alignment: .leading, spacing: 24) {
                Text(doneLabel).rubricLabel()
                VStack(alignment: .leading, spacing: 4) {
                    Text(verdict).font(isGreek ? .latin(52, relativeTo: .largeTitle) : .latinItalic(52, relativeTo: .largeTitle)).foregroundStyle(Palette.rubric)
                    Text(gloss).font(.prose(.title3)).foregroundStyle(Palette.inkMuted)
                }
                FigureRow {
                    Figure(value: "\(Int((score * 100).rounded()))%", caption: "score", tint: Palette.rubric)
                    Figure(value: "\(right) / \(exerciseCount)", caption: "right first time")
                    if !deck.isEmpty { Figure(value: "\(deck.count)", caption: deck.count == 1 ? "word to your deck" : "words to your deck") }
                }
                if isExam {
                    Label("Your best score on this exam counts toward your course grade. Take it again whenever you like.", systemImage: "graduationcap")
                        .font(.prose(.body))
                        .foregroundStyle(Palette.ink2)
                } else if lesson.isTest {
                    let unit = model.content?.lessonPlace(lesson.id)?.unit.title ?? "the unit"
                    Label {
                        Text(Path.testPassed(score)
                             ? "Passed. Every lesson of \(unit) now counts as done, and its words are in your flashcards as words you know, a few coming back each day for the next three weeks."
                             : "\(Int((Path.testPass * 100).rounded()))% passes. The unit's lessons are waiting, and the test is here whenever you want another go.")
                    } icon: {
                        Image(systemName: Path.testPassed(score) ? "checkmark.seal.fill" : "arrow.uturn.backward.circle")
                            .foregroundStyle(Path.testPassed(score) ? Palette.correct : Palette.inkMuted)
                    }
                    .font(.prose(.body))
                    .foregroundStyle(Palette.ink2)
                }
                if isDaily {
                    let streak = model.dailyStreak
                    Text(streak > 1 ? "\(streak) days in a row. A new line tomorrow." : "A new line tomorrow.")
                        .font(.prose(.body))
                        .foregroundStyle(Palette.ink2)
                }
                if !deck.isEmpty {
                    Text("\(deck.map { $0.latin.components(separatedBy: ",")[0] }.joined(separator: ", ")) \(deck.count == 1 ? "is" : "are") now in your flashcards, due today. Reviewing them tomorrow is what makes them stick.")
                        .font(.prose(.body))
                        .foregroundStyle(Palette.ink2)
                }
            }
            .padding(20)
            .frame(maxWidth: 640, alignment: .leading)
            .frame(maxWidth: .infinity)
        }
        .safeAreaInset(edge: .bottom) {
            GlassGroup(spacing: 12) {
                VStack(spacing: 10) {
                    if let next {
                        Button {
                            model.activeLesson = next
                        } label: {
                            Text("Next: \(RichText.plain(next.lesson.title))").font(.headline).lineLimit(1).frame(maxWidth: 520).padding(.vertical, 8)
                        }
                        .glassButton(prominent: true)
                        .keyboardShortcut(.return, modifiers: [])
                    }
                    HStack(spacing: 10) {
                        let choice = self.again
                        Button { choice.action() } label: { Text(choice.label).frame(maxWidth: .infinity).padding(.vertical, 4) }
                            .glassButton()
                        if next == nil {
                            Button { finish() } label: { Text("Done").frame(maxWidth: .infinity).padding(.vertical, 4) }
                                .glassButton(prominent: true)
                                .keyboardShortcut(.return, modifiers: [])
                        } else {
                            Button { finish() } label: { Text("Done").frame(maxWidth: .infinity).padding(.vertical, 4) }
                                .glassButton()
                        }
                    }
                    .frame(maxWidth: 520)
                }
            }
            .padding(.horizontal, 20)
            .padding(.bottom, 8)
        }
    }
}

/* ------------------------------------------------------------------ */
/* The bars at the bottom                                              */
/* ------------------------------------------------------------------ */

private struct ContinueBar: View {
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            Text("Continue").font(.headline).frame(maxWidth: 520).padding(.vertical, 8)
        }
        .glassButton(prominent: true)
        .keyboardShortcut(.return, modifiers: [])
        .padding(.horizontal, 20)
        .padding(.bottom, 8)
    }
}

/// Right or not, the answer when it was wrong, why, and Continue — glass,
/// floating over the page.
private struct FeedbackPanel: View {
    let right: Bool
    let step: LessonStep
    let onContinue: () -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            Label(right ? "Rēctē — right" : "Not quite", systemImage: right ? "checkmark.circle.fill" : "xmark.circle.fill")
                .font(.headline)
                .foregroundStyle(right ? Palette.correct : Palette.incorrect)
            if !right, let correct = correctAnswer {
                Text("\(Text("Answer  ").font(.caption.weight(.semibold)).foregroundStyle(Palette.inkMuted))\(Text(correct).font(.latin(19, relativeTo: .body)).foregroundStyle(Palette.ink))")
            }
            if let explain {
                Text(rich: explain).font(.prose(.callout)).foregroundStyle(Palette.ink2)
            }
            if !right {
                Text("This one comes back at the end.").font(.caption).foregroundStyle(Palette.inkMuted)
            }
            Button(action: onContinue) {
                Text("Continue").font(.headline).frame(maxWidth: .infinity).padding(.vertical, 6)
            }
            .glassButton(prominent: true)
            .keyboardShortcut(.return, modifiers: [])
            .padding(.top, 4)
        }
        .padding(18)
        .frame(maxWidth: 560, alignment: .leading)
        .lectioGlass(in: .rect(cornerRadius: 26))
        .padding(.horizontal, 14)
        .padding(.bottom, 6)
        .transition(.move(edge: .bottom).combined(with: .opacity))
    }

    private var correctAnswer: String? {
        switch step {
        case .choice(let s): RichText.plain(s.options[s.answer])
        case .type(let s): s.answers.first
        case .translate(let s): s.answers.first
        case .build(let s): s.answer.joined(separator: " ")
        default: nil
        }
    }

    private var explain: String? {
        switch step {
        case .choice(let s): s.explain
        case .type(let s): s.explain
        case .translate(let s): s.explain
        case .build(let s): s.explain ?? (s.anyOrder == true && right ? "Any order of these words is good \(s.lang == .grc ? "Greek" : "Latin")." : nil)
        case .match: right ? nil : "All matched in the end. The pairs you missed are worth a second look."
        default: nil
        }
    }
}
