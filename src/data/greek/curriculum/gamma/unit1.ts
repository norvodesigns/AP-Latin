import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, typed, match, table, vex, textRead, buildGreek, buildEnglish, translate } from '../helpers.ts';

/** Gamma, Unit 1: the present participle. */
export const unit: CurriculumUnit = {
  id: 'gamma-1',
  n: 1,
  title: 'The participle: “the one who believes”',
  blurb: 'Verbal adjectives, the most Greek thing about Greek. The present participle, used as a noun, as an adjective and as a clause. The unit ends with John 3:18–21.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'gamma-1-1',
        title: 'Loosing: the present active participle',
        summary: 'λύων, λύουσα, λῦον, and ὤν, οὖσα, ὄν, “being”.',
        minutes: 11,
        objectives: ['Decline the present active participle', 'Recognise -ων, -ουσα, -ον and -οντ-', 'Know ὤν, οὖσα, ὄν'],
      },
      [
        word('χαίρω', 'I rejoice, am glad; χαῖρε, greetings!', 'χαίρω'),
        word('ὤν, οὖσα, ὄν', 'being (participle of εἰμί)', 'εἰμί'),
        word('πονηρός, -ά, -όν', 'evil, wicked', 'πονηρός'),
        word('μισέω', 'I hate', 'μισέω', ['misanthrope']),
      ],
      () => [
        teach('A verb that is also an adjective', [
          'A **participle** is a verb used as an adjective: “the *running* water”, “a man *speaking*”. English uses them now and then; Greek uses them on almost every line. A participle has tense and voice like a verb, and gender, number and case like an adjective.',
          'The present active participle of λύω is λύων, “loosing”. Its masculine and neuter go in the third declension on the stem λυοντ-; its feminine is λύουσα, first declension.',
        ], {
          table: table(['Masc.', 'Fem.', 'Neut.'], [
            ['Nom. sg.', 'λύων', 'λύουσα', 'λῦον'],
            ['Gen. sg.', 'λύοντος', 'λυούσης', 'λύοντος'],
            ['Dat. sg.', 'λύοντι', 'λυούσῃ', 'λύοντι'],
            ['Acc. sg.', 'λύοντα', 'λύουσαν', 'λῦον'],
            ['Nom. pl.', 'λύοντες', 'λύουσαι', 'λύοντα'],
            ['Gen. pl.', 'λυόντων', 'λυουσῶν', 'λυόντων'],
            ['Dat. pl.', 'λύουσι(ν)', 'λυούσαις', 'λύουσι(ν)'],
            ['Acc. pl.', 'λύοντας', 'λυούσας', 'λύοντα'],
          ], 'Present active participle'),
          tip: 'The participle of εἰμί is the endings alone: ὤν, οὖσα, ὄν; ὄντος, οὔσης, ὄντος. Contract verbs contract: ἀγαπῶν, ποιῶν.',
        }),
        choice('What is λέγοντες?', ['present participle, nominative plural: “saying”', 'present indicative, “they say”', 'imperfect, “they were saying”'], 0, 'λεγ- + *-οντες*: the participle, masculine nominative plural. The Gospels use it to introduce speech: λέγοντες, “saying”.', 'λέγοντες'),
        choice('What case is ἀκούοντος?', ['genitive singular', 'nominative singular', 'accusative plural'], 0, 'Stem ἀκουοντ- + *-ος*: genitive singular, masculine or neuter.', 'ἀκούοντος'),
        choice('Which form is feminine?', ['ἔχουσα', 'ἔχων', 'ἔχον'], 0, 'ἔχουσα, like λύουσα, is feminine. ἔχων is masculine, ἔχον neuter.'),
        typed('Type the masculine nominative singular participle of πιστεύω.', ['πιστεύων', 'πιστευων'], 'πιστεύων, “believing”.', undefined, 'Like λύων.'),
        match('Match each participle to its verb.', [
          ['ὤν', 'εἰμί'],
          ['ἀγαπῶν', 'ἀγαπάω'],
          ['ποιοῦντες', 'ποιέω'],
          ['μένουσα', 'μένω'],
        ]),
        buildEnglish('Translate into English.', 'εἶδεν τὸν ἄνθρωπον ἐσθίοντα.', ['He', 'saw', 'the', 'man', 'eating'], ['eats', 'sees', 'ate']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'gamma-1-2',
        title: 'Three ways to use a participle',
        summary: 'As a noun (ὁ πιστεύων), as an adjective, and as a clause (“while…”, “because…”).',
        minutes: 12,
        objectives: ['Translate a participle with the article as “the one who…”', 'Translate an adverbial participle as a clause', 'Recognise the middle participle in -μενος'],
      },
      [
        word('πράσσω', 'I do, practise', 'πράσσω', ['practical']),
        word('ἐγγίζω', 'I come near, approach', 'ἐγγίζω'),
        word('ἀπειθέω', 'I disobey, refuse to believe', 'ἀπειθέω'),
      ],
      () => [
        teach('With the article: “the one who…”', [
          'A participle with the article is a noun: ὁ πιστεύων, “the believing one”, “the one who believes”, “whoever believes”. πᾶς ὁ πιστεύων, “everyone who believes”. οἱ ἀκούοντες, “those who hear”. This is how John writes.',
          'A participle in the attributive position describes: τὸ ὕδωρ τὸ ζῶν, “the living water”.',
        ], {
          examples: [vex('Jn 3:36', undefined, 'ὁ πιστεύων… ὁ ἀπειθῶν: “the one who believes… the one who disobeys”.')],
        }),
        teach('Without the article: a clause', [
          'Without the article, a participle usually adds a clause to the verb: when, while, because, although, or simply “and”. Its tense is relative: a present participle happens at the same time as the main verb.',
          'ἀκούων τὸν λόγον, ἐχάρη: “hearing the word, he rejoiced”, “when he heard the word, he rejoiced”. Choose the English that fits.',
        ], {
          examples: [vex('Mk 1:14', undefined, 'κηρύσσων, “proclaiming”: what he was doing as he came.')],
        }),
        teach('The middle/passive participle', [
          'The middle/passive participle ends in *-μενος, -μένη, -μενον* and goes like ἀγαθός: λυόμενος, “being loosed”; ἐρχόμενος, “coming”; ὁ λεγόμενος Χριστός, “the one called Christ”.',
        ]),
        choice('What does ὁ ἀκούων mean?', ['the one who hears', 'he heard', 'hearing (while he hears)'], 0, 'With the article, the participle is a noun: “the one who hears”.', 'ὁ ἀκούων'),
        choice('πᾶς ὁ ποιῶν τὴν ἁμαρτίαν means…', ['everyone who does sin', 'all sin is done', 'he did every sin'], 0, 'πᾶς ὁ ποιῶν, “everyone who does”: the article makes ποιῶν a noun.', 'πᾶς ὁ ποιῶν τὴν ἁμαρτίαν'),
        choice('περιπατῶν παρὰ τὴν θάλασσαν εἶδεν Σίμωνα (Mark 1:16). How do you translate περιπατῶν?', ['as he walked, while walking', 'the one who walks', 'he will walk'], 0, 'No article: a clause of time. “While he was walking beside the sea, he saw Simon.”', 'περιπατῶν παρὰ τὴν θάλασσαν εἶδεν Σίμωνα'),
        choice('ὁ ἐρχόμενος means…', ['the one who is coming', 'the one who came', 'he comes'], 0, 'Article + middle participle of ἔρχομαι: “the coming one”, a title of the Messiah.', 'ὁ ἐρχόμενος'),
        typed('Type “the one who believes” (masculine, with the article).', ['ὁ πιστεύων', 'ο πιστευων'], 'ὁ πιστεύων, the phrase of John 3:16 and 18.', undefined, 'Article + participle.'),
        match('Match each phrase to its meaning.', [
          ['οἱ πιστεύοντες', 'those who believe'],
          ['ὁ λεγόμενος', 'the one called'],
          ['τὸ ὕδωρ τὸ ζῶν', 'the living water'],
          ['ἀκούων', 'while hearing'],
        ]),
        translate('ὁ ἀγαπῶν τὸν θεὸν ἀγαπᾷ καὶ τὸν ἀδελφὸν αὐτοῦ.', ['The one who loves God also loves his brother.', 'Whoever loves God loves his brother too.', 'The one who loves God loves his brother also.', 'He who loves God also loves his brother.']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'gamma-1-3',
        title: 'Reading: light and darkness',
        summary: 'John 3:18–21: “the one who believes… the one who does the truth”.',
        minutes: 12,
        objectives: ['Read John 3:18–21', 'Translate substantival participles', 'Notice John’s contrasts'],
      },
      [
        word('σκότος, -ους, τό', 'darkness', 'σκότος'),
        word('μᾶλλον', 'more, rather', 'μᾶλλον'),
        word('κρίσις, -εως, ἡ', 'judgement', 'κρίσις', ['crisis']),
      ],
      () => [
        teach('Before you read', [
          'Jesus is still speaking to Nicodemus. John builds the whole passage on participles with the article: ὁ πιστεύων, ὁ μὴ πιστεύων, ὁ φαῦλα πράσσων (“the one who does evil things”), ὁ ποιῶν τὴν ἀλήθειαν (“the one who does the truth”).',
          'μή, not οὐ, negates participles: ὁ μὴ πιστεύων, “the one who does not believe”.',
        ]),
        textRead('gnt-jn-3-1-21', '18', '21', 'John 3:18–21', {
          intro: 'Read aloud, then reveal each verse.',
        }),
        choice('ὁ πιστεύων εἰς αὐτὸν οὐ κρίνεται. What happens to the one who believes?', ['he is not judged', 'he does not judge', 'he will judge'], 0, 'κρίνεται is present passive: “is not judged, is not condemned”.', 'ὁ πιστεύων εἰς αὐτὸν οὐ κρίνεται'),
        choice('ἠγάπησαν οἱ ἄνθρωποι μᾶλλον τὸ σκότος ἢ τὸ φῶς. What did people love?', ['darkness rather than light', 'light rather than darkness', 'both'], 0, 'μᾶλλον… ἤ, “rather… than”: they loved the darkness rather than the light.', 'ἠγάπησαν οἱ ἄνθρωποι μᾶλλον τὸ σκότος ἢ τὸ φῶς'),
        choice('ὁ δὲ ποιῶν τὴν ἀλήθειαν ἔρχεται πρὸς τὸ φῶς. Who comes to the light?', ['the one who does the truth', 'the truth itself', 'the one who knows the truth'], 0, 'ὁ ποιῶν, “the one doing”, is the subject of ἔρχεται.', 'ὁ δὲ ποιῶν τὴν ἀλήθειαν ἔρχεται πρὸς τὸ φῶς'),
        translate('ὁ δὲ ποιῶν τὴν ἀλήθειαν ἔρχεται πρὸς τὸ φῶς.', ['But the one who does the truth comes to the light.', 'Whoever does the truth comes to the light.', 'But whoever practises the truth comes to the light.', 'But the one who practices the truth comes to the light.']),
        buildGreek('Build the Greek.', 'everyone who does evil hates the light', ['πᾶς', 'ὁ', 'φαῦλα', 'πράσσων', 'μισεῖ', 'τὸ', 'φῶς'], ['μισῶν', 'πράσσει']),
      ],
    ),
  ],
};
