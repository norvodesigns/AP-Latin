import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, typed, match, table, ex, vex, textRead, buildGreek, buildEnglish, translate } from '../helpers.ts';

/** Beta, Unit 1: the imperfect. */
export const unit: CurriculumUnit = {
  id: 'beta-1',
  n: 1,
  title: 'The imperfect: was doing',
  blurb: 'The first past tense: the augment, and actions going on in the past. The unit ends with Jesus teaching by the sea in Mark 4.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'beta-1-1',
        title: 'The augment and the imperfect active',
        summary: 'ἔλυον, “I was loosing”: a past prefix and a new set of endings.',
        minutes: 10,
        objectives: ['Recognise the augment', 'Conjugate the imperfect active', 'Translate the imperfect as continuing or repeated action'],
      },
      [
        word('διδάσκω', 'I teach', 'διδάσκω', ['didactic']),
        word('βάλλω', 'I throw, put', 'βάλλω', ['ballistic']),
        word('ἐσθίω', 'I eat', 'ἐσθίω'),
        word('ὄχλος, -ου, ὁ', 'crowd', 'ὄχλος'),
      ],
      () => [
        teach('A tense for the past in progress', [
          'The **imperfect** describes an action going on, repeated or begun in the past: ἐδίδασκεν, “he was teaching”, “he used to teach”, “he began to teach”. Mark loves it: it puts the reader in the middle of the scene.',
          'Every past tense of the indicative has an **augment**, a past-time marker at the front. If the verb begins with a consonant, the augment is ἐ-: λύω, ἔλυον. Then come the stem and the past endings.',
        ], {
          table: table(['Singular', 'Plural'], [
            ['1st', 'ἔ|λυ|ον, I was loosing', 'ἐ|λύ|ομεν'],
            ['2nd', 'ἔ|λυ|ες', 'ἐ|λύ|ετε'],
            ['3rd', 'ἔ|λυ|ε(ν)', 'ἔ|λυ|ον'],
          ], 'Imperfect active indicative'),
          tip: 'ἔλυον is both “I was loosing” and “they were loosing”. The context, or a subject, tells you which.',
        }),
        teach('When the verb begins with a vowel', [
          'A verb that begins with a vowel lengthens it instead of adding ἐ-: α and ε become η, ο becomes ω, αι becomes ῃ. This is the **temporal augment**.',
          'A few verbs are irregular: ἔχω has εἶχον, “I had, was having”; ὁράω has ἑώρων.',
        ], {
          table: table(['Present', 'Imperfect'], [
            ['α → η', 'ἀκούω', 'ἤκουον'],
            ['ε → η', 'ἐγείρω', 'ἤγειρον'],
            ['ο → ω', 'ὁμολογέω', 'ὡμολόγουν'],
            ['αι → ῃ', 'αἰτέω', 'ᾔτουν'],
          ], 'The temporal augment'),
        }),
        choice('What does ἐδίδασκεν mean?', ['he teaches', 'he was teaching', 'he will teach'], 1, 'The augment ἐ- and the ending *-εν* make it imperfect, third person singular: “he was teaching”.', 'ἐδίδασκεν'),
        choice('What is the present of ἤκουον?', ['ἀκούω', 'ἠκούω', 'κούω'], 0, 'The augment lengthened α to η: ἤκουον is the imperfect of ἀκούω.', 'ἤκουον'),
        choice('ἐλέγομεν means…', ['we were saying', 'they were saying', 'we say'], 0, 'ἐ- + λεγ- + *-ομεν*: “we were saying”.', 'ἐλέγομεν'),
        typed('Type “they were eating” (ἐσθίω).', ['ἤσθιον', 'ησθιον'], 'ἐσθίω begins with ε, which lengthens to η: ἤσθιον. (It is also “I was eating”.)', undefined, 'ε lengthens to η.'),
        match('Match each imperfect to its meaning.', [
          ['ἔβαλλον', 'I was throwing'],
          ['ἔβαλλες', 'you were throwing'],
          ['ἔβαλλεν', 'he was throwing'],
          ['ἐβάλλετε', 'you all were throwing'],
        ]),
        buildEnglish('Translate into English.', 'ὁ ὄχλος ἤκουεν αὐτοῦ.', ['The', 'crowd', 'was', 'listening', 'to', 'him'], ['listens', 'crowds', 'his']),
        translate('εἶχον οἱ μαθηταὶ πολλοὺς λόγους.', ['The disciples had many words.', 'The disciples were having many words.']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'beta-1-2',
        title: 'The imperfect middle, and “I was”',
        summary: 'ἐλυόμην, ἐγίνετο, ἤρχοντο; the imperfect of εἰμί; and contract verbs in the past.',
        minutes: 10,
        objectives: ['Conjugate the imperfect middle/passive', 'Know ἤμην, ἦς, ἦν, ἦμεν, ἦτε, ἦσαν', 'Recognise contracted imperfects'],
      },
      [
        word('περιπατέω', 'I walk, live (one’s life)', 'περιπατέω', ['peripatetic']),
        word('ἐρωτάω', 'I ask', 'ἐρωτάω'),
        word('θάλασσα, -ης, ἡ', 'sea, lake', 'θάλασσα', ['thalassic']),
      ],
      () => [
        teach('The imperfect middle/passive', [
          'The middle and passive have their own past endings: *-μην, -ου, -το, -μεθα, -σθε, -ντο*. Verbs like ἔρχομαι use them with an active meaning: ἤρχετο, “he was coming”.',
        ], {
          table: table(['Singular', 'Plural'], [
            ['1st', 'ἐ|λυ|όμην', 'ἐ|λυ|όμεθα'],
            ['2nd', 'ἐ|λύ|ου', 'ἐ|λύ|εσθε'],
            ['3rd', 'ἐ|λύ|ετο', 'ἐ|λύ|οντο'],
          ], 'Imperfect middle/passive indicative'),
        }),
        teach('“I was”', [
          'You know ἦν, “he was”. Here is the rest of the imperfect of εἰμί.',
        ], {
          table: table(['Singular', 'Plural'], [
            ['1st', 'ἤμην, I was', 'ἦμεν, we were'],
            ['2nd', 'ἦς, you were', 'ἦτε, you were'],
            ['3rd', 'ἦν, he, she, it was', 'ἦσαν, they were'],
          ], 'εἰμί, imperfect'),
        }),
        teach('Contract verbs in the past', [
          'Contract verbs take the augment and then contract just as in the present: ἐποίουν, ἐποίει; ἠρώτων, ἠρώτα; ἐπεριπάτει is spelled περιεπάτει, because the augment goes after a prefix (περι-), as the next lesson explains.',
        ], {
          examples: [ex('ἐποίει', 'he was doing'), ex('ἠρώτα αὐτόν', 'he was asking him'), ex('ἐλάλουν', 'I was speaking; they were speaking')],
        }),
        choice('What does ἦσαν mean?', ['they were', 'we were', 'you were'], 0, 'ἦσαν, third person plural imperfect of εἰμί: “they were”.', 'ἦσαν'),
        choice('What does ἤρχοντο mean?', ['they were coming', 'they come', 'he was coming'], 0, 'Augment (ε → η), stem ἐρχ-, ending *-οντο*: “they were coming”.', 'ἤρχοντο'),
        choice('ἐγίνετο is…', ['imperfect, “it was happening, came about”', 'present, “it happens”', 'imperfect, “they were happening”'], 0, 'ἐ- + γιν- + *-ετο*: third person singular imperfect of γίνομαι.', 'ἐγίνετο'),
        typed('Type “we were” (εἰμί).', ['ἦμεν', 'ημεν'], 'ἦμεν, “we were”. (ἤμεθα is also found.)', undefined, 'Like ἦν, with the “we” ending.'),
        match('Match each form to its meaning.', [
          ['ἤμην', 'I was'],
          ['ἦς', 'you were'],
          ['ἦτε', 'you all were'],
          ['ἐποίουν', 'they were doing'],
        ]),
        buildGreek('Build the Greek.', 'The disciples were asking him.', ['οἱ', 'μαθηταὶ', 'ἠρώτων', 'αὐτόν'], ['ἠρώτα', 'αὐτοῦ'], { anyOrder: true, explain: 'ἠρώτων: ἠ- (augment) + ἐρωτα- + -ον, contracted to -ων: “they were asking”.' }),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'beta-1-3',
        title: 'Compound verbs, and Mark 4: the sower',
        summary: 'Where the augment goes in ἐκβάλλω and ἀπέρχομαι, then Jesus teaching by the sea.',
        minutes: 12,
        objectives: ['Find the augment in a compound verb', 'Read Mark 4:1–3', 'Translate imperfects in narrative'],
      },
      [
        word('ἐκβάλλω', 'I throw out, drive out', 'ἐκβάλλω'),
        word('ἐξέρχομαι', 'I go out, come out', 'ἐξέρχομαι'),
        word('εἰσέρχομαι', 'I go in, enter', 'εἰσέρχομαι'),
        word('ἀπέρχομαι', 'I go away, depart', 'ἀπέρχομαι'),
        word('πάλιν', 'again', 'πάλιν', ['palindrome']),
      ],
      () => [
        teach('Prepositions on the front of verbs', [
          'Greek builds many verbs by putting a preposition in front: ἐκ + βάλλω = ἐκβάλλω, “throw out”; εἰς + ἔρχομαι = εἰσέρχομαι, “go in”. Knowing the preposition usually gives you the meaning.',
          'The augment goes **between** the preposition and the verb: ἐξ-έ-βαλλον, “they were driving out”; ἀπ-ή-ρχετο, “he was going away”. A preposition that ends in a vowel drops it: ἀπο + ε → ἀπε-.',
        ], {
          examples: [ex('ἐκβάλλω → ἐξέβαλλον', 'I was driving out'), ex('ἀπέρχομαι → ἀπηρχόμην', 'I was going away'), ex('περιπατέω → περιεπάτει', 'he was walking (περί keeps its ι)')],
        }),
        choice('Where is the augment in εἰσήρχοντο?', ['εἰσ-ή-ρχοντο, after the preposition', 'ε- at the front', 'There is none'], 0, 'εἰς + ἤρχοντο: the augment lengthened the ε of ἐρχ- after the preposition. “They were going in.”', 'εἰσήρχοντο'),
        choice('What does ἐξέβαλλεν mean?', ['he was driving out', 'he drives out', 'they were driving out'], 0, 'ἐκ-βάλλω with the augment between: ἐξ-έ-βαλλεν, “he was driving out” (demons, in the Gospels).', 'ἐξέβαλλεν'),
        teach('Before you read', [
          'Mark 4 opens with Jesus teaching from a boat. Look for the imperfects, ἐδίδασκεν and ἔλεγεν, which set the scene, and the present ἀκούετε, “listen!”, a command that looks the same as “you hear”.',
          'One aorist, ἐξῆλθεν, “went out”, is glossed: it is the tense of the next units.',
        ]),
        textRead('gnt-mk-4-1-9', '1', '3', 'Mark 4:1–3', {
          intro: 'Read aloud, then reveal each line. ἐν παραβολαῖς is “in parables”.',
        }),
        choice('καὶ ἐδίδασκεν αὐτοὺς ἐν παραβολαῖς πολλά. What was he doing?', ['teaching them many things in parables', 'teaching parables to many', 'he had taught them'], 0, 'ἐδίδασκεν, imperfect: “he was teaching them many things in parables”. πολλά, neuter plural, is “many things”.', 'καὶ ἐδίδασκεν αὐτοὺς ἐν παραβολαῖς πολλά'),
        choice('καὶ ἔλεγεν αὐτοῖς. What does ἔλεγεν mean here?', ['he was saying, he said', 'they were saying', 'he says'], 0, 'Imperfect of λέγω, third person singular. Mark uses ἔλεγεν to introduce speech: “and he said to them”.', 'καὶ ἔλεγεν αὐτοῖς'),
        buildEnglish('Translate into English.', 'πάλιν ἐδίδασκεν παρὰ τὴν θάλασσαν.', ['Again', 'he', 'was', 'teaching', 'beside', 'the', 'sea'], ['teaches', 'they', 'seas']),
      ],
    ),
  ],
};
