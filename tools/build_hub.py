"""Builds the home pages, index.html (Russian), de/index.html (German), tr/index.html (Turkish) and vi/index.html (Vietnamese), from one template.
Behaviour lives in shared/hub.js, styles in shared/hub.css. Run: python3 tools/build_hub.py"""
import json

ICON = {
  'today': '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  'grammar': '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/><path d="M9 7h6M9 10.5h4"/>',
  'words': '<rect x="7" y="3" width="13" height="15" rx="2"/><path d="M4 7v12a2 2 0 0 0 2 2h10"/><path d="M11 12.5l2.2-6 2.3 6M11.8 10.7h2.9"/>',
  'reading': '<path d="M2.5 5.5C6 4.5 9 5 12 7c3-2 6-2.5 9.5-1.5v13c-3.5-1-6.5-.5-9.5 1.5-3-2-6-2.5-9.5-1.5z"/><path d="M12 7v13"/>',
  'progress': '<path d="M5 20v-6M12 20V9M19 20V4"/>',
  'units': '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><path d="M17 13.5v7M13.5 17h7"/>',
  'course': '<path d="M3.5 20.5h5v-5h5v-5h5v-6.5"/><path d="M15.5 6l3-3 3 3"/>',
  'review': '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.7"/><path d="M20 4v4.7h-4.7"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.3"/><path d="M4 20v-4.7h4.7"/>',
  'me': '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-4 4.3-6 8-6s6.8 2 8 6"/>',
  'read': '<path d="M3 6.5C5.5 5.6 8.3 5.8 11 7.3v12c-2.7-1.5-5.5-1.7-8-.8z"/><path d="M11 7.3c1.5-.8 3-1.2 4.5-1.3"/><path d="M15.2 12.5a3 3 0 0 1 6 0v4.2"/><rect x="14.2" y="15" width="2.4" height="4.2" rx="1"/><rect x="19.8" y="15" width="2.4" height="4.2" rx="1"/>',
}
TABS_COURSE = [('today', 'Today'), ('course', 'Course'), ('read', 'Read'), ('review', 'Review'), ('me', 'Me')]
TABS = [('today', 'Today'), ('grammar', 'Grammar'), ('words', 'Words'), ('reading', 'Reading'), ('progress', 'Progress')]

