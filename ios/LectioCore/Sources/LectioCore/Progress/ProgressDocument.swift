import Foundation

/// A student's progress — the web's `SyncableData` — held as the same JSON
/// document the web app syncs through the `user_progress` table and writes
/// to its Settings export file.
///
/// The raw document is the source of truth. Reads decode typed records from
/// it; each edit is a port of the matching web store action
/// (src/store/useStore.ts) and changes only what that action changes, so a
/// document round-trips through this app without losing a field.
public struct ProgressDocument: Sendable, Equatable {
    public private(set) var raw: JSONObject

    /// Wraps a document (from disk, the cloud, or an import), filling in any
    /// missing field with the web's initial value.
    public init(raw: JSONObject, now: Date = Date()) {
        var filled = raw
        for (key, value) in Self.blankRaw(now: now) where !filled.contains(key) { filled[key] = value }
        self.raw = filled
    }

    /// What a brand-new student's progress looks like — `blankSyncableData()`.
    public static func blank(now: Date = Date(), prefersDark: Bool = false) -> ProgressDocument {
        var raw = blankRaw(now: now)
        raw["theme"] = .string(prefersDark ? "dark" : "light")
        return ProgressDocument(raw: raw, now: now)
    }

    static func blankRaw(now: Date) -> JSONObject {
        JSONObject([
            ("theme", "light"),
            ("glossaryEnabled", true),
            ("showMacrons", true),
            ("passages", .object(JSONObject())),
            ("vocab", .object(JSONObject())),
            ("quizAttempts", []),
            ("reviewQueue", []),
            ("translationAttempts", []),
            ("frqResponses", []),
            ("examResults", []),
            ("projectPassages", []),
            ("studyPlan", ["minutesPerDay": 30, "activeDays": [0, 1, 2, 3, 4, 5, 6], "startedAt": .string(StudyDates.today(now))]),
            ("studyDays", []),
            ("aiUsage", []),
            ("scansionAttempts", []),
            ("scansionDrafts", .object(JSONObject())),
            ("wordEncounters", .object(JSONObject())),
            ("lessons", .object(JSONObject())),
            ("learner", .null),
            ("daily", .object(JSONObject())),
            ("importedTexts", .object(JSONObject())),
        ])
    }

    /* -------------------------------------------------------------- */
    /* Reads                                                            */
    /* -------------------------------------------------------------- */

    public var theme: Theme { raw["theme"]?.stringValue.flatMap(Theme.init(rawValue:)) ?? .light }
    public var glossaryEnabled: Bool { raw["glossaryEnabled"]?.boolValue ?? true }
    public var showMacrons: Bool { raw["showMacrons"]?.boolValue ?? true }

    public var studyPlan: StudyPlanSettings {
        (try? raw["studyPlan"]?.decode()) ?? StudyPlanSettings(minutesPerDay: 30, activeDays: Array(0...6), startedAt: StudyDates.today())
    }

    public var studyDays: [String] { raw.array("studyDays").compactMap(\.stringValue) }
    public var reviewQueue: [String] { raw.array("reviewQueue").compactMap(\.stringValue) }

    /// Every vocabulary card in rotation, keyed by vocab id.
    public var vocab: [String: VocabCard] {
        var out: [String: VocabCard] = [:]
        for (id, value) in raw.object("vocab") {
            if let card = VocabCard(json: value) { out[id] = card }
        }
        return out
    }

    public func card(_ id: String) -> VocabCard? { raw.object("vocab")[id].flatMap(VocabCard.init(json:)) }

    /// The Greek flashcard deck (ids "grc-…"), kept apart from the Latin one.
    public var greekVocab: [String: VocabCard] {
        var out: [String: VocabCard] = [:]
        for (id, value) in raw.object(Self.greekDeck) {
            if let card = VocabCard(json: value) { out[id] = card }
        }
        return out
    }

    /// The Greek deck's key in the document, and the prefix of its ids.
    public static let greekDeck = "greekVocab"
    public static let greekPrefix = "grc-"

    public func passage(_ id: String) -> PassageState {
        (try? raw.object("passages")[id]?.decode()) ?? PassageState()
    }

