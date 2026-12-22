/**
 * Parity fixtures for the native apps' port of the progress logic.
 *
 * The Swift app (ios/LectioCore) re-implements `mergeSyncable`
 * (src/lib/mergeProgress.ts) and `sm2` / the streak helpers
 * (src/store/useStore.ts), because cross-device sync only works if both
 * platforms merge a student's history identically. Rather than trust a
 * by-eye port, this script runs the real TypeScript on a set of inputs chosen
 * to hit every branch, and writes the inputs alongside the outputs. The Swift
 * tests replay the inputs and must reproduce the outputs exactly.
 *
 * The clock is pinned (sm2 and the streak count read "today"), and TZ is
 * forced to UTC so the output is deterministic on any machine.
 *
 * Run with:  npm run export:fixtures            (writes the fixtures)
 *            npm run export:fixtures -- --check (verifies, writes nothing)
 */
process.env.TZ = 'UTC';

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { mergeSyncable } from '../src/lib/mergeProgress';
import { foldLatin, foldEnglish, checkTyped, checkTranslation, checkBuild, lessonScore } from '../src/lib/lessonCheck';
import { sm2, newCard, currentStreak, longestStreak, blankSyncableData, scansionStatsByLine, scansionBadges, type SyncableData, type Annotation } from '../src/store/useStore';
import { unpackLine } from '../src/data/scansionCorpus';
import { answerFor, explainQuantity, gradeScansion, workFields, workForAttempt, type ScansionWork } from '../src/lib/scansionResult';
import { coreVocabulary } from '../src/data/vocabulary';
import { shortGloss, speedWords } from '../src/lib/speed';
import { nearMiss, otherForms, sentenceWords } from '../src/lib/sentences';
import { ALL_LESSONS } from '../src/data/curriculum';
import { COURSE_SHAPE, LAUREL_SPECS, laurels, nextLaurel } from '../src/lib/laurels';
import { weeklyRecap } from '../src/lib/recap';
import { addDays, knownCard, knownVocabUnits, lessonKnown, nextWords, shakyLesson, testOut, KNOWN_INTERVAL, type PathLesson } from '../src/lib/path';
import { tokenize } from '../src/lib/tokenize';
import { foldGreek } from '../src/lib/greek';
import { GREEK_LESSONS } from '../src/data/greek/curriculum';
import { GREEK_VOCAB } from '../src/data/greek/vocabulary.generated';
import { GREEK_PASSAGES } from '../src/data/greek/passages';
import type { BuildStep, TypeStep } from '../src/data/curriculum/types';
import type { ImportedText } from '../src/lib/imports';
import type { VocabEntry } from '../src/data/types';

/** Every "now" the real code sees while this script runs. (The imports above
 *  only read the clock inside the functions called below, never at load
 *  time in a way these fixtures depend on.) */
const FIXED_NOW = Date.parse('2026-10-15T12:00:00.000Z');
const RealDate = Date;
class FixedDate extends RealDate {
  constructor(...args: unknown[]) {
    if (args.length === 0) super(FIXED_NOW);
    else super(...(args as [string | number]));
  }
  static now() {
    return FIXED_NOW;
  }
}
globalThis.Date = FixedDate as DateConstructor;

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'ios', 'LectioCore', 'Tests', 'LectioCoreTests', 'Fixtures');
const check = process.argv.includes('--check');

/* ------------------------------------------------------------------ */
/* Merge cases                                                         */
/* ------------------------------------------------------------------ */

/** A fresh blank record. `blankSyncableData()` hands back the store's own
 *  initial objects, so every container is replaced before anything writes
 *  into it — otherwise the two sides of a case would share one object. */
const base = (): SyncableData => ({
  ...blankSyncableData(),
  theme: 'light',
  passages: {}, vocab: {}, quizAttempts: [], reviewQueue: [], translationAttempts: [], frqResponses: [],
  examResults: [], projectPassages: [], studyDays: [], aiUsage: [], scansionAttempts: [], scansionDrafts: {},
  wordEncounters: {}, lessons: {}, learner: null, daily: {},
  studyPlan: { minutesPerDay: 30, activeDays: [0, 1, 2, 3, 4, 5, 6], startedAt: '2026-09-01' },
});

const ann = (id: string, lineN: number, s: number, e: number, note: string, createdAt: string, color: 'gilt' | 'woad' | 'rubric' | 'verdigris' | null = 'gilt'): Annotation => ({
  id, lineN, startTok: s, endTok: e, text: `t${s}-${e}`, color, note, createdAt,
});

const quiz = (id: string, at: string, correct = true) => ({
  id, questionId: `q-${id}`, correct, chosenId: 'a', at, type: 'grammar-syntax' as const, skillCategory: '1' as const, unit: '4' as const,
});

const card = (id: string, reviews: number, lastReviewed: string | undefined, ef = 2.5) => ({
  id, ef, interval: reviews, repetitions: reviews, due: '2026-10-20', lapses: 0, reviews, ...(lastReviewed ? { lastReviewed } : {}),
});