LANGS = {
  'ru': dict(path='index.html', R='', title='Russian', mark='Р', sub='Grammar, words, reading', color='#c8102e',
             catalog='catalog.js', texts='reading/texts.js',
             cur=('./?ru', 'ru'), other=('de/', 'de'),
             head='', redirect='<script>try{var gl=JSON.parse(localStorage.getItem(\'gr-lang\')||\'"ru"\');if((gl===\'de\'||gl===\'tr\'||gl===\'vi\'||gl===\'it\'||gl===\'fr\'||gl===\'uk\'||gl===\'fi\'||gl===\'es\'||gl===\'he\'||gl===\'ar\')&&!/[?&]ru\\b/.test(location.search))location.replace(gl+\'/\'+location.hash)}catch(e){}</script>\n',
             h=dict(today='Сегодня', grammar='Грамматика', words='Слова', reading='Чтение', progress='Прогресс'),
             course=True, cfg=dict(code='ru', levelKey='gr-level', placedKey='gr-placed', vp='voc-', read='gr-', last='gr-last', exams='gr-exams', me='I', course=True,
                      mix='Ежедневно', dict='Словарь', profile='#me', sw='sw.js', examName='ТРКИ',
                      groups=[['basics', 'The basics'], ['mixed', 'Harder: mixed tasks'], ['verbs', 'Verbs'], ['nouns', 'Nouns and prepositions'], ['adj', 'Adjectives'], ['syntax', 'Pronouns and clauses'], ['adv', 'Advanced']])),
  'de': dict(path='de/index.html', R='../', title='German', mark='D', sub='Grammar, words, reading', color='#1f2937',
             catalog='catalog-de.js', texts='reading/texts.js',
             cur=('./', 'de'), other=('../?ru', 'ru'),
             head="<script>window.GR_LANG='de'</script>\n", redirect='',
             h=dict(today='Heute', grammar='Grammatik', words='Wörter', reading='Lesen', progress='Fortschritt'),
             course=True, cfg=dict(code='de', levelKey='de-level', placedKey='de-placed', vp='de-voc-', read='de-', last='de-last', exams='de-exams', me='I', course=True,
                      mix='Täglich', dict='Wörterbuch', profile='#me', sw='../sw.js', examName='Goethe',
                      groups=[['basics', 'The basics'], ['mixed', 'Harder: mixed tasks'], ['verbs', 'Verbs'], ['nouns', 'Nouns and prepositions'], ['adj', 'Adjectives'], ['syntax', 'Sentence structure'], ['adv', 'Advanced']])),
  'he': dict(path='he/index.html', R='../', title='Hebrew', mark='א', sub='Grammar, words, reading', color='#0038b8',
             catalog='catalog-he.js', texts='reading/texts.js',
             cur=('./', 'he'), other=('../?ru', 'ru'),
             head="<script>window.GR_LANG='he'</script>\n", redirect='',
             h=dict(today='היום', grammar='דקדוק', words='מילים', reading='קריאה', progress='התקדמות'),
             course=True, cfg=dict(code='he', levelKey='he-level', placedKey='he-placed', vp='he-voc-', read='he-', last='he-last', exams='he-exams', me='I', course=True,
                      mix='תרגול יומי', dict='מילון', profile='#me', sw='../sw.js', examName='Hebrew',
                      groups=[['nouns', 'Nouns and prepositions'], ['verbs', 'Verbs and tenses'], ['syntax', 'Sentences'], ['adv', 'Verb patterns (B1)']])),
  'ar': dict(path='ar/index.html', R='../', title='Arabic', mark='ع', sub='Grammar, words, reading', color='#007a3d',
             catalog='catalog-ar.js', texts='reading/texts.js',
             cur=('./', 'ar'), other=('../?ru', 'ru'),
             head="<script>window.GR_LANG='ar'</script>\n", redirect='',
             h=dict(today='اليوم', grammar='القواعد', words='الكلمات', reading='القراءة', progress='التقدم'),
             course=True, cfg=dict(code='ar', levelKey='ar-level', placedKey='ar-placed', vp='ar-voc-', read='ar-', last='ar-last', exams='ar-exams', me='I', course=True,
                      mix='تمرين يومي', dict='القاموس', profile='#me', sw='../sw.js', examName='Arabic',
                      groups=[['nouns', 'Nouns, numbers and prepositions'], ['verbs', 'Verbs and tenses'], ['syntax', 'Sentences and cases'], ['adv', 'Verb forms']])),
  'tr': dict(path='tr/index.html', R='../', title='Turkish', mark='T', sub='Grammar, words, reading', color='#b4232a',
             catalog='catalog-tr.js', texts='reading/texts.js',
             cur=('./', 'tr'), other=('../?ru', 'ru'),
             head="<script>window.GR_LANG='tr'</script>\n", redirect='',
             h=dict(today='Bugün', grammar='Dilbilgisi', words='Kelimeler', reading='Okuma', progress='İlerleme'),
             cfg=dict(code='tr', levelKey='tr-level', placedKey='tr-placed', vp='tr-voc-', read='tr-', last='tr-last', exams='tr-exams', me='I',
                      mix='Günlük', dict='Sözlük', profile='#progress', sw='../sw.js', examName='TYS',
                      groups=[['basics', 'The basics'], ['nouns', 'Cases, possession, postpositions'], ['verbs', 'Verbs and tenses'], ['adv', 'Linking clauses']])),
  'vi': dict(path='vi/index.html', R='../', title='Vietnamese', mark='V', sub='Grammar, words, reading', color='#c8102e',
             catalog='catalog-vi.js', texts='reading/texts.js',
             cur=('./', 'vi'), other=('../?ru', 'ru'),
             head="<script>window.GR_LANG='vi'</script>\n", redirect='',
             h=dict(today='Hôm nay', grammar='Ngữ pháp', words='Từ vựng', reading='Đọc', progress='Tiến bộ'),
             cfg=dict(code='vi', levelKey='vi-level', placedKey='vi-placed', vp='vi-voc-', read='vi-', last='vi-last', exams='vi-exams', me='I',
                      mix='Hằng ngày', dict='Từ điển', profile='#progress', sw='../sw.js', examName='Bậc',
                      groups=[['mixed', 'Harder: mixed tasks'], ['basics', 'The basics'], ['nouns', 'Nouns, classifiers and people'], ['verbs', 'Verbs and time'], ['syntax', 'Sentences and connectors']])),
  'it': dict(path='it/index.html', R='../', title='Italian', mark='I', sub='Grammar, words, reading', color='#c8102e',
             catalog='catalog-it.js', texts='reading/texts.js',
             cur=('./', 'it'), other=('../?ru', 'ru'),
             head="<script>window.GR_LANG='it'</script>\n", redirect='',
             h=dict(today='Oggi', grammar='Grammatica', words='Parole', reading='Lettura', progress='Progressi'),
             course=True, cfg=dict(code='it', levelKey='it-level', placedKey='it-placed', vp='it-voc-', read='it-', last='it-last', exams='it-exams', me='I', course=True,
                      mix='Ogni giorno', dict='Dizionario', profile='#me', sw='../sw.js', examName='CELI',
                      groups=[['mixed', 'Harder: mixed tasks'], ['nouns', 'Articles, nouns and prepositions'], ['verbs', 'Verbs and tenses'], ['syntax', 'Pronouns and clauses'], ['adv', 'Advanced']])),
  'fi': dict(path='fi/index.html', R='../', title='Finnish', mark='S', sub='Grammar, words, reading', color='#003580',
             catalog='catalog-fi.js', texts='reading/texts.js',
             cur=('./', 'fi'), other=('../?ru', 'ru'),
             head="<script>window.GR_LANG='fi'</script>\n", redirect='',
             h=dict(today='Tänään', grammar='Kielioppi', words='Sanat', reading='Lukeminen', progress='Edistyminen'),
             cfg=dict(code='fi', levelKey='fi-level', placedKey='fi-placed', vp='fi-voc-', read='fi-', last='fi-last', exams='fi-exams', me='I',
                      mix='Päivän sekoitus', dict='Sanakirja', profile='#progress', sw='../sw.js', examName='YKI',
                      groups=[['mixed', 'Harder: mixed tasks'], ['verbs', 'Verbs'], ['nouns', 'Cases and nouns'], ['adj', 'Adjectives and numbers'], ['syntax', 'Sentences'], ['adv', 'Advanced']])),
  'uk': dict(path='uk/index.html', R='../', title='Ukrainian', mark='У', sub='Grammar, words, reading', color='#0057b7',
             catalog='catalog-uk.js', texts='reading/texts.js',
             cur=('./', 'uk'), other=('../?ru', 'ru'),
             head="<script>window.GR_LANG='uk'</script>\n", redirect='',
             h=dict(today='Сьогодні', grammar='Граматика', words='Слова', reading='Читання', progress='Прогрес'),
             cfg=dict(code='uk', levelKey='uk-level', placedKey='uk-placed', vp='uk-voc-', read='uk-', last='uk-last', exams='uk-exams', me='I',
                      mix='Щодня', dict='Словник', profile='#progress', sw='../sw.js', examName='CEFR',
                      groups=[['mixed', 'Harder: mixed tasks'], ['verbs', 'Verbs, aspect and motion'], ['nouns', 'Cases, prepositions and numbers'], ['adj', 'Adjectives'], ['syntax', 'Pronouns and clauses'], ['adv', 'Advanced']])),
  'es': dict(path='es/index.html', R='../', title='Spanish', mark='E', sub='Grammar, words, reading', color='#c60b1e',
             catalog='catalog-es.js', texts='reading/texts.js',
             cur=('./', 'es'), other=('../?ru', 'ru'),
             head="<script>window.GR_LANG='es'</script>\n", redirect='',
             h=dict(today='Hoy', grammar='Gramática', words='Palabras', reading='Lectura', progress='Progreso'),
             course=True, cfg=dict(code='es', levelKey='es-level', placedKey='es-placed', vp='es-voc-', read='es-', last='es-last', exams='es-exams', me='I', course=True,
                      mix='Cada día', dict='Diccionario', profile='#me', sw='../sw.js', examName='DELE',
                      groups=[['mixed', 'Harder: mixed tasks'], ['verbs', 'Verbs and tenses'], ['nouns', 'Articles, nouns and prepositions'], ['adj', 'Adjectives'], ['syntax', 'Pronouns, sentences and connectors'], ['adv', 'Subjunctive and advanced']])),
  'fr': dict(path='fr/index.html', R='../', title='French', mark='F', sub='Grammar, words, reading', color='#2f5fc4',
             catalog='catalog-fr.js', texts='reading/texts.js',
             cur=('./', 'fr'), other=('../?ru', 'ru'),
             head="<script>window.GR_LANG='fr'</script>\n", redirect='',
             h=dict(today='Aujourd’hui', grammar='Grammaire', words='Mots', reading='Lecture', progress='Progrès'),
             course=True, cfg=dict(code='fr', levelKey='fr-level', placedKey='fr-placed', vp='fr-voc-', read='fr-', last='fr-last', exams='fr-exams', me='I', course=True,
                      mix='Chaque jour', dict='Dictionnaire', profile='#me', sw='../sw.js', examName='DELF',
                      groups=[['mixed', 'Harder: mixed tasks'], ['verbs', 'Verbs and tenses'], ['nouns', 'Articles, nouns and prepositions'], ['adj', 'Adjectives'], ['syntax', 'Sentences, pronouns and connectors'], ['adv', 'Advanced']])),
}


