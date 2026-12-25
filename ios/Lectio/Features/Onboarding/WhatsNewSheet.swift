import LectioCore
import SwiftUI

/// This release's news, for the sheet below. For the next release, raise
/// `release` and rewrite `items`; everyone who saw this one sees that one
/// once. The website announces the same release in src/components/SplashScreen.tsx.
enum WhatsNew {
    static let release = "1.3"

    struct Item: Identifiable {
        let symbol: String
        let pigment: Pigment
        let title: String
        let detail: String
        var id: String { title }
    }

    static let items: [Item] = [
        Item(
            symbol: "character.book.closed", pigment: .woad,
            title: "Learn Greek",
            detail: "Lectio now teaches Koine Greek, from the alphabet up. Use the Latin and Greek switch at the top of Today, Read or Vocab."
        ),
        Item(
            symbol: "book.closed", pigment: .minium,
            title: "A Greek reading room",
            detail: "The New Testament and the must-read classical texts, easiest first. Tap any word for its meaning and parsing."
        ),
        Item(
            symbol: "speaker.wave.2", pigment: .verdigris,
            title: "Hear the Greek",
            detail: "Play a word, a line or a whole passage aloud."
        ),
        Item(
            symbol: "rectangle.on.rectangle.angled", pigment: .azurite,
            title: "Greek flashcards",
            detail: "The words of the New Testament, commonest first, in a deck of their own."
        ),
        Item(
            symbol: "graduationcap", pigment: .gilt,
            title: "A grade in each course",
            detail: "Classwork, unit tests and level exams add up to a grade, in Latin and in Greek."
        ),
    ]
}

/// Once per release, over Today: what's new, and a button to get on with it.
/// Swiping it away counts as seen too (`markWhatsNewSeen` runs on dismiss).
struct WhatsNewSheet: View {
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        ScrollView {
            VStack(spacing: 28) {
                VStack(spacing: 6) {
                    Text("Lectio").font(.wordmark(56)).foregroundStyle(Palette.rubric)
                    Text("What's new in \(WhatsNew.release)").rubricLabel()
                }
                .padding(.top, 36)
                .accessibilityElement(children: .combine)
                .accessibilityAddTraits(.isHeader)

                VStack(alignment: .leading, spacing: 22) {
                    ForEach(WhatsNew.items) { item in
                        Row(item: item)
                    }
                }
            }
            .padding(.horizontal, 28)
            .padding(.bottom, 24)
            .frame(maxWidth: 520)
            .frame(maxWidth: .infinity)
        }
        .scrollBounceBehavior(.basedOnSize)
        .safeAreaInset(edge: .bottom, spacing: 0) {
            Button {
                dismiss()
            } label: {
                Text("Continue")
                    .font(.headline).frame(maxWidth: .infinity).padding(.vertical, 8)
            }
            .glassButton(prominent: true)
            .tint(Palette.rubric)
            .padding(.horizontal, 24)
            .padding(.vertical, 12)
            .frame(maxWidth: 480)
            .frame(maxWidth: .infinity)
        }
        .ambientBackground()
    }

    private struct Row: View {
        let item: WhatsNew.Item

        var body: some View {
            HStack(alignment: .top, spacing: 16) {
                // Each in one of the eight highlighter pigments, drawn as the
                // Reader draws a highlight behind a word.
                Image(systemName: item.symbol)
                    .font(.title3.weight(.medium))
                    .foregroundStyle(Ink.fill(item.pigment))
                    .frame(width: 44, height: 44)
                    .background(Ink.wash(item.pigment), in: .circle)
                    .accessibilityHidden(true)
                VStack(alignment: .leading, spacing: 4) {
                    Text(item.title)
                        .font(.system(.headline, design: .serif))
                        .foregroundStyle(Palette.ink)
                    Text(item.detail)
                        .font(.prose(.subheadline))
                        .foregroundStyle(Palette.inkMuted)
                        .fixedSize(horizontal: false, vertical: true)
                }
                Spacer(minLength: 0)
            }
            .accessibilityElement(children: .combine)
        }
    }
}