function richPair(): { local: SyncableData; cloud: SyncableData } {
  const local = base();
  const cloud = base();

  local.theme = 'light';
  cloud.theme = 'dark';
  local.glossaryEnabled = true;
  cloud.glossaryEnabled = false;
  cloud.studyPlan = { minutesPerDay: 45, activeDays: [1, 2, 3, 4, 5], startedAt: '2026-09-02' };

  local.passages = {
    'vergil-1-1': {
      notes: 'local note', bookmarked: true, flaggedLines: [3, 7], coldReads: 2, lastOpened: '2026-10-10T08:00:00.000Z',
      annotations: [
        ann('la1', 3, 0, 2, '', '2026-10-01T00:00:00.000Z'),
        ann('la2', 5, 4, 4, 'my gloss', '2026-10-02T00:00:00.000Z'),
        ann('la3', 9, 1, 3, '', '2026-10-05T00:00:00.000Z', 'woad'),
      ],
    },
    'pliny-6-16-a': { notes: '', bookmarked: false, flaggedLines: [], coldReads: 0, annotations: [] },
  };
  cloud.passages = {
    'vergil-1-1': {
      notes: 'cloud note', bookmarked: false, flaggedLines: [1, 7], coldReads: 3,
      annotations: [
        ann('ca1', 3, 0, 2, 'cloud note on span', '2026-09-30T00:00:00.000Z'),
        ann('ca2', 5, 4, 4, '', '2026-10-09T00:00:00.000Z'),
        ann('ca3', 9, 1, 3, '', '2026-10-06T00:00:00.000Z'),
        ann('ca4', 2, 6, 8, '', '2026-10-03T00:00:00.000Z'),
      ],
    },
    'vergil-4-305': { notes: 'only cloud', bookmarked: true, flaggedLines: [310], coldReads: 1, lastOpened: '2026-10-11T00:00:00.000Z', annotations: [] },
  };

  local.vocab = {
    arma: card('arma', 3, '2026-10-01'),
    cano: card('cano', 2, '2026-10-05'),
    vir: card('vir', 4, '2026-10-02'),
    only_local: card('only_local', 1, undefined),
  };
  cloud.vocab = {
    arma: card('arma', 5, '2026-09-20', 2.2),
    cano: card('cano', 2, '2026-10-07', 2.6),
    vir: card('vir', 4, '2026-10-02', 2.1),
    only_cloud: card('only_cloud', 0, undefined),
  };

  local.quizAttempts = [quiz('q1', '2026-10-01T10:00:00.000Z'), quiz('q3', '2026-10-03T10:00:00.000Z', false)];
  cloud.quizAttempts = [quiz('q2', '2026-10-02T10:00:00.000Z'), quiz('q1', '2026-10-01T10:00:00.000Z'), quiz('q4', '2026-09-28T10:00:00.000Z')];
  local.reviewQueue = ['q-q3', 'q-x'];
  cloud.reviewQueue = ['q-y', 'q-q3'];

  local.translationAttempts = [
    { id: 't1', drillId: 'd1', at: '2026-10-04T00:00:00.000Z', segmentResults: { s1: 'correct', s2: 'partial' }, text: 'I sing', score: 1, maxScore: 2, missedTags: ['ablative'], gradedBy: 'self' },
  ];
  cloud.translationAttempts = [
    { id: 't2', drillId: 'd1', at: '2026-10-03T00:00:00.000Z', segmentResults: { s1: 'incorrect' }, text: 'arms', score: 0, maxScore: 2, missedTags: [], gradedBy: 'ai' },
  ];

  // Same FRQ response edited on both devices: the later `at` wins.
  local.frqResponses = [{ id: 'f1', promptId: 'p1', at: '2026-10-05T00:00:00.000Z', answers: { a: 'local' }, selfScore: { r1: 1 }, secondsSpent: 100, submitted: false }];
  cloud.frqResponses = [
    { id: 'f1', promptId: 'p1', at: '2026-10-06T00:00:00.000Z', answers: { a: 'cloud later' }, selfScore: { r1: 2 }, secondsSpent: 200, submitted: true },
    { id: 'f2', promptId: 'p2', at: '2026-10-01T00:00:00.000Z', answers: {}, selfScore: {}, secondsSpent: 5, submitted: false },
  ];

  const bySkill = { '1': { correct: 1, total: 2 }, '2': { correct: 0, total: 1 }, '3': { correct: 1, total: 1 } };
  local.examResults = [{ id: 'e1', at: '2026-10-02T00:00:00.000Z', mcqCorrect: 30, mcqTotal: 52, frqPoints: 10, frqMax: 20, bySkill, byType: {}, mcqSeconds: 3000, frqSeconds: 6000 }];
  cloud.examResults = [{ id: 'e0', at: '2026-09-20T00:00:00.000Z', mcqCorrect: 25, mcqTotal: 52, frqPoints: 8, frqMax: 20, bySkill, byType: { meter: { correct: 1, total: 2 } }, mcqSeconds: 3100, frqSeconds: 6100 }];

  // No `at` on project passages: order is local's, then cloud's new ones.
  const proj = (id: string, title: string) => ({ id, title, author: 'Ovid', citation: 'Met. 1', genre: 'poetry' as const, latin: 'in nova fert', notes: '', checkpoint1: '', checkpoint2: '' });
  local.projectPassages = [proj('pp2', 'local two'), proj('pp1', 'local one')];
  cloud.projectPassages = [proj('pp1', 'cloud one'), proj('pp3', 'cloud three')];

  local.studyDays = ['2026-10-14', '2026-10-12', '2026-10-15'];
  cloud.studyDays = ['2026-10-13', '2026-10-12', '2026-10-01'];

  local.aiUsage = [{ date: '2026-10-14', calls: 3, byRoute: { ask: 2, 'grade-translation': 1 } }];
  cloud.aiUsage = [
    { date: '2026-10-14', calls: 2, byRoute: { ask: 1, 'grade-essay': 1 } },
    { date: '2026-10-10', calls: 1, byRoute: { ask: 1 } },
  ];

  local.scansionAttempts = [{ id: 's1', lineId: 'aen1-1', at: '2026-10-01T00:00:00.000Z', correct: 12, total: 13 }];
  cloud.scansionAttempts = [{ id: 's2', lineId: 'aen1-3', at: '2026-09-30T00:00:00.000Z', correct: 13, total: 13 }];

  local.scansionDrafts = {
    'aen1-5': { marks: ['long', null, 'short'], divisions: [2] },
    'aen1-6': { marks: ['long', 'long'], divisions: [], checked: true },
    'aen1-7': { marks: ['long', 'short', 'short'], divisions: [] },
  };
  cloud.scansionDrafts = {
    'aen1-5': { marks: ['long', 'short', 'short'], divisions: [3], elisions: [4] },
    'aen1-6': { marks: ['long', 'long', 'long', 'long'], divisions: [] },
    'aen1-7': { marks: ['long', 'short', 'long'], divisions: [1] },
    'aen1-8': { marks: [null], divisions: [] },
  };

  local.wordEncounters = {
    arma: { count: 3, lastSeen: '2026-10-10', passageIds: ['vergil-1-1'] },
    cano: { count: 1, lastSeen: '2026-10-01', passageIds: ['vergil-1-1'] },
  };
  cloud.wordEncounters = {
    arma: { count: 2, lastSeen: '2026-10-12', passageIds: ['vergil-4-305', 'vergil-1-1'] },
    peto: { count: 1, lastSeen: '2026-10-11', passageIds: ['pliny-6-16-a'] },
  };

  local.lessons = {
    'prima-1-1': { completedAt: '2026-10-01T09:00:00.000Z', lastAt: '2026-10-08T09:00:00.000Z', best: 0.8, attempts: 2 },
    'prima-1-2': { completedAt: '2026-10-02T09:00:00.000Z', lastAt: '2026-10-02T09:00:00.000Z', best: 1, attempts: 1 },
  };
  cloud.lessons = {
    'prima-1-1': { completedAt: '2026-09-30T09:00:00.000Z', lastAt: '2026-10-05T09:00:00.000Z', best: 0.9, attempts: 3 },
    'prima-2-1': { completedAt: '2026-10-03T09:00:00.000Z', lastAt: '2026-10-03T09:00:00.000Z', best: 0.5, attempts: 1 },
  };
  local.learner = { track: 'new', startLessonId: 'prima-1-1', onboardedAt: '2026-09-30T08:00:00.000Z' };
  cloud.learner = { track: 'some', startLessonId: 'prima-3-1', onboardedAt: '2026-09-29T08:00:00.000Z' };

  local.daily = {
    '2026-10-01': { id: 'carpe-diem', score: 0.67, at: '2026-10-01T19:00:00.000Z' },
    '2026-10-02': { id: 'veni-vidi-vici', score: 1, at: '2026-10-02T08:00:00.000Z' },
  };
  cloud.daily = {
    '2026-10-01': { id: 'carpe-diem', score: 1, at: '2026-10-01T21:00:00.000Z' },
    '2026-09-30': { id: 'dum-spiro', score: 0.33, at: '2026-09-30T12:00:00.000Z' },
  };

  return { local, cloud };
}

