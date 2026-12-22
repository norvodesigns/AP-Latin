import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, typed, match, table, ex, textRead, vex, buildGreek, buildEnglish, translate, verse } from '../helpers.ts';

/** Alpha, Unit 2: cases, the article, the second declension and “to be”. */
export const unit: CurriculumUnit = {
  id: 'alpha-2',
  n: 2,
  title: 'The article and the second declension',
  blurb: 'How Greek shows who does what: case endings, the word for “the”, and the verb “to be”. By the end you can read John 1:3–5.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'alpha-2-1',
        title: 'Subjects and the verb “to be”',
        summary: 'The nominative case, the article ὁ, ἡ, τό, and εἰμί, “I am”.',
        minutes: 9,
        objectives: ['Recognise the nominative case', 'Use ὁ, ἡ, τό with nouns', 'Conjugate εἰμί in the present'],
      },
      [
        word('εἰμί', 'I am', 'εἰμί'),
        word('κύριος, -ου, ὁ', 'lord, master; the Lord', 'κύριος'),
        word('Χριστός, -οῦ, ὁ', 'Christ, Anointed One (Messiah)', 'Χριστός'),
        word('κόσμος, -ου, ὁ', 'world, universe; adornment', 'κόσμος', ['cosmos', 'cosmetic']),
      ],
      () => [
        teach('Endings do the work', [
          'In English, word order tells you who does what: *the dog bites the man* and *the man bites the dog* are different sentences. Greek shows it with **endings** instead. The same noun takes a different ending for each job it does in the sentence; each job is a **case**.',
          'There are four cases you will use all the time, plus a fifth for calling someone. This lesson is about the first, the **nominative**: the case of the subject, and of whatever the subject *is* after the verb “to be”.',
          'λόγος, κόσμος, κύριος: the *-ος* ending you have seen on every noun so far is the nominative singular.',
        ], {
          table: table(['Job', 'English'], [
            ['Nominative', 'subject', '*the word* is…'],
            ['Genitive', 'of, possessor', 'the beginning *of the word*'],
            ['Dative', 'to, for, in, with', 'I speak *to the word*'],
            ['Accusative', 'direct object', 'I hear *the word*'],
            ['Vocative', 'calling', '*Lord*, …'],
          ], 'The cases'),
        }),
        teach('The article: “the”', [
          'Greek has a word for “the”, the **article**, and no word for “a”. ὁ λόγος is “the word”; λόγος on its own can be “a word” or just “word”.',
          'Every noun has a **gender**: masculine, feminine or neuter. The article matches it: ὁ for a masculine noun, ἡ for a feminine, τό for a neuter. The gender is grammar, not biology: λόγος is masculine, ἀρχή feminine, ἔργον (“work”) neuter.',
          'That is why a dictionary lists every noun with its article: λόγος, -ου, ὁ tells you λόγος is masculine.',
        ], {
          examples: [ex('ὁ κόσμος', 'the world (masculine)'), ex('ἡ ἀρχή', 'the beginning (feminine)'), ex('τὸ ἔργον', 'the work (neuter)')],
          tip: 'Greek often uses the article with names and with abstract nouns where English doesn’t: ὁ Ἰησοῦς, “Jesus”; ἡ ἀγάπη, “love”.',
        }),
        choice('Which article goes with a feminine noun in the nominative?', ['ὁ', 'ἡ', 'τό'], 1, 'ἡ is the feminine article: ἡ ἀρχή, ἡ ἀγάπη. ὁ is masculine, τό neuter.'),
        choice('What does the entry λόγος, -ου, ὁ tell you about λόγος?', ['It is masculine', 'It is feminine', 'It is plural'], 0, 'The article at the end of the entry gives the gender: ὁ, masculine.'),
        teach('εἰμί, “I am”', [
          'The verb “to be” is irregular in Greek, as in English, and too common to do without. Its present tense:',
          'εἰμί takes a nominative on both sides: ὁ λόγος ἐστὶν ὁ κύριος, “the word is the Lord”. The subject is usually the word with the article.',
        ], {
          table: table(['Singular', 'Plural'], [
            ['1st person', 'εἰμί, I am', 'ἐσμέν, we are'],
            ['2nd person', 'εἶ, you are', 'ἐστέ, you (all) are'],
            ['3rd person', 'ἐστί(ν), he, she, it is', 'εἰσί(ν), they are'],
          ], 'εἰμί, present'),
          examples: [vex('Jn 10:30', 'I and the Father are one.')],
          tip: 'The ν in ἐστίν and εἰσίν is “movable”: it is usually there before a vowel or at the end of a sentence, and may be dropped before a consonant.',
        }),
        choice('What does ἐσμέν mean?', ['you are', 'we are', 'they are'], 1, 'ἐσμέν, “we are”: ἐγὼ καὶ ὁ πατὴρ ἕν ἐσμεν, “I and the Father are one”.'),
        choice('How do you say “they are”?', ['εἰσίν', 'ἐστίν', 'ἐστέ'], 0, 'εἰσί(ν), “they are”. ἐστί(ν) is “he, she, it is”; ἐστέ “you (plural) are”.'),
        typed('Type the Greek for “he is” (or “it is”).', ['ἐστίν', 'ἐστι', 'ἐστί'], 'ἐστί(ν): the movable ν is optional.', undefined, 'Starts ἐσ-.'),
        choice('ὁ θεὸς ἀγάπη ἐστίν (1 John 4:8). What does it mean?', ['God is love.', 'Love is God.', 'God loves.'], 0, 'ὁ θεός has the article, so it is the subject: “God is love”. ἀγάπη, without the article, is what God is.', verse('1Jn 4:8').greek.split('ὅτι ')[1]),
        match('Match each form of εἰμί to its meaning.', [
          ['εἰμί', 'I am'],
          ['εἶ', 'you are'],
          ['ἐστίν', 'he is'],
          ['ἐσμέν', 'we are'],
          ['εἰσίν', 'they are'],
        ]),
        buildGreek('Build the Greek.', 'Christ is Lord.', ['Χριστός', 'ἐστιν', 'κύριος'], ['κόσμος', 'εἰμί'], { anyOrder: true, explain: 'Both nouns are nominative with ἐστιν; Greek word order is free, so any order is right. (Philippians 2:11 has κύριος Ἰησοῦς Χριστός, “Jesus Christ is Lord”.)' }),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'alpha-2-2',
        title: 'Objects: the accusative',
        summary: 'The direct object, its endings τὸν λόγον, τὴν ἀρχήν, τὸ ἔργον, and free word order.',
        minutes: 9,
        objectives: ['Recognise the accusative singular', 'Tell subject from object by the ending', 'Read a sentence in any word order'],
      },
      [
        word('ἔχω', 'I have, hold (ἔχει, he/she has)', 'ἔχω'),
        word('ἀκούω', 'I hear, listen to (ἀκούει, he/she hears)', 'ἀκούω', ['acoustic']),
        word('βλέπω', 'I see, look at (βλέπει, he/she sees)', 'βλέπω'),
        word('ἔργον, -ου, τό', 'work, deed', 'ἔργον', ['energy', 'ergonomic']),
      ],
      () => [
        teach('The accusative: what the verb acts on', [
          'The **direct object** of a verb, the thing it acts on, goes in the **accusative**. For a noun like λόγος, the accusative singular ends in *-ον*, and the article becomes τόν.',
          'Since the endings show who does what, Greek can put the words in any order. ὁ ἄνθρωπος βλέπει τὸν κόσμον, τὸν κόσμον βλέπει ὁ ἄνθρωπος and βλέπει ὁ ἄνθρωπος τὸν κόσμον all mean “the man sees the world”. Put first whatever matters most.',
          'Verbs in this lesson are given in the *he/she* form, ending *-ει*: ἔχει, “he has”; ἀκούει, “she hears”. The next unit teaches the rest.',
        ], {
          table: table(['Masculine', 'Feminine', 'Neuter'], [
            ['Nominative', 'ὁ λόγ|ος', 'ἡ ἀρχ|ή', 'τὸ ἔργ|ον'],
            ['Accusative', 'τὸν λόγ|ον', 'τὴν ἀρχ|ήν', 'τὸ ἔργ|ον'],
          ], 'Nominative and accusative singular'),
          tip: 'A neuter noun looks the same in the nominative and accusative (τὸ ἔργον). Then the sense decides.',
        }),
        choice('In τὸν λόγον ἀκούει ὁ ἄνθρωπος, who is hearing?', ['the word', 'the man', 'Neither: it is a question'], 1, 'ὁ ἄνθρωπος is nominative, the subject; τὸν λόγον is accusative, the object: “The man hears the word.”', 'τὸν λόγον ἀκούει ὁ ἄνθρωπος'),
        choice('Which is the accusative?', ['ὁ κύριος', 'τὸν κύριον', 'κύριε'], 1, 'τὸν κύριον: accusative article τόν and ending *-ον*. κύριε is the vocative, “Lord!”'),
        typed('Make τὸν κόσμον out of ὁ κόσμος. Type the accusative.', ['τὸν κόσμον', 'τον κοσμον'], 'τὸν κόσμον: τόν for ὁ, *-ον* for *-ος*.', undefined, 'Change the article and the ending.'),
        choice('What does ὁ θεὸς βλέπει τὸ ἔργον mean?', ['God sees the work.', 'The work sees God.', 'God works.'], 0, 'ὁ θεός is the subject, τὸ ἔργον the object (a neuter, the same form for both, so the sense decides).', 'ὁ θεὸς βλέπει τὸ ἔργον.'),
        buildGreek('Build the Greek. Any order is right, if the endings are.', 'The man has the word.', ['ὁ', 'ἄνθρωπος', 'ἔχει', 'τὸν', 'λόγον'], ['λόγος', 'ἄνθρωπον'], { anyOrder: true, explain: 'ὁ ἄνθρωπος, nominative, is the subject; τὸν λόγον, accusative, the object.' }),
        buildEnglish('Translate into English.', 'τὸν κύριον βλέπει ὁ κόσμος.', ['The', 'world', 'sees', 'the', 'Lord'], ['Lords', 'see', 'worlds']),
        teach('A word about the vocative', [
          'When you call someone, Greek uses the **vocative**. For nouns like λόγος it ends in *-ε*: κύριε, “Lord!”, which you will meet constantly in the Gospels. Most other vocatives look like the nominative.',
        ], {
          examples: [vex('Jn 11:34')],
        }),
        match('Match the forms to their case.', [
          ['ὁ λόγος', 'nominative'],
          ['τὸν λόγον', 'accusative'],
          ['κύριε', 'vocative'],
        ]),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'alpha-2-3',
        title: '“Of” and “to”: the genitive and dative',
        summary: 'τοῦ λόγου, “of the word”; τῷ λόγῳ, “to the word”; and ἐν with the dative.',
        minutes: 10,
        objectives: ['Recognise the genitive and dative singular', 'Translate the genitive with “of”', 'Use ἐν with the dative'],
      },
      [
        word('υἱός, -οῦ, ὁ', 'son', 'υἱός'),
        word('οὐρανός, -οῦ, ὁ', 'heaven, sky', 'οὐρανός', ['Uranus']),
        word('ἀδελφός, -οῦ, ὁ', 'brother', 'ἀδελφός', ['Philadelphia']),
        word('εὐαγγέλιον, -ου, τό', 'good news, gospel', 'εὐαγγέλιον', ['evangelist']),
      ],
      () => [
        teach('The genitive: “of”', [
          'The **genitive** marks a noun that belongs to, or describes, another: “the son *of God*”, “the gospel *of Jesus Christ*”. Translate it with “of” or with an English *’s*.',
          'The genitive usually follows the noun it describes, and its article comes with it: ὁ υἱὸς τοῦ θεοῦ, “the son of God”.',
        ], {
          examples: [vex('Mk 1:1', 'The beginning of the gospel of Jesus Christ.'), ex('ὁ υἱὸς τοῦ ἀνθρώπου', 'the Son of Man (literally, “of the human being”)')],
        }),
        teach('The dative: “to”, “for”, “in”', [
          'The **dative** marks the person something is given or said *to*, or done *for*, and with ἐν it gives the place *in* which: ἐν τῷ κόσμῳ, “in the world”. Its ending has an iota subscript: *-ῳ*, *-ῃ*.',
          'Here is the whole singular of the second declension. Learn it as a chant, down the column: ὁ λόγος, τοῦ λόγου, τῷ λόγῳ, τὸν λόγον.',
        ], {
          table: table(['Masculine', 'Neuter'], [
            ['Nominative', 'ὁ λόγ|ος', 'τὸ ἔργ|ον'],
            ['Genitive', 'τοῦ λόγ|ου', 'τοῦ ἔργ|ου'],
            ['Dative', 'τῷ λόγ|ῳ', 'τῷ ἔργ|ῳ'],
            ['Accusative', 'τὸν λόγ|ον', 'τὸ ἔργ|ον'],
            ['Vocative', 'λόγ|ε', 'ἔργ|ον'],
          ], 'The second declension, singular'),
          tip: 'Look for the iota subscript: -ῳ is dative. -ου is genitive (and never dative).',
        }),
        choice('What case is τοῦ θεοῦ?', ['genitive', 'dative', 'accusative'], 0, 'τοῦ θεοῦ, “of God”: article τοῦ, ending *-ου*.', 'τοῦ θεοῦ'),
        choice('What does ἐν τῷ οὐρανῷ mean?', ['of heaven', 'in heaven', 'to heaven'], 1, 'ἐν with the dative gives the place: “in heaven”. Matthew 6:9 begins Πάτερ ἡμῶν ὁ ἐν τοῖς οὐρανοῖς, “Our Father, who is in the heavens”.', 'ἐν τῷ οὐρανῷ'),
        choice('ὁ ἀδελφὸς τοῦ κυρίου means…', ['the brother of the Lord', 'the Lord’s brothers', 'the Lord of the brother'], 0, 'ὁ ἀδελφός, nominative, is the main noun; τοῦ κυρίου, genitive, says whose: “the brother of the Lord”, as Paul calls James in Galatians 1:19.', 'ὁ ἀδελφὸς τοῦ κυρίου'),
        typed('Type the dative of ὁ κόσμος.', ['τῷ κόσμῳ', 'τω κοσμω'], 'τῷ κόσμῳ. Typing without the iota subscript is fine here; in the book, it is always written.', undefined, 'τ- then -ῳ.'),
        match('Match each phrase to its meaning.', [
          ['ὁ υἱός', 'the son (subject)'],
          ['τοῦ υἱοῦ', 'of the son'],
          ['τῷ υἱῷ', 'to the son'],
          ['τὸν υἱόν', 'the son (object)'],
        ]),
        translate('ὁ υἱὸς τοῦ θεοῦ', ['the Son of God', "God's Son", 'the son of God']),
        buildGreek('Build the Greek.', 'in the world', ['ἐν', 'τῷ', 'κόσμῳ'], ['τοῦ', 'κόσμου', 'τὸν']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'alpha-2-4',
        title: 'Plurals, and reading John 1:3–5',
        summary: 'The plural of the second declension and of the article, then the next verses of John.',
        minutes: 11,
        objectives: ['Recognise the second declension plural', 'Know the whole article', 'Read John 1:3–5 with help'],
      },
      [
        word('τέκνον, -ου, τό', 'child', 'τέκνον'),
        word('δοῦλος, -ου, ὁ', 'slave, servant', 'δοῦλος'),
        word('νόμος, -ου, ὁ', 'law; the Law (of Moses)', 'νόμος', ['economy', 'autonomy']),
        word('ζωή, -ῆς, ἡ', 'life', 'ζωή', ['zoology']),
        word('φῶς, φωτός, τό', 'light', 'φῶς', ['photograph']),
      ],
      () => [
        teach('The plural', [
          'The plural has its own endings. The nominative is *-οι* for masculine nouns and *-α* for neuters; the genitive is always *-ων*.',
        ], {
          table: table(['Masculine', 'Neuter'], [
            ['Nominative', 'οἱ λόγ|οι', 'τὰ ἔργ|α'],
            ['Genitive', 'τῶν λόγ|ων', 'τῶν ἔργ|ων'],
            ['Dative', 'τοῖς λόγ|οις', 'τοῖς ἔργ|οις'],
            ['Accusative', 'τοὺς λόγ|ους', 'τὰ ἔργ|α'],
          ], 'The second declension, plural'),
          tip: 'A neuter plural subject usually takes a singular verb: τὰ ἔργα ἐστίν, “the works are”. The Greeks thought of “the works” as one collection.',
        }),
        teach('The whole article', [
          'Here is the article in full. You have seen the masculine and neuter; the feminine follows the endings of ἀρχή, which the next unit teaches. Many of the forms are the commonest words in the New Testament, so it is worth knowing them cold.',
        ], {
          table: table(['Masc.', 'Fem.', 'Neut.'], [
            ['Nom. sg.', 'ὁ', 'ἡ', 'τό'],
            ['Gen. sg.', 'τοῦ', 'τῆς', 'τοῦ'],
            ['Dat. sg.', 'τῷ', 'τῇ', 'τῷ'],
            ['Acc. sg.', 'τόν', 'τήν', 'τό'],
            ['Nom. pl.', 'οἱ', 'αἱ', 'τά'],
            ['Gen. pl.', 'τῶν', 'τῶν', 'τῶν'],
            ['Dat. pl.', 'τοῖς', 'ταῖς', 'τοῖς'],
            ['Acc. pl.', 'τούς', 'τάς', 'τά'],
          ], 'The article'),
        }),
        choice('What is τοὺς δούλους?', ['nominative plural', 'accusative plural', 'genitive plural'], 1, 'τοὺς δούλους: the article τούς and ending *-ους* are accusative plural, “the slaves” as an object.', 'τοὺς δούλους'),
        choice('τὰ τέκνα τοῦ θεοῦ means…', ['the children of God', 'the child of God', 'the children of the gods'], 0, 'τὰ τέκνα is neuter plural, “the children”; τοῦ θεοῦ, genitive singular, “of God”. John 1:12 promises the right to become τέκνα θεοῦ.', 'τὰ τέκνα τοῦ θεοῦ'),
        choice('Which form is genitive plural?', ['τῶν λόγων', 'τοῖς λόγοις', 'οἱ λόγοι'], 0, '*-ων* is the genitive plural in every declension, and τῶν is the article for all three genders.'),
        match('Match each plural form to its case.', [
          ['οἱ υἱοί', 'nominative'],
          ['τῶν υἱῶν', 'genitive'],
          ['τοῖς υἱοῖς', 'dative'],
          ['τοὺς υἱούς', 'accusative'],
        ]),
        typed('Type the nominative plural of ὁ ἀδελφός (“the brothers”).', ['οἱ ἀδελφοί', 'οι αδελφοι'], 'οἱ ἀδελφοί: article οἱ, ending *-οι*. Paul addresses his readers as ἀδελφοί, “brothers (and sisters)”, again and again.', undefined, 'The article is οἱ.'),
        textRead('gnt-jn-1-1-18', '3', '5', 'John 1:3–5', {
          intro: 'The prologue goes on. Look for ἡ ζωή, “the life”, and τὸ φῶς, “the light”, and for the cases: ἐν αὐτῷ is “in him”, dative.',
        }),
        choice('ἡ ζωὴ ἦν τὸ φῶς τῶν ἀνθρώπων (John 1:4). What is τῶν ἀνθρώπων?', ['“of men, of people”', '“to people”', '“the people”, the subject'], 0, 'τῶν ἀνθρώπων is genitive plural: “the life was the light *of people*”.', 'ἡ ζωὴ ἦν τὸ φῶς τῶν ἀνθρώπων'),
        choice('In καὶ τὸ φῶς ἐν τῇ σκοτίᾳ φαίνει (John 1:5), what is the subject of φαίνει, “shines”?', ['τὸ φῶς', 'τῇ σκοτίᾳ'], 0, 'τῇ σκοτίᾳ is dative after ἐν: “in the darkness”. The light shines.', 'καὶ τὸ φῶς ἐν τῇ σκοτίᾳ φαίνει'),
      ],
    ),
  ],
};
