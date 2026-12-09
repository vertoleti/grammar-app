import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from topnav import apply as topnav
from rupath import deepen   # Russian pages go to ru/<folder>/
T='''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{en}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#f6f6f4">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Venn">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="manifest" href="../manifest.webmanifest">
<link rel="icon" type="image/png" sizes="32x32" href="../icons/favicon-32.png">
<link rel="apple-touch-icon" href="../icons/apple-touch-icon.png">
<script src="../shared/progress.js"></script>
<script src="../shared/lang.js"></script>
<script src="../shared/config.js"></script>
<script src="../shared/account.js"></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../shared/engine.css">
<link rel="stylesheet" href="../shared/ui.css">
<style>:root{{--red:{color}}}</style>
<link rel="stylesheet" href="../shared/theme.css">
</head>
<body>
<header class="top band">
  <div class="wrap">
    <div class="head">
      <div class="brand"><a class="m" href="../" aria-label="All exercises" title="All exercises">{num}</a><div><p class="home"><a href="../">← All exercises</a> · <a href="../grammar/">Grammar guide</a></p><h1>{en}</h1><p class="sub">{sub}<span id="count" hidden></span></p></div></div>
      <div class="score" id="score"></div>
    </div>
    <div class="track" id="track" aria-hidden="true"></div>
  </div>
</header>

<main class="band">
  <div class="wrap layout">
    <div class="maincol">
      <section class="card" id="card" aria-live="polite"></section>
      <p class="keys">Keyboard: <kbd>1</kbd>–<kbd>6</kbd> to choose, <kbd>Enter</kbd> for the next station. Tap any Russian word to look it up.</p>
    </div>
    <aside class="ctrls" data-sheet>
      <section class="grp" data-all="All levels" data-fmt="Level {{v}}"><h3>Level</h3><div class="seg segctl" id="lvls" role="group" aria-label="Level"></div></section>
      <section class="grp" data-all="All topics"><h3>Topic</h3><div class="seg list" id="topics" role="group" aria-label="Topic"></div></section>
      <section class="grp" data-fmt="{{v}} the form"><h3>Answer by</h3><div class="seg segctl" id="modes" role="group" aria-label="Answer mode"><button id="m-pick" data-m="pick">Choose</button><button id="m-type" data-m="type">Type</button><button id="m-listen" data-m="listen">Listen</button></div></section>
      <section class="grp" data-fmt="Translation {{v}}"><h3>Translation</h3><div class="seg segctl" id="ens" role="group" aria-label="Translation"><button id="e-after" data-e="after">after answering</button><button id="e-always" data-e="always">always</button></div></section>
      <section class="grp" data-fmt="{{v}}"><h3>Steps</h3><div class="seg segctl" id="steps" role="group" aria-label="Steps"><button id="s-one" data-s="one">One step</button><button id="s-two" data-s="two">Two steps</button></div></section>
      <section class="grp" data-fmt="{{v}} per round" data-all="Every question"><h3>Questions per round</h3><div class="seg segctl" id="sizes" role="group" aria-label="Questions per round"></div></section>
      <p class="note">Progress is saved in this browser. <a href="../profile/">Sign in to keep it on every device</a></p>
    </aside>
  </div>
</main>

<section class="band ref">
  <div class="wrap">
    <details class="refbox"><summary>Quick reference <a href="../grammar/">Full grammar guide →</a></summary><div class="refin">
{cheat}
    </div></details>
  </div>
</section>
<script src="../shared/levels.js"></script>
<script src="../shared/guide-map.js"></script>
<script src="data.js"></script>
<script src="../shared/coach.js"></script>
<script src="../shared/ui.js"></script>
<script src="../shared/engine.js"></script>
<script src="../shared/lookup.js"></script>
</body>
</html>
'''
def tbl(head,rows):
    h=''.join(f'<th>{x}</th>' for x in head)
    r=''.join('<tr>'+''.join(f'<td>{c}</td>' for c in row)+'</tr>' for row in rows)
    return f'<div class="tbl"><table><thead><tr>{h}</tr></thead><tbody>{r}</tbody></table></div>'