/** One side predates the course: its row has no `lessons` or `learner` at all. */
function predatesPair(): { local: SyncableData; cloud: SyncableData } {
  const { local, cloud } = richPair();
  const old = cloud as Partial<SyncableData>;
  delete old.lessons;
  delete old.learner;
  delete old.daily;
  return { local, cloud };
}

/** Imported texts (1.3): on one side only, on both with either copy the
 *  later, and deleted on one side. The cloud side of the second pairing
 *  predates the field altogether. */
function importsPair(): { local: SyncableData; cloud: SyncableData } {
  const local = base();
  const cloud = base();
  const text = (id: string, title: string, at: string, extra: Partial<ImportedText> = {}): ImportedText => ({
    id, title, author: 'Cicero', source: 'In Cat. 1.1', genre: 'prose', layout: 'sentences',
    lines: [{ n: 1, latin: 'Quo usque tandem abutere, Catilina, patientia nostra?' }],
    words: { Quo: { g: [{ id: 'qui', m: 'e' }] }, Catilina: { ai: { lemma: 'Catilina, Catilinae m.', pos: 'proper noun', meaning: 'Catiline', form: 'voc. sg.' } } },
    createdAt: '2026-10-01T00:00:00.000Z', at, ...extra,
  });
  const stub = (id: string, at: string): ImportedText => ({ ...text(id, '', at), author: '', source: '', lines: [], words: {}, deleted: true });
  local.importedTexts = {
    'mine-a': text('mine-a', 'only here', '2026-10-02T00:00:00.000Z'),
    'mine-b': text('mine-b', 'renamed here, earlier', '2026-10-03T00:00:00.000Z'),
    'mine-c': stub('mine-c', '2026-10-09T00:00:00.000Z'),
    'mine-e': text('mine-e', 'kept here, later', '2026-10-08T00:00:00.000Z'),
  };
  cloud.importedTexts = {
    'mine-d': stub('mine-d', '2026-10-04T00:00:00.000Z'),
    'mine-b': text('mine-b', 'renamed there, later', '2026-10-05T00:00:00.000Z'),
    'mine-c': text('mine-c', 'deleted here since', '2026-10-06T00:00:00.000Z'),
    'mine-e': text('mine-e', 'kept there, earlier', '2026-10-07T00:00:00.000Z'),
  };
  local.passages = { 'mine-a': { notes: 'on my text', bookmarked: false, flaggedLines: [1], coldReads: 0, annotations: [] } };
  return { local, cloud };
}

function importsPredatePair(): { local: SyncableData; cloud: SyncableData } {
  const { local, cloud } = importsPair();
  delete (cloud as Partial<SyncableData>).importedTexts;
  return { local, cloud };
}

function capsPair(): { local: SyncableData; cloud: SyncableData } {
  const local = base();
  const cloud = base();
  const day = (i: number) => new RealDate(Date.UTC(2024, 0, 1) + i * 86_400_000).toISOString().slice(0, 10);
  // 820 distinct study days across the two sides: the cap keeps the newest 800.
  local.studyDays = Array.from({ length: 420 }, (_, i) => day(i * 2));
  cloud.studyDays = Array.from({ length: 420 }, (_, i) => day(i * 2 + 1)).reverse();
  // 100 AI usage days: the cap keeps the newest 90.
  local.aiUsage = Array.from({ length: 50 }, (_, i) => ({ date: day(i), calls: 1, byRoute: { ask: 1 } }));
  cloud.aiUsage = Array.from({ length: 50 }, (_, i) => ({ date: day(i + 50), calls: 2, byRoute: { ask: 2 } }));
  // 310 drafts: the cap drops the earliest-inserted keys, as the store does.
  for (let i = 0; i < 160; i++) local.scansionDrafts[`aen2-${i}`] = { marks: ['long'], divisions: [] };
  for (let i = 0; i < 150; i++) cloud.scansionDrafts[`aen3-${i}`] = { marks: ['short', 'short'], divisions: [] };
  // 510 translation attempts: the cap keeps the newest 500.
  const tr = (id: string, i: number) => ({ id, drillId: 'd', at: new RealDate(Date.UTC(2026, 0, 1) + i * 60_000).toISOString(), segmentResults: {}, text: '', score: 0, maxScore: 15, missedTags: [], gradedBy: 'self' as const });
  local.translationAttempts = Array.from({ length: 255 }, (_, i) => tr(`l${i}`, i * 2));
  cloud.translationAttempts = Array.from({ length: 255 }, (_, i) => tr(`c${i}`, i * 2 + 1));
  // 420 Sententia days, 20 on both sides: the cap keeps the newest 400.
  for (let i = 0; i < 220; i++) local.daily[day(i)] = { id: `s${i % 47}`, score: 1, at: `${day(i)}T10:00:00.000Z` };
  for (let i = 200; i < 420; i++) cloud.daily[day(i)] = { id: `s${i % 47}`, score: 0.5, at: `${day(i)}T09:00:00.000Z` };
  return { local, cloud };
}