    public var quizAttempts: [QuizAttempt] { raw.array("quizAttempts").compactMap { try? $0.decode() } }

    /// Course lessons finished, by lesson id.
    public var lessons: [String: LessonProgress] {
        var out: [String: LessonProgress] = [:]
        for (id, value) in raw.object("lessons") {
            if let p: LessonProgress = try? value.decode() { out[id] = p }
        }
        return out
    }

    /// The Sententia of the day, by the student's local date.
    public var daily: [String: DailyResult] {
        var out: [String: DailyResult] = [:]
        for (day, value) in raw.object("daily") {
            if let r: DailyResult = try? value.decode() { out[day] = r }
        }
        return out
    }

    /// The first-run answers, or nil before they've been given.
    public var learner: LearnerProfile? {
        guard let value = raw["learner"], value != .null else { return nil }
        return try? value.decode()
    }

    /// The texts the reader imported, newest first, without deleted ones.
    public var importedTexts: [ImportedText] {
        raw.object("importedTexts")
            .compactMap { (_, value) -> ImportedText? in try? value.decode() }
            .filter { !$0.isDeleted && !$0.lines.isEmpty }
            .sorted { $0.createdAt > $1.createdAt }
    }

    public func importedText(_ id: String) -> ImportedText? {
        guard let t: ImportedText = try? raw.object("importedTexts")[id]?.decode(), !t.isDeleted else { return nil }
        return t
    }

    public var wordEncounters: [String: WordEncounter] {
        var out: [String: WordEncounter] = [:]
        for (id, value) in raw.object("wordEncounters") {
            if let e: WordEncounter = try? value.decode() { out[id] = e }
        }
        return out
    }

    /* -------------------------------------------------------------- */
    /* Edits — each a port of the web store action of the same name     */
    /* -------------------------------------------------------------- */

    public mutating func setTheme(_ theme: Theme) { raw["theme"] = .string(theme.rawValue) }
    public mutating func toggleGlossary() { raw["glossaryEnabled"] = .bool(!glossaryEnabled) }

    public mutating func setStudyPlan(minutesPerDay: Int? = nil, activeDays: [Int]? = nil) {
        var plan = raw.object("studyPlan")
        if let minutesPerDay { plan["minutesPerDay"] = .number(Double(minutesPerDay)) }
        if let activeDays { plan["activeDays"] = .array(activeDays.map { .number(Double($0)) }) }
        raw["studyPlan"] = .object(plan)
    }

    /// Grades one card with SM-2, creating it first if it isn't in rotation yet.
    public mutating func reviewVocab(_ id: String, quality: Int, now: Date = Date(), calendar: Calendar = .current) {
        let card = self.card(id) ?? .new(id: id, now: now)
        updateRecord(in: "vocab", key: id, with: SpacedRepetition.review(card, quality: quality, now: now, calendar: calendar))
    }

    /// Adds any of `ids` not already in rotation as new cards.
    public mutating func seedVocab(_ ids: [String], now: Date = Date()) {
        seed(ids, into: "vocab", now: now)
    }

    /// Grades one Greek card with SM-2, creating it first if need be, and
    /// counts the day. The web's `reviewGreekVocab`.
    public mutating func reviewGreekVocab(_ id: String, quality: Int, now: Date = Date(), calendar: Calendar = .current) {
        let card = raw.object(Self.greekDeck)[id].flatMap(VocabCard.init(json:)) ?? .new(id: id, now: now)
        updateRecord(in: Self.greekDeck, key: id, with: SpacedRepetition.review(card, quality: quality, now: now, calendar: calendar))
        markStudied(now: now)
    }

    /// Adds Greek words not yet in the Greek deck, due today.
    public mutating func seedGreekVocab(_ ids: [String], now: Date = Date()) {
        // No empty deck written for a student who never studies Greek.
        guard !ids.isEmpty else { return }
        seed(ids, into: Self.greekDeck, now: now)
    }

    private mutating func seed(_ ids: [String], into deck: String, now: Date) {
        var cards = raw.object(deck)
        for id in ids where !cards.contains(id) {
            cards[id] = try? JSONValue(encoding: VocabCard.new(id: id, now: now))
        }
        raw[deck] = .object(cards)
    }

