#!/usr/bin/env python3
"""
Builds Lectio's Greek data from open sources:

  src/data/greek/vocabulary.generated.ts   every New Testament word used 10+ times
  src/data/greek/nt.generated.ts           the New Testament readings, every word parsed
  src/data/greek/classical.generated.ts    the classical readings, every word parsed
  src/data/greek/lexicon.generated.ts      a gloss for every lemma the readings use

Nothing here is typed by hand except which passages to take (PASSAGES below)
and gloss corrections (gloss_overrides.json). The Greek is copied, never
written.

Sources, each put in one folder passed as the first argument:

  morphgnt/NN-Bk.txt        MorphGNT SBLGNT (github.com/morphgnt/sblgnt): the SBL
                            Greek New Testament (CC BY 4.0) with MorphGNT's
                            lemmas and parsing (CC BY-SA)
  dodson.xml                Dodson's Greek Lexicon (public domain,
                            github.com/biblicalhumanities/Dodson-Greek-Lexicon)
  BSB.csv                   The Berean Standard Bible (public domain,
                            github.com/scrollmapper/bible_databases formats/csv)
  treebank_data/            Perseus Ancient Greek Dependency Treebank 2.1 (CC BY-SA,
                            github.com/PerseusDL/treebank_data, v2.1/Greek)
  canonical-greekLit/       Perseus Greek texts and their public-domain English
                            translations (CC BY-SA, github.com/PerseusDL/canonical-greekLit)
  lexica/                   Liddell–Scott–Jones (CC BY-SA, github.com/PerseusDL/lexica)

Run:  python3 scripts/greek/build_greek_texts.py ~/greek-sources
"""
import csv
import glob
import json
import os
import re
import sys
import xml.etree.ElementTree as ET
from collections import Counter, defaultdict

sys.path.insert(0, os.path.dirname(__file__))
from greeklib import fold, nfc, beta_to_greek, gnt_tag, tb_tag, strip_marks  # noqa: E402

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'src', 'data', 'greek')
SRC = os.path.abspath(os.path.expanduser(sys.argv[1] if len(sys.argv) > 1 else '~/greek-sources'))
TEI = '{http://www.tei-c.org/ns/1.0}'

GNT_BOOKS = ['Mt', 'Mk', 'Lk', 'Jn', 'Ac', 'Ro', '1Co', '2Co', 'Ga', 'Eph', 'Php', 'Col', '1Th', '2Th',
             '1Ti', '2Ti', 'Tit', 'Phm', 'Heb', 'Jas', '1Pe', '2Pe', '1Jn', '2Jn', '3Jn', 'Jud', 'Re']
BSB_BOOKS = ['Matthew', 'Mark', 'Luke', 'John', 'Acts', 'Romans', 'I Corinthians', 'II Corinthians',
             'Galatians', 'Ephesians', 'Philippians', 'Colossians', 'I Thessalonians', 'II Thessalonians',
             'I Timothy', 'II Timothy', 'Titus', 'Philemon', 'Hebrews', 'James', 'I Peter', 'II Peter',
             'I John', 'II John', 'III John', 'Jude', 'Revelation of John']
BOOK_NAMES = ['Matthew', 'Mark', 'Luke', 'John', 'Acts', 'Romans', '1 Corinthians', '2 Corinthians',
              'Galatians', 'Ephesians', 'Philippians', 'Colossians', '1 Thessalonians', '2 Thessalonians',
              '1 Timothy', '2 Timothy', 'Titus', 'Philemon', 'Hebrews', 'James', '1 Peter', '2 Peter',
              '1 John', '2 John', '3 John', 'Jude', 'Revelation']

# ------------------------------------------------------------------ the readings
# New Testament: (id, book, chapter, first verse, last verse, title), easiest first.
NT = [
    ('gnt-1jn-4-7-21', '1Jn', 4, 7, 21, 'God Is Love'),
    ('gnt-jn-1-1-18', 'Jn', 1, 1, 18, 'In the Beginning Was the Word'),
    ('gnt-jn-3-1-21', 'Jn', 3, 1, 21, 'Nicodemus by Night'),
    ('gnt-mt-6-9-13', 'Mt', 6, 9, 13, 'The Lord’s Prayer'),
    ('gnt-mt-5-1-16', 'Mt', 5, 1, 16, 'The Beatitudes'),
    ('gnt-mk-1-1-15', 'Mk', 1, 1, 15, 'The Beginning of the Gospel'),
    ('gnt-mk-4-1-9', 'Mk', 4, 1, 9, 'The Sower'),
    ('gnt-jn-15-1-11', 'Jn', 15, 1, 11, 'The True Vine'),
    ('gnt-lk-15-11-32', 'Lk', 15, 11, 32, 'The Lost Son'),
    ('gnt-lk-2-1-20', 'Lk', 2, 1, 20, 'The Birth of Jesus'),
    ('gnt-jn-11-32-44', 'Jn', 11, 32, 44, 'Lazarus, Come Out'),
    ('gnt-jn-20-11-18', 'Jn', 20, 11, 18, 'Mary Magdalene at the Tomb'),
    ('gnt-re-21-1-7', 'Re', 21, 1, 7, 'A New Heaven and a New Earth'),
    ('gnt-1co-13-1-13', '1Co', 13, 1, 13, 'The Greatest of These Is Love'),
    ('gnt-1co-15-1-11', '1Co', 15, 1, 11, 'What I Received'),
    ('gnt-php-2-5-11', 'Php', 2, 5, 11, 'He Emptied Himself'),
    ('gnt-col-1-15-20', 'Col', 1, 15, 20, 'The Image of the Invisible God'),
    ('gnt-ro-8-28-39', 'Ro', 8, 28, 39, 'Nothing Can Separate Us'),
    ('gnt-ac-2-1-13', 'Ac', 2, 1, 13, 'Pentecost'),
    ('gnt-ac-17-22-31', 'Ac', 17, 22, 31, 'Paul on the Areopagus'),
    ('gnt-heb-1-1-4', 'Heb', 1, 1, 4, 'God Has Spoken by a Son'),
    ('gnt-heb-11-1-6', 'Heb', 11, 1, 6, 'By Faith'),
]

