import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, match, table, textRead, buildGreek, translate } from '../helpers.ts';

/** Delta, Unit 1: how the Gospels begin. */
export const unit: CurriculumUnit = {
  id: 'delta-1',
  n: 1,
  title: 'How the Gospels begin',
  blurb: 'Mark’s opening and Luke’s Christmas story, read whole, with notes only where you need them.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'delta-1-1',
        title: 'Mark 1:1–8: a voice in the wilderness',
        summary: 'Mark starts with no birth story: a prophecy, then John the Baptist.',
        minutes: 14,
        objectives: ['Read Mark 1:1–8', 'Recognise γέγραπται and the genitive of comparison', 'Read participles used as titles'],
      },
      [
        word('ἔρημος, -ου, ἡ', 'wilderness, desert; (adj.) deserted', 'ἔρημος', ['hermit']),
        word('ἄγγελος, -ου, ὁ', 'messenger; angel', 'ἄγγελος'),
        word('πρόσωπον, -ου, τό', 'face; presence', 'πρόσωπον'),
        word('ὀπίσω', 'behind, after (+ gen.)', 'ὀπίσω'),
      ],
      () => [
        teach('Before you read', [
          'From here on you read whole passages. Every word you have not been taught is glossed, so read straight through and only stop for the notes.',
          '**Καθὼς γέγραπται**, “as it stands written”, is the standard way to quote Scripture: a perfect passive, written once and still in force. **ὁ βαπτίζων**, “the one baptizing”, is a participle used as a title, “the Baptizer”.',
          '**ὁ ἰσχυρότερός μου**: after a comparative, the genitive means “than”: “the one stronger than I”. **κύψας λῦσαι**: “having stooped, to untie”, an aorist participle and an infinitive.',
        ]),
        textRead('gnt-mk-1-1-15', '1', '8', 'Mark 1:1–8', { intro: 'Read the whole passage aloud once before you reveal any English.' }),
        choice('Καθὼς γέγραπται ἐν τῷ Ἠσαΐᾳ τῷ προφήτῃ. What is γέγραπται?', ['perfect passive: “it stands written”', 'aorist passive: “it was written once”', 'present: “he writes”'], 0, 'The reduplication γε- and the passive ending: a perfect. The writing still stands.', 'Καθὼς γέγραπται ἐν τῷ Ἠσαΐᾳ τῷ προφήτῃ'),
        choice('Ἔρχεται ὁ ἰσχυρότερός μου ὀπίσω μου. What does μου after ἰσχυρότερος mean?', ['than me', 'my', 'to me'], 0, 'After a comparative, the genitive is “than”: “the one stronger than I is coming after me”.', 'Ἔρχεται ὁ ἰσχυρότερός μου ὀπίσω μου'),
        choice('ἐγὼ ἐβάπτισα ὑμᾶς ὕδατι, αὐτὸς δὲ βαπτίσει ὑμᾶς ἐν πνεύματι ἁγίῳ. What contrast do the tenses make?', ['I baptized (aorist), he will baptize (future)', 'I baptize, he baptized', 'both are commands'], 0, 'ἐβάπτισα has the augment and σα; βαπτίσει is future. John’s work is done; the stronger one’s is to come.', 'ἐγὼ ἐβάπτισα ὑμᾶς ὕδατι, αὐτὸς δὲ βαπτίσει ὑμᾶς ἐν πνεύματι ἁγίῳ'),
        translate('φωνὴ βοῶντος ἐν τῇ ἐρήμῳ', ['A voice of one crying in the wilderness', 'A voice of one calling in the wilderness', 'The voice of one crying in the wilderness', 'The voice of one calling in the wilderness', 'A voice of someone shouting in the wilderness', 'A voice of one crying in the desert', 'A voice of one calling in the desert']),
        match('Match each word to its meaning.', [
          ['ἔρημος', 'wilderness'],
          ['ἄγγελος', 'messenger'],
          ['πρόσωπον', 'face'],
          ['ὀπίσω', 'behind, after'],
        ]),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'delta-1-2',
        title: 'Luke 2:1–7: no room',
        summary: 'Augustus orders a census; Joseph and Mary go to Bethlehem.',
        minutes: 13,
        objectives: ['Read Luke 2:1–7', 'Handle Ἐγένετο δέ', 'Translate the articular infinitive'],
      },
      [
        word('τόπος, -ου, ὁ', 'place, room', 'τόπος', ['topography']),
        word('ἕκαστος, -η, -ον', 'each, every', 'ἕκαστος'),
        word('τίκτω', 'I give birth to, bear (aor. ἔτεκον; aor. pass. ἐτέχθην)', 'τίκτω'),
      ],
      () => [
        teach('Two Lukan habits', [
          '**Ἐγένετο δέ…**, “and it came to pass”, is how the Greek Old Testament starts a story, and Luke copies it. Often it needs no translation at all: “In those days a decree went out…”.',
          'Luke loves the **infinitive with the article**. A preposition in front tells you how to take it, and the infinitive’s subject is in the accusative.',
        ], {
          table: table(['Greek', 'Meaning'], [
            ['διὰ τὸ + inf.', 'διὰ τὸ εἶναι αὐτὸν ἐξ οἴκου Δαυίδ', 'because he was of the house of David'],
            ['ἐν τῷ + inf.', 'ἐν τῷ εἶναι αὐτοὺς ἐκεῖ', 'while they were there'],
            ['τοῦ + inf.', 'αἱ ἡμέραι τοῦ τεκεῖν αὐτήν', 'the days for her to give birth'],
          ], 'The articular infinitive'),
        }),
        textRead('gnt-lk-2-1-20', '1', '7', 'Luke 2:1–7'),
        choice('ἐγένετο δὲ ἐν τῷ εἶναι αὐτοὺς ἐκεῖ… What does ἐν τῷ εἶναι αὐτοὺς ἐκεῖ mean?', ['while they were there', 'because they were there', 'so that they might be there'], 0, 'ἐν τῷ + infinitive: “in their being there”, that is, “while they were there”.', 'ἐγένετο δὲ ἐν τῷ εἶναι αὐτοὺς ἐκεῖ'),
        choice('διὰ τὸ εἶναι αὐτὸν ἐξ οἴκου καὶ πατριᾶς Δαυίδ. Why is αὐτόν accusative?', ['It is the subject of the infinitive εἶναι', 'It is the object of διά', 'It is the object of ἀνέβη'], 0, 'The subject of an infinitive goes in the accusative: “because of his being of the house of David”.', 'διὰ τὸ εἶναι αὐτὸν ἐξ οἴκου καὶ πατριᾶς Δαυίδ'),
        choice('καὶ ἔτεκεν τὸν υἱὸν αὐτῆς τὸν πρωτότοκον. What is ἔτεκεν?', ['second aorist of τίκτω: “she gave birth to”', 'imperfect of τίθημι', 'aorist of τελέω'], 0, 'ἔτεκον is the aorist of τίκτω: “she bore her firstborn son”.', 'καὶ ἔτεκεν τὸν υἱὸν αὐτῆς τὸν πρωτότοκον'),
        choice('διότι οὐκ ἦν αὐτοῖς τόπος ἐν τῷ καταλύματι. What does the dative αὐτοῖς do here?', ['shows possession: “they had no room”', 'shows the agent: “by them”', 'is the indirect object of a verb of speaking'], 0, 'εἰμί + dative is a common way to say “have”: “there was no place for them”.', 'διότι οὐκ ἦν αὐτοῖς τόπος ἐν τῷ καταλύματι'),
        translate('ἐπορεύοντο πάντες ἀπογράφεσθαι, ἕκαστος εἰς τὴν ἑαυτοῦ πόλιν.', ['Everyone went to be registered, each to his own town.', 'All were going to be registered, each to his own town.', 'Everyone went to register, each to his own town.', 'All went to be registered, each to his own city.', 'Everyone went to be registered, each to his own city.', 'All were going to register, each to his own town.', 'Everyone was going to register, each to his own town.']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'delta-1-3',
        title: 'Luke 2:8–20: shepherds',
        summary: 'Angels, a sign, and shepherds who go to see.',
        minutes: 15,
        objectives: ['Read Luke 2:8–20', 'Recognise the cognate accusative and the hortatory subjunctive', 'Follow participles in a narrative'],
      },
      [
        word('ποιμήν, -ένος, ὁ', 'shepherd', 'ποιμήν'),
        word('σημεῖον, -ου, τό', 'sign, miracle', 'σημεῖον', ['semiotics']),
        word('φόβος, -ου, ὁ', 'fear', 'φόβος', ['phobia']),
        word('σωτήρ, -ῆρος, ὁ', 'saviour', 'σωτήρ'),
      ],
      () => [
        teach('Before you read', [
          '**ἐφοβήθησαν φόβον μέγαν** is “they feared a great fear”: a verb with a noun of its own root, a Hebrew way to say “they were terrified”.',
          'The angel’s **Μὴ φοβεῖσθε** is a present imperative with μή, “stop being afraid”. **ἐτέχθη** is the aorist passive of τίκτω, “was born”. The shepherds say **Διέλθωμεν… καὶ ἴδωμεν**: hortatory subjunctives, “let us go… and see”.',
          'Most of the rest is participles: ἀγραυλοῦντες, φυλάσσοντες, σπεύσαντες, ἰδόντες, δοξάζοντες. Translate each one with “-ing” first, then tidy.',
        ]),
        textRead('gnt-lk-2-1-20', '8', '20', 'Luke 2:8–20'),
        choice('καὶ ἐφοβήθησαν φόβον μέγαν. Literally…', ['they feared a great fear', 'great fear feared them', 'they made the fear great'], 0, 'A cognate accusative: verb and noun from one root. In English, “they were terrified”.', 'καὶ ἐφοβήθησαν φόβον μέγαν'),
        choice('ὅτι ἐτέχθη ὑμῖν σήμερον σωτήρ. What is ἐτέχθη?', ['aorist passive of τίκτω: “was born”', 'perfect of τέκνον', 'future of τίθημι'], 0, 'θη marks the aorist passive: “a saviour was born to you today”.', 'ὅτι ἐτέχθη ὑμῖν σήμερον σωτήρ'),
        choice('Διέλθωμεν δὴ ἕως Βηθλέεμ καὶ ἴδωμεν τὸ ῥῆμα τοῦτο. What are the verbs?', ['hortatory subjunctives: “let us go… and see”', 'aorist indicatives: “we went… and saw”', 'futures: “we will go… and see”'], 0, 'First person plural subjunctive, no augment: “let us go over to Bethlehem and see this thing”.', 'Διέλθωμεν δὴ ἕως Βηθλέεμ καὶ ἴδωμεν τὸ ῥῆμα τοῦτο'),
        choice('ἡ δὲ Μαρία πάντα συνετήρει τὰ ῥήματα ταῦτα. Why the imperfect συνετήρει?', ['She kept on treasuring them: an ongoing action', 'It was a single moment', 'It is a command'], 0, 'Augment and present stem: imperfect, ongoing. Mary went on keeping these things.', 'ἡ δὲ Μαρία πάντα συνετήρει τὰ ῥήματα ταῦτα'),
        translate('Δόξα ἐν ὑψίστοις θεῷ καὶ ἐπὶ γῆς εἰρήνη', ['Glory to God in the highest, and on earth peace', 'Glory to God in the highest and on earth peace', 'Glory to God in the highest, and peace on earth', 'Glory to God in the highest and peace on earth', 'Glory to God in the highest heavens, and on earth peace']),
        buildGreek('Build the Greek.', 'Do not be afraid', ['Μὴ', 'φοβεῖσθε'], ['οὐ', 'φόβος']),
      ],
    ),
  ],
};
