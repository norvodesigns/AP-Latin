import type { CurriculumUnit } from '../../../curriculum/types.ts';
import { lesson, word, teach, choice, typed, match, table, ex, vex, textRead, buildGreek, buildEnglish, translate } from '../helpers.ts';

/** Beta, Unit 3: the future. */
export const unit: CurriculumUnit = {
  id: 'beta-3',
  n: 3,
  title: 'The future',
  blurb: 'λύσω, “I will loose”: a σ between stem and ending, and what that σ does to the stems it meets. The unit ends with the second half of the Beatitudes.',
  lessons: [
    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'beta-3-1',
        title: 'I will: the future active and middle',
        summary: 'λύσω, λύσεις, λύσει: the present endings after a σ.',
        minutes: 10,
        objectives: ['Conjugate the future active and middle', 'Combine σ with consonant stems', 'Lengthen the vowel of contract verbs'],
      },
      [
        word('σῴζω', 'I save, rescue, heal', 'σῴζω'),
        word('βαπτίζω', 'I baptize, dip', 'βαπτίζω'),
        word('κηρύσσω', 'I proclaim, preach', 'κηρύσσω'),
        word('δοξάζω', 'I glorify, praise', 'δοξάζω'),
      ],
      () => [
        teach('Present endings after a σ', [
          'The future is the easiest tense: add σ to the stem, then the present endings. λύω, “I loose”; λύσω, “I will loose”. There is no augment, because it isn’t past.',
        ], {
          table: table(['Active', 'Middle'], [
            ['1st sg.', 'λύ|σ|ω', 'λύ|σ|ομαι'],
            ['2nd sg.', 'λύ|σ|εις', 'λύ|σ|ῃ'],
            ['3rd sg.', 'λύ|σ|ει', 'λύ|σ|εται'],
            ['1st pl.', 'λύ|σ|ομεν', 'λυ|σ|όμεθα'],
            ['2nd pl.', 'λύ|σ|ετε', 'λύ|σ|εσθε'],
            ['3rd pl.', 'λύ|σ|ουσι(ν)', 'λύ|σ|ονται'],
          ], 'Future indicative'),
        }),
        teach('What σ does to a stem', [
          'σ combines with the consonant before it, the way it does in the nominative of the third declension:',
          'π, β, φ + σ = ψ: γράφω → γράψω, βλέπω → βλέψω. κ, γ, χ + σ = ξ: ἄγω → ἄξω, κηρύσσω (stem κηρυκ-) → κηρύξω. τ, δ, θ, ζ drop out: σῴζω → σώσω, βαπτίζω → βαπτίσω.',
          'Contract verbs lengthen their vowel: ποιέω → ποιήσω, ἀγαπάω → ἀγαπήσω, πληρόω → πληρώσω.',
        ], {
          examples: [vex('Mt 1:21', undefined, 'τέξεται, “she will bear”; καλέσεις, “you will call”; σώσει, “he will save” (σῴζω): three futures in one verse.')],
        }),
        choice('What does σώσει mean?', ['he will save', 'he saves', 'he saved'], 0, 'σωζ- + σ → σωσ-, and *-ει*: “he will save”.', 'σώσει'),
        choice('What is the future of γράφω?', ['γράψω', 'γράξω', 'γράσω'], 0, 'φ + σ = ψ: γράψω, “I will write”.'),
        choice('What is the future of κηρύσσω?', ['κηρύξω', 'κηρύσω', 'κηρύψω'], 0, 'Its stem is κηρυκ-, and κ + σ = ξ: κηρύξω.'),
        typed('Type “we will love” (ἀγαπάω).', ['ἀγαπήσομεν', 'αγαπησομεν'], 'Contract verbs lengthen α to η before σ: ἀγαπήσομεν.', undefined, 'α lengthens to η before σ.'),
        match('Match each future to its present.', [
          ['βλέψω', 'βλέπω'],
          ['ἄξω', 'ἄγω'],
          ['βαπτίσω', 'βαπτίζω'],
          ['ποιήσω', 'ποιέω'],
        ]),
        buildEnglish('Translate into English.', 'δοξάσουσιν τὸν θεόν.', ['They', 'will', 'glorify', 'God'], ['glorified', 'We', 'glorifies']),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'beta-3-2',
        title: 'Liquid and irregular futures',
        summary: 'μενῶ, κρινῶ; ἔσομαι, ἐλεύσομαι, ὄψομαι, λήμψομαι, γνώσομαι.',
        minutes: 11,
        objectives: ['Recognise liquid futures', 'Learn the futures of the commonest irregular verbs', 'Read ἔσται, “will be”'],
      },
      [
        word('κρίνω', 'I judge, decide', 'κρίνω', ['critic']),
        word('ἀποστέλλω', 'I send (out)', 'ἀποστέλλω', ['apostle']),
        word('λαμβάνω', 'I take, receive', 'λαμβάνω'),
        word('ἐγείρω', 'I raise; (passive) I rise', 'ἐγείρω'),
      ],
      () => [
        teach('Liquid futures', [
          'Verbs whose stem ends in λ, μ, ν or ρ (the “liquids”) don’t take σ. They add ε and contract like ποιέω: μένω → μενῶ, μενεῖς, μενεῖ, μενοῦμεν, μενεῖτε, μενοῦσι(ν).',
          'Often the only difference from the present is the circumflex accent, and a shortened stem: κρίνω → κρινῶ; ἀποστέλλω → ἀποστελῶ; ἐγείρω → ἐγερῶ.',
        ], {
          examples: [ex('κρινεῖ', 'he will judge'), ex('ἀποστελῶ', 'I will send'), ex('ἐγερῶ', 'I will raise')],
        }),
        teach('The futures you must learn', [
          'A handful of common verbs build their futures from another stem. Most are middle in form but active in meaning.',
        ], {
          table: table(['Future', 'Meaning'], [
            ['εἰμί', 'ἔσομαι', 'I will be (ἔσται, he will be)'],
            ['ἔρχομαι', 'ἐλεύσομαι', 'I will come'],
            ['ὁράω', 'ὄψομαι', 'I will see'],
            ['λαμβάνω', 'λήμψομαι', 'I will receive'],
            ['γινώσκω', 'γνώσομαι', 'I will know'],
            ['λέγω', 'ἐρῶ', 'I will say'],
            ['ἔχω', 'ἕξω', 'I will have'],
          ], 'Irregular futures'),
        }),
        choice('What does ἔσται mean?', ['he will be', 'he is', 'he was'], 0, 'ἔσται is the future of εἰμί, third person singular: “he/it will be”.', 'ἔσται'),
        choice('ὄψονται τὸν θεόν (Matthew 5:8). What will they do?', ['see God', 'know God', 'come to God'], 0, 'ὄψονται is the future of ὁράω: “they will see God”.', 'ὄψονται τὸν θεόν'),
        choice('γνώσεσθε τὴν ἀλήθειαν (John 8:32) means…', ['you will know the truth', 'we will know the truth', 'you know the truth'], 0, 'γνώσεσθε, future middle of γινώσκω, second person plural: “you will know the truth”.', 'γνώσεσθε τὴν ἀλήθειαν'),
        choice('Which is a future?', ['μενεῖ', 'μένει'], 0, 'The circumflex on the ending marks the liquid future: μενεῖ, “he will remain”. μένει is present.'),
        typed('Type “I will come”.', ['ἐλεύσομαι', 'ελευσομαι'], 'ἐλεύσομαι, the future of ἔρχομαι.', undefined, 'A different stem: ἐλευ-.'),
        match('Match each future to its present.', [
          ['λήμψομαι', 'λαμβάνω'],
          ['ἐρῶ', 'λέγω'],
          ['ἕξω', 'ἔχω'],
          ['ἐγερῶ', 'ἐγείρω'],
        ]),
      ],
    ),

    /* ------------------------------------------------------------ */
    lesson(
      {
        id: 'beta-3-3',
        title: 'Reading: “they will see God”',
        summary: 'Matthew 5:5–9, five promises in the future tense.',
        minutes: 11,
        objectives: ['Read Matthew 5:5–9', 'Identify futures, including future passives', 'Translate the Beatitudes'],
      },
      [
        word('γῆ, γῆς, ἡ', 'earth, land', 'γῆ', ['geography']),
        word('δικαιοσύνη, -ης, ἡ', 'righteousness, justice', 'δικαιοσύνη'),
        word('καθαρός, -ά, -όν', 'clean, pure', 'καθαρός', ['catharsis']),
        word('εἰρήνη, -ης, ἡ', 'peace', 'εἰρήνη', ['Irene']),
      ],
      () => [
        teach('Future passive, at a glance', [
          'Three of these promises end in *-θήσονται*: ἐλεηθήσονται, “they will be shown mercy”; κληθήσονται, “they will be called”; χορτασθήσονται, “they will be filled”. *-θησ-* marks the **future passive**, which Unit 6 explains. For now, translate “they will be…”.',
          'Matthew often uses a passive to say what God will do, without naming him.',
        ]),
        textRead('gnt-mt-5-1-16', '5', '9', 'Matthew 5:5–9', {
          intro: 'Read each line aloud, then reveal it. Find the future in each line.',
        }),
        choice('ὅτι αὐτοὶ κληρονομήσουσι τὴν γῆν. What tense is κληρονομήσουσι?', ['future', 'present', 'imperfect'], 0, 'κληρονομε- lengthened to κληρονομη- + σ + *-ουσι*: “they will inherit the earth”.', 'ὅτι αὐτοὶ κληρονομήσουσι τὴν γῆν'),
        choice('μακάριοι οἱ καθαροὶ τῇ καρδίᾳ. What does τῇ καρδίᾳ add?', ['“in heart”: the way they are pure', '“to the heart”', '“the heart’s”'], 0, 'The dative says in what respect: “pure in heart”.', 'μακάριοι οἱ καθαροὶ τῇ καρδίᾳ'),
        choice('ὅτι αὐτοὶ υἱοὶ θεοῦ κληθήσονται. What will the peacemakers be called?', ['sons of God', 'God’s peace', 'the sons'], 0, 'υἱοὶ θεοῦ, nominative with a passive of “call”: “they will be called sons of God”.', 'ὅτι αὐτοὶ υἱοὶ θεοῦ κληθήσονται'),
        translate('μακάριοι οἱ καθαροὶ τῇ καρδίᾳ, ὅτι αὐτοὶ τὸν θεὸν ὄψονται.', ['Blessed are the pure in heart, for they will see God.', 'Blessed are the pure in heart, because they will see God.', 'Blessed are the pure in heart, for they shall see God.']),
        buildGreek('Build the Greek.', 'They will see God.', ['τὸν', 'θεὸν', 'ὄψονται'], ['ὁρῶσιν', 'θεός'], { anyOrder: true }),
      ],
    ),
  ],
};
