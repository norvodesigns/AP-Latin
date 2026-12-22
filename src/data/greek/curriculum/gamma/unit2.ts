import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, typed, match, table, ex, vex, textRead, buildGreek, buildEnglish, translate } from '../helpers.ts';

/** Gamma, Unit 2: aorist and perfect participles, the genitive absolute. */
export const unit: CurriculumUnit = {
  id: 'gamma-2',
  n: 2,
  title: 'Having done: aorist participles',
  blurb: 'λύσας, ἐλθών, λυθείς: participles for what happened first, the genitive absolute, and the perfect participle. The unit ends with the lost son coming home.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'gamma-2-1',
        title: 'λύσας, ἐλθών: the aorist participle',
        summary: 'Participles with no augment: “having loosed”, “after he came”.',
        minutes: 12,
        objectives: ['Recognise first and second aorist participles', 'Translate them as prior to the main verb', 'Know the passive participle λυθείς'],
      },
      [
        word('ἀνίστημι', 'I raise; (intrans.) I rise, stand up (aor. ptc. ἀναστάς)', 'ἀνίστημι'),
        word('προσέρχομαι', 'I come to, approach (+ dat.)', 'προσέρχομαι'),
        word('προσκυνέω', 'I worship, bow down to', 'προσκυνέω'),
      ],
      () => [
        teach('No augment outside the indicative', [
          'The augment means past time, and only the indicative has it. So the aorist participle has the aorist stem with **no augment**: λύσας (not ἔλυσας), “having loosed”; ἐλθών (stem ἐλθ-, from ἦλθον), “having come”.',
          'An aorist participle usually describes something that happened **before** the main verb: ἐλθὼν εἶδεν, “having come, he saw”, “when he had come, he saw”, “he came and saw”.',
        ], {
          table: table(['Masc.', 'Fem.', 'Neut.'], [
            ['1st aor. act.', 'λύσας, -αντος', 'λύσασα', 'λῦσαν'],
            ['1st aor. mid.', 'λυσάμενος', 'λυσαμένη', 'λυσάμενον'],
            ['2nd aor. act.', 'ἐλθών, -όντος', 'ἐλθοῦσα', 'ἐλθόν'],
            ['2nd aor. mid.', 'γενόμενος', 'γενομένη', 'γενόμενον'],
            ['Aor. passive', 'λυθείς, -έντος', 'λυθεῖσα', 'λυθέν'],
          ], 'Aorist participles (nominative)'),
          tip: 'Second aorist active participles look like present participles with the accent on the end: ἐλθών, ἰδών, εἰπών, λαβών, εὑρών.',
        }),
        choice('What does ἀκούσας mean?', ['having heard, when he had heard', 'hearing', 'he heard'], 0, 'ἀκου- + σας, no augment: aorist participle, “having heard”.', 'ἀκούσας'),
        choice('What is the present of ἰδών?', ['ὁράω', 'οἶδα', 'εἰμί'], 0, 'ἰδών is the aorist participle of ὁράω (aorist εἶδον, stem ἰδ-): “having seen”.', 'ἰδών'),
        choice('ἀναστὰς ἦλθεν πρὸς τὸν πατέρα (Luke 15:20) means…', ['he got up and went to his father', 'standing, he was going to his father', 'he will get up and go'], 0, 'ἀναστάς, aorist participle of ἀνίστημι: “having got up”, best as “he got up and…”.', 'ἀναστὰς ἦλθεν πρὸς τὸν πατέρα'),
        choice('ὁ βαπτισθείς means…', ['the one who was baptized', 'the one who baptizes', 'baptizing'], 0, '*-θεις* is the aorist passive participle: with the article, “the one who was baptized”.', 'ὁ βαπτισθείς'),
        typed('Type the aorist participle of λέγω (“having said”, masculine nominative).', ['εἰπών', 'ειπων'], 'εἶπον → stem εἰπ-, participle εἰπών.', undefined, 'From εἶπον.'),
        match('Match each participle to its meaning.', [
          ['λαβών', 'having taken'],
          ['εὑρών', 'having found'],
          ['γενόμενος', 'having become'],
          ['προσελθών', 'having come to'],
        ]),
        teach('A verse', [
          'The magi’s visit, Matthew 2:11, strings three aorist participles before its main verbs.',
        ], {
          examples: [vex('Mt 2:11', undefined, 'ἐλθόντες… πεσόντες… ἀνοίξαντες: “having come… having fallen down… having opened”. The main verbs are εἶδον, προσεκύνησαν, προσήνεγκαν.')],
        }),
        buildEnglish('Translate into English.', 'ἐλθὼν εἶδεν.', ['He', 'came', 'and', 'saw'], ['comes', 'sees', 'will']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'gamma-2-2',
        title: 'The genitive absolute and the perfect participle',
        summary: 'While he was still far off; the things that are written.',
        minutes: 11,
        objectives: ['Recognise a genitive absolute', 'Translate it as a clause', 'Recognise perfect participles like γεγραμμένος'],
      },
      [
        word('ἔτι', 'still, yet', 'ἔτι'),
        word('μακράν', 'far, far off', 'μακράν'),
        word('ὀψία, -ας, ἡ', 'evening', 'ὀψία'),
      ],
      () => [
        teach('A clause in the genitive', [
          'When a participle and its own subject have nothing to do with the rest of the sentence, Greek puts both in the **genitive**. This is the **genitive absolute** (“absolute” means “loosed”, standing apart). Translate it as a clause with “when”, “while” or “after”.',
        ], {
          examples: [
            ex('ἔτι αὐτοῦ μακρὰν ἀπέχοντος', 'while he was still far off (Luke 15:20)'),
            ex('ὀψίας δὲ γενομένης', 'when evening had come'),
            vex('Mt 1:20', undefined, 'ταῦτα δὲ αὐτοῦ ἐνθυμηθέντος: “when he had considered these things”, a genitive absolute.'),
          ],
          tip: 'A noun or pronoun and a participle, both genitive, at the start of a sentence: think “genitive absolute” and reach for “when”.',
        }),
        teach('The perfect participle', [
          'The perfect participle has reduplication and states a lasting result: λελυκώς, “having loosed”; γεγραμμένος, “written, standing written”; ὁ ἀπεσταλμένος, “the one who has been sent”. The middle/passive ends in *-μένος*; the active in *-κώς, -κυῖα, -κός*.',
        ], {
          examples: [ex('τὰ γεγραμμένα', 'the things that are written'), ex('ἀπολωλώς', 'lost (Luke 15:24, from ἀπόλλυμι)')],
        }),
        choice('ἔτι δὲ αὐτοῦ μακρὰν ἀπέχοντος, εἶδεν αὐτὸν ὁ πατήρ. How do you translate the genitives?', ['while he was still far off', 'his father being far off', 'of the one who was far off'], 0, 'αὐτοῦ… ἀπέχοντος is a genitive absolute: “while he was still a long way off, his father saw him”.', 'ἔτι δὲ αὐτοῦ μακρὰν ἀπέχοντος, εἶδεν αὐτὸν ὁ πατήρ'),
        choice('ὀψίας δὲ γενομένης means…', ['when evening had come', 'the evening became', 'of the evening that had come'], 0, 'Noun and participle in the genitive, standing apart: a genitive absolute of time.', 'ὀψίας δὲ γενομένης'),
        choice('What is γεγραμμένον?', ['perfect passive participle, “written”', 'aorist participle, “having written”', 'present participle, “writing”'], 0, 'Reduplication γε- and *-μενον*: perfect middle/passive participle.', 'γεγραμμένον'),
        typed('Type the genitive of αὐτός that would start a genitive absolute “while he was speaking” (αὐτοῦ λαλοῦντος).', ['αὐτοῦ', 'αυτου'], 'αὐτοῦ λαλοῦντος: “while he was speaking”.', undefined, 'Masculine genitive singular.'),
        match('Match each phrase to its meaning.', [
          ['αὐτοῦ λέγοντος', 'while he was speaking'],
          ['τοῦ ἡλίου δύναντος', 'as the sun was setting'],
          ['τὰ γεγραμμένα', 'the things written'],
          ['ὁ ἀπεσταλμένος', 'the one who has been sent'],
        ]),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'gamma-2-3',
        title: 'Reading: the lost son comes home',
        summary: 'Luke 15:17–20, full of participles, and a genitive absolute at the turning point.',
        minutes: 13,
        objectives: ['Read Luke 15:17–20', 'Translate aorist participles in sequence', 'Find the genitive absolute'],
      },
      [
        word('ἁμαρτάνω', 'I sin (aorist ἥμαρτον)', 'ἁμαρτάνω'),
        word('ἄξιος, -ία, -ον', 'worthy', 'ἄξιος', ['axiom']),
        word('ἐνώπιον', 'before, in the sight of (+ gen.)', 'ἐνώπιον'),
      ],
      () => [
        teach('Before you read', [
          'The younger son has spent everything and is feeding pigs. He comes to himself (εἰς ἑαυτὸν ἐλθών, “having come to himself”), rehearses a speech, and sets off. Then the father sees him.',
          'Watch the participles carry the action: ἐλθών, ἀναστάς, δραμών (“having run”, from τρέχω). And find the genitive absolute in verse 20.',
        ]),
        textRead('gnt-lk-15-11-32', '17', '20', 'Luke 15:17–20', {
          intro: 'Read aloud, then reveal each verse. ἔφη is “he said”.',
        }),
        choice('Πάτερ, ἥμαρτον εἰς τὸν οὐρανὸν καὶ ἐνώπιόν σου. What is ἥμαρτον?', ['aorist of ἁμαρτάνω, “I sinned”', 'imperfect, “I was sinning”', 'a noun, “sins”'], 0, 'ἥμαρτον, second aorist: “Father, I have sinned against heaven and before you.”', 'Πάτερ, ἥμαρτον εἰς τὸν οὐρανὸν καὶ ἐνώπιόν σου'),
        choice('οὐκέτι εἰμὶ ἄξιος κληθῆναι υἱός σου. What is κληθῆναι?', ['aorist passive infinitive, “to be called”', 'aorist passive indicative', 'a participle'], 0, 'κληθῆναι, “to be called”: the infinitive, which the next unit teaches.', 'οὐκέτι εἰμὶ ἄξιος κληθῆναι υἱός σου'),
        choice('καὶ δραμὼν ἐπέπεσεν ἐπὶ τὸν τράχηλον αὐτοῦ. Who ran?', ['the father', 'the son', 'a servant'], 0, 'The subject is still ὁ πατὴρ αὐτοῦ: he ran (δραμών), fell on his neck and kissed him.', 'καὶ δραμὼν ἐπέπεσεν ἐπὶ τὸν τράχηλον αὐτοῦ'),
        translate('καὶ ἀναστὰς ἦλθεν πρὸς τὸν πατέρα ἑαυτοῦ.', ['And he got up and went to his father.', 'And having got up he went to his own father.', 'So he got up and went to his father.', 'And he arose and came to his father.']),
        buildGreek('Build the Greek.', 'Father, I have sinned.', ['Πάτερ', 'ἥμαρτον'], ['πατήρ', 'ἁμαρτάνω']),
      ],
    ),
  ],
};