    /// A word looked up while reading resolved to `vocabId`: seed it into
    /// rotation and record where it was seen.
    public mutating func encounterWord(_ vocabId: String, passageId: String, now: Date = Date()) {
        seedVocab([vocabId], now: now)
        var encounters = raw.object("wordEncounters")
        let current: WordEncounter? = try? encounters[vocabId]?.decode()
        var passageIds = current?.passageIds ?? []
        if !passageIds.contains(passageId) { passageIds.append(passageId) }
        let next = WordEncounter(count: (current?.count ?? 0) + 1, lastSeen: StudyDates.today(now), passageIds: passageIds)
        encounters[vocabId] = Self.overlay(encounters[vocabId], next)
        raw["wordEncounters"] = .object(encounters)
    }

    /// Records a multiple-choice answer and keeps the review queue in step:
    /// a miss queues the question, a correct answer clears it.
    public mutating func recordQuiz(questionId: String, correct: Bool, chosenId: String, type: String,
                                    skillCategory: String, unit: String, passageId: String? = nil,
                                    seconds: Double? = nil, now: Date = Date()) {
        let attempt = QuizAttempt(id: Self.uid(now: now), questionId: questionId, correct: correct, chosenId: chosenId,
                                  at: StudyDates.isoTimestamp(now), type: type, skillCategory: skillCategory,
                                  unit: unit, passageId: passageId, seconds: seconds)
        var attempts = raw.array("quizAttempts")
        if let value = try? JSONValue(encoding: attempt) { attempts.append(value) }
        raw["quizAttempts"] = .array(Array(attempts.suffix(ProgressMerge.Caps.quizAttempts)))

        var queue = raw.array("reviewQueue")
        if correct {
            queue.removeAll { $0.stringValue == questionId }
        } else if !queue.contains(where: { $0.stringValue == questionId }) {
            queue.append(.string(questionId))
        }
        raw["reviewQueue"] = .array(queue)
    }

    public mutating func removeFromReviewQueue(_ questionId: String) {
        raw["reviewQueue"] = .array(raw.array("reviewQueue").filter { $0.stringValue != questionId })
    }

    public mutating func toggleBookmark(_ passageId: String) {
        var p = passage(passageId)
        p.bookmarked.toggle()
        updateRecord(in: "passages", key: passageId, with: p)
    }

    public mutating func toggleFlaggedLine(_ passageId: String, line: Int) {
        var p = passage(passageId)
        if let i = p.flaggedLines.firstIndex(of: line) { p.flaggedLines.remove(at: i) } else { p.flaggedLines.append(line) }
        p.flaggedLines.sort()
        updateRecord(in: "passages", key: passageId, with: p)
    }

    public mutating func markOpened(_ passageId: String, now: Date = Date()) {
        var p = passage(passageId)
        p.lastOpened = StudyDates.isoTimestamp(now)
        updateRecord(in: "passages", key: passageId, with: p)
    }

    /* -------------------------------------------------------------- */
    /* Highlights and notes — ports of setHighlight / setAnnotationNote   */
    /* / removeAnnotation                                               */
    /* -------------------------------------------------------------- */

