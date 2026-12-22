import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, typed, match, table, ex, vex, textRead, buildGreek, buildEnglish, translate } from '../helpers.ts';

/** Alpha, Unit 6: the middle and passive, and contract verbs. */
export const unit: CurriculumUnit = {
  id: 'alpha-6',
  n: 6,
  title: 'Middle, passive and contract verbs',
  blurb: 'The second set of present endings, the verbs that only use them, and the verbs whose vowels run together, like ἀγαπάω, “I love”. The unit and the level end with “God is love”: 1 John 4:7–11.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'alpha-6-1',
        title: 'I am loosed: the middle and passive',
        summary: 'λύομαι, λύῃ, λύεται: the endings for being acted on, and for acting on or for oneself.',
        minutes: 10,
        objectives: ['Conjugate the present middle/passive', 'Translate a passive with “by” (ὑπό)', 'Understand verbs that are only middle'],
      },
      [
        word('γίνομαι', 'I become, happen, come into being', 'γίνομαι', ['genesis']),
        word('πορεύομαι', 'I go, travel, proceed', 'πορεύομαι'),
        word('ἀποκρίνομαι', 'I answer (+ dative)', 'ἀποκρίνομαι'),
        word('δύναμαι', 'I am able, can (+ infinitive)', 'δύναμαι', ['dynamic', 'dynamite']),
      ],
      () => [
        teach('The second set of endings', [
          'Greek verbs have a second set of endings, the **middle/passive**. In the present the same forms do both jobs.',
          '**Passive**: the subject is acted on. λύεται, “he is (being) loosed”. The doer, if named, takes ὑπό with the genitive: ὑπὸ τοῦ θεοῦ, “by God”.',
          '**Middle**: the subject acts on or for itself, or is closely involved. Many middles are best translated as ordinary active verbs.',
        ], {
          table: table(['Singular', 'Plural'], [
            ['1st', 'λύ|ομαι', 'λυ|όμεθα'],
            ['2nd', 'λύ|ῃ', 'λύ|εσθε'],
            ['3rd', 'λύ|εται', 'λύ|ονται'],
          ], 'Present middle/passive indicative'),
          tip: 'Notice the -μαι, -ται, -νται: an *-αι* ending usually means middle or passive.',
        }),
        teach('Verbs that are only middle', [
          'Some verbs have no active forms at all. ἔρχομαι, “I come”; γίνομαι, “I become”; πορεύομαι, “I go”; ἀποκρίνομαι, “I answer”. Their dictionary form ends in *-ομαι*, and their meaning is active. Grammars call them **deponent** or **middle-only** verbs.',
          'δύναμαι, “I can”, has slightly different endings: δύναμαι, δύνασαι, δύναται, δυνάμεθα, δύνασθε, δύνανται. It takes an infinitive: οὐ δύναται ποιεῖν, “he cannot do”.',
        ], {
          examples: [vex('Jn 15:5', undefined, 'οὐ δύνασθε ποιεῖν οὐδέν, “you can do nothing”: δύνασθε is “you (all) can”.'), ex('ἀποκρίνεται αὐτῷ', 'he answers him')],
        }),
        choice('What does ἔρχονται mean?', ['they come', 'they are sent', 'we come'], 0, 'ἔρχομαι is middle-only, so ἔρχονται is just “they come”.', 'ἔρχονται'),
        choice('ὁ λόγος ἀκούεται ὑπὸ τῶν μαθητῶν. What does it mean?', ['The word hears the disciples.', 'The word is heard by the disciples.', 'The disciples hear the word themselves.'], 1, 'ἀκούεται is passive, “is heard”; ὑπό with the genitive gives the doer: “by the disciples”.', 'ὁ λόγος ἀκούεται ὑπὸ τῶν μαθητῶν.'),
        typed('Type the Greek for “we go” (πορεύομαι).', ['πορευόμεθα', 'πορευομεθα'], 'πορευ- + *-όμεθα*.', undefined, 'The “we” middle ending is -ομεθα.'),
        match('Match each form to its meaning.', [
          ['γίνεται', 'it happens'],
          ['ἀποκρίνῃ', 'you answer'],
          ['δυνάμεθα', 'we can'],
          ['πορεύονται', 'they go'],
        ]),
        choice('In οὐκ ἔρχεται εἰς τὸν κόσμον, why is there no ὑπό phrase or object?', ['ἔρχεται is middle-only with an active meaning: “he does not come into the world”', 'It is passive: “he is not come”', 'It is a mistake'], 0, 'ἔρχεται only looks passive. It means “comes”, and needs no doer.'),
        buildEnglish('Translate into English.', 'ὁ υἱὸς τοῦ ἀνθρώπου ἔρχεται.', ['The', 'Son', 'of', 'Man', 'is', 'coming'], ['comes', 'Sons', 'man’s']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'alpha-6-2',
        title: 'Contract verbs: ποιέω',
        summary: 'Verbs whose stem ends in ε, where the vowels run together: ποιῶ, ποιεῖς, ποιεῖ.',
        minutes: 10,
        objectives: ['Contract ε with the endings', 'Conjugate ποιέω and λαλέω', 'Recognise contracted forms in a text'],
      },
      [
        word('ποιέω', 'I do, make', 'ποιέω', ['poem', 'poet']),
        word('λαλέω', 'I speak, talk', 'λαλέω'),
        word('ζητέω', 'I seek, look for', 'ζητέω'),
        word('καλέω', 'I call, invite, name', 'καλέω'),
      ],
      () => [
        teach('When vowels meet', [
          'Many verbs have a stem ending in a vowel: ποιε-, ἀγαπα-, πληρο-. In the present, that vowel meets the vowel of the ending and they **contract** into one sound. The dictionary gives the uncontracted form, ποιέω; the text has ποιῶ.',
          'For *-εω* verbs, three rules do almost everything: ε + ο becomes ου; ε + ε becomes ει; ε disappears before a long vowel or diphthong (ω, ει, ου, η).',
        ], {
          table: table(['Active', 'Middle/passive'], [
            ['1st sg.', 'ποιῶ', 'ποιοῦμαι'],
            ['2nd sg.', 'ποιεῖς', 'ποιῇ'],
            ['3rd sg.', 'ποιεῖ', 'ποιεῖται'],
            ['1st pl.', 'ποιοῦμεν', 'ποιούμεθα'],
            ['2nd pl.', 'ποιεῖτε', 'ποιεῖσθε'],
            ['3rd pl.', 'ποιοῦσι(ν)', 'ποιοῦνται'],
          ], 'ποιέω, present'),
          tip: 'The circumflex accent (ῶ, εῖ, οῦ) on the ending is the giveaway: it usually marks a contraction.',
        }),
        choice('ποιε + ομεν becomes…', ['ποιοῦμεν', 'ποιεῖμεν', 'ποιῶμεν'], 0, 'ε + ο = ου: ποιοῦμεν, “we do”.'),
        choice('What does λαλεῖ mean?', ['he speaks', 'I speak', 'they speak'], 0, 'λαλε + ει = λαλεῖ, third person singular: “he speaks”.', 'λαλεῖ'),
        choice('What is the dictionary form of ζητοῦσιν?', ['ζητέω', 'ζητάω', 'ζητόω'], 0, 'ζητοῦσιν, “they seek”, is from ζητέω: ε + ου = ου.', 'ζητοῦσιν'),
        typed('Type “you (all) do” from ποιέω.', ['ποιεῖτε', 'ποιειτε'], 'ποιε + ετε → ποιεῖτε: ε + ε = ει.', undefined, 'ε + ε makes ει.'),
        match('Match each form to its meaning.', [
          ['ποιῶ', 'I do'],
          ['ποιεῖς', 'you do'],
          ['ποιοῦμεν', 'we do'],
          ['ποιοῦσιν', 'they do'],
        ]),
        teach('In the Gospels', [
          'Contract verbs are everywhere in the New Testament. Here is one from John, where the Jews ask Jesus what sign he will do.',
        ], {
          examples: [vex('Jn 6:30', undefined, 'ποιεῖς, “you do”, contracted from ποιε-εις.')],
        }),
        buildGreek('Build the Greek.', 'Whom do you seek? (John 18:4: “whom” is τίνα)', ['τίνα', 'ζητεῖτε'], ['ζητοῦμεν', 'τίς'], { explain: 'τίνα ζητεῖτε; John 18:4. ζητε + ετε = ζητεῖτε, “you (all) seek”.' }),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'alpha-6-3',
        title: 'Contract verbs: ἀγαπάω and πληρόω',
        summary: 'Stems in α and ο: ἀγαπῶ, ἀγαπᾷς; πληρῶ, πληροῖς.',
        minutes: 10,
        objectives: ['Conjugate ἀγαπάω and πληρόω', 'Recognise α- and ο-contractions', 'Read ἀγαπῶμεν and ἀγαπᾷ in context'],
      },
      [
        word('ἀγαπάω', 'I love', 'ἀγαπάω'),
        word('ζάω', 'I live', 'ζάω'),
        word('ὁράω', 'I see', 'ὁράω'),
        word('πληρόω', 'I fill, fulfil', 'πληρόω', ['plenary', 'plethora']),
      ],
      () => [
        teach('Stems in α', [
          'In *-αω* verbs, α + an *o*-sound (ο, ω, ου) becomes ω; α + an *e*-sound (ε, η) becomes α; and an iota stays as a subscript: α + ει = ᾳ.',
          'ζάω, “I live”, contracts to η instead of α: ζῇ, “he lives”.',
        ], {
          table: table(['ἀγαπάω', 'πληρόω'], [
            ['1st sg.', 'ἀγαπῶ', 'πληρῶ'],
            ['2nd sg.', 'ἀγαπᾷς', 'πληροῖς'],
            ['3rd sg.', 'ἀγαπᾷ', 'πληροῖ'],
            ['1st pl.', 'ἀγαπῶμεν', 'πληροῦμεν'],
            ['2nd pl.', 'ἀγαπᾶτε', 'πληροῦτε'],
            ['3rd pl.', 'ἀγαπῶσι(ν)', 'πληροῦσι(ν)'],
          ], 'Present active of α- and ο-contracts'),
          tip: 'For *-οω* verbs: ο + a long vowel = ω; ο + ε, ο or ου = ου; anything with ι = οι.',
        }),
        choice('What does ἀγαπᾷ mean?', ['he loves', 'I love', 'we love'], 0, 'ἀγαπα + ει = ἀγαπᾷ: third person singular.', 'ἀγαπᾷ'),
        choice('What does ἀγαπῶμεν mean?', ['we love', 'they love', 'you love'], 0, 'ἀγαπα + ομεν = ἀγαπῶμεν, “we love” (in 1 John 4:7 it means “let us love”, a form that happens to look the same).', 'ἀγαπῶμεν'),
        choice('ὁ πατὴρ ἀγαπᾷ τὸν υἱόν (John 3:35). Who loves whom?', ['The Father loves the Son.', 'The Son loves the Father.', 'The Father is loved by the Son.'], 0, 'ὁ πατήρ, nominative, is the subject; τὸν υἱόν, accusative, the object.', 'ὁ πατὴρ ἀγαπᾷ τὸν υἱόν'),
        typed('Type “you (all) love”.', ['ἀγαπᾶτε', 'αγαπατε'], 'ἀγαπα + ετε → ἀγαπᾶτε: α + ε = α.', undefined, 'α + ε stays α.'),
        match('Match each form to its dictionary verb.', [
          ['ζῇ', 'ζάω'],
          ['ὁρῶ', 'ὁράω'],
          ['πληροῦται', 'πληρόω'],
          ['λαλοῦσιν', 'λαλέω'],
        ]),
        teach('A verse', [
          'The famous verse of John 3 uses a contract verb in the aorist, which Beta teaches. For now, notice ἠγάπησεν, “he loved”, built on ἀγαπα-.',
        ], {
          examples: [vex('Jn 3:16')],
        }),
        translate('ὁ θεὸς ἀγαπᾷ τὸν κόσμον.', ['God loves the world.']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'alpha-6-4',
        title: 'Reading: “God is love”',
        summary: '1 John 4:7–11, the passage that gave the course its first exercise. Now you can read most of it.',
        minutes: 12,
        objectives: ['Read 1 John 4:7–11', 'Spot contract verbs and pronouns', 'Review the level'],
      },
      [
        word('ἀγαπητός, -ή, -όν', 'beloved, dear', 'ἀγαπητός'),
        word('ἀλλήλων', 'one another (gen.); ἀλλήλους, acc.', 'ἀλλήλων', ['parallel']),
        word('ἁμαρτία, -ας, ἡ', 'sin', 'ἁμαρτία'),
      ],
      () => [
        teach('Before you read', [
          'This is the heart of John’s first letter. You know ἀγάπη and ἀγαπάω, the pronouns, εἰμί and the cases. A few verbs are in tenses you haven’t learned yet; the margin glosses them, and the translation helps.',
          'ἀγαπητοί, “beloved”, is a vocative plural: John is addressing his readers. ἀλλήλους is “one another”.',
        ]),
        textRead('gnt-1jn-4-7-21', '7', '11', '1 John 4:7–11', {
          intro: 'Read each verse aloud before you reveal it. πᾶς ὁ ἀγαπῶν is “everyone who loves”.',
        }),
        choice('ἡ ἀγάπη ἐκ τοῦ θεοῦ ἐστιν. Where does love come from?', ['from God', 'to God', 'with God'], 0, 'ἐκ with the genitive, “out of, from”: love is from God.', 'ἡ ἀγάπη ἐκ τοῦ θεοῦ ἐστιν'),
        choice('ὁ θεὸς ἀγάπη ἐστίν. Why does ἀγάπη have no article?', ['It is the predicate: what God is', 'It is the object', 'It is genitive'], 0, 'The subject has the article (ὁ θεός); the predicate usually doesn’t. So it is “God is love”, not “love is God”.', 'ὁ θεὸς ἀγάπη ἐστίν'),
        choice('καὶ ἡμεῖς ὀφείλομεν ἀλλήλους ἀγαπᾶν. Who ought to love?', ['we', 'God', 'you'], 0, 'ἡμεῖς, “we”, emphatic, with ὀφείλομεν, “we ought”. ἀγαπᾶν is the infinitive, “to love”.', 'καὶ ἡμεῖς ὀφείλομεν ἀλλήλους ἀγαπᾶν'),
        choice('τὸν υἱὸν αὐτοῦ… ἀπέσταλκεν ὁ θεὸς εἰς τὸν κόσμον. What did God send?', ['his Son', 'the world', 'love'], 0, 'τὸν υἱὸν αὐτοῦ, “his Son”, accusative, is the object; ὁ θεός the subject; εἰς τὸν κόσμον, “into the world”.', 'τὸν υἱὸν αὐτοῦ τὸν μονογενῆ ἀπέσταλκεν ὁ θεὸς εἰς τὸν κόσμον'),
        buildGreek('Build the Greek.', 'Beloved, let us love one another.', ['ἀγαπητοί', 'ἀγαπῶμεν', 'ἀλλήλους'], ['ἀγαπᾷ', 'ἀλλήλων']),
        translate('ὁ θεὸς ἀγάπη ἐστίν.', ['God is love.']),
      ],
    ),
  ],
};
