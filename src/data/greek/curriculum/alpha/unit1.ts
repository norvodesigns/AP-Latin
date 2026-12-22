import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, typed, match, table, ex, textRead } from '../helpers.ts';

/** Alpha, Unit 1: the alphabet, read aloud, and a first verse. */
export const unit: CurriculumUnit = {
  id: 'alpha-1',
  n: 1,
  title: 'The alphabet',
  blurb: 'Twenty-four letters, most of which you half know already, and by the end of the unit, the first verse of John read aloud.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'alpha-1-1',
        title: 'Alpha to mu',
        summary: 'The first twelve letters, their names and sounds, and words you can already read.',
        minutes: 8,
        objectives: ['Read and write the letters α to μ', 'Sound out short Greek words', 'Spot the letters that look like English but aren’t'],
      },
      [
        word('θεός, -οῦ, ὁ', 'God, a god', 'θεός', ['theology', 'atheist']),
        word('καί', 'and, also, even', 'καί'),
      ],
      () => [
        teach('Greek is an alphabet, and you know half of it', [
          'The Greek alphabet has twenty-four letters. The Romans borrowed theirs from it, by way of the Etruscans, so many letters will look familiar, and the word “alphabet” itself is just the names of the first two: **alpha**, **beta**.',
          'This course teaches the pronunciation most schools and seminaries use for reading the New Testament: close to how the letters sounded in Classical Greek, and the same for every letter every time. Learn the sounds once and you can read any word aloud.',
          'Here are the first twelve. Lower-case letters are what you will read almost all the time; capitals begin names, and (in modern editions) paragraphs.',
        ], {
          table: table(['Name', 'Sounds like', 'Capital'], [
            ['α', 'alpha', '*a* in *father*', 'Α'],
            ['β', 'beta', '*b*', 'Β'],
            ['γ', 'gamma', '*g* in *go*, always hard', 'Γ'],
            ['δ', 'delta', '*d*', 'Δ'],
            ['ε', 'epsilon', 'short *e* in *met*', 'Ε'],
            ['ζ', 'zeta', '*zd* in *wisdom*', 'Ζ'],
            ['η', 'eta', 'long *e*, as in *they*', 'Η'],
            ['θ', 'theta', '*th* in *thin*', 'Θ'],
            ['ι', 'iota', '*i* in *machine* (or *pin*, when short)', 'Ι'],
            ['κ', 'kappa', '*k*', 'Κ'],
            ['λ', 'lambda', '*l*', 'Λ'],
            ['μ', 'mu', '*m*', 'Μ'],
          ], 'α to μ'),
          tip: 'Two traps: η is a vowel (long *e*), not an *n*; and ζ is one letter, said *zd*.',
        }),
        choice('Which letter is the long *e*?', ['ε', 'η', 'ι'], 1, 'η, eta, is long *e* as in *they*. ε, epsilon, is the short *e* of *met*.'),
        choice('What sound does γ make?', ['*g* as in *go*', '*y* as in *yes*', '*j* as in *jam*'], 0, 'Gamma is always hard, like the *g* of *go*.'),
        choice('θ is said like…', ['*t*', '*th* in *thin*', '*f*'], 1, 'Theta is *th*, as in *thin*: one letter for one sound, the way English *th* is two letters for one.'),
        teach('Your first words', [
          'Put the letters together and read left to right, as in English. Every letter is sounded, and the accent mark above a vowel shows which syllable takes the stress (more on accents in lesson 3).',
          'θεός is *theos*, “god”, the root of *theology*. καί is *kai*, “and”, the commonest word in the New Testament after “the”.',
        ], {
          examples: [ex('θεός', 'god (*the-OS*)'), ex('καί', 'and (*kai*, rhymes with *sky*)'), ex('δέκα', 'ten (*DE-ka*), as in *decade*'), ex('ἀγάπη', 'love (*a-GA-pē*)')],
        }),
        choice('How do you say θεός?', ['*the-OS*', '*the-US*', '*ne-OS*'], 0, 'θ is *th*, ε short *e*, ο short *o*, ς *s*: *the-OS*.', 'θεός'),
        match('Match each letter to its name.', [
          ['α', 'alpha'],
          ['γ', 'gamma'],
          ['δ', 'delta'],
          ['η', 'eta'],
          ['λ', 'lambda'],
          ['μ', 'mu'],
        ]),
        typed('Type the Greek letter for *k*.', ['κ'], 'Kappa, κ. On a phone keyboard with Greek added, it’s the key where *k* is.', undefined, 'It looks like a small *k*.'),
        typed('Type the Greek word for “and”.', ['καί', 'και'], 'καί, *kai*. Accents don’t count in your typed answers, but they are worth learning with the word.', undefined, 'Three letters: kappa, alpha, iota.'),
        choice('Which word means “ten”, the root of *decade*?', ['δέκα', 'καί', 'θεός'], 0, 'δέκα, *deka*.'),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'alpha-1-2',
        title: 'Nu to omega',
        summary: 'The other twelve letters, two kinds of sigma, and the end of the alphabet.',
        minutes: 8,
        objectives: ['Read and write the letters ν to ω', 'Tell ν from υ and ρ from *p*', 'Use the right sigma at the end of a word'],
      },
      [
        word('λόγος, -ου, ὁ', 'word, message, reason', 'λόγος', ['logic', 'biology', 'dialogue']),
        word('ἄνθρωπος, -ου, ὁ', 'human being, person, man', 'ἄνθρωπος', ['anthropology', 'philanthropy']),
      ],
      () => [
        teach('The second half', [
          'These twelve have more look-alikes: letters shaped like English ones that stand for something else. Learn the false friends first, and the rest is easy.',
        ], {
          table: table(['Name', 'Sounds like', 'Capital'], [
            ['ν', 'nu', '*n* (it looks like a *v*!)', 'Ν'],
            ['ξ', 'xi', '*x* in *axe*', 'Ξ'],
            ['ο', 'omicron', 'short *o* in *pot*', 'Ο'],
            ['π', 'pi', '*p*', 'Π'],
            ['ρ', 'rho', '*r*, rolled (it looks like a *p*!)', 'Ρ'],
            ['σ, ς', 'sigma', '*s*; ς at the end of a word', 'Σ'],
            ['τ', 'tau', '*t*', 'Τ'],
            ['υ', 'upsilon', 'French *u*, or *oo* (it looks like a *u*)', 'Υ'],
            ['φ', 'phi', '*f* (or *p-h*, in older Greek)', 'Φ'],
            ['χ', 'chi', '*ch* in Scottish *loch*, or *k*', 'Χ'],
            ['ψ', 'psi', '*ps* in *lapse*', 'Ψ'],
            ['ω', 'omega', 'long *o*, as in *tone*', 'Ω'],
          ], 'ν to ω'),
          tip: 'False friends: ν is *n*, ρ is *r*, χ is *ch*, and ω is a long *o*, not a *w*.',
        }),
        choice('ν is the Greek…', ['*v*', '*n*', '*u*'], 1, 'Nu, ν, is *n*, however much it looks like a *v*.'),
        choice('ρ is the Greek…', ['*p*', '*r*', '*q*'], 1, 'Rho, ρ, is *r*. The Greek *p* is π.'),
        teach('Two sigmas, and two o’s', [
          'Sigma has two lower-case forms: σ inside a word and ς at the end. They are the same letter. In λόγος, the first σ-sound is the ς at the end: *lo-gos*.',
          'Greek has two o’s and two e’s. ο (omicron, “small o”) and ε (epsilon, “bare e”) are short; ω (omega, “big o”) and η are long. “I am the Alpha and the Omega” means the first and last letters of this alphabet.',
        ], {
          examples: [ex('λόγος', 'word (*LO-gos*)'), ex('ἄνθρωπος', 'person (*AN-thrō-pos*)'), ex('Χριστός', 'Christ, the Anointed One (*khris-TOS*)'), ex('ψυχή', 'soul, life (*psy-KHĒ*), as in *psychology*')],
        }),
        choice('Which form of sigma ends a word?', ['σ', 'ς', 'Σ'], 1, 'ς is the final sigma, used only at the end of a word: λόγος.'),
        choice('What sound does ω make?', ['*w*', 'long *o*', 'short *o*'], 1, 'Omega, “big o”, is long *o*. Omicron, ο, is the short one.'),
        match('Match each letter to its sound.', [
          ['ν', 'n'],
          ['ρ', 'r'],
          ['ξ', 'x'],
          ['ψ', 'ps'],
          ['φ', 'f'],
          ['χ', 'ch'],
        ]),
        choice('Read it aloud. Which English word comes from ἄνθρωπος?', ['anthropology', 'anthem', 'antique'], 0, 'ἄνθρωπος, *anthrōpos*, a human being: *anthropology* is the study of people.', 'ἄνθρωπος'),
        typed('Type λόγος, “word”.', ['λόγος', 'λογος'], 'λόγος: lambda, omicron, gamma, omicron, final sigma.', undefined, 'End it with ς, the final sigma.'),
        choice('Which word is *psychē*, “soul”?', ['ψυχή', 'φωνή', 'χαρά'], 0, 'ψ is *ps*, υ *y*, χ *ch*, η *ē*: ψυχή, *psychē*.'),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'alpha-1-3',
        title: 'Breathings, accents and a question mark',
        summary: 'The small marks over Greek letters, the vowels that pair up, and why “;” asks a question.',
        minutes: 9,
        objectives: ['Read rough and smooth breathings', 'Pronounce the diphthongs', 'Find the stressed syllable and recognise Greek punctuation'],
      },
      [
        word('ἐν', 'in, on, among (+ dative)', 'ἐν'),
        word('οὐ, οὐκ, οὐχ', 'not', 'οὐ'),
      ],
      () => [
        teach('Breathings: is there an *h*?', [
          'Greek has no letter *h*. Instead, every word that begins with a vowel carries a small mark over it, a **breathing**. A **rough breathing** (῾, like an opening quote) means *h*; a **smooth breathing** (᾿, like an apostrophe) means nothing at all.',
          'So ἐν is *en*, “in”, but ἕν is *hen*, “one”. A word beginning with ρ always has a rough breathing: ῥῆμα, *rhēma*, which is why English spells Greek words with *rh*: *rhetoric*, *rhythm*.',
        ], {
          examples: [ex('ἐν', 'in (*en*): smooth'), ex('ἡμέρα', 'day (*hē-ME-ra*): rough'), ex('ὁ', 'the (*ho*): rough'), ex('ἄνθρωπος', 'person (*AN-thrō-pos*): smooth')],
          tip: 'On a capital the breathing sits to the left: Ἰησοῦς, *Iēsous*, Jesus.',
        }),
        choice('How do you say ὁ, “the”?', ['*o*', '*ho*', '*wo*'], 1, 'The rough breathing (῾) adds an *h*: *ho*.', 'ὁ'),
        choice('Which word begins with an *h*-sound?', ['ἐν', 'ἡμέρα', 'ἀγάπη'], 1, 'ἡμέρα has a rough breathing: *hēmera*, day. The other two are smooth.'),
        teach('Diphthongs: two vowels, one sound', [
          'Some pairs of vowels are said as one syllable. These are the common ones:',
        ], {
          table: table(['Sounds like', 'Example'], [
            ['αι', '*ai* in *aisle*', 'καί (*kai*)'],
            ['ει', '*ei* in *eight*', 'εἰ (*ei*), if'],
            ['οι', '*oi* in *oil*', 'οἶκος (*OI-kos*), house'],
            ['ου', '*oo* in *food*', 'οὐ (*oo*), not'],
            ['αυ', '*ow* in *cow*', 'αὐτός (*ow-TOS*), he, self'],
            ['ευ', '*eu*: *e* then *oo*, quickly', 'εὐαγγέλιον (*eu-an-GE-li-on*), gospel'],
            ['υι', '*we*', 'υἱός (*hwee-OS*), son'],
          ], 'The diphthongs'),
          tip: 'γγ is *ng*, as in *angel*: ἄγγελος, *angelos*, messenger. The same goes for γκ, γξ and γχ.',
        }),
        choice('How is οὐ, “not”, said?', ['*oh-oo*', '*oo*', '*ow*'], 1, 'ου is one sound, *oo* as in *food*. οὐ (and οὐκ before a vowel) means “not”.', 'οὐ'),
        choice('How is ἄγγελος, “messenger”, said?', ['*ag-GE-los*', '*AN-ge-los*', '*AG-ge-los*'], 1, 'γγ is *ng*: *AN-ge-los*. The stress falls where the accent is, on ἄ.', 'ἄγγελος'),
        teach('Accents and punctuation', [
          'Most Greek words carry one accent: acute (ά), grave (ὰ) or circumflex (ᾶ). For reading aloud they all mean the same thing: stress this syllable. The grave is just an acute on the last syllable when another word follows.',
          'Greek punctuation has two surprises. The Greek question mark looks like an English semicolon: τίς ἐστιν; means “who is it?” And a raised dot · is a Greek semicolon or colon.',
          'One more mark: a small iota written under α, η or ω (ᾳ, ῃ, ῳ), the **iota subscript**. It was once pronounced and now isn’t, but it matters for endings: ἀρχῇ, “in (the) beginning”.',
        ], {
          examples: [ex('τίς ἐστιν;', 'Who is it?'), ex('ἐν ἀρχῇ', 'in (the) beginning, with iota subscript')],
        }),
        choice('In Greek, what does “;” mark?', ['A pause', 'A question', 'The end of a paragraph'], 1, 'The Greek question mark looks like a semicolon: τίς ἐστιν; “who is it?”'),
        choice('Where does the stress fall in ἀγάπη?', ['ἀ-', '-γά-', '-πη'], 1, 'On the accented syllable: *a-GA-pē*.', 'ἀγάπη'),
        match('Match each word to its sound.', [
          ['καί', 'kai'],
          ['οὐ', 'oo'],
          ['ἐν', 'en'],
          ['ἕν', 'hen'],
          ['υἱός', 'hwee-os'],
        ]),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'alpha-1-4',
        title: 'Your first verse: “In the beginning was the Word”',
        summary: 'Read John 1:1 aloud in Greek, word by word, and see what it says.',
        minutes: 9,
        objectives: ['Read a whole verse of the New Testament aloud', 'Recognise ἦν, “was”, and ἀρχή, “beginning”', 'See that the article ὁ means “the”'],
        alsoKnown: ['πρός'],
      },
      [
        word('ἀρχή, -ῆς, ἡ', 'beginning; ruler', 'ἀρχή', ['archaic', 'monarchy']),
        word('ἦν', 'was (from εἰμί, I am)', 'εἰμί'),
        word('ὁ, ἡ, τό', 'the', 'ὁ'),
        word('πρός', 'to, toward; with (+ accusative)', 'πρός'),
      ],
      () => [
        teach('The Gospel of John begins', [
          'The fourth Gospel opens with a sentence of nine words, all of which you can now pronounce, and most of which you know. Say each one aloud before you read the translation.',
        ], {
          examples: [
            ex('Ἐν ἀρχῇ', 'In (the) beginning'),
            ex('ἦν ὁ λόγος,', 'was the Word,'),
            ex('καὶ ὁ λόγος ἦν', 'and the Word was'),
            ex('πρὸς τὸν θεόν,', 'with God,'),
            ex('καὶ θεὸς ἦν ὁ λόγος.', 'and the Word was God.'),
          ],
          tip: 'ὁ, τόν, τό: different forms of “the”. Greek changes its words’ endings to show what they do in a sentence; the next unit is all about that.',
        }),
        choice('What does ἦν mean?', ['is', 'was', 'will be'], 1, 'ἦν is “was”, a form of the verb “to be”, εἰμί.', 'ἦν'),
        choice('What does ἀρχῇ mean in ἐν ἀρχῇ?', ['word', 'beginning', 'god'], 1, 'ἀρχή is “beginning” (the root of *archaic*); ἐν ἀρχῇ, “in the beginning”.', 'ἐν ἀρχῇ'),
        choice('In ὁ λόγος, what is ὁ?', ['“the”', '“and”', '“was”'], 0, 'ὁ is the article, “the”. Greek has a word for “the” but none for “a”.', 'ὁ λόγος'),
        textRead('gnt-jn-1-1-18', '1', '2', 'John 1:1–2', {
          intro: 'Read it aloud, then reveal each line. The words you haven’t met yet are glossed beside it.',
        }),
        choice('In καὶ θεὸς ἦν ὁ λόγος, which word is the subject, “the Word”?', ['θεός', 'λόγος'], 1, 'ὁ λόγος has the article and is the subject: “and the Word was God”. Greek word order is free, and the article helps show which word is which.', 'καὶ θεὸς ἦν ὁ λόγος'),
        typed('Type the Greek for “the Word”, as it stands in John 1:1.', ['ὁ λόγος', 'ο λογος'], 'ὁ λόγος. Remember the final sigma.', undefined, 'Article first: ὁ, then the noun.'),
        match('Match the Greek to the English.', [
          ['ἐν', 'in'],
          ['ἀρχῇ', 'beginning'],
          ['ἦν', 'was'],
          ['λόγος', 'word'],
          ['θεός', 'God'],
          ['καί', 'and'],
        ]),
        choice('Οὗτος ἦν ἐν ἀρχῇ πρὸς τὸν θεόν (John 1:2). What is ἐν ἀρχῇ?', ['with God', 'in the beginning', 'this one was'], 1, 'ἐν ἀρχῇ, “in the beginning”, as in verse 1. Οὗτος, “this one, he”, you will learn in Unit 5.', 'Οὗτος ἦν ἐν ἀρχῇ πρὸς τὸν θεόν.'),
      ],
    ),
  ],
};
