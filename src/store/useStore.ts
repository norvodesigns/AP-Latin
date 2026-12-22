'use client';

import { create } from 'zustand';
import { persist, createJSONStorage, subscribeWithSelector } from 'zustand/middleware';
import type { SkillCategory, QuestionType, UnitId } from '@/data/types';
import { knownCard, testOut, type PathLesson } from '@/lib/path';
import { bumpActivityStats } from '@/lib/supabase/sync';
import { LEGACY_COLOR, REMOVED_CAP, removedKey } from '@/lib/annotations';
import { IMPORTED_PREFIX, type ImportedText } from '@/lib/imports';
export { LEGACY_COLOR, pigmentOf, stampOf, removedKey, REMOVED_CAP } from '@/lib/annotations';
export type { ImportedText, ImportedWord, AiGloss, ImportedMatch } from '@/lib/imports';

export const STORE_VERSION = 1;

/** Ids of the Greek course's words (src/data/greek/vocabulary.generated.ts). */
export const GREEK_PREFIX = 'grc-';
export const STORAGE_KEY = 'ap-latin-store';

/** Exam date: Friday, 14 May 2027. Stored as a plain local date. */
export const EXAM_DATE = '2027-05-14';

/* ------------------------------------------------------------------ */
/* Record shapes                                                      */
/* ------------------------------------------------------------------ */

/** The four original highlighter colors, manuscript-pigment names to match
 *  the rest of the palette rather than generic marker colors. These are the
 *  only values `Annotation.color` ever holds, because the 1.0 and 1.1 apps
 *  decode it as a closed set of four and drop a passage's marks entirely on
 *  any other value. */
export type HighlightColor = 'gilt' | 'verdigris' | 'woad' | 'rubric';

/** Every pigment the highlighter offers since 1.2: the original four and
 *  four more. A newer one is stored in `Annotation.pigment`, with `color`
 *  set to the nearest of the original four, so an older app shows a close
 *  colour instead of failing to read the passage. */
export type Pigment = HighlightColor | 'minium' | 'madder' | 'murex' | 'azurite';

/**
 * A highlight and/or note anchored to a run of tokens within one line. The
 * anchor is a line number plus a token range that `tokenize()` reproduces
 * deterministically from the passage's own fixed text. A selection that
 * crosses a line break is stored as one annotation per line sharing a
 * `group`, so every piece is still an ordinary one-line anchor that an
 * older app can draw. `color` and `note` are independent: a highlight can
 * carry no note, and a note can exist on a span the reader never colored.
 */
export interface Annotation {
  id: string;
  lineN: number;
  /** Inclusive token indices, as produced by `tokenize()` on that line. */
  startTok: number;
  endTok: number;
  /** The highlighted text itself, kept for display so the "Your notes" rail
   *  and export never need to re-tokenize the passage to show a snippet. */
  text: string;
  color: HighlightColor | null;
  /** Since 1.2: the pigment chosen, when it is one of the four newer ones. */
  pigment?: Pigment;
  note: string;
  createdAt: string;
  /** Since 1.2: the last change, so an edit made on one device beats the
   *  older copy of the same highlight on another. */
  updatedAt?: string;
  /** Since 1.2: shared by the per-line pieces of one selection. */
  group?: string;
}

/** The parts of a sentence a reader can mark on the text. */
export type SyntaxRole =
  | 'subject'
  | 'verb'
  | 'object'
  | 'indirect'
  | 'nominative'
  | 'genitive'
  | 'dative'
  | 'accusative'
  | 'ablative'
  | 'vocative'
  | 'participle'
  | 'infinitive'
  | 'ablAbs'
  | 'prep'
  | 'clause';

/**
 * A sentence-part mark: "this is the subject", "this phrase is ablative".
 * Anchored exactly like an annotation (one line, a token range, a `group`
 * for a phrase that runs on to the next line), but kept in its own list so a
 * mark and a highlight on the same words never fight over one record.
 */
export interface SyntaxMark {
  id: string;
  lineN: number;
  startTok: number;
  endTok: number;
  text: string;
  role: SyntaxRole;
  createdAt: string;
  updatedAt?: string;
  group?: string;
}

export interface PassageState {
  /** Free-text notes on the passage as a whole. */
  notes: string;
  bookmarked: boolean;
  /** Line/section numbers the reader marked as hard. */
  flaggedLines: number[];
  lastOpened?: string;
  /** Number of cold reads completed (glossary hidden). */
  coldReads: number;
  /** Highlights and notes anchored to spans of text, newest last. */
  annotations: Annotation[];
  /** Since 1.2: sentence-part marks, newest last. */
  marks?: SyntaxMark[];
  /**
   * Since 1.2: what the reader took off the page, and when, keyed
   * `a:line:start:end` for a highlight or note and `m:line:start:end` for a
   * mark. Merging two devices unions their marks, so without this a
   * highlight removed on the phone came straight back from the laptop's
   * copy. A mark made after its removal (a re-highlight of the same words)
   * is newer than the record and stays.
   */
  removed?: Record<string, string>;
}

/** SM-2 scheduling record for one vocabulary item. */
export interface VocabCard {
  id: string;
  /** Ease factor, SM-2 default 2.5, floor 1.3. */
  ef: number;
  /** Current inter-repetition interval in days. */
  interval: number;
  /** Consecutive successful recalls. */
  repetitions: number;
  /** ISO date the card is next due. */
  due: string;
  lapses: number;
  reviews: number;
  /** Direction-specific history, so La→En and En→La are scheduled together
   *  but tracked separately for reporting. */
  lastQuality?: number;
  lastReviewed?: string;
}

export interface QuizAttempt {
  id: string;
  questionId: string;
  correct: boolean;
  chosenId: string;
  at: string;
  type: QuestionType;
  skillCategory: SkillCategory;
  unit: UnitId;
  passageId?: string;
  /** Seconds spent. */
  seconds?: number;
}

export interface TranslationAttempt {
  id: string;
  drillId: string;
  at: string;
  /** Segment id -> the student's self-scored or AI-scored result. */
  segmentResults: Record<string, 'correct' | 'partial' | 'incorrect'>;
  /** Raw typed translation, kept so it can be revisited. */
  text: string;
  score: number;
  maxScore: number;
  /** Grammar tags of segments missed, for the weak-spot report. */
  missedTags: string[];
  gradedBy: 'self' | 'ai';
}

export interface FrqResponse {
  id: string;
  promptId: string;
  at: string;
  /** Subquestion id -> the student's typed answer. */
  answers: Record<string, string>;
  /** Rubric row id -> points the student (or the model) awarded. */
  selfScore: Record<string, number>;
  secondsSpent: number;
  submitted: boolean;
}

export interface ExamResult {
  id: string;
  at: string;
  mcqCorrect: number;
  mcqTotal: number;
  /** Rubric-row totals across the five free-response questions. */
  frqPoints: number;
  frqMax: number;
  bySkill: Record<SkillCategory, { correct: number; total: number }>;
  byType: Partial<Record<QuestionType, { correct: number; total: number }>>;
  mcqSeconds: number;
  frqSeconds: number;
}

