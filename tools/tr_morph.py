"""Turkish morphology for the builders: vowel harmony, consonant changes, case, possessive and verb forms.

Noun notation in data files:
  kitap            plain word (polysyllabic words in -p, -ç, -k soften automatically: kitabı, ağacı, çocuğu)
  kitap[kitab]     stem used before a vowel, when it isn't the default (şehir[şehr], renk[reng], süt[süt])
  saat{e}          harmony taken from the given vowel instead of the last one (saati, saatte)
  İstanbul         a capital first letter means a proper name: suffixes after an apostrophe (İstanbul'da)
  otobüs durağı^   already has a 3rd-person possessive: cases take the buffer n (otobüs durağında)
Run this file to self-test:  python3 tools/tr_morph.py
"""
import re

VOW = 'aeıioöuüâîû'
FRONT = set('eiöüî')
VOICELESS = set('fstkçşhp')
PERS = ['ben', 'sen', 'o', 'biz', 'siz', 'onlar']
HARD = {'a': 'a', 'ı': 'ı', 'o': 'u', 'u': 'u', 'e': 'e', 'i': 'i', 'ö': 'ü', 'ü': 'ü', 'â': 'a', 'î': 'i', 'û': 'u'}


def last_vowel(w):
    for ch in reversed(w.lower()):
        if ch in VOW:
            return {'â': 'a', 'î': 'i', 'û': 'u'}.get(ch, ch)
    return 'e'


def A(v):
    return 'e' if v in FRONT else 'a'


def I(v):
    return {'a': 'ı', 'ı': 'ı', 'o': 'u', 'u': 'u', 'e': 'i', 'i': 'i', 'ö': 'ü', 'ü': 'ü'}[v]


def ends_vowel(w):
    return w[-1].lower() in VOW


def D(w):
    return 't' if w[-1].lower() in VOICELESS else 'd'


def realize(form, tpl, v=None):
    """Turn a suffix template into letters after `form`. A, I: harmony; D: d/t; (y) (n) (s) (I): buffers."""
    v = v or last_vowel(form)
    out, i, vowel_end = '', 0, ends_vowel(form)
    while i < len(tpl):
        if tpl.startswith('(y)', i) or tpl.startswith('(n)', i) or tpl.startswith('(s)', i):
            if vowel_end:
                out += tpl[i + 1]
            i += 3
            continue
        if tpl.startswith('(I)', i):
            if not vowel_end:
                out += I(v)
            i += 3
            continue
        ch = tpl[i]
        prev = (form + out)[-1]
        if ch == 'A':
            out += A(v)
        elif ch == 'I':
            out += I(v)
        elif ch == 'D':
            out += 't' if prev.lower() in VOICELESS else 'd'
        elif ch == 'C':
            out += 'ç' if prev.lower() in VOICELESS else 'c'
        else:
            out += ch
        if out and out[-1] in VOW:
            v = out[-1]
        i += 1
    return out


class Noun:
    def __init__(self, spec):
        s = spec.strip()
        self.poss3 = s.endswith('^')
        s = s.rstrip('^')
        m = re.match(r'^(.*?)(?:\[(.*?)\])?(?:\{(.*?)\})?$', s)
        self.word, stem, hv = m.group(1), m.group(2), m.group(3)
        self.v = hv or None
        last = self.word.split(' ')[-1]
        self.proper = last[:1].isupper() and not self.poss3
        if stem:
            self.soft = self.word[: len(self.word) - len(last)] + stem if ' ' not in stem else stem
        elif not self.proper and not self.poss3 and sum(c in VOW for c in last.lower()) > 1 and last[-1] in 'pçk':
            self.soft = self.word[:-1] + ({'p': 'b', 'ç': 'c'}.get(last[-1]) or ('g' if last[-2:] == 'nk' else 'ğ'))
        else:
            self.soft = self.word

    def hv(self):
        return self.v or last_vowel(self.word)

    def add(self, tpl):
        """Add one suffix template to the bare noun."""
        if not tpl:
            return self.word
        if self.poss3 and tpl in ('(y)I', '(y)A', 'DA', 'DAn', '(n)In', '(y)lA'):
            tpl = {'(y)I': 'nI', '(y)A': 'nA', 'DA': 'ndA', 'DAn': 'ndAn', '(n)In': 'nIn', '(y)lA': '(y)lA'}[tpl]
        if self.word == 'su' and tpl in ('(n)In', '(s)I', '(I)m', '(I)n', '(I)mIz', '(I)nIz', '(s)InI', '(s)InA', '(s)IndA', '(s)IndAn'):
            return 'suy' + realize('suy', tpl.replace('(s)', '').replace('(n)', ''), 'u')
        suf = realize(self.word, tpl, self.hv())
        base = self.soft if suf and suf[0] in VOW else self.word
        return base + ("'" if self.proper else '') + suf