# Flags drawn as vector shapes, so they stay sharp at any size (no images, no emoji fonts).
FLAGS = {
  'ru': '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff"/><rect y="6.67" width="30" height="6.67" fill="#0039a6"/><rect y="13.33" width="30" height="6.67" fill="#d52b1e"/></svg>',
  'de': '<svg viewBox="0 0 30 20"><rect width="30" height="6.67" fill="#000"/><rect y="6.67" width="30" height="6.67" fill="#dd0000"/><rect y="13.33" width="30" height="6.67" fill="#ffce00"/></svg>',
  'tr': '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#e30a17"/><circle cx="11.25" cy="10" r="5" fill="#fff"/><circle cx="12.5" cy="10" r="4" fill="#e30a17"/>'
        '<polygon fill="#fff" points="15.10,10.00 16.79,9.41 16.83,7.62 17.91,9.05 19.62,8.53 18.60,10.00 19.62,11.47 17.91,10.95 16.83,12.38 16.79,10.59"/></svg>',
  'it': '<svg viewBox="0 0 30 20"><rect width="10" height="20" fill="#009246"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#ce2b37"/></svg>',
  'he': '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff"/><rect y="2" width="30" height="3" fill="#0038b8"/><rect y="15" width="30" height="3" fill="#0038b8"/><path d="M15 6.2l3.3 5.7h-6.6zM15 13.8l-3.3-5.7h6.6z" fill="none" stroke="#0038b8" stroke-width=".8"/></svg>',
  'ar': '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#007a3d"/><text x="15" y="13.5" font-size="9" text-anchor="middle" fill="#fff" font-family="Geeza Pro,Noto Naskh Arabic,Arial">ع</text></svg>',
  'fi': '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff"/><rect x="8" width="5" height="20" fill="#003580"/><rect y="7.5" width="30" height="5" fill="#003580"/></svg>',
  'uk': '<svg viewBox="0 0 30 20"><rect width="30" height="10" fill="#0057b7"/><rect y="10" width="30" height="10" fill="#ffd700"/></svg>',
  'es': '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#aa151b"/><rect y="5" width="30" height="10" fill="#f1bf00"/></svg>',
  'fr': '<svg viewBox="0 0 30 20"><rect width="10" height="20" fill="#002395"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#ed2939"/></svg>',
  'vi': '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#da251d"/><polygon fill="#ff0" points="15,4 16.41,8.06 20.71,8.15 17.28,10.74 18.53,14.85 15,12.4 11.47,14.85 12.72,10.74 9.29,8.15 13.59,8.06"/></svg>',
}

