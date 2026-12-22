import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, match, textRead, buildGreek, translate } from '../helpers.ts';

/** Delta, Unit 3: John. */
export const unit: CurriculumUnit = {
  id: 'delta-3',
  n: 3,
  title: 'The Gospel of John',
  blurb: 'The whole Prologue, the raising of Lazarus, and Mary Magdalene at the tomb.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'delta-3-1',
        title: 'John 1:1–18: the whole Prologue',
        summary: 'You have read it in pieces. Now read it from end to end.',
        minutes: 18,
        objectives: ['Read John 1:1–18 straight through', 'Find the subject when two nominatives meet', 'Tell neuter from masculine ἴδιος'],
      },
      [
        word('σκοτία, -ας, ἡ', 'darkness', 'σκοτία'),
        word('μαρτυρία, -ας, ἡ', 'testimony, witness', 'μαρτυρία', ['martyr']),
        word('ἴδιος, -α, -ον', 'one’s own', 'ἴδιος', ['idiom']),
        word('ἐξουσία, -ας, ἡ', 'authority, right, power', 'ἐξουσία'),
      ],
      () => [
        teach('Before you read', [
          'In Alpha you read verses 3–5, and in Beta verses 10–14. Most of the rest you can now read with no help.',
          '**καὶ θεὸς ἦν ὁ λόγος**: when two nominatives meet around εἰμί, the one with the article is the subject. θεός comes first for emphasis: “and the Word was God”.',
          '**εἰς τὰ ἴδια ἦλθεν, καὶ οἱ ἴδιοι αὐτὸν οὐ παρέλαβον**: first neuter, “his own things, his own home”, then masculine, “his own people”.',
        ]),
        textRead('gnt-jn-1-1-18', '1', '18', 'John 1:1–18', { intro: 'Read it all aloud. It takes about three minutes.' }),
        choice('καὶ θεὸς ἦν ὁ λόγος. Which word is the subject?', ['ὁ λόγος, because it has the article', 'θεός, because it comes first', 'There is no subject'], 0, 'With εἰμί, the articular noun is the subject and the other is the predicate: “the Word was God”.', 'καὶ θεὸς ἦν ὁ λόγος'),
        choice('καὶ ἡ σκοτία αὐτὸ οὐ κατέλαβεν. What does αὐτό refer to?', ['τὸ φῶς, the light (neuter)', 'ὁ λόγος, the Word', 'ἡ ζωή, the life'], 0, 'αὐτό is neuter, so it picks up τὸ φῶς: “the darkness did not overcome it”.', 'καὶ ἡ σκοτία αὐτὸ οὐ κατέλαβεν'),
        choice('οὗτος ἦλθεν εἰς μαρτυρίαν, ἵνα μαρτυρήσῃ περὶ τοῦ φωτός. What does ἵνα introduce?', ['purpose: “so that he might testify about the light”', 'a condition', 'a command'], 0, 'ἵνα + aorist subjunctive: purpose.', 'οὗτος ἦλθεν εἰς μαρτυρίαν, ἵνα μαρτυρήσῃ περὶ τοῦ φωτός'),
        choice('εἰς τὰ ἴδια ἦλθεν, καὶ οἱ ἴδιοι αὐτὸν οὐ παρέλαβον. What are τὰ ἴδια and οἱ ἴδιοι?', ['his own home, then his own people', 'his own people, then his own things', 'both mean “the Jews”'], 0, 'Neuter plural, then masculine plural: “he came to his own, and his own people did not receive him”.', 'εἰς τὰ ἴδια ἦλθεν, καὶ οἱ ἴδιοι αὐτὸν οὐ παρέλαβον'),
        translate('ὁ νόμος διὰ Μωϋσέως ἐδόθη', ['The law was given through Moses', 'The law was given by Moses', 'The Law was given through Moses']),
        match('Match each word to its meaning.', [
          ['σκοτία', 'darkness'],
          ['μαρτυρία', 'testimony'],
          ['ἐξουσία', 'authority'],
          ['ἴδιος', 'one’s own'],
        ]),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'delta-3-2',
        title: 'John 11:32–44: Lazarus, come out',
        summary: 'Jesus weeps at the tomb, and calls the dead man out.',
        minutes: 15,
        objectives: ['Read John 11:32–44', 'Recognise perfect forms of τίθημι and θνῄσκω', 'Read commands in a narrative'],
      },
      [
        word('κλαίω', 'I weep', 'κλαίω'),
        word('λίθος, -ου, ὁ', 'stone', 'λίθος', ['monolith']),
        word('μνημεῖον, -ου, τό', 'tomb, monument', 'μνημεῖον'),
        word('αἴρω', 'I lift, take up, take away (aor. ἦρα)', 'αἴρω'),
      ],
      () => [
        teach('Before you read', [
          'Mary begins as Martha did, with a contrary-to-fact condition: **εἰ ἦς ὧδε οὐκ ἄν μου ἀπέθανεν ὁ ἀδελφός**.',
          'Look out for perfects. **Ποῦ τεθείκατε αὐτόν;** “Where have you laid him?” (τίθημι). **τοῦ τετελευτηκότος**, “of the one who had died”, and **ὁ τεθνηκώς**, “the dead man”: perfect participles used as nouns.',
          'The commands are short: **Ἄρατε τὸν λίθον**, “take away the stone”; **Λάζαρε, δεῦρο ἔξω**, “Lazarus, out here!”; **Λύσατε αὐτὸν καὶ ἄφετε αὐτὸν ὑπάγειν**.',
        ]),
        textRead('gnt-jn-11-32-44', '32', '44', 'John 11:32–44'),
        choice('καὶ εἶπεν· Ποῦ τεθείκατε αὐτόν; What is τεθείκατε?', ['perfect of τίθημι: “where have you laid him?”', 'aorist of τίκτω', 'imperfect of θέλω'], 0, 'Reduplication τε- on the stem θη/θε, perfect ending -κατε.', 'καὶ εἶπεν· Ποῦ τεθείκατε αὐτόν;'),
        choice('ἐδάκρυσεν ὁ Ἰησοῦς. What tense, and what sense?', ['aorist: “Jesus wept” (burst into tears)', 'imperfect: “Jesus kept weeping”', 'future: “Jesus will weep”'], 0, 'Augment and σα-stem: aorist, the simple event. The shortest verse in most English Bibles.', 'ἐδάκρυσεν ὁ Ἰησοῦς'),
        choice('λέγει ὁ Ἰησοῦς· Ἄρατε τὸν λίθον. What is Ἄρατε?', ['aorist imperative of αἴρω: “take away”', 'aorist indicative: “they took away”', 'third-person imperative: “let them take”'], 0, 'Second person plural, no augment: a command. Verse 41 has the indicative, ἦραν, “they took away”.', 'λέγει ὁ Ἰησοῦς· Ἄρατε τὸν λίθον'),
        choice('ἐξῆλθεν ὁ τεθνηκώς. Who came out?', ['the man who had died', 'the one who was dying', 'the one who will die'], 0, 'A perfect participle used as a noun: the one in the state of having died.', 'ἐξῆλθεν ὁ τεθνηκώς'),
        translate('Ἴδε πῶς ἐφίλει αὐτόν', ['See how he loved him', 'Look how he loved him', 'See how much he loved him', 'Look how much he loved him', 'See how he used to love him']),
        buildGreek('Build the Greek.', 'Lazarus, come out!', ['Λάζαρε', 'δεῦρο', 'ἔξω'], ['Λάζαρος', 'ἐξῆλθεν']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'delta-3-3',
        title: 'John 20:11–18: in the garden',
        summary: 'Mary Magdalene weeps at the empty tomb, and hears her name.',
        minutes: 14,
        objectives: ['Read John 20:11–18', 'Recognise the historic present', 'Read the pluperfect εἱστήκει and the perfect ἑώρακα'],
      },
      [
        word('θεωρέω', 'I see, look at, watch', 'θεωρέω', ['theory']),
        word('ὅπου', 'where', 'ὅπου'),
        word('οὔπω', 'not yet', 'οὔπω'),
        word('διδάσκαλος, -ου, ὁ', 'teacher', 'διδάσκαλος'),
      ],
      () => [
        teach('Before you read', [
          'John tells this story in the **historic present**: θεωρεῖ, λέγουσιν, λέγει. The events are past, but the present tense puts you in the garden. Translate with the past.',
          '**εἱστήκει** is the pluperfect of ἵστημι, “she was standing”. **Μή μου ἅπτου** is a present imperative with μή: “stop holding on to me”. Mary’s last word is a perfect, **Ἑώρακα τὸν κύριον**: “I have seen the Lord”, and it still holds.',
        ]),
        textRead('gnt-jn-20-11-18', '11', '18', 'John 20:11–18'),
        choice('καὶ θεωρεῖ δύο ἀγγέλους ἐν λευκοῖς. Why a present tense in a past story?', ['the historic present: vivid narration', 'it describes something still happening now', 'it is really a future'], 0, 'Greek story-tellers switch to the present at moments they want you to see. English uses the past: “she saw two angels in white”.', 'καὶ θεωρεῖ δύο ἀγγέλους ἐν λευκοῖς'),
        choice('Γύναι, τί κλαίεις; What is Γύναι?', ['the vocative of γυνή: “Woman”', 'a verb: “she weeps”', 'the genitive: “of a woman”'], 0, 'A respectful address in Greek, not a rude one: “Woman, why are you weeping?”', 'Γύναι, τί κλαίεις;'),
        choice('λέγει αὐτῇ Ἰησοῦς· Μή μου ἅπτου. What does Μή μου ἅπτου mean?', ['“Do not hold on to me”: μή with the present imperative', '“You did not touch me”', '“I will not touch you”'], 0, 'μή + present imperative often means stop an action already going on: “stop clinging to me”.', 'λέγει αὐτῇ Ἰησοῦς· Μή μου ἅπτου'),
        choice('ἀγγέλλουσα τοῖς μαθηταῖς ὅτι Ἑώρακα τὸν κύριον. What is Ἑώρακα?', ['perfect of ὁράω: “I have seen”', 'aorist of ὁράω: “I saw”', 'present: “I see”'], 0, 'The perfect of ὁράω is ἑώρακα: she has seen him, and that changes everything.', 'ἀγγέλλουσα τοῖς μαθηταῖς ὅτι Ἑώρακα τὸν κύριον'),
        translate('οὐκ οἶδα ποῦ ἔθηκαν αὐτόν', ['I do not know where they have laid him', 'I do not know where they have put him', 'I don’t know where they have put him', 'I don’t know where they have laid him', 'I do not know where they laid him', 'I don’t know where they laid him', 'I do not know where they put him', 'I don’t know where they put him', "I don't know where they have put him", "I don't know where they put him", "I don't know where they laid him", "I don't know where they have laid him"]),
      ],
    ),
  ],
};