pages={
'cases':dict(num='2',color='#1f8a3b',title='Падежи',en='Cases',sub='pick the case, then the form',desc='Practise the six Russian cases: pick the case, then the right form.',
 cheat='<div class="cols"><div><h3>The six cases</h3>'+tbl(['Case','Asks','Main uses'],[
 ['Nominative','кто? что?','subject; у меня есть…'],
 ['Genitive','кого? чего?','of; нет; quantities; у, без, для, из, от, с, до, после'],
 ['Dative','кому? чему?','to whom; мне холодно, надо, нравится, age; к, по'],
 ['Accusative','кого? что? куда?','direct object; в / на + direction; в субботу, через'],
 ['Instrumental','кем? чем?','with (с); tool; работать, стать, заниматься; над, под, перед, за, между'],
 ['Prepositional','о ком? о чём? где?','location with в / на; about with о']])+'</div><div><h3>Singular endings</h3>'+tbl(['','стол','книга','окно','площадь'],[
 ['Nom','стол','книга','окно','площадь'],['Gen','стола','книги','окна','площади'],['Dat','столу','книге','окну','площади'],['Acc','стол','книгу','окно','площадь'],['Ins','столом','книгой','окном','площадью'],['Prep','столе','книге','окне','площади']])+'<p class="note">Animate masculine nouns and all animate plurals use the genitive form in the accusative: вижу брата, люблю собак.</p></div></div>'),
'aspect':dict(num='3',color='#0a68b0',title='Вид глагола',en='Verb aspect',sub='pick the verb, then the form',desc='Practise Russian verb aspect and conjugation: imperfective or perfective, then the right form.',
 cheat='<div class="cols"><div><h3>When to use which aspect</h3>'+tbl(['Imperfective','Perfective'],[
 ['process, duration: долго, весь день','one completed action, result: уже, наконец'],
 ['repetition: часто, всегда, каждый день','a chain of actions: открыл и вышел'],
 ['general fact: Ты читал эту книгу?','за + time: за час'],
 ['background: Когда я шёл…','the event that interrupts: …пошёл дождь'],
 ['present tense','no present: прочитаю = will read'],
 ['future: буду читать','future: прочитаю'],
 ['не + imperative; invitations: Садитесь!','single request: Закрой окно']])+'</div><div><h3>How pairs are formed</h3>'+tbl(['Type','Imperfective','Perfective'],[
 ['prefix','писать, делать, читать','написать, сделать, прочитать'],
 ['suffix','решать, открывать, давать','решить, открыть, дать'],
 ['different root','брать, говорить, ложиться','взять, сказать, лечь']])+'<h3 style="margin-top:20px">Irregular verbs to know</h3><p>есть: ем, ешь, ест, едим, едите, едят. дать: дам, дашь, даст, дадим, дадите, дадут. хотеть: хочу, хочешь, хочет, хотим, хотите, хотят. мочь: могу, можешь, могут.</p></div></div>'),
'numbers':dict(num='4',color='#c25e00',title='Числа',en='Numbers',sub='pick the form type, then the word',desc='Practise Russian numbers with nouns: 1, 2–4, 5+, age, time, money and quantities.',
 cheat='<div class="cols"><div><h3>The counting rule</h3>'+tbl(['Number ends in','Noun','Example'],[
 ['1 (not 11)','nominative singular','21 год, один рубль'],
 ['2, 3, 4 (not 12–14)','genitive singular','22 года, три рубля'],
 ['5–9, 0, and 11–14','genitive plural','25 лет, двенадцать рублей']])+'<p class="note">Only the last word of the number counts: сто двадцать один рубль, сто двенадцать рублей.</p></div><div><h3>Words to know</h3>'+tbl(['Word','1','2–4','5+'],[
 ['год','год','года','лет'],['час','час','часа','часов'],['минута','минута','минуты','минут'],['рубль','рубль','рубля','рублей'],['человек','человек','человека','человек'],['день','день','дня','дней']])+'<p class="note">много, мало, сколько, несколько: genitive plural for things you count (много книг), genitive singular for things you can’t (много воды).</p></div></div>'),
'advanced':dict(num='5',color='#7a2a8c',title='Продвинутый уровень',en='Advanced grammar',sub='participles, verbal adverbs, -ся, бы',desc='Practise advanced Russian grammar: participles, verbal adverbs, -ся verbs, бы and чтобы.',
 cheat='<div class="cols"><div><h3>Participles and verbal adverbs</h3>'+tbl(['Form','Built from','Example'],[
 ['active present','они-form − т + щий','читающий, сидящий'],
 ['active past','past − л + вший / ший','прочитавший, принёсший'],
 ['passive present','мы-form + ый','читаемый, любимый'],
 ['passive past','-анный / -енный / -тый','прочитанный, построенный, открытый'],
 ['verbal adverb, impf','они-form − ending + я','читая, говоря, идя'],
 ['verbal adverb, pf','past − л + в / вшись','прочитав, попрощавшись']])+'</div><div><h3>-ся, бы and чтобы</h3>'+tbl(['Pattern','Use','Example'],[
 ['verb + -ся','no object; to oneself; each other','урок начинается, мы встречаемся'],
 ['verb without -ся','takes an object','учитель начинает урок'],
 ['если бы + past, бы + past','unreal: would / would have','Если бы я знал, я бы пришёл'],
 ['если + future','real future condition','Если будет дождь, мы останемся'],
 ['чтобы + infinitive','purpose, same person','Я пришёл, чтобы помочь'],
 ['чтобы + past','wish for someone else','Я хочу, чтобы ты пришёл']])+'</div></div>')
}
pages['prep']=dict(num='7',color='#8d5b2d',title='Предлоги',en='Prepositions',sub='pick the preposition, then the case form',desc='Practise Russian prepositions and the cases they take.',
 cheat='<div class="cols"><div><h3>Where, where to, where from</h3>'+tbl(['Где? (P)','Куда? (A)','Откуда? (G)'],[
 ['в школе','в школу','из школы'],['на работе','на работу','с работы'],['у врача (G)','к врачу (D)','от врача (G)']])+'<p class="note">Places with на: работа, почта, вокзал, улица, дача, концерт, выставка, урок, море, рынок.</p></div><div><h3>Which case after which preposition</h3>'+tbl(['Case','Prepositions'],[
 ['Genitive','из, с (from), от, у, до, после, без, для, около, напротив'],['Dative','к, по'],['Accusative','в / на (where to), через, за (how long), на (for how long), в + day'],['Instrumental','с (with), под, над, за, перед, между'],['Prepositional','в / на (where), о / об, в + month']])+'</div></div>')