/** Since 1.2: newer pigments, edits of one highlight on two devices,
 *  removals that must not come back, and sentence-part marks. */
function marksPair(): { local: SyncableData; cloud: SyncableData } {
  const local = base();
  const cloud = base();
  const at = (d: string) => `2026-10-${d}T00:00:00.000Z`;
  local.passages = {
    'aen-1-1-33': {
      notes: '', bookmarked: false, flaggedLines: [], coldReads: 0,
      annotations: [
        // Recoloured on this device after the cloud's copy: the later edit wins.
        { ...ann('same1', 1, 0, 2, '', at('01')), color: 'rubric', pigment: 'murex', updatedAt: at('09') },
        // The cloud's copy is the later edit of this one.
        { ...ann('same2', 2, 0, 0, '', at('01')), updatedAt: at('03') },
        // Removed on the cloud's device after this was made: goes.
        ann('gone1', 3, 0, 4, '', at('02')),
        // Highlighted again here after the cloud removed it: stays.
        ann('again1', 4, 2, 2, '', at('12'), 'woad'),
        // A newer pigment with no counterpart.
        { ...ann('azure', 5, 0, 6, '', at('04'), 'woad'), pigment: 'azurite', updatedAt: at('04'), group: 'g1' },
      ],
      marks: [
        { id: 'm1', lineN: 1, startTok: 0, endTok: 0, text: 'Arma', role: 'object', createdAt: at('01'), updatedAt: at('02') },
        { id: 'm2', lineN: 1, startTok: 4, endTok: 4, text: 'canō', role: 'verb', createdAt: at('01') },
        { id: 'm3', lineN: 2, startTok: 0, endTok: 0, text: 'Ītaliam', role: 'accusative', createdAt: at('05') },
      ],
      removed: { 'm:6:0:0': at('06'), 'a:4:2:2': at('08') },
    },
  };
  cloud.passages = {
    'aen-1-1-33': {
      notes: 'cloud', bookmarked: true, flaggedLines: [2], coldReads: 1,
      annotations: [
        { ...ann('same1', 1, 0, 2, '', at('01')), updatedAt: at('05') },
        { ...ann('same2', 2, 0, 0, 'added a note', at('01')), color: 'verdigris', updatedAt: at('07') },
        ann('cloudonly', 7, 1, 1, '', at('03'), null),
      ],
      marks: [
        { id: 'm1', lineN: 1, startTok: 0, endTok: 0, text: 'Arma', role: 'accusative', createdAt: at('01'), updatedAt: at('06') },
        { id: 'mX', lineN: 1, startTok: 4, endTok: 4, text: 'canō', role: 'verb', createdAt: at('03') },
        { id: 'm6', lineN: 6, startTok: 0, endTok: 0, text: 'īnferretque', role: 'verb', createdAt: at('02') },
      ],
      removed: { 'a:3:0:4': at('05'), 'a:4:2:2': at('10'), 'm:2:0:0': at('04') },
    },
    // Only the cloud has this passage, with only the 1.2 fields.
    'aen-2-40-56': { notes: '', bookmarked: false, flaggedLines: [], coldReads: 0, annotations: [], marks: [], removed: { 'a:41:0:2': at('01') } },
  };
  return { local, cloud };
}

const mergeCases = [];
for (const [name, make] of [['rich', richPair], ['caps', capsPair], ['predates', predatesPair], ['marks', marksPair], ['imports', importsPair], ['imports-predate', importsPredatePair]] as const) {
  for (const cloudIsNewer of [true, false]) {
    const { local, cloud } = make();
    mergeCases.push({ name: `${name}-${cloudIsNewer ? 'cloud-newer' : 'local-newer'}`, local, cloud, cloudIsNewer, expected: mergeSyncable(local, cloud, cloudIsNewer) });
  }
}
{
  // Idempotence: merging the merged result with the cloud again changes nothing.
  const { local, cloud } = richPair();
  const once = mergeSyncable(local, cloud, true);
  mergeCases.push({ name: 'rich-remerge', local: once, cloud, cloudIsNewer: false, expected: mergeSyncable(once, cloud, false) });
}
{
  const { local, cloud } = marksPair();
  const once = mergeSyncable(local, cloud, true);
  mergeCases.push({ name: 'marks-remerge', local: once, cloud, cloudIsNewer: false, expected: mergeSyncable(once, cloud, false) });
}
{
  const { local, cloud } = importsPair();
  const once = mergeSyncable(local, cloud, false);
  mergeCases.push({ name: 'imports-remerge', local: once, cloud, cloudIsNewer: true, expected: mergeSyncable(once, cloud, true) });
}

/* ------------------------------------------------------------------ */
/* Tokenizer cases                                                     */
/* ------------------------------------------------------------------ */

// An imported text's marks are anchored to token indices that each app works
// out itself, so the apps' tokenizers must split exactly as `tokenize()` does.
const tokenizeCases = [
  'Arma virumque canō, Trōiae quī prīmus ab ōrīs',
  'Quo usque tandem abutere, Catilina, patientia nostra?',
  '“Ēheu!” inquit—et lacrimās (iterum) fūdit…',
  'Æneas & Phœbus: ſic, naïve; 12 × 3 ÷ 4',
  'a\u0304rma combining\u0306 marks, ἄνδρα Greek, Ḥ outside, emoji 📜 here',
  '',
  '   ',
  'nec',
].map((line) => ({ line, tokens: tokenize(line).map((t) => [t.text, t.isWord ? 1 : 0]) }));

/* ------------------------------------------------------------------ */
/* SM-2 and streak cases                                               */
/* ------------------------------------------------------------------ */

const sm2Cases = [];
for (const qualities of [[5, 5, 5, 5], [4, 3, 5, 2, 4], [0, 1, 2, 5], [3, 3, 3, 3, 3, 3], [5, 4, 0, 5, 5]]) {
  let c = newCard('arma');
  const steps = [];
  for (const q of qualities) {
    c = sm2(c, q);
    steps.push({ quality: q, card: c });
  }
  sm2Cases.push({ start: newCard('arma'), steps });
}

