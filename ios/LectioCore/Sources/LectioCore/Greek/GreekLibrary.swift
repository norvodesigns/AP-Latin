import Foundation

/// The Koine Greek course, reading room and word list — the web's
/// src/data/greek, exported as `greek.json`.
///
/// The course has the Latin course's shape (levels, units, lessons, unit
/// tests) and plays in the same lesson screen; each level ends in an exam.
/// Every word of every reading carries its lemma and a morphology tag, and
/// the file spells each tag out once (`describe`), so a tapped word shows
/// what the website's word card shows.

/// A word of the Greek New Testament's frequency list.
public struct GreekWord: Decodable, Sendable, Hashable, Identifiable {
    /// "grc-3056": Strong's number.
    public let id: String
    public let lemma: String
    /// The dictionary entry, as "λόγος, ου, ὁ".
    public let entry: String
    public let gloss: String
    /// Part of speech, one letter of the tag alphabet.
    public let pos: String
    /// Times used in the New Testament.
    public let freq: Int
    /// 1 for the commonest word.
    public let rank: Int
}

/// A lemma's meaning in a reading, and its dictionary entry when that says more.
public struct GreekGloss: Decodable, Sendable, Hashable {
    public let g: String
    public let e: String?
}

/// One word of a reading: as printed (punctuation included), its lemma, its tag.
public struct GreekToken: Decodable, Sendable, Hashable {
    public let text: String
    public let lemma: String
    public let tag: String

    public init(from decoder: any Decoder) throws {
        var c = try decoder.unkeyedContainer()
        text = try c.decode(String.self)
        lemma = try c.decode(String.self)
        tag = try c.decode(String.self)
    }

    /// The word without the punctuation printed with it.
    public var form: String {
        String(text.unicodeScalars.filter { !GreekToken.punctuation.contains($0) }.map(Character.init))
    }

    private static let punctuation: Set<Unicode.Scalar> = Set(".,;·:!?’'“”\"()—\u{0387}\u{037E}".unicodeScalars)
}

public struct GreekLine: Decodable, Sendable, Hashable {
    /// Verse, line or section: "16", "332", "17a", "1.1".
    public let n: String
    public let w: [GreekToken]
}

/// English for the lines from `n` up to the next chunk.
public struct GreekEnglish: Decodable, Sendable, Hashable {
    public let n: String
    public let en: String
}

public struct GreekPassage: Decodable, Sendable, Identifiable {
    public let id: String
    /// "nt" or "classical".
    public let corpus: String
    public let author: String
    public let work: String
    public let title: String
    public let citation: String
    /// Verse lines (true) or prose sections (false).
    public let verse: Bool
    /// Where the Greek and its analysis come from.
    public let source: String
    /// Who translated the English, or nil when it is Lectio's own.
    public let translation: String?
    /// 1 to 4, for ordering the reading room.
    public let stage: Int
    public let summary: String
    public let context: String
    public let notice: [String]?
    public let lines: [GreekLine]
    public let english: [GreekEnglish]
    /// Every lemma in the reading with a gloss.
    public let glosses: [String: GreekGloss]

    public var isNewTestament: Bool { corpus == "nt" }
    public var tokens: [GreekToken] { lines.flatMap(\.w) }
}

extension GreekPassage: Hashable {
    public static func == (a: GreekPassage, b: GreekPassage) -> Bool { a.id == b.id }
    public func hash(into hasher: inout Hasher) { hasher.combine(id) }
}

public struct GreekStage: Decodable, Sendable, Hashable, Identifiable {
    public let stage: Int
    public let label: String
    public var id: Int { stage }
}

/// A morphology tag spelled out: "noun", "nominative singular masculine".
public struct GreekParse: Sendable, Hashable {
    public let partOfSpeech: String
    public let parsing: String
}

public struct GreekLibrary: Sendable {
    /// The course's levels, Alpha to Epsilon, as a `Course`.
    public let course: Course
    /// Each level's exam, with its level, in course order.
    public let exams: [LessonPlace]
    public let passages: [GreekPassage]
    public let stages: [GreekStage]
    /// The New Testament's words, commonest first.
    public let vocab: [GreekWord]
    /// A lesson's verdict in Greek: excellent, well done, enough.
    public let verdicts: [String]

