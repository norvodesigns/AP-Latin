import LectioCore
import SwiftUI

/// A course's grade and what it is made of — the web's /grades. Classwork,
/// unit tests and level exams, each at its best score, weighted 20, 45 and
/// 35 (LectioCore `Grades`). Every test and exam is listed, so a student can
/// see what is left and take it from here.
struct GradesView: View {
    @Environment(AppModel.self) private var model
    @Environment(\.library) private var library
    let greek: Bool

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                if let book = greek ? library?.greek?.gradebook : library?.latinGradebook {
                    let records = model.progress.lessons
                    let grade = book.grade(records)
                    summary(grade)
                    GlassPanel(title: "How it adds up") {
                        VStack(spacing: 0) {
                            ForEach(Array(grade.categories.enumerated()), id: \.element.id) { i, c in
                                if i > 0 { Hairline(color: Palette.hair) }
                                CategoryRow(category: c)
                            }
                        }
                        Text("Each piece of work counts at your best score. Only work you have done counts: a test you haven't taken yet is not a zero, and a category with nothing in it yet gives its weight to the others.")
                            .font(.footnote)
                            .foregroundStyle(Palette.inkMuted)
                            .fixedSize(horizontal: false, vertical: true)
                    }
                    if !book.exams.isEmpty {
                        GlassPanel(title: "Level exams") { items(book.exams, records: records) }
                    }
                    if !book.tests.isEmpty {
                        GlassPanel(title: "Unit tests") { items(book.tests, records: records) }
                    }
                }
            }
            .padding(.horizontal, 20)
            .padding(.vertical, 12)
            .frame(maxWidth: 760, alignment: .leading)
            .frame(maxWidth: .infinity)
        }
        .ambientBackground()
        .navigationTitle(greek ? "Greek grade" : "Latin grade")
    }

    private func summary(_ grade: CourseGrade) -> some View {
        HStack(alignment: .firstTextBaseline, spacing: 18) {
            Text(grade.letter ?? "–")
                .font(.system(size: 64, weight: .regular, design: .serif))
                .foregroundStyle(Palette.rubric)
            VStack(alignment: .leading, spacing: 4) {
                Text(grade.score.map { "\(Int(($0 * 100).rounded()))%" } ?? "No grade yet")
                    .font(.system(.title2, design: .serif))
                    .foregroundStyle(Palette.ink)
                Text(grade.score == nil
                     ? "Finish a lesson, a unit test or an exam and your grade starts here."
                     : "\(Int((grade.completion * 100).rounded()))% of the course's graded work done so far.")
                    .font(.prose(.callout))
                    .foregroundStyle(Palette.inkMuted)
                    .fixedSize(horizontal: false, vertical: true)
            }
        }
        .padding(.top, 8)
        .accessibilityElement(children: .combine)
    }

    private func items(_ list: [GradedItem], records: [String: LessonProgress]) -> some View {
        VStack(spacing: 0) {
            ForEach(Array(list.enumerated()), id: \.element.id) { i, item in
                if i > 0 { Hairline(color: Palette.hair) }
                Button { model.openLesson(item.id) } label: {
                    HStack(alignment: .firstTextBaseline, spacing: 12) {
                        VStack(alignment: .leading, spacing: 2) {
                            Text(item.place).quietLabel()
                            Text(rich: item.title)
                                .font(.system(.headline, design: .serif))
                                .foregroundStyle(Palette.ink)
                                .multilineTextAlignment(.leading)
                        }
                        Spacer(minLength: 8)
                        if let r = records[item.id] {
                            Text("\(Int((r.best * 100).rounded()))%")
                                .font(.subheadline.monospacedDigit())
                                .foregroundStyle(r.best >= Path.testPass ? Palette.correct : Palette.ink2)
                        } else {
                            Text("Not taken").font(.caption).foregroundStyle(Palette.inkFaint)
                        }
                    }
                    .padding(.vertical, 10)
                    .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .accessibilityHint("Opens it")
            }
        }
    }
}

private struct CategoryRow: View {
    let category: CategoryGrade

    var body: some View {
        HStack(alignment: .firstTextBaseline, spacing: 12) {
            VStack(alignment: .leading, spacing: 2) {
                Text(category.category.label).font(.system(.headline, design: .serif)).foregroundStyle(Palette.ink)
                Text("\(Int((category.category.weight * 100).rounded()))% of the grade · \(category.done) of \(category.total) done")
                    .font(.footnote)
                    .foregroundStyle(Palette.inkMuted)
            }
            Spacer(minLength: 8)
            Text(category.average.map { "\(Int(($0 * 100).rounded()))%" } ?? "–")
                .font(.title3.monospacedDigit())
                .foregroundStyle(category.average == nil ? Palette.inkFaint : Palette.ink)
        }
        .padding(.vertical, 10)
        .accessibilityElement(children: .combine)
    }
}
