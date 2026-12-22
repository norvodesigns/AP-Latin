import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, typed, match, table, ex, vex, textRead, buildGreek, buildEnglish, translate } from '../helpers.ts';

/** Alpha, Unit 5: pronouns. */
export const unit: CurriculumUnit = {
  id: 'alpha-5',
  n: 5,
  title: 'Pronouns',
  blurb: 'I, you, he, this, that, who: the commonest words in the New Testament after “the” and “and”. The unit ends with “I am the vine, you are the branches”.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'alpha-5-1',
        title: 'I, you, we',
        summary: 'The personal pronouns of the first and second person, and their short forms μου, σου.',
        minutes: 10,
        objectives: ['Decline ἐγώ, σύ, ἡμεῖς, ὑμεῖς', 'Read μου and σου as “my” and “your”', 'Notice when a pronoun is emphatic'],
        alsoKnown: ['ἐγώ'],
      },
      [
        word('ἐγώ, ἐμοῦ (μου)', 'I; plural ἡμεῖς, we', 'ἐγώ', ['ego']),
        word('σύ, σοῦ (σου)', 'you (one); plural ὑμεῖς, you (all)', 'σύ'),
      ],
      () => [
        teach('I and you', [
          'Since the verb ending already says “I” or “you”, Greek uses ἐγώ and σύ in the nominative only for **emphasis**: Ἐγώ εἰμι ἡ ὁδός, “*I* am the way”. In the other cases they are ordinary pronouns: “me”, “to you”, “of us”.',
          'The genitive is how Greek says “my”, “your”, “our”: ὁ πατήρ μου, “the father of me”, “my father”. It usually follows the noun.',
        ], {
          table: table(['I / we', 'you / you all'], [
            ['Nom. sg.', 'ἐγώ', 'σύ'],
            ['Gen. sg.', 'ἐμοῦ, μου', 'σοῦ, σου'],
            ['Dat. sg.', 'ἐμοί, μοι', 'σοί, σοι'],
            ['Acc. sg.', 'ἐμέ, με', 'σέ, σε'],
            ['Nom. pl.', 'ἡμεῖς', 'ὑμεῖς'],
            ['Gen. pl.', 'ἡμῶν', 'ὑμῶν'],
            ['Dat. pl.', 'ἡμῖν', 'ὑμῖν'],
            ['Acc. pl.', 'ἡμᾶς', 'ὑμᾶς'],
          ], 'The personal pronouns'),
          tip: 'ἡμ- is “we, us”; ὑμ- is “you all”. They differ by one breathing and one vowel; read them carefully.',
        }),
        choice('What does ὁ πατήρ μου mean?', ['my father', 'the father to me', 'I am the father'], 0, 'μου is the genitive of ἐγώ: “the father of me”, “my father”.', 'ὁ πατήρ μου'),
        choice('What is ὑμῖν?', ['to us', 'to you (all)', 'of you (all)'], 1, 'ὑμ- is “you” plural; *-ῖν* is dative: “to you all”.', 'ὑμῖν'),
        choice('Why is ἐγώ there in Ἐγώ εἰμι ἡ ἄμπελος?', ['Greek always needs a subject', 'For emphasis: “I (and no other) am…”', 'It is the object'], 1, 'εἰμι alone means “I am”; adding ἐγώ stresses it: “*I* am the vine”.', 'Ἐγώ εἰμι ἡ ἄμπελος'),
        typed('Type “our” as in Πάτερ ἡμῶν, “our Father”.', ['ἡμῶν', 'ημων'], 'ἡμῶν, the genitive plural of ἐγώ: “of us”, “our”.', undefined, 'Rough breathing, then ημ-.'),
        match('Match each form to its meaning.', [
          ['με', 'me'],
          ['σοι', 'to you'],
          ['ἡμᾶς', 'us'],
          ['ὑμεῖς', 'you all (subject)'],
          ['σου', 'your'],
        ]),
        teach('A verse', [
          'Here the pronouns are all emphatic, so John can contrast “we” and “he”.',
        ], {
          examples: [vex('1Jn 4:19', undefined, 'ἡμεῖς, “we”, stands first for emphasis; αὐτός, “he”, answers it. ἀγαπῶμεν and ἠγάπησεν are forms of ἀγαπάω, “love”.')],
        }),
        buildGreek('Build the Greek.', 'You know me.', ['σὺ', 'γινώσκεις', 'με'], ['ἐγώ', 'γινώσκω', 'σε'], { anyOrder: true, explain: 'γινώσκεις, “you know”; με, “me”, accusative. σύ adds emphasis; leaving it out is also good Greek, but the tiles include it here.' }),
        translate('ὁ θεὸς ἀγάπη ἐστίν, καὶ ἡμεῖς γινώσκομεν αὐτόν.', ['God is love, and we know him.', 'God is love and we know him.']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'alpha-5-2',
        title: 'αὐτός: he, self, same',
        summary: 'The pronoun of the third person, and its two other jobs.',
        minutes: 10,
        objectives: ['Decline αὐτός, αὐτή, αὐτό', 'Translate αὐτός as “he”, “-self” or “same”', 'Read αὐτοῦ as “his”'],
      },
      [
        word('αὐτός, -ή, -ό', 'he, she, it; -self; same', 'αὐτός', ['automatic', 'autonomy']),
      ],
      () => [
        teach('αὐτός, he, she, it', [
          'αὐτός is the third word of the New Testament by frequency. It declines like ἀγαθός, except that the neuter singular nominative and accusative is αὐτό.',
          'In the genitive, dative and accusative it is the ordinary pronoun “him, her, it, them”: λέγει **αὐτῷ**, “he says *to him*”. Its genitive is “his, her, its, their”: ὁ πατὴρ **αὐτοῦ**, “his father”.',
        ], {
          table: table(['Masc.', 'Fem.', 'Neut.'], [
            ['Nom. sg.', 'αὐτός', 'αὐτή', 'αὐτό'],
            ['Gen. sg.', 'αὐτοῦ', 'αὐτῆς', 'αὐτοῦ'],
            ['Dat. sg.', 'αὐτῷ', 'αὐτῇ', 'αὐτῷ'],
            ['Acc. sg.', 'αὐτόν', 'αὐτήν', 'αὐτό'],
            ['Nom. pl.', 'αὐτοί', 'αὐταί', 'αὐτά'],
            ['Gen. pl.', 'αὐτῶν', 'αὐτῶν', 'αὐτῶν'],
            ['Dat. pl.', 'αὐτοῖς', 'αὐταῖς', 'αὐτοῖς'],
            ['Acc. pl.', 'αὐτούς', 'αὐτάς', 'αὐτά'],
          ], 'αὐτός'),
        }),
        teach('Self and same', [
          'In the nominative, αὐτός is emphatic, “he (himself)”. Next to a noun but **outside** its article, it means “-self”: αὐτὸς ὁ Ἰησοῦς, “Jesus himself”.',
          'Inside the article it means “the same”: ὁ αὐτὸς κύριος, “the same Lord”.',
        ], {
          examples: [ex('λέγει αὐτῷ', 'he says to him'), ex('αὐτὸς ὁ θεός', 'God himself'), ex('τὸ αὐτὸ πνεῦμα', 'the same Spirit (1 Corinthians 12:4)')],
        }),
        choice('What does τὸν υἱὸν αὐτοῦ mean?', ['his son', 'the same son', 'the son himself'], 0, 'αὐτοῦ, genitive, “of him”: “his son”.', 'τὸν υἱὸν αὐτοῦ'),
        choice('What does ὁ αὐτὸς θεός mean?', ['God himself', 'the same God', 'his God'], 1, 'αὐτός inside the article means “same”: “the same God”.', 'ὁ αὐτὸς θεός'),
        choice('What does αὐτὸς ὁ κύριος mean?', ['the Lord himself', 'the same Lord', 'his lord'], 0, 'αὐτός outside the article, with a noun, is “-self”: “the Lord himself”.', 'αὐτὸς ὁ κύριος'),
        choice('λέγουσιν αὐτῇ. To whom do they speak?', ['to him', 'to her', 'to them'], 1, 'αὐτῇ is dative feminine singular: “to her”.', 'λέγουσιν αὐτῇ'),
        typed('Type “their” (the genitive plural of αὐτός).', ['αὐτῶν', 'αυτων'], 'αὐτῶν, “of them, their”, as in the Beatitudes: ὅτι αὐτῶν ἐστιν ἡ βασιλεία.', undefined, 'Genitive plural ends -ων.'),
        match('Match each form to its meaning.', [
          ['αὐτόν', 'him'],
          ['αὐτήν', 'her'],
          ['αὐτοῖς', 'to them'],
          ['αὐτοῦ', 'his'],
        ]),
        buildEnglish('Translate into English.', 'οἱ μαθηταὶ αὐτοῦ ἀκούουσιν αὐτόν.', ['His', 'disciples', 'listen', 'to', 'him'], ['he', 'disciple', 'them']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'alpha-5-3',
        title: 'This and that',
        summary: 'οὗτος and ἐκεῖνος, and where they stand with the article.',
        minutes: 9,
        objectives: ['Decline οὗτος and ἐκεῖνος', 'Translate them as adjectives and pronouns', 'Know ταῦτα, “these things”'],
      },
      [
        word('οὗτος, αὕτη, τοῦτο', 'this; he, she, it', 'οὗτος'),
        word('ἐκεῖνος, -η, -ο', 'that; he, she, it', 'ἐκεῖνος'),
      ],
      () => [
        teach('οὗτος, this', [
          'οὗτος is “this”, and on its own “this one, he”. Its forms begin with τ wherever the article does, and its stem vowel follows the ending: *ου* when the ending has *ο* or *ω*, *αυ* when it has *η* or *α*. That sounds harder than it is: the table shows it.',
          'ταῦτα, “these things”, is one of the commonest words in the Gospels: μετὰ ταῦτα, “after these things, after this”.',
        ], {
          table: table(['Masc.', 'Fem.', 'Neut.'], [
            ['Nom. sg.', 'οὗτος', 'αὕτη', 'τοῦτο'],
            ['Gen. sg.', 'τούτου', 'ταύτης', 'τούτου'],
            ['Dat. sg.', 'τούτῳ', 'ταύτῃ', 'τούτῳ'],
            ['Acc. sg.', 'τοῦτον', 'ταύτην', 'τοῦτο'],
            ['Nom. pl.', 'οὗτοι', 'αὗται', 'ταῦτα'],
            ['Gen. pl.', 'τούτων', 'τούτων', 'τούτων'],
            ['Dat. pl.', 'τούτοις', 'ταύταις', 'τούτοις'],
            ['Acc. pl.', 'τούτους', 'ταύτας', 'ταῦτα'],
          ], 'οὗτος, this'),
        }),
        teach('That, and the position', [
          'ἐκεῖνος, “that”, declines like ἀγαθός, but its neuter is ἐκεῖνο. ἐν ἐκείνῃ τῇ ἡμέρᾳ, “on that day”.',
          'Both stand **outside** the article, the predicate position, but still mean “this” and “that”: οὗτος ὁ ἄνθρωπος or ὁ ἄνθρωπος οὗτος, “this man”. Don’t translate them as “is”.',
        ], {
          examples: [vex('Jn 1:2', undefined, 'οὗτος, on its own, “this one, he”: the Word.'), ex('ἐν ταῖς ἡμέραις ἐκείναις', 'in those days')],
        }),
        choice('What does οὗτος ὁ λόγος mean?', ['this word', 'the word is this', 'that word'], 0, 'With οὗτος, the predicate position still means “this”: “this word”.', 'οὗτος ὁ λόγος'),
        choice('What does μετὰ ταῦτα mean?', ['with these', 'after these things', 'because of this'], 1, 'μετά with the accusative is “after”; ταῦτα is “these things”: “after this”.', 'μετὰ ταῦτα'),
        choice('ἐν ἐκείνῃ τῇ ἡμέρᾳ means…', ['on this day', 'on that day', 'on his day'], 1, 'ἐκεῖνος is “that”: “on that day”, dative of time.', 'ἐν ἐκείνῃ τῇ ἡμέρᾳ'),
        choice('Which form of οὗτος goes with ἡ καρδία?', ['αὕτη', 'αὐτή', 'οὗτος'], 0, 'Feminine nominative singular: αὕτη ἡ καρδία, “this heart”. Careful: αὐτή (smooth breathing, accent on the end) is “she”.'),
        typed('Type “these things”.', ['ταῦτα', 'ταυτα'], 'ταῦτα, the neuter plural of οὗτος.', undefined, 'It begins with τ.'),
        match('Match each phrase to its meaning.', [
          ['οὗτος ὁ ἄνθρωπος', 'this man'],
          ['ἐκεῖνος ὁ ἄνθρωπος', 'that man'],
          ['ταῦτα', 'these things'],
          ['τοῦτο', 'this (thing)'],
        ]),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'alpha-5-4',
        title: 'Who, which, anyone; and “I am the vine”',
        summary: 'The relative pronoun ὅς, the question word τίς, and John 15:1–5.',
        minutes: 12,
        objectives: ['Recognise ὅς, ἥ, ὅ', 'Tell τίς, “who?”, from τις, “someone”', 'Read John 15:1–5'],
      },
      [
        word('ὅς, ἥ, ὅ', 'who, which, that', 'ὅς'),
        word('τίς, τί', 'who? what? τί, why?', 'τίς'),
        word('τις, τι', 'someone, anyone; something', 'τις'),
        word('μένω', 'I remain, stay, abide', 'μένω'),
      ],
      () => [
        teach('The relative pronoun', [
          'ὅς, ἥ, ὅ is “who, which, that”. It looks like the article with a rough breathing and an accent: ὅς, ἥ, ὅ; οὗ, ἧς, οὗ; ᾧ, ᾗ, ᾧ; ὅν, ἥν, ὅ; plural οἵ, αἵ, ἅ; ὧν; οἷς, αἷς, οἷς; οὕς, ἅς, ἅ.',
          'It takes its gender and number from the word it refers to, but its case from its own clause: τὸν λόγον **ὃν** λελάληκα ὑμῖν, “the word *which* I have spoken to you” (ὅν is accusative, the object of “I have spoken”).',
        ], {
          examples: [vex('Jn 15:3')],
        }),
        teach('τίς and τις', [
          'With an accent on its first syllable, τίς is a question: τίς ἐστιν; “who is it?” τί is “what?” and often “why?”.',
          'Without the accent (or with it on the ending), τις is “someone, anyone”, and τι “something”: ἐάν τις, “if anyone”. Both decline in the third declension: τίνος, τίνι, τίνα.',
        ], {
          examples: [ex('τίς εἶ;', 'Who are you?'), ex('τί λέγεις;', 'What are you saying?'), ex('ἐάν τις…', 'if anyone…')],
        }),
        choice('τίς ἐστιν οὗτος; means…', ['Someone is this.', 'Who is this?', 'This is someone.'], 1, 'τίς with the question mark: “Who is this?”', 'τίς ἐστιν οὗτος;'),
        choice('In τὸν λόγον ὃν λέγω, what is ὅν?', ['“which”, the object of λέγω', '“who”, the subject', '“the”'], 0, 'ὅν is masculine like λόγον, accusative because it is the object of λέγω: “the word which I say”.', 'τὸν λόγον ὃν λέγω'),
        teach('Before you read', [
          'Jesus speaks to his disciples on the night before he dies. You know almost every pronoun here: ἐγώ, μου, ἐμοί, ὑμεῖς, ὑμῖν, αὐτό, αὐτῷ, οὗτος, ὅν.',
          'Two words do much of the work: ἡ ἄμπελος, “the vine” (a feminine of the second declension, like ὁδός), and τὸ κλῆμα, “the branch”. μένω, “I remain”, comes back again and again.',
        ]),
        textRead('gnt-jn-15-1-11', '1', '5', 'John 15:1–5', {
          intro: 'Read it aloud, then reveal each line. ἐν ἐμοί is “in me”; ἐν ὑμῖν “in you”.',
        }),
        choice('ὁ πατήρ μου ὁ γεωργός ἐστιν. Who is the gardener?', ['my Father', 'I', 'you'], 0, 'ὁ πατήρ μου, “my Father”, is the subject: “my Father is the vinedresser”.', 'ὁ πατήρ μου ὁ γεωργός ἐστιν'),
        choice('ἐγώ εἰμι ἡ ἄμπελος, ὑμεῖς τὰ κλήματα. What is understood with ὑμεῖς τὰ κλήματα?', ['ἐστέ, “you are”', 'ἐσμέν, “we are”', 'nothing'], 0, '“I am the vine, you (are) the branches”: Greek leaves out ἐστέ, as English could.', 'ἐγώ εἰμι ἡ ἄμπελος, ὑμεῖς τὰ κλήματα.'),
        translate('μείνατε ἐν ἐμοί, κἀγὼ ἐν ὑμῖν.', ['Remain in me, and I in you.', 'Abide in me, and I in you.', 'Remain in me and I in you.', 'Abide in me and I in you.'], 'μείνατε is a command, “remain!”; κἀγώ is καὶ ἐγώ run together: “and I (will remain) in you”.'),
        buildGreek('Build the Greek, from verse 5.', 'I am the vine.', ['ἐγώ', 'εἰμι', 'ἡ', 'ἄμπελος'], ['ὑμεῖς', 'ἐστέ']),
      ],
    ),
  ],
};