pages['compare']=dict(num='8',color='#c2185b',title='Сравнение и краткие формы',en='Comparison and short forms',sub='pick the form type, then the word',desc='Practise Russian comparatives, superlatives, short adjectives and adverbs.',
 cheat='<div class="cols"><div><h3>Comparatives and superlatives</h3>'+tbl(['Adjective','Comparative','Superlative'],[
 ['хороший','лучше','лучший, самый лучший'],['плохой','хуже','худший'],['большой','больше','самый большой'],['маленький','меньше','самый маленький'],['дешёвый','дешевле','самый дешёвый'],['высокий','выше','самый высокий'],['тёплый','теплее','самый тёплый']])+'</div><div><h3>Which form when</h3>'+tbl(['Form','Use','Example'],[
 ['short comparative','after the noun, with чем or genitive','Он выше меня'],['более + adjective','before a noun','более тёплая куртка'],['short adjective','temporary state; рад, должен, прав','Я занят'],['full adjective','describes a noun','холодная погода'],['adverb in -о','describes a verb, or a state','говорит хорошо, холодно']])+'</div></div>')
pages['gov']=dict(num='11',color='#9a7b00',title='Управление',en='Government',sub='which case after verbs and formal prepositions',desc='C1–C2 Russian: the cases governed by verbs and by formal and bookish prepositions.',
 cheat='<div class="cols"><div><h3>Verbs and their cases</h3>'+tbl(['Case','Verbs'],[
 ['Genitive','бояться, избегать, достигать, добиваться, требовать, касаться, лишать (кого чего)'],
 ['Dative','завидовать, сочувствовать, удивляться, мешать, способствовать, соответствовать, учить (кого чему)'],
 ['Instrumental','руководить, управлять, владеть, пользоваться, злоупотреблять, гордиться, восхищаться, рисковать'],
 ['With a preposition','зависеть от + G, влиять на + A, участвовать в + P, настаивать на + P, обращаться к + D']])+'</div><div><h3>Formal and bookish prepositions</h3>'+tbl(['Case','Prepositions'],[
 ['Genitive','в течение, в отличие от, вследствие, в результате, во избежание, по истечении, по окончании, в силу, в преддверии'],
 ['Dative','благодаря, согласно, вопреки, в ущерб, в угоду'],
 ['Accusative','несмотря на, невзирая на'],
 ['Instrumental','в связи с, по сравнению с, наряду с, в соответствии с']])+'<p class="note">Согласно takes the dative: согласно договору. Согласно договора is a frequent mistake, even in official texts.</p></div></div>')
