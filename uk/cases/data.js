/* Відмінки: the seven Ukrainian cases, singular and plural. Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'uk-cases', step1: 'Which case?', step1Short: 'Case', scoreLabel: 'Cases right',
  kinds: [],
  topics: {
    acc: 'Знахідний · бачу книгу, брата, йду в парк',
    gen: 'Родовий · немає часу, з Києва, до лікаря',
    dat: 'Давальний · мамі, братові, мені подобається',
    ins: 'Орудний · ручкою, з другом, працює лікарем',
    loc: 'Місцевий · у Києві, на столі, в книзі',
    voc: 'Кличний · Олено! Андрію! друже!',
    pl: 'Множина · книги, книг, з друзями, у селах'
  },
  levels: { acc: 'A1', gen: 'A2', dat: 'A2', ins: 'A2', loc: 'A1', voc: 'A1', pl: 'B1' },
  subs: {
    acc: [['obj', 'The direct object', 'A_obj'], ['anim', 'People: бачу брата', 'A_anim'], ['dir', 'в / на + where to', 'A_dir']],
    gen: [['neg', 'немає, не було', 'G_neg'], ['poss', 'of: машина брата', 'G_poss'], ['prep', 'з, до, від, без, для, біля, після', 'G_prep'], ['qty', 'Quantities: пляшка води', 'G_qty']],
    dat: [['obj', 'To whom: дати, сказати, допомагати', 'D_obj D_prep'], ['feel', 'мені подобається, треба, холодно', 'D_impers']],
    ins: [['tool', 'With what: ручкою, поїздом', 'I_tool'], ['with', 'з + who or what', 'I_with'], ['be', 'працювати ким, цікавитися чим', 'I_be I_verb'], ['place', 'над, під, перед, між', 'I_place']],
    loc: [['in', 'у / в: у Києві', 'L_in'], ['on', 'на: на столі, на роботі', 'L_on']],
    pl: [['nom', 'Nominative and accusative plural', 'P_nom P_acc'], ['gen', 'Genitive plural: книг, років', 'P_gen'], ['obl', 'Dative, instrumental, locative plural', 'P_obl']]
  },
  opts: {
    N: { name: 'Називний · Nominative', use: 'the subject (хто? що?) and after це: Це книга.' },
    G: { name: 'Родовий · Genitive', use: '“of” and possession; after немає, не було; after з, до, від, без, для, біля, після; after quantities' },
    D: { name: 'Давальний · Dative', use: 'to whom: дати мамі, допомагати братові; the person in мені подобається, треба, холодно' },
    A: { name: 'Знахідний · Accusative', use: 'the direct object (бачу книгу); в / на + where to (йду в парк); чекати на, дивитися на, про' },
    I: { name: 'Орудний · Instrumental', use: 'with what, by what (ручкою, поїздом); з = together with; працювати ким; над, під, перед, за, між' },
    L: { name: 'Місцевий · Locative', use: 'where, only after у / в, на, при: у Києві, на столі' },
    V: { name: 'Кличний · Vocative', use: 'calling or addressing someone: Олено! Андрію! друже! пане Петре!' }
  },
  rules: {
    A_obj: ['Знахідний: the direct object', 'The direct object after most verbs (кого? що?): читаю книгу, п’ю воду. Feminine -а → -у, -я → -ю (книгу, землю); masculine and neuter things look like the nominative (бачу автобус, море). чекати на, дивитися на + accusative.', 'Я читаю книгу.'],
    A_anim: ['People: accusative = genitive', 'Masculine people and animals take the genitive ending in the accusative: бачу брата, знаю вчителя, запросили друга. Feminine people follow the feminine pattern: бачу Олену.', 'Ми запросили друга на вечерю.'],
    A_dir: ['в / на + accusative: where to', 'After verbs of moving and putting, в / на answer куди? and take the accusative: йду в парк, їду на море, покладіть на стіл. Where? (де?) takes the locative: у парку, на морі, на столі.', 'Покладіть книжку на стіл.'],
    G_neg: ['немає, не було + genitive', 'Absence takes the genitive: немає часу, не було мами, не маю ручки.', 'У мене немає часу.'],
    G_poss: ['Genitive: of, possession', 'машина брата (brother’s car), центр міста. Masculine nouns take -а / -я for people and most concrete objects (брата, стола, ножа), but -у / -ю for most abstract things, substances, places and institutions (часу, цукру, снігу, парку, магазину).', 'Це машина мого брата.'],
    G_prep: ['з, до, від, без, для, біля, після + genitive', 'Most short prepositions take the genitive: з Києва (from), до лікаря (to), від Андрія (from a person), без цукру, для бабусі, біля парку, після обіду.', 'Я йду до лікаря.'],
    G_qty: ['Quantities + genitive', 'багато, мало, скільки, трохи and measure words (пляшка, кілограм, чашка) take the genitive: пляшка води, кілограм сиру, багато снігу.', 'Дайте, будь ласка, пляшку води.'],
    D_obj: ['Давальний: to whom', 'The person something is given, said, sent or done to: подарувати мамі, сказати Тарасові, допомагати братові, дякувати другові, телефонувати лікареві. Masculine -ові / -еві / -єві or -у / -ю (братові = брату); feminine -і (мамі, сестрі; г, к, х → з, ц, с: подрузі).', 'Допоможи братові.'],
    D_prep: ['завдяки + dative', 'завдяки (thanks to), назустріч (towards) and всупереч (despite) take the dative.', 'Завдяки Іванові ми встигли.'],
    D_impers: ['мені подобається, треба, холодно', 'In sentences without a subject the person is in the dative: Олені подобається, татові треба відпочити, дитині холодно, скільки років сестрі?', 'Мені подобається ця пісня.'],
    I_tool: ['Орудний: with what, by what', 'The tool or means: пишу ручкою, ріжу ножем, їду поїздом. Masculine and neuter -ом / -ем / -єм, feminine -ою / -ею / -єю.', 'Ми їдемо до Львова поїздом.'],
    I_with: ['з + instrumental: together with', 'з (із, зі) = together with: з другом, з медом, з Андрієм, зі студентами.', 'Я гуляю з собакою.'],
    I_be: ['працювати, бути, стати + ким', 'What someone works as, was or becomes: працює лікарем, хоче стати вчителькою, був студентом.', 'Він працює лікарем.'],
    I_verb: ['цікавитися, займатися + чим', 'Some verbs take the instrumental: цікавитися музикою, займатися спортом, захоплюватися історією, пишатися сином.', 'Я цікавлюся музикою.'],
    I_place: ['над, під, перед, за, між + instrumental', 'Position: над столом (above), під стільцем (under), перед будинком (in front of), за будинком (behind), між банком і школою (between).', 'Машина стоїть перед будинком.'],
    L_in: ['у / в + locative: where', 'Where? (де?) after у / в takes the місцевий, a case used only after prepositions: у Києві, в кімнаті, в університеті. Masculine -і, or -у / -ю for some (у парку, в саду, у банку); feminine -і, with г, к, х → з, ц, с (у книзі, на руці).', 'Я живу в Києві.'],
    L_on: ['на + locative: where', 'на for surfaces, open spaces, events and some places: на столі, на вулиці, на роботі, на концерті, на пошті.', 'Вона зараз на роботі.'],
    V: ['Кличний: addressing someone', 'Ukrainian addresses people in the vocative. Feminine -а → -о (Олено, мамо), -ія → -іє (Наталіє), -я → -ю (Олю); masculine hard stems → -е (Петре, Іване, друже), soft stems and -ко → -ю / -у (Андрію, Сашку, сину, тату). Also after пане / пані: пане Петре, пані Олено.', 'Доброго ранку, пані Олено!'],
    P_nom: ['Plural: nominative', 'The nominative plural ends in -и / -і / -ї (книги, столи, музеї), or -а / -я for neuters (вікна, моря). Irregular: дитина → діти, людина → люди, друг → друзі.', 'На столі лежать книги.'],
    P_acc: ['Plural: accusative', 'Things: accusative = nominative (купила яблука). People and animals: accusative = genitive (бачу дітей, запросили сусідів).', 'Ми запросили сусідів.'],
    P_gen: ['Plural: genitive', 'Masculine -ів / -їв (парків, квитків, друзів), feminine and neuter often no ending (книг, яблук, сіл, чашок) or -ей (дітей, людей). Irregular: рік → років.', 'У нашому місті багато парків.'],
    P_obl: ['Plural: dative, instrumental, locative', 'The same in every gender: dative -ам / -ям (сестрам), instrumental -ами / -ями (студентами; but дітьми, людьми), locative -ах / -ях (у селах, у будинках).', 'Ми розмовляли зі студентами.']
  },
  data: `
acc|Я читаю цікаву ___.|I’m reading an interesting book.|книга (f)|N;G;A;I|A|книгу;книга;книги;книгою||A_obj|читаю|
acc|Ми купили нову ___.|We bought a new car.|машина (f)|N;G;A;I|A|машину;машина;машини;машиною||A_obj|купили|
acc|Я дуже люблю свою ___.|I love my mum very much.|мама (f)|N;G;A;I|A|маму;мама;мами;мамою||A_obj|люблю|
acc|Ти бачиш наш ___? Ось він!|Can you see our bus? There it is!|автобус (m)|N;G;A;I|A|автобус;автобуса;автобусу;автобусом||A_obj|бачиш|Things keep the nominative form in the accusative: бачу автобус.
acc|Вона п’є холодну ___.|She’s drinking cold water.|вода (f)|N;G;A;I|A|воду;вода;води;водою||A_obj|п’є|
acc|Я дивлюся новий ___.|I’m watching a new film.|фільм (m)|N;G;A;I|A|фільм;фільму;фільмом;фільмі||A_obj|дивлюся|
acc|Ми чекаємо на ___.|We’re waiting for the train.|поїзд (m)|N;G;A;I|A|поїзд;поїзда;поїзду;поїздом||A_obj|чекаємо на|чекати на + accusative.
acc|Ми запросили ___ на вечерю.|We invited our friend to dinner.|друг (m)|N;G;A;I|A|друга;друг;другові;другом||A_anim|запросили|
acc|Я добре знаю цього ___.|I know this teacher well.|вчитель (m)|N;G;A;I|A|вчителя;вчитель;вчителеві;вчителем||A_anim|знаю|
acc|Він зустрів ___ на вулиці.|He met Olena in the street.|Олена (f)|N;G;A;I|A|Олену;Олена;Олені;Оленою||A_anim|зустрів|
acc|Я маю старшу ___.|I have an older sister.|сестра (f)|N;G;A;I|A|сестру;сестра;сестри;сестрою||A_anim|маю|
acc|У неділю ми йдемо в ___.|On Sunday we’re going to the park.|парк (m)|N;G;A;L|A|парк;парку;парком;парки||A_dir|йдемо в|
acc|Влітку вони їдуть на ___.|In summer they go to the seaside.|море (n)|N;G;A;L|A|море;моря;морі;морем||A_dir|їдуть на|
acc|Увечері ми йдемо в ___.|This evening we’re going to the theatre.|театр (m)|N;G;A;L|A|театр;театру;театрі;театром||A_dir|йдемо в|
acc|Покладіть книжку на ___.|Put the book on the table.|стіл (m)|N;G;A;L|A|стіл;стола;столі;столом||A_dir|Покладіть|Where to (куди?) → accusative; where (де?) → locative: на столі.
gen|У мене немає ___.|I don’t have time.|час (m)|N;G;A;L|G|часу;час;часом;часі||G_neg|немає|
gen|На нашій вулиці немає ___.|There’s no shop on our street.|магазин (m)|N;G;A;L|G|магазину;магазин;магазином;магазині||G_neg|немає|
gen|Учора ___ не було вдома.|Yesterday Mum wasn’t at home.|мама (f)|N;G;A;L|G|мами;мама;маму;мамі||G_neg|не було|
gen|Я не маю ___, дай мені свою.|I haven’t got a pen, give me yours.|ручка (f)|N;G;A;L|G|ручки;ручка;ручку;ручці||G_neg|не маю|
gen|Це машина мого ___.|It’s my brother’s car.|брат (m)|N;G;A;L|G|брата;брат;братові;братом||G_poss|машина мого|
gen|Я живу в центрі ___.|I live in the city centre.|місто (n)|N;G;A;L|G|міста;місто;місті;містом||G_poss|в центрі|
gen|Дай мені, будь ласка, номер телефону ___.|Give me Olena’s phone number, please.|Олена (f)|N;G;A;L|G|Олени;Олена;Олену;Олені||G_poss|номер телефону|
gen|Це кімната моєї ___.|This is my sister’s room.|сестра (f)|N;G;A;L|G|сестри;сестра;сестру;сестрі||G_poss|кімната моєї|
gen|Він повернувся з ___ вчора.|He came back from Kyiv yesterday.|Київ (m)|N;G;A;L|G|Києва;Київ;Києві;Києвом||G_prep|повернувся з|
gen|Я йду до ___.|I’m going to the doctor’s.|лікар (m)|N;G;A;L|G|лікаря;лікар;лікареві;лікарем||G_prep|йду до|
gen|Каву без ___, будь ласка.|Coffee without sugar, please.|цукор (m)|N;G;A;L|G|цукру;цукор;цукром;цукрі||G_prep|без|
gen|Це подарунок для ___.|This is a present for Granny.|бабуся (f)|N;G;A;L|G|бабусі;бабуся;бабусю;бабусею||G_prep|для|
gen|Ми живемо біля ___.|We live near the park.|парк (m)|N;G;A;L|G|парку;парк;парком;парки||G_prep|біля|
gen|Після ___ ми пішли гуляти.|After lunch we went for a walk.|обід (m)|N;G;A;L|G|обіду;обід;обідом;обіді||G_prep|Після|
gen|Від ___ я отримала листа.|I got a letter from Andrii.|Андрій (m)|N;G;A;L|G|Андрія;Андрій;Андрієві;Андрієм||G_prep|Від|
gen|Музей працює до ___.|The museum is open until the evening.|вечір (m)|N;G;A;L|G|вечора;вечір;вечору;вечором||G_prep|працює до|
gen|Дайте, будь ласка, пляшку ___.|A bottle of water, please.|вода (f)|N;G;A;L|G|води;вода;воду;водою||G_qty|пляшку|
gen|Цієї зими було багато ___.|There was a lot of snow this winter.|сніг (m)|N;G;A;L|G|снігу;сніг;снігом;снігові||G_qty|багато|
gen|Скільки коштує кілограм ___?|How much is a kilo of cheese?|сир (m)|N;G;A;L|G|сиру;сир;сиром;сирі||G_qty|кілограм|
gen|Налий мені чашку ___, будь ласка.|Pour me a cup of tea, please.|чай (m)|N;G;A;L|G|чаю;чай;чаєм;чаї||G_qty|чашку|
dat|Я подарував ___ квіти.|I gave Mum some flowers.|мама (f)|G;D;A;I|D|мамі;маму;мами;мамою||D_obj|подарував|
dat|Допоможи ___, будь ласка.|Help your brother, please.|брат (m)|G;D;A;I|D|братові;брата;брат;братом||D_obj|Допоможи|допомагати + dative. Masculine -ові or -у: братові = брату.
dat|Скажи ___, що я запізнюся.|Tell Taras I’ll be late.|Тарас (m)|G;D;A;I|D|Тарасові;Тараса;Тарас;Тарасом||D_obj|Скажи|
dat|Я дякую ___ за допомогу.|I thank my friend for his help.|друг (m)|G;D;A;I|D|другові;друга;друг;другом||D_obj|дякую|дякувати + dative, not the accusative: дякую вам.
dat|Ми написали листа ___.|We wrote a letter to Grandad.|дідусь (m)|G;D;A;I|D|дідусеві;дідуся;дідусь;дідусем||D_obj|написали листа|
dat|Зателефонуй ___ сьогодні.|Phone the doctor today.|лікар (m)|G;D;A;I|D|лікареві;лікаря;лікар;лікарем||D_obj|Зателефонуй|
dat|Завдяки ___ ми встигли на поїзд.|Thanks to Ivan we caught the train.|Іван (m)|G;D;A;I|D|Іванові;Івана;Іван;Іваном||D_prep|Завдяки|
dat|___ подобається ця пісня.|Olena likes this song.|Олена (f)|G;D;A;I|D|Олені;Олени;Олену;Оленою||D_impers|подобається|The person who likes something is in the dative: мені подобається.
dat|Відчини вікно, ___ жарко.|Open the window, the child is hot.|дитина (f)|G;D;A;I|D|дитині;дитини;дитину;дитиною||D_impers|жарко|
dat|___ треба відпочити.|Dad needs a rest.|тато (m)|G;D;A;I|D|Татові;Тата;Тато;Татом||D_impers|треба|
dat|Скільки років твоїй ___?|How old is your sister?|сестра (f)|G;D;A;I|D|сестрі;сестру;сестри;сестрою||D_impers|Скільки років|
ins|Я пишу тільки синьою ___.|I only write with a blue pen.|ручка (f)|N;G;I;L|I|ручкою;ручка;ручку;ручці||I_tool|пишу|
ins|Завтра ми їдемо до Львова ___.|Tomorrow we’re going to Lviv by train.|поїзд (m)|N;G;I;L|I|поїздом;поїзд;поїзда;поїзді||I_tool|їдемо|
ins|Я ріжу хліб гострим ___.|I cut bread with a sharp knife.|ніж (m)|N;G;I;L|I|ножем;ніж;ножа;ножі||I_tool|ріжу хліб|
ins|Друзі приїхали нічним ___.|Our friends came on the night bus.|автобус (m)|N;G;I;L|I|автобусом;автобус;автобуса;автобусі||I_tool|приїхали|
ins|Я гуляю з ___.|I’m walking with the dog.|собака (m)|N;G;I;L|I|собакою;собака;собаку;собаці||I_with|гуляю з|собака is masculine in Ukrainian: мій собака.
ins|Ми п’ємо чай з ___.|We drink tea with honey.|мед (m)|N;G;I;L|I|медом;мед;меду;меді||I_with|п’ємо чай з|
ins|Я п’ю каву з ___.|I drink coffee with milk.|молоко (n)|N;G;I;L|I|молоком;молоко;молока;молоці||I_with|п’ю каву з|
ins|Вчора я розмовляла з ___.|Yesterday I talked to Andrii.|Андрій (m)|N;G;I;L|I|Андрієм;Андрій;Андрія;Андрієві||I_with|розмовляла з|
ins|Він працює ___ в лікарні.|He works as a doctor in a hospital.|лікар (m)|N;G;I;L|I|лікарем;лікар;лікаря;лікарі||I_be|працює|
ins|Вона хоче стати ___.|She wants to become a teacher.|вчителька (f)|N;G;I;L|I|вчителькою;вчителька;вчительки;вчительці||I_be|стати|
ins|Я дуже цікавлюся ___.|I’m very interested in music.|музика (f)|N;G;I;L|I|музикою;музика;музики;музиці||I_verb|цікавлюся|
ins|Мій брат займається ___.|My brother does sport.|спорт (m)|N;G;I;L|I|спортом;спорт;спорту;спорті||I_verb|займається|
ins|Над ___ висить лампа.|A lamp hangs above the table.|стіл (m)|N;G;I;L|I|столом;стіл;стола;столі||I_place|Над|
ins|Машина стоїть перед ___.|The car is parked in front of the building.|будинок (m)|N;G;I;L|I|будинком;будинок;будинку;будинки||I_place|перед|
ins|Між ___ і школою є парк.|There’s a park between the bank and the school.|банк (m)|N;G;I;L|I|банком;банк;банку;банки||I_place|Між|
ins|Кіт спить під ___.|The cat is sleeping under the chair.|стілець (m)|N;G;I;L|I|стільцем;стілець;стільця;стільці||I_place|під|
loc|Я живу в ___.|I live in Kyiv.|Київ (m)|N;G;A;L|L|Києві;Київ;Києва;Києвом||L_in|живу в|
loc|У ___ дуже тепло.|It’s very warm in the room.|кімната (f)|N;G;A;L|L|кімнаті;кімната;кімнату;кімнати||L_in|дуже тепло|
loc|Мій син вчиться в ___.|My son studies at university.|університет (m)|N;G;A;L|L|університеті;університет;університету;університетом||L_in|вчиться в|
loc|Влітку діти граються в ___.|In summer the children play in the garden.|сад (m)|N;G;A;L|L|саду;сад;садом;сади||L_in|граються в|A few masculine nouns take -у in the locative: у саду, у лісі or у лісу, у парку.
loc|Риби живуть у ___.|Fish live in the sea.|море (n)|N;G;A;L|L|морі;море;моря;морем||L_in|живуть у|
loc|Ця пісня популярна в ___.|This song is popular in Ukraine.|Україна (f)|N;G;A;L|L|Україні;Україна;Україну;України||L_in|популярна в|
loc|Я прочитав про це в ___.|I read about it in a book.|книга (f)|N;G;A;L|L|книзі;книга;книгу;книги||L_in|прочитав про це в|г → з before -і: книга → у книзі, нога → на нозі.
loc|Книжка лежить на ___.|The book is on the table.|стіл (m)|N;G;A;L|L|столі;стіл;стола;столом||L_on|лежить на|
loc|Учора ми були на ___.|Yesterday we were at a concert.|концерт (m)|N;G;A;L|L|концерті;концерт;концерту;концертом||L_on|були на|
loc|Вона зараз на ___.|She’s at work now.|робота (f)|N;G;A;L|L|роботі;робота;роботу;роботи||L_on|зараз на|
loc|На ___ багато людей.|There are lots of people in the street.|вулиця (f)|N;G;A;L|L|вулиці;вулиця;вулицю;вулицею||L_on|багато людей|
loc|Я залишив ключі на ___.|I left the keys on the shelf.|полиця (f)|N;G;A;L|L|полиці;полиця;полицю;полицею||L_on|залишив ключі на|
voc|___, іди сюди!|Andrii, come here!|Андрій (m)|N;G;D;V|V|Андрію;Андрій;Андрія;Андрієві||V|іди сюди|
voc|Добрий день, пані ___!|Good afternoon, Mrs Olena!|Олена (f)|N;G;D;V|V|Олено;Олена;Олени;Олені||V|пані|
voc|Дякую, ___!|Thank you, my friend!|друг (m)|N;G;D;V|V|друже;друг;друга;другові||V|Дякую|
voc|___, де мої ключі?|Mum, where are my keys?|мама (f)|N;G;D;V|V|Мамо;Мама;Мами;Мамі||V|де мої ключі|
voc|Пане ___, ви вільні?|Mr Petro, are you free?|Петро (m)|N;G;D;V|V|Петре;Петро;Петра;Петрові||V|Пане|
voc|Доброго ранку, ___!|Good morning, Nataliia!|Наталія (f)|N;G;D;V|V|Наталіє;Наталія;Наталії;Наталію||V|Доброго ранку|
voc|___, ти вже вдома?|Dad, are you home already?|тато (m)|N;G;D;V|V|Тату;Тато;Тата;Татові||V|ти вже вдома|
voc|Вибачте, пане ___, котра година?|Excuse me, Mr Ivan, what time is it?|Іван (m)|N;G;D;V|V|Іване;Іван;Івана;Іванові||V|пане|
voc|___, допоможи мені!|Sashko, help me!|Сашко (m)|N;G;D;V|V|Сашку;Сашко;Сашка;Сашкові||V|допоможи мені|
voc|Дорогий ___, вітаю з днем народження!|My dear son, happy birthday!|син (m)|N;G;D;V|V|сину;син;сина;синові||V|Дорогий|
pl|На столі лежать ___.|There are some books on the table.|книга (f)|N;G;D;A;I;L|N|книги;книг;книгам;книгах||P_nom|лежать|
pl|На полиці стоять ___.|There are cups on the shelf.|чашка (f)|N;G;D;A;I;L|N|чашки;чашок;чашкам;чашках||P_nom|стоять|
pl|Я купила ___ на ринку.|I bought apples at the market.|яблуко (n)|N;G;D;A;I;L|A|яблука;яблук;яблуками;яблуках||P_acc|купила|
pl|Я бачу ___ у дворі.|I can see the children in the yard.|дитина (f)|N;G;D;A;I;L|A|дітей;діти;дітям;дітьми||P_acc|бачу|
pl|Ми запросили всіх ___.|We invited all the neighbours.|сусід (m)|N;G;D;A;I;L|A|сусідів;сусіди;сусідам;сусідах||P_acc|запросили|
pl|У нашому місті багато ___.|There are many parks in our city.|парк (m)|N;G;D;A;I;L|G|парків;парки;паркам;парках||P_gen|багато|
pl|На завтра вже немає ___.|There are no tickets left for tomorrow.|квиток (m)|N;G;D;A;I;L|G|квитків;квитки;квиткам;квитках||P_gen|немає|
pl|Скільки ___ ви тут живете?|How many years have you lived here?|рік (m)|N;G;D;A;I;L|G|років;роки;рокам;роках||P_gen|Скільки|
pl|Улітку ми поїхали до ___.|In summer we went to see our friends.|друг (m)|N;G;D;A;I;L|G|друзів;друзі;друзям;друзях||P_gen|поїхали до|
pl|Я подарувала квіти своїм ___.|I gave flowers to my sisters.|сестра (f)|N;G;D;A;I;L|D|сестрам;сестер;сестри;сестрах||P_obl|своїм|
pl|Ми довго розмовляли зі ___.|We talked with the students for a long time.|студент (m)|N;G;D;A;I;L|I|студентами;студентів;студенти;студентам||P_obl|розмовляли зі|
pl|Я часто сперечаюся з ___.|I often argue with my parents.|батьки (pl)|N;G;D;A;I;L|I|батьками;батьків;батьки;батькам||P_obl|сперечаюся з|
pl|У цих ___ живуть мої друзі.|My friends live in these buildings.|будинок (m)|N;G;D;A;I;L|L|будинках;будинки;будинків;будинками||P_obl|У цих|
pl|Мої бабусі живуть у різних ___.|My grandmothers live in different villages.|село (n)|N;G;D;A;I;L|L|селах;села;сіл;селами||P_obl|у різних|
`
});
