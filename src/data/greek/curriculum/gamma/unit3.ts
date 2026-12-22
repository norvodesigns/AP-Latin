import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, typed, match, table, vex, textRead, buildGreek, translate } from '../helpers.ts';

/** Gamma, Unit 3: the infinitive. */
export const unit: CurriculumUnit = {
  id: 'gamma-3',
  n: 3,
  title: 'The infinitive: to loose',
  blurb: 'λύειν, λῦσαι, λυθῆναι, εἶναι: the infinitive after “can”, “want” and “must”, with the article, and with a subject of its own. The unit ends with the hymn of Philippians 2.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'gamma-3-1',
        title: 'To loose, to have loosed',
        summary: 'The forms of the infinitive, and verbs that take one.',
        minutes: 10,
        objectives: ['Recognise present, aorist and perfect infinitives', 'Use the infinitive with δύναμαι, θέλω, δεῖ, μέλλω', 'Know εἶναι'],
      },
      [
        word('θέλω', 'I want, wish, will', 'θέλω'),
        word('δεῖ', 'it is necessary, one must (+ acc. and inf.)', 'δεῖ'),
        word('μέλλω', 'I am about to (+ inf.)', 'μέλλω'),
        word('ἄρχομαι', 'I begin (+ inf.)', 'ἄρχω'),
      ],
      () => [
        teach('The forms', [
          'The infinitive has no person, but it has tense and voice. Like the participle, its tense is about aspect, not time: the present infinitive is ongoing (λύειν, “to be loosing”), the aorist simple (λῦσαι, “to loose”).',
        ], {
          table: table(['Active', 'Middle', 'Passive'], [
            ['Present', 'λύειν', 'λύεσθαι', 'λύεσθαι'],
            ['1st aorist', 'λῦσαι', 'λύσασθαι', 'λυθῆναι'],
            ['2nd aorist', 'λαβεῖν', 'γενέσθαι', 'γραφῆναι'],
            ['Perfect', 'λελυκέναι', 'λελύσθαι', 'λελύσθαι'],
          ], 'The infinitive'),
          tip: 'εἶναι, “to be”. Contract verbs: ἀγαπᾶν, ποιεῖν, πληροῦν. Second aorists end in -εῖν: ἐλθεῖν, εἰπεῖν, ἰδεῖν.',
        }),
        teach('Verbs that take an infinitive', [
          'As in English: δύναμαι ποιεῖν, “I can do”; θέλω ἐλθεῖν, “I want to come”; μέλλει ἀποθνῄσκειν, “he is about to die”; ἤρξατο διδάσκειν, “he began to teach”.',
          'δεῖ, “it is necessary”, takes an accusative and an infinitive: δεῖ τὸν υἱὸν τοῦ ἀνθρώπου πολλὰ παθεῖν, “the Son of Man must suffer many things” (Mark 8:31).',
        ], {
          examples: [vex('Jn 3:7', undefined, 'δεῖ ὑμᾶς γεννηθῆναι ἄνωθεν: “you must be born again (from above)”, with an aorist passive infinitive.')],
        }),
        choice('What is λαλεῖν?', ['present infinitive, “to speak”', 'present indicative, “he speaks”', 'participle'], 0, 'λαλε + ειν contracted: λαλεῖν, “to speak”.', 'λαλεῖν'),
        choice('ἤρξατο διδάσκειν (Mark 4:1) means…', ['he began to teach', 'he was teaching', 'he wanted to teach'], 0, 'ἤρξατο, aorist of ἄρχομαι, “began”, with the infinitive διδάσκειν.', 'ἤρξατο διδάσκειν'),
        choice('Which is an aorist passive infinitive?', ['σωθῆναι', 'σώζειν', 'σῶσαι'], 0, '*-θῆναι*: σωθῆναι, “to be saved”. σῴζειν is present active, σῶσαι aorist active.'),
        typed('Type “to be”.', ['εἶναι', 'ειναι'], 'εἶναι, the infinitive of εἰμί.', undefined, 'Five letters.'),
        match('Match each infinitive to its meaning.', [
          ['ἐλθεῖν', 'to come'],
          ['ἰδεῖν', 'to see'],
          ['ἀγαπᾶν', 'to love'],
          ['γενέσθαι', 'to become'],
        ]),
        buildGreek('Build the Greek.', 'We want to see Jesus. (John 12:21)', ['θέλομεν', 'τὸν', 'Ἰησοῦν', 'ἰδεῖν'], ['ὁρᾶν', 'Ἰησοῦς'], { anyOrder: true, explain: 'θέλομεν τὸν Ἰησοῦν ἰδεῖν, John 12:21: the Greeks’ request to Philip.' }),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'gamma-3-2',
        title: 'The infinitive with the article, and with a subject',
        summary: 'ἐν τῷ σπείρειν, “while he sowed”; μετὰ τὸ ἐγερθῆναι, “after he was raised”.',
        minutes: 11,
        objectives: ['Translate articular infinitives with prepositions', 'Read an accusative as the subject of an infinitive', 'Recognise εἰς τό and διὰ τό'],
      },
      [
        word('πρό', 'before (+ gen.)', 'πρό', ['prologue']),
        word('ὥστε', 'so that (+ inf.: result)', 'ὥστε'),
        word('πρίν', 'before (+ inf.)', 'πρίν'),
      ],
      () => [
        teach('The infinitive as a noun', [
          'With the neuter article, an infinitive is a noun, “the loosing”, and can follow a preposition. These turn into English clauses:',
          'An infinitive’s subject, when it has one, goes in the **accusative**: μετὰ τὸ παραδοθῆναι τὸν Ἰωάννην, “after John was handed over” (Mark 1:14).',
        ], {
          table: table(['Meaning'], [
            ['ἐν τῷ + inf.', 'while, as'],
            ['μετὰ τό + inf.', 'after'],
            ['πρὸ τοῦ + inf.', 'before'],
            ['διὰ τό + inf.', 'because'],
            ['εἰς τό + inf.', 'in order to'],
          ], 'Prepositions with the infinitive'),
        }),
        choice('ἐν τῷ σπείρειν (Mark 4:4) means…', ['as he sowed', 'in the seed', 'after sowing'], 0, 'ἐν τῷ + present infinitive: “while sowing, as he was sowing”.', 'ἐν τῷ σπείρειν'),
        choice('μετὰ τὸ παραδοθῆναι τὸν Ἰωάννην means…', ['after John was handed over', 'John, after being handed over', 'before John was handed over'], 0, 'μετὰ τό + infinitive, “after”; τὸν Ἰωάννην, accusative, is the infinitive’s subject.', 'μετὰ τὸ παραδοθῆναι τὸν Ἰωάννην'),
        choice('διὰ τὸ μὴ ἔχειν ῥίζαν (Mark 4:6) means…', ['because it had no root', 'through having roots', 'in order not to have a root'], 0, 'διὰ τό + infinitive gives the cause: “because it had no root”. μή negates infinitives.', 'διὰ τὸ μὴ ἔχειν ῥίζαν'),
        choice('ὥστε αὐτὸν εἰς πλοῖον ἐμβάντα καθῆσθαι (Mark 4:1). What does ὥστε + infinitive express?', ['the result: so that he got into a boat and sat', 'the purpose', 'a condition'], 0, 'ὥστε with the infinitive gives the result: the crowd was so large that he got into a boat.', 'ὥστε αὐτὸν εἰς πλοῖον ἐμβάντα καθῆσθαι'),
        typed('Type the article that goes with an infinitive after ἐν (“ἐν ___ λέγειν”).', ['τῷ', 'τω'], 'ἐν takes the dative: ἐν τῷ λέγειν, “while saying”.', undefined, 'Neuter dative singular.'),
        match('Match each phrase to its meaning.', [
          ['ἐν τῷ λέγειν αὐτόν', 'while he was speaking'],
          ['μετὰ τὸ ἐλθεῖν', 'after coming'],
          ['πρὸ τοῦ ἐλθεῖν', 'before coming'],
          ['εἰς τὸ πιστεῦσαι', 'in order to believe'],
        ]),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'gamma-3-3',
        title: 'Reading: “he emptied himself”',
        summary: 'Philippians 2:5–8, the hymn to Christ, with an articular infinitive at its centre.',
        minutes: 12,
        objectives: ['Read Philippians 2:5–8', 'Translate τὸ εἶναι ἴσα θεῷ', 'Follow participles in a hymn'],
      },
      [
        word('μορφή, -ῆς, ἡ', 'form, outward shape', 'μορφή', ['morphology']),
        word('ἑαυτοῦ, -ῆς, -οῦ', 'himself, herself, itself (reflexive)', 'ἑαυτοῦ'),
        word('θάνατος, -ου, ὁ', 'death', 'θάνατος', ['euthanasia']),
        word('σταυρός, -οῦ, ὁ', 'cross', 'σταυρός'),
      ],
      () => [
        teach('Before you read', [
          'Paul quotes, or writes, a hymn about Christ. Its first half tells how he came down: though he was in the form of God (ὑπάρχων, “being”), he did not consider **τὸ εἶναι ἴσα θεῷ**, “the being equal with God”, something to grasp, but emptied himself, taking (λαβών) the form of a slave, becoming (γενόμενος) obedient to death.',
          'ἑαυτόν is reflexive: “himself”, the object of his own action.',
        ]),
        textRead('gnt-php-2-5-11', '5', '8', 'Philippians 2:5–8', {
          intro: 'Read aloud, then reveal each verse. ἁρπαγμός is “something to be grasped”.',
        }),
        choice('οὐχ ἁρπαγμὸν ἡγήσατο τὸ εἶναι ἴσα θεῷ. What is τὸ εἶναι ἴσα θεῷ?', ['an articular infinitive, “being equal with God”', 'a participle', 'a genitive absolute'], 0, 'τό + εἶναι: the infinitive as a noun, the object of ἡγήσατο, “he considered”.', 'οὐχ ἁρπαγμὸν ἡγήσατο τὸ εἶναι ἴσα θεῷ'),
        choice('ἀλλὰ ἑαυτὸν ἐκένωσεν μορφὴν δούλου λαβών. What does λαβών add?', ['how he emptied himself: by taking the form of a slave', 'what he took afterward', 'who emptied him'], 0, 'λαβών, aorist participle of λαμβάνω: “having taken”, here explaining the emptying.', 'ἀλλὰ ἑαυτὸν ἐκένωσεν μορφὴν δούλου λαβών'),
        choice('μέχρι θανάτου, θανάτου δὲ σταυροῦ. What does the repetition stress?', ['death, and the worst death: on a cross', 'two different deaths', 'that he did not die'], 0, '“to the point of death, and death on a cross”: δέ adds the shocking detail.', 'μέχρι θανάτου, θανάτου δὲ σταυροῦ'),
        translate('ἐταπείνωσεν ἑαυτὸν γενόμενος ὑπήκοος μέχρι θανάτου.', ['He humbled himself, becoming obedient to the point of death.', 'He humbled himself by becoming obedient to death.', 'He humbled himself and became obedient to death.', 'He humbled himself, becoming obedient unto death.']),
        buildGreek('Build the Greek.', 'he emptied himself', ['ἑαυτὸν', 'ἐκένωσεν'], ['αὐτόν', 'κενόω']),
      ],
    ),
  ],
};
