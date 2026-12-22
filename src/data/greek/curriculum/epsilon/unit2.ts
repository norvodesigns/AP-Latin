import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, textRead, translate } from '../helpers.ts';

/** Epsilon, Unit 2: Athenian prose: Plato and Lysias. */
export const unit: CurriculumUnit = {
  id: 'epsilon-2',
  n: 2,
  title: 'Athens: Plato and Lysias',
  blurb: 'Socrates on his way to court, Socrates in court, and an Athenian husband on trial for murder.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'epsilon-2-1',
        title: 'Plato, Euthyphro 2a–2b: what’s new, Socrates?',
        summary: 'Socrates meets Euthyphro outside the court and explains that he has been indicted.',
        minutes: 15,
        objectives: ['Read the opening of a Platonic dialogue', 'Follow the speakers', 'Hear the particles γε, δή, που'],
      },
      [
        word('νέος, -α, -ον', 'new, young; νεώτερον, something new', 'νέος'),
        word('ὦ', 'O (with the vocative)', 'ὦ'),
        word('γραφή, -ῆς, ἡ', 'writing; (Attic law) public indictment', 'γραφή'),
      ],
      () => [
        teach('Before you read', [
          'A dialogue names its speakers: **ΕΥΘ.** is Euthyphro, **ΣΩ.** Socrates. Socrates is about to be tried (399 BC); Euthyphro is prosecuting his own father.',
          'Plato’s Greek is conversational. **τί νεώτερον… γέγονεν;** “what’s new?” (“what newer thing has happened?”). **πάνυ γε**, “very much so”, is a plain “yes”. **γε** stresses the word before it; **δή** means “indeed, now”; **που** means “I suppose”.',
          'Attic law had private suits, **δίκαι**, and public prosecutions, **γραφαί**. Socrates insists on the difference.',
        ]),
        textRead('grc-pl-euthphr-2a-3a', '2a', '2b', 'Plato, Euthyphro 2a–2b'),
        choice('τί νεώτερον, ὦ Σώκρατες, γέγονεν; What does Euthyphro ask?', ['“What’s new, Socrates?”', '“Who is younger, Socrates?”', '“When were you born, Socrates?”'], 0, 'νεώτερον, “something newer”, with the perfect γέγονεν: “what new thing has happened?”', 'τί νεώτερον, ὦ Σώκρατες, γέγονεν;'),
        choice('οὔτοι δὴ Ἀθηναῖοί γε, ὦ Εὐθύφρων, δίκην αὐτὴν καλοῦσιν ἀλλὰ γραφήν. What is Socrates facing?', ['a public indictment (γραφή), not a private suit', 'a private suit (δίκη)', 'no case at all'], 0, 'A γραφή was a prosecution brought on behalf of the city, as for impiety.', 'οὔτοι δὴ Ἀθηναῖοί γε, ὦ Εὐθύφρων, δίκην αὐτὴν καλοῦσιν ἀλλὰ γραφήν'),
        choice('ΕΥΘ. ἀλλὰ σὲ ἄλλος; ΣΩ. πάνυ γε. What does πάνυ γε mean?', ['“Certainly”, “quite so”', '“Not at all”', '“Perhaps”'], 0, 'πάνυ, “altogether”, strengthened by γε: Greek’s favourite “yes”.', 'ΕΥΘ. ἀλλὰ σὲ ἄλλος; ΣΩ. πάνυ γε.'),
        choice('ὀνομάζουσι μέντοι αὐτόν, ὡς ἐγᾦμαι, Μέλητον. Who has indicted Socrates?', ['Meletus', 'Euthyphro', 'the king archon'], 0, '“They call him Meletus, I think.” ἐγᾦμαι is crasis for ἐγὼ οἶμαι.', 'ὀνομάζουσι μέντοι αὐτόν, ὡς ἐγᾦμαι, Μέλητον'),
        translate('τίς οὗτος;', ['Who is this?', 'Who is he?', 'Who is this man?', 'Who is that?', 'Who is that man?']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'epsilon-2-2',
        title: 'Plato, Apology 17a–17b: men of Athens',
        summary: 'Socrates begins his defence: his accusers lied, and he is no clever speaker.',
        minutes: 16,
        objectives: ['Read the opening of the Apology', 'Recognise a fear clause with μή', 'Read the potential optative'],
      },
      [
        word('κατήγορος, -ου, ὁ', 'accuser', 'κατήγορος', ['category']),
        word('ἀληθής, -ές', 'true; τἀληθῆ (= τὰ ἀληθῆ), the truth', 'ἀληθής'),
        word('δεινός, -ή, -όν', 'terrible; clever; δεινὸς λέγειν, clever at speaking', 'δεινός'),
      ],
      () => [
        teach('Before you read', [
          'Socrates opens as Paul did in Athens: **ὦ ἄνδρες Ἀθηναῖοι**. Three constructions carry the passage.',
          '**ὀλίγου**, “by a little”, means “almost”: ὀλίγου ἐμαυτοῦ ἐπελαθόμην, “I almost forgot myself”.',
          'After a verb of caution, **μή** + subjunctive means “lest, that… not”: εὐλαβεῖσθαι **μὴ** ὑπ’ ἐμοῦ **ἐξαπατηθῆτε**, “to beware that you are not deceived by me”.',
          'The optative with **ἄν** is “would”: **ὁμολογοίην ἂν** ἔγωγε, “I would agree”.',
        ]),
        textRead('grc-pl-ap-17a-18a', '17a', '17b', 'Plato, Apology 17a–17b'),
        choice('ὅτι μὲν ὑμεῖς, ὦ ἄνδρες Ἀθηναῖοι, πεπόνθατε ὑπὸ τῶν ἐμῶν κατηγόρων, οὐκ οἶδα. What does Socrates say?', ['He does not know how the jurors have been affected by his accusers', 'He knows the jurors have suffered', 'He does not know who his accusers are'], 0, 'πεπόνθατε, perfect of πάσχω: “how you have been affected”.', 'ὅτι μὲν ὑμεῖς, ὦ ἄνδρες Ἀθηναῖοι, πεπόνθατε ὑπὸ τῶν ἐμῶν κατηγόρων, οὐκ οἶδα'),
        choice('ὀλίγου ἐμαυτοῦ ἐπελαθόμην, οὕτω πιθανῶς ἔλεγον. What does this mean?', ['I almost forgot who I was, they spoke so persuasively', 'I forgot a little of what they said', 'They forgot themselves, I spoke so well'], 0, 'ὀλίγου, “almost”; ἐπελαθόμην, aorist of ἐπιλανθάνομαι + genitive.', 'ὀλίγου ἐμαυτοῦ ἐπελαθόμην, οὕτω πιθανῶς ἔλεγον'),
        choice('ὡς χρῆν ὑμᾶς εὐλαβεῖσθαι μὴ ὑπʼ ἐμοῦ ἐξαπατηθῆτε. What does μή introduce?', ['a fear: “that you might be deceived by me”', 'a command: “do not be deceived”', 'a condition'], 0, 'After a verb of fearing or caution, μή + subjunctive: “lest”.', 'ὡς χρῆν ὑμᾶς εὐλαβεῖσθαι μὴ ὑπʼ ἐμοῦ ἐξαπατηθῆτε'),
        choice('ὁμολογοίην ἂν ἔγωγε οὐ κατὰ τούτους εἶναι ῥήτωρ. What is ὁμολογοίην ἄν?', ['potential optative: “I would agree”', 'a wish: “may I agree”', 'a future: “I will agree”'], 0, 'Optative + ἄν: “I would admit that I am an orator, though not of their kind”.', 'ὁμολογοίην ἂν ἔγωγε οὐ κατὰ τούτους εἶναι ῥήτωρ'),
        translate('ὑμεῖς δέ μου ἀκούσεσθε πᾶσαν τὴν ἀλήθειαν', ['But you will hear the whole truth from me', 'You will hear the whole truth from me', 'But you will hear from me the whole truth', 'You will hear from me the whole truth', 'But from me you will hear the whole truth']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'epsilon-2-3',
        title: 'Lysias 1.4–5: the case for the defence',
        summary: 'Euphiletus killed his wife’s lover. Now he must persuade the jury it was lawful.',
        minutes: 15,
        objectives: ['Read a speech from an Athenian court', 'Follow a long sentence of οὔτε… οὔτε', 'Recognise crasis'],
      },
      [
        word('πράττω (Koine πράσσω)', 'I do, act (aor. ἔπραξα)', 'πράσσω'),
        word('τιμωρία, -ας, ἡ', 'vengeance, punishment', 'τιμωρία'),
        word('ἀρχή, -ῆς, ἡ', 'beginning; rule; ἐξ ἀρχῆς, from the start', 'ἀρχή'),
      ],
      () => [
        teach('Before you read', [
          'Lysias wrote speeches for others to deliver. Here Euphiletus, an ordinary Athenian, is on trial for killing Eratosthenes, whom he caught with his wife. His defence: the law allowed it.',
          'The sentence in section 4 is a list of what he must show, each item a verb after **ὡς**, “that”. Then three **οὔτε**s: no enmity, not for money, no other gain.',
          '**τἀληθῆ** is crasis, two words run together: τὰ ἀληθῆ, “the truth”.',
        ]),
        textRead('grc-lys-1-1-5', '4', '5', 'Lysias 1.4–5'),
        choice('τοῦτό με δεῖν ἐπιδεῖξαι, ὡς ἐμοίχευεν Ἐρατοσθένης τὴν γυναῖκα τὴν ἐμήν. What must he show?', ['that Eratosthenes seduced his wife', 'that his wife was innocent', 'that he did not know Eratosthenes'], 0, 'ὡς introduces what he must prove; ἐμοίχευεν is imperfect: an affair that went on.', 'τοῦτό με δεῖν ἐπιδεῖξαι, ὡς ἐμοίχευεν Ἐρατοσθένης τὴν γυναῖκα τὴν ἐμήν'),
        choice('οὔτε χρημάτων ἕνεκα ἔπραξα ταῦτα, ἵνα πλούσιος ἐκ πένητος γένωμαι. What does he deny?', ['that he did it for money, to become rich instead of poor', 'that he was ever poor', 'that he did it at all'], 0, 'ἔπραξα, aorist of πράττω; ἵνα + subjunctive, purpose.', 'οὔτε χρημάτων ἕνεκα ἔπραξα ταῦτα, ἵνα πλούσιος ἐκ πένητος γένωμαι'),
        choice('οὐδὲν παραλείπων, ἀλλὰ λέγων τἀληθῆ. What is τἀληθῆ?', ['crasis of τὰ ἀληθῆ: “the truth”', 'a verb: “he forgets”', 'a dative: “to the truth”'], 0, 'Crasis merges an article with the next word; the mark over α (the coronis) shows it.', 'οὐδὲν παραλείπων, ἀλλὰ λέγων τἀληθῆ'),
        choice('ἐὰν ὑμῖν εἰπεῖν ἅπαντα δυνηθῶ τὰ πεπραγμένα. What is his only hope?', ['if he can tell them everything that happened', 'if they pardon him', 'if Eratosthenes’ family forgives him'], 0, 'ἐάν + subjunctive δυνηθῶ: “if I can tell you all that was done”.', 'ἐὰν ὑμῖν εἰπεῖν ἅπαντα δυνηθῶ τὰ πεπραγμένα'),
        translate('ἐγὼ τοίνυν ἐξ ἀρχῆς ὑμῖν ἅπαντα ἐπιδείξω τὰ ἐμαυτοῦ πράγματα', ['So I will show you all my affairs from the beginning', 'I will therefore show you all my affairs from the beginning', 'So I will set out all my affairs to you from the beginning', 'Well then, I will show you all my affairs from the start', 'So I will show you all my affairs from the start', 'I will set out to you all my affairs from the beginning']),
      ],
    ),
  ],
};