    /// Creates or recolors the highlight spanning exactly this token range on
    /// one line, and returns it. A colorless highlight with no note is
    /// dropped (unless it's brand new — the note flow creates one just to
    /// have an id to attach the note to). Marks drawn wholly inside a new
    /// colored one are absorbed by it, unless they carry a note: a note is
    /// the reader's own writing and is never discarded as a side effect.
    /// What goes is recorded as removed, so another device's copy doesn't
    /// bring it back on the next sync.
    @discardableResult
    public mutating func setHighlight(passageId: String, lineN: Int, startTok: Int, endTok: Int, text: String,
                                      color chosen: Pigment?, group: String? = nil, now: Date = Date()) -> Annotation {
        var p = passage(passageId)
        let stamp = StudyDates.isoTimestamp(now)
        let existing = p.annotations.first { $0.lineN == lineN && $0.startTok == startTok && $0.endTok == endTok }
        var next = existing ?? Annotation(id: Self.uid(now: now), lineN: lineN, startTok: startTok, endTok: endTok,
                                          text: text, color: nil, note: "", createdAt: stamp)
        next.color = chosen?.legacy
        next.pigment = chosen.flatMap { $0.rawValue == $0.legacy.rawValue ? nil : $0.rawValue }
        next.text = text
        next.updatedAt = stamp
        if next.group == nil, let group { next.group = group }
        let drop = existing != nil && next.color == nil && !next.hasNote

        func subsumed(_ a: Annotation) -> Bool {
            a.id != next.id && a.lineN == lineN && a.startTok >= startTok && a.endTok <= endTok && !a.hasNote
        }
        let gone = p.annotations.filter { (next.color != nil && subsumed($0)) || (drop && $0.id == next.id) }
        let goneIds = Set(gone.map(\.id))
        let kept = p.annotations.filter { !goneIds.contains($0.id) }
        if drop {
            p.annotations = kept
        } else if existing != nil {
            p.annotations = kept.map { $0.id == next.id ? next : $0 }
        } else {
            p.annotations = kept + [next]
        }
        updateRecord(in: "passages", key: passageId, with: p)
        recordRemoved(passageId: passageId, keys: gone.map { Self.removedKey("a", $0.lineN, $0.startTok, $0.endTok) }, at: stamp)
        return next
    }

    public mutating func setAnnotationNote(passageId: String, annotationId: String, note: String, now: Date = Date()) {
        var p = passage(passageId)
        let stamp = StudyDates.isoTimestamp(now)
        let edited = p.annotations.map { a in
            var a = a
            if a.id == annotationId {
                a.note = note
                a.updatedAt = stamp
            }
            return a
        }
        // A colorless annotation with no note carries nothing worth keeping.
        let gone = edited.filter { $0.color == nil && !$0.hasNote }
        p.annotations = edited.filter { $0.color != nil || $0.hasNote }
        updateRecord(in: "passages", key: passageId, with: p)
        recordRemoved(passageId: passageId, keys: gone.map { Self.removedKey("a", $0.lineN, $0.startTok, $0.endTok) }, at: stamp)
    }

    public mutating func removeAnnotation(passageId: String, annotationId: String, now: Date = Date()) {
        var p = passage(passageId)
        let gone = p.annotations.filter { $0.id == annotationId }
        p.annotations.removeAll { $0.id == annotationId }
        updateRecord(in: "passages", key: passageId, with: p)
        recordRemoved(passageId: passageId, keys: gone.map { Self.removedKey("a", $0.lineN, $0.startTok, $0.endTok) },
                      at: StudyDates.isoTimestamp(now))
    }

    /// Marks exactly this token range as a part of the sentence, replacing any
    /// mark already on it; nil takes the mark off. The web's `setMark`.
    @discardableResult
    public mutating func setMark(passageId: String, lineN: Int, startTok: Int, endTok: Int, text: String,
                                 role: SyntaxRole?, group: String? = nil, now: Date = Date()) -> SyntaxMark? {
        var p = passage(passageId)
        let stamp = StudyDates.isoTimestamp(now)
        var marks = p.allMarks
        let existing = marks.first { $0.lineN == lineN && $0.startTok == startTok && $0.endTok == endTok }
        guard let role else {
            guard let existing else { return nil }
            marks.removeAll { $0.id == existing.id }
            p.marks = marks
            updateRecord(in: "passages", key: passageId, with: p)
            recordRemoved(passageId: passageId, keys: [Self.removedKey("m", lineN, startTok, endTok)], at: stamp)
            return nil
        }
        var next = existing ?? SyntaxMark(id: Self.uid(now: now), lineN: lineN, startTok: startTok, endTok: endTok,
                                          text: text, role: role, createdAt: stamp, group: group)
        next.role = role.rawValue
        next.text = text
        next.updatedAt = stamp
        if existing != nil {
            marks = marks.map { $0.id == next.id ? next : $0 }
        } else {
            marks.append(next)
        }
        p.marks = marks
        updateRecord(in: "passages", key: passageId, with: p)
        return next
    }