# Classical: id, author, work, title, the Greek file, the English file, the
# treebank file (or None), what to take, and the English translator.
CLASSICAL = [
    dict(id='grc-aesop-fables', author='Aesop', work='Fables', title='Three Fables',
         tb='tlg0096.tlg002.opp-grc2.1-53.tb.xml', aesop=True),
    dict(id='grc-il-1-1-21', author='Homer', work='Iliad', title='Sing, Goddess, the Wrath',
         grc='tlg0012/tlg001/tlg0012.tlg001.perseus-grc2.xml', eng='tlg0012/tlg001/tlg0012.tlg001.perseus-eng3.xml',
         tb='tlg0012.tlg001.perseus-grc1.tb.xml', book='1', lines=(1, 21), translator='A. T. Murray (1924)'),
    dict(id='grc-od-1-1-21', author='Homer', work='Odyssey', title='Tell Me, Muse, of the Man',
         grc='tlg0012/tlg002/tlg0012.tlg002.perseus-grc2.xml', eng='tlg0012/tlg002/tlg0012.tlg002.perseus-eng3.xml',
         tb='tlg0012.tlg002.perseus-grc1.tb.xml', book='1', lines=(1, 21), translator='A. T. Murray (1919)'),
    dict(id='grc-hes-th-22-34', author='Hesiod', work='Theogony', title='The Muses Teach Hesiod',
         grc='tlg0020/tlg001/tlg0020.tlg001.perseus-grc2.xml', eng='tlg0020/tlg001/tlg0020.tlg001.perseus-eng2.xml',
         tb='tlg0020.tlg001.perseus-grc1.tb.xml', lines=(22, 34), translator='H. G. Evelyn-White (1914)'),
    dict(id='grc-hdt-1-pr', author='Herodotus', work='Histories', title='The Inquiry of Herodotus',
         grc='tlg0016/tlg001/tlg0016.tlg001.perseus-grc2.xml', eng='tlg0016/tlg001/tlg0016.tlg001.perseus-eng2.xml',
         tb='tlg0016.tlg001.perseus-grc1.1.tb.xml', book='1', sections=['pr', '1.1', '1.2', '1.3'], translator='A. D. Godley (1920)'),
    dict(id='grc-thuc-1-1', author='Thucydides', work='History of the Peloponnesian War', title='The Greatest War',
         grc='tlg0003/tlg001/tlg0003.tlg001.perseus-grc2.xml', eng='tlg0003/tlg001/tlg0003.tlg001.perseus-eng4.xml',
         tb='tlg0003.tlg001.perseus-grc1.1.tb.xml', book='1', sections=['1.1', '1.2', '1.3'], translator='Thomas Hobbes (1629)'),
    dict(id='grc-pl-ap-17a-18a', author='Plato', work='Apology', title='Socrates Begins His Defence',
         grc='tlg0059/tlg002/tlg0059.tlg002.perseus-grc2.xml', eng='tlg0059/tlg002/tlg0059.tlg002.perseus-eng2.xml',
         tb=None, stephanus=('17a', '17d'), translator='H. N. Fowler (1914)'),
    dict(id='grc-pl-euthphr-2a-3a', author='Plato', work='Euthyphro', title='Socrates Meets Euthyphro',
         grc='tlg0059/tlg001/tlg0059.tlg001.perseus-grc1.xml', eng='tlg0059/tlg001/tlg0059.tlg001.perseus-eng2.xml',
         tb='tlg0059.tlg001.perseus-grc1.tb.xml', stephanus=('2a', '2d'), translator='H. N. Fowler (1914)'),
    dict(id='grc-lys-1-1-5', author='Lysias', work='On the Murder of Eratosthenes', title='A Husband’s Defence',
         grc='tlg0540/tlg001/tlg0540.tlg001.perseus-grc2.xml', eng=None,
         tb='tlg0540.tlg001.perseus-grc1.tb.xml', sections=['1', '2', '3', '4', '5'], translator=None),
    dict(id='grc-soph-ant-332-375', author='Sophocles', work='Antigone', title='Many Wonders, None More Wondrous than Man',
         grc='tlg0011/tlg002/tlg0011.tlg002.perseus-grc2.xml', eng='tlg0011/tlg002/tlg0011.tlg002.perseus-eng2.xml',
         tb='tlg0011.tlg002.perseus-grc2.tb.xml', lines=(332, 375), translator='R. C. Jebb (1891)'),
]

