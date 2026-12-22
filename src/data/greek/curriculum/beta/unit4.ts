import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, typed, match, table, ex, vex, textRead, buildGreek, buildEnglish, translate } from '../helpers.ts';

/** Beta, Unit 4: the first aorist. */
export const unit: CurriculumUnit = {
  id: 'beta-4',
  n: 4,
  title: 'The aorist: what happened',
  blurb: 'The tense of storytelling: ἔλυσα, “I loosed”. What the aorist means, its endings, and the verbs that build it without σ. The unit ends with John 3:16–17.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'beta-4-1',
        title: 'The first aorist active',
        summary: 'ἔλυσα, ἔλυσας, ἔλυσεν: augment, σ, and endings in α.',
        minutes: 11,
        objectives: ['Conjugate the first aorist active', 'Tell the aorist from the imperfect', 'Understand aspect'],
      },
      [
        word('ἀκολουθέω', 'I follow (+ dative)', 'ἀκολουθέω', ['acolyte']),
        word('θεραπεύω', 'I heal, serve', 'θεραπεύω', ['therapy']),
        word('μαρτυρέω', 'I bear witness, testify', 'μαρτυρέω', ['martyr']),
        word('ἐκεῖ', 'there', 'ἐκεῖ'),
      ],
      () => [
        teach('Two ways to look at the past', [
          'Greek has two main past tenses, and the difference is not when but how. The **imperfect** looks at an action from inside, as it goes on: ἐδίδασκεν, “he was teaching”. The **aorist** looks at it from outside, as a whole event: ἐδίδαξεν, “he taught”.',
          'This difference of view is called **aspect**. The aorist is the plain, default past: most of the verbs in any story are aorists, with imperfects for the background.',
        ]),
        teach('ἔλυσα', [
          'The first aorist has an augment (like the imperfect), a σ (like the future), and endings with α. The σ does the same things to stems as in the future: ἔγραψα, ἐδίδαξα, ἔσωσα, ἐποίησα, ἠγάπησα.',
        ], {
          table: table(['Singular', 'Plural'], [
            ['1st', 'ἔ|λυ|σα, I loosed', 'ἐ|λύ|σαμεν'],
            ['2nd', 'ἔ|λυ|σας', 'ἐ|λύ|σατε'],
            ['3rd', 'ἔ|λυ|σε(ν)', 'ἔ|λυ|σαν'],
          ], 'First aorist active indicative'),
          tip: 'Augment + σα = aorist. Augment without σ = imperfect. σ without augment = future.',
        }),
        choice('What does ἠκολούθησαν mean?', ['they followed', 'they were following', 'they will follow'], 0, 'Augment (α → η), lengthened contract vowel, σ, *-αν*: aorist, “they followed”.', 'ἠκολούθησαν'),
        choice('Which form is aorist?', ['ἐθεράπευεν', 'ἐθεράπευσεν', 'θεραπεύσει'], 1, 'ἐθεράπευσεν has augment and σα/σε: aorist, “he healed”. ἐθεράπευεν is imperfect; θεραπεύσει future.'),
        choice('ἐμαρτύρησεν means…', ['he testified', 'he testifies', 'he will testify'], 0, 'Augment + μαρτυρη- + σ + *-εν*: “he testified”, “he bore witness”.', 'ἐμαρτύρησεν'),
        typed('Type “we loved” (ἀγαπάω).', ['ἠγαπήσαμεν', 'ηγαπησαμεν'], 'Augment α → η, ἀγαπα- → ἀγαπη-, then σ + *-αμεν*: ἠγαπήσαμεν.', undefined, 'Starts ἠγαπησ-.'),
        match('Match each aorist to its present.', [
          ['ἔγραψα', 'γράφω'],
          ['ἔσωσα', 'σῴζω'],
          ['ἐδίδαξα', 'διδάσκω'],
          ['ἐπίστευσα', 'πιστεύω'],
        ]),
        teach('A verse', [
          'A summary of Jesus’ healing in Galilee, told in aorists: the news went out (ἀπῆλθεν), they brought (προσήνεγκαν) the sick, he healed (ἐθεράπευσεν) them. Each is a whole event.',
        ], {
          examples: [vex('Mt 4:24', undefined, 'ἀπῆλθεν, προσήνεγκαν and ἐθεράπευσεν: three aorists, three events.')],
        }),
        buildEnglish('Translate into English.', 'ἐθεράπευσεν αὐτούς.', ['He', 'healed', 'them'], ['heals', 'will', 'him']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'beta-4-2',
        title: 'The aorist middle, liquid aorists, and κα-aorists',
        summary: 'ἐλυσάμην; ἔμεινα, ἀπέστειλα; ἔδωκα, ἔθηκα.',
        minutes: 11,
        objectives: ['Conjugate the first aorist middle', 'Recognise aorists without σ', 'Know ἔδωκα and ἔθηκα'],
      },
      [
        word('δίδωμι', 'I give (aorist ἔδωκα)', 'δίδωμι', ['dose', 'antidote']),
        word('τίθημι', 'I put, place, lay (aorist ἔθηκα)', 'τίθημι', ['thesis']),
        word('αἰτέω', 'I ask (for)', 'αἰτέω'),
        word('ψυχή, -ῆς, ἡ', 'soul, life, self', 'ψυχή', ['psychology']),
      ],
      () => [
        teach('The aorist middle', [
          'The middle aorist has σα plus the past middle endings: ἐλυσάμην, ἐλύσω, ἐλύσατο, ἐλυσάμεθα, ἐλύσασθε, ἐλύσαντο. Middle-only verbs use them with an active meaning: ἀπεκρίνατο, “he answered”; ἐθεασάμεθα, “we beheld” (John 1:14).',
        ], {
          table: table(['Singular', 'Plural'], [
            ['1st', 'ἐ|λυ|σάμην', 'ἐ|λυ|σάμεθα'],
            ['2nd', 'ἐ|λύ|σω', 'ἐ|λύ|σασθε'],
            ['3rd', 'ἐ|λύ|σατο', 'ἐ|λύ|σαντο'],
          ], 'First aorist middle indicative'),
        }),
        teach('Aorists without σ', [
          'Liquid verbs (λ, μ, ν, ρ) can’t take σ here either. Instead they lengthen the stem vowel and add the α endings: μένω → ἔμεινα; κρίνω → ἔκρινα; ἀποστέλλω → ἀπέστειλα; ἐγείρω → ἤγειρα.',
          'Three verbs use κ instead of σ: δίδωμι → ἔδωκα, “I gave”; τίθημι → ἔθηκα, “I put”; ἀφίημι → ἀφῆκα, “I let go, forgave”.',
        ], {
          examples: [ex('ἀπέστειλεν', 'he sent'), ex('ἔμεινεν', 'he remained'), ex('ἔδωκεν', 'he gave'), ex('ἀπεκρίνατο', 'he answered')],
        }),
        choice('What does ἀπέστειλεν mean?', ['he sent', 'he sends', 'he will send'], 0, 'Liquid aorist of ἀποστέλλω: augment after the prefix (ἀπ-έ-), lengthened stem στειλ-, *-εν*.', 'ἀπέστειλεν'),
        choice('What does ἔδωκεν mean?', ['he gave', 'he gives', 'he was giving'], 0, 'ἔδωκα is the κ-aorist of δίδωμι: ἔδωκεν, “he gave” (John 3:16).', 'ἔδωκεν'),
        choice('ἀπεκρίναντο means…', ['they answered', 'he answered', 'they were answering'], 0, 'Aorist middle of ἀποκρίνομαι, *-αντο*: “they answered”.', 'ἀπεκρίναντο'),
        typed('Type “he remained” (μένω, aorist).', ['ἔμεινεν', 'εμεινεν', 'ἔμεινε'], 'Liquid aorist: μεν- lengthens to μειν-: ἔμεινεν.', undefined, 'No σ; the stem becomes μειν-.'),
        match('Match each aorist to its present.', [
          ['ἔκρινα', 'κρίνω'],
          ['ἤγειρα', 'ἐγείρω'],
          ['ἔθηκα', 'τίθημι'],
          ['ᾐτησάμην', 'αἰτέω'],
        ]),
        buildGreek('Build the Greek.', 'The good shepherd laid down his life.', ['ὁ', 'ποιμὴν', 'ὁ', 'καλὸς', 'ἔθηκεν', 'τὴν', 'ψυχὴν', 'αὐτοῦ'], ['τίθησιν', 'ψυχή'], { explain: 'ἔθηκεν, the aorist of τίθημι. John 10:11 has the present τίθησιν, “lays down”.' }),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'beta-4-3',
        title: 'Reading: “For God so loved the world”',
        summary: 'John 3:16–17, the most quoted verses of the New Testament, in Greek.',
        minutes: 11,
        objectives: ['Read John 3:16–17', 'Identify the aorists and say why they are aorists', 'Translate the verse yourself'],
      },
      [
        word('οὕτως', 'so, thus, in this way', 'οὕτω(ς)'),
        word('ὥστε', 'so that, with the result that', 'ὥστε'),
        word('ἵνα', 'in order that, so that', 'ἵνα'),
        word('αἰώνιος, -ον', 'eternal', 'αἰώνιος', ['aeon']),
      ],
      () => [
        teach('Before you read', [
          'Jesus is speaking to Nicodemus, by night. Three aorists carry the story of what God did: ἠγάπησεν, “loved”; ἔδωκεν, “gave”; ἀπέστειλεν, “sent”. All are single, whole acts: the aorist.',
          'ἵνα, “so that”, introduces a purpose. Its verbs are in the **subjunctive** (ἀπόληται, ἔχῃ, κρίνῃ, σωθῇ), which Gamma teaches; translate them “may…” or “should…”.',
        ]),
        textRead('gnt-jn-3-1-21', '16', '17', 'John 3:16–17', {
          intro: 'Read it aloud, then reveal it. ὁ πιστεύων is “the one who believes”; μονογενής “only, unique”.',
        }),
        choice('Οὕτως γὰρ ἠγάπησεν ὁ θεὸς τὸν κόσμον. What tense is ἠγάπησεν?', ['aorist', 'imperfect', 'future'], 0, 'Augment, lengthened stem, σ, *-εν*: aorist of ἀγαπάω. The love is told as one whole act.', 'Οὕτως γὰρ ἠγάπησεν ὁ θεὸς τὸν κόσμον'),
        choice('ὥστε τὸν υἱὸν τὸν μονογενῆ ἔδωκεν. What does ὥστε introduce?', ['the result: “that he gave”', 'a purpose: “in order to give”', 'a question'], 0, 'ὥστε gives the result: he loved the world so much that he gave his only Son.', 'ὥστε τὸν υἱὸν τὸν μονογενῆ ἔδωκεν'),
        choice('οὐ γὰρ ἀπέστειλεν ὁ θεὸς τὸν υἱὸν εἰς τὸν κόσμον ἵνα κρίνῃ τὸν κόσμον. Why did God not send the Son?', ['to judge the world', 'to save himself', 'to leave the world'], 0, 'ἵνα κρίνῃ τὸν κόσμον, “in order to judge the world”, is what God did *not* send him for. The ἀλλ’ ἵνα clause gives the real reason: that the world might be saved.', 'οὐ γὰρ ἀπέστειλεν ὁ θεὸς τὸν υἱὸν εἰς τὸν κόσμον ἵνα κρίνῃ τὸν κόσμον'),
        translate('Οὕτως γὰρ ἠγάπησεν ὁ θεὸς τὸν κόσμον.', ['For God so loved the world.', 'For in this way God loved the world.', 'For God loved the world so much.', 'For God loved the world in this way.']),
        buildGreek('Build the Greek.', 'He gave his only Son.', ['τὸν', 'υἱὸν', 'τὸν', 'μονογενῆ', 'ἔδωκεν'], ['δίδωσιν', 'υἱός']),
      ],
    ),
  ],
};
