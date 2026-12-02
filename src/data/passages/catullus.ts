import type { Passage } from '../types';

/**
 * Catullus — not on the required syllabus (fixed to Vergil and Pliny), but
 * slotted into Unit 6, "Course Project and Teacher's Choice Poetry", the
 * CED-sanctioned home for supplementary poetry beyond the two required
 * authors. Latin reproduced verbatim from The Latin Library's public-domain
 * text (u/v normalized to v, as elsewhere in the app); unmacronized, like
 * the source. Poems 5 and 7 are hendecasyllabic and 85 is an elegiac
 * couplet, NOT dactylic hexameter throughout — this app's Scansion Lab is
 * built specifically around the Aeneid's hexameter and does not (yet) cover
 * these metres, so no scansion is offered for them here.
 */
export const catullusPassages: Passage[] = [
  {
    id: 'catullus-5',
    author: 'catullus',
    genre: 'poetry',
    work: 'Carmina',
    book: 1,
    citation: `Catullus 5`,
    title: `Let Us Live and Love`,
    required: false,
    cedReading: null,
    unit: '6',
    macronized: false,
    wordCount: 66,
    themes: [`carpe diem`, `love`, `mortality`, `kisses`, `defying gossip`],
    summary: `Catullus urges Lesbia to live and love with him, and to value the disapproving gossip of stern old men at only a single penny. The sun can set and rise again, but once their own brief light sets, humans face one unending night of sleep. He asks her for a thousand kisses, then a hundred, then another thousand, then a second hundred — on and on in a deliberately uncountable heap — so that once they have made many thousands together, they can mix the count up and lose track, so that neither they themselves nor any envious enemy who learns the true number can put the evil eye on so many kisses.`,
    context: `NOT on the official 2025 CED required reading list — the syllabus is fixed to Vergil and Pliny — but placed here in Unit 6 ("Course Project and Teacher's Choice Poetry") as one of the most famous and most frequently taught short poems in the entire Latin corpus. Written in hendecasyllabic metre (eleven syllables per line), not the Aeneid's dactylic hexameter, so it is not included in the Scansion Lab, which is built specifically around hexameter. The poem's closing image — deliberately losing count of the kisses — plays on a real Roman superstition: naming an exact large number let an envious enemy cast the evil eye (invidere) on exactly what you had, so the lovers scramble the sum on purpose.`,
    lines: [
      { n: 1, latin: `Vivamus mea Lesbia, atque amemus,` },
      { n: 2, latin: `rumoresque senum severiorum` },
      { n: 3, latin: `omnes unius aestimemus assis!` },
      { n: 4, latin: `soles occidere et redire possunt:` },
      { n: 5, latin: `nobis cum semel occidit brevis lux,` },
      { n: 6, latin: `nox est perpetua una dormienda.` },
      { n: 7, latin: `da mi basia mille, deinde centum,` },
      { n: 8, latin: `dein mille altera, dein secunda centum,` },
      { n: 9, latin: `deinde usque altera mille, deinde centum.` },
      { n: 10, latin: `dein, cum milia multa fecerimus,` },
      { n: 11, latin: `conturbabimus illa, ne sciamus,` },
      { n: 12, latin: `aut ne quis malus invidere possit,` },
      { n: 13, latin: `cum tantum sciat esse basiorum.` },
    ],
  },
  {
    id: 'catullus-7',
    author: 'catullus',
    genre: 'poetry',
    work: 'Carmina',
    book: 1,
    citation: `Catullus 7`,
    title: `How Many Kisses Are Enough`,
    required: false,
    cedReading: null,
    unit: '6',
    macronized: false,
    wordCount: 57,
    themes: [`love`, `kisses`, `the uncountable`, `the evil eye`, `learned allusion`],
    summary: `Lesbia has asked Catullus how many of her kisses would be enough, and more than enough, for him. He answers with two images of the uncountable: as many as the grains of Libyan sand that lie at silphium-bearing Cyrene, between the oracle of sweltering Jupiter Ammon and the sacred tomb of old Battus, or as many as the stars that, in the silence of night, look down on the secret loves of human beings. That many kisses, he says, would be enough and more than enough for "mad Catullus" — so many that the curious could never count them up and no evil tongue could put a spell on them.`,
    context: `NOT on the official 2025 CED required reading list — the syllabus is fixed to Vergil and Pliny — but placed here in Unit 6 ("Course Project and Teacher's Choice Poetry") as the companion piece to Catullus 5, which it answers and extends: Lesbia's question takes up the "thousand kisses" of the earlier poem. Written in hendecasyllabic metre, not the Aeneid's dactylic hexameter, so it is not included in the Scansion Lab. Catullus shows off his Alexandrian learning here: Cyrene was the home of the poet Callimachus, whom the neoterics idolized, Battus was its legendary founder (and Callimachus claimed descent from him), and silphium (lasarpicium) was the city's famous and lucrative export. The coined word basiationes, the self-address in the third person (vesano Catullo), and the closing worry about counting and the evil eye (fascinare) all echo poem 5.`,
    lines: [
      { n: 1, latin: `Quaeris, quot mihi basiationes` },
      { n: 2, latin: `tuae, Lesbia, sint satis superque.` },
      { n: 3, latin: `quam magnus numerus Libyssae harenae` },
      { n: 4, latin: `lasarpiciferis iacet Cyrenis` },
      { n: 5, latin: `oraclum Iovis inter aestuosi` },
      { n: 6, latin: `et Batti veteris sacrum sepulcrum;` },
      { n: 7, latin: `aut quam sidera multa, cum tacet nox,` },
      { n: 8, latin: `furtivos hominum vident amores:` },
      { n: 9, latin: `tam te basia multa basiare` },
      { n: 10, latin: `vesano satis et super Catullo est,` },
      { n: 11, latin: `quae nec pernumerare curiosi` },
      { n: 12, latin: `possint nec mala fascinare lingua.` },
    ],
  },
  {
    id: 'catullus-85',
    author: 'catullus',
    genre: 'poetry',
    work: 'Carmina',
    book: 1,
    citation: `Catullus 85`,
    title: `I Hate and I Love`,
    required: false,
    cedReading: null,
    unit: '6',
    macronized: false,
    wordCount: 14,
    themes: [`love and hate`, `inner conflict`, `torment`, `Lesbia`],
    summary: `In two lines Catullus states that he hates and loves at once. He imagines the reader asking how he can do that, and answers that he does not know: he only feels it happening to him, and he is tortured by it.`,
    context: `NOT on the official 2025 CED required reading list — the syllabus is fixed to Vergil and Pliny — but placed here in Unit 6 ("Course Project and Teacher's Choice Poetry") because it is perhaps the most famous couplet in Latin. It is a single elegiac couplet (a dactylic hexameter followed by a pentameter), so it is not included in the Scansion Lab, which covers the Aeneid's hexameter only. Fourteen words, eight of them verbs: the poem gives the speaker almost nothing to do but feel. Odi et amo sets two opposites side by side with no explanation, and the turn from faciam ("why do I do it") to fieri ("it is being done") and the passive excrucior ("I am being crucified, tortured") shows him losing control of his own feelings. Nothing in the poem names Lesbia, but it is traditionally read with the other poems about her.`,
    lines: [
      { n: 1, latin: `Odi et amo. quare id faciam, fortasse requiris.` },
      { n: 2, latin: `nescio, sed fieri sentio et excrucior.` },
    ],
  },
];