pages['pron']=dict(num='17',color='#00838f',title='Местоимения и связки',en='Pronouns and clauses',sub='свой, себя, который, -то, ни-, ли',desc='Russian свой or его, себя, который, -то / -нибудь / кое-, никто or некого, and ли, если, что, чтобы.',
 cheat='<div class="cols"><div><h3>свой or его?</h3>'+tbl(['Owner','Use','Example'],[
 ['the subject of the same clause','свой (agrees like an adjective)','Антон любит свою работу.'],['someone else','его, её, их (never change)','Я знаю Олега и его жену.'],['inside the subject','его, её, их','Его брат живёт в Казани.']])+'<h3>себя and который</h3>'+tbl(['Case','себя','который (m / f / pl)'],[
 ['Genitive','себя','которого / которой / которых'],['Dative','себе','которому / которой / которым'],['Accusative','себя','который·которого / которую / которые·которых'],['Instrumental','собой','которым / которой / которыми'],['Prepositional','себе','котором / которой / которых']])+'<p class="note">который: gender and number from the noun, case from its own clause. A preposition goes in front: дом, в котором…</p></div><div><h3>Someone, anyone, nobody</h3>'+tbl(['Form','Meaning','Example'],[
 ['кто-то, что-то','a particular one, not named','Кто-то звонил.'],['кто-нибудь','any one: questions, requests, если, future','Ты что-нибудь ел?'],['кое-кто, кое-что','I know, but I’m not saying','Я тебе кое-что привёз.'],['никто + не','nobody (does)','Я никого не видел.'],['некого + infinitive','there is nobody to …','Мне некому позвонить.']])+'<h3>ли, если, что, чтобы</h3>'+tbl(['Word','Use'],[
 ['ли','whether: Не знаю, придёт ли он.'],['если','a condition: Если будет дождь, …'],['что','a fact: Он сказал, что придёт.'],['чтобы + past form','a wish or request: Я хочу, чтобы ты пришёл.']])+'</div></div>')
pages['time']=dict(num='19',color='#3f6fb5',title='Время',en='Time expressions',sub='which case: когда, как долго, который час',desc='Russian time expressions and their cases: days, months, weeks, seasons, dates, duration, clock time, before and after.',
 cheat='<div class="cols"><div><h3>When?</h3>'+tbl(['What','Form','Example'],[
 ['day of the week','в + Acc','в понедельник, в среду'],['month, year, century','в + Prep','в мае, в 2015 году, в XX веке'],['week','на + Prep','на прошлой неделе'],['part of day, season','Ins, no preposition','утром, вечером, летом, прошлой зимой'],['date','Gen, no preposition','пятого мая (1995 года)'],['naming the date','Nom','Сегодня пятое мая.']])+
 '<h3>Clock time</h3>'+tbl(['What','Form','Example'],[['at','в + Acc','в три часа'],['half past','в половине + Gen (next hour)','в половине третьего'],['quarter past','четверть + Gen','четверть пятого'],['to','без + Gen','без пяти пять'],['about','около + Gen','около десяти'],['from … to','с + Gen … до + Gen','с девяти до шести']])+'</div><div><h3>How long? How often?</h3>'+tbl(['What','Form','Example'],[
 ['for (duration)','Acc, no preposition','всю ночь, целый час, каждую неделю'],['in (from now)','через + Acc','через неделю'],['ago','Acc + назад','месяц назад'],['time taken','за + Acc','за час'],['planned period','на + Acc','на лето, на месяц'],['every Monday','по + Dat pl','по понедельникам, по утрам'],['during (span)','в течение + Gen','в течение недели']])+
 '<h3>Before, after, during</h3>'+tbl(['Meaning','Form','Example'],[['after','после + Gen','после работы'],['before, until','до + Gen','до обеда'],['just before','перед + Ins','перед едой'],['during','во время + Gen','во время урока'],['by','к + Dat','к вечеру, к пяти часам'],['since','с + Gen','с утра, с детства'],['over (a meal)','за + Ins','за ужином']])+'<p class="note">летом = in summer, на лето = for the summer. в субботу = this Saturday, по субботам = every Saturday.</p></div></div>')