# The fables taken from the treebank's Aesop: (number, slug), easiest first.
AESOP_FABLES = [(32, 'fox-grapes'), (40, 'fox-goat'), (3, 'eagle-fox')]


def die(msg):
    print('build_greek_texts:', msg, file=sys.stderr)
    sys.exit(1)


def ts_string(s):
    return json.dumps(s, ensure_ascii=False)


# ------------------------------------------------------------------ dictionaries
def load_dodson():
    path = os.path.join(SRC, 'dodson.xml')
    root = ET.parse(path).getroot()
    out = {}
    for e in root.iter():
        if not e.tag.endswith('entry'):
            continue
        n = e.attrib.get('n', '')
        lemma, _, strongs = n.partition(' | ')
        orth = brief = None
        for c in e:
            if c.tag.endswith('orth'):
                orth = (c.text or '').strip()
            if c.tag.endswith('def') and c.attrib.get('role') == 'brief':
                brief = ' '.join((c.text or '').split())
        if lemma and brief:
            out.setdefault(nfc(lemma.strip()), dict(strongs=strongs.strip(), orth=nfc(orth or lemma), gloss=brief))
    return out


def load_lsj():
    """Lemma (folded) -> the first few English renderings LSJ gives."""
    out = {}
    for f in sorted(glob.glob(os.path.join(SRC, 'lexica', '**', 'grc.lsj.perseus-eng*.xml'), recursive=True)):
        root = ET.parse(f).getroot()
        for e in root.iter('entryFree'):
            key = e.attrib.get('key')
            if not key:
                continue
            word = beta_to_greek(key)
            trs = []
            for tr in e.iter('tr'):
                t = ' '.join(''.join(tr.itertext()).split()).strip(' ,;:.')
                if t and t not in trs:
                    trs.append(t)
                if len(trs) >= 3:
                    break
            if trs:
                out.setdefault(fold(word), (word, ', '.join(trs)))
    return out


_dodson_folded = {}


def dodson_lookup(dodson, lemma):
    """Dodson's entry for a lemma: exact, then with a movable letter in
    brackets dropped or kept ("οὕτω(ς)"), then ignoring accents."""
    if lemma in dodson:
        return dodson[lemma]
    for cand in (re.sub(r'\(.*?\)', '', lemma), lemma.replace('(', '').replace(')', '')):
        if cand in dodson:
            return dodson[cand]
    if not _dodson_folded:
        for k, v in dodson.items():
            _dodson_folded.setdefault(fold(k), v)
    return _dodson_folded.get(fold(re.sub(r'\(.*?\)', '', lemma)))


# ------------------------------------------------------------------ the New Testament
def load_gnt():
    """book index -> list of (chapter, verse, text, lemma, tag)."""
    books = {}
    for i, b in enumerate(GNT_BOOKS):
        path = os.path.join(SRC, 'morphgnt', f'{61 + i}-{b}.txt')
        if not os.path.exists(path):
            die(f'missing {path}')
        rows = []
        with open(path, encoding='utf-8') as fh:
            for line in fh:
                bcv, pos, parse, text, word, norm, lemma = line.rstrip('\n').split(' ')
                # The SBLGNT's text-critical marks (⸀ ⸂ ⸃ …) point to its
                # apparatus, which we don't show: drop them.
                text = re.sub('[\u2e00-\u2e0f]', '', text)
                # MorphGNT files impersonal δεῖ, “it is necessary”, under
                # δέω, “I bind”: give it its own headword.
                if lemma == 'δέω' and fold(word) in ('δει', 'εδει', 'δεον', 'δεη'):
                    lemma = 'δεῖ'
                rows.append((int(bcv[2:4]), int(bcv[4:6]), nfc(text), nfc(lemma), gnt_tag(pos, parse)))
        books[b] = rows
    return books


def load_bsb():
    out = {}
    with open(os.path.join(SRC, 'BSB.csv'), encoding='utf-8') as fh:
        for row in csv.DictReader(fh):
            out[(row['Book'], int(row['Chapter']), int(row['Verse']))] = row['Text'].strip()
    return out


VERSE_REF = re.compile(r"\b(?:verse|verseRead|vex)\(\s*'([^'…]+)'")


