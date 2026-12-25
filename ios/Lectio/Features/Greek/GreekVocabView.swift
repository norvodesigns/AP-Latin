import LectioCore
import SwiftUI

nonisolated struct GreekSession: Identifiable, Sendable {
    let id = UUID()
    let queue: [String]
}

/// Greek flashcards, the web's /greek/vocab: spaced repetition (SM-2) over
/// the New Testament's words, in their own deck. Words join it from the
/// lessons, from a tap in the reading room, or here, the commonest first.
struct GreekVocabView: View {
    @Environment(AppModel.self) private var model
    @Environment(\.library) private var library
    @State private var session: GreekSession?
    @State private var batch = 20

    var body: some View {
        NavigationStack {
            if let greek = library?.greek {
                content(greek)
                    .fullScreenCover(item: $session) { GreekFlashcardsView(session: $0) }
            }
        }
    }

    private func content(_ greek: GreekLibrary) -> some View {
        let deck = model.greekVocab
        let today = StudyDates.today()
        let due = deck.values.filter { $0.due <= today }.sorted { ($0.due, $0.id) < ($1.due, $1.id) }.map(\.id)
        let known = deck.values.filter { $0.interval >= Path.knownInterval }.count
        let fresh = Array(greek.vocab.lazy.filter { deck[$0.id] == nil }.prefix(batch).map(\.id))
        let mine = greek.vocab.filter { deck[$0.id] != nil }
        return ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                CourseSwitch()
                VStack(alignment: .leading, spacing: 6) {
                    Text("Greek words")
                        .font(.system(.title, design: .serif))
                        .foregroundStyle(Palette.ink)
                    Text("The words of the New Testament, commonest first. A few minutes a day keeps them: each card comes back just before you would forget it.")
                        .font(.prose(.body))
                        .foregroundStyle(Palette.inkMuted)
                }
                .padding(.top, 8)

                FigureRow(spacing: 26) {
                    Figure(value: "\(due.count)", caption: "due today", tint: Palette.rubric)
                    Figure(value: "\(deck.count)", caption: "in your deck")
                    Figure(value: "\(known)", caption: "known")
                }

                GlassPanel(title: "Review") {
                    if due.isEmpty {
                        Text(deck.isEmpty ? "Your deck is empty. Lessons add their words, or add the commonest words below." : "Nothing due. The next cards come back tomorrow.")
                            .font(.prose(.callout))
                            .foregroundStyle(Palette.inkMuted)
                    } else {
                        Button {
                            session = GreekSession(queue: due)
                        } label: {
                            Label("Review \(due.count) \(due.count == 1 ? "card" : "cards")", systemImage: "rectangle.on.rectangle.angled")
                                .font(.headline)
                                .frame(maxWidth: .infinity)
                                .padding(.vertical, 6)
                        }
                        .glassButton(prominent: true)
                    }
                }

                GlassPanel(title: "New words") {
                    if fresh.isEmpty {
                        Text("Every word on the list is in your deck.")
                            .font(.prose(.callout))
                            .foregroundStyle(Palette.inkMuted)
                    } else {
                        Stepper("\(batch) at a time", value: $batch, in: 5...50, step: 5)
                            .font(.subheadline)
                        Button {
                            model.update { $0.seedGreekVocab(fresh) }
                            session = GreekSession(queue: fresh)
                        } label: {
                            Label("Learn the next \(fresh.count) commonest", systemImage: "plus.rectangle.on.rectangle")
                                .font(.subheadline.weight(.semibold))
                                .frame(maxWidth: .infinity)
                                .padding(.vertical, 2)
                        }
                        .glassButton()
                    }
                }

                if !mine.isEmpty {
                    GlassPanel(title: "Your deck", trailing: "\(mine.count)") {
                        LazyVStack(alignment: .leading, spacing: 0) {
                            ForEach(mine.prefix(300)) { w in
                                GreekWordRow(word: w, card: deck[w.id])
                            }
                        }
                    }
                }
            }
            .padding(.horizontal, 20)
            .padding(.bottom, 40)
            .frame(maxWidth: 760, alignment: .leading)
            .frame(maxWidth: .infinity)
        }
        .ambientBackground()
        .navigationTitle("Greek Vocab")
    }
}

private struct GreekWordRow: View {
    let word: GreekWord
    let card: VocabCard?

    var body: some View {
        HStack(alignment: .firstTextBaseline, spacing: 12) {
            Text(word.entry)
                .font(.latin(19, relativeTo: .body))
                .foregroundStyle(Palette.ink)
            Text(word.gloss)
                .font(.prose(.subheadline))
                .foregroundStyle(Palette.ink2)
                .lineLimit(1)
            Spacer(minLength: 8)
            if let card {
                Text(card.interval >= Path.knownInterval ? "known" : card.reviews == 0 ? "new" : "learning")
                    .font(.caption2)
                    .foregroundStyle(card.interval >= Path.knownInterval ? Palette.correct : Palette.inkFaint)
            }
        }
        .padding(.vertical, 7)
        .accessibilityElement(children: .combine)
    }
}