const streakCases = [
  [],
  ['2026-10-15'],
  ['2026-10-14'],
  ['2026-10-13'],
  ['2026-10-15', '2026-10-14', '2026-10-13', '2026-10-11'],
  ['2026-10-14', '2026-10-13', '2026-10-12', '2026-09-01', '2026-09-02', '2026-09-03', '2026-09-04', '2026-09-05'],
  ['2026-03-07', '2026-03-08', '2026-03-09', '2026-03-10', '2026-11-01', '2026-11-02'],
  ['2026-10-15', '2026-10-15', '2026-10-14'],
].map((days) => ({ studyDays: days, current: currentStreak(days), longest: longestStreak(days) }));

/* ------------------------------------------------------------------ */
/* Scansion: unpacking the corpus, and per-line stats and badges       */
/* ------------------------------------------------------------------ */

const scansionLines = [1, 4, 12].flatMap((book) => {
  const packed = JSON.parse(readFileSync(join(root, 'public', 'scansion', `aen${book}.json`), 'utf8'));
  return packed.l.slice(0, 20).map((l: Parameters<typeof unpackLine>[1]) => ({ book, packed: l, expected: unpackLine(book, l) }));
});
const scansionAttempts = [
  { id: 'a1', lineId: 'scan-aen-1-1', at: '2026-10-01T00:00:00.000Z', correct: 20, total: 24 },
  { id: 'a2', lineId: 'scan-aen-1-1', at: '2026-10-02T00:00:00.000Z', correct: 24, total: 24 },
  { id: 'a3', lineId: 'scan-aen-1-3', at: '2026-10-03T00:00:00.000Z', correct: 10, total: 25 },
  ...Array.from({ length: 6 }, (_, i) => ({ id: `p${i}`, lineId: `scan-aen-2-${i}`, at: '2026-10-04T00:00:00.000Z', correct: 22, total: 22 })),
  { id: 'a4', lineId: 'scan-aen-1-3', at: '2026-10-05T00:00:00.000Z', correct: 0, total: 0 },
];
const scansionStats = Object.fromEntries(scansionStatsByLine(scansionAttempts));
const scansionBadgeCases = [[], scansionAttempts].map((attempts) => ({ attempts, poolSize: 7, badges: scansionBadges(attempts, 7) }));

// A checked line shown again from the history: the marks kept on an attempt,
// the score they grade to, the right answer, and when a line's draft can
// stand in for an attempt made before marks were kept.
function scansionResultCases() {
  const packedBook = JSON.parse(readFileSync(join(root, 'public', 'scansion', 'aen1.json'), 'utf8')).l as Array<Parameters<typeof unpackLine>[1]>;
  const lines = packedBook.map((p) => ({ packed: p, line: unpackLine(1, p) }));
  const plain = lines.find((l) => !l.line.syllables.some((s) => s.elides))!;
  const elided = lines.find((l) => l.line.syllables.filter((s) => s.elides).length >= 2)!;
  const cases: Array<{ name: string; book: number; packed: unknown; work: ScansionWork }> = [];
  for (const { packed, line } of [plain, elided]) {
    const answer = answerFor(line);
    cases.push({ name: `${line.id} right`, book: 1, packed, work: answer });
    // Every mark flipped on the first foot, a boundary one syllable late, and
    // no elisions claimed (the elided syllables marked long instead).
    const wrong: ScansionWork = {
      marks: answer.marks.map((m, i) => (line.syllables[i].elides ? 'long' : i < 3 ? (m === 'long' ? 'short' : 'long') : m)),
      divisions: answer.divisions.map((d, i) => (i === 1 ? d + 1 : d)),
      elisions: [],
    };
    cases.push({ name: `${line.id} wrong`, book: 1, packed, work: wrong });
    // Half done: only the odd syllables marked, two boundaries, a false elision.
    const partial: ScansionWork = {
      marks: answer.marks.map((m, i) => (i % 2 ? m : null)),
      divisions: answer.divisions.slice(0, 2),
      elisions: [line.syllables.findIndex((s, i) => !s.elides && i < line.syllables.length - 1 && line.syllables[i + 1]?.startsWord !== false)],
    };
    cases.push({ name: `${line.id} partial`, book: 1, packed, work: partial });
  }
  const results = cases.map((c) => {
    const line = unpackLine(c.book, c.packed as Parameters<typeof unpackLine>[1]);
    const graded = gradeScansion(line, c.work);
    return {
      ...c,
      stored: workFields(c.work),
      score: graded.score,
      syllables: graded.syllables,
      correctDivisions: graded.correctDivisions,
      answer: answerFor(line),
      explanations: line.syllables.map((_, i) => explainQuantity(line, i)),
    };
  });

  // Recovering the work behind an attempt.
  const { packed, line } = elided;
  const wrong = results.find((r) => r.name === `${line.id} wrong`)!;
  const attempt = (id: string, score: { correct: number; total: number }, extra = {}) => ({
    id, lineId: line.id, at: '2026-10-01T00:00:00.000Z', correct: score.correct, total: score.total, ...extra,
  });
  const draft = { ...wrong.work, checked: true };
  const recovery = [
    { name: 'kept on the attempt', attempt: attempt('k', wrong.score, wrong.stored), latestOnLine: false, draft: undefined },
    { name: 'kept, but the line has changed', attempt: attempt('c', wrong.score, { ...wrong.stored, marks: wrong.stored.marks + 'L' }), latestOnLine: true, draft },
    { name: 'from the checked draft', attempt: attempt('d', wrong.score), latestOnLine: true, draft },
    { name: 'not the latest on the line', attempt: attempt('n', wrong.score), latestOnLine: false, draft },
    { name: 'draft not checked', attempt: attempt('u', wrong.score), latestOnLine: true, draft: { ...wrong.work } },
    { name: 'draft from another score', attempt: attempt('s', { correct: wrong.score.correct + 1, total: wrong.score.total }), latestOnLine: true, draft },
  ].map((r) => ({ ...r, book: 1, packed, expected: workForAttempt(r.attempt, line, { latestOnLine: r.latestOnLine, draft: r.draft }) }));

  return { results, recovery };
}
const scansionResults = scansionResultCases();

/* ------------------------------------------------------------------ */
/* Course: checking answers                                            */
/* ------------------------------------------------------------------ */