def parse_ref(ref):
    """'Jn 3:16' or 'Jn 3:16-17' (or with an en dash) -> (book, chapter, first, last)."""
    m = re.fullmatch(r'(\S+) (\d+):(\d+)(?:[-–](\d+))?', ref)
    if not m or m.group(1) not in GNT_BOOKS:
        die(f'course verse: cannot read the reference "{ref}" (write it like "Jn 3:16" or "Mk 1:1-3")')
    a = int(m.group(3))
    return m.group(1), int(m.group(2)), a, int(m.group(4) or a)


def build_course_verses(gnt, bsb):
    """Every verse(...) the Greek course quotes, from the SBLGNT with the BSB.

    The lessons cite verses by reference (`verse('Jn 3:16')`); this finds them
    all in the curriculum's source and writes their text, so the course quotes
    the New Testament without ever typing it in.
    """
    refs = set()
    for path in glob.glob(os.path.join(ROOT, 'src', 'data', 'greek', 'curriculum', '**', '*.ts'), recursive=True):
        with open(path, encoding='utf-8') as fh:
            refs.update(VERSE_REF.findall(fh.read()))
    out = []
    for ref in sorted(refs):
        book, ch, v1, v2 = parse_ref(ref)
        bi = GNT_BOOKS.index(book)
        lines, english = [], []
        for v in range(v1, v2 + 1):
            words = [[t, l, m] for (c, vv, t, l, m) in gnt[book] if c == ch and vv == v]
            en = bsb.get((BSB_BOOKS[bi], ch, v))
            if not words or en is None:
                die(f'course verse {ref}: no text for {book} {ch}:{v}')
            lines.append(dict(n=str(v), w=words))
            english.append(dict(n=str(v), en=en))
        cite = f'{BOOK_NAMES[bi]} {ch}:{v1}' + (f'–{v2}' if v2 != v1 else '')
        out.append(dict(ref=ref, cite=cite, lines=lines, english=english))
    body = "import type { GreekLine, GreekEnglish } from './types';\n\n"
    body += '/** Verses the Greek course quotes, by the reference it quotes them by. */\n'
    body += 'export const COURSE_VERSES: Record<string, { cite: string; lines: GreekLine[]; english: GreekEnglish[] }> = {\n'
    for v in out:
        ls = ', '.join('{ n: %s, w: [%s] }' % (ts_string(l['n']), ', '.join('[%s]' % ', '.join(ts_string(x) for x in w) for w in l['w'])) for l in v['lines'])
        es = ', '.join('{ n: %s, en: %s }' % (ts_string(e['n']), ts_string(e['en'])) for e in v['english'])
        body += f'  {ts_string(v["ref"])}: {{ cite: {ts_string(v["cite"])}, lines: [{ls}], english: [{es}] }},\n'
    body += '};\n'
    write_ts('courseVerses.generated.ts', body)
    return out


def build_nt(gnt, bsb):
    passages = []
    for pid, book, ch, v1, v2, title in NT:
        bi = GNT_BOOKS.index(book)
        lines = []
        english = []
        for v in range(v1, v2 + 1):
            words = [[t, l, m] for (c, vv, t, l, m) in gnt[book] if c == ch and vv == v]
            if not words:
                die(f'{pid}: no Greek for {book} {ch}:{v}')
            lines.append(dict(n=str(v), w=words))
            en = bsb.get((BSB_BOOKS[bi], ch, v))
            if en is None:
                die(f'{pid}: no English for {book} {ch}:{v}')
            english.append(dict(n=str(v), en=en))
        passages.append(dict(
            id=pid, corpus='nt', author=BOOK_NAMES[bi], work=BOOK_NAMES[bi], title=title,
            citation=f'{BOOK_NAMES[bi]} {ch}:{v1}–{v2}', chapter=ch, verse=True,
            lines=lines, english=english,
            source='SBL Greek New Testament (CC BY 4.0), parsed by MorphGNT (CC BY-SA)',
            translation='Berean Standard Bible (public domain)',
        ))
    return passages


# ------------------------------------------------------------------ treebank
def load_treebank(name):
    path = os.path.join(SRC, 'treebank_data', 'v2.1', 'Greek', 'texts', name)
    root = ET.parse(path).getroot()
    sents = []
    for s in root.iter('sentence'):
        words = []
        for w in s.iter('word'):
            form = nfc(w.attrib.get('form', ''))
            if not form or w.attrib.get('insertion_id'):
                continue
            words.append(dict(form=form, lemma=nfc(w.attrib.get('lemma', '')), tag=tb_tag(w.attrib.get('postag', '')),
                              cite=w.attrib.get('cite', ''), gloss=w.attrib.get('gloss')))
        sents.append(dict(subdoc=s.attrib.get('subdoc', ''), words=words))
    return sents


def clean_lemma(l):
    # The treebank numbers homographs ("εἰμί1") and marks some unknowns.
    l = re.sub(r'\d+$', '', l or '').strip()
    return '' if l in ('', 'unknown', 'punc1', 'comma1', 'period1') or not re.search(r'[\u0370-\u1fff]', l) else l