/// One review session over Greek cards: the word, then (turned over) its
/// entry and meaning. The same two answers as the Latin cards: "Practice
/// again" (SM-2 quality 0, back at the end of the session) and "Got it" (4).
private struct GreekFlashcardsView: View {
    @Environment(AppModel.self) private var model
    @Environment(\.library) private var library
    @Environment(\.dismiss) private var dismiss
    let session: GreekSession

    @State private var queue: [String] = []
    @State private var reviewed = 0
    @State private var flipped = false
    @State private var started = false

    var body: some View {
        NavigationStack {
            VStack(spacing: 24) {
                if let id = queue.first, let word = library?.greek?.word(id) {
                    HStack {
                        Text("\(queue.count) to go").quietLabel()
                        Spacer()
                    }
                    Spacer(minLength: 0)
                    card(word)
                        .id(id + "\(reviewed)")
                        .transition(.asymmetric(insertion: .move(edge: .trailing).combined(with: .opacity),
                                                removal: .move(edge: .leading).combined(with: .opacity)))
                    Spacer(minLength: 0)
                    controls(id)
                } else if started {
                    finished
                }
            }
            .padding(20)
            .frame(maxWidth: 560)
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .background(Palette.parchment.ignoresSafeArea())
            .toolbar {
                ToolbarItem(placement: .topBarLeading) {
                    Button("Done", systemImage: "xmark") { dismiss() }
                }
            }
        }
        .onAppear {
            guard !started else { return }
            queue = session.queue
            started = true
        }
        .onDisappear { GreekSpeech.shared.stop() }
    }

    private func card(_ word: GreekWord) -> some View {
        VStack(spacing: 14) {
            Text(word.lemma)
                .font(.latin(44, relativeTo: .largeTitle))
                .foregroundStyle(Palette.ink)
                .multilineTextAlignment(.center)
            SpeakButton(text: word.lemma, rate: 0.7)
            if flipped {
                Hairline()
                Text(word.entry)
                    .font(.latin(24, relativeTo: .title2))
                    .foregroundStyle(Palette.ink)
                    .multilineTextAlignment(.center)
                Text(word.gloss)
                    .font(.prose(.title3))
                    .foregroundStyle(Palette.ink2)
                    .multilineTextAlignment(.center)
                Text("Used \(word.freq) times in the New Testament")
                    .font(.caption)
                    .foregroundStyle(Palette.inkMuted)
            } else {
                Text("Tap to turn over").font(.caption2).foregroundStyle(Palette.inkFaint)
            }
        }
        .padding(28)
        .frame(maxWidth: .infinity, minHeight: 260)
        .background(Palette.slip, in: .rect(cornerRadius: 22))
        .overlay(RoundedRectangle(cornerRadius: 22).strokeBorder(Palette.rule, lineWidth: 0.5))
        .shadow(color: .black.opacity(0.07), radius: 16, y: 6)
        .contentShape(Rectangle())
        .onTapGesture { withAnimation(.spring(duration: 0.45)) { flipped.toggle() } }
        .accessibilityAddTraits(.isButton)
        .accessibilityHint(flipped ? "" : "Double-tap to turn the card over")
    }

    private func controls(_ id: String) -> some View {
        GlassGroup(spacing: 16) {
            if flipped {
                HStack(spacing: 16) {
                    Button { grade(id, quality: 0) } label: {
                        Label("Practice again", systemImage: "arrow.counterclockwise")
                            .frame(maxWidth: .infinity).padding(.vertical, 6)
                    }
                    .glassButton()
                    .keyboardShortcut("1", modifiers: [])
                    Button { grade(id, quality: 4) } label: {
                        Label("Got it", systemImage: "checkmark")
                            .frame(maxWidth: .infinity).padding(.vertical, 6)
                    }
                    .glassButton(prominent: true)
                    .keyboardShortcut("2", modifiers: [])
                }
            } else {
                Button {
                    withAnimation(.spring(duration: 0.45)) { flipped = true }
                } label: {
                    Label("Show answer", systemImage: "eye")
                        .frame(maxWidth: .infinity).padding(.vertical, 6)
                }
                .glassButton()
                .keyboardShortcut(.space, modifiers: [])
            }
        }
        .font(.headline)
        .sensoryFeedback(.impact(weight: .light), trigger: reviewed)
    }

    private var finished: some View {
        VStack(spacing: 16) {
            Image(systemName: "checkmark.seal")
                .font(.system(size: 56))
                .foregroundStyle(Palette.correct)
            Text("Session complete").font(.system(.title, design: .serif))
            Text("\(reviewed) review\(reviewed == 1 ? "" : "s"). The next ones are scheduled.")
                .font(.prose(.callout))
                .foregroundStyle(Palette.inkMuted)
                .multilineTextAlignment(.center)
            Button("Done") { dismiss() }
                .glassButton(prominent: true)
                .padding(.top, 8)
        }
        .frame(maxHeight: .infinity)
    }

    private func grade(_ id: String, quality: Int) {
        model.update { $0.reviewGreekVocab(id, quality: quality) }
        reviewed += 1
        withAnimation(.spring(duration: 0.4)) {
            flipped = false
            queue.removeFirst()
            if quality < 3 { queue.append(id) }
        }
    }
}