pages['basics']=dict(num='20',color='#2e7d5b',title='Основы',en='The basics',sub='pick the form',desc='Russian basics for beginners: gender and мой / моя / моё, adjectives that agree, the plural, the present tense of both conjugations, хотеть and мочь, the past tense, and у меня есть.',
 cheat='<div class="cols"><div><h3>Gender and “my”</h3>'+tbl(['Gender','Ending','my','new'],[['masculine','consonant, -й, some -ь','мой','новый'],['feminine','-а, -я, some -ь','моя','новая'],['neuter','-о, -е, -мя','моё','новое'],['plural','-ы, -и, -а','мои','новые']])+
 '<h3>The plural</h3><p>-ы after a hard consonant (столы); -и after г, к, х, ж, ш, щ, ч and for -й, -ь, -я (книги, музеи); neuter -а, -я (окна, моря).</p>'+
 '<h3>I have</h3><p>у + genitive + есть: у меня, у тебя, у него, у неё, у нас, у вас, у них есть… Not having: у меня нет + genitive (нет времени).</p></div><div><h3>Present tense</h3>'+tbl(['','читать (1st)','говорить (2nd)','хотеть','мочь'],[
 ['я','читаю','говорю','хочу','могу'],['ты','читаешь','говоришь','хочешь','можешь'],['он, она','читает','говорит','хочет','может'],['мы','читаем','говорим','хотим','можем'],['вы','читаете','говорите','хотите','можете'],['они','читают','говорят','хотят','могут']])+
 '<h3>Past tense</h3><p>-л (он, a man), -ла (она, a woman), -ло (оно), -ли (они, вы): был, была, было, были.</p></div></div>')
T=T.replace('<script src="data.js"></script>','<script src="../shared/lines.js"></script>\n<script src="data.js"></script>')
for k,v in pages.items():
    os.makedirs('ru/'+k,exist_ok=True)
    open(f'ru/{k}/index.html','w').write(topnav(deepen(T.format(**v)), f'ru/{k}/index.html'))
print('ok')

# ---------- combined pages: Daily mix and placement test ----------
LINES=['basics','cases','aspect','numbers','advanced','prep','compare','gov','pron','time']
def multi(slug,builder,color,title,en,sub,desc,about,hide):
    h=T.format(num='★',color=color,title=title,en=en,sub=sub,desc=desc,cheat=about)
    h=h.replace(' · <span id="count"></span> sentences','<span id="count" hidden></span>')
    data=''.join(f'<script src="../{l}/data.js"></script><script>ALL.push(EXERCISE)</script>\n' for l in LINES)
    h=h.replace('<script src="data.js"></script>\n<script src="../shared/coach.js"></script>',
      '<script src="../shared/catalog.js"></script>\n<script src="../shared/coach.js"></script>\n<script src="../shared/lines.js"></script>\n<script>window.ALL=[]</script>\n'+data+
      f'<script src="../shared/multi.js"></script>\n<script>{builder}()</script>')
    if hide: h=h.replace('</style>','#lvls,#topics,#sizes{display:none}.grp:has(#lvls),.grp:has(#topics),.grp:has(#sizes){display:none}</style>')
    os.makedirs('ru/'+slug,exist_ok=True); open(f'ru/{slug}/index.html','w').write(topnav(deepen(h), f'ru/{slug}/index.html'))
multi('mix','buildMix','#141414','Ежедневная смесь','Daily mix','about 10 minutes of everything',
 'One short daily session: grammar mistakes that are due, then the topics you most need, across every line.',
 '<h2>How the daily mix works</h2><div class="cols"><div><p>Each round starts with grammar mistakes that are due again (they come back after 1, 3, 7 and 21 days). The rest is one recommended question from each line in turn, starting with the lines that have the most topics left to learn.</p></div><div><p>Your level filter applies here too. Answers count toward each line’s progress, your daily goal and your streak, exactly as if you had practised on that line’s page.</p></div></div>',False)
