import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, typed, match, table, ex, vex, textRead, buildGreek, buildEnglish, translate } from '../helpers.ts';

/** Alpha, Unit 4: adjectives and prepositions. */
export const unit: CurriculumUnit = {
  id: 'alpha-4',
  n: 4,
  title: 'Adjectives and prepositions',
  blurb: 'Words that describe, and the small words of place and relation (in, into, out of, through, with), which Greek uses everywhere. The unit ends with the Beatitudes.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'alpha-4-1',
        title: 'Good, holy, faithful: adjectives',
        summary: 'Adjectives agree with their nouns, and where the article stands changes the meaning.',
        minutes: 10,
        objectives: ['Decline ἀγαθός, -ή, -όν', 'Make an adjective agree with its noun', 'Tell “the good word” from “the word is good”'],
      },
      [
        word('ἀγαθός, -ή, -όν', 'good', 'ἀγαθός', ['Agatha']),
        word('καλός, -ή, -όν', 'good, beautiful, noble', 'καλός', ['calligraphy', 'kaleidoscope']),
        word('πιστός, -ή, -όν', 'faithful, trustworthy; believing', 'πιστός'),
        word('ἅγιος, -ία, -ον', 'holy; οἱ ἅγιοι, the saints', 'ἅγιος', ['hagiography']),
        word('νεκρός, -ά, -όν', 'dead; a dead body', 'νεκρός', ['necropolis']),
      ],
      () => [
        teach('Adjectives agree', [
          'A Greek adjective has a masculine, a feminine and a neuter, and takes the gender, number and case of the noun it describes. The masculine and neuter go like λόγος and ἔργον; the feminine like ἀρχή (or ἡμέρα, after ε, ι, ρ).',
          'So a dictionary lists three forms: ἀγαθός, -ή, -όν. ἅγιος, -ία, -ον has *α* in the feminine because of the ι before it.',
        ], {
          table: table(['Masc.', 'Fem.', 'Neut.'], [
            ['Nom. sg.', 'ἀγαθ|ός', 'ἀγαθ|ή', 'ἀγαθ|όν'],
            ['Gen. sg.', 'ἀγαθ|οῦ', 'ἀγαθ|ῆς', 'ἀγαθ|οῦ'],
            ['Dat. sg.', 'ἀγαθ|ῷ', 'ἀγαθ|ῇ', 'ἀγαθ|ῷ'],
            ['Acc. sg.', 'ἀγαθ|όν', 'ἀγαθ|ήν', 'ἀγαθ|όν'],
            ['Nom. pl.', 'ἀγαθ|οί', 'ἀγαθ|αί', 'ἀγαθ|ά'],
            ['Gen. pl.', 'ἀγαθ|ῶν', 'ἀγαθ|ῶν', 'ἀγαθ|ῶν'],
            ['Dat. pl.', 'ἀγαθ|οῖς', 'ἀγαθ|αῖς', 'ἀγαθ|οῖς'],
            ['Acc. pl.', 'ἀγαθ|ούς', 'ἀγαθ|άς', 'ἀγαθ|ά'],
          ], 'ἀγαθός, good'),
        }),
        teach('Where the article stands', [
          'When the adjective comes **inside** the article, it describes: ὁ ἀγαθὸς λόγος or ὁ λόγος ὁ ἀγαθός, “the good word”. This is the **attributive** position.',
          'When it stands **outside** the article, it says something about the noun, with “is” understood: ἀγαθὸς ὁ λόγος or ὁ λόγος ἀγαθός, “the word is good”. This is the **predicate** position.',
          'An adjective can also stand alone with the article, as a noun: ὁ ἀγαθός, “the good man”; οἱ νεκροί, “the dead”; τὸ ἀγαθόν, “the good, what is good”.',
        ], {
          examples: [vex('Jn 10:11'), ex('ὁ λόγος ἀγαθός', 'the word is good (predicate)'), ex('οἱ ἅγιοι', 'the holy ones, the saints')],
        }),
        choice('What does ὁ πιστὸς δοῦλος mean?', ['the faithful slave', 'the slave is faithful', 'the faithful one’s slave'], 0, 'πιστός sits between the article and the noun, the attributive position: “the faithful slave”.', 'ὁ πιστὸς δοῦλος'),
        choice('What does πιστὸς ὁ λόγος mean?', ['the faithful word', 'the word is faithful', 'faith is the word'], 1, 'πιστός stands outside the article: predicate position, “the word is faithful”, a phrase from the letters to Timothy (1 Timothy 1:15).', 'πιστὸς ὁ λόγος'),
        choice('Which form of καλός goes with ἡ καρδία?', ['καλός', 'καλή', 'καλόν'], 1, 'καρδία is feminine nominative singular, so καλή: ἡ καλὴ καρδία.'),
        typed('Make ἀγαθός agree with τὰ ἔργα: type the adjective.', ['ἀγαθά', 'αγαθα'], 'τὰ ἔργα is neuter plural, so ἀγαθά: τὰ ἀγαθὰ ἔργα, “the good works”.', undefined, 'Neuter plural ends in -α.'),
        match('Match each phrase to its meaning.', [
          ['ὁ ἅγιος λόγος', 'the holy word'],
          ['ἅγιος ὁ λόγος', 'the word is holy'],
          ['οἱ ἅγιοι', 'the saints'],
          ['οἱ νεκροί', 'the dead'],
        ]),
        buildGreek('Build the Greek, with the adjective in the attributive position.', 'the good works', ['τὰ', 'ἀγαθὰ', 'ἔργα'], ['ἀγαθοί', 'ἔργον']),
        translate('ὁ θεὸς πιστός ἐστιν.', ['God is faithful.', 'God is trustworthy.']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'alpha-4-2',
        title: 'In, into, out of: prepositions of place',
        summary: 'ἐν, εἰς, ἐκ, ἀπό, σύν: each takes one case.',
        minutes: 9,
        objectives: ['Use the prepositions that take one case', 'Tell “in” from “into”', 'Spot elided and changed forms (ἐξ, ἀπ’)'],
      },
      [
        word('εἰς', 'into, to; for (+ accusative)', 'εἰς'),
        word('ἐκ, ἐξ', 'out of, from (+ genitive)', 'ἐκ', ['exodus', 'eclipse']),
        word('ἀπό', 'from, away from (+ genitive)', 'ἀπό', ['apostle', 'apocalypse']),
        word('σύν', 'with, together with (+ dative)', 'σύν', ['synagogue', 'synthesis']),
        word('οἶκος, -ου, ὁ', 'house, household', 'οἶκος', ['economy', 'ecumenical']),
      ],
      () => [
        teach('Each preposition takes a case', [
          'A preposition takes a noun in a particular case, and the case tells you how to read it. These four take one case each, and with ἐν, which you know, they cover place: where something is (dative), where it goes (accusative), where it comes from (genitive).',
        ], {
          table: table(['Case', 'Meaning'], [
            ['ἐν', 'dative', 'in, on, among'],
            ['εἰς', 'accusative', 'into, to; for, so as to'],
            ['ἐκ (ἐξ)', 'genitive', 'out of, from'],
            ['ἀπό', 'genitive', 'from, away from'],
            ['σύν', 'dative', 'with'],
          ], 'Prepositions with one case'),
          tip: 'Place where: dative. Motion toward: accusative. Motion away: genitive. It holds for most prepositions.',
        }),
        teach('Small changes of spelling', [
          'ἐκ becomes ἐξ before a vowel: ἐξ οὐρανοῦ, “from heaven”. A preposition ending in a vowel often drops it before another vowel, marked with an apostrophe: ἀπ’ ἀρχῆς, “from the beginning”; δι’ αὐτοῦ, “through him”. This is **elision**.',
        ], {
          examples: [vex('Jn 3:17'), ex('ἐκ τοῦ κόσμου', 'out of the world'), ex('ἀπ’ ἀρχῆς', 'from the beginning')],
        }),
        choice('What does εἰς τὸν κόσμον mean?', ['in the world', 'into the world', 'from the world'], 1, 'εἰς with the accusative is motion into: “into the world”. In the world would be ἐν τῷ κόσμῳ.', 'εἰς τὸν κόσμον'),
        choice('Which case follows ἐκ?', ['genitive', 'dative', 'accusative'], 0, 'ἐκ, “out of”, takes the genitive: ἐκ τοῦ οὐρανοῦ.'),
        choice('ἀπὸ τῆς ἀγάπης τοῦ θεοῦ (Romans 8:39) means…', ['from the love of God', 'into the love of God', 'with the love of God'], 0, 'ἀπό with the genitive, “from”. Paul says nothing can separate us *from the love of God*.', 'ἀπὸ τῆς ἀγάπης τοῦ θεοῦ'),
        choice('Why ἐξ and not ἐκ in ἐξ οὐρανοῦ?', ['οὐρανοῦ begins with a vowel', 'οὐρανοῦ is plural', 'ἐξ is the dative'], 0, 'ἐκ becomes ἐξ before a vowel. It is the same word, “out of, from”.'),
        typed('Type the Greek for “into the heart”.', ['εἰς τὴν καρδίαν', 'εις την καρδιαν'], 'εἰς takes the accusative: εἰς τὴν καρδίαν.', undefined, 'εἰς + accusative.'),
        match('Match each phrase to its meaning.', [
          ['ἐν τῷ οἴκῳ', 'in the house'],
          ['εἰς τὸν οἶκον', 'into the house'],
          ['ἐκ τοῦ οἴκου', 'out of the house'],
          ['σὺν τοῖς μαθηταῖς', 'with the disciples'],
        ]),
        buildGreek('Build the Greek.', 'The disciples come out of the house.', ['οἱ', 'μαθηταὶ', 'ἔρχονται', 'ἐκ', 'τοῦ', 'οἴκου'], ['εἰς', 'οἶκον'], { anyOrder: true, explain: 'ἐκ takes the genitive, τοῦ οἴκου. ἔρχονται is “they come”, the plural of ἔρχεται.' }),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'alpha-4-3',
        title: 'Through, with, after: two-case prepositions',
        summary: 'διά, μετά, κατά, περί, ὑπό, πρός: the case changes the meaning.',
        minutes: 10,
        objectives: ['Translate prepositions that take two cases', 'Read elided forms like μετ’ and μεθ’', 'Use the case to choose the meaning'],
      },
      [
        word('διά', 'through (+ gen.); because of (+ acc.)', 'διά', ['diameter', 'dialogue']),
        word('μετά', 'with (+ gen.); after (+ acc.)', 'μετά', ['metamorphosis']),
        word('κατά', 'against, down from (+ gen.); according to (+ acc.)', 'κατά', ['catalogue', 'catastrophe']),
        word('περί', 'about, concerning (+ gen.); around (+ acc.)', 'περί', ['perimeter', 'periscope']),
        word('ὑπό', 'by (+ gen.); under (+ acc.)', 'ὑπό', ['hypodermic', 'hypothesis']),
      ],
      () => [
        teach('One preposition, two meanings', [
          'Some prepositions take two cases, and mean something different with each. Learn them in pairs. The genitive and accusative are the usual two.',
        ], {
          table: table(['+ genitive', '+ accusative'], [
            ['διά', 'through', 'because of, on account of'],
            ['μετά', 'with', 'after'],
            ['κατά', 'against, down from', 'according to, throughout'],
            ['περί', 'about, concerning', 'around'],
            ['ὑπό', 'by (the doer)', 'under'],
            ['πρός', '(rare)', 'to, toward; with'],
          ], 'Prepositions with two cases'),
          tip: 'ὑπό with the genitive gives the person who does something to the subject: “by”. You will need it with passive verbs.',
        }),
        teach('Elision again', [
          'Before a vowel these prepositions drop their last vowel: δι’, μετ’, κατ’, ὑπ’. Before a rough breathing, the consonant changes too: μεθ’ ἡμῶν, “with us”; καθ’ ἡμέραν, “daily, day by day”; ὑφ’ ὑμῶν, “by you”. περί and πρό never elide.',
        ], {
          examples: [ex('μετὰ τῶν μαθητῶν', 'with the disciples'), ex('μετὰ ταῦτα', 'after these things'), ex('καθ’ ἡμέραν', 'day by day'), vex('Mt 1:23', undefined, 'μεθ’ ἡμῶν: “with us”, μετά elided before the rough breathing of ἡμῶν.')],
        }),
        choice('What does μετὰ τῶν μαθητῶν mean?', ['after the disciples', 'with the disciples', 'about the disciples'], 1, 'μετά with the genitive is “with”. With the accusative it would be “after”.', 'μετὰ τῶν μαθητῶν'),
        choice('What does διὰ τὸν λόγον mean?', ['through the word', 'because of the word', 'about the word'], 1, 'διά with the accusative: “because of”. Through the word would be διὰ τοῦ λόγου.', 'διὰ τὸν λόγον'),
        choice('κατὰ τὸν νόμον means…', ['against the law', 'according to the law', 'under the law'], 1, 'κατά with the accusative: “according to”. Against the law would be κατὰ τοῦ νόμου.', 'κατὰ τὸν νόμον'),
        choice('περὶ τοῦ φωτός (John 1:7) means…', ['around the light', 'about the light', 'through the light'], 1, 'περί with the genitive: “about, concerning”. John came to bear witness *about the light*.', 'περὶ τοῦ φωτός'),
        choice('ὑπὸ τοῦ θεοῦ means…', ['under God', 'by God', 'for God'], 1, 'ὑπό with the genitive names who does the action: “by God”.', 'ὑπὸ τοῦ θεοῦ'),
        match('Match each phrase to its meaning.', [
          ['διὰ τοῦ προφήτου', 'through the prophet'],
          ['μετὰ τὰς ἡμέρας', 'after the days'],
          ['κατὰ τῶν ἁγίων', 'against the saints'],
          ['ὑπὸ τὸν νόμον', 'under the law'],
        ]),
        typed('Type the Greek for “with God” (as in “the Word was with God”, John 1:1).', ['πρὸς τὸν θεόν', 'προς τον θεον'], 'John uses πρός with the accusative: πρὸς τὸν θεόν.', undefined, 'πρός + accusative.'),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'alpha-4-4',
        title: 'Reading: the Beatitudes',
        summary: 'πᾶς, πολύς and μέγας, then “Blessed are the poor in spirit” in Matthew’s Greek.',
        minutes: 11,
        objectives: ['Recognise πᾶς, πολύς and μέγας', 'Read Matthew 5:3–6', 'Spot adjectives used as nouns'],
      },
      [
        word('πᾶς, πᾶσα, πᾶν', 'all, every, whole', 'πᾶς', ['pandemic', 'panorama']),
        word('πολύς, πολλή, πολύ', 'much; πολλοί, many', 'πολύς', ['polygon', 'polytheism']),
        word('μέγας, μεγάλη, μέγα', 'great, large', 'μέγας', ['megaphone']),
        word('μακάριος, -ία, -ον', 'blessed, happy', 'μακάριος'),
        word('βασιλεία, -ας, ἡ', 'kingdom, reign', 'βασιλεία', ['basilica']),
      ],
      () => [
        teach('Three common adjectives with odd forms', [
          'πᾶς, “all, every”, mixes the first and third declensions: you will meet πάντες (“all people”), πάντα (“all things”) and πᾶσα (feminine) constantly. With the article it means “whole”: πᾶς ὁ κόσμος, “the whole world”.',
          'πολύς and μέγας are regular except in four forms of the masculine and neuter singular, the short ones: πολύς, πολύ, πολύν; μέγας, μέγα, μέγαν. Everything else is built on πολλ- and μεγαλ- like ἀγαθός.',
        ], {
          table: table(['Masc.', 'Fem.', 'Neut.'], [
            ['Nom. sg.', 'πᾶς', 'πᾶσα', 'πᾶν'],
            ['Gen. sg.', 'παντός', 'πάσης', 'παντός'],
            ['Dat. sg.', 'παντί', 'πάσῃ', 'παντί'],
            ['Acc. sg.', 'πάντα', 'πᾶσαν', 'πᾶν'],
            ['Nom. pl.', 'πάντες', 'πᾶσαι', 'πάντα'],
            ['Gen. pl.', 'πάντων', 'πασῶν', 'πάντων'],
            ['Dat. pl.', 'πᾶσι(ν)', 'πάσαις', 'πᾶσι(ν)'],
            ['Acc. pl.', 'πάντας', 'πάσας', 'πάντα'],
          ], 'πᾶς, all'),
        }),
        choice('What does πάντες mean?', ['all things', 'all people', 'every day'], 1, 'πάντες is masculine plural, “all (people), everyone”. πάντα, neuter plural, is “all things”.', 'πάντες'),
        choice('πολλοὶ μαθηταί means…', ['many disciples', 'great disciples', 'all the disciples'], 0, 'πολλοί, plural of πολύς, “many”.', 'πολλοὶ μαθηταί'),
        typed('Type the neuter of μέγας (“great”, as in τὸ μέγα ἔργον).', ['μέγα', 'μεγα'], 'μέγα, one of the four short forms.', undefined, 'Shorter than you’d think.'),
        teach('Before you read', [
          'Jesus begins the Sermon on the Mount with a list of blessings. Each line has the same shape: μακάριοι, “blessed (are)”, an adjective used as a noun with the article (οἱ πτωχοί, “the poor”), and a reason, introduced by ὅτι, “because”.',
          'There is no ἐστίν or εἰσίν: Greek often leaves “is” and “are” out when the sense is clear. Supply them in English.',
        ]),
        textRead('gnt-mt-5-1-16', '3', '6', 'Matthew 5:3–6', {
          intro: 'Read each line aloud, then reveal it. αὐτῶν is “their”, αὐτοί “they”.',
        }),
        choice('Μακάριοι οἱ πτωχοὶ τῷ πνεύματι. What is οἱ πτωχοί?', ['an adjective used as a noun, “the poor”', 'the verb', 'a genitive'], 0, 'πτωχός is “poor”; with the article it stands alone as a noun: οἱ πτωχοί, “the poor”.', 'Μακάριοι οἱ πτωχοὶ τῷ πνεύματι'),
        choice('ὅτι αὐτῶν ἐστιν ἡ βασιλεία τῶν οὐρανῶν. What is the subject of ἐστιν?', ['αὐτῶν', 'ἡ βασιλεία', 'τῶν οὐρανῶν'], 1, 'ἡ βασιλεία, nominative, is the subject: “because the kingdom of the heavens is theirs”. αὐτῶν (“their”) and τῶν οὐρανῶν are genitives.', 'ὅτι αὐτῶν ἐστιν ἡ βασιλεία τῶν οὐρανῶν'),
        buildEnglish('Translate into English.', 'μακάριοι οἱ ἅγιοι.', ['Blessed', 'are', 'the', 'saints'], ['is', 'saint', 'holy']),
      ],
    ),
  ],
};