def page(L):
    R = L['R']
    code = L['cfg']['code']
    ru_first = code == 'ru'
    to = lambda t: ('./?ru' if t == 'ru' else t + '/') if ru_first else ('../?ru' if t == 'ru' else ('./' if t == code else '../' + t + '/'))
    sw = (f'<label class="langsel" title="Language: {L["title"]}"><span class="flag" aria-hidden="true">{FLAGS[code]}</span><span class="lcode" aria-hidden="true">{code.upper()}</span>'
          f'<select id="langsel" aria-label="Language" data-ru="{to("ru")}" data-de="{to("de")}" data-tr="{to("tr")}" data-vi="{to("vi")}" data-it="{to("it")}" data-fr="{to("fr")}" data-uk="{to("uk")}" data-fi="{to("fi")}" data-es="{to("es")}" data-he="{to("he")}" data-ar="{to("ar")}">'
          + ''.join(f'<option value="{k}"{" selected" if k == code else ""}>{n}</option>' for k, n in sorted((('ru', 'Russian'), ('de', 'German'), ('tr', 'Turkish'), ('vi', 'Vietnamese'), ('it', 'Italian'), ('fr', 'French'), ('uk', 'Ukrainian'), ('fi', 'Finnish'), ('he', 'Hebrew'), ('ar', 'Arabic'), ('es', 'Spanish')), key=lambda x: x[1])) + '</select></label>')
    tabs = ''.join(f'<a href="#{k}" data-tab="{k}"><svg viewBox="0 0 24 24" aria-hidden="true">{ICON[k]}</svg>{n}</a>' for k, n in TABS)
    h = L['h']
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
{L['redirect']}<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Venn · {L['title']}</title>
<meta name="description" content="{L['title']} grammar, vocabulary and reading practice with a coach that tracks your level.">
<meta name="theme-color" content="#f6f6f4">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Venn">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="manifest" href="{R}manifest.webmanifest">
<link rel="icon" type="image/png" sizes="32x32" href="{R}icons/favicon-32.png">
<link rel="apple-touch-icon" href="{R}icons/apple-touch-icon.png">
<script src="{R}shared/progress.js"></script>
{L['head']}<script src="{R}shared/lang.js"></script>
<script src="{R}shared/config.js"></script>
<script src="{R}shared/account.js"></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>:root{{--red:{L['color']}}}</style>
<link rel="stylesheet" href="{R}shared/theme.css">
<link rel="stylesheet" href="{R}shared/hub.css">
<link rel="stylesheet" href="{R}shared/reader.css">
</head>
<body>
<header class="hh"><div class="hw">
  <a class="brand" href="./" aria-label="Venn: {L['title']} home"><svg viewBox="0 0 40 40" aria-hidden="true"><defs><clipPath id="vclip"><circle cx="15" cy="20" r="11"/></clipPath></defs><circle cx="15" cy="20" r="11" fill="#d4202c"/><circle cx="25" cy="20" r="11" fill="#2f6fd6"/><circle cx="25" cy="20" r="11" fill="#270e25" clip-path="url(#vclip)"/></svg><span>Venn</span></a>
  <h1 class="vh">{L['title']} practice</h1>
  {sw}
  <button id="sbtn" class="iconbtn" aria-label="Search" title="Search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg></button>
  <a id="me" href="#progress" aria-label="Progress and daily goal"></a>
