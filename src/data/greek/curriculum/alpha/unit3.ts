import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, typed, match, table, ex, vex, verse, verseRead, buildGreek, buildEnglish, translate } from '../helpers.ts';

/** Alpha, Unit 3: the present active verb and the first declension. */
export const unit: CurriculumUnit = {
  id: 'alpha-3',
  n: 3,
  title: 'Verbs and the first declension',
  blurb: 'The present tense, where the ending is the subject, and the feminine nouns of the first declension. The unit ends with Jesus’ answer to Thomas: “I am the way and the truth and the life.”',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'alpha-3-1',
        title: 'The present tense: I loose, you loose',
        summary: 'The six endings of the present active, and why Greek seldom needs “I” or “they”.',
        minutes: 10,
        objectives: ['Conjugate a verb in the present active indicative', 'Find the subject in the ending', 'Translate the present as “I do” or “I am doing”'],
      },
      [
        word('λέγω', 'I say, speak', 'λέγω'),
        word('γινώσκω', 'I know, come to know', 'γινώσκω', ['agnostic', 'diagnosis']),
        word('πιστεύω', 'I believe, trust (+ dative or εἰς)', 'πιστεύω'),
        word('γράφω', 'I write', 'γράφω', ['graphic', 'autograph']),
      ],
      () => [
        teach('The ending is the subject', [
          'A Greek verb changes its ending for the person doing it: I, you, he or she, we, you all, they. Because the ending says who, Greek usually leaves out the pronoun. λέγω is “I say”; λέγει, “he says” or “she says”; λέγουσιν, “they say”.',
          'Grammars use λύω, “I loose, untie, destroy”, for the model verb because it never changes its stem. Learn its present endings; every regular verb has them.',
        ], {
          table: table(['Singular', 'Plural'], [
            ['1st', 'λύ|ω, I loose', 'λύ|ομεν, we loose'],
            ['2nd', 'λύ|εις, you loose', 'λύ|ετε, you (all) loose'],
            ['3rd', 'λύ|ει, he, she, it looses', 'λύ|ουσι(ν), they loose'],
          ], 'Present active indicative'),
          tip: 'Say the endings down the columns until they run together: -ω, -εις, -ει, -ομεν, -ετε, -ουσι.',
        }),
        teach('Doing or is doing', [
          'The Greek present covers both English presents: πιστεύω is “I believe” and “I am believing”. Choose whichever sounds natural.',
          'The dictionary form of a verb is the first person singular, λύω, “I loose”, not the English infinitive “to loose”.',
        ], {
          examples: [vex('Jn 9:25', undefined, 'The man born blind: βλέπω, “I see”, is present.'), ex('γινώσκομεν', 'we know, we are coming to know')],
        }),
        choice('What does λέγετε mean?', ['we say', 'you (all) say', 'they say'], 1, 'The ending *-ετε* is “you” plural: λέγετε, “you all say”.', 'λέγετε'),
        choice('What does γράφουσιν mean?', ['they write', 'he writes', 'we write'], 0, '*-ουσι(ν)* is “they”: γράφουσιν, “they write”.', 'γράφουσιν'),
        typed('Type the Greek for “we believe”.', ['πιστεύομεν', 'πιστευομεν'], 'πιστεύ- + *-ομεν*: πιστεύομεν.', undefined, 'The “we” ending is -ομεν.'),
        typed('Type the Greek for “you (one person) know”.', ['γινώσκεις', 'γινωσκεις'], 'γινώσκ- + *-εις*: γινώσκεις.', undefined, 'The “you” singular ending is -εις.'),
        match('Match each form to its subject.', [
          ['λύω', 'I'],
          ['λύεις', 'you (one)'],
          ['λύει', 'he, she'],
          ['λύομεν', 'we'],
          ['λύετε', 'you (all)'],
          ['λύουσιν', 'they'],
        ]),
        buildGreek('Build the Greek.', 'The brothers know the law.', ['οἱ', 'ἀδελφοὶ', 'γινώσκουσιν', 'τὸν', 'νόμον'], ['γινώσκει', 'νόμος'], { anyOrder: true, explain: 'οἱ ἀδελφοί, plural subject, so the verb is plural: γινώσκουσιν. τὸν νόμον is the object.' }),
        translate('ὁ μαθητὴς γράφει τὸν λόγον.', ['The disciple writes the word.', 'The disciple is writing the word.', 'The disciple writes the message.']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'alpha-3-2',
        title: 'The first declension: ἀρχή, ἡμέρα, δόξα',
        summary: 'The feminine nouns in -η and -α, which give the feminine article its endings.',
        minutes: 10,
        objectives: ['Decline first-declension feminine nouns', 'Tell the three patterns apart', 'Read the feminine article'],
      },
      [
        word('ἡμέρα, -ας, ἡ', 'day', 'ἡμέρα', ['ephemeral']),
        word('ἀγάπη, -ης, ἡ', 'love', 'ἀγάπη'),
        word('δόξα, -ης, ἡ', 'glory, honour; opinion', 'δόξα', ['doxology', 'orthodox']),
        word('καρδία, -ας, ἡ', 'heart', 'καρδία', ['cardiac']),
        word('ἀλήθεια, -ας, ἡ', 'truth', 'ἀλήθεια'),
      ],
      () => [
        teach('Nouns in -η and -α', [
          'The **first declension** is mostly feminine nouns ending in *-η* or *-α*. Its endings are the endings of the feminine article: ἡ ἀρχή, τῆς ἀρχῆς, τῇ ἀρχῇ, τὴν ἀρχήν.',
          'There are three patterns, which differ only in the singular. After ε, ι or ρ the vowel is *α* throughout (ἡμέρα, ἡμέρας). Nouns like δόξα have *α* in the nominative and accusative but *η* in the genitive and dative. All three have the same plural.',
        ], {
          table: table(['ἀρχή', 'ἡμέρα', 'δόξα'], [
            ['Nom. sg.', 'ἀρχ|ή', 'ἡμέρ|α', 'δόξ|α'],
            ['Gen. sg.', 'ἀρχ|ῆς', 'ἡμέρ|ας', 'δόξ|ης'],
            ['Dat. sg.', 'ἀρχ|ῇ', 'ἡμέρ|ᾳ', 'δόξ|ῃ'],
            ['Acc. sg.', 'ἀρχ|ήν', 'ἡμέρ|αν', 'δόξ|αν'],
            ['Nom. pl.', 'ἀρχ|αί', 'ἡμέρ|αι', 'δόξ|αι'],
            ['Gen. pl.', 'ἀρχ|ῶν', 'ἡμερ|ῶν', 'δοξ|ῶν'],
            ['Dat. pl.', 'ἀρχ|αῖς', 'ἡμέρ|αις', 'δόξ|αις'],
            ['Acc. pl.', 'ἀρχ|άς', 'ἡμέρ|ας', 'δόξ|ας'],
          ], 'The first declension'),
          tip: 'ἡμέρας can be genitive singular or accusative plural. The article settles it: τῆς ἡμέρας, “of the day”; τὰς ἡμέρας, “the days”.',
        }),
        choice('What case is τῇ καρδίᾳ?', ['genitive', 'dative', 'accusative'], 1, 'The iota subscript under the ending (and under the article) marks the dative: “in the heart”, “to the heart”.', 'τῇ καρδίᾳ'),
        choice('Which is the genitive singular of δόξα?', ['δόξας', 'δόξης', 'δόξῃ'], 1, 'Nouns like δόξα switch to *η* in the genitive and dative: δόξης, δόξῃ.'),
        choice('τὴν ἀλήθειαν is…', ['accusative singular', 'nominative plural', 'genitive singular'], 0, 'τήν and *-αν*: accusative singular, “the truth” as an object. John 8:32: γνώσεσθε τὴν ἀλήθειαν, “you will know the truth”.', 'τὴν ἀλήθειαν'),
        typed('Type the nominative plural of ἡ ἡμέρα, with its article.', ['αἱ ἡμέραι', 'αι ημεραι'], 'αἱ ἡμέραι, “the days”. Every first-declension plural has *-αι*.', undefined, 'The article is αἱ.'),
        match('Match each phrase to its meaning.', [
          ['ἡ ἀγάπη τοῦ θεοῦ', 'the love of God'],
          ['ἐν τῇ καρδίᾳ', 'in the heart'],
          ['τῆς δόξης', 'of the glory'],
          ['τὰς ἡμέρας', 'the days (object)'],
        ]),
        choice('ἡ ἀγάπη τοῦ θεοῦ ἐν τῇ καρδίᾳ ἐστίν. Which word is in the dative?', ['ἀγάπη', 'θεοῦ', 'καρδίᾳ'], 2, 'ἐν takes the dative: ἐν τῇ καρδίᾳ, “in the heart”. ἀγάπη is the subject, θεοῦ genitive.'),
        buildEnglish('Translate into English.', 'γινώσκομεν τὴν ἀλήθειαν.', ['We', 'know', 'the', 'truth'], ['They', 'knows', 'truths']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'alpha-3-3',
        title: 'Disciples, prophets, and small words',
        summary: 'Masculine nouns of the first declension, “not”, and the little words that join sentences.',
        minutes: 10,
        objectives: ['Decline μαθητής and προφήτης', 'Use οὐ, οὐκ, οὐχ', 'Read δέ, γάρ, ἀλλά and ὅτι'],
      },
      [
        word('μαθητής, -οῦ, ὁ', 'disciple, pupil', 'μαθητής', ['mathematics']),
        word('προφήτης, -ου, ὁ', 'prophet', 'προφήτης'),
        word('δέ', 'but, and (second word in its clause)', 'δέ'),
        word('γάρ', 'for, because (second word)', 'γάρ'),
        word('ἀλλά', 'but, rather', 'ἀλλά'),
        word('ὅτι', 'that; because', 'ὅτι'),
      ],
      () => [
        teach('Masculine nouns of the first declension', [
          'A few first-declension nouns are masculine, and they end in *-ης*. They take the feminine endings except in the nominative (*-ης*) and genitive singular (*-ου*, like λόγου). Their article, of course, is masculine.',
        ], {
          table: table(['Singular', 'Plural'], [
            ['Nominative', 'ὁ μαθητ|ής', 'οἱ μαθητ|αί'],
            ['Genitive', 'τοῦ μαθητ|οῦ', 'τῶν μαθητ|ῶν'],
            ['Dative', 'τῷ μαθητ|ῇ', 'τοῖς μαθητ|αῖς'],
            ['Accusative', 'τὸν μαθητ|ήν', 'τοὺς μαθητ|άς'],
          ], 'μαθητής, disciple'),
        }),
        choice('οἱ μαθηταὶ ἀκούουσιν τὸν λόγον. Who is listening?', ['the disciples', 'the disciple', 'the word'], 0, 'οἱ μαθηταί, nominative plural, with the plural verb ἀκούουσιν: “the disciples hear the word”.', 'οἱ μαθηταὶ ἀκούουσιν τὸν λόγον.'),
        choice('τοῦ προφήτου is…', ['genitive singular', 'nominative singular', 'dative plural'], 0, 'Masculines of the first declension borrow *-ου* for the genitive singular: τοῦ προφήτου, “of the prophet”.', 'τοῦ προφήτου'),
        teach('“Not”', [
          'Greek has three spellings of “not”: οὐ before a consonant, οὐκ before a smooth breathing, οὐχ before a rough breathing. They are one word; the sound of the next word decides.',
          'οὐ negates statements of fact. Its partner μή, which you will meet with other moods, means “not” too.',
        ], {
          examples: [ex('οὐ γινώσκω', 'I do not know'), ex('οὐκ ἔστιν', 'he is not, there is not'), ex('οὐχ ὁ Χριστός', 'not the Christ')],
        }),
        choice('Which form of “not” goes before ἔχω?', ['οὐ', 'οὐκ', 'οὐχ'], 1, 'ἔχω has a smooth breathing, so οὐκ: οὐκ ἔχω, “I do not have”.'),
        teach('Words that join sentences', [
          'Greek joins almost every sentence to the one before it. καί, “and”, you know. δέ (“and, but”) and γάρ (“for”) are **postpositive**: they never come first in their clause, but second. ὁ δὲ Ἰησοῦς λέγει is “*but* Jesus says”, not “Jesus but says”.',
          'ἀλλά is a strong “but”, “rather”: οὐ… ἀλλά…, “not… but…”. ὅτι is “that” after verbs of saying and knowing, and “because” elsewhere.',
        ], {
          examples: [vex('Jn 3:17', undefined), ex('γινώσκομεν ὅτι…', 'we know that…')],
          tip: 'Translate δέ as “and” when the sentence goes on, “but” when it turns. Often it just marks a new sentence and needs no English word at all.',
        }),
        choice('In ὁ δὲ μαθητὴς λέγει, what does δέ mean?', ['the', 'but / and', 'not'], 1, 'δέ, “but” or “and”, always sits second in its clause, here between the article and its noun.', 'ὁ δὲ μαθητὴς λέγει'),
        choice('What does ὅτι mean in γινώσκομεν ὅτι ὁ θεὸς ἀγάπη ἐστίν?', ['because', 'that', 'but'], 1, 'After a verb of knowing, ὅτι is “that”: “we know *that* God is love”.', 'γινώσκομεν ὅτι ὁ θεὸς ἀγάπη ἐστίν'),
        match('Match each word to its meaning.', [
          ['δέ', 'and, but'],
          ['γάρ', 'for'],
          ['ἀλλά', 'rather, but'],
          ['ὅτι', 'that, because'],
          ['οὐκ', 'not'],
        ]),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'alpha-3-4',
        title: 'Reading: “I am the way”',
        summary: 'Thomas asks the way; Jesus answers. John 14:5–6, read with what you know.',
        minutes: 10,
        objectives: ['Read John 14:5–6', 'Find subjects, objects and verbs in a real passage', 'Use the vocative and the question mark'],
      },
      [
        word('ὁδός, -οῦ, ἡ', 'way, road, journey (feminine!)', 'ὁδός', ['exodus', 'method']),
        word('πατήρ, πατρός, ὁ', 'father', 'πατήρ', ['patriarch', 'paternal']),
        word('ἔρχομαι', 'I come, go', 'ἔρχομαι'),
        word('Ἰησοῦς, -οῦ, ὁ', 'Jesus', 'Ἰησοῦς'),
      ],
      () => [
        teach('Before you read', [
          'Thomas, the disciple who doubts, speaks first. Notice Κύριε, the vocative, and the question mark, which looks like a semicolon.',
          'Jesus answers with three nouns in the nominative after εἰμί, each with the article. ἡ ὁδός is a feminine noun of the second declension: there are a few, and the article gives them away.',
          'ἔρχεται is “he comes”. It has a different ending (*-εται*) because ἔρχομαι is a middle verb, which Unit 6 explains; for now, learn ἔρχεται, “comes”, and ἔρχομαι, “I come”.',
        ]),
        verseRead('Jn 14:5-6', 'John 14:5–6', {
          intro: 'Read it aloud, then reveal each line. Glosses in the margin.',
        }),
        choice('Κύριε, οὐκ οἴδαμεν ποῦ ὑπάγεις. What does Thomas call Jesus?', ['Lord', 'Teacher', 'Christ'], 0, 'Κύριε is the vocative of κύριος: “Lord”.', 'Κύριε, οὐκ οἴδαμεν ποῦ ὑπάγεις·'),
        choice('Ἐγώ εἰμι ἡ ὁδὸς καὶ ἡ ἀλήθεια καὶ ἡ ζωή. What case are ὁδός, ἀλήθεια and ζωή?', ['nominative', 'accusative', 'genitive'], 0, 'After εἰμί, “I am”, what the subject is goes in the nominative.', 'Ἐγώ εἰμι ἡ ὁδὸς καὶ ἡ ἀλήθεια καὶ ἡ ζωή·'),
        choice('οὐδεὶς ἔρχεται πρὸς τὸν πατέρα. Where does no one come?', ['to the Father', 'from the Father', 'with the Father'], 0, 'πρός with the accusative is “to, toward”: πρὸς τὸν πατέρα, “to the Father”. τὸν πατέρα is the accusative of πατήρ.', 'οὐδεὶς ἔρχεται πρὸς τὸν πατέρα'),
        translate('Ἐγώ εἰμι ἡ ὁδὸς καὶ ἡ ἀλήθεια καὶ ἡ ζωή.', ['I am the way and the truth and the life.', 'I am the way, the truth and the life.', 'I am the way, the truth, and the life.']),
        buildGreek('Build the Greek, from the verse.', 'the way and the truth', ['ἡ', 'ὁδὸς', 'καὶ', 'ἡ', 'ἀλήθεια'], ['ὁ', 'τήν', 'ἀλήθειαν']),
        match('Match the Greek from John 14:6 to the English.', [
          ['ἡ ὁδός', 'the way'],
          ['ἡ ἀλήθεια', 'the truth'],
          ['ἡ ζωή', 'the life'],
          ['πρὸς τὸν πατέρα', 'to the Father'],
        ]),
      ],
    ),
  ],
};
