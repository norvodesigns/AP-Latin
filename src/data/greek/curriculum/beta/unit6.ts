import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, typed, match, table, ex, vex, textRead, buildGreek, buildEnglish, translate } from '../helpers.ts';

/** Beta, Unit 6: the aorist passive and the perfect. */
export const unit: CurriculumUnit = {
  id: 'beta-6',
  n: 6,
  title: 'The aorist passive and the perfect',
  blurb: 'He was raised; it is written: the last two pieces of the verb system’s indicative. The unit ends with the oldest summary of the Christian faith, in 1 Corinthians 15.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'beta-6-1',
        title: 'He was raised: the aorist passive',
        summary: 'ἐλύθην, ἐλύθη: θη marks the passive. Also the future passive, λυθήσομαι.',
        minutes: 11,
        objectives: ['Conjugate the aorist passive', 'Recognise -θη- and second aorist passives in -η-', 'Read the future passive'],
      },
      [
        word('γεννάω', 'I beget, give birth to; (passive) I am born', 'γεννάω', ['genealogy']),
        word('φοβέομαι', 'I fear, am afraid (passive in form)', 'φοβέομαι', ['phobia']),
        word('ἀποκαλύπτω', 'I reveal', 'ἀποκαλύπτω', ['apocalypse']),
        word('φανερόω', 'I make known, reveal', 'φανερόω'),
      ],
      () => [
        teach('θη means passive', [
          'The aorist passive has its own sign: *-θη-* after the stem, then short active endings. ἐλύθην, “I was loosed”. The augment is there, because it is past.',
          'The stem changes before θ as you would expect: σῴζω → ἐσώθην; βαπτίζω → ἐβαπτίσθην; ἐγείρω → ἠγέρθην; contract verbs lengthen: ἐγεννήθην, ἐφανερώθην.',
        ], {
          table: table(['Singular', 'Plural'], [
            ['1st', 'ἐ|λύ|θην, I was loosed', 'ἐ|λύ|θημεν'],
            ['2nd', 'ἐ|λύ|θης', 'ἐ|λύ|θητε'],
            ['3rd', 'ἐ|λύ|θη', 'ἐ|λύ|θησαν'],
          ], 'Aorist passive indicative'),
        }),
        teach('Passives without θ, and the future passive', [
          'Some verbs have a **second aorist passive**, with η but no θ: γράφω → ἐγράφη, “it was written”; ἀποστέλλω → ἀπεστάλη, “he was sent”; φαίνω → ἐφάνη, “he appeared”.',
          'The **future passive** adds σ and middle endings to the same stem: λυθήσομαι, “I will be loosed”; σωθήσεται, “he will be saved”. You met κληθήσονται in the Beatitudes.',
          'A few common verbs use passive forms with an active meaning: ἐφοβήθησαν, “they were afraid”; ἀπεκρίθη, “he answered”; ἠγέρθη, “he rose” (or “was raised”).',
        ], {
          examples: [vex('Mt 28:6', undefined, 'ἠγέρθη: “he has risen”, “he was raised”.'), ex('ἀπεκρίθη Ἰησοῦς', 'Jesus answered (John’s usual phrase)')],
        }),
        choice('What does ἐβαπτίσθη mean?', ['he was baptized', 'he baptized', 'he will be baptized'], 0, 'Augment + βαπτισ- + *-θη*: aorist passive, “he was baptized” (Mark 1:9).', 'ἐβαπτίσθη'),
        choice('What does σωθήσεται mean?', ['he will be saved', 'he was saved', 'he saves'], 0, '*-θησ-* + middle ending: future passive, “he will be saved”.', 'σωθήσεται'),
        choice('ἐφανερώθη ἡ ἀγάπη τοῦ θεοῦ (1 John 4:9) means…', ['the love of God was revealed', 'the love of God revealed', 'the love of God will be revealed'], 0, 'ἐφανερώθη: aorist passive of φανερόω (ο lengthened to ω).', 'ἐφανερώθη ἡ ἀγάπη τοῦ θεοῦ'),
        typed('Type “they were afraid” (ἐφοβ-…).', ['ἐφοβήθησαν', 'εφοβηθησαν'], 'ἐφοβήθησαν, aorist passive of φοβέομαι, with an active meaning.', undefined, 'Ends -θησαν.'),
        match('Match each passive to its meaning.', [
          ['ἐγεννήθη', 'he was born'],
          ['ἐγράφη', 'it was written'],
          ['ἀπεστάλη', 'he was sent'],
          ['ἠγέρθη', 'he was raised'],
        ]),
        buildEnglish('Translate into English.', 'ὁ κόσμος σωθήσεται δι’ αὐτοῦ.', ['The', 'world', 'will', 'be', 'saved', 'through', 'him'], ['was', 'saves', 'his']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'beta-6-2',
        title: 'It is written: the perfect',
        summary: 'λέλυκα, γέγραπται, οἶδα: a finished act whose result still stands.',
        minutes: 12,
        objectives: ['Recognise reduplication', 'Conjugate the perfect active and middle/passive', 'Translate γέγραπται, πεπίστευκα, οἶδα'],
      },
      [
        word('οἶδα', 'I know (perfect with present meaning)', 'οἶδα'),
        word('τελέω', 'I finish, complete', 'τελέω'),
        word('γραφή, -ῆς, ἡ', 'writing; Scripture', 'γραφή'),
      ],
      () => [
        teach('A done deal', [
          'The **perfect** is for an action completed in the past whose result is still there. γέγραπται, “it has been written (and stands written)”, is how the New Testament quotes Scripture: “it is written”. τετέλεσται, “it is finished”, are Jesus’ last words in John.',
          'Its sign is **reduplication**: the first consonant of the stem is doubled with ε (λύω → λέλυκα; γράφω → γέγραφα). Verbs beginning with a vowel lengthen it instead (ἐγείρω → ἐγήγερκα is irregular; ἀγαπάω → ἠγάπηκα). The active adds κα; the middle/passive adds its endings straight to the stem.',
        ], {
          table: table(['Active', 'Middle/passive'], [
            ['1st sg.', 'λέ|λυ|κα', 'λέ|λυ|μαι'],
            ['2nd sg.', 'λέ|λυ|κας', 'λέ|λυ|σαι'],
            ['3rd sg.', 'λέ|λυ|κε(ν)', 'λέ|λυ|ται'],
            ['1st pl.', 'λε|λύ|καμεν', 'λε|λύ|μεθα'],
            ['2nd pl.', 'λε|λύ|κατε', 'λέ|λυ|σθε'],
            ['3rd pl.', 'λε|λύ|κασι(ν)', 'λέ|λυ|νται'],
          ], 'Perfect indicative'),
        }),
        teach('Perfects to know', [
          'Some perfects drop the κ (second perfects): γέγονα, “I have become”, from γίνομαι. And one perfect is used as a present: οἶδα, “I know”: οἶδα, οἶδας, οἶδε(ν), οἴδαμεν, οἴδατε, οἴδασι(ν). Its past is ᾔδειν, “I knew”.',
        ], {
          examples: [ex('γέγραπται', 'it is written'), ex('πεπίστευκα', 'I have believed (and believe)'), ex('τετέλεσται', 'it is finished (John 19:30)'), ex('οἴδαμεν', 'we know')],
        }),
        choice('What does γέγραπται mean?', ['it is written', 'he wrote', 'it will be written'], 0, 'Reduplication γε-, stem γραφ- (φ + τ → πτ), ending *-ται*: perfect passive, “it has been written, it is written”.', 'γέγραπται'),
        choice('What does οἴδαμεν mean?', ['we know', 'we saw', 'we have seen'], 0, 'οἶδα is perfect in form but present in meaning: οἴδαμεν, “we know”.', 'οἴδαμεν'),
        choice('Which form is perfect?', ['πεπίστευκεν', 'ἐπίστευσεν', 'πιστεύσει'], 0, 'πεπίστευκεν: reduplication πε- and κ. “He has believed”. ἐπίστευσεν is aorist, πιστεύσει future.'),
        choice('τετέλεσται. Why is the perfect right for Jesus’ last word?', ['The work is completed and its result stands', 'It is going on now', 'It will happen'], 0, 'The perfect states a finished act with a lasting result: “it has been accomplished”.', 'τετέλεσται'),
        typed('Type “I know”.', ['οἶδα', 'οιδα'], 'οἶδα, a perfect with present meaning.', undefined, 'Two syllables.'),
        match('Match each perfect to its meaning.', [
          ['γέγονεν', 'it has happened'],
          ['πεπλήρωται', 'it has been fulfilled'],
          ['ἐγήγερται', 'he has been raised'],
          ['ἠγάπηκα', 'I have loved'],
        ]),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'beta-6-3',
        title: 'Reading: “Christ died for our sins”',
        summary: '1 Corinthians 15:3–8: aorists, an aorist passive, and one perfect.',
        minutes: 12,
        objectives: ['Read 1 Corinthians 15:3–8', 'Explain why Paul switches to the perfect', 'Review the whole verb system'],
      },
      [
        word('ὑπέρ', 'for, on behalf of (+ gen.); above (+ acc.)', 'ὑπέρ', ['hyper-']),
        word('τρίτος, -η, -ον', 'third', 'τρίτος'),
        word('ἀπόστολος, -ου, ὁ', 'apostle, messenger', 'ἀπόστολος'),
      ],
      () => [
        teach('Before you read', [
          'Paul reminds the Corinthians of the gospel he received and handed on. It is a list of four facts, each introduced by ὅτι, “that”: Christ **died** (ἀπέθανεν, aorist); he **was buried** (ἐτάφη, aorist passive); he **has been raised** (ἐγήγερται, perfect); he **appeared** (ὤφθη, aorist passive of ὁράω, “was seen”).',
          'Why one perfect among aorists? He died and was buried once; but he has been raised, and is still risen. The tense makes the point.',
        ]),
        textRead('gnt-1co-15-1-11', '3', '8', '1 Corinthians 15:3–8', {
          intro: 'Read aloud, then reveal each verse.',
        }),
        choice('ὅτι Χριστὸς ἀπέθανεν ὑπὲρ τῶν ἁμαρτιῶν ἡμῶν. What tense is ἀπέθανεν?', ['second aorist', 'perfect', 'imperfect'], 0, 'ἀπέθανον is the second aorist of ἀποθνῄσκω: “Christ died for our sins”.', 'ὅτι Χριστὸς ἀπέθανεν ὑπὲρ τῶν ἁμαρτιῶν ἡμῶν'),
        choice('καὶ ὅτι ἐγήγερται τῇ ἡμέρᾳ τῇ τρίτῃ. What tense is ἐγήγερται, and why?', ['perfect: he was raised and remains risen', 'aorist: a single past event', 'present: he is rising now'], 0, 'ἐγήγερται is the perfect passive of ἐγείρω: the resurrection is past, but its result stands.', 'καὶ ὅτι ἐγήγερται τῇ ἡμέρᾳ τῇ τρίτῃ'),
        choice('ὤφθη Κηφᾷ. What does ὤφθη mean?', ['he appeared (was seen)', 'he saw', 'he will appear'], 0, 'ὤφθη is the aorist passive of ὁράω: “he was seen by Cephas, he appeared to Cephas”.', 'ὤφθη Κηφᾷ'),
        translate('Χριστὸς ἀπέθανεν ὑπὲρ τῶν ἁμαρτιῶν ἡμῶν.', ['Christ died for our sins.', 'Christ died on behalf of our sins.']),
        buildGreek('Build the Greek.', 'He was raised on the third day.', ['ἐγήγερται', 'τῇ', 'ἡμέρᾳ', 'τῇ', 'τρίτῃ'], ['ἐγείρει', 'ἡμέρας']),
      ],
    ),
  ],
};