    public mutating func removeMark(passageId: String, markId: String, now: Date = Date()) {
        var p = passage(passageId)
        let gone = p.allMarks.filter { $0.id == markId }
        guard !gone.isEmpty else { return }
        p.marks = p.allMarks.filter { $0.id != markId }
        updateRecord(in: "passages", key: passageId, with: p)
        recordRemoved(passageId: passageId, keys: gone.map { Self.removedKey("m", $0.lineN, $0.startTok, $0.endTok) },
                      at: StudyDates.isoTimestamp(now))
    }

    /// The passage's free-text notes — the web's `updatePassage(id, { notes })`.
    public mutating func setPassageNotes(_ passageId: String, notes: String) {
        var p = passage(passageId)
        p.notes = notes
        updateRecord(in: "passages", key: passageId, with: p)
    }

    /// The `removed` key for an annotation (`a`) or a mark (`m`) — the web's `removedKey`.
    static func removedKey(_ kind: String, _ lineN: Int, _ startTok: Int, _ endTok: Int) -> String {
        "\(kind):\(lineN):\(startTok):\(endTok)"
    }

    /// Records what was taken off a passage, and when, in the raw document so
    /// the records keep their order (oldest first, capped as on the web) —
    /// the web store's `withRemoved`.
    mutating func recordRemoved(passageId: String, keys: [String], at stamp: String) {
        guard !keys.isEmpty else { return }
        var records = raw.object("passages")
        var record = records[passageId]?.objectValue ?? JSONObject()
        var removed = record["removed"]?.objectValue ?? JSONObject()
        for key in keys {
            removed[key] = nil
            removed[key] = .string(stamp)
        }
        if removed.count > ProgressMerge.removedCap { removed.removeFirst(removed.count - ProgressMerge.removedCap) }
        record["removed"] = .object(removed)
        records[passageId] = .object(record)
        raw["passages"] = .object(records)
    }

    /// Counts an AI call against today's usage meter — the web's `recordAiCall`.
    public mutating func recordAiCall(route: String, now: Date = Date()) {
        let today = StudyDates.today(now)
        var days = raw.array("aiUsage")
        if let i = days.firstIndex(where: { $0["date"]?.stringValue == today }), var day = days[i].objectValue {
            day["calls"] = .number((day["calls"]?.doubleValue ?? 0) + 1)
            var byRoute = day["byRoute"]?.objectValue ?? JSONObject()
            byRoute[route] = .number((byRoute[route]?.doubleValue ?? 0) + 1)
            day["byRoute"] = .object(byRoute)
            days[i] = .object(day)
        } else {
            days.append(["date": .string(today), "calls": 1, "byRoute": .object(JSONObject([(route, 1)]))])
        }
        raw["aiUsage"] = .array(Array(days.suffix(ProgressMerge.Caps.aiUsage)))
    }

    /* -------------------------------------------------------------- */
    /* Graded work — ports of recordTranslation, saveFrq, recordExam,    */
    /* upsertProjectPassage, recordScansion, saveScansionDraft           */
    /* -------------------------------------------------------------- */

    public var translationAttempts: [TranslationAttempt] { raw.array("translationAttempts").compactMap { try? $0.decode() } }
    public var frqResponses: [FrqResponse] { raw.array("frqResponses").compactMap { try? $0.decode() } }
    public var examResults: [ExamResult] { raw.array("examResults").compactMap { try? $0.decode() } }
    public var projectPassages: [ProjectPassage] { raw.array("projectPassages").compactMap { try? $0.decode() } }
    public var scansionAttempts: [ScansionAttempt] { raw.array("scansionAttempts").compactMap { try? $0.decode() } }

    public func scansionDraft(_ lineId: String) -> ScansionDraft? { try? raw.object("scansionDrafts")[lineId]?.decode() }

    public mutating func recordTranslation(drillId: String, segmentResults: [String: String], text: String, score: Double,
                                           maxScore: Int, missedTags: [String], gradedBy: String, now: Date = Date()) {
        let attempt = TranslationAttempt(id: Self.uid(now: now), drillId: drillId, at: StudyDates.isoTimestamp(now),
                                         segmentResults: segmentResults, text: text, score: score, maxScore: maxScore,
                                         missedTags: missedTags, gradedBy: gradedBy)
        append(attempt, to: "translationAttempts", cap: ProgressMerge.Caps.translationAttempts)
    }

