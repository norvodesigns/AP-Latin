import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, typed, match, table, ex, vex, textRead, buildGreek, buildEnglish, translate } from '../helpers.ts';

/** Beta, Unit 5: the second aorist. */
export const unit: CurriculumUnit = {
  id: 'beta-5',
  n: 5,
  title: 'The second aorist',
  blurb: 'He came, he saw, he said: the commonest verbs have aorists built on a different stem. The unit ends with the baptism of Jesus in Mark 1.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'beta-5-1',
        title: 'Came, saw, took: the second aorist',
        summary: 'ἔλαβον, ἦλθον, εἶδον, εἶπον: imperfect endings on a new stem.',
        minutes: 11,
        objectives: ['Recognise second aorists', 'Learn the second aorists of the commonest verbs', 'Tell a second aorist from an imperfect'],
      },
      [
        word('εὑρίσκω', 'I find (aorist εὗρον)', 'εὑρίσκω', ['eureka', 'heuristic']),
        word('ἀποθνῄσκω', 'I die (aorist ἀπέθανον)', 'ἀποθνῄσκω', ['euthanasia']),
        word('πίπτω', 'I fall (aorist ἔπεσον)', 'πίπτω'),
        word('ἄγω', 'I lead, bring (aorist ἤγαγον)', 'ἄγω', ['pedagogue']),
      ],
      () => [
        teach('A second way to make the aorist', [
          'Many of the commonest verbs don’t make their aorist with σα. Instead they use a different stem with the **imperfect’s endings**: λαμβάνω, ἔλαβον, “I took”. This is the **second aorist**. It means exactly what a first aorist means.',
          'Compare the imperfect ἐλάμβανον, “I was taking”, built on the present stem, with the aorist ἔλαβον, built on the short stem λαβ-. Same augment, same endings; the stem tells them apart.',
        ], {
          table: table(['Aorist', 'Meaning'], [
            ['λαμβάνω', 'ἔλαβον', 'I took'],
            ['ἔρχομαι', 'ἦλθον', 'I came, went'],
            ['ὁράω', 'εἶδον', 'I saw'],
            ['λέγω', 'εἶπον', 'I said'],
            ['βάλλω', 'ἔβαλον', 'I threw'],
            ['ἐσθίω', 'ἔφαγον', 'I ate'],
            ['ἔχω', 'ἔσχον', 'I had, got'],
            ['εὑρίσκω', 'εὗρον', 'I found'],
            ['ἀποθνῄσκω', 'ἀπέθανον', 'I died'],
            ['πίπτω', 'ἔπεσον', 'I fell'],
            ['ἄγω', 'ἤγαγον', 'I led'],
          ], 'Second aorists to learn'),
          tip: 'In Koine, some second aorists borrow first-aorist endings: εἶπαν, “they said”; ἦλθαν, “they came”. Same meaning.',
        }),
        choice('What does ἦλθεν mean?', ['he came', 'he was coming', 'he comes'], 0, 'ἦλθον is the second aorist of ἔρχομαι: ἦλθεν, “he came, went”.', 'ἦλθεν'),
        choice('What is the present of εἶδον?', ['ὁράω', 'οἶδα', 'δίδωμι'], 0, 'εἶδον, “I saw”, is the aorist of ὁράω. (οἶδα, “I know”, is a relative, as the next unit shows.)', 'εἶδον'),
        choice('Which is the aorist, not the imperfect?', ['ἐβάλλομεν', 'ἐβάλομεν'], 1, 'ἐβάλομεν has the short stem βαλ-: aorist, “we threw”. ἐβάλλομεν, with the present stem βαλλ-, is imperfect.'),
        typed('Type “they found” (εὑρίσκω, second aorist).', ['εὗρον', 'ευρον'], 'εὗρον is both “I found” and “they found”.', undefined, 'The stem is εὑρ-.'),
        match('Match each aorist to its meaning.', [
          ['ἔλαβον', 'I took'],
          ['ἔφαγον', 'I ate'],
          ['ἀπέθανεν', 'he died'],
          ['ἔπεσεν', 'it fell'],
        ]),
        teach('A verse', [
          'Mark’s parable of the sower tells what happened to the seed in a string of aorists.',
        ], {
          examples: [vex('Mk 4:4', undefined, 'ἐγένετο, “it happened”; ἔπεσεν, “fell”; ἦλθεν, “came”; κατέφαγεν, “ate up”: all second aorists.')],
        }),
        buildEnglish('Translate into English.', 'εἶδον τὸν κύριον.', ['I', 'saw', 'the', 'Lord'], ['see', 'Lords', 'know']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'beta-5-2',
        title: 'Middle second aorists, and ἔγνων',
        summary: 'ἐγένετο, “it happened”; ἀνέβη, “he went up”; ἔγνω, “he knew”.',
        minutes: 10,
        objectives: ['Recognise ἐγενόμην and other middle second aorists', 'Know the root aorists ἔγνων and ἀνέβην', 'Translate Καὶ ἐγένετο'],
      },
      [
        word('ἀναβαίνω', 'I go up (aorist ἀνέβην)', 'ἀναβαίνω', ['anabasis']),
        word('καταβαίνω', 'I go down (aorist κατέβην)', 'καταβαίνω'),
        word('φωνή, -ῆς, ἡ', 'voice, sound', 'φωνή', ['phonetic', 'telephone']),
      ],
      () => [
        teach('Middle second aorists', [
          'Middle-only verbs have middle second aorists, with the imperfect middle endings: γίνομαι → ἐγενόμην, “I became”; ἐγένετο, “it happened, came to be”. Καὶ ἐγένετο, “and it came to pass”, opens many a story in Luke.',
        ], {
          examples: [ex('ἐγένετο', 'it happened, he became'), ex('ἐγένοντο', 'they became'), ex('ἐπελάθοντο', 'they forgot')],
        }),
        teach('Root aorists', [
          'A few verbs add the endings straight to a long-vowel stem, with no thematic vowel: γινώσκω → ἔγνων, ἔγνως, ἔγνω, ἔγνωμεν, ἔγνωτε, ἔγνωσαν; βαίνω (in compounds) → ἔβην: ἀνέβη, “he went up”; κατέβη, “he came down”.',
        ], {
          table: table(['ἔγνων, I knew', 'ἀνέβην, I went up'], [
            ['1st sg.', 'ἔγνων', 'ἀνέβην'],
            ['2nd sg.', 'ἔγνως', 'ἀνέβης'],
            ['3rd sg.', 'ἔγνω', 'ἀνέβη'],
            ['1st pl.', 'ἔγνωμεν', 'ἀνέβημεν'],
            ['2nd pl.', 'ἔγνωτε', 'ἀνέβητε'],
            ['3rd pl.', 'ἔγνωσαν', 'ἀνέβησαν'],
          ], 'Root aorists'),
        }),
        choice('ὁ κόσμος αὐτὸν οὐκ ἔγνω (John 1:10). What does ἔγνω mean?', ['knew', 'knows', 'will know'], 0, 'ἔγνω, root aorist of γινώσκω: “the world did not know him”.', 'ὁ κόσμος αὐτὸν οὐκ ἔγνω'),
        choice('What does Καὶ ἐγένετο mean, at the start of a story?', ['And it came to pass, it happened', 'And he became', 'And he comes'], 0, 'ἐγένετο, aorist of γίνομαι: “and it happened”. Translate it “and it came about that…”, or just leave it out.', 'Καὶ ἐγένετο'),
        choice('ἀνέβη εἰς τὸ ὄρος means…', ['he went up the mountain', 'he came down the mountain', 'he goes up the mountain'], 0, 'ἀνέβη, root aorist of ἀναβαίνω, “he went up”.', 'ἀνέβη εἰς τὸ ὄρος'),
        typed('Type “they knew” (root aorist).', ['ἔγνωσαν', 'εγνωσαν'], 'ἔγνωσαν, third person plural of ἔγνων.', undefined, 'ἔγνω + σαν.'),
        match('Match each aorist to its present.', [
          ['ἐγένετο', 'γίνομαι'],
          ['ἔγνω', 'γινώσκω'],
          ['κατέβη', 'καταβαίνω'],
          ['εἶπεν', 'λέγω'],
        ]),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'beta-5-3',
        title: 'Reading: the baptism of Jesus',
        summary: 'Mark 1:9–11, a scene told in aorists, with the voice from heaven.',
        minutes: 11,
        objectives: ['Read Mark 1:9–11', 'Identify first and second aorists', 'Translate the voice from heaven'],
      },
      [
        word('εὐθύς', 'immediately, at once', 'εὐθύς'),
        word('ὕδωρ, ὕδατος, τό', 'water', 'ὕδωρ', ['hydrant', 'dehydrate']),
        word('ὡς', 'as, like; when', 'ὡς'),
      ],
      () => [
        teach('Before you read', [
          'Mark tells the baptism in three verses. ἦλθεν, εἶδεν and ἐγένετο are second aorists you know; εὐδόκησα, “I am well pleased”, is a first aorist. ἐβαπτίσθη, “he was baptized”, is an aorist passive, the next unit’s subject.',
          'εὐθύς, “immediately”, is Mark’s favourite word: he uses it more than forty times.',
        ]),
        textRead('gnt-mk-1-1-15', '9', '11', 'Mark 1:9–11', {
          intro: 'Read aloud, then reveal each verse.',
        }),
        choice('ἦλθεν Ἰησοῦς ἀπὸ Ναζαρὲτ τῆς Γαλιλαίας. What tense is ἦλθεν?', ['second aorist', 'imperfect', 'present'], 0, 'ἦλθεν, from ἔρχομαι: “Jesus came from Nazareth of Galilee”.', 'ἦλθεν Ἰησοῦς ἀπὸ Ναζαρὲτ τῆς Γαλιλαίας'),
        choice('εἶδεν σχιζομένους τοὺς οὐρανούς. What did he see?', ['the heavens being torn open', 'the heavens closed', 'the Spirit in heaven'], 0, 'εἶδεν, “he saw”; σχιζομένους, a participle, “being split”.', 'εἶδεν σχιζομένους τοὺς οὐρανούς'),
        choice('Σὺ εἶ ὁ υἱός μου ὁ ἀγαπητός. Who speaks?', ['a voice from heaven', 'John', 'Jesus'], 0, 'καὶ φωνὴ ἐγένετο ἐκ τῶν οὐρανῶν: “and a voice came from the heavens”.', 'Σὺ εἶ ὁ υἱός μου ὁ ἀγαπητός'),
        translate('Σὺ εἶ ὁ υἱός μου ὁ ἀγαπητός, ἐν σοὶ εὐδόκησα.', ['You are my beloved Son; in you I am well pleased.', 'You are my beloved Son, in you I am well pleased.', 'You are my beloved son; with you I am well pleased.', 'You are my beloved Son, with you I am well pleased.']),
        buildGreek('Build the Greek.', 'And a voice came from heaven.', ['καὶ', 'φωνὴ', 'ἐγένετο', 'ἐκ', 'τῶν', 'οὐρανῶν'], ['ἦλθεν', 'φωνῆς']),
      ],
    ),
  ],
};
