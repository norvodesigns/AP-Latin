import Foundation

/// Everything the app teaches, decoded from the exported JSON bundle, with
/// the lookups the screens need built once up front.
///
/// Immutable and `Sendable`: load it once off the main thread at launch and
/// hand the same instance to every screen.
public struct ContentLibrary: Sendable {
    /// The newest bundle layout this build understands. A bundle with a
    /// higher `schemaVersion` (e.g. downloaded content from a newer web
    /// deploy) is refused rather than half-decoded.
    public static let supportedSchemaVersion = 1

    public let manifest: ContentManifest
    public let meta: ContentMeta
    public let passages: [Passage]
    public let coreVocabulary: [VocabEntry]
    public let supplementaryVocabulary: [VocabEntry]
    /// CED vocabulary-list pages with words on them; empty if the content predates page numbers.
    public let handbookPages: [HandbookPage]
    public let questions: [Question]
    public let questionSets: [QuestionSet]
    public let sightQuestions: [Question]
    public let grammarTopics: [GrammarTopic]
    public let deviceCards: [DeviceCard]
    public let contextCards: [ContextCard]
    public let frqPrompts: [FrqPrompt]
    public let frqRubrics: FrqRubrics
    /// FRQ 2 prompts made from every translation drill; the practice exam
    /// draws its translation from these. Empty for an older bundle.
    public let examTranslationPrompts: [FrqPrompt]
    public let sightPassages: [SightPassage]
    public let sightAuthors: [String]
    public let translationDrills: [TranslationDrill]
    public let scansionLines: [ScansionLine]
    /// The course, from the first day to AP. Empty for a bundle exported
    /// before it existed.
    public let course: Course
    /// Forms Forge's declension and conjugation tables. Empty for a bundle
    /// exported before they existed.
    public let paradigms: [Paradigm]
    /// The Sententia of the day lines. Empty for a bundle exported before
    /// they existed.
    public let sententiae: [Sententia]
    /// The Latin course's level exams, each placed after its level. Empty
    /// for a bundle exported before they existed.
    public let latinExams: [LessonPlace]
    /// The Koine Greek course, reading room and word list, or nil for a
    /// bundle exported before it existed.
    public let greek: GreekLibrary?
    /// AP vocabulary id -> English derivatives, from the course's words.
    public let derivatives: [String: [String]]
    /// Sentence builder's sentences and the forms for its decoys. Built on
    /// first use, not at load: it was about a third of the time it took to
    /// load everything else, for one screen.
    public var sentences: SentenceBuilder {
        sentenceCache.get { SentenceBuilder(course: course, paradigms: paradigms) }
    }
    private let sentenceCache = OnceValue<SentenceBuilder>()

    private let passageIndex: [String: Int]
    private let vocabIndex: [String: VocabEntry]
    private let questionIndex: [String: Question]

    public enum LoadError: Error, CustomStringConvertible {
        case unsupportedSchema(Int)
        case file(String, any Error)

        public var description: String {
            switch self {
            case .unsupportedSchema(let v): "Content schema \(v) is newer than this app supports (\(ContentLibrary.supportedSchemaVersion))."
            case .file(let name, let error): "Could not load \(name): \(error)"
            }
        }
    }

    /// Loads the bundle from a directory holding the files
    /// scripts/export-content.ts writes.
    public init(directory: URL) throws {
        func load<T: Decodable>(_ name: String, as: T.Type = T.self) throws -> T {
            do {
                let data = try Data(contentsOf: directory.appendingPathComponent(name))
                return try JSONDecoder().decode(T.self, from: data)
            } catch {
                throw LoadError.file(name, error)
            }
        }

        manifest = try load("manifest.json")
        guard manifest.schemaVersion <= Self.supportedSchemaVersion else {
            throw LoadError.unsupportedSchema(manifest.schemaVersion)
        }
        meta = try load("meta.json")
        passages = try load("passages.json")
        let vocab: VocabularyFile = try load("vocabulary.json")
        coreVocabulary = vocab.core
        supplementaryVocabulary = vocab.supplementary
        handbookPages = HandbookPage.pages(from: vocab.core)
        let q: QuestionsFile = try load("questions.json")
        questions = q.questions
        questionSets = q.sets
        grammarTopics = try load("grammar.json")
        deviceCards = try load("devices.json")
        contextCards = try load("context.json")
        let frq: FrqFile = try load("frq.json")
        frqPrompts = frq.prompts
        frqRubrics = frq.rubrics
        examTranslationPrompts = frq.translation ?? []
        let sight: SightFile = try load("sight.json")
        sightPassages = sight.passages
        sightQuestions = sight.questions
        sightAuthors = sight.authors
        translationDrills = try load("translation.json")
        scansionLines = try load("scansion.json")
        if FileManager.default.fileExists(atPath: directory.appendingPathComponent("curriculum.json").path) {
            let file: CurriculumFile = try load("curriculum.json")
            course = Course(levels: file.levels, placement: file.placement ?? [], vocabPlacement: file.vocabPlacement ?? [])
        } else {
            course = Course(levels: [])
        }
        if FileManager.default.fileExists(atPath: directory.appendingPathComponent("forms.json").path) {
            let file: FormsFile = try load("forms.json")
            paradigms = file.paradigms
        } else {
            paradigms = []
        }
        if FileManager.default.fileExists(atPath: directory.appendingPathComponent("daily.json").path) {
            let file: DailyFile = try load("daily.json")
            sententiae = file.sententiae
        } else {
            sententiae = []
        }
        if FileManager.default.fileExists(atPath: directory.appendingPathComponent("exams.json").path) {
            let file: ExamsFile = try load("exams.json")
            let levels = Dictionary(course.levels.map { ($0.id, $0) }, uniquingKeysWith: { a, _ in a })
            latinExams = file.latin.compactMap { e in levels[e.levelId].map { LessonPlace.exam(e.exam, of: $0) } }
        } else {
            latinExams = []
        }
        if FileManager.default.fileExists(atPath: directory.appendingPathComponent("greek.json").path) {
            let file: GreekFile = try load("greek.json")
            greek = GreekLibrary(file: file)
        } else {
            greek = nil
        }
        derivatives = course.derivativesByVocab

        passageIndex = Dictionary(passages.enumerated().map { ($1.id, $0) }, uniquingKeysWith: { a, _ in a })
        // Core entries win over a supplementary entry that happens to share an id.
        vocabIndex = Dictionary((supplementaryVocabulary + coreVocabulary).map { ($0.id, $0) }, uniquingKeysWith: { _, b in b })
        questionIndex = Dictionary((questions + sightQuestions).map { ($0.id, $0) }, uniquingKeysWith: { a, _ in a })
    }