</div></header>
<nav class="tabs" aria-label="Sections">{tabs}</nav>
<div id="srch" class="srch" hidden role="dialog" aria-label="Search"><div class="hw"><div class="sbar"><input id="sq" type="search" placeholder="Search words, rules, texts…" autocomplete="off" aria-label="Search"><button id="sclose" class="btnplain">Close</button></div><div id="sres"></div></div></div>

<main class="hw">
<section class="tab" id="t-today" aria-label="Today">
  <div class="syncbar" id="syncbar" hidden></div>
  <div id="hero"></div>
  <div class="sess" id="sess"></div>
  <div class="goal" id="goal"></div>
  <h3 class="sh" id="sugh">Also suggested</h3>
  <ul class="nxl" id="sugs"></ul>
</section>

<section class="tab" id="t-grammar" aria-label="Grammar" hidden>
  <h2>Grammar</h2>
  <div class="lvpick"><span class="ihead">My level <button type="button" class="ibtn" data-info="lvnote" aria-controls="lvnote" aria-expanded="false" aria-label="What My level does" title="What My level does">i</button></span><div class="seg" id="lvrow" role="group" aria-label="My level"></div></div>
  <div class="ibox" id="lvnote" hidden></div>
  <a class="guidecard" href="grammar/"><span class="gi" aria-hidden="true">§</span><span><b>Grammar guide</b><span class="s">Every rule explained, with tables and examples</span></span><span class="go">Open →</span></a>
  <div id="gram"></div>
  <h3 class="sh">Whole sentences and tables</h3>
  <div class="cards" id="skills"></div>