def global_forms(gnt):
    """Every analysed word in every source: folded form -> most common (lemma, tag)."""
    counts = defaultdict(Counter)
    for rows in gnt.values():
        for (_, _, t, l, m) in rows:
            counts[fold(t)][(l, m)] += 1
    for f in glob.glob(os.path.join(SRC, 'treebank_data', 'v2.1', 'Greek', 'texts', '*.tb.xml')):
        for s in load_treebank(os.path.basename(f)):
            for w in s['words']:
                lemma = clean_lemma(w['lemma'])
                if lemma and w['tag'][0] != 'u':
                    counts[fold(w['form'])][(lemma, w['tag'])] += 1
    return counts


# ------------------------------------------------------------------ Perseus TEI
def tei_body(path):
    root = ET.parse(os.path.join(SRC, 'canonical-greekLit', 'data', path)).getroot()
    return root.find(f'.//{TEI}body')


def text_of(el, skip=('note', 'bibl', 'head', 'del', 'reg')):
    """An element's text, notes and headings left out."""
    parts = []

    def walk(e):
        tag = e.tag.replace(TEI, '')
        if tag in skip:
            if e.tail:
                parts.append(e.tail)
            return
        if e.text:
            parts.append(e.text)
        for c in e:
            walk(c)
        if e.tail and e is not el:
            parts.append(e.tail)
    walk(el)
    return ' '.join(''.join(parts).split())


def verse_lines(path, book, first, last):
    body = tei_body(path)
    scope = body
    if book is not None:
        scope = next(d for d in body.iter(f'{TEI}div') if d.attrib.get('subtype', '').lower() == 'book' and d.attrib.get('n') == book)
    out = []
    for l in scope.iter(f'{TEI}l'):
        n = l.attrib.get('n')
        if n and n.isdigit() and first <= int(n) <= last:
            out.append((n, nfc(text_of(l))))
    # Lines without their own number (a numbered one every five) follow on.
    # Lyric lines keep the editor's numbering, gaps and all, so half the
    # numbers present is enough to trust it.
    if len(out) < (last - first + 1) / 2:
        out = []
        cur = None
        for l in scope.iter(f'{TEI}l'):
            n = l.attrib.get('n')
            cur = int(n) if n and n.isdigit() else (cur + 1 if cur is not None else None)
            if cur is not None and first <= cur <= last:
                out.append((str(cur), nfc(text_of(l))))
    if len(out) < (last - first + 1) / 2:
        die(f'{path}: found {len(out)} of lines {first}–{last}')
    return out


def prose_sections(path, book, wanted):
    """Sections of a prose text by 'chapter.section' (or bare section), each one line."""
    body = tei_body(path)
    out = []
    scope = body
    if book is not None:
        scope = next(d for d in body.iter(f'{TEI}div') if d.attrib.get('subtype', '').lower() == 'book' and d.attrib.get('n') == book)
    for ch in scope.iter(f'{TEI}div'):
        if ch.attrib.get('subtype', '').lower() != 'chapter':
            continue
        cn = ch.attrib.get('n')
        for sec in ch.iter(f'{TEI}div'):
            if sec.attrib.get('subtype', '').lower() != 'section':
                continue
            sn = sec.attrib.get('n')
            # A preface is section 0 in one edition and "pr" in another.
            key = 'pr' if sn in ('0', 'pr') else f'{cn}.{sn}'
            if key in wanted:
                out.append((key, nfc(text_of(sec))))
    if not out:
        # Texts divided only into sections.
        for sec in scope.iter(f'{TEI}div'):
            if sec.attrib.get('subtype', '').lower() == 'section' and sec.attrib.get('n') in wanted:
                out.append((sec.attrib['n'], nfc(text_of(sec))))
    return out


def stephanus(path, first, last):
    """Plato by Stephanus section (17a…17e): text split at the section milestones."""
    body = tei_body(path)
    chunks = []
    cur = None
    buf = []

    def flush():
        if cur is not None:
            chunks.append((cur, nfc(' '.join(''.join(buf).split()))))

    def walk(e):
        nonlocal cur, buf
        tag = e.tag.replace(TEI, '')
        if tag == 'milestone' and e.attrib.get('unit') == 'section':
            flush()
            cur = e.attrib.get('n')
            buf = []
        elif tag in ('note', 'bibl', 'head', 'del', 'reg'):
            pass
        elif tag == 'label' or tag == 'speaker':
            # A speaker's name begins a new turn in the dialogue.
            buf.append(' ' + ''.join(e.itertext()) + ' ')
        else:
            if e.text:
                buf.append(e.text)
            for c in e:
                walk(c)
        if e.tail:
            buf.append(e.tail)
    for c in body:
        walk(c)
    flush()
    order = [c[0] for c in chunks]
    if first not in order or last not in order:
        die(f'{path}: no Stephanus {first} or {last}')
    return chunks[order.index(first): order.index(last) + 1]