/** A course project passage the student supplies themselves (FRQ 4 and 5). */
export interface ProjectPassage {
  id: string;
  title: string;
  author: string;
  citation: string;
  genre: 'prose' | 'poetry';
  latin: string;
  notes: string;
  /** Checkpoint 1 (summary, 2 pts) and Checkpoint 2 (interpretation, 3 pts). */
  checkpoint1: string;
  checkpoint2: string;
}

export interface StudyPlanSettings {
  /** Minutes per day the student intends to study. */
  minutesPerDay: number;
  /** 0 = Sunday. Days the student studies. */
  activeDays: number[];
  startedAt: string;
}

export interface AiUsageDay {
  date: string;
  calls: number;
  byRoute: Record<string, number>;
}

/**
 * A line in progress: the marks and foot boundaries a student has set but not
 * yet checked. Kept so that navigating away from a line and coming back does
 * not throw the work away — with 6,500 lines it is easy to move around, and
 * losing a half-scanned line to a stray click is infuriating.
 */
export interface ScansionDraft {
  /** One entry per syllable, including elided ones. */
  marks: Array<'long' | 'short' | null>;
  /** Raw syllable indices after which the student placed a foot boundary. */
  divisions: number[];
  /** Set once the line has been checked, so the review state can be restored. */
  checked?: boolean;
  /**
   * Syllable indices the student has claimed elide into the next word — their
   * own working guess, graded against the corpus's real `elides` flags at
   * check time rather than shown up front.
   */
  elisions?: number[];
}

/** One check of a single hexameter, for the history, stats and badges. */
export interface ScansionAttempt {
  id: string;
  lineId: string;
  at: string;
  correct: number;
  total: number;
  /*
   * The student's own work at the moment of checking, so the result can be
   * shown again from the history (src/lib/scansionResult.ts). Absent on
   * attempts made before the history existed.
   */
  /** One character a syllable: `L` long, `S` short, `.` unmarked. */
  marks?: string;
  /** Raw syllable indices after which a foot boundary was ruled. */
  divisions?: number[];
  /** Syllable indices claimed to elide. */
  elisions?: number[];
}

/**
 * A word looked up in the Reading Room glossary that resolved to a core
 * vocabulary entry. Reading is the primary way vocabulary gets tracked —
 * looking a word up seeds it into the SM-2 rotation automatically, so
 * coverage reflects what you have actually read rather than a static list.
 */
export interface WordEncounter {
  count: number;
  lastSeen: string;
  /** Passage ids the word has been looked up in. */
  passageIds: string[];
}

/**
 * One lesson of the course (src/data/curriculum), keyed by lesson id. Every
 * field only ever grows or keeps its earliest value, so two devices' records
 * merge without losing anything (see `mergeLessons`).
 */
export interface LessonProgress {
  /** First time the lesson was finished. */
  completedAt: string;
  /** Most recent time it was finished. */
  lastAt: string;
  /** Best score, 0–1: exercises answered right the first time. */
  best: number;
  attempts: number;
}

/**
 * One day's Sententia (src/lib/daily.ts), keyed by the student's local
 * date. A second go the same day keeps the better score.
 */
export interface DailyResult {
  /** Which line it was. */
  id: string;
  /** Best score that day, 0–1. */
  score: number;
  /** When it was first done. */
  at: string;
}

/**
 * What the student told the first-run questions. A setting, not history: the
 * newer side wins a merge, as with `studyPlan`.
 */
export interface LearnerProfile {
  /** Where they're starting from. */
  track: 'new' | 'some' | 'ap' | 'teacher';
  /** The lesson they chose or the placement check suggested, if any. */
  startLessonId: string | null;
  onboardedAt: string;
  /** Vocabulary units (e.g. "verba-2") the level check found probably known,
   *  offered as unit tests first (src/lib/path.ts). */
  knownVocabUnits?: string[];
}

/**
 * The subset of the store that is "a student's progress" — the same field
 * list the Settings page's JSON export already uses (see `getSyncableData`
 * below and `exportJSON`, which now just calls it), and what cloud sync
 * moves between devices.
 *
 * Deliberately excludes: `version` (a local storage-format marker, meaningless
 * off this device); `authUserId`, `lastSyncedUserId`, `lastSyncedAt` (session
 * and sync bookkeeping, not progress); `studySecondsToday` / `studyGoalDate`
 * / `goalCelebratedDate` / `goalJustReached` (the daily-goal toast's
 * own day-local counters — `studyDays`, the actual streak record, is
 * synced; today's live tally is not worth reconciling across devices and
 * rolls over on its own every morning regardless).
 */
export interface SyncableData {
  theme: 'light' | 'dark';
  glossaryEnabled: boolean;
  showMacrons: boolean;
  passages: Record<string, PassageState>;
  vocab: Record<string, VocabCard>;
  quizAttempts: QuizAttempt[];
  reviewQueue: string[];
  translationAttempts: TranslationAttempt[];
  frqResponses: FrqResponse[];
  examResults: ExamResult[];
  projectPassages: ProjectPassage[];
  studyPlan: StudyPlanSettings;
  studyDays: string[];
  aiUsage: AiUsageDay[];
  scansionAttempts: ScansionAttempt[];
  scansionDrafts: Record<string, ScansionDraft>;
  wordEncounters: Record<string, WordEncounter>;
  lessons: Record<string, LessonProgress>;
  learner: LearnerProfile | null;
  daily: Record<string, DailyResult>;
  /** Since 1.3: texts the reader imported into the Reading Room, by id. */
  importedTexts: Record<string, ImportedText>;
  /**
   * The Greek course's flashcards, by Greek word id ("grc-3056"), kept apart
   * from the Latin deck so neither course's counts and due cards mix with the
   * other's. Present only once there is a Greek card: the apps, which have no
   * Greek course, keep a field they don't know as it is.
   */
  greekVocab?: Record<string, VocabCard>;
}

/** The two courses. */
export type Course = 'latin' | 'greek';

/* ------------------------------------------------------------------ */
/* Store                                                              */
/* ------------------------------------------------------------------ */

export interface StoreState {
  version: number;
  /** Manual only — no live system tracking. See `initialState.theme` for
   *  why a fresh visitor still gets a sensible first value. */
  theme: 'light' | 'dark';

  /** Reading Room: hide the glossary for a cold read. */
  glossaryEnabled: boolean;
  /** Show macrons where the source provides them. */
  showMacrons: boolean;

  passages: Record<string, PassageState>;
  vocab: Record<string, VocabCard>;
  quizAttempts: QuizAttempt[];
  /** Question ids queued for review after being missed. */
  reviewQueue: string[];
  translationAttempts: TranslationAttempt[];
  frqResponses: FrqResponse[];
  examResults: ExamResult[];
  projectPassages: ProjectPassage[];
  studyPlan: StudyPlanSettings;

