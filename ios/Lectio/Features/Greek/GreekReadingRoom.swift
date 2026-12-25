import LectioCore
import SwiftUI

/// The Greek reading room, the web's /greek/read: the New Testament and the
/// must-read classical texts, easiest first.
struct GreekReadIndexView: View {
    @Environment(AppModel.self) private var model
    @Environment(\.library) private var library

    var body: some View {
        NavigationStack {
            if let greek = library?.greek {
                List {
                    CourseSwitch()
                        .listRowBackground(Color.clear)
                        .listRowSeparator(.hidden)
                    Text("The New Testament and the classical Greek everyone should read, easiest first. Tap any word for its meaning and parsing, and show the English when you want it.")
                        .font(.prose(.callout))
                        .foregroundStyle(Palette.inkMuted)
                        .listRowBackground(Color.clear)
                    ForEach(greek.stages) { stage in
                        let passages = greek.passages(atStage: stage.stage)
                        if !passages.isEmpty {
                            Section {
                                ForEach(passages) { passage in
                                    NavigationLink(value: passage) { GreekPassageRow(passage: passage) }
                                        .listRowBackground(Color.clear)
                                }
                            } header: {
                                VStack(alignment: .leading, spacing: 2) {
                                    Text("Stage \(stage.stage)").rubricLabel()
                                    Text(stage.label).font(.prose(.subheadline)).foregroundStyle(Palette.ink2).textCase(nil)
                                }
                            }
                        }
                    }
                }
                .listStyle(.plain)
                .readableColumn()
                .pageBackground()
                .navigationTitle("Greek Reading Room")
                .navigationDestination(for: GreekPassage.self) { GreekReaderView(passage: $0) }
            }
        }
    }
}

private struct GreekPassageRow: View {
    let passage: GreekPassage

    var body: some View {
        VStack(alignment: .leading, spacing: 3) {
            Text("\(passage.author) · \(passage.citation)").quietLabel()
            Text(passage.title)
                .font(.system(.headline, design: .serif))
                .foregroundStyle(Palette.ink)
            Text(passage.summary)
                .font(.prose(.subheadline))
                .foregroundStyle(Palette.inkMuted)
                .lineLimit(2)
        }
        .padding(.vertical, 4)
    }
}

/// Which word of a reading is open in the word sheet.
private struct PickedWord: Identifiable, Hashable {
    let line: Int
    let word: Int
    var id: String { "\(line)-\(word)" }
}

/// A Greek reading, every word tappable for its dictionary form, meaning
/// and parsing; the English verse by verse, or hidden for a cold read; the
/// words already in the flashcard deck marked, if wanted; and the whole
/// passage, or any word, read aloud.
struct GreekReaderView: View {
    @Environment(AppModel.self) private var model
    @Environment(\.library) private var library
    let passage: GreekPassage