CASE = {'nom': '', 'acc': '(y)I', 'dat': '(y)A', 'loc': 'DA', 'abl': 'DAn', 'gen': '(n)In', 'ins': '(y)lA'}
POSS = ['(I)m', '(I)n', '(s)I', '(I)mIz', '(I)nIz', 'lArI']


PRON = {  # nom, acc, dat, loc, abl, gen, ins
    'ben': ['ben', 'beni', 'bana', 'bende', 'benden', 'benim', 'benimle'],
    'sen': ['sen', 'seni', 'sana', 'sende', 'senden', 'senin', 'seninle'],
    'o': ['o', 'onu', 'ona', 'onda', 'ondan', 'onun', 'onunla'],
    'biz': ['biz', 'bizi', 'bize', 'bizde', 'bizden', 'bizim', 'bizimle'],
    'siz': ['siz', 'sizi', 'size', 'sizde', 'sizden', 'sizin', 'sizinle'],
    'onlar': ['onlar', 'onları', 'onlara', 'onlarda', 'onlardan', 'onların', 'onlarla'],
    'bu': ['bu', 'bunu', 'buna', 'bunda', 'bundan', 'bunun', 'bununla'],
    'şu': ['şu', 'şunu', 'şuna', 'şunda', 'şundan', 'şunun', 'şununla'],
    'kim': ['kim', 'kimi', 'kime', 'kimde', 'kimden', 'kimin', 'kimle'],
}
CI = ['nom', 'acc', 'dat', 'loc', 'abl', 'gen', 'ins']


def case(n, c):
    if isinstance(n, str) and n in PRON:
        return PRON[n][CI.index(c)]
    n = n if isinstance(n, Noun) else Noun(n)
    return n.add(CASE[c])


def plural(n):
    n = n if isinstance(n, Noun) else Noun(n)
    return n.add('lAr')


def poss(n, p, c='nom'):
    """Possessive (p = 0..5) plus a case."""
    n = n if isinstance(n, Noun) else Noun(n)
    f = n.add(POSS[p])
    if c == 'nom':
        return f
    if p in (2, 5):
        tpl = {'acc': 'nI', 'dat': 'nA', 'loc': 'ndA', 'abl': 'ndAn', 'gen': 'nIn', 'ins': '(y)lA'}[c]
    else:
        tpl = CASE[c]
    return f + realize(f, tpl)


def ins(w):
    """ile as a suffix: arkadaşımla, Ayşe'yle."""
    return Noun(w).add('(y)lA')


# ---------------- verbs ----------------
AOR_IR = {'al', 'bil', 'bul', 'dur', 'gel', 'gör', 'kal', 'ol', 'öl', 'san', 'var', 'ver', 'vur'}
SOFT_T = {'git', 'et', 'tat', 'güt', 'seyret', 'affet', 'hisset', 'kaybet', 'reddet', 'hallet', 'zannet', 'emret', 'sabret', 'şükret', 'terket', 'bahset', 'kaydet', 'naklet', 'hapset', 'keşfet', 'kahret', 'ihmal et'}
FUSED_ET = SOFT_T - {'git', 'tat', 'güt'}   # etmek compounds written as one word: their aorist follows et → eder
P1 = ['(y)Im', 'sIn', '', '(y)Iz', 'sInIz', 'lAr']      # after -yor, -mIş, aorist, -AcAk, -mAlI, nouns
P2 = ['m', 'n', '', 'k', 'nIz', 'lAr']                  # after -DI, -sA


class Verb:
    def __init__(self, inf):
        inf = inf.strip()
        assert inf.endswith(('mek', 'mak')), inf
        self.inf = inf
        self.stem = inf[:-3]
        last = self.stem.split(' ')[-1]
        self.last = last
        self.pre = self.stem[: len(self.stem) - len(last)]
        self.softT = last in SOFT_T or (self.pre and last == 'et')

    def vstem(self, suf):
        """Stem before a suffix that starts with a vowel (gid-, ed-)."""
        if self.softT and suf and suf[0] in VOW:
            return self.stem[:-1] + 'd'
        return self.stem

    def join(self, tpl, base=None):
        b = base if base is not None else self.stem
        suf = realize(b, tpl)
        if base is None:
            b = self.vstem(suf)
            if self.last in ('de', 'ye') and suf.startswith('y'):
                b = b[:-1] + 'i'
        return b + suf