    private let tags: [String: GreekParse]
    private let passageIndex: [String: Int]
    private let examIndex: [String: Int]
    private let wordById: [String: GreekWord]
    private let wordByLemma: [String: GreekWord]

    init(file: GreekFile) {
        course = Course(levels: file.levels)
        let levels = Dictionary(file.levels.map { ($0.id, $0) }, uniquingKeysWith: { a, _ in a })
        exams = file.exams.compactMap { e in levels[e.levelId].map { LessonPlace.exam(e.exam, of: $0) } }
        passages = file.passages
        stages = file.stages.sorted { $0.stage < $1.stage }
        vocab = file.vocab.sorted { $0.rank < $1.rank }
        verdicts = file.verdicts ?? []
        tags = file.tags.compactMapValues { $0.count == 2 ? GreekParse(partOfSpeech: $0[0], parsing: $0[1]) : nil }
        passageIndex = Dictionary(passages.enumerated().map { ($1.id, $0) }, uniquingKeysWith: { a, _ in a })
        examIndex = Dictionary(exams.enumerated().map { ($1.lesson.id, $0) }, uniquingKeysWith: { a, _ in a })
        wordById = Dictionary(vocab.map { ($0.id, $0) }, uniquingKeysWith: { a, _ in a })
        wordByLemma = Dictionary(vocab.map { ($0.lemma, $0) }, uniquingKeysWith: { a, _ in a })
    }

    /// A lesson, unit test or level exam of the Greek course, by id.
    public func place(_ id: String) -> LessonPlace? { course.place(id) ?? examIndex[id].map { exams[$0] } }
    /// Whether an id is one of the level exams.
    public func isExam(_ id: String) -> Bool { examIndex[id] != nil }
    /// A level's exam.
    public func exam(ofLevel levelId: String) -> LessonPlace? { exams.first { $0.level.id == levelId } }

    public func passage(_ id: String) -> GreekPassage? { passageIndex[id].map { passages[$0] } }
    public func passages(atStage stage: Int) -> [GreekPassage] { passages.filter { $0.stage == stage } }

    public func word(_ id: String) -> GreekWord? { wordById[id] }
    /// The flashcard word for a lemma, if it's on the list.
    public func word(lemma: String) -> GreekWord? { wordByLemma[lemma] }

    /// A tag spelled out, when the readings use it.
    public func describe(_ tag: String) -> GreekParse? { tags[tag] }

    /// The verdict for a lesson's score, in Greek.
    public func verdict(_ score: Double) -> String? {
        guard verdicts.count == 3 else { return nil }
        return score >= 0.9 ? verdicts[0] : score >= 0.7 ? verdicts[1] : verdicts[2]
    }

    /// What the course grades.
    public var gradebook: Gradebook { Gradebook(levels: course.levels, exams: exams) }
}

struct GreekFile: Decodable {
    struct Exam: Decodable {
        let levelId: String
        let exam: Lesson
    }

    let levels: [CurriculumLevel]
    let exams: [Exam]
    let stages: [GreekStage]
    let passages: [GreekPassage]
    let vocab: [GreekWord]
    let tags: [String: [String]]
    let verdicts: [String]?
}

/// The Latin level exams (`exams.json`).
struct ExamsFile: Decodable {
    let latin: [GreekFile.Exam]
}

extension LessonPlace {
    /// A level exam, placed after its level's units in a unit of its own.
    static func exam(_ lesson: Lesson, of level: CurriculumLevel) -> LessonPlace {
        let unit = CurriculumUnit(id: "\(level.id)-exam", n: level.units.count + 1, title: lesson.title, blurb: lesson.summary, lessons: [lesson])
        return LessonPlace(lesson: lesson, unit: unit, level: level, index: -1)
    }

    /// Whether this is a level exam rather than a lesson or unit test.
    public var isExam: Bool { unit.id == "\(level.id)-exam" }
}
