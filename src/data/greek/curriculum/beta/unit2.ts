import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, typed, match, table, ex, vex, textRead, buildGreek, buildEnglish, translate } from '../helpers.ts';

/** Beta, Unit 2: the third declension. */
export const unit: CurriculumUnit = {
  id: 'beta-2',
  n: 2,
  title: 'The third declension',
  blurb: 'Flesh, spirit, name, father, city, king: the nouns whose stem hides in the genitive. The unit ends with “the Word became flesh”.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'beta-2-1',
        title: 'Find the stem in the genitive',
        summary: 'σάρξ, σαρκός; χάρις, χάριτος; ἐλπίς, ἐλπίδος: the third declension’s endings.',
        minutes: 11,
        objectives: ['Find a third-declension stem from the genitive', 'Learn the endings', 'Recognise σαρκί, χάριτι, ἐλπίδα'],
      },
      [
        word('σάρξ, σαρκός, ἡ', 'flesh; human nature', 'σάρξ', ['sarcophagus']),
        word('χάρις, -ιτος, ἡ', 'grace, favour; thanks', 'χάρις', ['charisma', 'eucharist']),
        word('ἐλπίς, -ίδος, ἡ', 'hope', 'ἐλπίς'),
        word('νύξ, νυκτός, ἡ', 'night', 'νύξ'),
        word('ἄρχων, -οντος, ὁ', 'ruler, official', 'ἄρχων', ['monarch']),
      ],
      () => [
        teach('A new set of endings', [
          'The third declension has nouns of all three genders and many stems, but one set of endings. The trick is that the nominative often disguises the stem. σάρξ, “flesh”, is really σαρκ- + ς; χάρις is χαριτ- with the τ dropped.',
          'So a dictionary gives the genitive too: σάρξ, σαρκός. Take off the *-ος*, and you have the stem: σαρκ-. Every other form is stem + ending.',
        ], {
          table: table(['Ending', 'σάρξ', 'χάρις'], [
            ['Nom. sg.', '-ς or none', 'σάρξ', 'χάρις'],
            ['Gen. sg.', '-ος', 'σαρκ|ός', 'χάριτ|ος'],
            ['Dat. sg.', '-ι', 'σαρκ|ί', 'χάριτ|ι'],
            ['Acc. sg.', '-α or -ν', 'σάρκ|α', 'χάρι|ν'],
            ['Nom. pl.', '-ες', 'σάρκ|ες', 'χάριτ|ες'],
            ['Gen. pl.', '-ων', 'σαρκ|ῶν', 'χαρίτ|ων'],
            ['Dat. pl.', '-σι(ν)', 'σαρξί(ν)', 'χάρι|σι(ν)'],
            ['Acc. pl.', '-ας', 'σάρκ|ας', 'χάριτ|ας'],
          ], 'The third declension'),
          tip: 'Learn every third-declension noun with its genitive, out loud: σάρξ, σαρκός; χάρις, χάριτος; ἐλπίς, ἐλπίδος.',
        }),
        teach('Why the nominative looks odd', [
          'The *-ς* of the nominative and the *-σι* of the dative plural crash into the stem. κ + ς is written ξ (σαρκ-ς → σάρξ); τ, δ, θ and ν drop out before σ (ἐλπιδ-ς → ἐλπίς, ἀρχοντ-σι → ἄρχουσι). Some nouns have no ending at all in the nominative: ἄρχων, stem ἀρχοντ-.',
        ], {
          examples: [ex('ἡ σάρξ, τῆς σαρκός', 'the flesh, of the flesh'), ex('ἡ χάρις, τῆς χάριτος', 'grace, of grace'), ex('ὁ ἄρχων, τοῦ ἄρχοντος', 'the ruler, of the ruler')],
        }),
        choice('What is the stem of ἐλπίς, ἐλπίδος?', ['ἐλπι-', 'ἐλπιδ-', 'ἐλπίς-'], 1, 'Take *-ος* off the genitive: ἐλπιδ-. The δ dropped out before the ς of the nominative.'),
        choice('What case is σαρκί?', ['dative singular', 'nominative plural', 'genitive singular'], 0, 'Stem σαρκ- + *-ι*: dative singular, “in/to the flesh”. ἐν σαρκί, “in the flesh”, is a phrase of Paul’s.', 'σαρκί'),
        choice('χάρις ὑμῖν καὶ εἰρήνη (Paul’s greeting). What case is χάρις?', ['nominative', 'genitive', 'accusative'], 0, 'χάρις is the nominative singular: “grace to you, and peace”.', 'χάρις ὑμῖν καὶ εἰρήνη'),
        typed('Type the genitive singular of νύξ (“of the night”), without the article.', ['νυκτός', 'νυκτος'], 'Stem νυκτ- + *-ος*: νυκτός. Nicodemus came νυκτός, “by night” (John 3:2).', undefined, 'The stem is νυκτ-.'),
        match('Match each form to its case.', [
          ['ἐλπίς', 'nominative singular'],
          ['ἐλπίδος', 'genitive singular'],
          ['ἐλπίδι', 'dative singular'],
          ['ἐλπίδα', 'accusative singular'],
        ]),
        buildEnglish('Translate into English.', 'ὁ λόγος τῆς χάριτος αὐτοῦ', ['the', 'word', 'of', 'his', 'grace'], ['graces', 'him', 'words']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'beta-2-2',
        title: 'Spirit, name, body; father, man, woman',
        summary: 'The neuters in -μα, and the family nouns πατήρ, ἀνήρ, γυνή.',
        minutes: 11,
        objectives: ['Decline πνεῦμα and ὄνομα', 'Recognise πατρός, ἀνδρός, γυναικός', 'Read third-declension forms in verses'],
      },
      [
        word('πνεῦμα, -ατος, τό', 'spirit, Spirit; wind, breath', 'πνεῦμα', ['pneumatic', 'pneumonia']),
        word('ὄνομα, -ατος, τό', 'name', 'ὄνομα', ['onomatopoeia', 'anonymous']),
        word('σῶμα, -ατος, τό', 'body', 'σῶμα', ['psychosomatic']),
        word('ἀνήρ, ἀνδρός, ὁ', 'man, husband', 'ἀνήρ', ['android']),
        word('γυνή, γυναικός, ἡ', 'woman, wife', 'γυνή', ['gynaecology']),
      ],
      () => [
        teach('Neuters in -μα', [
          'A large family of neuter nouns ends in *-μα*, stem *-ματ-*: πνεῦμα, πνεύματος; ὄνομα, ὀνόματος; σῶμα, σώματος; ῥῆμα, “word, thing said”. Like all neuters, nominative and accusative are the same, and the plural ends in *-α*.',
        ], {
          table: table(['Singular', 'Plural'], [
            ['Nom./Acc.', 'τὸ πνεῦμα', 'τὰ πνεύματ|α'],
            ['Genitive', 'τοῦ πνεύματ|ος', 'τῶν πνευμάτ|ων'],
            ['Dative', 'τῷ πνεύματ|ι', 'τοῖς πνεύμα|σι(ν)'],
          ], 'πνεῦμα, spirit'),
        }),
        teach('Father, man, woman', [
          'Three family words are irregular in a way worth learning by ear: πατήρ, πατρός, πατρί, πατέρα (father); ἀνήρ, ἀνδρός, ἀνδρί, ἄνδρα (man, husband); γυνή, γυναικός, γυναικί, γυναῖκα (woman, wife). μήτηρ, μητρός (mother) goes like πατήρ.',
          'The vocative of πατήρ is πάτερ: Πάτερ ἡμῶν, “Our Father”.',
        ], {
          examples: [vex('Mt 28:19', undefined, 'εἰς τὸ ὄνομα τοῦ πατρὸς καὶ τοῦ υἱοῦ καὶ τοῦ ἁγίου πνεύματος: three genitives on one ὄνομα.')],
        }),
        choice('τοῦ ἁγίου πνεύματος means…', ['of the Holy Spirit', 'to the Holy Spirit', 'the Holy Spirits'], 0, 'πνεύματος, genitive singular (stem πνευματ- + *-ος*): “of the Holy Spirit”.', 'τοῦ ἁγίου πνεύματος'),
        choice('ἐν τῷ ὀνόματί μου means…', ['in my name', 'my names', 'of my name'], 0, 'ὀνόματι, dative singular after ἐν: “in my name”. (The extra accent is from the enclitic μου.)', 'ἐν τῷ ὀνόματί μου'),
        choice('Which is the accusative of πατήρ?', ['πατρός', 'πατέρα', 'πατρί'], 1, 'πατέρα: πρὸς τὸν πατέρα, “to the Father” (John 14:6).'),
        choice('ἡ γυνὴ τοῦ ἀνδρός means…', ['the wife of the man (his wife)', 'the man’s women', 'the woman and the man'], 0, 'ἀνδρός is the genitive of ἀνήρ: “the man’s wife”.', 'ἡ γυνὴ τοῦ ἀνδρός'),
        typed('Type “the bodies” (nominative plural, with the article).', ['τὰ σώματα', 'τα σωματα'], 'Neuter plural: τὰ σώματα, stem σωματ- + *-α*.', undefined, 'Neuter plural ends -α.'),
        match('Match each genitive to its nominative.', [
          ['πατρός', 'πατήρ'],
          ['ἀνδρός', 'ἀνήρ'],
          ['γυναικός', 'γυνή'],
          ['ὀνόματος', 'ὄνομα'],
        ]),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'beta-2-3',
        title: 'City, king, nation; and “the Word became flesh”',
        summary: 'πόλις, βασιλεύς and ἔθνος, the numeral “one”, then John 1:10–14.',
        minutes: 13,
        objectives: ['Recognise πόλεως, βασιλέως, ἔθνους', 'Decline εἷς, μία, ἕν and οὐδείς', 'Read John 1:10–14'],
      },
      [
        word('πόλις, -εως, ἡ', 'city', 'πόλις', ['metropolis', 'politics']),
        word('βασιλεύς, -έως, ὁ', 'king', 'βασιλεύς', ['Basil']),
        word('ἔθνος, -ους, τό', 'nation; τὰ ἔθνη, the Gentiles', 'ἔθνος', ['ethnic']),
        word('εἷς, μία, ἕν', 'one', 'εἷς', ['hyphen']),
        word('οὐδείς, οὐδεμία, οὐδέν', 'no one, nothing', 'οὐδείς'),
      ],
      () => [
        teach('Three more patterns', [
          'Some stems end in a vowel, and the endings contract with it. These three patterns are all you need beyond the last lessons.',
        ], {
          table: table(['πόλις, city', 'βασιλεύς, king', 'ἔθνος, nation'], [
            ['Nom. sg.', 'πόλις', 'βασιλεύς', 'ἔθνος'],
            ['Gen. sg.', 'πόλεως', 'βασιλέως', 'ἔθνους'],
            ['Dat. sg.', 'πόλει', 'βασιλεῖ', 'ἔθνει'],
            ['Acc. sg.', 'πόλιν', 'βασιλέα', 'ἔθνος'],
            ['Nom. pl.', 'πόλεις', 'βασιλεῖς', 'ἔθνη'],
            ['Gen. pl.', 'πόλεων', 'βασιλέων', 'ἐθνῶν'],
            ['Dat. pl.', 'πόλεσι(ν)', 'βασιλεῦσι(ν)', 'ἔθνεσι(ν)'],
            ['Acc. pl.', 'πόλεις', 'βασιλεῖς', 'ἔθνη'],
          ], 'Vowel stems'),
          tip: 'πίστις, “faith”, and δύναμις, “power”, go like πόλις. ἀρχιερεύς, “high priest”, like βασιλεύς. γένος, ὄρος and σκότος like ἔθνος.',
        }),
        teach('One, and no one', [
          'εἷς, μία, ἕν, “one”, and οὐδείς, οὐδεμία, οὐδέν, “no one, nothing”, share their endings: masculine and neuter third declension (ἑνός, ἑνί, ἕνα), feminine first (μιᾶς, μιᾷ, μίαν).',
        ], {
          examples: [ex('εἷς θεός', 'one God'), ex('οὐδεὶς ἔρχεται', 'no one comes (John 14:6)'), ex('οὐδέν', 'nothing')],
        }),
        choice('What does πίστεως mean?', ['of faith', 'faith (subject)', 'faiths'], 0, 'πίστις goes like πόλις: πίστεως is genitive singular, “of faith”.', 'πίστεως'),
        choice('ὁ βασιλεὺς τῶν Ἰουδαίων means…', ['the king of the Jews', 'the kings of the Jews', 'to the king of the Jews'], 0, 'βασιλεύς is nominative singular; τῶν Ἰουδαίων, genitive plural: the title on the cross.', 'ὁ βασιλεὺς τῶν Ἰουδαίων'),
        choice('τὰ ἔθνη means…', ['the nation', 'the nations, the Gentiles', 'of the nations'], 1, 'ἔθνη is neuter plural (ἐθνε-α contracted): “the nations”, often “the Gentiles”.', 'τὰ ἔθνη'),
        teach('Before you read', [
          'The prologue of John reaches its climax: the Word came to its own, and became flesh. You know σάρξ and χάρις, ὄνομα, πατήρ and ἀνήρ. Most verbs are aorists, which the next units teach; they are glossed.',
        ]),
        textRead('gnt-jn-1-1-18', '10', '14', 'John 1:10–14', {
          intro: 'Read aloud, then reveal each verse. ἐγένετο is “became”; ἔλαβον “received”; ἔδωκεν “gave”.',
        }),
        choice('Καὶ ὁ λόγος σὰρξ ἐγένετο. What case is σάρξ?', ['nominative: what the Word became', 'accusative: the object', 'genitive'], 0, 'With “become”, as with “be”, the predicate is nominative: “the Word became flesh”.', 'Καὶ ὁ λόγος σὰρξ ἐγένετο'),
        choice('πλήρης χάριτος καὶ ἀληθείας. What case are χάριτος and ἀληθείας?', ['genitive, after “full”', 'nominative', 'dative'], 0, 'πλήρης, “full”, takes the genitive: “full of grace and truth”.', 'πλήρης χάριτος καὶ ἀληθείας'),
        translate('Καὶ ὁ λόγος σὰρξ ἐγένετο.', ['And the Word became flesh.', 'The Word became flesh.']),
      ],
    ),
  ],
};