    @State private var picked: PickedWord?
    @State private var showEnglish = false
    @State private var markKnown = false

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 18) {
                header
                toolbar
                if markKnown {
                    Text("\(Int((knownShare * 100).rounded()))% of these words are in your Greek flashcards.")
                        .font(.caption)
                        .foregroundStyle(Palette.correct)
                }
                lines
                about
            }
            .padding(20)
            .padding(.bottom, 30)
            .frame(maxWidth: 720, alignment: .leading)
            .frame(maxWidth: .infinity)
        }
        .pageBackground()
        .navigationTitle(passage.citation)
        .navigationBarTitleDisplayMode(.inline)
        .sheet(item: $picked) { p in
            if let token = passage.lines[safe: p.line]?.w[safe: p.word] {
                GreekWordSheet(token: token, gloss: passage.glosses[token.lemma])
                    .presentationDetents([.medium, .large])
                    .presentationBackgroundInteraction(.enabled(upThrough: .medium))
            }
        }
        .onDisappear { GreekSpeech.shared.stop() }
    }

    private var header: some View {
        VStack(alignment: .leading, spacing: 8) {
            Text("\(passage.author) · \(passage.citation)").rubricLabel()
            Text(passage.title)
                .font(.system(.largeTitle, design: .serif))
                .foregroundStyle(Palette.ink)
            Text(passage.summary)
                .font(.prose(.body))
                .foregroundStyle(Palette.ink2)
        }
    }

    private var wholeText: String {
        passage.lines.map { $0.w.map(\.text).joined(separator: " ") }.joined(separator: " ")
    }

    private var toolbar: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 10) {
                Toggle("English", isOn: $showEnglish.animation())
                    .toggleStyle(.button)
                Toggle("Mark words I know", isOn: $markKnown.animation())
                    .toggleStyle(.button)
                SpeakButton(text: wholeText, label: "Read aloud")
            }
            .font(.footnote.weight(.semibold))
            .tint(Palette.rubric)
        }
    }

    private func isKnown(_ token: GreekToken) -> Bool {
        guard let word = library?.greek?.word(lemma: token.lemma) else { return false }
        return model.greekVocab[word.id] != nil
    }

    private var knownShare: Double {
        let tokens = passage.tokens
        return tokens.isEmpty ? 0 : Double(tokens.filter(isKnown).count) / Double(tokens.count)
    }

    private var lines: some View {
        let englishAt = Dictionary(passage.english.map { ($0.n, $0.en) }, uniquingKeysWith: { a, _ in a })
        return VStack(alignment: .leading, spacing: 14) {
            ForEach(Array(passage.lines.enumerated()), id: \.offset) { li, line in
                lineView(li, line, english: showEnglish ? englishAt[line.n] : nil)
            }
        }
        .padding(.vertical, 6)
    }

    private func lineView(_ li: Int, _ line: GreekLine, english: String?) -> some View {
        HStack(alignment: .firstTextBaseline, spacing: 10) {
            Text(line.n)
                .font(.caption.monospacedDigit())
                .foregroundStyle(Palette.inkFaint)
                .frame(minWidth: 30, alignment: .trailing)
            VStack(alignment: .leading, spacing: 6) {
                FlowLayout(lineSpacing: 6) {
                    ForEach(Array(line.w.enumerated()), id: \.offset) { wi, token in
                        let here = PickedWord(line: li, word: wi)
                        word(token, picked: picked == here, known: markKnown && isKnown(token)) { picked = here }
                    }
                }
                if let english {
                    Text(english)
                        .font(.prose(.callout))
                        .foregroundStyle(Palette.ink2)
                        .fixedSize(horizontal: false, vertical: true)
                }
            }
        }
    }

    private var about: some View {
        VStack(alignment: .leading, spacing: 10) {
            Hairline()
            Text("About this reading").quietLabel()
            Text(passage.context)
                .font(.prose(.callout))
                .foregroundStyle(Palette.ink2)
                .fixedSize(horizontal: false, vertical: true)
            if let notice = passage.notice, !notice.isEmpty {
                Text("Notice").quietLabel().padding(.top, 4)
                ForEach(notice, id: \.self) { n in
                    HStack(alignment: .firstTextBaseline, spacing: 8) {
                        Text("·").foregroundStyle(Palette.rubric)
                        Text(rich: n).font(.prose(.callout)).foregroundStyle(Palette.ink2)
                    }
                }
            }
            Text(credit)
                .font(.caption2)
                .foregroundStyle(Palette.inkFaint)
                .padding(.top, 6)
                .fixedSize(horizontal: false, vertical: true)
        }
    }

    private var credit: String {
        let english = passage.translation.map { "English: \($0)." } ?? "English: Lectio's own."
        return "Greek text and word analysis: \(passage.source). \(english)"
    }

    private func word(_ token: GreekToken, picked: Bool, known: Bool, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Text(token.text)
                .font(.latin(23, relativeTo: .title3, scale: model.latinScale))
                .foregroundStyle(picked ? Palette.rubric : Palette.ink)
                .underline(known, color: Palette.correct)
                .padding(.trailing, 6)
                .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityHint("Shows its meaning and parsing")
    }
}

/// A tapped word: its form (and the sound of it), its dictionary form and
/// meaning, its part of speech and parsing, and a way into the flashcards.
private struct GreekWordSheet: View {
    @Environment(AppModel.self) private var model
    @Environment(\.library) private var library
    let token: GreekToken
    let gloss: GreekGloss?

    var body: some View {
        let parse = library?.greek?.describe(token.tag)
        let word = library?.greek?.word(lemma: token.lemma)
        ScrollView {
            VStack(alignment: .leading, spacing: 14) {
                HStack(alignment: .center, spacing: 12) {
                    Text(token.form)
                        .font(.latin(34, relativeTo: .largeTitle))
                        .foregroundStyle(Palette.ink)
                    SpeakButton(text: token.form, rate: 0.7)
                }
                VStack(alignment: .leading, spacing: 3) {
                    Text("Dictionary form").quietLabel()
                    Text(gloss?.e ?? token.lemma)
                        .font(.latin(24, relativeTo: .title2))
                        .foregroundStyle(Palette.ink)
                    Text(gloss?.g ?? "—")
                        .font(.prose(.title3))
                        .foregroundStyle(Palette.ink2)
                        .fixedSize(horizontal: false, vertical: true)
                }
                if let parse {
                    VStack(alignment: .leading, spacing: 3) {
                        Text(parse.partOfSpeech).quietLabel()
                        if !parse.parsing.isEmpty {
                            Text(parse.parsing)
                                .font(.prose(.body))
                                .foregroundStyle(Palette.ink)
                                .fixedSize(horizontal: false, vertical: true)
                        }
                    }
                }
                if let word {
                    if model.greekVocab[word.id] != nil {
                        Label("In your flashcards", systemImage: "checkmark.circle.fill")
                            .font(.subheadline.weight(.semibold))
                            .foregroundStyle(Palette.correct)
                    } else {
                        Button {
                            model.update { $0.seedGreekVocab([word.id]) }
                        } label: {
                            Label("Add to flashcards", systemImage: "plus.rectangle.on.rectangle")
                                .font(.subheadline.weight(.semibold))
                        }
                        .glassButton()
                    }
                    Text("Used \(word.freq) times in the New Testament.")
                        .font(.caption)
                        .foregroundStyle(Palette.inkMuted)
                }
            }
            .padding(24)
            .frame(maxWidth: .infinity, alignment: .leading)
        }
        .background(Palette.parchment.ignoresSafeArea())
    }
}

private extension Array {
    /// The element at `index`, or nil when it is out of range.
    subscript(safe index: Int) -> Element? { indices.contains(index) ? self[index] : nil }
}