def english_lines(path, first, last, book=None):
    """English prose for verse lines first–last: the translation's own line
    milestones (every five lines) cut it into chunks that start at a line."""
    body = tei_body(path)
    scope = body
    if book is not None:
        scope = next(d for d in body.iter(f'{TEI}div') if d.attrib.get('subtype', '').lower() == 'book' and d.attrib.get('n') == book)
    chunks = []
    cur = None
    buf = []

    def flush():
        if cur is not None:
            t = ' '.join(''.join(buf).split())
            if t:
                chunks.append((cur, t))

    def walk(e):
        nonlocal cur, buf
        tag = e.tag.replace(TEI, '')
        if tag == 'milestone' and e.attrib.get('unit') in ('line', 'card'):
            flush()
            cur = int(e.attrib['n']) if e.attrib.get('n', '').isdigit() else cur
            buf = []
        elif tag in ('note', 'bibl', 'head', 'reg'):
            pass
        else:
            if e.text:
                buf.append(e.text)
            for c in e:
                walk(c)
        if e.tail:
            buf.append(e.tail)
    walk(scope)
    flush()
    return [(n, t) for (n, t) in chunks if n is not None and first <= n <= last]


# ------------------------------------------------------------------ aligning words
TOKEN = re.compile(r'\S+')
PUNCT_ONLY = re.compile(r'^[\W_]+$')


def align(lines, tb_words, forms):
    """Every word of every line, with a lemma and a tag: from the treebank's
    own analysis of the same passage when its words line up, otherwise from
    the commonest analysis of that form anywhere."""
    stream = [w for w in tb_words if w['tag'][0] != 'u' and not PUNCT_ONLY.match(w['form'])]
    pos = 0
    out = []
    missing = []
    for n, text in lines:
        words = []
        for tok in TOKEN.findall(re.sub(r'\s*—\s*', '— ', text)):
            if PUNCT_ONLY.match(tok):
                if words:
                    words[-1][0] += tok
                continue
            f = fold(tok)
            hit = None
            for k in range(pos, min(pos + 12, len(stream))):
                if fold(stream[k]['form']) == f:
                    hit = k
                    break
            # Crasis and elision: the treebank sometimes splits one written word in two.
            if hit is None and pos < len(stream) - 1:
                for k in range(pos, min(pos + 12, len(stream) - 1)):
                    if fold(stream[k]['form'] + stream[k + 1]['form']) == f:
                        hit = k
                        break
            lemma = tag = ''
            if hit is not None:
                w = stream[hit]
                lemma, tag = clean_lemma(w['lemma']), w['tag']
                pos = hit + 1
            if not lemma:
                c = forms.get(f)
                if c:
                    (lemma, tag), _ = c.most_common(1)[0]
            if not lemma:
                missing.append(tok)
            words.append([tok, lemma, tag or '---------'])
        out.append(dict(n=n, w=words))
    return out, missing


# ------------------------------------------------------------------ classical
def build_classical(forms):
    passages = []
    all_missing = {}
    for c in CLASSICAL:
        if c.get('aesop'):
            passages.extend(build_aesop(c))
            continue
        tb_words = []
        if c['tb']:
            for s in load_treebank(c['tb']):
                tb_words.extend(s['words'])
        if 'lines' in c:
            a, b = c['lines']
            lines = verse_lines(c['grc'], c.get('book'), a, b)
            citation = f"{c['work']} {c['book'] + '.' if c.get('book') else ''}{a}–{b}"
            english = [dict(n=str(n), en=t) for (n, t) in english_lines(c['eng'], a, b, c.get('book'))] if c.get('eng') else []
            # The translation's first chunk may begin before the passage does.
            if english and english[0]['n'] != str(a):
                english[0]['n'] = str(a)
            verse = True
        elif 'stephanus' in c:
            a, b = c['stephanus']
            lines = stephanus(c['grc'], a, b)
            citation = f"{c['work']} {a}–{b}"
            eng = stephanus(c['eng'], a, b) if c.get('eng') else []
            english = [dict(n=n, en=t) for (n, t) in eng]
            verse = False
        else:
            lines = prose_sections(c['grc'], c.get('book'), c['sections'])
            citation = f"{c['work']} {c.get('book') + '.' if c.get('book') else ''}{lines[0][0]}–{lines[-1][0]}".replace('pr–', 'preface–')
            english = []
            if c.get('eng'):
                eng = prose_sections(c['eng'], c.get('book'), c['sections'])
                english = [dict(n=n, en=t) for (n, t) in eng]
            verse = False
        aligned, missing = align(lines, tb_words, forms)
        if verse and english:
            # Line numbers with gaps (lyric passages): each English chunk
            # belongs to the first Greek line at or after its number.
            nums = [l['n'] for l in aligned]
            rekeyed = []
            for e in english:
                at = next((n for n in nums if n.isdigit() and e['n'].isdigit() and int(n) >= int(e['n'])), None)
                if at is None:
                    continue
                if rekeyed and rekeyed[-1]['n'] == at:
                    rekeyed[-1]['en'] += ' ' + e['en']
                else:
                    rekeyed.append(dict(n=at, en=e['en']))
            english = rekeyed
        if missing:
            all_missing[c['id']] = missing
        # Perseus place names leave a space before the next stop: "Argos ,".
        english = [dict(e, en=re.sub(r'\s+([,.;:!?])', r'\1', e['en'])) for e in english]
        passages.append(dict(
            id=c['id'], corpus='classical', author=c['author'], work=c['work'], title=c['title'],
            citation=citation, verse=verse, lines=aligned, english=english,
            source='Perseus Digital Library (CC BY-SA); parsing from the Perseus Ancient Greek Dependency Treebank (CC BY-SA)',
            translation=(f"{c['translator']}, via the Perseus Digital Library" if c.get('translator') and english else None),
        ))
    return passages, all_missing


