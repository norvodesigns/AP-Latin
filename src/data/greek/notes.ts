import type { GreekEnglish, GreekStage } from './types.ts';

/**
 * What Lectio says about each Greek reading: how hard it is, a summary, why
 * it matters, and (for the few texts with no public-domain translation)
 * Lectio's own English, written to follow the Greek closely.
 */
export interface GreekNote {
  stage: GreekStage;
  summary: string;
  context: string;
  notice?: string[];
  english?: GreekEnglish[];
  /** Who wrote `english`, when it is ours. */
  translation?: string;
}

const OURS = 'Lectio (a close translation for readers of the Greek)';

export const GREEK_NOTES: Record<string, GreekNote> = {
  /* --- The New Testament -------------------------------------------- */
  'gnt-1jn-4-7-21': {
    stage: 1,
    summary: '“Beloved, let us love one another, for love is from God.” The letter’s great meditation on love.',
    context: 'First John has the simplest Greek in the New Testament: short sentences, a small vocabulary used over and over, and the verb “to be” everywhere. It is where most teachers send students for their first real reading.',
    notice: ['ὁ θεὸς ἀγάπη ἐστίν (4:8, 16): no article on ἀγάπη, so it is the predicate: “God is love”, not “love is God”.', 'ἀγαπῶμεν (4:7, 19): the same form is “we love” or “let us love”; context decides.'],
  },
  'gnt-jn-1-1-18': {
    stage: 1,
    summary: 'The prologue of John: the Word who was with God, through whom all things were made, became flesh.',
    context: 'John writes in plain words and short clauses, but thinks in large ideas: λόγος, φῶς, ζωή, δόξα, ἀλήθεια. The prologue rewards a slow first reading more than almost anything in Greek.',
    notice: ['θεὸς ἦν ὁ λόγος (1:1): the article marks the subject, so “the Word was God”.', 'ἐγένετο (1:3, 6, 14), “came to be, happened, became”, against ἦν, “was”: things come to be; the Word simply is.'],
  },
  'gnt-jn-3-1-21': {
    stage: 1,
    summary: 'Nicodemus comes to Jesus by night and hears that he must be born ἄνωθεν, “again” or “from above”.',
    context: 'A conversation built on a double meaning. ἄνωθεν means both “again” and “from above”; Nicodemus hears one, Jesus means the other. The chapter also holds the most quoted verse in the New Testament, 3:16.',
    notice: ['ἄνωθεν (3:3, 7): “from above” and “again” at once.', 'οὕτως γὰρ ἠγάπησεν (3:16): οὕτως is “in this way, so”: “for God loved the world in this way”.'],
  },
  'gnt-mt-6-9-13': {
    stage: 1,
    summary: 'The Lord’s Prayer, as Matthew gives it.',
    context: 'Five verses, nearly every word common, and a string of aorist imperatives: ἐλθέτω, γενηθήτω, δός, ἄφες, ῥῦσαι. A good first look at commands.',
    notice: ['ἁγιασθήτω τὸ ὄνομά σου: third-person command, “let your name be made holy”.', 'σου after its noun: Greek puts the unemphatic “your” after the word, not before.'],
  },
  'gnt-mt-5-1-16': {
    stage: 1,
    summary: 'The Sermon on the Mount begins: the Beatitudes, then salt and light.',
    context: 'The Beatitudes are built from one pattern repeated nine times: μακάριοι οἱ… ὅτι…, “blessed are the…, for…”. Each line is short and the repetition does half the reading for you.',
    notice: ['μακάριοι οἱ πτωχοί: no verb; Greek leaves out “are”.', 'ὅτι αὐτῶν ἐστιν ἡ βασιλεία: αὐτῶν first for emphasis, “theirs is the kingdom”.'],
  },
  'gnt-mk-1-1-15': {
    stage: 2,
    summary: '“The beginning of the gospel of Jesus Christ”: John the Baptist, the baptism of Jesus, and the first preaching.',
    context: 'Mark writes fast, joining sentence to sentence with καί and loving the word εὐθύς, “immediately”. His Greek is simple and vivid, and his gospel the shortest.',
    notice: ['καὶ εὐθύς (1:10, 12): Mark’s favourite way to move the story on.', 'ἐγένετο… ἦλθεν (1:9): “it happened… he came”, a Semitic way to begin a scene.'],
  },
  'gnt-mk-4-1-9': {
    stage: 2,
    summary: 'The parable of the sower, told from a boat to a crowd on the shore.',
    context: 'A parable told in the plainest narrative Greek: aorists for what happened to each seed, and a string of short clauses joined by καί.',
    notice: ['ὃ μὲν… ἄλλο… ἄλλα (4:4–8): “some… other… others”, the parable’s frame.', 'ὃς ἔχει ὦτα ἀκούειν ἀκουέτω (4:9): “let whoever has ears to hear, hear”.'],
  },
  'gnt-jn-15-1-11': {
    stage: 2,
    summary: '“I am the true vine.” Abide in me, and bear much fruit.',
    context: 'One of the “I am” sayings of John, and a passage built around a single verb, μένω, “remain, abide”, used ten times in these eleven verses.',
    notice: ['μείνατε ἐν ἐμοί (15:4): an aorist command, “remain in me”.', 'ἐὰν μή… οὐ δύναται (15:4): a condition with ἐάν and the subjunctive.'],
  },
  'gnt-lk-15-11-32': {
    stage: 2,
    summary: 'The parable of the lost son, his father, and his older brother.',
    context: 'Luke is the finest storyteller of the Gospel writers, and this is his finest story: clean narrative in the aorist, two speeches, and a father who runs.',
    notice: ['εἰς ἑαυτὸν δὲ ἐλθών (15:17): “coming to himself”, an aorist participle.', 'ἔτι δὲ αὐτοῦ μακρὰν ἀπέχοντος (15:20): a genitive absolute, “while he was still far off”.'],
  },
  'gnt-lk-2-1-20': {
    stage: 2,
    summary: 'The decree of Augustus, the birth in Bethlehem, and the shepherds in the fields.',
    context: 'Luke begins like a historian, naming the emperor and the governor, then turns to the shepherds and the angels. Narrative Greek at its most familiar.',
    notice: ['ἐγένετο δὲ ἐν ταῖς ἡμέραις ἐκείναις (2:1): “and it happened in those days”.', 'δόξα ἐν ὑψίστοις θεῷ (2:14): no verb, as in many hymns.'],
  },
  'gnt-jn-11-32-44': {
    stage: 2,
    summary: 'Jesus weeps at the tomb of Lazarus, then calls him out.',
    context: 'The shortest verse in the New Testament is here (11:35, ἐδάκρυσεν ὁ Ἰησοῦς), and the most commanding: Λάζαρε, δεῦρο ἔξω.',
    notice: ['ἐδάκρυσεν (11:35): an aorist, “he burst into tears”.', 'δεῦρο ἔξω (11:43): “here, out!” No verb is needed.'],
  },
  'gnt-jn-20-11-18': {
    stage: 2,
    summary: 'Mary Magdalene weeps outside the empty tomb and mistakes the risen Jesus for the gardener.',
    context: 'A scene of recognition turning on one word: her own name. The dialogue is short and the Greek simple.',
    notice: ['Μαριάμ… Ῥαββουνι (20:16): she knows him when he says her name.', 'μή μου ἅπτου (20:17): present imperative with μή, “stop holding me”.'],
  },
  'gnt-re-21-1-7': {
    stage: 2,
    summary: 'The new heaven and the new earth, and the holy city coming down out of heaven.',
    context: 'Revelation’s Greek is unusual, sometimes rough, and very readable. This vision of the end is among its best-known passages.',
    notice: ['ἰδοὺ καινὰ ποιῶ πάντα (21:5): “look, I am making all things new”.', 'τὸ Ἄλφα καὶ τὸ Ὦ (21:6): the first and last letters of the alphabet.'],
  },
  'gnt-1co-13-1-13': {
    stage: 3,
    summary: 'Paul’s hymn to love: without it, tongues and prophecy and knowledge are nothing.',
    context: 'Paul at his most rhetorical: conditions stacked one on another, then a list of what love does and does not do, then the three that remain.',
    notice: ['ἐὰν… ἀγάπην δὲ μὴ ἔχω (13:1–3): “if… but I have not love”, three times.', 'ἡ ἀγάπη μακροθυμεῖ (13:4): a run of verbs where English uses adjectives, “love is patient”.'],
  },
  'gnt-1co-15-1-11': {
    stage: 3,
    summary: 'The gospel Paul received and passed on: that Christ died, was buried, was raised, and appeared.',
    context: 'Probably the oldest Christian creed we have, quoted by Paul about twenty years after the events. Notice the perfect ἐγήγερται, “he has been raised”, among the aorists.',
    notice: ['ὅτι… ὅτι… ὅτι (15:3–5): the creed’s clauses, each introduced by “that”.', 'ἐγήγερται (15:4): a perfect, “he has been raised and remains so”.'],
  },
  'gnt-php-2-5-11': {
    stage: 3,
    summary: 'The Christ hymn: he emptied himself, took the form of a slave, and was exalted.',
    context: 'Often thought to be an early hymn that Paul quotes. Its participles carry the story: ὑπάρχων, λαβών, γενόμενος, εὑρεθείς.',
    notice: ['ἑαυτὸν ἐκένωσεν (2:7): “he emptied himself”.', 'ἵνα… πᾶν γόνυ κάμψῃ (2:10): a purpose clause with the subjunctive.'],
  },
  'gnt-col-1-15-20': {
    stage: 3,
    summary: 'He is the image of the invisible God, the firstborn of all creation.',
    context: 'Another hymn, built on relative clauses and prepositions: ἐν αὐτῷ, δι’ αὐτοῦ, εἰς αὐτόν. A good passage for prepositions.',
    notice: ['ὅς ἐστιν (1:15, 18): each stanza begins “who is…”.', 'τὰ πάντα δι’ αὐτοῦ καὶ εἰς αὐτὸν ἔκτισται (1:16): perfect passive, “all things have been created through him and for him”.'],
  },
  'gnt-ro-8-28-39': {
    stage: 3,
    summary: '“If God is for us, who is against us?” Nothing can separate us from the love of God.',
    context: 'The climax of the first half of Romans: a string of rhetorical questions, then a list of everything that cannot separate.',
    notice: ['εἰ ὁ θεὸς ὑπὲρ ἡμῶν, τίς καθ’ ἡμῶν; (8:31): no verbs needed.', 'πέπεισμαι γάρ (8:38): perfect, “for I am convinced”.'],
  },
  'gnt-ac-2-1-13': {
    stage: 3,
    summary: 'Pentecost: tongues of fire, and a crowd from every nation hearing in its own language.',
    context: 'Luke lists the nations as a geographer would, and the crowd’s questions bring out the wonder. Longer sentences than the Gospels.',
    notice: ['ἤκουον εἷς ἕκαστος τῇ ἰδίᾳ διαλέκτῳ (2:6): “each one heard in his own language”.', 'τί θέλει τοῦτο εἶναι; (2:12): “what does this mean?”'],
  },
  'gnt-ac-17-22-31': {
    stage: 3,
    summary: 'Paul speaks to the philosophers of Athens on the Areopagus, beginning with an altar “to an unknown god”.',
    context: 'Paul in Athens, quoting a Greek poet (“for we too are his offspring”), in Greek that leans toward the literary. A bridge between the New Testament and the classics.',
    notice: ['Ἀγνώστῳ θεῷ (17:23): the inscription, “to an unknown god”.', 'τοῦ γὰρ καὶ γένος ἐσμέν (17:28): a line of the poet Aratus.'],
  },
  'gnt-heb-1-1-4': {
    stage: 4,
    summary: '“In many parts and many ways God spoke of old to the fathers by the prophets.”',
    context: 'Hebrews has the most polished Greek in the New Testament, and its opening is one long, balanced sentence. Read it after the Gospels and Paul.',
    notice: ['Πολυμερῶς καὶ πολυτρόπως (1:1): alliteration on π, a sign of a careful writer.', 'ὃς ὢν… φέρων… ποιησάμενος (1:3): participles piled up around one main verb, ἐκάθισεν.'],
  },
  'gnt-heb-11-1-6': {
    stage: 4,
    summary: '“Faith is the assurance of things hoped for.” The first examples of faith: Abel and Enoch.',
    context: 'The famous definition of faith, then a list that runs through the chapter, each example introduced by πίστει, “by faith”.',
    notice: ['πίστει (11:3–5): dative of means, “by faith”, again and again.', 'χωρὶς δὲ πίστεως ἀδύνατον εὐαρεστῆσαι (11:6): “without faith it is impossible to please”.'],
  },

  /* --- Classical Greek ------------------------------------------------ */
  'grc-aesop-fox-grapes': {
    stage: 2,
    summary: 'A hungry fox can’t reach the grapes, and decides they were sour anyway.',
    context: 'Aesop’s fables were told for centuries before they were written down; this version is from the collection edited by Émile Chambry. Each ends with its moral, and each is short enough to read at a sitting. The origin of “sour grapes”.',
    notice: ['ἠβουλήθη… καὶ οὐκ ἠδύνατο: “she wanted… and could not”.', 'Ὄμφακές εἰσιν: “they are unripe”, the fox’s excuse.'],
    english: [
      { n: '1', en: 'A starving fox, when she saw bunches of grapes hanging from a vine that grew up a tree, wanted to get hold of them, and could not.' },
      { n: '2', en: 'And going away, she said to herself:' },
      { n: '3', en: '“They’re unripe.”' },
      { n: '4', en: 'So too some people, when they cannot reach their goals through weakness, blame the circumstances.' },
    ],
    translation: OURS,
  },
  'grc-aesop-fox-goat': {
    stage: 2,
    summary: 'A fox trapped in a well talks a thirsty goat into climbing down, then climbs out on his back.',
    context: 'A fable of a clever animal and a foolish one, with a moral about looking before you leap. Its Greek is mostly Koine-like, with a few Attic touches (ττ for σσ).',
    notice: ['Χρήσιμον οἶδα: “I know something useful”.', 'εἰ τοσαύτας φρένας εἶχες… οὐ πρότερον ἂν κατεβεβήκεις: a contrary-to-fact condition.'],
    english: [
      { n: '1', en: 'A fox fell into a well and had to stay there.' },
      { n: '2', en: 'A goat, overcome by thirst, came to the same well,' },
      { n: '3', en: 'and seeing her, asked whether the water was good.' },
      { n: '4', en: 'She, welcoming the chance, launched into praise of the water, saying how good it was, and urged him to come down.' },
      { n: '5', en: 'And when he came down without a thought, because of his craving, as soon as he had quenched his thirst he began to look for the way up with the fox.' },
      { n: '6', en: 'And the fox, taking up the conversation, said:' },
      { n: '7', en: '“I know something useful, if only you want us both to be saved.' },
      { n: '8', en: 'So be willing to set your front feet against the wall and hold your horns upright, and I will run up and pull you up too.”' },
      { n: '9', en: 'He readily listened to her advice, and the fox leapt up by way of his legs and shoulders and horns, found herself at the mouth of the well, and having climbed out, went off.' },
      { n: '10', en: 'When the goat blamed her for breaking their agreement, she turned and said to the goat:' },
      { n: '11', en: '“You there, if you had as many brains as hairs in your beard, you wouldn’t have climbed down before you had looked at the way up.”' },
      { n: '12', en: 'So too sensible people must first consider how things will end, and only then set their hand to them.' },
    ],
    translation: OURS,
  },
  'grc-aesop-eagle-fox': {
    stage: 3,
    summary: 'An eagle betrays his friendship with a fox, and the gods punish him for it.',
    context: 'A longer fable, with a story of revenge and a moral about broken faith. Its sentences are fuller, with participles and a genitive absolute.',
    notice: ['Ἐξελθούσης δὲ αὐτῆς: a genitive absolute, “when she had gone out”.', 'ὃ μόνον τοῖς ἀδυνάτοις… ὑπολείπεται: “the only thing left to the powerless”.'],
    english: [
      { n: '1', en: 'An eagle and a fox, having made friends with each other, decided to live near one another, making closeness the pledge of their friendship.' },
      { n: '2', en: 'And so the one flew up into a very tall tree and built a nest;' },
      { n: '3', en: 'the other went into the thicket below it and gave birth.' },
      { n: '4', en: 'Once when she had gone out to feed, the eagle, short of food, swooped down into the thicket, snatched up the cubs, and feasted on them with his own chicks.' },
      { n: '5', en: 'When the fox came back and learned what had been done, she was grieved not so much by the death of her cubs as by her inability to take revenge;' },
      { n: '6', en: 'for being a land animal she could not chase a winged one.' },
      { n: '7', en: 'So standing far off, she did the one thing left to the powerless and the weak: she cursed her enemy.' },
      { n: '8', en: 'But it was not long before he paid the penalty for his crime against friendship;' },
      { n: '9', en: 'for when some people were sacrificing a goat in the country, he swooped down and carried off a burning piece of the entrails from the altar;' },
      { n: '10', en: 'and when it was brought to the nest, a strong wind fell on it and fanned a bright flame out of the thin, old twigs.' },
      { n: '11', en: 'And because of this the chicks were burned (for they were still not fully fledged) and fell to the ground.' },
      { n: '12', en: 'And the fox ran up and ate them all in full view of the eagle.' },
      { n: '13', en: 'The story shows that those who break faith in friendship, even if they escape punishment from those they wronged, because of their weakness, do not escape vengeance from god.' },
    ],
    translation: OURS,
  },
  'grc-il-1-1-21': {
    stage: 4,
    summary: '“Sing, goddess, the wrath of Achilles”: the opening of the Iliad, and the priest Chryses comes to ransom his daughter.',
    context: 'The first lines of Greek literature as we have it, composed for performance in dactylic hexameter perhaps in the 8th century BC. Homer’s Greek is older than Attic or Koine, with its own forms (-οιο for -ου, no augments, -εσσι in the dative plural), and a vocabulary of its own; the glossary covers it all.',
    notice: ['μῆνιν ἄειδε θεά: the first word is the poem’s subject, “wrath”.', 'Διὸς δ’ ἐτελείετο βουλή (1.5): “and the will of Zeus was being fulfilled”.'],
  },
  'grc-od-1-1-21': {
    stage: 4,
    summary: '“Tell me, Muse, of the man of many turns”: the opening of the Odyssey.',
    context: 'The Odyssey begins, like the Iliad, by naming its subject and asking the Muse to sing. Odysseus is πολύτροπος, “of many turns”: much-travelled, and much-devising.',
    notice: ['ἄνδρα μοι ἔννεπε, μοῦσα (1.1): the man first, then the request.', 'νόστος (1.5): the homecoming, the poem’s theme.'],
  },
  'grc-hes-th-22-34': {
    stage: 4,
    summary: 'The Muses meet Hesiod as he tends his sheep on Mount Helicon and make him a poet.',
    context: 'Hesiod, a farmer-poet of the generation after Homer, tells how he got his gift: the Muses breathed a divine voice into him and gave him a laurel staff. They also warn him that they can tell lies like the truth.',
    notice: ['ἴδμεν ψεύδεα πολλὰ λέγειν ἐτύμοισιν ὁμοῖα (27): “we know how to tell many lies like the truth”.'],
  },
  'grc-hdt-1-pr': {
    stage: 3,
    summary: 'Herodotus states his purpose, then tells the Persian version of how the quarrel between Greeks and barbarians began.',
    context: 'The first work of history in the West opens with the word ἱστορίη, “inquiry”. Herodotus writes Ionic Greek (η for α, uncontracted -εο-), which the glossary explains.',
    notice: ['ἱστορίης ἀπόδεξις ἥδε: “this is the setting-forth of the inquiry”.', 'τά τε ἄλλα καὶ δι’ ἣν αἰτίην: “both the rest and for what cause”, the question the work answers.'],
  },
  'grc-thuc-1-1': {
    stage: 4,
    summary: 'Thucydides explains why he began writing the history of the Peloponnesian War as soon as it broke out.',
    context: 'Thucydides, an Athenian general, wrote the history of the war between Athens and Sparta (431–404 BC) as it happened. His Greek is dense and difficult, and its first sentence is a famous example of it.',
    notice: ['ξυνέγραψε: Thucydides’ old Attic spelling of συνέγραψε, “wrote up”.', 'κίνησις γὰρ αὕτη μεγίστη δή: “for this was the greatest upheaval”.'],
  },
  'grc-pl-ap-17a-18a': {
    stage: 3,
    summary: 'Socrates opens his defence at his trial in 399 BC: his accusers have hardly said a true word.',
    context: 'Plato’s account of the speech Socrates gave when he was tried for impiety and corrupting the young. The opening is pure Attic prose, ironic and conversational, and one of the most read pages of Greek.',
    notice: ['ὦ ἄνδρες Ἀθηναῖοι: “men of Athens”, the way every Athenian speech addressed the jury.', 'ὡς ἔπος εἰπεῖν: “so to speak”.'],
  },
  'grc-pl-euthphr-2a-3a': {
    stage: 3,
    summary: 'Socrates, on his way to answer the charge against him, meets Euthyphro at the King Archon’s porch.',
    context: 'The opening of the Euthyphro, the first dialogue in the traditional reading order of Plato and set just before Socrates’ trial. Quick exchanges, everyday words, and Socrates’ description of his accuser.',
    notice: ['οὔτοι δὴ Ἀθηναῖοί γε… δίκην αὐτὴν καλοῦσιν ἀλλὰ γραφήν: a γραφή was a public prosecution, a δίκη a private suit.'],
  },
  'grc-lys-1-1-5': {
    stage: 3,
    summary: 'Euphiletus, on trial for killing his wife’s lover, asks the jury to judge him as they would judge themselves.',
    context: 'Lysias wrote speeches for others to deliver in court, in clear, plain Attic prose that ancient critics held up as a model. This is the opening of his most famous speech.',
    notice: ['περὶ πολλοῦ ἂν ποιησαίμην: “I would consider it of great importance”, a polite optative with ἄν.'],
    english: [
      { n: '1', en: 'I would count it of great importance, gentlemen, that you be the same kind of jurors to me in this matter as you would be to yourselves if you had suffered such things. For I know well that if you held the same view about others as about yourselves, there would be no one who would not be angry at what has happened; you would all think the penalties small for those who do such things.' },
      { n: '2', en: 'And these things would not have been decided so only among you, but in all of Greece: for this crime alone, under democracy and oligarchy alike, the same right of redress has been given to the weakest against the most powerful, so that the lowest has the same as the highest. So, gentlemen, do all people consider this outrage the most terrible.' },
      { n: '3', en: 'About the size of the penalty, then, I believe you all have the same view, and that no one is so careless as to think that those guilty of such deeds should get pardon or deserve a small penalty. But I think,' },
      { n: '4', en: 'gentlemen, that I must show this: that Eratosthenes seduced my wife, and corrupted her, and shamed my children, and outraged me myself by entering my house; and that there was no enmity between him and me except this, and that I did not do these things for money, to become rich instead of poor, nor for any other gain except the vengeance the laws allow.' },
      { n: '5', en: 'So I will set out the whole of my affairs to you from the beginning, leaving nothing out, but telling the truth. For I consider this my only salvation, if I can tell you everything that happened.' },
    ],
    translation: OURS,
  },
  'grc-soph-ant-332-375': {
    stage: 4,
    summary: '“Many things are wondrous, and nothing more wondrous than man”: the chorus’s ode on human ingenuity.',
    context: 'The first stasimon of Sophocles’ Antigone (442 BC?), sung by the chorus of Theban elders. Choral lyric uses Doric forms (ᾱ for η: Γᾶν, ἀκαμάταν) and a free word order; δεινός means both “wondrous” and “terrible”.',
    notice: ['πολλὰ τὰ δεινὰ κοὐδὲν ἀνθρώπου δεινότερον πέλει (333): κοὐδέν is καὶ οὐδέν run together (crasis).', 'παντοπόρος· ἄπορος ἐπ’ οὐδὲν ἔρχεται (360): “all-resourceful; resourceless he meets nothing”.'],
  },
};
