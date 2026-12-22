import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, match, textRead, translate } from '../helpers.ts';

/** Epsilon, Unit 5: tragedy. */
export const unit: CurriculumUnit = {
  id: 'epsilon-5',
  n: 5,
  title: 'Tragedy: Sophocles’ “Ode to Man”',
  blurb: 'The most famous chorus in Greek tragedy, from Antigone: what humans can do, and what they cannot escape.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'epsilon-5-1',
        title: 'Antigone 332–352: many wonders',
        summary: 'Man crosses the sea, ploughs the earth, and tames the animals.',
        minutes: 15,
        objectives: ['Read a tragic chorus', 'Recognise Doric α in lyric', 'Weigh the double sense of δεινός'],
      },
      [
        word('δεινός, -ή, -όν', 'terrible, wondrous, awesome; clever', 'δεινός'),
        word('ἄνθρωπος, -ου, ὁ', 'human being', 'ἄνθρωπος'),
        word('πόντος, -ου, ὁ', 'sea (poetic)', 'πόντος'),
      ],
      () => [
        teach('Before you read', [
          'Tragic choruses sing in a lyric style with a Doric colour: **ᾱ** where Attic has η, as in **τὰν ὑπερτάταν, Γᾶν** for τὴν ὑπερτάτην, Γῆν.',
          'Everything hangs on the first line, **πολλὰ τὰ δεινὰ κοὐδὲν ἀνθρώπου δεινότερον πέλει**. δεινός is “awesome” in both directions: wonderful and terrible. ἀνθρώπου is a genitive of comparison, as in Mark’s ἰσχυρότερός μου. κοὐδέν is crasis for καὶ οὐδέν.',
        ]),
        textRead('grc-soph-ant-332-375', '333', '352', 'Sophocles, Antigone 332–352'),
        choice('πολλὰ τὰ δεινὰ κοὐδὲν ἀνθρώπου δεινότερον πέλει. What does ἀνθρώπου do?', ['genitive of comparison: “nothing is more awesome than man”', 'possessive: “man’s”', 'subject'], 0, 'After the comparative δεινότερον, the genitive means “than”.', 'πολλὰ τὰ δεινὰ κοὐδὲν ἀνθρώπου δεινότερον πέλει'),
        choice('What does δεινός mean in this ode?', ['both wonderful and terrible', 'only clever', 'only frightening'], 0, 'The ode admires human skill and fears it: the last stanza turns to crime and exile.'),
        choice('What is κοὐδέν?', ['crasis of καὶ οὐδέν: “and nothing”', 'a noun: “nothingness”', 'an adverb: “not at all”'], 0, 'The coronis over the υ marks the merged words.', 'κοὐδέν'),
        choice('θεῶν τε τὰν ὑπερτάταν, Γᾶν. What is τὰν… Γᾶν in Attic?', ['τὴν… Γῆν: “Earth, highest of the gods”', 'τὸν… γάμον', 'τὰς… γυναῖκας'], 0, 'Doric ᾱ for Attic η, as choral lyric prefers.', 'θεῶν τε τὰν ὑπερτάταν, Γᾶν'),
        translate('πολλὰ τὰ δεινὰ κοὐδὲν ἀνθρώπου δεινότερον πέλει.', ['Many are the wonders, and nothing is more wonderful than man.', 'Wonders are many, and none is more wonderful than man.', 'Many things are awesome, and nothing is more awesome than man.', 'Many things are terrible, and nothing is more terrible than man.', 'There are many wonders, and nothing is more wonderful than man.', 'Many are the wonders, and none is more wonderful than man.']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'epsilon-5-2',
        title: 'Antigone 354–375: all-resourceful, but not against death',
        summary: 'Speech, thought, cities and medicine; only death has no cure. Then the turn to law.',
        minutes: 15,
        objectives: ['Finish the ode', 'Read the paired words παντοπόρος / ἄπορος and ὑψίπολις / ἄπολις', 'Recognise a wish in the optative'],
      },
      [
        word('πόλις, -εως, ἡ', 'city, city-state', 'πόλις'),
        word('νόμος, -ου, ὁ', 'law, custom', 'νόμος'),
        word('τέχνη, -ης, ἡ', 'skill, art, craft', 'τέχνη', ['technique']),
        word('φεύγω', 'I flee, escape', 'φεύγω'),
      ],
      () => [
        teach('Before you read', [
          'Sophocles builds in pairs: **παντοπόρος· ἄπορος**, “all-resourceful; without resource (he meets nothing)”, and **ὑψίπολις· ἄπολις**, “high in his city; cityless”. The first word praises, the second warns.',
          '**Ἅιδα μόνον φεῦξιν οὐκ ἐπάξεται**: from Hades, death, alone he will win no escape. The chorus ends with a wish in the optative, **μήτ’ ἐμοὶ παρέστιος γένοιτο**, “may he never share my hearth”: the same γένοιτο as Paul’s μὴ γένοιτο.',
        ]),
        textRead('grc-soph-ant-332-375', '354', '375', 'Sophocles, Antigone 354–375'),
        choice('Ἅιδα μόνον φεῦξιν οὐκ ἐπάξεται. What can man not escape?', ['death (Hades) alone', 'disease', 'the weather'], 0, '“From Hades alone he will procure no escape”; even diseases he has found ways to flee.', 'Ἅιδα μόνον φεῦξιν οὐκ ἐπάξεται'),
        choice('παντοπόρος· ἄπορος ἐπʼ οὐδὲν ἔρχεται τὸ μέλλον. What does it mean?', ['all-resourceful: he meets nothing in the future without resource', 'he has no resources for the future', 'he travels everywhere'], 0, 'πόρος is a way through; παντο-πόρος has a way through everything, ἄ-πορος has none.', 'παντοπόρος· ἄπορος ἐπʼ οὐδὲν ἔρχεται τὸ μέλλον'),
        choice('ὑψίπολις· ἄπολις ὅτῳ τὸ μὴ καλὸν ξύνεστι. Who becomes ἄπολις, “cityless”?', ['the one who lives with what is not right', 'the one who honours the laws', 'every stranger'], 0, 'The one who honours the laws is ὑψίπολις, high in his city; the reckless wrongdoer is cast out.', 'ὑψίπολις· ἄπολις ὅτῳ τὸ μὴ καλὸν'),
        choice('μήτʼ ἐμοὶ παρέστιος γένοιτο. What is γένοιτο?', ['optative of wish: “may he never be”', 'aorist indicative', 'a purpose clause'], 0, 'The same optative as μὴ γένοιτο: a prayer that something not happen.', 'μήτʼ ἐμοὶ παρέστιος γένοιτο'),
        match('Match each word to its meaning.', [
          ['πόλις', 'city'],
          ['νόμος', 'law'],
          ['τέχνη', 'skill'],
          ['φεύγω', 'I flee'],
        ]),
      ],
    ),
  ],
};