def _pers(form, p, kind=1, fut=False):
    tpl = (P1 if kind == 1 else P2)[p]
    suf = realize(form, tpl)
    if fut and suf and suf[0] in VOW and form.endswith('k'):
        form = form[:-1] + 'ğ'
    return form + suf


def present(v, p, neg=False):
    v = v if isinstance(v, Verb) else Verb(v)
    s = v.stem
    if neg:
        base = s + realize(s, 'm') + I(last_vowel(s)) + 'yor'
    elif v.last in ('de', 'ye'):
        base = s[:-1] + 'iyor'
    elif ends_vowel(s):
        cut = s[:-1]
        base = cut + I(last_vowel(cut)) + 'yor'
    else:
        base = v.vstem('i') + I(last_vowel(s)) + 'yor'
    return _pers(base, p)


def past(v, p, neg=False):
    v = v if isinstance(v, Verb) else Verb(v)
    base = (v.stem + realize(v.stem, 'mA')) if neg else v.stem
    f = base + realize(base, 'DI')
    return _pers(f, p, 2)


def evid(v, p, neg=False):
    v = v if isinstance(v, Verb) else Verb(v)
    base = (v.stem + realize(v.stem, 'mA')) if neg else v.stem
    return _pers(base + realize(base, 'mIş'), p)


def future(v, p, neg=False):
    v = v if isinstance(v, Verb) else Verb(v)
    if neg:
        base = v.stem + realize(v.stem, 'mA')
        f = base + realize(base, 'yAcAk')
    elif v.last in ('de', 'ye'):
        f = v.stem[:-1] + 'iyecek'
    else:
        f = v.join('(y)AcAk')
    return _pers(f, p, fut=True)


def aorist(v, p, neg=False):
    v = v if isinstance(v, Verb) else Verb(v)
    s = v.stem
    if neg:
        m = s + realize(s, 'mA')
        if p == 0:
            return m + 'm'
        if p == 3:
            return m + 'yIz'.replace('I', I(last_vowel(m)))
        return _pers(m + 'z', p)
    if ends_vowel(s):
        f = s + 'r'
    elif v.last in AOR_IR:
        f = s + I(last_vowel(s)) + 'r'
    elif sum(c in VOW for c in v.last) == 1 or v.last in FUSED_ET:
        f = v.vstem('a') + A(last_vowel(s)) + 'r'
    else:
        f = s + I(last_vowel(s)) + 'r'
    return _pers(f, p)


def able(v, p, neg=False, tense='aor'):
    """-(y)Abil: can; negative -(y)AmA: cannot."""
    v = v if isinstance(v, Verb) else Verb(v)
    if neg:
        m = v.join('(y)AmA')
        if tense == 'past':
            return _pers(m + realize(m, 'DI'), p, 2)
        if p == 0:
            return m + 'm'
        if p == 3:
            return m + 'y' + I(last_vowel(m)) + 'z'
        return _pers(m + 'z', p)
    b = v.join('(y)Abil')
    if tense == 'past':
        return _pers(b + 'di', p, 2)
    return _pers(b + 'ir', p)


def must(v, p, neg=False):
    v = v if isinstance(v, Verb) else Verb(v)
    base = (v.stem + realize(v.stem, 'mA')) if neg else v.stem
    return _pers(base + realize(base, 'mAlI'), p)


def cond(v, p, neg=False):
    v = v if isinstance(v, Verb) else Verb(v)
    base = (v.stem + realize(v.stem, 'mA')) if neg else v.stem
    return _pers(base + realize(base, 'sA'), p, 2)


def opt(v, p):
    """Let me / let's / let him: geleyim, gel, gelsin, gelelim, gelin, gelsinler."""
    v = v if isinstance(v, Verb) else Verb(v)
    if p == 0:
        return v.join('(y)AyIm')
    if p == 1:
        return v.stem
    if p == 2:
        return v.stem + realize(v.stem, 'sIn')
    if p == 3:
        return v.join('(y)AlIm')
    if p == 4:
        return v.join('(y)In')
    return v.stem + realize(v.stem, 'sInlAr')