    /// Saves an FRQ response, replacing the one with the same id if it exists
    /// (an in-progress answer being updated), and returns its id.
    @discardableResult
    public mutating func saveFrq(id: String?, promptId: String, answers: [String: String], selfScore: [String: Double],
                                 secondsSpent: Double, submitted: Bool, now: Date = Date()) -> String {
        let id = id ?? Self.uid(now: now)
        let record = FrqResponse(id: id, promptId: promptId, at: StudyDates.isoTimestamp(now), answers: answers,
                                 selfScore: selfScore, secondsSpent: secondsSpent, submitted: submitted)
        guard let value = try? JSONValue(encoding: record) else { return id }
        var list = raw.array("frqResponses")
        if let i = list.firstIndex(where: { $0["id"]?.stringValue == id }) { list[i] = value } else { list.append(value) }
        raw["frqResponses"] = .array(Array(list.suffix(ProgressMerge.Caps.frqResponses)))
        return id
    }

    public mutating func recordExam(mcqCorrect: Int, mcqTotal: Int, frqPoints: Double, frqMax: Double,
                                    bySkill: [String: Tally], byType: [String: Tally], mcqSeconds: Double,
                                    frqSeconds: Double, now: Date = Date()) {
        let result = ExamResult(id: Self.uid(now: now), at: StudyDates.isoTimestamp(now), mcqCorrect: mcqCorrect,
                                mcqTotal: mcqTotal, frqPoints: frqPoints, frqMax: frqMax, bySkill: bySkill, byType: byType,
                                mcqSeconds: mcqSeconds, frqSeconds: frqSeconds)
        append(result, to: "examResults", cap: nil)
    }

    public mutating func upsertProjectPassage(_ passage: ProjectPassage) {
        guard let value = try? JSONValue(encoding: passage) else { return }
        var list = raw.array("projectPassages")
        if let i = list.firstIndex(where: { $0["id"]?.stringValue == passage.id }) {
            list[i] = .object((list[i].objectValue ?? JSONObject()).overlaid(with: value.objectValue ?? JSONObject()))
        } else {
            list.append(value)
        }
        raw["projectPassages"] = .array(list)
    }

    public mutating func removeProjectPassage(_ id: String) {
        raw["projectPassages"] = .array(raw.array("projectPassages").filter { $0["id"]?.stringValue != id })
    }

    /// Records a checked line, with the work behind it when given, so the
    /// history can show the result again.
    public mutating func recordScansion(lineId: String, correct: Int, total: Int, work: ScansionWork? = nil, now: Date = Date()) {
        var attempt = ScansionAttempt(id: Self.uid(now: now), lineId: lineId, at: StudyDates.isoTimestamp(now),
                                      correct: correct, total: total)
        if let work {
            attempt.marks = ScansionHistory.packMarks(work.marks)
            attempt.divisions = work.divisions.sorted()
            attempt.elisions = work.elisions.sorted()
        }
        append(attempt, to: "scansionAttempts", cap: ProgressMerge.Caps.scansionAttempts)
    }

    /// Keeps a line's in-progress marks. Bounded to the 300 most recently
    /// added lines, evicting in insertion order exactly as the web store does.
    public mutating func saveScansionDraft(lineId: String, draft: ScansionDraft) {
        guard let value = try? JSONValue(encoding: draft) else { return }
        var drafts = raw.object("scansionDrafts")
        drafts[lineId] = value
        if drafts.count > ProgressMerge.Caps.scansionDrafts { drafts.removeFirst(drafts.count - ProgressMerge.Caps.scansionDrafts) }
        raw["scansionDrafts"] = .object(drafts)
    }

    private mutating func append<T: Encodable>(_ record: T, to key: String, cap: Int?) {
        guard let value = try? JSONValue(encoding: record) else { return }
        let list = raw.array(key) + [value]
        raw[key] = .array(cap.map { Array(list.suffix($0)) } ?? list)
    }

