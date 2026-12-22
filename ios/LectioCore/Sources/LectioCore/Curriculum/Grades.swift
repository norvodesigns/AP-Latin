import Foundation

/// A course grade, the way a school would give one — a port of the web's
/// src/lib/grades.ts.
///
///     Classwork   20%  every lesson finished, at its best score
///     Unit tests  45%  every unit test taken, at its best score
///     Exams       35%  every level exam taken, at its best score
///
/// Only work done counts: a test not yet taken is not a zero. A category
/// with nothing in it gives its weight to the others. Lessons a passed unit
/// test counted as done (no attempts) are not classwork.
public enum GradeCategory: String, CaseIterable, Sendable, Identifiable {
    case classwork, tests, exams

    public var id: Self { self }

    public var weight: Double {
        switch self {
        case .classwork: 0.2
        case .tests: 0.45
        case .exams: 0.35
        }
    }

    public var label: String {
        switch self {
        case .classwork: "Classwork"
        case .tests: "Unit tests"
        case .exams: "Level exams"
        }
    }
}

/// What a course grades, by lesson id.
public struct GradedCourse: Sendable, Hashable {
    public let classwork: [String]
    public let tests: [String]
    public let exams: [String]

    public init(classwork: [String], tests: [String], exams: [String]) {
        self.classwork = classwork
        self.tests = tests
        self.exams = exams
    }

    func ids(_ category: GradeCategory) -> [String] {
        switch category {
        case .classwork: classwork
        case .tests: tests
        case .exams: exams
        }
    }
}

public struct CategoryGrade: Sendable, Hashable, Identifiable {
    public let category: GradeCategory
    /// Average best score, 0–1, or nil when nothing in it is done.
    public let average: Double?
    public let done: Int
    public let total: Int
    public var id: GradeCategory { category }
}

public struct CourseGrade: Sendable, Hashable {
    /// 0–1, or nil before any graded work.
    public let score: Double?
    public let letter: String?
    public let categories: [CategoryGrade]
    /// Share of all graded work done, 0–1.
    public let completion: Double
}

public enum Grades {
    public static func courseGrade(_ course: GradedCourse, records: [String: LessonProgress]) -> CourseGrade {
        let categories = GradeCategory.allCases.map { category -> CategoryGrade in
            let ids = course.ids(category)
            let scores = ids.compactMap { id -> Double? in
                guard let r = records[id] else { return nil }
                if category == .classwork && r.attempts < 1 { return nil }
                return Swift.max(0, Swift.min(1, r.best))
            }
            return CategoryGrade(
                category: category,
                average: scores.isEmpty ? nil : scores.reduce(0, +) / Double(scores.count),
                done: scores.count,
                total: ids.count
            )
        }
        let live = categories.filter { $0.average != nil }
        let weight = live.reduce(0) { $0 + $1.category.weight }
        let score: Double? = weight > 0 ? live.reduce(0) { $0 + $1.category.weight * ($1.average ?? 0) } / weight : nil
        let total = categories.reduce(0) { $0 + $1.total }
        let done = categories.reduce(0) { $0 + $1.done }
        return CourseGrade(
            score: score.map { ($0 * 1000).rounded() / 1000 },
            letter: score.map(letter),
            categories: categories,
            completion: total > 0 ? Double(done) / Double(total) : 0
        )
    }

    /// The usual American scale: 93 an A, 90 an A−, 87 a B+, and so on.
    public static func letter(_ score: Double) -> String {
        let p = Int((score * 100).rounded())
        let scale: [(Int, String)] = [(93, "A"), (90, "A−"), (87, "B+"), (83, "B"), (80, "B−"), (77, "C+"),
                                      (73, "C"), (70, "C−"), (67, "D+"), (63, "D"), (60, "D−")]
        return scale.first { p >= $0.0 }?.1 ?? "F"
    }
}

/// A unit test or level exam as the grades screen lists it.
public struct GradedItem: Sendable, Hashable, Identifiable {
    public let id: String
    public let title: String
    /// "Prīma · Unit 3".
    public let place: String
}

/// What a course grades, with the tests and exams named — the web's
/// src/data/grading.ts.
public struct Gradebook: Sendable {
    public let course: GradedCourse
    public let tests: [GradedItem]
    public let exams: [GradedItem]

    public init(levels: [CurriculumLevel], exams: [LessonPlace]) {
        var classwork: [String] = []
        var tests: [GradedItem] = []
        for level in levels {
            for unit in level.units {
                for lesson in unit.lessons {
                    if lesson.isTest {
                        let place = level.isVocabulary ? "\(level.title) · \(unit.title)" : "\(level.title) · Unit \(unit.n)"
                        tests.append(GradedItem(id: lesson.id, title: unit.title, place: place))
                    } else {
                        classwork.append(lesson.id)
                    }
                }
            }
        }
        let examItems = exams.map { GradedItem(id: $0.lesson.id, title: $0.lesson.title, place: "\($0.level.title) · \($0.level.subtitle)") }
        course = GradedCourse(classwork: classwork, tests: tests.map(\.id), exams: examItems.map(\.id))
        self.tests = tests
        self.exams = examItems
    }

    public func grade(_ records: [String: LessonProgress]) -> CourseGrade {
        Grades.courseGrade(course, records: records)
    }
}