def conv(v, k):
    """Converbs and participles without person: ip, ince, ken, dikten, madan, an, mak, maya, masi."""
    v = v if isinstance(v, Verb) else Verb(v)
    if k == 'ip':
        return v.join('(y)Ip')
    if k == 'ince':
        return v.join('(y)IncA')
    if k == 'ken':
        return aorist(v, 2) + 'ken'
    if k == 'yorken':
        return present(v, 2) + 'ken'
    if k == 'dikten':
        b = v.stem + realize(v.stem, 'DIk')
        return b + realize(b, 'tAn') + ' sonra'
    if k == 'madan':
        return v.stem + realize(v.stem, 'mAdAn')
    if k == 'an':
        return v.join('(y)An')
    if k == 'mak':
        return v.inf
    if k == 'mayi':
        return v.stem + realize(v.stem, 'mAyI')
    if k == 'ma':
        return v.stem + realize(v.stem, 'mA')
    raise KeyError(k)


def dik(v, p, case_=''):
    """-DIk + possessive (+ case): okuduğum, gittiğin, geldiğini."""
    v = v if isinstance(v, Verb) else Verb(v)
    b = v.stem + realize(v.stem, 'DIk')
    f = poss(Noun(b + '[' + b[:-1] + 'ğ]'), p, case_ or 'nom')
    return f


def acak(v, p, case_=''):
    v = v if isinstance(v, Verb) else Verb(v)
    b = future(v, 2)
    return poss(Noun(b + '[' + b[:-1] + 'ğ]'), p, case_ or 'nom')


def masi(v, p, case_=''):
    v = v if isinstance(v, Verb) else Verb(v)
    b = v.stem + realize(v.stem, 'mA')
    return poss(Noun(b), p, case_ or 'nom')


# ---------------- to be ----------------
def cop(w, p, neg=False):
    """Present 'to be' on a noun or adjective: öğretmenim, hastasın, evdeyiz; değilim."""
    if neg:
        return w + ' ' + _pers('değil', p)
    n = Noun(w)
    if p == 2:
        return n.word
    suf = realize(n.word, P1[p], n.hv())
    return n.word + ("'" if _name(n) and suf and p != 5 else '') + suf


def copast(w, p, neg=False):
    """Was / were: hastaydım, öğretmendin, evdeydik."""
    if neg:
        return w + ' ' + _pers('değil' + 'di', p, 2)
    n = Noun(w)
    f = realize(n.word, '(y)DI', n.hv())
    return n.word + ("'" if _name(n) else '') + _pers(f, p, 2)


def _name(n):
    return n.proper and "’" not in n.word and "'" not in n.word and not re.search('l[ıiuü]$', n.word)


def qp(form, p=2, kind=1):
    """Question particle with person: misin, mıyım, mu, müsünüz."""
    v = last_vowel(form)
    m = 'm' + I(v)
    if kind == 2:
        return m
    return _pers(m, p) if p != 5 else m