def tidy_tb_form(form):
    """A treebank form as it should be printed: elision marked with an
    apostrophe, not a combining comma or a stray breathing."""
    form = form.replace('\u0313', '’') if form.endswith('\u0313') else form
    return {'δἰ': 'δι’', 'ὑπ̓': 'ὑπ’', 'ἐπ̓': 'ἐπ’', 'εἶθ̓': 'εἶθ’', 'δ̓': 'δ’', 'ἀλλ̓': 'ἀλλ’'}.get(form, form)


def build_aesop(c):
    """Fables from the treebank's Aesop, by number: each fable is one
    subdocument whose first sentence is its title."""
    sents = load_treebank(c['tb'])
    out = []
    for num, slug in AESOP_FABLES:
        group = [s for s in sents if s['subdoc'] == str(num)]
        if len(group) < 2:
            die(f'Aesop: no fable {num}')
        title = ' '.join(w['form'] for w in group[0]['words'] if w['tag'][0] != 'u')
        lines = []
        for s in group[1:]:
            words = []
            lead = ''
            for w in s['words']:
                if w['tag'][0] == 'u' or PUNCT_ONLY.match(w['form']):
                    # Opening marks go on the next word; the rest on the last.
                    if w['form'] in '("“‘' and (not words or w['form'] == '(' or s['words'].index(w) == 0):
                        lead += '“' if w['form'] == '"' else w['form']
                    elif words:
                        words[-1][0] += '”' if w['form'] == '"' else w['form']
                    continue
                words.append([lead + tidy_tb_form(w['form']), clean_lemma(w['lemma']), w['tag']])
                lead = ''
            if words:
                lines.append(dict(n=str(len(lines) + 1), w=words))
        out.append(dict(
            id=f'grc-aesop-{slug}', corpus='classical', author='Aesop', work='Fables', title=title,
            citation=f'Aesop, Fable {num} (Chambry)', verse=False, lines=lines, english=[],
            source='Aesop’s Fables (ed. Chambry), from the Perseus Ancient Greek Dependency Treebank (CC BY-SA)',
            translation=None,
        ))
    return out


# ------------------------------------------------------------------ writing
HEADER = '// Generated by scripts/greek/build_greek_texts.py. Do not edit by hand.\n'


def write_ts(name, body):
    path = os.path.join(OUT, name)
    with open(path, 'w', encoding='utf-8') as fh:
        fh.write(HEADER + body)
    print('wrote', os.path.relpath(path, ROOT), f'({os.path.getsize(path) // 1024} KB)')


def passages_ts(var, passages):
    rows = []
    for p in passages:
        lines = ',\n'.join(
            f'      {{ n: {ts_string(l["n"])}, w: {json.dumps(l["w"], ensure_ascii=False)} }}' for l in p['lines'])
        eng = ',\n'.join(f'      {{ n: {ts_string(e["n"])}, en: {ts_string(e["en"])} }}' for e in p['english'])
        rows.append(
            '  {\n'
            f'    id: {ts_string(p["id"])},\n'
            f'    corpus: {ts_string(p["corpus"])},\n'
            f'    author: {ts_string(p["author"])},\n'
            f'    work: {ts_string(p["work"])},\n'
            f'    title: {ts_string(p["title"])},\n'
            f'    citation: {ts_string(p["citation"])},\n'
            f'    verse: {"true" if p["verse"] else "false"},\n'
            f'    source: {ts_string(p["source"])},\n'
            f'    translation: {ts_string(p["translation"]) if p["translation"] else "null"},\n'
            f'    lines: [\n{lines},\n    ],\n'
            f'    english: [{chr(10) + eng + "," + chr(10) + "    " if eng else ""}],\n'
            '  }')
    return (f"import type {{ GreekPassageText }} from './types';\n\n"
            f'export const {var}: GreekPassageText[] = [\n' + ',\n'.join(rows) + ',\n];\n')