  /** ISO dates on which any study activity was recorded. */
  studyDays: string[];
  studySecondsToday: number;
  studyGoalDate: string;
  goalCelebratedDate: string | null;
  goalJustReached: boolean;
  aiUsage: AiUsageDay[];

  scansionAttempts: ScansionAttempt[];
  /** vocab id -> how often and where it has been looked up while reading. */
  wordEncounters: Record<string, WordEncounter>;
  /** lesson id -> the course lessons finished. */
  lessons: Record<string, LessonProgress>;
  /** The first-run answers, or null before the student has given them. */
  learner: LearnerProfile | null;
  /** Local date -> the Sententia of the day, done. */
  daily: Record<string, DailyResult>;
  /** Texts the reader imported (typed, pasted or photographed), by id; a
   *  deleted one stays as a stub. Their marks live in `passages`. */
  importedTexts: Record<string, ImportedText>;
  /** The Greek course's flashcards (see `SyncableData.greekVocab`). */
  greekVocab: Record<string, VocabCard>;
  /** Which course the app is showing. A choice on this device, not synced:
   *  someone can study Greek on a laptop and Latin on a phone. */
  course: Course;

  /**
   * The signed-in user's id, or null in solo mode / signed out. Sourced from
   * a server-rendered profile each time the layout re-renders (see
   * AppShell), never persisted — see the `partialize` note below for why.
   * Gates whether graded-work results get synced to Supabase.
   */
  authUserId: string | null;

  /**
   * Whose cloud progress the *local* data below currently represents — set
   * by `useCloudSync` once it has reconciled with the cloud, unlike
   * `authUserId` this IS persisted, so a reload doesn't forget it.
   *
   * This is what lets the sync hook tell three situations apart, which
   * otherwise all look identical from a fresh `authUserId` alone:
   *   - null: this device's local data has never been tied to any account
   *     (solo use, or a browser that has never signed in). Safe to adopt —
   *     merge it into whatever the newly signed-in account already has in
   *     the cloud, the same way a guest's work "becomes" their account's
   *     work on their first sign-up.
   *   - equals authUserId: continuing the same account. Merge normally.
   *   - a different id: a *different* account just signed in on this
   *     device (a shared computer). The local blob belongs to someone else
   *     — merging it into the new account's cloud row would leak one
   *     student's highlights and history into another's. Replace local
   *     with the new account's cloud data instead (or a clean slate, if
   *     they have none yet).
   */
  lastSyncedUserId: string | null;
  /** The cloud row's `updated_at` as of the last successful pull or push —
   *  how the sync hook tells a genuinely new cloud change (pushed by
   *  another device since we last looked) from the same row we already
   *  merged. Also persisted, for the same reason as `lastSyncedUserId`. */
  lastSyncedAt: string | null;

  /* actions ------------------------------------------------------- */
  setAuthUserId: (id: string | null) => void;
  /** Records that local data now reflects the cloud as of `at`, owned by `userId`. */
  setLastSynced: (userId: string | null, at: string | null) => void;
  /** Shallow-merges a reconciled `SyncableData` (or any subset of it) over
   *  the current state — the one place `useCloudSync` writes merge results
   *  back, so the merge logic itself never has to reach into the store. */
  applySyncedData: (data: Partial<SyncableData>) => void;
  setTheme: (t: StoreState['theme']) => void;
  toggleGlossary: () => void;

  updatePassage: (id: string, patch: Partial<PassageState>) => void;
  toggleBookmark: (id: string) => void;
  toggleFlaggedLine: (id: string, line: number) => void;

  /** Create or update the highlight color of the annotation spanning exactly
   *  this token range (creating one if none exists yet), and return it.
   *  `group` ties the per-line pieces of one cross-line selection together. */
  setHighlight: (
    passageId: string,
    lineN: number,
    startTok: number,
    endTok: number,
    text: string,
    color: Pigment | null,
    group?: string,
  ) => Annotation;
  setAnnotationNote: (passageId: string, annotationId: string, note: string) => void;
  removeAnnotation: (passageId: string, annotationId: string) => void;
  /** Marks exactly this token range as a part of the sentence, replacing any
   *  mark already on that range; `null` takes the mark off. */
  setMark: (
    passageId: string,
    lineN: number,
    startTok: number,
    endTok: number,
    text: string,
    role: SyntaxRole | null,
    group?: string,
  ) => SyntaxMark | null;
  removeMark: (passageId: string, markId: string) => void;

  reviewVocab: (id: string, quality: number) => void;
  /** A Greek flashcard reviewed (0–5, as `reviewVocab`). */
  reviewGreekVocab: (id: string, quality: number) => void;
  /** Greek words into the Greek deck, due today. */
  seedGreekVocab: (ids: string[]) => void;
  setCourse: (course: Course) => void;
  seedVocab: (ids: string[]) => void;
  /** A word was looked up in the Reading Room and resolved to `vocabId`; seeds it into rotation. */
  encounterWord: (vocabId: string, passageId: string) => void;

  recordQuiz: (a: Omit<QuizAttempt, 'id' | 'at'>) => void;
  clearReviewQueue: () => void;
  removeFromReviewQueue: (questionId: string) => void;

  recordTranslation: (a: Omit<TranslationAttempt, 'id' | 'at'>) => void;
  saveFrq: (r: Omit<FrqResponse, 'id' | 'at'> & { id?: string }) => void;
  recordExam: (r: Omit<ExamResult, 'id' | 'at'>) => void;

  upsertProjectPassage: (p: ProjectPassage) => void;
  removeProjectPassage: (id: string) => void;

  setStudyPlan: (s: Partial<StudyPlanSettings>) => void;
  recordAiCall: (route: string) => void;

  recordScansion: (
    lineId: string,
    correct: number,
    total: number,
    work?: Pick<ScansionAttempt, 'marks' | 'divisions' | 'elisions'>,
  ) => void;
  scansionDrafts: Record<string, ScansionDraft>;
  saveScansionDraft: (lineId: string, draft: ScansionDraft) => void;
  markStudied: () => void;
  /** Records a finished lesson: its score (0–1), and the AP-list words it
   *  taught, which join the flashcard deck. Counts as a study day. */
  completeLesson: (lessonId: string, score: number, vocabIds: string[]) => void;
  /** A passed unit test (src/lib/path.ts `testOut`): the unit's other lessons
   *  count as done (with no attempts of their own), and its words not yet in
   *  the deck join it as known, due over the next three weeks. */
  passUnitTest: (unitLessons: PathLesson[], score: number) => void;
  setLearner: (profile: LearnerProfile | null) => void;
  /** Records the day's Sententia (0–1). Counts as a study day. */
  completeDaily: (day: string, id: string, score: number) => void;
  /** Adds active study time toward today's goal, rolling the counter over
   *  on a new day and flagging `goalJustReached` the moment it first
   *  crosses `studyPlan.minutesPerDay` for the day. */
  addStudySeconds: (seconds: number) => void;
  dismissGoalCelebration: () => void;
  /** Adds a text the reader imported, already glossed, and returns its id. */
  addImportedText: (t: Omit<ImportedText, 'id' | 'createdAt' | 'at'>) => string;
  /** Changes an imported text's details or glosses (never its lines, which
   *  its marks are anchored to). */
  updateImportedText: (
    id: string,
    patch: Partial<Pick<ImportedText, 'title' | 'author' | 'source' | 'words'>>,
  ) => void;
  /** Deletes an imported text and everything the reader put on it. */
  deleteImportedText: (id: string) => void;
  exportJSON: () => string;
  importJSON: (json: string) => { ok: true } | { ok: false; error: string };
  resetAll: () => void;
}

