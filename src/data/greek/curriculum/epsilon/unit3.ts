import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, match, table, textRead, translate } from '../helpers.ts';

/** Epsilon, Unit 3: the historians. */
export const unit: CurriculumUnit = {
  id: 'epsilon-3',
  n: 3,
  title: 'The historians: Herodotus and Thucydides',
  blurb: 'The first sentences of history: Herodotus in Ionic, Thucydides in hard Attic.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'epsilon-3-1',
        title: 'Herodotus: the first sentence of history',
        summary: 'Herodotus states his purpose, then reports what the Persians say.',
        minutes: 14,
        objectives: ['Recognise Ionic forms', 'Read Herodotus’ preface', 'Translate a purpose clause with ὡς'],
      },
      [
        word('ἱστορία (Ionic ἱστορίη), -ας, ἡ', 'inquiry, research; history', 'ἱστορία'),
        word('χρόνος, -ου, ὁ', 'time', 'χρόνος', ['chronology']),
        word('αἴτιος, -α, -ον', 'responsible, guilty; ἡ αἰτία, cause', 'αἴτιος', ['aetiology']),
      ],
      () => [
        teach('Ionic', [
          'Herodotus came from Halicarnassus and wrote in **Ionic**, the dialect of the eastern Aegean. It is Attic with a different accent: η where Attic has a long α, vowels left uncontracted, and no rough breathing in some words.',
        ], {
          table: table(['Ionic', 'Attic'], [
            ['η for ᾱ', 'ἱστορίης, ἡμέρῃ', 'ἱστορίας, ἡμέρᾳ'],
            ['uncontracted', 'καλεομένης, Περσέων', 'καλουμένης, Περσῶν'],
            ['ἐς', 'ἐς', 'εἰς'],
            ['-οισι', 'βαρβάροισι', 'βαρβάροις'],
          ], 'Ionic and Attic'),
        }),
        textRead('grc-hdt-1-pr', 'pr', '1.1', 'Herodotus, Histories 1, preface and 1.1'),
        choice('Ἡροδότου Ἁλικαρνησσέος ἱστορίης ἀπόδεξις ἥδε. What is ἱστορίης?', ['Ionic genitive of ἱστορίη (Attic ἱστορίας): “of the inquiry”', 'a verb: “he inquired”', 'nominative: “history”'], 0, 'Ionic η for Attic α. “This is the display of the inquiry of Herodotus of Halicarnassus.” Our word “history” starts here.', 'Ἡροδότου Ἁλικαρνησσέος ἱστορίης ἀπόδεξις ἥδε'),
        choice('ὡς μήτε τὰ γενόμενα ἐξ ἀνθρώπων τῷ χρόνῳ ἐξίτηλα γένηται. What does ὡς introduce?', ['purpose: “so that what men have done may not fade with time”', 'a comparison: “as”', 'a reason: “since”'], 0, 'ὡς + subjunctive is a purpose clause in classical Greek, like ἵνα.', 'ὡς μήτε τὰ γενόμενα ἐξ ἀνθρώπων τῷ χρόνῳ ἐξίτηλα γένηται'),
        choice('Περσέων μέν νυν οἱ λόγιοι Φοίνικας αἰτίους φασὶ γενέσθαι τῆς διαφορῆς. Whom do the Persian scholars blame?', ['the Phoenicians', 'the Greeks', 'the Persians themselves'], 0, 'Accusative and infinitive after φασί: “they say that the Phoenicians were the cause of the quarrel”.', 'Περσέων μέν νυν οἱ λόγιοι Φοίνικας αἰτίους φασὶ γενέσθαι τῆς διαφορῆς'),
        translate('Ἡροδότου Ἁλικαρνησσέος ἱστορίης ἀπόδεξις ἥδε', ['This is the display of the inquiry of Herodotus of Halicarnassus', 'This is the setting forth of the inquiry of Herodotus of Halicarnassus', 'This is the presentation of the research of Herodotus of Halicarnassus', 'Here is the display of the inquiry of Herodotus of Halicarnassus', 'This is the publication of the research of Herodotus of Halicarnassus', 'This is the showing forth of the inquiry of Herodotus of Halicarnassus']),
        match('Match each Ionic form to its Attic equivalent.', [
          ['ἱστορίη', 'ἱστορία'],
          ['ἡμέρῃ', 'ἡμέρᾳ'],
          ['καλεομένης', 'καλουμένης'],
          ['ἐς', 'εἰς'],
        ]),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'epsilon-3-2',
        title: 'Herodotus 1.2–3: the Phoenicians at Argos',
        summary: 'The Phoenicians sell their wares, and the king’s daughter comes down to the shore.',
        minutes: 13,
        objectives: ['Read a story told in reported speech', 'Recognise the Ionic pronoun οἱ', 'Follow accusative-and-infinitive narrative'],
      },
      [
        word('θυγάτηρ, -τρός, ἡ', 'daughter', 'θυγάτηρ'),
        word('βασιλεύς, -έως, ὁ', 'king (Ionic gen. βασιλέος)', 'βασιλεύς'),
      ],
      () => [
        teach('Before you read', [
          'Herodotus is still reporting what the Persians say, so the whole story runs in **accusative and infinitive**: ἀπικομένους δὲ τοὺς Φοίνικας… **διατίθεσθαι** τὸν φόρτον, “(they say that) the Phoenicians, having arrived…, set out their cargo”. Translate each infinitive as a past verb.',
          '**οἱ** without an accent is an old pronoun, “to him, to her”: τὸ δέ **οἱ** οὔνομα εἶναι, “and her name was”. οὔνομα is Ionic for ὄνομα.',
        ]),
        textRead('grc-hdt-1-pr', '1.2', '1.3', 'Herodotus, Histories 1.2–3'),
        choice('ἀπικομένους δὲ τούς Φοίνικας ἐς δὴ τὸ Ἄργος τοῦτο διατίθεσθαι τὸν φόρτον. Why is διατίθεσθαι an infinitive?', ['It is reported speech: Herodotus is still giving the Persians’ account', 'It expresses purpose', 'It is a command'], 0, 'The infinitive depends on φασί, “they say”, from the sentence before.', 'ἀπικομένους δὲ τούς Φοίνικας ἐς δὴ τὸ Ἄργος τοῦτο διατίθεσθαι τὸν φόρτον'),
        choice('τὸ δέ οἱ οὔνομα εἶναι… What is οἱ?', ['an Ionic pronoun: “to her” (her name was)', 'the plural article', 'the relative “who”'], 0, 'Dative of possession with εἶναι: “and to her the name was”, that is, “her name was Io”.', 'τὸ δέ οἱ οὔνομα εἶναι'),
        choice('πέμπτῃ δὲ ἢ ἕκτῃ ἡμέρῃ ἀπʼ ἧς ἀπίκοντο… When did the women come down?', ['on the fifth or sixth day after they arrived', 'five or six days before', 'on the first day'], 0, 'Dative of time when, with Ionic ἡμέρῃ: “on the fifth or sixth day from the one on which they arrived”.', 'πέμπτῃ δὲ ἢ ἕκτῃ ἡμέρῃ ἀπʼ ἧς ἀπίκοντο'),
        translate('πέμπτῃ δὲ ἢ ἕκτῃ ἡμέρῃ', ['On the fifth or sixth day', 'And on the fifth or sixth day', 'But on the fifth or sixth day', 'On the fifth or the sixth day']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'epsilon-3-3',
        title: 'Thucydides 1.1: the greatest war',
        summary: 'Thucydides says why he began writing the moment the war broke out.',
        minutes: 15,
        objectives: ['Read Thucydides’ opening', 'Recognise ξυν- and future infinitives', 'Handle compressed participles'],
      },
      [
        word('πόλεμος, -ου, ὁ', 'war', 'πόλεμος', ['polemic']),
        word('ἐλπίζω', 'I hope, expect', 'ἐλπίζω'),
        word('ἀδύνατος, -ον', 'impossible; unable', 'ἀδύνατος'),
      ],
      () => [
        teach('Before you read', [
          'Thucydides is the hardest prose you will meet: dense, compressed, packed with participles. Take his first sentence one participle at a time.',
          '**ξυνέγραψε** is old Attic for συνέγραψε, “wrote up”. **ἀρξάμενος εὐθὺς καθισταμένου** is “beginning as soon as it was starting”: the genitive absolute has no noun, the war is understood. **ἐλπίσας μέγαν τε ἔσεσθαι**, “expecting that it would be great”, has a future infinitive.',
        ]),
        textRead('grc-thuc-1-1', '1.1', '1.3', 'Thucydides 1.1'),
        choice('Θουκυδίδης Ἀθηναῖος ξυνέγραψε τὸν πόλεμον. What is ξυνέγραψε?', ['the old Attic form of συνέγραψε: “wrote up, composed”', 'an imperfect', 'a passive'], 0, 'ξύν is the older Attic spelling of σύν.', 'Θουκυδίδης Ἀθηναῖος ξυνέγραψε τὸν πόλεμον'),
        choice('ἐλπίσας μέγαν τε ἔσεσθαι καὶ ἀξιολογώτατον τῶν προγεγενημένων. What did Thucydides expect?', ['that the war would be great and more worth telling than any before', 'that it would end soon', 'that he would win it'], 0, 'ἔσεσθαι is the future infinitive of εἰμί; ἀξιολογώτατον, a superlative, “most worthy of account”.', 'ἐλπίσας μέγαν τε ἔσεσθαι καὶ ἀξιολογώτατον τῶν προγεγενημένων'),
        choice('κίνησις γὰρ αὕτη μεγίστη δὴ τοῖς Ἕλλησιν ἐγένετο. What is μεγίστη?', ['superlative of μέγας: “the greatest”', 'comparative: “greater”', 'an adverb'], 0, '“For this was the greatest upheaval the Greeks had known.”', 'κίνησις γὰρ αὕτη μεγίστη δὴ τοῖς Ἕλλησιν ἐγένετο'),
        choice('τὰ γὰρ πρὸ αὐτῶν… σαφῶς μὲν εὑρεῖν διὰ χρόνου πλῆθος ἀδύνατα ἦν. Why can earlier events not be known clearly?', ['because of the length of time', 'because no one wrote', 'because they were too small'], 0, 'διὰ χρόνου πλῆθος, “because of the great amount of time”.', 'τὰ γὰρ πρὸ αὐτῶν… σαφῶς μὲν εὑρεῖν διὰ χρόνου πλῆθος ἀδύνατα ἦν'),
        translate('Θουκυδίδης Ἀθηναῖος ξυνέγραψε τὸν πόλεμον τῶν Πελοποννησίων καὶ Ἀθηναίων', ['Thucydides, an Athenian, wrote the history of the war between the Peloponnesians and the Athenians', 'Thucydides, an Athenian, wrote up the war of the Peloponnesians and the Athenians', 'Thucydides the Athenian wrote the war of the Peloponnesians and Athenians', 'Thucydides the Athenian wrote up the war of the Peloponnesians and the Athenians', 'Thucydides, an Athenian, wrote the war of the Peloponnesians and the Athenians', 'Thucydides the Athenian wrote the history of the war of the Peloponnesians and the Athenians']),
      ],
    ),
  ],
};
