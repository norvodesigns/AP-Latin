import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, match, textRead, translate } from '../helpers.ts';

/** Delta, Unit 4: Paul. */
export const unit: CurriculumUnit = {
  id: 'delta-4',
  n: 4,
  title: 'Paul',
  blurb: 'Argument and hymn: Romans 8:28–39 and Colossians 1:15–20.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'delta-4-1',
        title: 'Romans 8:28–32: if God is for us',
        summary: 'A golden chain of aorists, then a run of questions.',
        minutes: 14,
        objectives: ['Read Romans 8:28–32', 'Follow the relative–demonstrative chain', 'Supply the missing ἐστίν'],
      },
      [
        word('δικαιόω', 'I justify, declare righteous', 'δικαιόω'),
        word('εἰκών, -όνος, ἡ', 'image, likeness', 'εἰκών', ['icon']),
        word('κλητός, -ή, -όν', 'called', 'κλητός'),
      ],
      () => [
        teach('Before you read', [
          'Paul argues in chains. **οὓς δὲ προώρισεν, τούτους καὶ ἐκάλεσεν**: “those whom he predestined, these he also called”. The relative ὅς is picked up by οὗτος, link after link.',
          'Greek often drops ἐστίν. **εἰ ὁ θεὸς ὑπὲρ ἡμῶν, τίς καθ’ ἡμῶν;** “If God is for us, who is against us?”',
          '**τοῖς ἀγαπῶσι τὸν θεόν** is a participle used as a noun, in the dative: “for those who love God”.',
        ]),
        textRead('gnt-ro-8-28-39', '28', '32', 'Romans 8:28–32'),
        choice('τοῖς ἀγαπῶσι τὸν θεὸν πάντα συνεργεῖ εἰς ἀγαθόν. What is τοῖς ἀγαπῶσι?', ['“for those who love”: a participle used as a noun', '“to the loved ones”: a passive', '“they love”: an indicative'], 0, 'Article + present participle, dative plural: “all things work together for good for those who love God”.', 'τοῖς ἀγαπῶσι τὸν θεὸν πάντα συνεργεῖ εἰς ἀγαθόν'),
        choice('οὓς δὲ προώρισεν, τούτους καὶ ἐκάλεσεν. How do οὓς and τούτους work?', ['“those whom… these he also called”', '“these whom… those he did not call”', '“he called them who called these”'], 0, 'The relative clause comes first and τούτους points back to it.', 'οὓς δὲ προώρισεν, τούτους καὶ ἐκάλεσεν'),
        choice('εἰ ὁ θεὸς ὑπὲρ ἡμῶν, τίς καθ’ ἡμῶν; What verb do you supply?', ['“is”: If God is for us, who is against us?', '“was”: If God was for us…', '“gave”: If God gave for us…'], 0, 'ἐστίν is left out in short, punchy clauses: the present is assumed.', 'εἰ ὁ θεὸς ὑπὲρ ἡμῶν, τίς καθ’ ἡμῶν;'),
        choice('ἀλλὰ ὑπὲρ ἡμῶν πάντων παρέδωκεν αὐτόν. What is παρέδωκεν?', ['aorist of παραδίδωμι: “he handed over”', 'perfect of δέω', 'imperfect of παρέρχομαι'], 0, 'The κ-aorist of a μι-verb: “but gave him up for us all”.', 'ἀλλὰ ὑπὲρ ἡμῶν πάντων παρέδωκεν αὐτόν'),
        translate('εἰ ὁ θεὸς ὑπὲρ ἡμῶν, τίς καθ’ ἡμῶν;', ['If God is for us, who is against us?', 'If God is for us, who can be against us?', 'If God is for us who is against us?', 'If God is for us, who can be against us']),
        match('Match each verb to its meaning.', [
          ['προορίζω', 'I predestine'],
          ['καλέω', 'I call'],
          ['δικαιόω', 'I justify'],
          ['δοξάζω', 'I glorify'],
        ]),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'delta-4-2',
        title: 'Romans 8:33–39: nothing can separate us',
        summary: 'Who will accuse? Who will condemn? Who will separate?',
        minutes: 14,
        objectives: ['Read Romans 8:33–39', 'Recognise future forms and πέπεισμαι', 'Read οὔτε… οὔτε'],
      },
      [
        word('χωρίζω', 'I separate', 'χωρίζω'),
        word('θλῖψις, -εως, ἡ', 'trouble, affliction', 'θλῖψις'),
        word('δύναμις, -εως, ἡ', 'power; miracle', 'δύναμις', ['dynamite']),
        word('λογίζομαι', 'I reckon, count, consider', 'λογίζομαι'),
      ],
      () => [
        teach('Before you read', [
          'Three questions, each with a future verb: **τίς ἐγκαλέσει…; τίς ὁ κατακρινῶν; τίς ἡμᾶς χωρίσει…;** Each answer is a participle: θεὸς ὁ δικαιῶν, Χριστὸς ὁ ἀποθανών.',
          '**πέπεισμαι** is the perfect passive of πείθω: “I have been persuaded”, so “I am convinced”. Then ten things joined by **οὔτε… οὔτε**, “neither… nor”, and one future, **δυνήσεται**, “will be able”.',
        ]),
        textRead('gnt-ro-8-28-39', '33', '39', 'Romans 8:33–39'),
        choice('τίς ἡμᾶς χωρίσει ἀπὸ τῆς ἀγάπης τοῦ Χριστοῦ; What is χωρίσει?', ['future: “will separate”', 'aorist: “separated”', 'present subjunctive'], 0, 'σ with a present-type ending, no augment: future.', 'τίς ἡμᾶς χωρίσει ἀπὸ τῆς ἀγάπης τοῦ Χριστοῦ;'),
        choice('πέπεισμαι γὰρ ὅτι… What does πέπεισμαι mean?', ['I am convinced (perfect passive of πείθω)', 'I suffered (aorist of πάσχω)', 'I will persuade'], 0, 'Reduplicated πε-, passive ending -μαι: “I have been persuaded”, so “I am sure”.', 'πέπεισμαι γὰρ ὅτι'),
        choice('ἀλλ’ ἐν τούτοις πᾶσιν ὑπερνικῶμεν διὰ τοῦ ἀγαπήσαντος ἡμᾶς. What is τοῦ ἀγαπήσαντος ἡμᾶς?', ['“him who loved us”: an aorist participle used as a noun', '“our love”', '“those whom we loved”'], 0, 'Article + aorist participle, genitive after διά: “through the one who loved us”.', 'ἀλλ’ ἐν τούτοις πᾶσιν ὑπερνικῶμεν διὰ τοῦ ἀγαπήσαντος ἡμᾶς'),
        choice('οὔτε θάνατος οὔτε ζωή means…', ['neither death nor life', 'not death but life', 'death and also life'], 0, 'οὔτε… οὔτε: “neither… nor”.', 'οὔτε θάνατος οὔτε ζωή'),
        translate('θεὸς ὁ δικαιῶν', ['It is God who justifies', 'God is the one who justifies', 'God is the one who justifies us', 'It is God who justifies us', 'God who justifies']),
        match('Match each word to its meaning.', [
          ['χωρίζω', 'I separate'],
          ['θλῖψις', 'trouble'],
          ['δύναμις', 'power'],
          ['λογίζομαι', 'I reckon'],
        ]),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'delta-4-3',
        title: 'Colossians 1:15–20: the image of the invisible God',
        summary: 'An early Christian hymn about Christ and creation.',
        minutes: 13,
        objectives: ['Read Colossians 1:15–20', 'Tell aorist from perfect passive', 'Read εἴτε… εἴτε'],
      },
      [
        word('κτίσις, -εως, ἡ', 'creation, creature', 'κτίσις'),
        word('ἐκκλησία, -ας, ἡ', 'church, assembly', 'ἐκκλησία', ['ecclesiastical']),
        word('αἷμα, -ατος, τό', 'blood', 'αἷμα', ['haemoglobin']),
        word('κεφαλή, -ῆς, ἡ', 'head', 'κεφαλή'),
      ],
      () => [
        teach('Before you read', [
          'Many scholars think Paul quotes a hymn here. It is built on relative clauses (**ὅς ἐστιν…**) and on the little phrase **τὰ πάντα**, “all things, the universe”.',
          'Watch two passives of κτίζω: **ἐκτίσθη**, aorist, “were created” (the event), and **ἔκτισται**, perfect, “have been created” (and stand so). **εἴτε… εἴτε** is “whether… or”.',
        ]),
        textRead('gnt-col-1-15-20', '15', '20', 'Colossians 1:15–20'),
        choice('ἐν αὐτῷ ἐκτίσθη τὰ πάντα… τὰ πάντα δι’ αὐτοῦ καὶ εἰς αὐτὸν ἔκτισται. What is the difference?', ['ἐκτίσθη is aorist (the act); ἔκτισται is perfect (the lasting result)', 'ἐκτίσθη is future; ἔκτισται is present', 'There is no difference in form'], 0, 'θη marks the aorist passive; reduplication and -ται the perfect passive.', 'ἐν αὐτῷ ἐκτίσθη τὰ πάντα'),
        choice('καὶ αὐτός ἐστιν ἡ κεφαλὴ τοῦ σώματος τῆς ἐκκλησίας. What is the body?', ['the church', 'the head', 'the world'], 0, 'τῆς ἐκκλησίας explains τοῦ σώματος: “the head of the body, the church”.', 'καὶ αὐτός ἐστιν ἡ κεφαλὴ τοῦ σώματος τῆς ἐκκλησίας'),
        choice('εἴτε θρόνοι εἴτε κυριότητες means…', ['whether thrones or dominions', 'neither thrones nor dominions', 'if thrones, then dominions'], 0, 'εἴτε… εἴτε lists alternatives: “whether… or”.', 'εἴτε θρόνοι εἴτε κυριότητες'),
        translate('καὶ αὐτός ἐστιν πρὸ πάντων', ['And he is before all things', 'He is before all things', 'And he himself is before all things', 'And he is before everything', 'He is before everything']),
        match('Match each word to its meaning.', [
          ['κτίσις', 'creation'],
          ['ἐκκλησία', 'church'],
          ['αἷμα', 'blood'],
          ['κεφαλή', 'head'],
        ]),
      ],
    ),
  ],
};