const today = () => new Date().toISOString().slice(0, 10);

/** Days of Sententia history kept: over a year, and bounded. */
export const DAILY_CAP = 400;

/** Keeps the newest `DAILY_CAP` days. Keys are dates, so sorting them sorts by time. */
export function capDaily(daily: Record<string, DailyResult>): Record<string, DailyResult> {
  const days = Object.keys(daily);
  if (days.length <= DAILY_CAP) return daily;
  const keep = new Set(days.sort().slice(-DAILY_CAP));
  return Object.fromEntries(Object.entries(daily).filter(([d]) => keep.has(d)));
}
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

const emptyPassage = (): PassageState => ({
  notes: '',
  bookmarked: false,
  flaggedLines: [],
  coldReads: 0,
  annotations: [],
});

/**
 * `{ removed }` with these keys recorded as removed `at`, for spreading into
 * a passage being written; nothing at all when there is nothing to record,
 * so a passage that never lost a mark never grows the field. The oldest
 * records go once there are more than `REMOVED_CAP`.
 */
function withRemoved(cur: PassageState, keys: string[], at: string): Pick<PassageState, 'removed'> {
  if (keys.length === 0) return cur.removed ? { removed: cur.removed } : {};
  const next: Record<string, string> = { ...(cur.removed ?? {}) };
  for (const k of keys) {
    delete next[k];
    next[k] = at;
  }
  const entries = Object.entries(next);
  return { removed: Object.fromEntries(entries.slice(Math.max(0, entries.length - REMOVED_CAP))) };
}

/**
 * A one-time read, not a live link to either signal — the app has no
 * "system" mode, so this only matters for a visitor who has never chosen a
 * theme. Dark by default outside 6am-6pm *local* time (`getHours()` is
 * always local, never UTC), or whenever the OS itself prefers dark. Guarded
 * for SSR, where `window` does not exist; the boot script in the document
 * head (`layout.tsx`) makes the same two checks in raw JS for the first
 * paint, so this value and that paint agree and nothing flashes on
 * hydration.
 */
export function prefersDarkDefault(): boolean {
  if (typeof window === 'undefined') return false;
  const hour = new Date().getHours();
  const isNight = hour >= 18 || hour < 6;
  return isNight || Boolean(window.matchMedia?.('(prefers-color-scheme: dark)').matches);
}

const initialState = {
  version: STORE_VERSION,
  theme: (prefersDarkDefault() ? 'dark' : 'light') as 'light' | 'dark',
  glossaryEnabled: true,
  showMacrons: true,
  passages: {} as Record<string, PassageState>,
  vocab: {} as Record<string, VocabCard>,
  quizAttempts: [] as QuizAttempt[],
  reviewQueue: [] as string[],
  translationAttempts: [] as TranslationAttempt[],
  frqResponses: [] as FrqResponse[],
  examResults: [] as ExamResult[],
  projectPassages: [] as ProjectPassage[],
  studyPlan: {
    minutesPerDay: 30,
    activeDays: [0, 1, 2, 3, 4, 5, 6],
    startedAt: today(),
  } as StudyPlanSettings,
  studyDays: [] as string[],
  /** Seconds of active study time accrued today, against `studyPlan.minutesPerDay`. */
  studySecondsToday: 0,
  /** ISO date `studySecondsToday` belongs to — a new day zeroes it. */
  studyGoalDate: today(),
  /** ISO date the "goal reached" toast last fired, so it shows once a day. */
  goalCelebratedDate: null as string | null,
  /** Ephemeral — never persisted (see `partialize`). True for exactly as
   *  long as the "goal reached" toast should be on screen. */
  goalJustReached: false,
  aiUsage: [] as AiUsageDay[],
  scansionAttempts: [] as ScansionAttempt[],
  scansionDrafts: {} as Record<string, ScansionDraft>,
  wordEncounters: {} as Record<string, WordEncounter>,
  lessons: {} as Record<string, LessonProgress>,
  learner: null as LearnerProfile | null,
  daily: {} as Record<string, DailyResult>,
  importedTexts: {} as Record<string, ImportedText>,
  greekVocab: {} as Record<string, VocabCard>,
  course: 'latin' as Course,
  authUserId: null as string | null,
  lastSyncedUserId: null as string | null,
  lastSyncedAt: null as string | null,
};

/**
 * SM-2 (Piotr Wozniak). `quality` is 0–5; below 3 counts as a lapse and
 * restarts the interval while keeping a reduced ease factor.
 */
export function sm2(card: VocabCard, quality: number): VocabCard {
  const q = Math.max(0, Math.min(5, quality));
  let { ef, interval, repetitions, lapses } = card;

  ef = ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  if (ef < 1.3) ef = 1.3;

  if (q < 3) {
    repetitions = 0;
    interval = 1;
    lapses += 1;
  } else {
    repetitions += 1;
    if (repetitions === 1) interval = 1;
    else if (repetitions === 2) interval = 6;
    else interval = Math.round(interval * ef);
  }

  const due = new Date();
  due.setDate(due.getDate() + interval);

  return {
    ...card,
    ef,
    interval,
    repetitions,
    lapses,
    due: due.toISOString().slice(0, 10),
    reviews: card.reviews + 1,
    lastQuality: q,
    lastReviewed: today(),
  };
}

export const newCard = (id: string): VocabCard => ({
  id,
  ef: 2.5,
  interval: 0,
  repetitions: 0,
  due: today(),
  lapses: 0,
  reviews: 0,
});

