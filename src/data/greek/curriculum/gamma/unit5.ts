import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, typed, match, table, ex, vex, textRead, buildGreek, buildEnglish, translate } from '../helpers.ts';

/** Gamma, Unit 5: the imperative. */
export const unit: CurriculumUnit = {
  id: 'gamma-5',
  n: 5,
  title: 'Commands: the imperative',
  blurb: 'Come, see, ask, forgive: the imperative, in the second and third person. The unit ends with the Lord’s Prayer, almost every line of which is a command.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'gamma-5-1',
        title: 'Loose! Let him loose!',
        summary: 'Present and aorist imperatives, active and middle, and the third-person “let him”.',
        minutes: 11,
        objectives: ['Recognise the present and aorist imperative', 'Translate third-person imperatives as “let…”', 'Know the aspect difference in commands'],
      },
      [
        word('μετανοέω', 'I repent, change my mind', 'μετανοέω'),
        word('δεῦτε', 'come! (plural)', 'δεῦτε'),
        word('ἰδού', 'look! see! (from ἴδε)', 'ἰδού'),
      ],
      () => [
        teach('The forms', [
          'Greek commands have second and third persons. The third person is “let him…”, “let them…”: ἐλθέτω ἡ βασιλεία σου, “let your kingdom come”.',
          'The aspect matters: a present imperative asks for something ongoing or habitual (“keep on…”); an aorist imperative for a single act (“do this”).',
        ], {
          table: table(['Present act.', 'Aorist act.', 'Aorist pass.'], [
            ['2nd sg.', 'λῦε', 'λῦσον', 'λύθητι'],
            ['3rd sg.', 'λυέτω', 'λυσάτω', 'λυθήτω'],
            ['2nd pl.', 'λύετε', 'λύσατε', 'λύθητε'],
            ['3rd pl.', 'λυέτωσαν', 'λυσάτωσαν', 'λυθήτωσαν'],
          ], 'The imperative'),
          tip: 'Middle: present λύου, λύεσθε; aorist λῦσαι, λύσασθε. Second aorists: ἐλθέ, ἰδέ, εἰπέ, λαβέ. εἰμί: ἴσθι, ἔστω, ἔστε.',
        }),
        teach('Commands you know already', [
          'You have met several: Ἀκούετε, “Listen!” (Mark 4:3); μετανοεῖτε καὶ πιστεύετε, “Repent and believe” (Mark 1:15); μείνατε ἐν ἐμοί, “Remain in me”. The second person plural imperative often looks like the indicative: context decides.',
        ], {
          examples: [vex('Mk 1:15', undefined, 'μετανοεῖτε καὶ πιστεύετε: present imperatives, an ongoing way of life.'), ex('ἔρχου καὶ ἴδε', 'come and see (John 1:46; 11:34)')],
        }),
        choice('What does λυσάτω mean?', ['let him loose', 'loose!', 'he loosed'], 0, '*-σάτω*: aorist imperative, third person singular: “let him loose”.', 'λυσάτω'),
        choice('ἐλθέτω ἡ βασιλεία σου means…', ['let your kingdom come', 'your kingdom came', 'your kingdom will come'], 0, 'ἐλθέτω, aorist imperative of ἔρχομαι (stem ἐλθ-), third person: “let it come, may it come”.', 'ἐλθέτω ἡ βασιλεία σου'),
        choice('Which is an aorist imperative?', ['πίστευσον', 'πίστευε', 'πιστεύεις'], 0, 'πίστευσον, with the aorist σ and *-ον*: “believe!” (once). πίστευε is present imperative, πιστεύεις indicative.'),
        typed('Type the aorist imperative of λέγω, “say!” (singular).', ['εἰπέ', 'ειπε', 'εἰπὲ'], 'εἰπέ, from the second aorist εἶπον.', undefined, 'From εἶπον.'),
        match('Match each command to its meaning.', [
          ['ἔρχου', 'come!'],
          ['ἴδε', 'see!'],
          ['μετανοεῖτε', 'repent! (all of you)'],
          ['ἔστω', 'let it be'],
        ]),
        buildEnglish('Translate into English.', 'μετανοεῖτε καὶ πιστεύετε ἐν τῷ εὐαγγελίῳ.', ['Repent', 'and', 'believe', 'in', 'the', 'gospel'], ['repented', 'believes', 'gospels']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'gamma-5-2',
        title: 'Give, forgive, do not: commands of μι-verbs, and prohibitions',
        summary: 'δός, ἄφες, θές; μή with the present imperative and the aorist subjunctive.',
        minutes: 10,
        objectives: ['Recognise δός and ἄφες', 'Translate prohibitions', 'Tell “stop doing” from “don’t start”'],
      },
      [
        word('ἀφίημι', 'I let go, leave; forgive (aor. imper. ἄφες)', 'ἀφίημι'),
        word('ἄρτος, -ου, ὁ', 'bread, loaf', 'ἄρτος'),
        word('σήμερον', 'today', 'σήμερον'),
      ],
      () => [
        teach('Short commands', [
          'The aorist imperatives of the μι-verbs are short and common: δός, “give!” (δίδωμι); ἄφες, “let go, forgive!” (ἀφίημι); θές, “put!” (τίθημι); στῆθι, “stand!” (ἵστημι).',
        ], {
          examples: [ex('δὸς ἡμῖν', 'give us'), ex('ἄφες ἡμῖν', 'forgive us'), ex('ἄφες αὐτούς', 'leave them, let them be')],
        }),
        teach('“Do not”', [
          'A prohibition uses μή, never οὐ. With the **present imperative** it often means “stop doing”, or “don’t make a habit of”: μὴ φοβοῦ, “stop being afraid”. With the **aorist subjunctive** it means “don’t (start to)”: μὴ φοβηθῇς, “do not be afraid”.',
        ], {
          examples: [vex('Lk 1:30', undefined, 'μὴ φοβοῦ: present imperative of φοβέομαι with μή.')],
        }),
        choice('What does δὸς ἡμῖν mean?', ['give us', 'he gave us', 'to give us'], 0, 'δός, aorist imperative of δίδωμι: “give us”.', 'δὸς ἡμῖν'),
        choice('μὴ φοβοῦ means…', ['do not be afraid, stop being afraid', 'he is not afraid', 'you were not afraid'], 0, 'μή + present imperative middle φοβοῦ: “do not fear”.', 'μὴ φοβοῦ'),
        choice('Why μή and not οὐ in μὴ κρίνετε (Matthew 7:1)?', ['Commands are negated with μή', 'κρίνετε is a participle', 'οὐ is only used with εἰμί'], 0, 'Everything outside the indicative (commands, subjunctives, participles, infinitives) takes μή.', 'μὴ κρίνετε'),
        typed('Type “forgive!” (aorist imperative of ἀφίημι, singular).', ['ἄφες', 'αφες'], 'ἄφες, as in the Lord’s Prayer.', undefined, 'Two syllables.'),
        match('Match each command to its verb.', [
          ['δός', 'δίδωμι'],
          ['ἄφες', 'ἀφίημι'],
          ['στῆθι', 'ἵστημι'],
          ['θές', 'τίθημι'],
        ]),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'gamma-5-3',
        title: 'Reading: the Lord’s Prayer',
        summary: 'Matthew 6:9–13: three “let” imperatives, then four requests.',
        minutes: 12,
        objectives: ['Read the Lord’s Prayer in Greek', 'Identify every imperative and its aspect', 'Say it from memory'],
      },
      [
        word('θέλημα, -ατος, τό', 'will, wish', 'θέλημα'),
        word('ἁγιάζω', 'I make holy, sanctify, hallow', 'ἁγιάζω'),
        word('πειρασμός, -οῦ, ὁ', 'temptation, trial, testing', 'πειρασμός'),
        word('ῥύομαι', 'I rescue, deliver', 'ῥύομαι'),
      ],
      () => [
        teach('Before you read', [
          'The prayer has two halves. First, three third-person aorist imperatives about God: ἁγιασθήτω, “let it be hallowed”; ἐλθέτω, “let it come”; γενηθήτω, “let it be done”. Then four requests for us, in the second person: δός, ἄφες, μὴ εἰσενέγκῃς (a prohibition, aorist subjunctive), ῥῦσαι (aorist middle imperative).',
          'Every one is an aorist: a single, decisive request.',
        ]),
        textRead('gnt-mt-6-9-13', '9', '13', 'Matthew 6:9–13', {
          intro: 'Read it aloud, then reveal each verse. Many people learn it by heart in Greek.',
        }),
        choice('ἁγιασθήτω τὸ ὄνομά σου. What is ἁγιασθήτω?', ['aorist passive imperative, “let it be hallowed”', 'aorist passive indicative', 'present imperative'], 0, '*-θήτω*: aorist passive imperative, third person singular.', 'ἁγιασθήτω τὸ ὄνομά σου'),
        choice('γενηθήτω τὸ θέλημά σου, ὡς ἐν οὐρανῷ καὶ ἐπὶ γῆς. What is asked?', ['that God’s will be done on earth as in heaven', 'that heaven come to earth', 'that we do our own will'], 0, 'γενηθήτω, “let it be done, come about”: “your will be done, as in heaven, also on earth”.', 'γενηθήτω τὸ θέλημά σου, ὡς ἐν οὐρανῷ καὶ ἐπὶ γῆς'),
        choice('καὶ μὴ εἰσενέγκῃς ἡμᾶς εἰς πειρασμόν. Why a subjunctive?', ['μή + aorist subjunctive is a prohibition: “do not lead us”', 'it is a purpose clause', 'it is a condition'], 0, 'μή with the aorist subjunctive, second person: “do not bring us into temptation”.', 'καὶ μὴ εἰσενέγκῃς ἡμᾶς εἰς πειρασμόν'),
        translate('τὸν ἄρτον ἡμῶν τὸν ἐπιούσιον δὸς ἡμῖν σήμερον.', ['Give us today our daily bread.', 'Give us this day our daily bread.', 'Give us today our bread for tomorrow.', 'Give us today our bread for the coming day.']),
        buildGreek('Build the Greek.', 'Our Father in heaven', ['Πάτερ', 'ἡμῶν', 'ὁ', 'ἐν', 'τοῖς', 'οὐρανοῖς'], ['πατήρ', 'ὑμῶν']),
      ],
    ),
  ],
};