const latinInputs = ['Puellārum', ' -ae ', 'Iūlia', 'VALĒTE!', 'iuuenis', 'Jam  vēnit.', 'puellā', 'e', 'Nāvigāmus?', 'ÆNEAS', ''];
const englishInputs = [
  "The girl's daughter carries water.", 'girl daughter carries water', "We aren't sailors!", "I'm a poet", 'A farmer sees the woman.',
  'The sailors WON’T fight.', 'You can’t walk', 'the the the', '  Julia   is a girl. ', "They're here — an island!",
];
const typedCases = [
  { answer: 'puellarum', accepted: ['puellārum'] },
  { answer: '-ārum', accepted: ['ārum'] },
  { answer: 'Valete', accepted: ['valēte'] },
  { answer: 'puella', accepted: ['puellam'] },
  { answer: '', accepted: [''] },
  { answer: 'navigamus', accepted: ['nāvigāmus', 'nāvigāmus!'] },
  { answer: 'Iulia', accepted: ['Jūlia'] },
];
const translationCases = [
  { answer: 'The girl carries the water', accepted: ['The girl carries water.'] },
  { answer: "the sailors don't fight", accepted: ['The sailors do not fight.'] },
  { answer: 'girls carry water', accepted: ['The girl carries water.'] },
  { answer: '   ', accepted: ['.'] },
  { answer: "Julia's a girl", accepted: ['Julia is a girl.'] },
];
const buildCases = [
  { placed: ['The', 'poet', 'loves', 'the', 'sailor'], step: { answer: ['The', 'poet', 'loves', 'the', 'sailor'], lang: 'en' } },
  { placed: ['the', 'sailor', 'loves', 'the', 'poet'], step: { answer: ['The', 'poet', 'loves', 'the', 'sailor'], lang: 'en' } },
  { placed: ['puellam', 'fēmina', 'videt'], step: { answer: ['fēmina', 'puellam', 'videt'], lang: 'la', anyOrder: true } },
  { placed: ['puellam', 'femina', 'videt'], step: { answer: ['fēmina', 'puellam', 'videt'], lang: 'la', anyOrder: true } },
  { placed: ['puellam', 'fēmina', 'videt'], step: { answer: ['fēmina', 'puellam', 'videt'], lang: 'la' } },
  { placed: ['fēmina', 'videt'], step: { answer: ['fēmina', 'puellam', 'videt'], lang: 'la', anyOrder: true } },
  { placed: ['in silvā', 'fēminae', 'ambulant'], step: { answer: ['fēminae', 'in silvā', 'ambulant'], lang: 'la', anyOrder: true } },
] as const;
// Greek, all taken from the course and its readings (never typed here):
// words with every kind of accent and breathing, capitals, punctuation,
// and the course's own typed answers and Greek tile exercises.
const unaccented = (x: string) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');
const greekSteps = GREEK_LESSONS.flatMap((p) => p.lesson.steps);
const greekTyped = greekSteps.filter((st): st is TypeStep => st.kind === 'type');
const greekBuilds = greekSteps.filter((st): st is BuildStep => st.kind === 'build' && st.lang === 'grc');
const greekInputs = [
  ...new Set([
    ...GREEK_VOCAB.slice(0, 200).flatMap((w) => [w.lemma, w.entry, w.lemma.toUpperCase()]),
    ...GREEK_PASSAGES.slice(0, 3).flatMap((p) => p.lines.map((l) => l.w.map((t) => t[0]).join(' '))),
    ...greekTyped.flatMap((st) => st.answers),
    '', '  ', 'kai', '-ου',
  ]),
];
const greekTypedCases = greekTyped.flatMap((st, i) => {
  const other = greekTyped[(i + 1) % greekTyped.length].answers[0];
  return [
    { answer: unaccented(st.answers[0]), accepted: st.answers },
    { answer: st.answers[0].toUpperCase(), accepted: st.answers },
    { answer: `-${st.answers[0]}`, accepted: st.answers },
    { answer: other, accepted: st.answers },
  ];
});
const greekBuildCases = greekBuilds.flatMap((st) => [
  { placed: st.answer, step: st },
  { placed: st.answer.map(unaccented), step: st },
  { placed: [...st.answer].reverse(), step: st },
  { placed: st.answer.slice(1), step: st },
]);

const lessonCheckFixture = {
  foldLatin: latinInputs.map((input) => ({ input, output: foldLatin(input) })),
  foldEnglish: englishInputs.map((input) => ({ input, output: foldEnglish(input) })),
  typed: typedCases.map((c) => ({ ...c, right: checkTyped(c.answer, c.accepted) })),
  translation: translationCases.map((c) => ({ ...c, right: checkTranslation(c.answer, c.accepted) })),
  build: buildCases.map((c) => ({ placed: c.placed, answer: c.step.answer, lang: c.step.lang, anyOrder: 'anyOrder' in c.step ? c.step.anyOrder : false, right: checkBuild([...c.placed], { ...c.step, answer: [...c.step.answer] }) })),
  foldGreek: greekInputs.map((input) => ({ input, output: foldGreek(input) })),
  greekTyped: greekTypedCases.map((c) => ({ ...c, right: checkTyped(c.answer, c.accepted) })),
  greekBuild: greekBuildCases.map((c) => ({ placed: c.placed, answer: c.step.answer, lang: c.step.lang, anyOrder: c.step.anyOrder ?? false, right: checkBuild(c.placed, c.step) })),
  score: [[0, 0], [3, 4], [7, 11], [11, 11], [2, 3]].map(([right, total]) => ({ right, total, score: lessonScore(right, total) })),
};

/* ------------------------------------------------------------------ */
/* Speed round                                                         */
/* ------------------------------------------------------------------ */

// Every definition on the AP list, cut down as the web cuts it, plus edge
// cases; and which of a few made-up entries a round may use.
const glossInputs = [
  ...new Set([...coreVocabulary.map((e) => e.definition), '', '  water  ', '(poetic) the deep, sea', 'why? wherefore?; for what reason']),
];
const speedEntries = [
  { id: 'aqua', headword: 'aqua', definition: 'water' },
  { id: 'unda', headword: 'unda', definition: 'water; wave' },
  { id: 'gladiator', headword: 'gladiator', definition: 'gladiator' },
  { id: 'Livia', headword: 'Livia', definition: 'a Roman female name' },
  { id: 'fluctus', headword: 'fluctus', definition: 'wave, billow' },
  { id: 'orator', headword: 'orator', definition: 'speaker, orator' },
] as unknown as VocabEntry[];
const speedFixture = {
  gloss: glossInputs.map((input) => ({ input, output: shortGloss(input) })),
  words: { entries: speedEntries, ids: speedWords(speedEntries).map((w) => w.id) },
};

