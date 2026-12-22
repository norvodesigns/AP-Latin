"""Shared helpers for the Greek data builders (scripts/greek/*.py)."""
import re
import unicodedata

APOS = "'’ʼ᾽᾿΄"


def strip_marks(s: str) -> str:
    """Greek with no accents, breathings, diaeresis or iota subscript."""
    d = unicodedata.normalize('NFD', s)
    d = ''.join(c for c in d if not unicodedata.combining(c))
    return unicodedata.normalize('NFC', d)


def fold(s: str) -> str:
    """A Greek word folded for matching: no marks, lower case, one sigma, and
    no punctuation or elision mark (editions mark elision with different
    characters, the treebank with a combining comma that folding drops)."""
    s = strip_marks(s).lower().replace('ς', 'σ').replace('ϲ', 'σ')
    for a in APOS:
        s = s.replace(a, '')
    return re.sub(r'[^\w]', '', s)


def nfc(s: str) -> str:
    return unicodedata.normalize('NFC', s)


# ---------------------------------------------------------------- beta code
_BETA = {
    'a': 'α', 'b': 'β', 'g': 'γ', 'd': 'δ', 'e': 'ε', 'z': 'ζ', 'h': 'η', 'q': 'θ',
    'i': 'ι', 'k': 'κ', 'l': 'λ', 'm': 'μ', 'n': 'ν', 'c': 'ξ', 'o': 'ο', 'p': 'π',
    'r': 'ρ', 's': 'σ', 't': 'τ', 'u': 'υ', 'f': 'φ', 'x': 'χ', 'y': 'ψ', 'w': 'ω', 'v': 'ϝ',
}
_DIA = {')': '\u0313', '(': '\u0314', '/': '\u0301', '\\': '\u0300', '=': '\u0342', '|': '\u0345', '+': '\u0308'}


def beta_to_greek(b: str) -> str:
    """Perseus beta code (lower-case keys, as LSJ uses them) to Unicode."""
    b = re.sub(r'\d+$', '', b.strip())
    out = []
    cap = False
    i = 0
    while i < len(b):
        c = b[i]
        if c == '*':
            cap = True
            i += 1
            # capital: diacritics may precede the letter
            marks = ''
            while i < len(b) and b[i] in _DIA:
                marks += _DIA[b[i]]
                i += 1
            if i < len(b) and b[i].lower() in _BETA:
                out.append(_BETA[b[i].lower()].upper() + marks)
                i += 1
            cap = False
            continue
        lc = c.lower()
        if lc in _BETA:
            out.append(_BETA[lc])
        elif c in _DIA:
            out.append(_DIA[c])
        elif c == '-' or c == "'":
            out.append(c)
        i += 1
    s = ''.join(out)
    # final sigma
    s = re.sub(r'σ(?=$|[^\w])', 'ς', s)
    return nfc(s)


# ---------------------------------------------------------------- tags
# One tag format for every text: the Perseus treebank's nine positions
#   1 part of speech  n noun, v verb, t participle, a adjective, d adverb, l article,
#                     g particle, c conjunction, r preposition, p pronoun, m numeral,
#                     i interjection, x other
#   2 person  3 number (s p d)  4 tense (p i r l t f a)  5 mood (i s o n m p)
#   6 voice (a p m e)  7 gender (m f n)  8 case (n g d a v)  9 degree (c s)

_GNT_POS = {'A-': 'a', 'C-': 'c', 'D-': 'd', 'I-': 'i', 'N-': 'n', 'P-': 'r', 'RA': 'l',
            'RD': 'p', 'RI': 'p', 'RP': 'p', 'RR': 'p', 'V-': 'v', 'X-': 'g'}
_GNT_TENSE = {'P': 'p', 'I': 'i', 'F': 'f', 'A': 'a', 'X': 'r', 'Y': 'l'}
_GNT_MOOD = {'I': 'i', 'D': 'm', 'S': 's', 'O': 'o', 'N': 'n', 'P': 'p'}


def gnt_tag(pos: str, parse: str) -> str:
    """MorphGNT's part of speech and parsing code as a treebank tag."""
    p = _GNT_POS.get(pos, 'x')
    person, tense, voice, mood, case, number, gender, degree = parse
    t = ['-'] * 9
    t[0] = p
    if p == 'v' and mood == 'P':
        t[0] = 't'
    t[1] = person if person in '123' else '-'
    t[2] = number.lower() if number in 'SP' else '-'
    t[3] = _GNT_TENSE.get(tense, '-')
    t[4] = _GNT_MOOD.get(mood, '-')
    t[5] = voice.lower() if voice in 'AMP' else '-'
    t[6] = gender.lower() if gender in 'MFN' else '-'
    t[7] = case.lower() if case in 'NGDAV' else '-'
    t[8] = degree.lower() if degree in 'CS' else '-'
    return ''.join(t)


def tb_tag(postag: str) -> str:
    """A treebank postag, tidied to nine positions (mood p made a participle)."""
    t = list((postag or '').ljust(9, '-')[:9])
    if t[0] == 'v' and t[4] == 'p':
        t[0] = 't'
    return ''.join(t)
