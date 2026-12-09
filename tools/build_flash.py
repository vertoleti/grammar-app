"""Builds the flashcard app pages: ru/vocabulary/index.html (Russian), de/vocabulary/index.html (German) and tr/vocabulary/index.html (Turkish).
Behaviour: shared/flash.js. Styles: shared/flash.css. Run: python3 tools/build_flash.py"""
import json

RU_THEMES = {'basic': 'Basics', 'people': 'People', 'feelings': 'Feelings', 'health': 'Health',
  'society': 'Society', 'communication': 'Communication', 'abstract': 'Ideas', 'home': 'Home',
  'city': 'City', 'travel': 'Travel', 'shopping': 'Shopping', 'food': 'Food', 'work': 'Work',
  'study': 'Study', 'time': 'Time', 'qualities': 'Qualities', 'linking': 'Linking words',
  'nature': 'Nature', 'economy': 'Economy', 'general': 'General', 'imported': 'Mine'}
DE_THEMES = {'basic': 'Basics', 'people': 'People', 'feelings': 'Feelings', 'health': 'Health', 'society': 'Society',
  'communication': 'Communication', 'abstract': 'Ideas', 'home': 'Home', 'city': 'City', 'travel': 'Travel',
  'shopping': 'Shopping', 'food': 'Food', 'work': 'Work', 'study': 'Study', 'time': 'Time', 'qualities': 'Qualities',
  'linking': 'Linking words', 'nature': 'Nature', 'economy': 'Economy', 'transport': 'Transport', 'weather': 'Weather',
  'leisure': 'Leisure', 'environment': 'Environment', 'media': 'Media', 'science': 'Science', 'general': 'General', 'imported': 'Mine'}

TR_THEMES = {'home': 'Home', 'family': 'Family', 'people': 'People', 'food': 'Food', 'time': 'Time', 'city': 'City',
  'travel': 'Travel', 'nature': 'Nature', 'body': 'Body', 'health': 'Health', 'work': 'Work', 'school': 'Study',
  'things': 'Things', 'shopping': 'Shopping', 'free-time': 'Free time', 'world': 'World', 'verbs': 'Verbs',
  'adjectives': 'Adjectives', 'feelings': 'Feelings', 'colours': 'Colours', 'numbers': 'Numbers', 'questions': 'Questions',
  'pronouns': 'Pronouns', 'place': 'Place', 'basics': 'Basics', 'imported': 'Mine'}

VI_THEMES = {'people': 'People', 'family': 'Family', 'home': 'Home', 'food': 'Food and drink', 'movement': 'Coming and going', 'work': 'Work', 'school': 'Studying', 'basic': 'Everyday words',
  'feelings': 'Feelings', 'shopping': 'Shopping', 'daily': 'Daily life', 'adjectives': 'Describing', 'weather': 'Weather', 'health': 'Health', 'numbers': 'Numbers', 'time': 'Time', 'travel': 'Travel',
  'city': 'In town', 'nature': 'Nature', 'phrases': 'Phrases', 'body': 'Body', 'culture': 'Culture', 'society': 'Society', 'imported': 'Mine'}

IT_THEMES = dict(VI_THEMES)
FR_THEMES = {'basic': 'Everyday words', 'people': 'People', 'family': 'Family', 'home': 'Home', 'food': 'Food and drink', 'town': 'In town', 'travel': 'Travel', 'work': 'Work', 'school': 'Studying', 'time': 'Time', 'nature': 'Nature', 'describe': 'Describing things', 'colour': 'Colours', 'feelings': 'Feelings', 'body': 'Body and health', 'clothes': 'Clothes', 'money': 'Money', 'culture': 'Culture and free time', 'ideas': 'Ideas and opinions', 'society': 'Society'}

ES_THEMES = dict(FR_THEMES, body='Body', health='Health')
AR_THEMES = {'people': 'People', 'family': 'Family', 'home': 'Home', 'food': 'Food and drink', 'time': 'Time and days', 'city': 'The city', 'travel': 'Travel', 'leisure': 'Free time', 'health': 'Health', 'work': 'Work', 'study': 'Study', 'nature': 'Nature and weather', 'describe': 'Describing things', 'feelings': 'Feelings', 'society': 'Society', 'media': 'News and media', 'ideas': 'Ideas and opinions'}
HE_THEMES = {'people': 'People', 'home': 'Family and home', 'food': 'Food and drink', 'time': 'Time and days', 'leisure': 'Free time', 'city': 'The city', 'travel': 'Travel', 'health': 'Health', 'work': 'Work and study', 'society': 'Society'}

