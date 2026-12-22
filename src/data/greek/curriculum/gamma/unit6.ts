import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, typed, match, table, vex, textRead, buildGreek, translate } from '../helpers.ts';

/** Gamma, Unit 6: μι-verbs and conditions. */
export const unit: CurriculumUnit = {
  id: 'gamma-6',
  n: 6,
  title: 'Give, put, stand; if and if only',
  blurb: 'The four great μι-verbs, the kinds of “if”, and the optative’s last stand in μὴ γένοιτο. The unit ends with 1 Corinthians 13.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'gamma-6-1',
        title: 'δίδωμι, τίθημι, ἵστημι, ἀφίημι',
        summary: 'Reduplicated presents, endings in -μι, and κ-aorists: ἔδωκα, ἔθηκα, ἀφῆκα.',
        minutes: 12,
        objectives: ['Recognise the present of δίδωμι', 'Find the stem under the reduplication', 'Know ἔδωκα, ἔθηκα, ἔστην, ἀφῆκα'],
      },
      [
        word('δίδωμι', 'I give (aor. ἔδωκα)', 'δίδωμι'),
        word('τίθημι', 'I put, place, lay (aor. ἔθηκα)', 'τίθημι', ['thesis']),
        word('ἵστημι', 'I set up; (intrans.) I stand (aor. ἔστην)', 'ἵστημι', ['static']),
        word('παραδίδωμι', 'I hand over, betray; hand down', 'παραδίδωμι'),
      ],
      () => [
        teach('A second kind of verb', [
          'A few very common verbs add their endings straight to the stem, with no connecting vowel, and the first person ends in **-μι**. The present also doubles the first consonant with ι: δι-δω-μι (stem δω/δο), τι-θη-μι (θη/θε), ἵ-στη-μι (στη/στα).',
          'Peel off the reduplication and you find the stem; the stem is what you look up in your head.',
        ], {
          table: table(['δίδωμι', 'τίθημι'], [
            ['1st sg.', 'δίδωμι', 'τίθημι'],
            ['2nd sg.', 'δίδως', 'τίθης'],
            ['3rd sg.', 'δίδωσι(ν)', 'τίθησι(ν)'],
            ['1st pl.', 'δίδομεν', 'τίθεμεν'],
            ['2nd pl.', 'δίδοτε', 'τίθετε'],
            ['3rd pl.', 'διδόασι(ν)', 'τιθέασι(ν)'],
          ], 'Present active indicative'),
          tip: 'Their aorists use κ instead of σ: ἔδωκα, ἔθηκα, ἀφῆκα. ἵστημι has ἔστησα, “I set up”, and ἔστην, “I stood”.',
        }),
        teach('Seen in the text', [
          'These verbs are everywhere because giving, putting and standing are everywhere.',
        ], {
          examples: [vex('Jn 3:16', undefined, 'ἔδωκεν: the κ-aorist of δίδωμι, “he gave”.'), vex('Jn 10:11', undefined, 'τίθησιν: “lays down”, from τίθημι.')],
        }),
        choice('What is ἔδωκεν?', ['aorist of δίδωμι, “he gave”', 'perfect of δέω', 'imperfect of δοκέω'], 0, 'Augment ἐ-, stem δω, κ-aorist ending: “he gave”.', 'ἔδωκεν'),
        choice('ὁ ποιμὴν ὁ καλὸς τὴν ψυχὴν αὐτοῦ τίθησιν ὑπὲρ τῶν προβάτων. What is τίθησιν?', ['“lays down”, present of τίθημι', '“gave”, aorist of δίδωμι', '“stands”'], 0, 'τι- reduplication, stem θη, ending -σιν: “the good shepherd lays down his life for the sheep”.', 'ὁ ποιμὴν ὁ καλὸς τὴν ψυχὴν αὐτοῦ τίθησιν ὑπὲρ τῶν προβάτων'),
        choice('Find the stem of διδόασιν.', ['δο-', 'διδ-', 'δια-'], 0, 'Remove the reduplication δι- and the ending: δο-, the short stem of δίδωμι.', 'διδόασιν'),
        typed('Type the aorist “I gave”.', ['ἔδωκα', 'εδωκα'], 'ἔδωκα: augment, stem δω, κα.', undefined, 'κ, not σ.'),
        match('Match each form to its verb.', [
          ['ἔθηκεν', 'τίθημι'],
          ['ἔστη', 'ἵστημι'],
          ['ἀφίενται', 'ἀφίημι'],
          ['παρεδόθη', 'παραδίδωμι'],
        ]),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'gamma-6-2',
        title: 'Kinds of “if”',
        summary: 'εἰ + indicative, ἐάν + subjunctive, εἰ… ἄν for what did not happen, and μὴ γένοιτο.',
        minutes: 11,
        objectives: ['Tell the main kinds of condition apart', 'Translate contrary-to-fact conditions', 'Recognise the optative'],
      },
      [
        word('εἰ', 'if', 'εἰ'),
        word('γένοιτο', 'may it be (optative of γίνομαι); μὴ γένοιτο, by no means!', 'γίνομαι'),
      ],
      () => [
        teach('Four ifs', [
          'Greek marks how the speaker sees a condition. The particle and the mood together tell you.',
        ], {
          table: table(['Form', 'Sense'], [
            ['εἰ + indicative', 'εἰ υἱὸς εἶ τοῦ θεοῦ', 'if (as you say) you are the Son of God'],
            ['ἐάν + subjunctive', 'ἐὰν ὁμολογῶμεν', 'if (ever) we confess'],
            ['εἰ + past ind., ἄν', 'εἰ ἦς ὧδε… οὐκ ἂν ἀπέθανεν', 'if you had been here… he would not have died'],
            ['optative', 'μὴ γένοιτο', 'may it not be! by no means!'],
          ], 'Conditions'),
          tip: 'Contrary-to-fact conditions use a past tense of the indicative and put ἄν in the “then” clause: the past tense marks unreality.',
        }),
        teach('Martha and Paul', [
          'Martha’s greeting is the classic contrary-to-fact condition. Paul’s μὴ γένοιτο is the most famous optative in the New Testament: a wish, “may it never be”.',
        ], {
          examples: [vex('Jn 11:21', undefined, 'εἰ ἦς ὧδε… οὐκ ἂν ἀπέθανεν: past indicatives + ἄν, “if you had been here, my brother would not have died”.'), vex('Ro 6:2', undefined, 'μὴ γένοιτο: aorist optative of γίνομαι, a wish.')],
        }),
        choice('Κύριε, εἰ ἦς ὧδε οὐκ ἂν ἀπέθανεν ὁ ἀδελφός μου. What kind of condition?', ['contrary to fact: he was not there', 'future: if he comes', 'general: whenever'], 0, 'Past indicatives with ἄν: “if you had been here, my brother would not have died”. He wasn’t, and he did.', 'Κύριε, εἰ ἦς ὧδε οὐκ ἂν ἀπέθανεν ὁ ἀδελφός μου'),
        choice('Εἰ υἱὸς εἶ τοῦ θεοῦ (Matthew 4:3). The tempter’s “if”…', ['assumes it for the argument: “if you are”', 'denies it: “if you were”', 'is a wish'], 0, 'εἰ + present indicative: a simple condition, taken as true for the sake of argument.', 'Εἰ υἱὸς εἶ τοῦ θεοῦ'),
        choice('μὴ γένοιτο means…', ['by no means! may it never be!', 'it did not happen', 'do not become'], 0, 'γένοιτο is optative, the mood of wishes: “may it not happen”.', 'μὴ γένοιτο'),
        translate('εἰ ἦς ὧδε, οὐκ ἂν ἀπέθανεν ὁ ἀδελφός μου.', ['If you had been here, my brother would not have died.', 'If you had been here my brother would not have died.']),
        match('Match each “if” to its sense.', [
          ['εἰ + indicative', 'if, as is assumed'],
          ['ἐάν + subjunctive', 'if, perhaps'],
          ['εἰ… ἄν + past', 'if, but it is not so'],
        ]),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'gamma-6-3',
        title: 'Reading: “if I have not love”',
        summary: '1 Corinthians 13:1–7: a chain of ἐάν conditions, then what love does.',
        minutes: 14,
        objectives: ['Read 1 Corinthians 13:1–7', 'Follow a chain of ἐάν clauses', 'Recognise μι-verb forms in context'],
      },
      [
        word('ἀγάπη, -ης, ἡ', 'love', 'ἀγάπη'),
        word('γλῶσσα, -ης, ἡ', 'tongue, language', 'γλῶσσα', ['glossary']),
        word('οὐθέν / οὐδέν', 'nothing', 'οὐδείς'),
        word('ὠφελέω', 'I help, benefit', 'ὠφελέω'),
      ],
      () => [
        teach('Before you read', [
          'Paul builds three long conditions: ἐὰν… λαλῶ… ἀγάπην δὲ μὴ ἔχω, “if I speak… but have not love”. Each “then” clause is short and crushing: γέγονα χαλκὸς ἠχῶν, οὐθέν εἰμι, οὐδὲν ὠφελοῦμαι.',
          'Watch for ψωμίσω and παραδῶ: aorist subjunctives, the second from παραδίδωμι. Then from verse 4 love is the subject of fifteen verbs in a row.',
        ]),
        textRead('gnt-1co-13-1-13', '1', '7', '1 Corinthians 13:1–7', {
          intro: 'Read slowly. Pause at each ἐάν and find its main verb.',
        }),
        choice('ἐὰν… λαλῶ… ἀγάπην δὲ μὴ ἔχω. Why μή, not οὐ?', ['It is inside an ἐάν clause, with the subjunctive', 'ἔχω is a participle', 'It is a command'], 0, 'The subjunctive takes μή. ἔχω here is subjunctive (λαλῶ too, a contract verb).', 'ἀγάπην δὲ μὴ ἔχω'),
        choice('κἂν παραδῶ τὸ σῶμά μου. What is παραδῶ?', ['aorist subjunctive of παραδίδωμι', 'present indicative', 'future'], 0, 'κἄν = καὶ ἐάν, “and if”; παραδῶ, aorist subjunctive of παραδίδωμι, “I hand over”.', 'κἂν παραδῶ τὸ σῶμά μου'),
        choice('Ἡ ἀγάπη μακροθυμεῖ, χρηστεύεται ἡ ἀγάπη. What is the subject of these verbs?', ['ἡ ἀγάπη, love', 'I, Paul', 'you, the Corinthians'], 0, 'From verse 4 on, love is the subject of every verb: “love is patient, love is kind”.', 'Ἡ ἀγάπη μακροθυμεῖ, χρηστεύεται ἡ ἀγάπη'),
        translate('ἐὰν ἀγάπην μὴ ἔχω, οὐθέν εἰμι.', ['If I do not have love, I am nothing.', 'If I have not love, I am nothing.', 'If I have no love, I am nothing.']),
        buildGreek('Build the Greek.', 'love is patient', ['ἡ', 'ἀγάπη', 'μακροθυμεῖ'], ['ἀγάπην', 'ἔχω']),
      ],
    ),
  ],
};