</section>

<section class="tab" id="t-words" aria-label="Words" hidden>
  <h2>Words</h2>
  <section class="wstats" id="wstats" aria-label="Your words"></section>
  <div class="cards" id="words"></div>
</section>

<section class="tab" id="t-reading" aria-label="Reading" hidden>
  <h2>Reading, writing, speaking</h2>
  <div id="rnext"></div>
  <h3 class="sh">Read, write, speak</h3>
  <div class="cards" id="reading"></div>
</section>

<section class="tab" id="t-progress" aria-label="Progress" hidden>
  <h2>Progress</h2>
  <div class="panel metoday" id="me-today"></div>
  <div class="panel treep" id="tree"></div>
  <div class="panel" id="lvl"></div>
  <div class="nums" id="nums"></div>
  <h3 class="sh">Practice calendar</h3>
  <div class="panel"><div class="mecal" id="me-cal"></div><p class="legend"><span><i style="background:var(--line)"></i>no practice</span><span><i style="background:color-mix(in srgb,var(--red) 40%,var(--bg))"></i>some</span><span><i style="background:var(--red)"></i>goal met</span></p></div>
  <div class="mefigs">
    <div class="panel"><h4>Last 30 days <small>answers and accuracy</small></h4><div class="mefig" id="me-act"></div></div>
    <div class="panel"><h4>Level over time</h4><div class="mefig" id="me-lvl"></div></div>
  </div>
  <h3 class="sh">Check and test yourself</h3>
  <ul class="nxl" id="plinks"></ul>
  <details class="fold mapfold"><summary>Skill map <small>every grammar topic by level</small></summary><div class="foldin">
    <p class="legend"><span>grey: started</span><span>orange: needs work</span><span>yellow: good</span><span>green: mastered</span></p><div class="map" id="map"></div></div></details>
  <h3 class="sh">Settings</h3>
  <details class="fold" id="fold-goal"><summary>Daily goal and target <small id="goalst"></small></summary><div class="foldin" id="me-form"></div></details>
  <details class="fold" id="fold-acct"><summary>Account <small id="acst">sign in, sync</small></summary><div class="foldin" id="acct"></div></details>
  <details class="fold" id="fold-rem"><summary>Daily reminder <small id="remst">not set</small></summary><div class="foldin">
    <p>Add a short daily study slot to your phone’s calendar. The calendar reminds you, even when the app is closed, and the event links straight to today’s session.</p>
    <div class="remrow"><label for="remt">Time</label><input type="time" id="remt" value="19:00"><label for="remd">Length</label><select id="remd"><option value="10">10 min</option><option value="15" selected>15 min</option><option value="20">20 min</option><option value="30">30 min</option></select></div>
    <div class="btns"><button class="btn fill" id="remadd">Add to my calendar</button></div>
    <p class="msg" id="remmsg"></p>
    <div id="badgebox" hidden><h4>Badge on the app icon</h4><p>Show how many session steps are left on the home-screen icon (iPhone: the app must be on the Home Screen).</p><div class="btns"><button class="btn" id="badgeon">Turn on the badge</button></div></div>
  </div></details>
  <details class="fold"><summary>Appearance <small>light or dark</small></summary><div class="foldin"><div class="themepick" role="group" aria-label="Appearance"><button data-th="auto">Like my phone</button><button data-th="light">Light</button><button data-th="dark">Dark</button></div></div></details>
  <details class="fold"><summary>Voice <small>sentences read aloud</small></summary><div class="foldin"><p>Exercises read each sentence aloud once you have answered, and every sentence has a speaker button: tap it to hear it, tap again to hear it slowly. Choose the voice, the accent and the speed here, or with the speaker button at the top of any exercise.</p><div class="btns"><button class="btn fill" type="button" data-voice-open>Voice, accent and speed</button></div></div></details>
  <details class="fold" id="fold-data"><summary>Backup <small id="sstate">checking…</small></summary><div class="foldin">
    <p>Download everything the app remembers as one file, and restore it on any device. Newer progress always wins.</p>
    <div class="btns"><button class="btn fill" id="bexp">Download backup</button><label class="btn" for="bimp" tabindex="0">Restore from file</label><input type="file" id="bimp" accept="application/json,.json" hidden></div><p class="msg" id="bmsg"></p>
    <h4>Older option: sync through a GitHub Gist</h4>
    <div id="sync-off"><p>Signing in under Account above is simpler. If you prefer GitHub, paste a token with Gist read and write access.</p><input type="password" id="tok" placeholder="github_pat_…" autocomplete="off" aria-label="GitHub token"><div class="btns"><button class="btn" id="bcon">Connect</button></div></div>
    <div id="sync-on" hidden><div class="btns"><button class="btn" id="bsync">Sync now</button><button class="btn" id="bdis">Disconnect</button></div></div><p class="msg" id="smsg"></p>
  </div></details>
  <details class="fold" id="fold-off"><summary>Offline <small id="offst">checking…</small></summary><div class="foldin">
    <p>Venn keeps every language on this device, so lessons, drills, flashcards, texts and tests work without internet. Updates download only the files that changed.</p>
    <div class="offbar" id="offbar" hidden><i id="offfill"></i></div>
    <p class="msg" id="offmsg"></p>
    <p class="msg">Without internet: reading aloud uses your phone’s own voices, and looking up words on the web, the speaking check and sync wait until you’re back online.</p>
    <div class="btns"><button class="btn" id="offchk">Check for an update</button></div>
  </div></details>
  <details class="fold"><summary>Install on your phone</summary><div class="foldin"><p><b>iPhone:</b> open in Safari, tap Share, then “Add to Home Screen”. <b>Android:</b> Chrome menu → “Install app”.</p><button class="btn" id="install" hidden>Install</button></div></details>
