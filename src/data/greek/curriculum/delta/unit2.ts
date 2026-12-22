import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, match, textRead, buildGreek, translate } from '../helpers.ts';

/** Delta, Unit 2: the lost son, read whole. */
export const unit: CurriculumUnit = {
  id: 'delta-2',
  n: 2,
  title: 'Lost and found',
  blurb: 'Luke 15:11–32, the parable of the two sons, read from beginning to end.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'delta-2-1',
        title: 'Luke 15:11–16: a far country',
        summary: 'The younger son takes his share and spends it.',
        minutes: 13,
        objectives: ['Read Luke 15:11–16', 'Spot the genitive absolute', 'Feel the imperfect in “no one would give him”'],
      },
      [
        word('ἀγρός, -οῦ, ὁ', 'field, countryside', 'ἀγρός', ['agriculture']),
        word('χώρα, -ας, ἡ', 'country, region', 'χώρα'),
        word('μέρος, -ους, τό', 'part, share', 'μέρος'),
        word('πέμπω', 'I send', 'πέμπω'),
      ],
      () => [
        teach('Before you read', [
          'You read verses 17–20 in Gamma. Now the whole parable, starting at the start.',
          '**δός μοι** is the aorist imperative of δίδωμι. **συναγαγὼν πάντα**, “having gathered everything”, is an aorist participle. **δαπανήσαντος δὲ αὐτοῦ πάντα** is a genitive absolute: “when he had spent everything”.',
          'The last verse turns on two imperfects: **ἐπεθύμει**, “he kept longing”, and **οὐδεὶς ἐδίδου αὐτῷ**, “no one would give him anything”.',
        ]),
        textRead('gnt-lk-15-11-32', '11', '16', 'Luke 15:11–16'),
        choice('Πάτερ, δός μοι τὸ ἐπιβάλλον μέρος τῆς οὐσίας. What is δός?', ['aorist imperative of δίδωμι: “give”', 'aorist indicative: “he gave”', 'a noun: “gift”'], 0, 'The short command form, as in the Lord’s Prayer: “Father, give me the share of the property that falls to me”.', 'Πάτερ, δός μοι τὸ ἐπιβάλλον μέρος τῆς οὐσίας'),
        choice('δαπανήσαντος δὲ αὐτοῦ πάντα ἐγένετο λιμὸς ἰσχυρά. What is δαπανήσαντος αὐτοῦ?', ['a genitive absolute: “when he had spent”', 'a possessive: “his spending”', 'the subject of ἐγένετο'], 0, 'Participle and noun in the genitive, standing apart from the main clause: “when he had spent everything, a severe famine came”.', 'δαπανήσαντος δὲ αὐτοῦ πάντα ἐγένετο λιμὸς ἰσχυρά'),
        choice('καὶ οὐδεὶς ἐδίδου αὐτῷ. What does the imperfect add?', ['“no one would give him anything”: a state that went on', 'a single refusal on one day', 'a future threat'], 0, 'The imperfect describes the situation, not one event: day after day, nobody gave.', 'καὶ οὐδεὶς ἐδίδου αὐτῷ'),
        translate('Ἄνθρωπός τις εἶχεν δύο υἱούς.', ['A certain man had two sons.', 'A man had two sons.', 'There was a man who had two sons.', 'Some man had two sons.']),
        match('Match each word to its meaning.', [
          ['ἀγρός', 'field'],
          ['χώρα', 'country'],
          ['μέρος', 'share'],
          ['πέμπω', 'I send'],
        ]),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'delta-2-2',
        title: 'Luke 15:20–24: the father runs',
        summary: 'Compassion, a robe, a ring, and a feast.',
        minutes: 13,
        objectives: ['Read Luke 15:20–24', 'Recognise a string of aorist imperatives', 'Read the perfect participle ἀπολωλώς'],
      },
      [
        word('σπλαγχνίζομαι', 'I have compassion, am moved with pity', 'σπλαγχνίζομαι'),
        word('οὐκέτι', 'no longer', 'οὐκέτι'),
        word('ἀπόλλυμι', 'I destroy; (mid.) I perish, am lost (pf. ptc. ἀπολωλώς)', 'ἀπόλλυμι'),
        word('εὐφραίνω', 'I cheer; (pass.) I rejoice, celebrate', 'εὐφραίνω'),
      ],
      () => [
        teach('Before you read', [
          'Verse 20 has a genitive absolute (**ἔτι δὲ αὐτοῦ μακρὰν ἀπέχοντος**, “while he was still far off”) and then five verbs in a rush: εἶδεν, ἐσπλαγχνίσθη, δραμών, ἐπέπεσεν, κατεφίλησεν.',
          'The father’s orders are aorist imperatives: **ἐξενέγκατε, ἐνδύσατε, δότε, φέρετε, θύσατε**. Then **εὐφρανθῶμεν**, “let us celebrate”. The refrain **ἦν ἀπολωλὼς καὶ εὑρέθη** has a perfect participle, “he was in the state of being lost”, and an aorist passive, “he was found”.',
        ]),
        textRead('gnt-lk-15-11-32', '20', '24', 'Luke 15:20–24'),
        choice('εἶδεν αὐτὸν ὁ πατὴρ αὐτοῦ καὶ ἐσπλαγχνίσθη. What does ἐσπλαγχνίσθη mean?', ['he was filled with compassion', 'he became angry', 'he was ashamed'], 0, 'σπλάγχνα are the inner organs, where Greek felt pity: “he was moved with compassion”.', 'εἶδεν αὐτὸν ὁ πατὴρ αὐτοῦ καὶ ἐσπλαγχνίσθη'),
        choice('Ταχὺ ἐξενέγκατε στολὴν τὴν πρώτην. What is ἐξενέγκατε?', ['aorist imperative: “bring out!”', 'aorist indicative: “you brought out”', 'subjunctive: “that you may bring”'], 0, 'Addressed to the slaves, no augment in sense: a command. “Quickly, bring out the best robe.”', 'Ταχὺ ἐξενέγκατε στολὴν τὴν πρώτην'),
        choice('καὶ φαγόντες εὐφρανθῶμεν. What is εὐφρανθῶμεν?', ['hortatory subjunctive: “let us celebrate”', 'aorist indicative: “we celebrated”', 'future: “we will celebrate”'], 0, 'Aorist passive subjunctive, first plural: “and let us eat and celebrate”.', 'καὶ φαγόντες εὐφρανθῶμεν'),
        translate('οὗτος ὁ υἱός μου νεκρὸς ἦν καὶ ἀνέζησεν', ['This son of mine was dead and is alive again', 'This son of mine was dead and has come back to life', 'This my son was dead and is alive again', 'This son of mine was dead and came back to life', 'This son of mine was dead and has come to life again', 'My son here was dead and is alive again']),
        buildGreek('Build the Greek.', 'he was lost and was found', ['ἦν', 'ἀπολωλὼς', 'καὶ', 'εὑρέθη'], ['εὗρεν', 'ἀπώλετο']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'delta-2-3',
        title: 'Luke 15:25–32: the older brother',
        summary: 'Music, anger, and the father’s answer.',
        minutes: 14,
        objectives: ['Read Luke 15:25–32', 'Recognise the optative in an indirect question', 'Read ἔδει with infinitives'],
      },
      [
        word('πρεσβύτερος, -α, -ον', 'older; (noun) elder', 'πρεσβύτερος', ['presbyter']),
        word('ἔτος, -ους, τό', 'year', 'ἔτος'),
        word('φίλος, -ου, ὁ', 'friend', 'φίλος'),
        word('πάντοτε', 'always', 'πάντοτε'),
      ],
      () => [
        teach('Before you read', [
          '**ἐπυνθάνετο τί ἂν εἴη ταῦτα**: “he asked what these things might be”. εἴη is the optative of εἰμί, rare in the New Testament and a mark of Luke’s good style.',
          'The older son never says “my brother”. He says **ὁ υἱός σου οὗτος**, “this son of yours”, and **ὁ καταφαγών σου τὸν βίον**, “the one who ate up your living”. The father answers with **ὁ ἀδελφός σου οὗτος**, “this brother of yours”.',
          '**εὐφρανθῆναι δὲ καὶ χαρῆναι ἔδει**: ἔδει, “it was necessary”, takes infinitives, as δεῖ does.',
        ]),
        textRead('gnt-lk-15-11-32', '25', '32', 'Luke 15:25–32'),
        choice('ἐπυνθάνετο τί ἂν εἴη ταῦτα. What is εἴη?', ['optative of εἰμί: “what these things might be”', 'subjunctive of εἶμι', 'imperfect of εἰμί'], 0, 'The optative with ἄν, in a polite or uncertain question.', 'ἐπυνθάνετο τί ἂν εἴη ταῦτα'),
        choice('ὅτε δὲ ὁ υἱός σου οὗτος… ἦλθεν. Who is “this son of yours”?', ['the younger son, named with contempt', 'the older son himself', 'one of the servants'], 0, 'He will not call him brother. The father’s reply puts the word back: ὁ ἀδελφός σου οὗτος.', 'ὅτε δὲ ὁ υἱός σου οὗτος… ἦλθεν'),
        choice('ὠργίσθη δὲ καὶ οὐκ ἤθελεν εἰσελθεῖν. What happened?', ['He became angry and refused to go in', 'He was angered and went in', 'They were angry and would not let him in'], 0, 'ὠργίσθη, aorist passive in form, “he became angry”; οὐκ ἤθελεν, imperfect, “he was not willing”.', 'ὠργίσθη δὲ καὶ οὐκ ἤθελεν εἰσελθεῖν'),
        choice('εὐφρανθῆναι δὲ καὶ χαρῆναι ἔδει. What do the infinitives depend on?', ['ἔδει: “it was necessary to celebrate and rejoice”', 'a missing verb of saying', 'they are commands'], 0, 'ἔδει is the imperfect of δεῖ: “but we had to celebrate and be glad”.', 'εὐφρανθῆναι δὲ καὶ χαρῆναι ἔδει'),
        translate('Τέκνον, σὺ πάντοτε μετ’ ἐμοῦ εἶ', ['Child, you are always with me', 'Son, you are always with me', 'My child, you are always with me', 'My son, you are always with me']),
        match('Match each word to its meaning.', [
          ['πρεσβύτερος', 'older'],
          ['ἔτος', 'year'],
          ['φίλος', 'friend'],
          ['πάντοτε', 'always'],
        ]),
      ],
    ),
  ],
};