multi('placement','buildPlacement','#3d3d3d','Тест на уровень','Placement test','16 questions, A1 to B2',
 'Find your Russian grammar level in 16 questions.',
 '<h2>How the test works</h2><div class="cols"><div><p>Four questions at each level from A1 to B2, easiest first, drawn from all the grammar lines. You pass a level with 3 of 4 right; the test places you at the highest level you pass without a gap.</p></div><div><p>At the end you can accept the result: your level is set to the next one up, and topics at and below your level are marked as known so the coach doesn’t send you back to them. You can retake it any time.</p></div></div>',True)
print('multi ok')

# ---------- practice lines with their own scripts: Sentences and Tables ----------
import re
def practice(slug,v,aside,keys):
    h=T.format(**v)
    h=re.sub(r'<aside class="ctrls" data-sheet>.*?</aside>','<aside class="ctrls" data-sheet>'+aside+'</aside>',h,flags=re.S)
    h=h.replace('<script src="../shared/engine.js"></script>','<script src="app.js"></script>')
    h=re.sub(r'<p class="keys">.*?</p>','<p class="keys">'+keys+'</p>',h)
    os.makedirs('ru/'+slug,exist_ok=True); open(f'ru/{slug}/index.html','w').write(topnav(deepen(h), f'ru/{slug}/index.html'))
LV='<section class="grp" data-all="All levels" data-fmt="Level {v}"><h3>Level</h3><div class="seg segctl" id="lvls" role="group" aria-label="Level"></div></section>'
NOTE='<p class="note">Progress is saved in this browser. <a href="../profile/">Sign in to keep it on every device</a></p>'
practice('sentences',dict(num='9',color='#3949ab',title='Предложения',en='Sentences',sub='translate, order, dictation, mistakes',desc='Whole-sentence Russian practice: translate, put words in order, write what you hear, find the mistake.',
 cheat='<div class="cols"><div><h3>How answers are checked</h3><p>Translations are checked word by word. Russian word order is flexible, so the same words in another order count as right. A one-letter slip in a long word counts as right and is shown. If your translation is right but different from ours, tap <b>My answer was right too</b>.</p></div><div><h3>Finding mistakes</h3><p>Every sentence has exactly one wrong word: usually an ending (case, agreement, person), sometimes aspect or a missing не. Check what the verb or preposition needs, then whether the endings agree.</p></div></div>'),
 LV+'<section class="grp" data-all="Recommended"><h3>Exercise</h3><div class="seg list" id="topics" role="group" aria-label="Exercise"></div></section><section class="grp" data-fmt="{v} per round"><h3>Questions per round</h3><div class="seg segctl" id="sizes" role="group" aria-label="Questions per round"></div></section>'+NOTE,
 'Keyboard: <kbd>Enter</kbd> to check and for the next station. Tap any Russian word to look it up.')
practice('tables',dict(num='10',color='#5d7a00',title='Таблицы',en='Tables',sub='conjugation and declension',desc='Fill in Russian conjugation and declension tables: irregular verbs, nouns and pronouns.',
 cheat='<div class="cols"><div><h3>Verb patterns to watch</h3><p>Consonant changes in the я-form only: видеть → вижу, сидеть → сижу, платить → плачу, готовить → готовлю, любить → люблю. In some verbs the change runs through every form: писать → пишу, пишешь; плакать → плачу, плачешь; искать → ищу, ищешь. Perfective verbs have no present: their person forms are the future.</p></div><div><h3>Noun patterns to watch</h3><p>Fleeting vowels: день → дня, ребёнок → ребёнка. Plurals with -ья: брат → братья, друг → друзья, стул → стулья. Different stems: человек → люди, ребёнок → дети, мать → матери, имя → имени. Animate plurals use the genitive in the accusative.</p></div></div>'),
 LV+'<section class="grp" data-all="Recommended"><h3>Table</h3><div class="seg list" id="topics" role="group" aria-label="Table"></div></section><section class="grp" data-fmt="{v}"><h3>Gaps</h3><div class="seg segctl" id="gaps" role="group" aria-label="Gaps"></div></section><section class="grp" data-fmt="{v} per round"><h3>Tables per round</h3><div class="seg segctl" id="sizes" role="group" aria-label="Tables per round"></div></section>'+NOTE,
 '<kbd>Enter</kbd> moves to the next gap, then checks the table')
print('practice ok')