    /// Adds today to the streak calendar.
    /// A lesson finished: its score (0–1) and the AP-list words it taught,
    /// which join the deck. Counts as a study day. Same as the web's
    /// `completeLesson`.
    public mutating func completeLesson(_ lessonId: String, score: Double, vocabIds: [String], now: Date = Date()) {
        let stamp = StudyDates.isoTimestamp(now)
        let prev = lessons[lessonId]
        let progress = LessonProgress(
            completedAt: prev?.completedAt ?? stamp,
            lastAt: stamp,
            best: Swift.max(prev?.best ?? 0, Swift.min(1, Swift.max(0, score))),
            attempts: (prev?.attempts ?? 0) + 1
        )
        var all = raw.object("lessons")
        all[lessonId] = try? JSONValue(encoding: progress)
        raw["lessons"] = .object(all)
        // Greek words ("grc-…") go to the Greek deck, the rest to the Latin.
        seedVocab(vocabIds.filter { !$0.hasPrefix(Self.greekPrefix) }, now: now)
        seedGreekVocab(vocabIds.filter { $0.hasPrefix(Self.greekPrefix) }, now: now)
        markStudied(now: now)
    }

    /// The day's Sententia done: a second go the same day keeps the better
    /// score. Counts as a study day. Same as the web's `completeDaily`.
    public mutating func completeDaily(day: String, id: String, score: Double, now: Date = Date()) {
        let best = Swift.min(1, Swift.max(0, score))
        var all = raw.object("daily")
        if let prev: DailyResult = all[day].flatMap({ try? $0.decode() }) {
            all[day] = try? JSONValue(encoding: DailyResult(id: prev.id, score: Swift.max(prev.score, best), at: prev.at))
        } else {
            all[day] = try? JSONValue(encoding: DailyResult(id: id, score: best, at: StudyDates.isoTimestamp(now)))
        }
        if all.count > ProgressMerge.Caps.daily {
            let keep = Set(all.keys.sorted().suffix(ProgressMerge.Caps.daily))
            for key in all.keys where !keep.contains(key) { all[key] = nil }
        }
        raw["daily"] = .object(all)
        markStudied(now: now)
    }

    /// A passed unit test (the web's `passUnitTest`): the unit's other
    /// lessons count as done, with no attempts of their own, and its words
    /// not yet in the deck join it as known, due over the next three weeks.
    public mutating func passUnitTest(_ unitLessons: [PathLesson], score: Double, now: Date = Date()) {
        let stamp = StudyDates.isoTimestamp(now)
        let today = StudyDates.today(now)
        // A Greek unit's words are checked against, and go to, the Greek deck.
        let greek = unitLessons.contains { $0.vocabIds.contains { $0.hasPrefix(Self.greekPrefix) } }
        let deck = greek ? Self.greekDeck : "vocab"
        var vocab = raw.object(deck)
        let out = Path.testOut(unitLessons, done: Set(lessons.keys), inDeck: Set(vocab.keys))
        let best = Swift.min(1, Swift.max(0, score))
        var all = raw.object("lessons")
        for id in out.lessonIds {
            all[id] = try? JSONValue(encoding: LessonProgress(completedAt: stamp, lastAt: stamp, best: best, attempts: 0))
        }
        raw["lessons"] = .object(all)
        for (i, id) in out.vocabIds.enumerated() {
            vocab[id] = try? JSONValue(encoding: Path.knownCard(id: id, index: i, today: today))
        }
        raw[deck] = .object(vocab)
    }

    public mutating func setLearner(_ profile: LearnerProfile?) {
        raw["learner"] = profile.flatMap { try? JSONValue(encoding: $0) } ?? .null
    }

    /* -------------------------------------------------------------- */
    /* Imported texts — ports of addImportedText / updateImportedText /  */
    /* deleteImportedText                                               */
    /* -------------------------------------------------------------- */

    /// Adds a text the reader imported, already glossed, and returns its id.
    @discardableResult
    public mutating func addImportedText(title: String, author: String, source: String, genre: String, layout: String,
                                         lines: [ImportedLine], words: [String: ImportedWord], now: Date = Date()) -> String {
        let id = ImportedText.idPrefix + Self.uid(now: now)
        let stamp = StudyDates.isoTimestamp(now)
        let text = ImportedText(id: id, title: title, author: author, source: source, genre: genre, layout: layout,
                                lines: lines, words: words, createdAt: stamp, at: stamp)
        var all = raw.object("importedTexts")
        all[id] = try? JSONValue(encoding: text)
        raw["importedTexts"] = .object(all)
        markStudied(now: now)
        return id
    }