export const useStore = create<StoreState>()(
  // `subscribeWithSelector` wraps `persist` (the order Zustand's own docs
  // use) so `useStore.subscribe` gains the selector+equality-fn overload —
  // `useCloudSync` needs it to watch only the syncable slice of state
  // (`getSyncableData`) rather than every field, so that its own
  // sync-bookkeeping writes (`lastSyncedUserId`/`lastSyncedAt`) don't
  // retrigger the very push they were just recording the result of.
  subscribeWithSelector(
    persist(
      (set, get) => ({
        ...initialState,

      setTheme: (theme) => {
        set({ theme });
        if (typeof document !== 'undefined') {
          document.documentElement.setAttribute('data-theme', theme);
          // Mirrored outside zustand's own persistence so the boot script in
          // the document head — plain inline JS, not a store subscriber —
          // can apply it before first paint without parsing the store.
          try {
            localStorage.setItem('ap-latin-theme', theme);
          } catch {}
        }
      },

      toggleGlossary: () => set((s) => ({ glossaryEnabled: !s.glossaryEnabled })),

      updatePassage: (id, patch) =>
        set((s) => ({
          passages: {
            ...s.passages,
            [id]: { ...emptyPassage(), ...s.passages[id], ...patch },
          },
        })),

      toggleBookmark: (id) =>
        set((s) => {
          const cur = s.passages[id] ?? emptyPassage();
          return {
            passages: { ...s.passages, [id]: { ...cur, bookmarked: !cur.bookmarked } },
          };
        }),

      toggleFlaggedLine: (id, line) =>
        set((s) => {
          const cur = s.passages[id] ?? emptyPassage();
          const has = cur.flaggedLines.includes(line);
          return {
            passages: {
              ...s.passages,
              [id]: {
                ...cur,
                flaggedLines: has
                  ? cur.flaggedLines.filter((l) => l !== line)
                  : [...cur.flaggedLines, line].sort((a, b) => a - b),
              },
            },
          };
        }),

      setHighlight: (passageId, lineN, startTok, endTok, text, chosen, group) => {
        const cur = get().passages[passageId] ?? emptyPassage();
        const now = new Date().toISOString();
        const existing = cur.annotations.find(
          (a) => a.lineN === lineN && a.startTok === startTok && a.endTok === endTok,
        );
        const color = chosen ? LEGACY_COLOR[chosen] : null;
        const pigment = chosen && chosen !== color ? chosen : undefined;
        const base: Annotation = existing
          ? { ...existing, color, text, updatedAt: now }
          : { id: uid(), lineN, startTok, endTok, text, color, note: '', createdAt: now, updatedAt: now };
        // `pigment` is written only for the newer pigments, and taken off
        // again when the reader goes back to one of the original four.
        const { pigment: _old, ...rest } = base;
        void _old;
        const next: Annotation = {
          ...rest,
          ...(pigment ? { pigment } : {}),
          ...(group && !base.group ? { group } : {}),
        };
        // A colorless annotation with no note carries nothing worth keeping
        // — but only once it already existed: a brand-new one reaching here
        // with no color is `ensureAnnotation`'s note-flow calling this just
        // to guarantee an id exists, immediately followed by
        // `setAnnotationNote` giving it a note. Dropping it here first would
        // leave that note with no annotation left to attach to.
        const drop = Boolean(existing) && !next.color && !next.note.trim();

        /**
         * Marks the reader has drawn *over* are absorbed by the new one.
         *
         * Without this, highlighting a phrase on top of two words already
         * marked inside it left those two underneath it — invisible, since
         * the newest mark is the one rendered, but very much still there:
         * removing the phrase's highlight made them reappear, which reads as
         * the highlighter undoing itself halfway.
         *
         * Only spans wholly inside the new one, and only when they carry no
         * note of their own — a note is the reader's own writing and is never
         * discarded as a side effect of colouring over it. Partial overlaps
         * are left alone too: half a mark is still a mark the reader made
         * deliberately, and the renderer already resolves which one shows.
         */
        const subsumed = (a: Annotation) =>
          a.id !== next.id &&
          a.lineN === lineN &&
          a.startTok >= startTok &&
          a.endTok <= endTok &&
          !a.note.trim();

        const gone = cur.annotations.filter(
          (a) => (next.color && subsumed(a)) || (drop && a.id === next.id),
        );
        const kept = cur.annotations.filter((a) => !gone.includes(a));

        set({
          passages: {
            ...get().passages,
            [passageId]: {
              ...cur,
              annotations: drop
                ? kept
                : existing
                  ? kept.map((a) => (a.id === next.id ? next : a))
                  : [...kept, next],
              ...withRemoved(cur, gone.map((a) => removedKey('a', a)), now),
            },
          },
        });
        return next;
      },

      setAnnotationNote: (passageId, annotationId, note) =>
        set((s) => {
          const cur = s.passages[passageId] ?? emptyPassage();
          const now = new Date().toISOString();
          const edited = cur.annotations.map((a) =>
            a.id === annotationId ? { ...a, note, updatedAt: now } : a,
          );
          // A colorless annotation with no note carries nothing worth keeping.
          const gone = edited.filter((a) => !(a.color || a.note.trim()));
          return {
            passages: {
              ...s.passages,
              [passageId]: {
                ...cur,
                annotations: edited.filter((a) => !gone.includes(a)),
                ...withRemoved(cur, gone.map((a) => removedKey('a', a)), now),
              },
            },
          };
        }),

      removeAnnotation: (passageId, annotationId) =>
        set((s) => {
          const cur = s.passages[passageId] ?? emptyPassage();
          const gone = cur.annotations.filter((a) => a.id === annotationId);
          return {
            passages: {
              ...s.passages,
              [passageId]: {
                ...cur,
                annotations: cur.annotations.filter((a) => a.id !== annotationId),
                ...withRemoved(cur, gone.map((a) => removedKey('a', a)), new Date().toISOString()),
              },
            },
          };
        }),

      setMark: (passageId, lineN, startTok, endTok, text, role, group) => {
        const cur = get().passages[passageId] ?? emptyPassage();
        const now = new Date().toISOString();
        const marks = cur.marks ?? [];
        const existing = marks.find(
          (m) => m.lineN === lineN && m.startTok === startTok && m.endTok === endTok,
        );
        if (!role) {
          if (!existing) return null;
          set({
            passages: {
              ...get().passages,
              [passageId]: {
                ...cur,
                marks: marks.filter((m) => m.id !== existing.id),
                ...withRemoved(cur, [removedKey('m', existing)], now),
              },
            },
          });
          return null;
        }
        const next: SyntaxMark = existing
          ? { ...existing, role, text, updatedAt: now }
          : {
              id: uid(), lineN, startTok, endTok, text, role, createdAt: now, updatedAt: now,
              ...(group ? { group } : {}),
            };
        set({
          passages: {
            ...get().passages,
            [passageId]: {
              ...cur,
              marks: existing ? marks.map((m) => (m.id === next.id ? next : m)) : [...marks, next],
            },
          },
        });
        return next;
      },

      removeMark: (passageId, markId) =>
        set((s) => {
          const cur = s.passages[passageId] ?? emptyPassage();
          const marks = cur.marks ?? [];
          const gone = marks.filter((m) => m.id === markId);
          if (gone.length === 0) return {};
          return {
            passages: {
              ...s.passages,
              [passageId]: {
                ...cur,
                marks: marks.filter((m) => m.id !== markId),
                ...withRemoved(cur, gone.map((m) => removedKey('m', m)), new Date().toISOString()),
              },
            },
          };
        }),

      seedVocab: (ids) =>
        set((s) => {
          const next = { ...s.vocab };
          for (const id of ids) if (!next[id]) next[id] = newCard(id);
          return { vocab: next };
        }),

      encounterWord: (vocabId, passageId) =>
        set((s) => {
          const vocab = s.vocab[vocabId] ? s.vocab : { ...s.vocab, [vocabId]: newCard(vocabId) };
          const cur = s.wordEncounters[vocabId];
          const passageIds = cur
            ? cur.passageIds.includes(passageId)
              ? cur.passageIds
              : [...cur.passageIds, passageId]
            : [passageId];
          return {
            vocab,
            wordEncounters: {
              ...s.wordEncounters,
              [vocabId]: { count: (cur?.count ?? 0) + 1, lastSeen: today(), passageIds },
            },
          };
        }),

      reviewVocab: (id, quality) =>
        set((s) => {
          const card = s.vocab[id] ?? newCard(id);
          return { vocab: { ...s.vocab, [id]: sm2(card, quality) } };
        }),

      reviewGreekVocab: (id, quality) =>
        set((s) => {
          const deck = s.greekVocab ?? {};
          const card = deck[id] ?? newCard(id);
          const d = today();
          return {
            greekVocab: { ...deck, [id]: sm2(card, quality) },
            studyDays: s.studyDays.includes(d) ? s.studyDays : [...s.studyDays, d].slice(-800),
          };
        }),

      seedGreekVocab: (ids) =>
        set((s) => {
          const next = { ...(s.greekVocab ?? {}) };
          for (const id of ids) if (!next[id]) next[id] = newCard(id);
          return { greekVocab: next };
        }),

      setCourse: (course) => set({ course }),

      setAuthUserId: (id) => set({ authUserId: id }),
      setLastSynced: (userId, at) => set({ lastSyncedUserId: userId, lastSyncedAt: at }),
      applySyncedData: (data) => set((s) => ({ ...s, ...data })),

      recordQuiz: (a) =>
        set((s) => {
          const attempt: QuizAttempt = { ...a, id: uid(), at: new Date().toISOString() };
          const queue = a.correct
            ? s.reviewQueue.filter((q) => q !== a.questionId)
            : s.reviewQueue.includes(a.questionId)
              ? s.reviewQueue
              : [...s.reviewQueue, a.questionId];
          // Multiple choice is always machine-graded. Best-effort — never
          // blocks or throws into the local recording above.
          if (s.authUserId) void bumpActivityStats('auto', a.correct ? 1 : 0, 1);
          return {
            quizAttempts: [...s.quizAttempts, attempt].slice(-3000),
            reviewQueue: queue,
          };
        }),

      clearReviewQueue: () => set({ reviewQueue: [] }),
      removeFromReviewQueue: (questionId) =>
        set((s) => ({ reviewQueue: s.reviewQueue.filter((q) => q !== questionId) })),

      recordTranslation: (a) =>
        set((s) => {
          if (s.authUserId) void bumpActivityStats(a.gradedBy === 'ai' ? 'auto' : 'self', a.score, a.maxScore);
          return {
            translationAttempts: [
              ...s.translationAttempts,
              { ...a, id: uid(), at: new Date().toISOString() },
            ].slice(-500),
          };
        }),

      saveFrq: (r) =>
        set((s) => {
          const id = r.id ?? uid();
          const existing = s.frqResponses.findIndex((x) => x.id === id);
          const rec: FrqResponse = { ...r, id, at: new Date().toISOString() };
          const next = [...s.frqResponses];
          if (existing >= 0) next[existing] = rec;
          else next.push(rec);
          return { frqResponses: next.slice(-300) };
        }),

      recordExam: (r) =>
        set((s) => ({
          examResults: [...s.examResults, { ...r, id: uid(), at: new Date().toISOString() }],
        })),

      upsertProjectPassage: (p) =>
        set((s) => {
          const i = s.projectPassages.findIndex((x) => x.id === p.id);
          const next = [...s.projectPassages];
          if (i >= 0) next[i] = p;
          else next.push(p);
          return { projectPassages: next };
        }),

      removeProjectPassage: (id) =>
        set((s) => ({ projectPassages: s.projectPassages.filter((p) => p.id !== id) })),

      setStudyPlan: (p) => set((s) => ({ studyPlan: { ...s.studyPlan, ...p } })),

      recordAiCall: (route) =>
        set((s) => {
          const d = today();
          const days = [...s.aiUsage];
          const i = days.findIndex((x) => x.date === d);
          if (i >= 0) {
            days[i] = {
              ...days[i],
              calls: days[i].calls + 1,
              byRoute: { ...days[i].byRoute, [route]: (days[i].byRoute[route] ?? 0) + 1 },
            };
          } else {
            days.push({ date: d, calls: 1, byRoute: { [route]: 1 } });
          }
          return { aiUsage: days.slice(-90) };
        }),

      recordScansion: (lineId, correct, total, work) =>
        set((s) => ({
          scansionAttempts: [
            ...s.scansionAttempts,
            { id: uid(), lineId, at: new Date().toISOString(), correct, total, ...work },
          ].slice(-1000),
        })),

      saveScansionDraft: (lineId, draft) =>
        set((s) => {
          // Bound the store: drafts are a convenience, not a record. Keeping
          // the most recent 300 is far more than anyone revisits, and stops
          // localStorage growing without limit over a year of study.
          const next = { ...s.scansionDrafts, [lineId]: draft };
          const keys = Object.keys(next);
          if (keys.length > 300) {
            for (const k of keys.slice(0, keys.length - 300)) delete next[k];
          }
          return { scansionDrafts: next };
        }),

      markStudied: () =>
        set((s) => {
          const d = today();
          return s.studyDays.includes(d) ? s : { studyDays: [...s.studyDays, d].slice(-800) };
        }),

      completeLesson: (lessonId, score, vocabIds) =>
        set((s) => {
          const now = new Date().toISOString();
          const d = today();
          const prev = s.lessons[lessonId];
          const best = Math.max(0, Math.min(1, score));
          // Greek words ("grc-…") go to the Greek deck, the rest to the Latin.
          const vocab = { ...s.vocab };
          const greekVocab = { ...(s.greekVocab ?? {}) };
          for (const id of vocabIds) {
            const deck = id.startsWith(GREEK_PREFIX) ? greekVocab : vocab;
            if (!deck[id]) deck[id] = newCard(id);
          }
          return {
            greekVocab,
            lessons: {
              ...s.lessons,
              [lessonId]: {
                completedAt: prev?.completedAt ?? now,
                lastAt: now,
                best: Math.max(prev?.best ?? 0, best),
                attempts: (prev?.attempts ?? 0) + 1,
              },
            },
            vocab,
            studyDays: s.studyDays.includes(d) ? s.studyDays : [...s.studyDays, d].slice(-800),
          };
        }),

      passUnitTest: (unitLessons, score) =>
        set((s) => {
          const now = new Date().toISOString();
          const d = today();
          // A Greek unit's words are checked against, and go to, the Greek deck.
          const greek = unitLessons.some((l) => l.vocabIds.some((id) => id.startsWith(GREEK_PREFIX)));
          const deck = greek ? (s.greekVocab ?? {}) : s.vocab;
          const { lessonIds, vocabIds } = testOut(unitLessons, s.lessons, deck);
          const best = Math.max(0, Math.min(1, score));
          const lessons = { ...s.lessons };
          for (const id of lessonIds) lessons[id] = { completedAt: now, lastAt: now, best, attempts: 0 };
          const next = { ...deck };
          vocabIds.forEach((id, i) => {
            next[id] = knownCard(id, i, d);
          });
          return greek ? { lessons, greekVocab: next } : { lessons, vocab: next };
        }),

      setLearner: (profile) => set({ learner: profile }),

      completeDaily: (day, id, score) =>
        set((s) => {
          const prev = s.daily?.[day];
          const best = Math.max(0, Math.min(1, score));
          const daily = {
            ...s.daily,
            [day]: prev ? { ...prev, score: Math.max(prev.score, best) } : { id, score: best, at: new Date().toISOString() },
          };
          const d = today();
          return {
            daily: capDaily(daily),
            studyDays: s.studyDays.includes(d) ? s.studyDays : [...s.studyDays, d].slice(-800),
          };
        }),

      addStudySeconds: (seconds) =>
        set((s) => {
          const d = today();
          // A new day (or the very first tick ever) starts the counter over
          // rather than adding onto whatever yesterday left behind.
          const before = s.studyGoalDate === d ? s.studySecondsToday : 0;
          const after = before + seconds;
          const goalSeconds = s.studyPlan.minutesPerDay * 60;
          const justReached = goalSeconds > 0 && before < goalSeconds && after >= goalSeconds && s.goalCelebratedDate !== d;
          return {
            studySecondsToday: after,
            studyGoalDate: d,
            goalCelebratedDate: justReached ? d : s.goalCelebratedDate,
            goalJustReached: justReached ? true : s.goalJustReached,
          };
        }),
      dismissGoalCelebration: () => set({ goalJustReached: false }),

      addImportedText: (t) => {
        const id = `${IMPORTED_PREFIX}${uid()}`;
        const at = new Date().toISOString();
        set((s) => ({
          importedTexts: { ...(s.importedTexts ?? {}), [id]: { ...t, id, createdAt: at, at } },
        }));
        get().markStudied();
        return id;
      },

      updateImportedText: (id, patch) =>
        set((s) => {
          const cur = s.importedTexts?.[id];
          if (!cur || cur.deleted) return {};
          return {
            importedTexts: { ...s.importedTexts, [id]: { ...cur, ...patch, at: new Date().toISOString() } },
          };
        }),

      deleteImportedText: (id) =>
        set((s) => {
          const cur = s.importedTexts?.[id];
          if (!cur) return {};
          const at = new Date().toISOString();
          // A stub, so another device's copy of the text can't bring it back.
          const stub: ImportedText = {
            id,
            title: '',
            author: '',
            source: '',
            genre: cur.genre,
            layout: cur.layout,
            lines: [],
            words: {},
            createdAt: cur.createdAt,
            at,
            deleted: true,
          };
          const passages = { ...s.passages };
          delete passages[id];
          return { importedTexts: { ...s.importedTexts, [id]: stub }, passages };
        }),

      exportJSON: () => {
        const payload = {
          app: 'ap-latin',
          version: STORE_VERSION,
          exportedAt: new Date().toISOString(),
          data: getSyncableData(get()),
        };
        return JSON.stringify(payload, null, 2);
      },

      importJSON: (json) => {
        try {
          const parsed = JSON.parse(json);
          if (parsed?.app !== 'ap-latin' || typeof parsed?.data !== 'object') {
            return { ok: false as const, error: 'That does not look like an AP Latin export file.' };
          }
          set((s) => ({ ...s, ...parsed.data, version: STORE_VERSION }));
          return { ok: true as const };
        } catch {
          return { ok: false as const, error: 'Could not parse that file as JSON.' };
        }
      },

      resetAll: () => set({ ...initialState, studyPlan: { ...initialState.studyPlan, startedAt: today() } }),
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      version: STORE_VERSION,
      partialize: (s) => {
        // Action functions drop naturally — persist serializes via
        // JSON.stringify, which silently omits them. authUserId is excluded
        // explicitly: it is ephemeral session identity, sourced fresh from
        // the server on every layout render (see AppShell), and must never
        // survive to a different session or — on a shared computer — a
        // different signed-in user. goalJustReached is excluded for a
        // different reason: it is a "show the toast right now" pulse, not
        // state — persisting `true` would replay the celebration on every
        // reload until the reader happens to dismiss it.
        const rest = { ...s } as Partial<StoreState>;
        delete rest.authUserId;
        delete rest.goalJustReached;
        return rest as StoreState;
      },
    },
  ),
  ),
);

/* ------------------------------------------------------------------ */
/* Derived selectors                                                   */
/* ------------------------------------------------------------------ */

/**
 * Pulls the syncable subset out of a full store snapshot — the one place
 * that field list is written down, shared by the JSON export/import in
 * Settings and by cloud sync (`useCloudSync`, `mergeProgress.ts`), so the
 * two can never quietly drift out of step with each other.
 */
export function getSyncableData(s: SyncableData): SyncableData {
  return {
    theme: s.theme,
    glossaryEnabled: s.glossaryEnabled,
    showMacrons: s.showMacrons,
    passages: s.passages,
    vocab: s.vocab,
    quizAttempts: s.quizAttempts,
    reviewQueue: s.reviewQueue,
    translationAttempts: s.translationAttempts,
    frqResponses: s.frqResponses,
    examResults: s.examResults,
    projectPassages: s.projectPassages,
    studyPlan: s.studyPlan,
    studyDays: s.studyDays,
    aiUsage: s.aiUsage,
    scansionAttempts: s.scansionAttempts,
    scansionDrafts: s.scansionDrafts,
    wordEncounters: s.wordEncounters,
    lessons: s.lessons ?? {},
    learner: s.learner ?? null,
    daily: s.daily ?? {},
    importedTexts: s.importedTexts ?? {},
    ...(s.greekVocab && Object.keys(s.greekVocab).length > 0 ? { greekVocab: s.greekVocab } : {}),
  };
}

/**
 * A fresh, empty `SyncableData` — what a brand-new visitor's progress looks
 * like. `useCloudSync` reaches for this in exactly one case: a *different*
 * account just signed in on a device whose local cache belongs to someone
 * else, and that new account has no cloud row yet either. Adopting the
 * previous account's leftover local data as this account's "first sync"
 * would leak one student's history into another's; starting from a clean
 * slate is the only safe choice there.
 */
export function blankSyncableData(): SyncableData {
  return getSyncableData(initialState);
}

export function daysUntilExam(from = new Date()): number {
  const exam = new Date(EXAM_DATE + 'T00:00:00');
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  return Math.max(0, Math.round((exam.getTime() - start.getTime()) / 86_400_000));
}

/** Current consecutive-day study streak, counting today or yesterday as live. */
export function currentStreak(studyDays: string[]): number {
  if (studyDays.length === 0) return 0;
  const set = new Set(studyDays);
  const d = new Date();
  if (!set.has(d.toISOString().slice(0, 10))) {
    d.setDate(d.getDate() - 1);
    if (!set.has(d.toISOString().slice(0, 10))) return 0;
  }
  let n = 0;
  for (;;) {
    if (!set.has(d.toISOString().slice(0, 10))) break;
    n += 1;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

/**
 * The longest unbroken run in the whole history, which is what the dashboard
 * shows beside the current streak. Days are ISO strings, so sorting them
 * lexically sorts them chronologically.
 */
export function longestStreak(studyDays: string[]): number {
  if (studyDays.length === 0) return 0;
  const sorted = [...new Set(studyDays)].sort();
  let best = 1;
  let run = 1;
  for (let i = 1; i < sorted.length; i += 1) {
    const prev = new Date(sorted[i - 1] + 'T00:00:00');
    const cur = new Date(sorted[i] + 'T00:00:00');
    const gapDays = Math.round((cur.getTime() - prev.getTime()) / 86_400_000);
    run = gapDays === 1 ? run + 1 : 1;
    if (run > best) best = run;
  }
  return best;
}

export function dueVocab(vocab: Record<string, VocabCard>, on = today()): VocabCard[] {
  return Object.values(vocab)
    .filter((c) => c.due <= on)
    .sort((a, b) => (a.due < b.due ? -1 : a.due > b.due ? 1 : a.ef - b.ef));
}

/* ------------------------------------------------------------------ */
/* Scansion stats and badges (hexameter.co-style progress tracking)    */
/* ------------------------------------------------------------------ */

export interface ScansionLineStats {
  lineId: string;
  attempts: number;
  bestAccuracy: number;
  lastAccuracy: number;
  mastered: boolean;
}

/** Per-line best/last accuracy, most-recent attempt per line wins ties. */
export function scansionStatsByLine(attempts: ScansionAttempt[]): Map<string, ScansionLineStats> {
  const map = new Map<string, ScansionLineStats>();
  for (const a of attempts) {
    const acc = a.total > 0 ? a.correct / a.total : 0;
    const cur = map.get(a.lineId);
    if (!cur) {
      map.set(a.lineId, { lineId: a.lineId, attempts: 1, bestAccuracy: acc, lastAccuracy: acc, mastered: acc === 1 });
    } else {
      cur.attempts += 1;
      cur.bestAccuracy = Math.max(cur.bestAccuracy, acc);
      cur.lastAccuracy = acc;
      cur.mastered = cur.mastered || acc === 1;
    }
  }
  return map;
}

/**
 * Picks the next line to practise.
 *
 * A mastered line is retired: once a student has scanned it perfectly it is
 * never served again while anything else remains. That is affordable now that
 * the pool is the whole Aeneid rather than a couple of dozen lines — there is
 * always fresh material, and re-serving a line someone has already nailed is
 * just wasting their study time.
 *
 * Order within what is left: lines never attempted first, then unmastered
 * lines weakest-first, so the material a student is worst at keeps surfacing.
 * Mastered lines come back only when explicitly asked for.
 */
export function nextScansionLineId(
  allLineIds: string[],
  attempts: ScansionAttempt[],
  { includeMastered = false }: { includeMastered?: boolean } = {},
): string | null {
  if (allLineIds.length === 0) return null;
  const stats = scansionStatsByLine(attempts);

  const unattempted = allLineIds.filter((id) => !stats.has(id));
  if (unattempted.length > 0) return unattempted[0];

  const unmastered = allLineIds
    .filter((id) => !stats.get(id)!.mastered)
    .sort((a, b) => stats.get(a)!.bestAccuracy - stats.get(b)!.bestAccuracy);
  if (unmastered.length > 0) return unmastered[0];

  if (!includeMastered) return null;

  const lastAttemptAt = new Map<string, string>();
  for (const a of attempts) lastAttemptAt.set(a.lineId, a.at);
  return [...allLineIds].sort(
    (a, b) => (lastAttemptAt.get(a) ?? '').localeCompare(lastAttemptAt.get(b) ?? ''),
  )[0];
}

/** Ids the student has already scanned perfectly, so they can be skipped. */
export function masteredLineIds(attempts: ScansionAttempt[]): Set<string> {
  const out = new Set<string>();
  for (const [id, s] of scansionStatsByLine(attempts)) if (s.mastered) out.add(id);
  return out;
}

export interface ScansionBadge {
  id: string;
  label: string;
  detail: string;
  earned: boolean;
}

/** Badge thresholds, evaluated against the full attempt history and pool size. */
export function scansionBadges(attempts: ScansionAttempt[], poolSize: number): ScansionBadge[] {
  const stats = scansionStatsByLine(attempts);
  const masteredCount = [...stats.values()].filter((s) => s.mastered).length;
  const perfectStreak = (() => {
    let streak = 0;
    let best = 0;
    for (const a of attempts) {
      if (a.total > 0 && a.correct === a.total) {
        streak += 1;
        best = Math.max(best, streak);
      } else {
        streak = 0;
      }
    }
    return best;
  })();

  return [
    {
      id: 'first-line',
      label: 'First scan',
      detail: 'Scan a line for the first time.',
      earned: attempts.length > 0,
    },
    {
      id: 'streak-5',
      label: 'Five in a row',
      detail: 'Score a perfect line five attempts in a row.',
      earned: perfectStreak >= 5,
    },
    {
      id: 'half-mastered',
      label: 'Halfway there',
      detail: `Master half of the loaded lines (${Math.ceil(poolSize / 2)} of ${poolSize}).`,
      earned: poolSize > 0 && masteredCount >= Math.ceil(poolSize / 2),
    },
    {
      id: 'all-mastered',
      label: 'Full mastery',
      detail: `Score a perfect scansion on every one of the ${poolSize} loaded lines.`,
      earned: poolSize > 0 && masteredCount >= poolSize,
    },
    {
      id: 'veteran',
      label: 'Fifty scans',
      detail: 'Complete fifty scansion attempts in total.',
      earned: attempts.length >= 50,
    },
  ];
}

/* ------------------------------------------------------------------ */
/* Reading-driven vocabulary coverage (antiq.ai-style tracked reading) */
/* ------------------------------------------------------------------ */

/**
 * How much of a set of vocabulary ids has actually been encountered while
 * reading (looked up in the Reading Room), vs. merely being in the SM-2
 * rotation, vs. neither. Powers the per-passage coverage meter.
 */
export function readingCoverage(
  vocabIds: string[],
  wordEncounters: Record<string, WordEncounter>,
  vocab: Record<string, VocabCard>,
): { total: number; encountered: number; inRotation: number } {
  let encountered = 0;
  let inRotation = 0;
  for (const id of vocabIds) {
    if (wordEncounters[id]) encountered += 1;
    if (vocab[id]) inRotation += 1;
  }
  return { total: vocabIds.length, encountered, inRotation };
}