</section>
</main>

<script>window.HUB={json.dumps(L['cfg'], ensure_ascii=False)}</script>
<script src="{R}shared/levels.js"></script>
<script src="{R}shared/{L['catalog']}"></script>
<script src="{R}shared/coach.js"></script>
<script src="{L['texts']}"></script>
<script src="reading/series.js"></script>
<script src="{R}shared/lr.js"></script>
<script src="{R}shared/me.js"></script>
<script src="{R}shared/tree.js"></script>
<script src="{R}shared/hub.js"></script>
<script src="{R}shared/search.js"></script>
</body>
</html>
'''


def course(html, L):
    """Course languages (with a curriculum.js): five tabs, Today · Course · Read · Review · Me.
    Read is the Read & listen library (shared/lr.js); the reader itself is <lang>/reader/ (tools/build_reader.py).
    Course is the units in order with their lessons and other steps inside, then a library (guide, texts, free drills); Review one queue of everything due,
    and Me holds progress, badges, tests and settings."""
    import re
    tabs = ''.join(f'<a href="#{k}" data-tab="{k}"><svg viewBox="0 0 24 24" aria-hidden="true">{ICON[k]}</svg>{n}</a>' for k, n in TABS_COURSE)
    html = re.sub(r'<nav class="tabs" aria-label="Sections">.*?</nav>', f'<nav class="tabs" aria-label="Sections">{tabs}</nav>', html, flags=re.S)
    html = html.replace('<a id="me" href="#progress" aria-label="Progress and daily goal"></a>', '<a id="me" href="#me" aria-label="Me: progress, badges and settings"></a>')
    main = re.search(r'<main class="hw">(.*?)</main>', html, re.S).group(1)
    grammar = re.search(r'(<section class="tab" id="t-grammar".*?</section>)', main, re.S).group(1)
    lvpick = '\n'.join(l for l in grammar.splitlines() if 'class="lvpick"' in l or 'id="lvnote"' in l)
    assert 'lvrow' in lvpick and 'lvnote' in lvpick
    prog = re.search(r'<section class="tab" id="t-progress" aria-label="Progress" hidden>\n  <h2>Progress</h2>\n(.*?)</section>\n$', main, re.S).group(1)
    prog = prog.replace('<h3 class="sh">Check and test yourself</h3>', '<h3 class="sh">Check yourself</h3>')
    # the daily reminder moves out of Settings, up to just below this week's summary
    rem = re.search(r'  <details class="fold" id="fold-rem">.*?</div></details>\n', prog, re.S).group(0)
    prog = prog.replace(rem, '')
    prog = re.sub(r'(<div class="panel metoday".*?</div>\n)', lambda m: m.group(1) + '  <section class="panel week" id="week" aria-label="This week"></section>\n' + rem, prog, count=1, flags=re.S)
    assert 'id="week"' in prog and 'fold-rem' in prog
    # badges below today's goal, level and numbers, above the calendar
    prog = prog.replace('  <h3 class="sh">Practice calendar</h3>', '  <h3 class="sh">Badges</h3>\n  <div class="panel" id="badges"></div>\n  <h3 class="sh">Practice calendar</h3>', 1)
    assert 'id="badges"' in prog
    prog = prog.replace('<h3 class="sh">Settings</h3>', '<h3 class="sh ihead">Your words</h3>\n  <section class="wstats" id="wstats" aria-label="Your words"></section>\n  <h3 class="sh">Settings</h3>')
    new = f"""
<section class="tab" id="t-today" aria-label="Today">
  <div class="syncbar" id="syncbar" hidden></div>
  <div id="hero"></div>
  <div class="sess" id="sess"></div>
  <div class="goal" id="goal"></div>
</section>

<section class="tab" id="t-course" aria-label="Course" hidden>
  <h2>Course</h2>
{lvpick}
  <div id="units"></div>
  <h3 class="sh">Library</h3>
  <a class="guidecard" href="grammar/"><span class="gi" aria-hidden="true">§</span><span><b>Grammar guide</b><span class="s">Every rule explained, with tables and examples</span></span><span class="go">Open →</span></a>
  <ul class="nxl" id="library"></ul>
  <div id="gram"></div>
  <h3 class="sh">Whole sentences and tables</h3>
  <div class="cards" id="skills"></div>
</section>

<section class="tab" id="t-read" aria-label="Read and listen" hidden>
  <h2>Read &amp; listen</h2>
  <div id="lrlib"></div>
  <h3 class="sh">More with texts</h3>
  <ul class="nxl" id="lrmore"></ul>
</section>

<section class="tab" id="t-review" aria-label="Review" hidden>
  <h2>Review</h2>
  <div id="rev"></div>
</section>

<section class="tab" id="t-me" aria-label="Me" hidden>
  <h2>Me</h2>
{prog}</section>
"""
    html = html.replace(main, new)
    html = html.replace('<script src="reading/series.js"></script>\n', '<script src="reading/series.js"></script>\n<script src="reading/course.js"></script>\n<script src="curriculum.js"></script>\n')
    html = html.replace(f'<script src="{L["R"]}shared/hub.js"></script>', f'<script src="{L["R"]}shared/curric.js"></script>\n<script src="{L["R"]}shared/hub.js"></script>')
    return html


if __name__ == '__main__':
    for k, L in LANGS.items():
        h = page(L)
        if L.get('course'): h = course(h, L)
        open(L['path'], 'w', encoding='utf-8').write(h)
        print('built', L['path'])