    /// Changes an imported text's details or glosses (never its lines, which
    /// its marks are anchored to).
    public mutating func updateImportedText(_ id: String, title: String? = nil, author: String? = nil, source: String? = nil,
                                            words: [String: ImportedWord]? = nil, now: Date = Date()) {
        guard var t = importedText(id) else { return }
        if let title { t.title = title }
        if let author { t.author = author }
        if let source { t.source = source }
        if let words { t.words = words }
        t.at = StudyDates.isoTimestamp(now)
        updateRecord(in: "importedTexts", key: id, with: t)
    }

    /// Deletes an imported text and everything the reader put on it, leaving
    /// a stub so another device's copy doesn't bring it back.
    public mutating func deleteImportedText(_ id: String, now: Date = Date()) {
        guard let t = importedText(id) else { return }
        let stub = ImportedText(id: id, title: "", author: "", source: "", genre: t.genre, layout: t.layout,
                                lines: [], words: [:], createdAt: t.createdAt, at: StudyDates.isoTimestamp(now), deleted: true)
        var all = raw.object("importedTexts")
        all[id] = try? JSONValue(encoding: stub)
        raw["importedTexts"] = .object(all)
        var passages = raw.object("passages")
        passages[id] = nil
        raw["passages"] = .object(passages)
    }

    public mutating func markStudied(now: Date = Date()) {
        let today = StudyDates.today(now)
        guard !studyDays.contains(today) else { return }
        raw["studyDays"] = .array(Array((raw.array("studyDays") + [.string(today)]).suffix(ProgressMerge.Caps.studyDays)))
    }

    /* -------------------------------------------------------------- */
    /* Export / import — the Settings backup file, same format as web   */
    /* -------------------------------------------------------------- */

    /// The JSON the web's Settings export writes, so a backup moves between
    /// the website and this app in either direction.
    public func exportJSON(now: Date = Date(), storeVersion: Int = 1) -> String {
        let payload: JSONValue = .object(JSONObject([
            ("app", "ap-latin"),
            ("version", .number(Double(storeVersion))),
            ("exportedAt", .string(StudyDates.isoTimestamp(now))),
            ("data", .object(raw)),
        ]))
        return payload.serialized()
    }

    public enum ImportError: Error, Equatable { case notAnExport, unreadable }

    /// Reads a Settings export file. Like the web import, the file's fields
    /// replace this document's — it's a restore, not a merge.
    public static func importJSON(_ text: String, now: Date = Date()) throws(ImportError) -> ProgressDocument {
        guard let parsed = try? JSONValue.parse(text) else { throw .unreadable }
        guard parsed["app"]?.stringValue == "ap-latin", let data = parsed["data"]?.objectValue else { throw .notAnExport }
        return ProgressDocument(raw: data, now: now)
    }

    /* -------------------------------------------------------------- */
    /* Helpers                                                          */
    /* -------------------------------------------------------------- */

    /// Writes a typed record into a keyed collection, keeping any fields of
    /// the stored record the typed model doesn't know about.
    mutating func updateRecord<T: Encodable>(in collection: String, key: String, with value: T) {
        var records = raw.object(collection)
        records[key] = Self.overlay(records[key], value)
        raw[collection] = .object(records)
    }

    static func overlay<T: Encodable>(_ existing: JSONValue?, _ value: T) -> JSONValue? {
        guard let encoded = try? JSONValue(encoding: value).objectValue else { return existing }
        return .object((existing?.objectValue ?? JSONObject()).overlaid(with: encoded))
    }

    /// The web store's `uid()`: random base-36 plus the time in base 36.
    static func uid(now: Date) -> String {
        let alphabet = Array("0123456789abcdefghijklmnopqrstuvwxyz")
        let random = String((0..<8).map { _ in alphabet.randomElement()! })
        return random + String(Int64(now.timeIntervalSince1970 * 1000), radix: 36)
    }
}