PAGES = [
  dict(path='ru/vocabulary/index.html', R='../../', head='', title='Flashcards', cfg=dict(decks=['decks/ru-core.tsv', 'decks/ru-levels.tsv', 'decks/ru-notion.tsv'], forms='decks/ru-forms.json', prefix='voc-', lang='ru', tts='ru-RU', name='Flashcards', home='../', themes=RU_THEMES)),
  dict(path='de/vocabulary/index.html', R='../../', head="<script>window.GR_LANG='de'</script>\n", title='Flashcards', cfg=dict(decks=['decks/de-core.tsv', 'decks/de-notion.tsv'], forms='decks/de-forms.json', prefix='de-voc-', lang='de', tts='de-DE', name='Flashcards', home='../', themes=DE_THEMES)),
  dict(path='tr/vocabulary/index.html', R='../../', head="<script>window.GR_LANG='tr'</script>\n", title='Flashcards', cfg=dict(decks=['decks/tr-core.tsv'], forms='decks/tr-forms.json', prefix='tr-voc-', lang='tr', tts='tr-TR', name='Flashcards', home='../', themes=TR_THEMES)),
  dict(path='vi/vocabulary/index.html', R='../../', head="<script>window.GR_LANG='vi'</script>\n", title='Flashcards', cfg=dict(decks=['decks/vi-core.tsv'], forms='decks/vi-forms.json', prefix='vi-voc-', lang='vi', tts='vi-VN', name='Flashcards', home='../', themes=VI_THEMES)),
  dict(path='ar/vocabulary/index.html', R='../../', head="<script>window.GR_LANG='ar'</script>\n", title='Flashcards', cfg=dict(decks=['decks/ar-core.tsv'], forms='decks/ar-forms.json', prefix='ar-voc-', lang='ar', tts='ar-SA', name='Flashcards', home='../', themes=AR_THEMES)),
  dict(path='he/vocabulary/index.html', R='../../', head="<script>window.GR_LANG='he'</script>\n", title='Flashcards', cfg=dict(decks=['decks/he-core.tsv'], forms='decks/he-forms.json', prefix='he-voc-', lang='he', tts='he-IL', name='Flashcards', home='../', themes=HE_THEMES)),
  dict(path='fi/vocabulary/index.html', R='../../', head="<script>window.GR_LANG='fi'</script>\n", title='Flashcards', cfg=dict(decks=['decks/fi-core.tsv'], forms='decks/fi-forms.json', prefix='fi-voc-', lang='fi', tts='fi-FI', name='Flashcards', home='../', themes=FR_THEMES)),
  dict(path='uk/vocabulary/index.html', R='../../', head="<script>window.GR_LANG='uk'</script>\n", title='Flashcards', cfg=dict(decks=['decks/uk-core.tsv', 'decks/uk-notion.tsv'], forms='decks/uk-forms.json', prefix='uk-voc-', lang='uk', tts='uk-UA', name='Flashcards', home='../', themes=FR_THEMES)),
  dict(path='fr/vocabulary/index.html', R='../../', head="<script>window.GR_LANG='fr'</script>\n", title='Flashcards', cfg=dict(decks=['decks/fr-core.tsv', 'decks/fr-notion.tsv'], forms='decks/fr-forms.json', prefix='fr-voc-', lang='fr', tts='fr-FR', name='Flashcards', home='../', themes=FR_THEMES)),
  dict(path='es/vocabulary/index.html', R='../../', head="<script>window.GR_LANG='es'</script>\n", title='Flashcards', cfg=dict(decks=['decks/es-core.tsv'], forms='decks/es-forms.json', prefix='es-voc-', lang='es', tts='es-ES', name='Flashcards', home='../', themes=ES_THEMES)),
  dict(path='it/vocabulary/index.html', R='../../', head="<script>window.GR_LANG='it'</script>\n", title='Flashcards', cfg=dict(decks=['decks/it-core.tsv'], forms='decks/it-forms.json', prefix='it-voc-', lang='it', tts='it-IT', name='Flashcards', home='../', themes=IT_THEMES)),
]

PAGES.append(dict(path='en/vocabulary/index.html', R='../../', head="<script>window.GR_LANG='en'</script>\n", title='English vocabulary · Venn', cfg=dict(decks=['decks/en-notion.tsv'], forms='decks/en-forms.json', prefix='en-voc-', lang='en', tts='en-GB', name='English vocabulary', home='../../', themes={'notion': 'Notion vocabulary', 'imported': 'Mine', 'general': 'General'})))

for P in PAGES:
    if P['cfg']['lang'] in ('ru', 'de', 'fr', 'uk'):
        P['cfg']['themes']['notion'] = 'Notion vocabulary'
    R = P['R']
    html = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{P['title']}</title>
<meta name="theme-color" content="#f6f6f4">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Venn">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="manifest" href="{R}manifest.webmanifest">
<link rel="icon" type="image/png" sizes="32x32" href="{R}icons/favicon-32.png">
<link rel="apple-touch-icon" href="{R}icons/apple-touch-icon.png">
<script src="{R}shared/progress.js"></script>
{P['head']}<script src="{R}shared/lang.js"></script>
<script src="{R}shared/config.js"></script>
<script src="{R}shared/account.js"></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{R}shared/theme.css">
<link rel="stylesheet" href="{R}shared/flash.css">
</head>
<body>
<div id="app"></div>
<script>window.VOC_CFG={json.dumps(P['cfg'], ensure_ascii=False)}</script>
<script src="{R}shared/levels.js"></script>
<script src="{R}shared/coach.js"></script>
<script src="{R}shared/lookup.js"></script>
<script src="{R}shared/flash.js"></script>
<script>try{{if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('{R}sw.js',{{scope:'{R}'}}).catch(()=>{{}}))}}catch(e){{}}</script>
</body>
</html>
'''
    open(P['path'], 'w', encoding='utf-8').write(html)
    print('built', P['path'])