/* ------------------------------------------------------------------ */
/* Sentence builder                                                    */
/* ------------------------------------------------------------------ */

// Every word of every course sentence: its other forms (as a sorted set)
// and, for the English, its near miss.
const courseSentences = ALL_LESSONS.flatMap((p) => p.lesson.steps.flatMap((st) => (st.kind === 'translate' ? [st] : [])));
const latinWords = [...new Set(courseSentences.flatMap((st) => sentenceWords(st.latin)))].sort();
const englishWords = [...new Set(courseSentences.flatMap((st) => sentenceWords(st.answers[0])))].sort();
const sentencesFixture = {
  sentences: courseSentences.length,
  otherForms: latinWords.map((word) => ({ word, forms: [...otherForms(word)].sort() })),
  nearMiss: englishWords.map((word) => ({ word, out: nearMiss(word) })),
};

/* ------------------------------------------------------------------ */
/* Laurels                                                             */
/* ------------------------------------------------------------------ */

// The laurels of a few progress documents, as the web works them out.
function laurelCases() {
  const { local, cloud } = richPair();
  const busy = mergeSyncable(local, cloud, true);
  // A long streak, a whole unit and a week of sententiae.
  const day = (i: number) => new RealDate(Date.UTC(2026, 0, 1) + i * 86_400_000).toISOString().slice(0, 10);
  busy.studyDays = Array.from({ length: 40 }, (_, i) => day(i));
  for (const id of ALL_LESSONS.filter((p) => p.unit.id === 'prima-1').map((p) => p.lesson.id)) {
    busy.lessons[id] = { completedAt: '2026-01-02T00:00:00.000Z', lastAt: '2026-01-02T00:00:00.000Z', best: 1, attempts: 1 };
  }
  busy.daily = Object.fromEntries(Array.from({ length: 9 }, (_, i) => [day(i * (i < 7 ? 1 : 3)), { id: 'x', score: 1, at: '' }]));
  // Every lesson of the last level, and nothing else: a whole level earned.
  const graduate = base();
  for (const id of ALL_LESSONS.filter((p) => p.level.id === 'quarta').map((p) => p.lesson.id)) {
    graduate.lessons[id] = { completedAt: '2026-05-01T00:00:00.000Z', lastAt: '2026-05-01T00:00:00.000Z', best: 1, attempts: 1 };
  }
  return [
    { name: 'blank', data: base() },
    { name: 'rich-local', data: local },
    { name: 'busy', data: busy },
    { name: 'graduate', data: graduate },
  ].map((c) => {
    const list = laurels(c.data, COURSE_SHAPE);
    return { name: c.name, data: c.data, expected: list.map((l) => ({ id: l.id, have: l.have, earned: l.earned })), next: nextLaurel(list)?.id ?? null };
  });
}
const laurelsFixture = { specs: LAUREL_SPECS, cases: laurelCases() };

/* ------------------------------------------------------------------ */
/* The week in review                                                  */
/* ------------------------------------------------------------------ */

// Activity spread over three weeks around a fixed day, with timestamps at
// noon UTC so no time zone moves one across a day boundary.
function recapCases() {
  const today = '2026-03-15';
  const day = (n: number) => new RealDate(Date.UTC(2026, 2, 15) - n * 86_400_000).toISOString().slice(0, 10);
  const at = (n: number) => `${day(n)}T12:00:00.000Z`;
  const busy = base();
  busy.studyDays = [0, 1, 2, 4, 6, 7, 9, 13, 14, 20].map(day);
  for (const [i, n] of [0, 3, 6, 7, 12, 15].entries()) {
    busy.lessons[`prima-1-${i + 1}`] = { completedAt: at(n), lastAt: at(0), best: 1, attempts: 2 };
  }
  busy.quizAttempts = [0, 0, 1, 5, 6, 7, 8, 13, 14].map((n, i) => ({ id: `q${i}`, questionId: `x${i}`, correct: i % 3 !== 0, chosenId: 'a', at: at(n) })) as unknown as SyncableData['quizAttempts'];
  busy.vocab = Object.fromEntries([0, 2, 6, 7, 10, 30].map((n, i) => [`w${i}`, { ...newCard(`w${i}`), lastReviewed: day(n), reviews: 1 }]));
  busy.vocab.unseen = newCard('unseen');
  busy.daily = Object.fromEntries([0, 1, 8].map((n) => [day(n), { id: 'x', score: 1, at: at(n) }]));
  busy.scansionAttempts = [1, 9].map((n, i) => ({ id: `s${i}`, lineId: 'scan-aen-1-1', at: at(n), correct: 10, total: 12, marks: [] })) as unknown as SyncableData['scansionAttempts'];
  busy.translationAttempts = [2].map((n, i) => ({ id: `t${i}`, drillId: 'd', at: at(n), text: '', score: 1, maxScore: 2, missedTags: [] })) as unknown as SyncableData['translationAttempts'];
  return [
    { name: 'blank', today, data: base() },
    { name: 'busy', today, data: busy },
    { name: 'busy-next-week', today: day(-7), data: busy },
  ].map((c) => ({ ...c, expected: weeklyRecap(c.data, c.today) }));
}

const recapFixture = { cases: recapCases() };

/* ------------------------------------------------------------------ */
/* The adaptive path                                                   */
/* ------------------------------------------------------------------ */