    public func passage(_ id: String) -> Passage? { passageIndex[id].map { passages[$0] } }

    /// Any lesson, unit test or level exam of either course, by id.
    public func lessonPlace(_ id: String) -> LessonPlace? {
        course.place(id) ?? latinExams.first(where: { $0.lesson.id == id }) ?? greek?.place(id)
    }

    /// Whether a lesson id belongs to the Greek course.
    public func isGreekLesson(_ id: String) -> Bool { greek?.place(id) != nil }

    /// The course a lesson belongs to, for what comes after it and its unit.
    public func courseHolding(_ id: String) -> Course {
        if course.place(id) == nil, let greek, greek.place(id) != nil { return greek.course }
        return course
    }

    /// Whether a lesson id is a level exam of either course.
    public func isLevelExam(_ id: String) -> Bool {
        latinExams.contains { $0.lesson.id == id } || (greek?.isExam(id) ?? false)
    }

    /// The Latin level exam that closes a level.
    public func latinExam(ofLevel levelId: String) -> LessonPlace? { latinExams.first { $0.level.id == levelId } }

    /// What the Latin course grades.
    public var latinGradebook: Gradebook { Gradebook(levels: course.levels, exams: latinExams) }

    /// Section II of a practice exam, as on the web (`examPrompts` in
    /// src/data/frq.ts): one prompt of each type in exam order, the
    /// translation from the drills and the rest from the bank.
    public func examPrompts<R: RandomNumberGenerator>(using rng: inout R) -> [FrqPrompt] {
        ["short-answer", "translation", "short-essay", "project-prose", "project-poetry"].compactMap { type in
            let pool = type == "translation" && !examTranslationPrompts.isEmpty
                ? examTranslationPrompts
                : frqPrompts.filter { $0.type == type }
            return pool.randomElement(using: &rng)
        }
    }
    public func vocab(_ id: String) -> VocabEntry? { vocabIndex[id] }
    public func question(_ id: String) -> Question? { questionIndex[id] }

    public var requiredPassages: [Passage] { passages.filter(\.required) }

    /// The Course Project passages, the latest year's set first, each set in
    /// the order the content lists it (College Board's own).
    public var courseProjectPassages: [Passage] {
        passages.enumerated()
            .filter { $0.element.project != nil }
            .sorted { ($0.element.project ?? "", -$0.offset) > ($1.element.project ?? "", -$1.offset) }
            .map(\.element)
    }

    /// Passages grouped by CED unit, in unit order.
    public var passagesByUnit: [UnitGroup] {
        Dictionary(grouping: passages, by: \.unit)
            .sorted { $0.key.localizedStandardCompare($1.key) == .orderedAscending }
            .map { UnitGroup(unit: $0.key, title: meta.unitTitles[$0.key] ?? "Unit \($0.key)", passages: $0.value) }
    }
}

public struct UnitGroup: Sendable, Hashable, Identifiable {
    public let unit: String
    public let title: String
    public let passages: [Passage]
    public var id: String { unit }
}

/// A value worked out once, on first use, from whichever thread asks first.
final class OnceValue<Value: Sendable>: @unchecked Sendable {
    private let lock = NSLock()
    private var value: Value?

    func get(_ make: () -> Value) -> Value {
        lock.lock()
        defer { lock.unlock() }
        if let value { return value }
        let made = make()
        value = made
        return made
    }
}
