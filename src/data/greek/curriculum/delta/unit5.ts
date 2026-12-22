import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, match, textRead, buildGreek, translate } from '../helpers.ts';

/** Delta, Unit 5: Acts, Hebrews, Revelation. */
export const unit: CurriculumUnit = {
  id: 'delta-5',
  n: 5,
  title: 'Athens, faith, and a new creation',
  blurb: 'Paul before the Areopagus, the faith chapter of Hebrews, and the new Jerusalem.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'delta-5-1',
        title: 'Acts 17:22–31: to an unknown god',
        summary: 'Paul speaks to the Athenians in their own style, and quotes their poet.',
        minutes: 16,
        objectives: ['Read Acts 17:22–31', 'Recognise the optative in a hopeful clause', 'Hear a classical quotation in the New Testament'],
      },
      [
        word('ὑπάρχω', 'I am, exist; τὰ ὑπάρχοντα, possessions', 'ὑπάρχω'),
        word('ὀφείλω', 'I owe, ought', 'ὀφείλω'),
        word('γένος, -ους, τό', 'race, family, offspring', 'γένος', ['genus']),
        word('ναός, -οῦ, ὁ', 'temple, sanctuary', 'ναός'),
      ],
      () => [
        teach('Before you read', [
          'This is the most classical speech in the New Testament. Paul opens like an Athenian orator, **Ἄνδρες Ἀθηναῖοι**, “men of Athens”, and uses long sentences full of participles.',
          '**εἰ ἄρα γε ψηλαφήσειαν αὐτὸν καὶ εὕροιεν** has two optatives: “in the hope that they might grope for him and find him”.',
          '**Τοῦ γὰρ καὶ γένος ἐσμέν**, “for we too are his offspring”, is a line of the Greek poet Aratus. Paul says so himself: τινες τῶν καθ’ ὑμᾶς ποιητῶν. It is the bridge to Epsilon, where you read the poets.',
        ]),
        textRead('gnt-ac-17-22-31', '22', '31', 'Acts 17:22–31'),
        choice('βωμὸν ἐν ᾧ ἐπεγέγραπτο· Ἀγνώστῳ θεῷ. What case is Ἀγνώστῳ θεῷ?', ['dative: “to an unknown god”', 'genitive: “of an unknown god”', 'nominative: “an unknown god”'], 0, 'Altars were dedicated to a god in the dative.', 'βωμὸν ἐν ᾧ ἐπεγέγραπτο· Ἀγνώστῳ θεῷ'),
        choice('εἰ ἄρα γε ψηλαφήσειαν αὐτὸν καὶ εὕροιεν. What mood are the verbs?', ['optative: “if perhaps they might grope for him and find him”', 'future indicative', 'aorist imperative'], 0, 'The optative, rare in the New Testament, expresses a hope or a possibility.', 'εἰ ἄρα γε ψηλαφήσειαν αὐτὸν καὶ εὕροιεν'),
        choice('ὡς καί τινες τῶν καθ’ ὑμᾶς ποιητῶν εἰρήκασιν· Τοῦ γὰρ καὶ γένος ἐσμέν. Whose words does Paul quote?', ['one of the Athenians’ own poets', 'the prophet Isaiah', 'Jesus'], 0, '“As some of your own poets have said”: Aratus, Phaenomena 5.', 'ὡς καί τινες τῶν καθ’ ὑμᾶς ποιητῶν εἰρήκασιν'),
        choice('γένος οὖν ὑπάρχοντες τοῦ θεοῦ οὐκ ὀφείλομεν νομίζειν… What does ὀφείλομεν govern?', ['the infinitive νομίζειν: “we ought not to think”', 'γένος', 'nothing'], 0, 'ὀφείλω + infinitive is “I ought to”. ὑπάρχοντες here is just “being”.', 'γένος οὖν ὑπάρχοντες τοῦ θεοῦ οὐκ ὀφείλομεν νομίζειν'),
        translate('ἐν αὐτῷ γὰρ ζῶμεν καὶ κινούμεθα καὶ ἐσμέν', ['For in him we live and move and have our being', 'For in him we live and move and are', 'In him we live and move and have our being', 'In him we live and move and are', 'For in him we live and move and exist', 'In him we live and move and exist']),
        match('Match each word to its meaning.', [
          ['ὑπάρχω', 'I am, exist'],
          ['ὀφείλω', 'I ought'],
          ['γένος', 'offspring'],
          ['ναός', 'temple'],
        ]),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'delta-5-2',
        title: 'Hebrews 11:1–6: by faith',
        summary: 'A definition of faith, then Abel and Enoch.',
        minutes: 14,
        objectives: ['Read Hebrews 11:1–6', 'Recognise the dative of means', 'Read δεῖ with an accusative and infinitive'],
      },
      [
        word('πίστις, -εως, ἡ', 'faith, trust; faithfulness', 'πίστις'),
        word('ἐλπίζω', 'I hope', 'ἐλπίζω'),
        word('προσφέρω', 'I bring to, offer (aor. προσήνεγκα)', 'προσφέρω'),
        word('θυσία, -ας, ἡ', 'sacrifice', 'θυσία'),
      ],
      () => [
        teach('Before you read', [
          'Hebrews is the most polished Greek in the New Testament. It opens with a definition: **Ἔστιν δὲ πίστις ἐλπιζομένων ὑπόστασις, πραγμάτων ἔλεγχος οὐ βλεπομένων**: “faith is the assurance of things hoped for, the proof of things not seen”.',
          'Then a refrain: **Πίστει**, “by faith”, a dative of means. **ἀδύνατον εὐαρεστῆσαι** drops ἐστίν: “(it is) impossible to please”. **πιστεῦσαι γὰρ δεῖ τὸν προσερχόμενον**: δεῖ takes an infinitive, and its subject, τὸν προσερχόμενον, goes in the accusative.',
        ]),
        textRead('gnt-heb-11-1-6', '1', '6', 'Hebrews 11:1–6'),
        choice('Πίστει πλείονα θυσίαν Ἅβελ παρὰ Κάϊν προσήνεγκεν τῷ θεῷ. What does Πίστει mean?', ['“by faith”: a dative of means', '“to faith”: an indirect object', '“faith” as the subject'], 0, 'The dative of means answers “how?”: by faith Abel offered a better sacrifice.', 'Πίστει πλείονα θυσίαν Ἅβελ παρὰ Κάϊν προσήνεγκεν τῷ θεῷ'),
        choice('ἐλπιζομένων… πραγμάτων… οὐ βλεπομένων. What are the participles?', ['present passive: “things hoped for”, “things not seen”', 'active: “hoping”, “not seeing”', 'future: “things that will be hoped”'], 0, '-όμενος is present middle/passive; here passive, agreeing with πραγμάτων.', 'ἐλπιζομένων ὑπόστασις, πραγμάτων ἔλεγχος οὐ βλεπομένων'),
        choice('πιστεῦσαι γὰρ δεῖ τὸν προσερχόμενον τῷ θεῷ. Who must believe?', ['the one who comes to God', 'God', 'Abel'], 0, 'τὸν προσερχόμενον is the accusative subject of πιστεῦσαι: “whoever comes to God must believe”.', 'πιστεῦσαι γὰρ δεῖ τὸν προσερχόμενον τῷ θεῷ'),
        translate('χωρὶς δὲ πίστεως ἀδύνατον εὐαρεστῆσαι', ['Without faith it is impossible to please God', 'And without faith it is impossible to please God', 'But without faith it is impossible to please God', 'Without faith it is impossible to please him', 'And without faith it is impossible to please him', 'Without faith it is impossible to please']),
        match('Match each word to its meaning.', [
          ['πίστις', 'faith'],
          ['ἐλπίζω', 'I hope'],
          ['θυσία', 'sacrifice'],
          ['προσφέρω', 'I offer'],
        ]),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'delta-5-3',
        title: 'Revelation 21:1–7: all things new',
        summary: 'A new heaven and earth, the holy city, and no more tears.',
        minutes: 13,
        objectives: ['Read Revelation 21:1–7', 'Read a run of futures', 'Recognise the participle ὁ νικῶν'],
      },
      [
        word('θρόνος, -ου, ὁ', 'throne', 'θρόνος'),
        word('καινός, -ή, -όν', 'new', 'καινός'),
        word('τέλος, -ους, τό', 'end, goal', 'τέλος', ['teleology']),
        word('νικάω', 'I conquer, overcome', 'νικάω'),
      ],
      () => [
        teach('Before you read', [
          'Revelation’s Greek is plain, with long chains of καί, and it ends the New Testament where Genesis began: heaven and earth.',
          'Count the futures: **σκηνώσει, ἔσονται, ἔσται, ἐξαλείψει, δώσω, κληρονομήσει, ἔσομαι**. **ὁ νικῶν** is a participle used as a noun, “the one who conquers”. Alpha and Omega, **τὸ Ἄλφα καὶ τὸ Ὦ**, are the first and last letters you learned.',
        ]),
        textRead('gnt-re-21-1-7', '1', '7', 'Revelation 21:1–7'),
        choice('Ἰδοὺ καινὰ ποιῶ πάντα. What does it mean?', ['Look, I am making all things new', 'Look, I made everything new', 'Look, all new things are made'], 0, 'ποιῶ, present: “I am making”. καινά is the predicate: “all things new”.', 'Ἰδοὺ καινὰ ποιῶ πάντα'),
        choice('ὁ νικῶν κληρονομήσει ταῦτα. What is ὁ νικῶν?', ['“the one who conquers”: a participle used as a noun', '“the victory”', '“he conquered”'], 0, 'Article + present participle: “the one who conquers will inherit these things”.', 'ὁ νικῶν κληρονομήσει ταῦτα'),
        choice('καὶ ὁ θάνατος οὐκ ἔσται ἔτι. What is ἔσται?', ['future of εἰμί: “will be”', 'present of εἰμί', 'subjunctive of εἰμί'], 0, 'ἔσται, “will be”: “and death will be no more”.', 'καὶ ὁ θάνατος οὐκ ἔσται ἔτι'),
        choice('ἐγὼ τὸ Ἄλφα καὶ τὸ Ὦ, ἡ ἀρχὴ καὶ τὸ τέλος. What do Alpha and Omega stand for?', ['the beginning and the end', 'the Father and the Son', 'heaven and earth'], 0, 'The first and last letters of the alphabet, explained at once: “the beginning and the end”.', 'ἐγὼ τὸ Ἄλφα καὶ τὸ Ὦ, ἡ ἀρχὴ καὶ τὸ τέλος'),
        translate('Καὶ εἶδον οὐρανὸν καινὸν καὶ γῆν καινήν', ['And I saw a new heaven and a new earth', 'Then I saw a new heaven and a new earth', 'I saw a new heaven and a new earth', 'And I saw a new sky and a new earth']),
        buildGreek('Build the Greek.', 'I am making all things new', ['καινὰ', 'ποιῶ', 'πάντα'], ['καινός', 'ἐποίησα']),
      ],
    ),
  ],
};