// Two small units of the vocabulary track, each two lessons and a test.
function pathFixture() {
  const L = (id: string, unitId: string, vocabIds: string[], test = false): PathLesson => ({ id, unitId, vocabIds, test });
  const lessons: PathLesson[] = [
    L('v-1-1', 'v-1', ['a', 'b', 'c']),
    L('v-1-2', 'v-1', ['d', 'e']),
    L('v-1-3', 'v-1', [], true),
    L('v-2-1', 'v-2', ['f', 'g']),
    L('v-2-2', 'v-2', ['h']),
    L('v-2-3', 'v-2', [], true),
  ];
  const card = (interval: number) => ({ interval });
  const known = KNOWN_INTERVAL;
  const nextCases = [
    { name: 'fresh', done: {}, vocab: {}, knownUnits: [] },
    { name: 'first lesson done', done: { 'v-1-1': true }, vocab: {}, knownUnits: [] },
    { name: 'first lesson known from the deck', done: {}, vocab: { a: card(known), b: card(known + 5), c: card(known) }, knownUnits: [] },
    { name: 'one word not yet known', done: {}, vocab: { a: card(known), b: card(known - 1), c: card(known) }, knownUnits: [] },
    { name: 'unit one done, test skipped', done: { 'v-1-1': true, 'v-1-2': true }, vocab: {}, knownUnits: [] },
    { name: 'unit one probably known', done: {}, vocab: {}, knownUnits: ['v-1'] },
    { name: 'probably known, test taken', done: { 'v-1-3': true }, vocab: {}, knownUnits: ['v-1'] },
    { name: 'second unit probably known', done: { 'v-1-1': true, 'v-1-2': true }, vocab: {}, knownUnits: ['v-2'] },
    { name: 'everything done', done: Object.fromEntries(lessons.filter((l) => !l.test).map((l) => [l.id, true])), vocab: {}, knownUnits: [] },
  ].map((c) => ({ ...c, expected: nextWords(lessons, c.done, c.vocab, c.knownUnits)?.id ?? null }));
  const knownCases = [
    { vocabIds: [], vocab: {} },
    { vocabIds: ['a'], vocab: { a: card(known) } },
    { vocabIds: ['a', 'b'], vocab: { a: card(known), b: card(3) } },
    { vocabIds: ['a', 'b'], vocab: { a: card(known) } },
  ].map((c) => ({ ...c, expected: lessonKnown(c.vocabIds, c.vocab) }));
  const unit1 = lessons.filter((l) => l.unitId === 'v-1');
  const testOutCases = [
    { done: {}, vocab: {} },
    { done: { 'v-1-1': true }, vocab: { b: {}, d: {} } },
  ].map((c) => ({ ...c, expected: testOut(unit1, c.done, c.vocab) }));
  const dayCases = [
    ['2026-10-15', 1], ['2026-10-31', 1], ['2026-12-31', 1], ['2028-02-28', 1], ['2027-02-28', 1], ['2026-03-01', -1], ['2026-10-15', 21],
  ].map(([iso, n]) => ({ iso, n, expected: addDays(iso as string, n as number) }));
  const cardCases = [0, 1, 20, 21, 45].map((i) => ({ index: i, today: '2026-10-15', expected: knownCard(`w${i}`, i, '2026-10-15') }));
  const probeCases = [
    [],
    [{ unit: 'v-1', right: true }, { unit: 'v-1', right: true }, { unit: 'v-2', right: true }, { unit: 'v-2', right: false }],
    [{ unit: 'v-2', right: true }, { unit: 'v-1', right: false }, { unit: 'v-2', right: true }],
  ].map((answers) => ({ answers, expected: knownVocabUnits(answers) }));
  const rec = (best: number, attempts: number, lastAt: string) => ({ best, attempts, lastAt });
  const ids = ['g-1', 'g-2', 'g-3', 'g-4'];
  const shakyCases = [
    { records: {} },
    { records: { 'g-1': rec(1, 1, '2026-10-01T10:00:00.000Z'), 'g-2': rec(0.9, 2, '2026-10-02T10:00:00.000Z') } },
    { records: { 'g-1': rec(0.5, 1, '2026-10-01T10:00:00.000Z'), 'g-2': rec(0.4, 1, '2026-10-03T10:00:00.000Z'), 'g-3': rec(0.95, 1, '2026-10-04T10:00:00.000Z') } },
    { records: { 'g-1': rec(0.5, 1, '2026-10-03T10:00:00.000Z'), 'g-3': rec(0.59, 1, '2026-10-03T10:00:00.000Z') } },
    { records: { 'g-2': rec(0.3, 0, '2026-10-05T10:00:00.000Z'), 'g-4': rec(0.6, 3, '2026-10-05T10:00:00.000Z') } },
  ].map((c) => ({ ...c, ids, expected: shakyLesson(ids, c.records) }));
  return { knownInterval: known, lessons, nextCases, knownCases, testOutCases, dayCases, cardCases, probeCases, shakyCases };
}

/* ------------------------------------------------------------------ */
/* Write, or verify                                                    */
/* ------------------------------------------------------------------ */

const rendered: Record<string, string> = {
  'merge.json': JSON.stringify({ cases: mergeCases }) + '\n',
  'sm2.json': JSON.stringify({ now: new RealDate(FIXED_NOW).toISOString(), cases: sm2Cases }, null, 1) + '\n',
  'streaks.json': JSON.stringify({ now: new RealDate(FIXED_NOW).toISOString(), cases: streakCases }, null, 1) + '\n',
  'scansion.json': JSON.stringify({ lines: scansionLines, attempts: scansionAttempts, stats: scansionStats, badgeCases: scansionBadgeCases, ...scansionResults }) + '\n',
  'lessonCheck.json': JSON.stringify(lessonCheckFixture, null, 1) + '\n',
  'speed.json': JSON.stringify(speedFixture) + '\n',
  'sentences.json': JSON.stringify(sentencesFixture) + '\n',
  'laurels.json': JSON.stringify(laurelsFixture) + '\n',
  'recap.json': JSON.stringify(recapFixture) + '\n',
  'path.json': JSON.stringify(pathFixture(), null, 1) + '\n',
  'tokenize.json': JSON.stringify({ cases: tokenizeCases }) + '\n',
};

if (check) {
  const stale = Object.entries(rendered).filter(([n, body]) => {
    const p = join(outDir, n);
    return !existsSync(p) || readFileSync(p, 'utf8') !== body;
  });
  if (stale.length > 0) {
    console.error(`Swift parity fixtures are stale (${stale.map(([n]) => n).join(', ')}). Run \`npm run export:fixtures\`.`);
    process.exit(1);
  }
  console.log('Swift parity fixtures are up to date.');
} else {
  mkdirSync(outDir, { recursive: true });
  for (const [n, body] of Object.entries(rendered)) writeFileSync(join(outDir, n), body);
  console.log(`Wrote ${Object.keys(rendered).length} parity fixtures to ios/LectioCore/Tests/LectioCoreTests/Fixtures.`);
}
