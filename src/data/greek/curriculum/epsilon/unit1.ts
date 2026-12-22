import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, match, table, textRead, translate } from '../helpers.ts';

/** Epsilon, Unit 1: from Koine to Attic, with Aesop. */
export const unit: CurriculumUnit = {
  id: 'epsilon-1',
  n: 1,
  title: 'From Koine to Attic: Aesop',
  blurb: 'What changes when you step back four centuries, learned on three of Aesop’s fables.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'epsilon-1-1',
        title: 'Attic Greek, and the fox and the grapes',
        summary: 'ττ for σσ, ξύν for σύν, the living optative, and the original sour grapes.',
        minutes: 12,
        objectives: ['Know the main differences between Koine and Attic', 'Read the fable of the fox and the grapes', 'Expect the optative'],
      },
      [
        word('ἀλώπηξ, -εκος, ἡ', 'fox', 'ἀλώπηξ'),
        word('βούλομαι', 'I want, wish (aor. ἐβουλήθην, Attic also ἠβουλήθην)', 'βούλομαι'),
        word('ἀσθένεια, -ας, ἡ', 'weakness', 'ἀσθένεια'),
      ],
      () => [
        teach('You can already read Attic', [
          'The Greek of Athens in the fifth and fourth centuries BC is the parent of the Koine. The grammar you know is the same grammar. A few spellings differ, the optative is everywhere, and the little particles (μέν, δέ, γε, δή, οὖν) do more work.',
        ], {
          table: table(['Koine', 'Attic'], [
            ['σσ / ττ', 'θάλασσα, πράσσω', 'θάλαττα, πράττω'],
            ['σύν, εἰς', 'σύν, εἰς', 'ξύν (older Attic), ἐς (Thucydides)'],
            ['γίνομαι', 'γίνομαι, γινώσκω', 'γίγνομαι, γιγνώσκω'],
            ['optative', 'rare: μὴ γένοιτο', 'common, in wishes, indirect speech, and with ἄν'],
          ], 'Koine and Attic'),
          tip: 'Aesop’s fables were retold for centuries. This collection (Chambry’s) is in plain later Attic, the ideal bridge.',
        }),
        textRead('grc-aesop-fox-grapes', '1', '4', 'Aesop: the fox and the grapes'),
        choice('Ἀλώπηξ λιμώττουσα… What is λιμώττουσα?', ['present participle, feminine: “starving”', 'aorist indicative: “she starved”', 'a noun: “hunger”'], 0, 'λιμώττω, Attic ττ, “be starving”; -ουσα marks the feminine participle, agreeing with ἀλώπηξ.', 'Ἀλώπηξ λιμώττουσα'),
        choice('ἠβουλήθη αὐτῶν περιγενέσθαι καὶ οὐκ ἠδύνατο. What happened?', ['she wanted to get hold of them and could not', 'she got them and ate them', 'she did not want them'], 0, 'ἠβουλήθη, Attic aorist of βούλομαι with a long augment; ἠδύνατο, imperfect of δύναμαι.', 'ἠβουλήθη αὐτῶν περιγενέσθαι καὶ οὐκ ἠδύνατο'),
        choice('“Ὄμφακές εἰσιν.” Why does the fox say this?', ['to excuse her failure: the grapes must be unripe anyway', 'to warn the other animals', 'because they really were unripe'], 0, 'The moral says so: people who fail through weakness blame the circumstances.', '“Ὄμφακές εἰσιν.”'),
        choice('Which is the Attic spelling?', ['θάλαττα', 'θάλασσα'], 0, 'Attic has ττ where most other Greek, the Koine included, has σσ.'),
        translate('Ὄμφακές εἰσιν.', ['They are unripe.', 'They’re unripe.', 'They are sour.', 'They are not ripe.', 'The grapes are unripe.', 'They are green.']),
        match('Match each Koine form to its Attic equivalent.', [
          ['θάλασσα', 'θάλαττα'],
          ['σύν', 'ξύν'],
          ['γίνομαι', 'γίγνομαι'],
          ['εἰς', 'ἐς'],
        ]),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'epsilon-1-2',
        title: 'The fox and the goat',
        summary: 'A fox in a well, a thirsty goat, and a lesson about looking ahead.',
        minutes: 15,
        objectives: ['Read a whole fable', 'Recognise the optative in indirect speech', 'Read a contrary-to-fact condition with a pluperfect'],
      },
      [
        word('ἀνάγκη, -ης, ἡ', 'necessity, compulsion', 'ἀνάγκη'),
        word('πρότερος, -α, -ον', 'earlier; (adv.) πρότερον, first, before', 'πρότερος'),
        word('φρήν, φρενός, ἡ', 'mind, wits (often plural)', 'φρήν', ['frenzy']),
      ],
      () => [
        teach('Before you read', [
          'Two Attic habits to watch for. After a past verb of saying, Attic may put the reported verb in the **optative**: λέγουσα ὡς χρηστὸν **εἴη** τὸ ὕδωρ, “saying that the water was good”. Translate it as an ordinary past.',
          'The fox’s retort is a contrary-to-fact condition: **εἰ… εἶχες…, οὐ πρότερον ἂν κατεβεβήκεις**: “if you had…, you would not have gone down”.',
          '**ἅμα τῷ τὴν δίψαν σβέσαι** is an articular infinitive: “at the same time as quenching his thirst”.',
        ]),
        textRead('grc-aesop-fox-goat', '1', '12', 'Aesop: the fox and the goat'),
        choice('Ἀλώπηξ πεσοῦσα εἰς φρέαρ ὑπ’ ἀνάγκης ἔμεινε. What is πεσοῦσα?', ['aorist participle of πίπτω: “having fallen”', 'present participle of πείθω', 'future of πίνω'], 0, 'πεσ- is the aorist stem of πίπτω (ἔπεσον): “a fox, having fallen into a well, had to stay there”.', 'Ἀλώπηξ πεσοῦσα εἰς φρέαρ ὑπ’ ἀνάγκης ἔμεινε'),
        choice('λέγουσα ὡς χρηστὸν εἴη τὸ ὕδωρ. Why the optative εἴη?', ['indirect speech after a past verb: “saying that the water was good”', 'a wish: “may the water be good”', 'a purpose clause'], 0, 'The optative of indirect speech: Attic’s way of marking a report.', 'λέγουσα ὡς χρηστὸν εἴη τὸ ὕδωρ'),
        choice('εἰ τοσαύτας φρένας εἶχες ὅσας ἐν τῷ πώγωνί σου τρίχας… What kind of condition?', ['contrary to fact: the goat does not have the brains', 'a future possibility', 'a general truth'], 0, 'Past indicative in the “if” clause and ἄν in the “then” clause: “if you had as many brains as hairs in your beard”.', 'εἰ τοσαύτας φρένας εἶχες ὅσας ἐν τῷ πώγωνί σου τρίχας'),
        choice('τοὺς φρονίμους δεῖ πρότερον τὰ τέλη τῶν πραγμάτων σκοπεῖν. What is the moral?', ['sensible people must first consider how things will end', 'foxes cannot be trusted', 'never drink from a well'], 0, 'δεῖ + accusative + infinitive: “the sensible must first look at the ends of their undertakings”.', 'τοὺς φρονίμους δεῖ πρότερον τὰ τέλη τῶν πραγμάτων σκοπεῖν'),
        translate('Ἀλώπηξ πεσοῦσα εἰς φρέαρ ὑπ’ ἀνάγκης ἔμεινε.', ['A fox fell into a well and had to stay there.', 'A fox that had fallen into a well stayed there of necessity.', 'A fox, having fallen into a well, stayed there of necessity.', 'A fox fell into a well and was forced to stay.', 'A fox fell into a well and was forced to stay there.', 'A fox, having fallen into a well, had to stay there.', 'A fox that fell into a well had to stay there.']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'epsilon-1-3',
        title: 'The eagle and the fox',
        summary: 'A broken friendship and its punishment.',
        minutes: 15,
        objectives: ['Read a longer fable', 'Use ὁ μέν… ἡ δέ', 'Read οὐ τοσοῦτον… ὅσον'],
      },
      [
        word('ἀετός, -οῦ, ὁ', 'eagle', 'ἀετός'),
        word('φιλία, -ας, ἡ', 'friendship', 'φιλία'),
        word('ἐχθρός, -ά, -όν', 'hostile; (noun) enemy', 'ἐχθρός'),
        word('δένδρον, -ου, τό', 'tree', 'δένδρον', ['rhododendron']),
      ],
      () => [
        teach('Before you read', [
          '**ὁ μέν… ἡ δέ…**: the article with μέν and δέ means “the one… the other”. Here, the eagle (masculine) and the fox (feminine).',
          '**Ἐξελθούσης δὲ αὐτῆς** is a genitive absolute: “once when she had gone out”. **οὐ τοσοῦτον… ὅσον…** is “not so much… as…”.',
          'The moral begins **Ὁ λόγος δηλοῖ ὅτι**: “the story shows that”. λόγος here is just “story”.',
        ]),
        textRead('grc-aesop-eagle-fox', '1', '13', 'Aesop: the eagle and the fox'),
        choice('Καὶ δὴ ὁ μὲν ἀναβὰς ἐπί τι περίμηκες δένδρον… ἡ δὲ εἰσελθοῦσα εἰς τὸν ὑποκείμενον θάμνον… Who are ὁ μέν and ἡ δέ?', ['the eagle and the fox', 'the fox and her cubs', 'the eagle and his chicks'], 0, 'ὁ μέν… ἡ δέ: “the one (he, the eagle)… the other (she, the fox)”.', 'Καὶ δὴ ὁ μὲν ἀναβὰς ἐπί τι περίμηκες δένδρον'),
        choice('Ἐξελθούσης δὲ αὐτῆς ποτε ἐπὶ νομήν… What construction?', ['a genitive absolute: “once when she had gone out to feed”', 'a possessive: “her going out”', 'the object of a verb'], 0, 'Participle and pronoun in the genitive, apart from the main clause.', 'Ἐξελθούσης δὲ αὐτῆς ποτε ἐπὶ νομήν'),
        choice('οὐ τοσοῦτον ἐπὶ τῷ τῶν νεοττῶν θανάτῳ ἐλυπήθη ὅσον ἐπὶ τῇ ἀμύνῃ. What grieved her most?', ['that she could not take revenge', 'the death of her cubs', 'the loss of her home'], 0, '“She was grieved not so much at the death of her young as at (the matter of) revenge”: a land animal cannot chase a bird.', 'οὐ τοσοῦτον ἐπὶ τῷ τῶν νεοττῶν θανάτῳ ἐλυπήθη ὅσον ἐπὶ τῇ ἀμύνῃ'),
        choice('Ὁ λόγος δηλοῖ ὅτι… What is ὁ λόγος here?', ['the story, the fable', 'the Word', 'the reason'], 0, 'λόγος has a wide range: word, speech, account, story, reason. Context decides.', 'Ὁ λόγος δηλοῖ ὅτι'),
        match('Match each word to its meaning.', [
          ['ἀετός', 'eagle'],
          ['φιλία', 'friendship'],
          ['ἐχθρός', 'enemy'],
          ['δένδρον', 'tree'],
        ]),
      ],
    ),
  ],
};
