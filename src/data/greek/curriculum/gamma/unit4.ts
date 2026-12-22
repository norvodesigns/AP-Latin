import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, typed, match, table, textRead, buildGreek, translate } from '../helpers.ts';

/** Gamma, Unit 4: the subjunctive. */
export const unit: CurriculumUnit = {
  id: 'gamma-4',
  n: 4,
  title: 'The subjunctive: may, might, if',
  blurb: 'The mood of purpose and possibility: ἵνα, ἐάν, “let us”, and “do not”. The unit ends with John 15:7–11.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'gamma-4-1',
        title: 'The forms: long vowels',
        summary: 'λύω, λύῃς, λύῃ, λύωμεν, λύητε, λύωσι: the subjunctive lengthens the vowel.',
        minutes: 10,
        objectives: ['Recognise the present and aorist subjunctive', 'Know the subjunctive of εἰμί', 'Tell λύῃ from λύει'],
      },
      [
        word('ἐάν', 'if (+ subjunctive); -ever (ὃς ἐάν, whoever)', 'ἐάν'),
        word('ἐντολή, -ῆς, ἡ', 'commandment', 'ἐντολή'),
        word('τηρέω', 'I keep, guard, observe', 'τηρέω'),
        word('χαρά, -ᾶς, ἡ', 'joy', 'χαρά'),
      ],
      () => [
        teach('The vowel gets longer', [
          'The **subjunctive** is the mood of what may or might be. Its sign is simple: the connecting vowel is long. ο becomes ω, ε becomes η, and ει becomes ῃ. The endings are otherwise the present ones.',
          'It has no augment and no future. The present subjunctive is ongoing, the aorist subjunctive simple: the difference is aspect again, not time.',
        ], {
          table: table(['Present', 'Aorist', 'Aor. passive'], [
            ['1st sg.', 'λύ|ω', 'λύ|σ|ω', 'λυ|θ|ῶ'],
            ['2nd sg.', 'λύ|ῃς', 'λύ|σ|ῃς', 'λυ|θ|ῇς'],
            ['3rd sg.', 'λύ|ῃ', 'λύ|σ|ῃ', 'λυ|θ|ῇ'],
            ['1st pl.', 'λύ|ωμεν', 'λύ|σ|ωμεν', 'λυ|θ|ῶμεν'],
            ['2nd pl.', 'λύ|ητε', 'λύ|σ|ητε', 'λυ|θ|ῆτε'],
            ['3rd pl.', 'λύ|ωσι(ν)', 'λύ|σ|ωσι(ν)', 'λυ|θ|ῶσι(ν)'],
          ], 'The subjunctive, active and passive'),
          tip: 'εἰμί: ὦ, ᾖς, ᾖ, ὦμεν, ἦτε, ὦσι(ν). Second aorists use their aorist stem: ἔλθω, εἴπω, ἴδω, λάβω.',
        }),
        choice('Which is subjunctive?', ['λύῃ', 'λύει'], 0, 'λύῃ has the long η (with iota subscript): subjunctive. λύει is indicative.'),
        choice('What is πιστεύσωμεν?', ['aorist subjunctive, 1st plural', 'future indicative, 1st plural', 'aorist indicative'], 0, 'σ but no augment, and the long ω: aorist subjunctive, “we may believe”.', 'πιστεύσωμεν'),
        choice('ἵνα ἡ χαρὰ ἡ ἐμὴ ἐν ὑμῖν ᾖ (John 15:11). What is ᾖ?', ['subjunctive of εἰμί', 'the article', 'imperfect of εἰμί'], 0, 'ᾖ, “may be”: subjunctive of εἰμί after ἵνα.', 'ἵνα ἡ χαρὰ ἡ ἐμὴ ἐν ὑμῖν ᾖ'),
        typed('Type the present subjunctive “we may loose”.', ['λύωμεν', 'λυωμεν'], 'λύομεν with the vowel lengthened: λύωμεν.', undefined, 'ο becomes ω.'),
        match('Match each subjunctive to its verb.', [
          ['ἔλθῃ', 'ἔρχομαι'],
          ['ἴδωμεν', 'ὁράω'],
          ['σωθῇ', 'σῴζω'],
          ['ὦσιν', 'εἰμί'],
        ]),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'gamma-4-2',
        title: 'Purpose, conditions, “let us”, and “do not”',
        summary: 'ἵνα + subjunctive; ἐάν + subjunctive; ἀγαπῶμεν, “let us love”; μὴ φοβηθῆτε.',
        minutes: 11,
        objectives: ['Translate ἵνα clauses', 'Translate ἐάν conditions and ὃς ἄν', 'Recognise hortatory and prohibitive subjunctives'],
      },
      [
        word('ἄν', '(particle) makes a clause general or conditional', 'ἄν'),
        word('ὅταν', 'whenever, when (+ subj.)', 'ὅταν'),
        word('οὐ μή', 'certainly not, never (+ aor. subj.)', 'μή'),
      ],
      () => [
        teach('Five uses', [
          'Almost every subjunctive in the New Testament is one of these. The word in front usually tells you which.',
        ], {
          table: table(['Example', 'Meaning'], [
            ['ἵνα + subj.', 'ἵνα σωθῇ ὁ κόσμος', 'so that the world may be saved'],
            ['ἐάν + subj.', 'ἐὰν μείνητε ἐν ἐμοί', 'if you remain in me'],
            ['ὃς ἄν, ὅταν', 'ὅταν ἔλθῃ', 'whenever he comes, when he comes'],
            ['“let us”', 'ἀγαπῶμεν ἀλλήλους', 'let us love one another'],
            ['μή + aor. subj.', 'μὴ φοβηθῆτε', 'do not be afraid'],
          ], 'The subjunctive in use'),
          tip: 'οὐ μή with the aorist subjunctive is the strongest “not” in Greek: οὐ μὴ ἀπόληται, “he will never perish”.',
        }),
        choice('ἵνα πᾶς ὁ πιστεύων εἰς αὐτὸν μὴ ἀπόληται (John 3:16). What does ἵνα introduce?', ['a purpose: so that… may not perish', 'a condition: if', 'a command'], 0, 'ἵνα + subjunctive: purpose. “So that everyone who believes in him may not perish.”', 'ἵνα πᾶς ὁ πιστεύων εἰς αὐτὸν μὴ ἀπόληται'),
        choice('Ἀγαπητοί, ἀγαπῶμεν ἀλλήλους (1 John 4:7). What is ἀγαπῶμεν?', ['“let us love”: a hortatory subjunctive', '“we love”: indicative', '“we loved”'], 0, 'First person plural subjunctive, exhorting: “let us love one another”. (For contract verbs it looks the same as the indicative; the sense decides.)', 'Ἀγαπητοί, ἀγαπῶμεν ἀλλήλους'),
        choice('μὴ φοβηθῆτε means…', ['do not be afraid', 'you were not afraid', 'you will not fear'], 0, 'μή + aorist subjunctive, second person: a prohibition. The angels’ word in Matthew and Luke.', 'μὴ φοβηθῆτε'),
        choice('ἐὰν ὁμολογῶμεν τὰς ἁμαρτίας ἡμῶν (1 John 1:9) means…', ['if we confess our sins', 'when we confessed our sins', 'let us confess our sins'], 0, 'ἐάν + subjunctive: “if we confess our sins”.', 'ἐὰν ὁμολογῶμεν τὰς ἁμαρτίας ἡμῶν'),
        choice('οὐ μὴ εἰσέλθητε εἰς τὴν βασιλείαν τῶν οὐρανῶν means…', ['you will never enter the kingdom of heaven', 'do not enter the kingdom', 'you may not enter'], 0, 'οὐ μή + aorist subjunctive: emphatic denial, “you will certainly not enter”.', 'οὐ μὴ εἰσέλθητε εἰς τὴν βασιλείαν τῶν οὐρανῶν'),
        match('Match each clause to its use.', [
          ['ἵνα πιστεύσητε', 'purpose'],
          ['ἐὰν πιστεύσητε', 'condition'],
          ['πιστεύσωμεν', 'let us'],
          ['μὴ ἀπιστήσητε', 'prohibition'],
        ]),
        translate('ταῦτα γράφω ὑμῖν ἵνα μὴ ἁμάρτητε.', ['I write these things to you so that you may not sin.', 'I am writing these things to you so that you will not sin.', 'I write these things to you so that you do not sin.', 'I am writing these things to you so that you may not sin.']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'gamma-4-3',
        title: 'Reading: “so that your joy may be complete”',
        summary: 'John 15:7–11: if you remain, ask; so that you bear fruit; so that my joy may be in you.',
        minutes: 12,
        objectives: ['Read John 15:7–11', 'Identify every subjunctive and why', 'Connect it with John 15:1–5'],
      },
      [
        word('ῥῆμα, -ατος, τό', 'word, saying; thing', 'ῥῆμα', ['rhetoric']),
        word('καρπός, -οῦ, ὁ', 'fruit', 'καρπός'),
        word('καθώς', 'just as', 'καθώς'),
        word('ἐμός, -ή, -όν', 'my, mine', 'ἐμός'),
      ],
      () => [
        teach('Before you read', [
          'You read John 15:1–5 in Alpha. Now the speech goes on, and almost every verse turns on a subjunctive: ἐὰν μείνητε, “if you remain”; ἵνα… φέρητε, “that you bear”; ἵνα… ᾖ… πληρωθῇ, “that… may be… may be fulfilled”.',
          'ὃ ἐὰν θέλητε is “whatever you want”: ἐάν after a relative makes it general, like English “-ever”. αἰτήσασθε is an aorist middle imperative, “ask!”: the next unit.',
        ]),
        textRead('gnt-jn-15-1-11', '7', '11', 'John 15:7–11', {
          intro: 'Read aloud, then reveal each verse.',
        }),
        choice('ἐὰν μείνητε ἐν ἐμοί. What is μείνητε?', ['aorist subjunctive in a condition', 'aorist indicative', 'future'], 0, 'ἐάν + aorist subjunctive of μένω (aorist stem μειν-): “if you remain in me”.', 'ἐὰν μείνητε ἐν ἐμοί'),
        choice('ἵνα καρπὸν πολὺν φέρητε. What does ἵνα + φέρητε express?', ['what glorifies the Father: that you bear much fruit', 'a condition', 'a command'], 0, 'Here ἵνα explains ἐν τούτῳ, “in this”: “my Father is glorified in this, that you bear much fruit”.', 'ἐν τούτῳ ἐδοξάσθη ὁ πατήρ μου ἵνα καρπὸν πολὺν φέρητε'),
        choice('ἐὰν τὰς ἐντολάς μου τηρήσητε, μενεῖτε ἐν τῇ ἀγάπῃ μου. What tense is μενεῖτε?', ['future: “you will remain”', 'present', 'subjunctive'], 0, 'μενεῖτε has the liquid future’s circumflex: “if you keep my commandments, you will remain in my love”.', 'ἐὰν τὰς ἐντολάς μου τηρήσητε, μενεῖτε ἐν τῇ ἀγάπῃ μου'),
        translate('ταῦτα λελάληκα ὑμῖν ἵνα ἡ χαρὰ ἡ ἐμὴ ἐν ὑμῖν ᾖ.', ['I have spoken these things to you so that my joy may be in you.', 'I have told you these things so that my joy may be in you.', 'I have said these things to you so that my joy may be in you.']),
        buildGreek('Build the Greek.', 'if you keep my commandments', ['ἐὰν', 'τὰς', 'ἐντολάς', 'μου', 'τηρήσητε'], ['τηρεῖτε', 'ἐντολή']),
      ],
    ),
  ],
};