if __name__ == '__main__':
    T = [
        (case('ev', 'loc'), 'evde'), (case('kitap', 'acc'), 'kitabı'), (case('sokak', 'dat'), 'sokağa'), (case('renk[reng]', 'acc'), 'rengi'),
        (case('İstanbul', 'loc'), "İstanbul'da"), (case('Ankara', 'dat'), "Ankara'ya"), (case('Ali', 'gen'), "Ali'nin"), (case('park', 'loc'), 'parkta'),
        (case('saat{e}', 'loc'), 'saatte'), (case('saat{e}', 'acc'), 'saati'), (case('su', 'gen'), 'suyun'), (case('su', 'acc'), 'suyu'), (case('okul', 'abl'), 'okuldan'),
        (case('şehir[şehr]', 'acc'), 'şehri'), (case('şehir[şehr]', 'loc'), 'şehirde'), (case('otobüs durağı^', 'loc'), 'otobüs durağında'), (case('banka', 'gen'), 'bankanın'),
        (case('ağaç', 'acc'), 'ağacı'), (case('top', 'acc'), 'topu'), (case('Türkiye', 'abl'), "Türkiye'den"), (case('Mehmet', 'dat'), "Mehmet'e"),
        (poss('ev', 0), 'evim'), (poss('araba', 2), 'arabası'), (poss('kitap', 3), 'kitabımız'), (poss('ev', 2, 'loc'), 'evinde'), (poss('anne', 0, 'dat'), 'anneme'),
        (poss('oda', 4, 'loc'), 'odanızda'), (poss('su', 2), 'suyu'), (poss('göz', 5), 'gözleri'), (poss('çocuk', 0), 'çocuğum'), (ins('arkadaşım'), 'arkadaşımla'), (ins('Ayşe'), "Ayşe'yle"), (ins('otobüs'), 'otobüsle'),
        (present('gelmek', 0), 'geliyorum'), (present('okumak', 1), 'okuyorsun'), (present('başlamak', 2), 'başlıyor'), (present('gitmek', 3), 'gidiyoruz'), (present('demek', 2), 'diyor'),
        (present('yemek', 0), 'yiyorum'), (present('söylemek', 5), 'söylüyorlar'), (present('gelmek', 0, True), 'gelmiyorum'), (present('okumak', 2, True), 'okumuyor'), (present('yardım etmek', 0), 'yardım ediyorum'),
        (past('gitmek', 0), 'gittim'), (past('okumak', 3), 'okuduk'), (past('gelmek', 5), 'geldiler'), (past('yapmak', 4), 'yaptınız'), (past('almak', 0, True), 'almadım'),
        (future('gelmek', 0), 'geleceğim'), (future('okumak', 1), 'okuyacaksın'), (future('gitmek', 3), 'gideceğiz'), (future('yemek', 2), 'yiyecek'), (future('gelmek', 0, True), 'gelmeyeceğim'),
        (aorist('gelmek', 0), 'gelirim'), (aorist('yapmak', 2), 'yapar'), (aorist('gitmek', 2), 'gider'), (aorist('okumak', 2), 'okur'), (aorist('çalışmak', 2), 'çalışır'), (aorist('etmek', 2), 'eder'),
        (aorist('gelmek', 0, True), 'gelmem'), (aorist('gelmek', 1, True), 'gelmezsin'), (aorist('gelmek', 3, True), 'gelmeyiz'), (aorist('içmek', 2), 'içer'), (aorist('görmek', 2), 'görür'), (aorist('konuşmak', 5), 'konuşurlar'),
        (evid('gelmek', 2), 'gelmiş'), (evid('okumak', 0), 'okumuşum'), (able('gelmek', 0), 'gelebilirim'), (able('okumak', 2), 'okuyabilir'), (able('gelmek', 0, True), 'gelemem'), (able('gitmek', 1, True), 'gidemezsin'), (able('yüzmek', 3, True), 'yüzemeyiz'),
        (must('gitmek', 0), 'gitmeliyim'), (must('okumak', 2), 'okumalı'), (cond('gelmek', 0), 'gelsem'), (opt('gitmek', 3), 'gidelim'), (opt('okumak', 0), 'okuyayım'), (opt('gelmek', 2), 'gelsin'),
        (conv('gitmek', 'ip'), 'gidip'), (conv('okumak', 'ince'), 'okuyunca'), (conv('gelmek', 'ken'), 'gelirken'), (conv('gitmek', 'dikten'), 'gittikten sonra'), (conv('yemek', 'madan'), 'yemeden'), (conv('okumak', 'an'), 'okuyan'),
        (able('yemek', 0, True), 'yiyemem'), (opt('yemek', 3), 'yiyelim'), (conv('yemek', 'ince'), 'yiyince'), (conv('demek', 'an'), 'diyen'), (conv('yemek', 'ip'), 'yiyip'),
        (aorist('kaybetmek', 2), 'kaybeder'), (present('bahsetmek', 2), 'bahsediyor'), (aorist('hissetmek', 0), 'hissederim'), (present('öğretmek', 2), 'öğretiyor'), (aorist('öğretmek', 2), 'öğretir'),
        (dik('okumak', 0), 'okuduğum'), (dik('evlenmek', 5, 'acc'), 'evlendiklerini'), (masi('oynamak', 5, 'acc'), 'oynamalarını'), (acak('izlemek', 3), 'izleyeceğimiz'), (dik('yapmak', 2), 'yaptığı'), (dik('gitmek', 2, 'acc'), 'gittiğini'), (acak('gelmek', 2, 'acc'), 'geleceğini'), (masi('gelmek', 2, 'acc'), 'gelmesini'),
        (cop('öğretmen', 0), 'öğretmenim'), (cop('hasta', 1), 'hastasın'), (cop('evde', 3), 'evdeyiz'), (cop('yorgun', 4), 'yorgunsunuz'), (cop('hasta', 0, True), 'hasta değilim'),
        (copast('hasta', 0), 'hastaydım'), (copast('evde', 3), 'evdeydik'), (copast('küçük', 0), 'küçüktüm'), (copast('yorgun', 2), 'yorgundu'),
        (qp('öğretmen', 1), 'misin'), (qp('hasta', 0), 'mıyım'), (qp('geliyor', 1), 'musun'), (qp('Türk', 4), 'müsünüz'), (qp('geldin', kind=2), 'mi'),
    ]
    bad = [(a, b) for a, b in T if a != b]
    print('ok' if not bad else bad, len(T))
