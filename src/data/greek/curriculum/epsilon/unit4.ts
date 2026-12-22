import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, match, table, textRead, buildEnglish } from '../helpers.ts';

/** Epsilon, Unit 4: Homer and Hesiod. */
export const unit: CurriculumUnit = {
  id: 'epsilon-4',
  n: 4,
  title: 'Homer and Hesiod',
  blurb: 'The first lines of the Iliad and the Odyssey, and the Muses’ call to Hesiod.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'epsilon-4-1',
        title: 'Iliad 1.1–7: the wrath of Achilles',
        summary: 'Sing, goddess, the wrath: the first word of Greek literature.',
        minutes: 15,
        objectives: ['Recognise the main Homeric forms', 'Read the opening of the Iliad', 'Hear the hexameter'],
      },
      [
        word('μῆνις, -ιος, ἡ', 'wrath (of gods and heroes)', 'μῆνις'),
        word('ἀείδω (Attic ᾄδω)', 'I sing', 'ἀείδω', ['ode']),
        word('θεά, -ᾶς, ἡ', 'goddess', 'θεά'),
        word('βουλή, -ῆς, ἡ', 'plan, will, counsel', 'βουλή'),
      ],
      () => [
        teach('Homer’s Greek', [
          'Homer is older than Attic and mixes dialects to fit the metre, the dactylic hexameter (six beats, ― ⏑ ⏑ or ― ―). You know the grammar; you need to recognise the old forms.',
          'Homer uses ὁ, ἡ, τό mostly as a pronoun, “he, she, that”, not as “the”. The augment is optional: τεῦχε for ἔτευχε.',
        ], {
          table: table(['Homeric', 'Attic'], [
            ['gen. sg. -οιο', 'Πριάμοιο', 'Πριάμου'],
            ['dat. pl. -εσσι, -οισι', 'κύνεσσιν, οἰωνοῖσι', 'κυσίν, οἰωνοῖς'],
            ['no augment', 'τεῦχε', 'ἔτευχε'],
            ['dual', 'διαστήτην ἐρίσαντε', '(the two) quarrelled and parted'],
          ], 'Homeric forms'),
          tip: 'Read the first line aloud: μῆνιν ἄειδε θεὰ Πηληϊάδεω Ἀχιλῆος. Long syllables carry the beat: MÊ-nin a-EI-de the-A…',
        }),
        textRead('grc-il-1-1-21', '1', '7', 'Homer, Iliad 1.1–7'),
        choice('μῆνιν ἄειδε θεὰ Πηληϊάδεω Ἀχιλῆος. What is ἄειδε?', ['present imperative: “sing!”', 'imperfect: “she was singing”', 'a noun: “song”'], 0, 'ἀείδω, imperative ἄειδε, addressed to the goddess, the Muse.', 'μῆνιν ἄειδε θεὰ Πηληϊάδεω Ἀχιλῆος'),
        choice('Why is μῆνιν accusative?', ['It is the object of “sing”: “sing the wrath”', 'It is the subject', 'It follows a preposition'], 0, 'The first word of the Iliad is its subject: the wrath of Achilles.', 'μῆνιν ἄειδε θεὰ'),
        choice('αὐτοὺς δὲ ἑλώρια τεῦχε κύνεσσιν. What is κύνεσσιν?', ['Homeric dative plural of κύων: “for dogs”', 'a verb: “they kiss”', 'genitive singular'], 0, '-εσσι is a Homeric dative plural ending: “and made them prey for dogs”.', 'αὐτοὺς δὲ ἑλώρια τεῦχε κύνεσσιν'),
        choice('Διὸς δʼ ἐτελείετο βουλή. What does it mean?', ['and the plan of Zeus was being fulfilled', 'and Zeus ended the council', 'and Zeus wanted it to end'], 0, 'ἐτελείετο, imperfect passive of τελέω (Homeric τελείω): ongoing fulfilment.', 'Διὸς δʼ ἐτελείετο βουλή'),
        match('Match each Homeric form to its Attic equivalent.', [
          ['Πριάμοιο', 'Πριάμου'],
          ['κύνεσσι', 'κυσί'],
          ['τεῦχε', 'ἔτευχε'],
          ['ἄειδε', 'ᾆδε'],
        ]),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'epsilon-4-2',
        title: 'Odyssey 1.1–10: the man of many turns',
        summary: 'Tell me, Muse, of the man: Odysseus and his lost companions.',
        minutes: 15,
        objectives: ['Read the opening of the Odyssey', 'Recognise unaugmented aorists', 'Compare the two openings'],
      },
      [
        word('μοῦσα, -ης, ἡ', 'Muse; song', 'μοῦσα', ['music']),
        word('ἑταῖρος, -ου, ὁ', 'companion, comrade', 'ἑταῖρος'),
        word('νόστος, -ου, ὁ', 'return home', 'νόστος', ['nostalgia']),
      ],
      () => [
        teach('Before you read', [
          'The Odyssey opens like the Iliad, with an accusative and an imperative to the Muse: **ἄνδρα μοι ἔννεπε, μοῦσα**, “the man, tell me, Muse”. The Iliad’s first word was wrath; the Odyssey’s is “man”.',
          'Many verbs have no augment: **πλάγχθη** (ἐπλάγχθη, “he was driven off course”), **ἴδεν** (εἶδεν), **πάθεν** (ἔπαθεν). **νήπιοι**, “fools!”, is Homer’s comment on the companions who ate the Sun’s cattle.',
        ]),
        textRead('grc-od-1-1-21', '1', '10', 'Homer, Odyssey 1.1–10'),
        choice('ἄνδρα μοι ἔννεπε, μοῦσα, πολύτροπον. What does πολύτροπον describe?', ['the man (ἄνδρα): “of many turns, of many ways”', 'the Muse', 'the song'], 0, 'πολύτροπον agrees with ἄνδρα: accusative masculine. Odysseus is the man of many twists: travels and tricks.', 'ἄνδρα μοι ἔννεπε, μοῦσα, πολύτροπον'),
        choice('πολλῶν δʼ ἀνθρώπων ἴδεν ἄστεα καὶ νόον ἔγνω. What does it mean?', ['he saw the cities of many men and learned their mind', 'many men saw his city', 'he founded many cities'], 0, 'ἴδεν = εἶδεν without the augment; ἔγνω, aorist of γιγνώσκω.', 'πολλῶν δʼ ἀνθρώπων ἴδεν ἄστεα καὶ νόον ἔγνω'),
        choice('νήπιοι, οἳ κατὰ βοῦς Ὑπερίονος Ἠελίοιο ἤσθιον. Why did the companions die?', ['they ate the cattle of the Sun', 'they were shipwrecked by Poseidon', 'they stayed with Calypso'], 0, 'Ἠελίοιο, Homeric genitive of ἥλιος: “the cattle of Hyperion the Sun”.', 'νήπιοι, οἳ κατὰ βοῦς Ὑπερίονος Ἠελίοιο'),
        choice('ἀλλʼ οὐδʼ ὣς ἑτάρους ἐρρύσατο, ἱέμενός περ. What does it mean?', ['but even so he did not save his companions, though he wanted to', 'but he saved his companions easily', 'and his companions saved him'], 0, 'ἐρρύσατο, aorist of ῥύομαι (as in the Lord’s Prayer’s ῥῦσαι); περ with a participle, “although”.', 'ἀλλʼ οὐδʼ ὣς ἑτάρους ἐρρύσατο, ἱέμενός περ'),
        buildEnglish('Translate into English.', 'ἄνδρα μοι ἔννεπε, μοῦσα, πολύτροπον', ['Tell', 'me', 'Muse', 'of', 'the', 'man', 'of', 'many', 'ways'], ['sing', 'woman', 'turned']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'epsilon-4-3',
        title: 'Hesiod, Theogony 22–34: the Muses and the shepherd',
        summary: 'The Muses find Hesiod tending sheep and make him a poet.',
        minutes: 14,
        objectives: ['Read a passage of Hesiod', 'Recognise the optative in a purpose clause', 'Connect Hesiod’s shepherds with Luke’s'],
      },
      [
        word('ἀοιδή, -ῆς, ἡ', 'song (Attic ᾠδή)', 'ἀοιδή'),
        word('ψεῦδος, -ους, τό', 'lie, falsehood', 'ψεῦδος', ['pseudonym']),
        word('ἀληθής, -ές', 'true', 'ἀληθής'),
      ],
      () => [
        teach('Before you read', [
          'Hesiod, a generation or so after Homer, tells how he became a poet. The Muses met him while he was shepherding on Mount Helicon and insulted him first: **ποιμένες ἄγραυλοι**, “shepherds of the fields”. Luke 2:8 uses the same picture, ποιμένες… ἀγραυλοῦντες, for the first people to hear the angels.',
          '**ἴδμεν** is Homeric for ἴσμεν, “we know (how to)”. **ἵνα κλείοιμι** is a purpose clause in the optative, after a past verb: “so that I might celebrate”.',
        ]),
        textRead('grc-hes-th-22-34', '22', '34', 'Hesiod, Theogony 22–34'),
        choice('αἵ νύ ποθʼ Ἡσίοδον καλὴν ἐδίδαξαν ἀοιδήν. Who taught Hesiod?', ['the Muses (αἵ, “they”)', 'Zeus', 'other shepherds'], 0, 'αἵ picks up the Muses of the previous lines: “they once taught Hesiod beautiful song”.', 'αἵ νύ ποθʼ Ἡσίοδον καλὴν ἐδίδαξαν ἀοιδήν'),
        choice('ποιμένες ἄγραυλοι, κάκʼ ἐλέγχεα, γαστέρες οἶον. What tone do the Muses take?', ['insulting: “shepherds of the fields, disgraces, mere bellies”', 'gentle and kind', 'fearful'], 0, 'γαστέρες οἶον, “nothing but bellies”: the Muses mock before they give their gift.', 'ποιμένες ἄγραυλοι, κάκʼ ἐλέγχεα, γαστέρες οἶον'),
        choice('ἴδμεν ψεύδεα πολλὰ λέγειν ἐτύμοισιν ὁμοῖα. What do the Muses claim?', ['they know how to tell many lies that look like the truth', 'they never lie', 'they know many true things'], 0, 'And the next line: they can also speak the truth when they wish. Poetry’s first theory of fiction.', 'ἴδμεν ψεύδεα πολλὰ λέγειν ἐτύμοισιν ὁμοῖα'),
        choice('ἵνα κλείοιμι τά τʼ ἐσσόμενα πρό τʼ ἐόντα. What mood is κλείοιμι?', ['optative, in a purpose clause after a past verb', 'subjunctive', 'future indicative'], 0, '-οιμι is the optative ending; after a past main verb, a purpose clause may take it: “so that I might celebrate what will be and what was before”.', 'ἵνα κλείοιμι τά τʼ ἐσσόμενα πρό τʼ ἐόντα'),
        match('Match each word to its meaning.', [
          ['ἀοιδή', 'song'],
          ['ποιμήν', 'shepherd'],
          ['ψεῦδος', 'lie'],
          ['ἀληθής', 'true'],
        ]),
      ],
    ),
  ],
};