def main():
    if not os.path.isdir(SRC):
        die(f'no sources folder at {SRC}')
    os.makedirs(OUT, exist_ok=True)
    overrides = json.load(open(os.path.join(os.path.dirname(__file__), 'gloss_overrides.json'), encoding='utf-8'))

    dodson = load_dodson()
    gnt = load_gnt()
    bsb = load_bsb()

    # Vocabulary: every lemma the New Testament uses ten times or more.
    freq = Counter(l for rows in gnt.values() for (_, _, _, l, _) in rows)
    pos_of = {}
    for rows in gnt.values():
        for (_, _, _, l, m) in rows:
            pos_of.setdefault(l, Counter())[m[0]] += 1
    vocab = []
    missing_vocab = []
    for rank, (lemma, n) in enumerate(freq.most_common(), start=1):
        if n < 10:
            break
        d = dodson_lookup(dodson, lemma)
        gloss = overrides.get('nt', {}).get(lemma) or (d['gloss'] if d else None)
        if not gloss:
            missing_vocab.append(lemma)
            continue
        pos = pos_of[lemma].most_common(1)[0][0]
        vocab.append(dict(id=f"grc-{d['strongs'].lstrip('0') if d and d['strongs'] else fold(lemma)}", lemma=lemma,
                          entry=d['orth'] if d else lemma, gloss=gloss, pos='v' if pos == 't' else pos, freq=n, rank=rank))
    if missing_vocab:
        die(f'no gloss for these New Testament words (add them to gloss_overrides.json "nt"): {" ".join(missing_vocab)}')
    # Two lemmas on one Strong's number (οὐ and the stressed οὔ, πῶς and
    # enclitic πώς): the commoner keeps the number, the other gets a suffix.
    taken = Counter()
    for v in vocab:
        taken[v['id']] += 1
        if taken[v['id']] > 1:
            v['id'] = f"{v['id']}-{taken[v['id']]}"
    body = "import type { GreekWord } from './types';\n\n"
    body += '/** Every word the Greek New Testament uses ten times or more, commonest first. */\n'
    body += 'export const GREEK_VOCAB: GreekWord[] = [\n'
    body += ''.join(
        f'  {{ id: {ts_string(v["id"])}, lemma: {ts_string(v["lemma"])}, entry: {ts_string(v["entry"])}, '
        f'gloss: {ts_string(v["gloss"])}, pos: {ts_string(v["pos"])}, freq: {v["freq"]}, rank: {v["rank"]} }},\n'
        for v in vocab)
    body += '];\n'
    write_ts('vocabulary.generated.ts', body)

    nt = build_nt(gnt, bsb)
    write_ts('nt.generated.ts', passages_ts('NT_TEXTS', nt))
    course_verses = build_course_verses(gnt, bsb)

    print('reading LSJ…')
    lsj = load_lsj()
    print('indexing the treebank…')
    forms = global_forms(gnt)
    for form, (lemma, tag) in overrides.get('forms', {}).items():
        forms[fold(form)] = Counter({(nfc(lemma), tag): 1000})
    classical, missing = build_classical(forms)
    write_ts('classical.generated.ts', passages_ts('CLASSICAL_TEXTS', classical))
    for pid, toks in missing.items():
        print(f'  {pid}: {len(toks)} words with no analysis: {" ".join(toks[:30])}')

    # The lexicon: a gloss for every lemma any reading uses.
    lex = {}
    unglossed = []
    for corpus, ps in (('nt', nt + course_verses), ('classical', classical)):
        for p in ps:
            for l in p['lines']:
                for (_, lemma, _) in l['w']:
                    if not lemma or (corpus, lemma) in lex:
                        continue
                    ov = overrides.get(corpus, {}).get(lemma) or overrides.get('any', {}).get(lemma)
                    d = dodson_lookup(dodson, lemma)
                    g = ov or (d['gloss'] if d else None)
                    if not g and corpus == 'classical':
                        hit = lsj.get(fold(lemma))
                        g = hit[1] if hit else None
                    if not g:
                        unglossed.append(f'{corpus}:{lemma}')
                        continue
                    lex[(corpus, lemma)] = dict(g=g, e=(d['orth'] if d else None))
    if unglossed:
        print(f'  {len(unglossed)} lemmas with no gloss: {" ".join(unglossed[:80])}')
    body = "import type { GreekGloss } from './types';\n\n"
    for corpus, var in (('nt', 'NT_LEXICON'), ('classical', 'CLASSICAL_LEXICON')):
        body += f'export const {var}: Record<string, GreekGloss> = {{\n'
        for (c, lemma), v in sorted(lex.items(), key=lambda kv: strip_marks(kv[0][1]).lower()):
            if c != corpus:
                continue
            e = f', e: {ts_string(v["e"])}' if v['e'] and v['e'] != lemma else ''
            body += f'  {ts_string(lemma)}: {{ g: {ts_string(v["g"])}{e} }},\n'
        body += '};\n\n'
    write_ts('lexicon.generated.ts', body)


if __name__ == '__main__':
    main()
