/* Дієслова руху: іти or ходити, їхати or їздити, летіти, бігти, пливти, нести, вести, везти, and the prefixes.
   Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'uk-motion', step1: 'Which verb?', step1Short: 'Verb', scoreLabel: 'Verbs of motion right',
  kinds: [],
  topics: {
    walk: 'іти or ходити · on foot',
    ride: 'їхати or їздити · by transport',
    other: 'летіти, бігти, пливти · or літати, бігати, плавати',
    carry: 'нести, вести, везти · or носити, водити, возити',
    pref: 'Префікси · прийти, вийти, перейти, обійти'
  },
  levels: { walk: 'A2', ride: 'A2', other: 'B1', carry: 'B1', pref: 'B1' },
  subs: {
    walk: [['now', 'Now, one way: іду', 'uni_now uni_bg'], ['habit', 'Habits, round trips: ходжу, ходив', 'multi_rep multi_round multi_abil']],
    ride: [['now', 'Now, one way: їду', 'uni_now uni_bg'], ['habit', 'Habits, round trips: їжджу, їздив', 'multi_rep multi_round multi_abil']],
    pref: [['inout', 'при-, ви-, у-, за-', 'pref_in'], ['path', 'пере-, про-, об-, до-, під-, від-, по-', 'pref_path']]
  },
  opts: {
    uni: { name: 'Односпрямований · іти, їхати', use: 'one trip in one direction, happening now or at a given moment: іду, їду, лечу, несу' },
    multi: { name: 'Різноспрямований · ходити, їздити', use: 'habits and repetition, a trip there and back (ходив = went and came back), moving around, or the ability: ходжу, їжджу, літаю, ношу' },
    pry: { name: 'при- · arrive', use: 'arriving, bringing: прийти, приїхати, прилетіти, принести' },
    vy: { name: 'ви- · out', use: 'going out or leaving: вийти з кімнати, виїхати з міста, винести сміття' },
    u: { name: 'у- / в- · in', use: 'going in: увійти в кімнату, в’їхати в місто' },
    za: { name: 'за- · drop in', use: 'calling in on the way: зайти в аптеку, заїхати на заправку; also going behind: зайти за ріг' },
    pere: { name: 'пере- · across, move', use: 'crossing, moving house: перейти вулицю, переїхати в нову квартиру' },
    pro: { name: 'про- · past, through', use: 'passing by or through: пройти повз музей, проїхати зупинку' },
    ob: { name: 'об- · around', use: 'going round something: обійти озеро, об’їхати пробку' },
    do: { name: 'до- · reach', use: 'reaching a point: дійти до вокзалу, доїхати до центру' },
    pid: { name: 'під- · up to', use: 'approaching: підійти до вчителя, під’їхати до під’їзду' },
    vid: { name: 'від- · away from', use: 'moving a little away: відійти від дверей, від’їхати від стоянки' },
    po: { name: 'по- · set off', use: 'leaving, setting off: піти додому, поїхати в Київ' }
  },
  rules: {
    uni_now: ['іти, їхати: one way, now', 'The односпрямовані verbs (іти, їхати, летіти, бігти, пливти, нести, вести, везти) describe one trip in one direction, happening now or at a given moment: Зараз я йду на роботу.', 'Куди ти йдеш? — У магазин.'],
    uni_bg: ['іти, їхати: in progress, as a background', 'In the past, the односпрямований verb sets the scene while something else happens: Коли я йшов додому, я зустрів друга.', 'Коли ми їхали додому, почався дощ.'],
    multi_rep: ['ходити, їздити: habits', 'The різноспрямовані verbs (ходити, їздити, літати, бігати, плавати, носити, водити, возити) describe repeated trips: щодня, часто, завжди, щороку.', 'Щодня я ходжу на роботу пішки.'],
    multi_round: ['ходив, їздив: there and back', 'In the past, ходив / їздив means a completed round trip: went somewhere and came back. Учора ми ходили в театр = we went to the theatre (and are back).', 'Торік я їздив до Львова.'],
    multi_abil: ['ходити, плавати: moving in general, ability', 'Movement in no particular direction (туди-сюди, по парку), and the ability to move (дитина вже ходить, умієш плавати?), use the різноспрямований verb.', 'Ти вмієш плавати?'],
    pref_in: ['при-, ви-, у-, за-', 'With a prefix the pair becomes perfective (прийти) and imperfective (приходити). при- = arrive, ви- = out of, у- / в- = into, за- = drop in on the way. After a prefix іти becomes -йти: прийти, вийти, зайти, увійти (but піти).', 'По дорозі додому я зайшов в аптеку.'],
    pref_path: ['пере-, про-, об-, до-, під-, від-, по-', 'пере- = across or moving house, про- = past or through, об- = around, до- = as far as, під- = up to, від- = a little away from, по- = set off. Before я, є, ї, ю the prefix takes an apostrophe: під’їхати, об’їхати, від’їхати.', 'Ми перейшли вулицю на зелене світло.']
  },
  data: `
walk|Зараз я ___ на роботу.|Right now I’m walking to work.|іти / ходити|uni;multi|uni|йду;ходжу;йдемо;ходив||uni_now|Зараз|
walk|Щодня я ___ на роботу пішки.|Every day I walk to work.|іти / ходити|uni;multi|multi|ходжу;йду;ходить;йшов||multi_rep|Щодня|
walk|Куди ти ___? — У магазин.|Where are you going? — To the shop.|іти / ходити|uni;multi|uni|йдеш;ходиш;йде;ходив||uni_now|У магазин|
walk|Учора ми ___ в театр.|Yesterday we went to the theatre.|іти / ходити|uni;multi|multi|ходили;йшли;ходимо;підемо||multi_round|Учора|
walk|Дитина вже ___.|The baby can already walk.|іти / ходити|uni;multi|multi|ходить;йде;ходжу;йшла||multi_abil|вже|
walk|Коли я ___ додому, я зустрів друга.|As I was walking home, I met a friend.|іти / ходити|uni;multi|uni|йшов;ходив;йду;ходжу||uni_bg|зустрів|
walk|Ви часто ___ в кіно?|Do you often go to the cinema?|іти / ходити|uni;multi|multi|ходите;йдете;ходиш;йшли||multi_rep|часто|
walk|Дивись, он ___ наш учитель.|Look, there goes our teacher.|іти / ходити|uni;multi|uni|йде;ходить;йдуть;ходив||uni_now|Дивись|
walk|Діти ___ по парку туди-сюди.|The children are walking up and down the park.|іти / ходити|uni;multi|multi|ходять;йдуть;ходить;йшли||multi_abil|туди-сюди|
walk|Минулого тижня Оля ___ до лікаря.|Last week Olia went to the doctor.|іти / ходити|uni;multi|multi|ходила;йшла;ходив;ходить||multi_round|Минулого тижня|
ride|Ми зараз ___ до Києва поїздом.|We’re on the train to Kyiv right now.|їхати / їздити|uni;multi|uni|їдемо;їздимо;їдете;їздили||uni_now|зараз|
ride|Улітку ми щороку ___ на море.|Every summer we go to the seaside.|їхати / їздити|uni;multi|multi|їздимо;їдемо;їздите;їхали||multi_rep|щороку|
ride|Торік я ___ до Львова.|Last year I went to Lviv.|їхати / їздити|uni;multi|multi|їздив;їхав;їжджу;поїду||multi_round|Торік|
ride|Подивись, як повільно ___ цей автобус!|Look how slowly this bus is going!|їхати / їздити|uni;multi|uni|їде;їздить;їдуть;їхав||uni_now|Подивись|
ride|Мамо, швидше, он уже ___ наш трамвай!|Mum, hurry, our tram is coming!|їхати / їздити|uni;multi|uni|їде;їздить;їдуть;їхав||uni_now|он уже|
ride|Я завжди ___ на роботу велосипедом.|I always cycle to work.|їхати / їздити|uni;multi|multi|їжджу;їду;їздить;їхав||multi_rep|завжди|д → дж in the я-form: їжджу, but їздиш.
ride|Коли ми ___ додому, почався дощ.|As we were driving home, it started to rain.|їхати / їздити|uni;multi|uni|їхали;їздили;їдемо;їздимо||uni_bg|почався|
ride|Він уміє ___ верхи.|He can ride a horse.|їхати / їздити|uni;multi|multi|їздити;їхати;їздить;їде||multi_abil|уміє|
ride|Коли я ___ в метро, я завжди читаю.|When I ride the metro, I always read.|їхати / їздити|uni;multi|multi|їжджу;їду;їздив;їхав||multi_rep|завжди|
other|Зараз ми ___ над Карпатами.|We’re flying over the Carpathians right now.|летіти / літати|uni;multi|uni|летимо;літаємо;летите;літали||uni_now|Зараз|
other|Я часто ___ у відрядження.|I often fly on business trips.|летіти / літати|uni;multi|multi|літаю;лечу;літає;летів||multi_rep|часто|
other|Восени птахи ___ на південь.|In autumn the birds fly south.|летіти / літати|uni;multi|uni|летять;літають;летить;літали||uni_now|на південь|One direction (south), even though it happens every year.
other|Дивись, он ___ собака!|Look, there’s a dog running!|бігти / бігати|uni;multi|uni|біжить;бігає;біжать;бігав||uni_now|Дивись|
other|Щоранку Тарас ___ у парку.|Every morning Taras goes running in the park.|бігти / бігати|uni;multi|multi|бігає;біжить;бігають;біг||multi_rep|Щоранку|
other|Я запізнююся, ___ на автобус!|I’m late, I’m running for the bus!|бігти / бігати|uni;multi|uni|біжу;бігаю;біжиш;бігав||uni_now|запізнююся|
other|Ти вмієш ___?|Can you swim?|пливти / плавати|uni;multi|multi|плавати;пливти;плаваєш;пливеш||multi_abil|вмієш|
other|Дивись, до берега ___ човен.|Look, a boat is sailing towards the shore.|пливти / плавати|uni;multi|uni|пливе;плаває;пливуть;плавав||uni_now|до берега|
other|Діти весь день ___ в озері.|The children swim in the lake all day.|пливти / плавати|uni;multi|multi|плавають;пливуть;плаває;пливли||multi_abil|весь день|
carry|Я ___ тобі подарунок!|I’m bringing you a present!|нести / носити|uni;multi|uni|несу;ношу;несе;носив||uni_now|тобі подарунок|
carry|Листоноша щодня ___ нам газети.|The postman brings us newspapers every day.|нести / носити|uni;multi|multi|носить;несе;носять;ніс||multi_rep|щодня|
carry|Зараз мама ___ дитину в садок.|Mum is taking the child to nursery now.|вести / водити|uni;multi|uni|веде;водить;ведуть;водила||uni_now|Зараз|
carry|Щоранку тато ___ сина до школи.|Every morning Dad takes his son to school.|вести / водити|uni;multi|multi|водить;веде;водять;вів||multi_rep|Щоранку|
carry|Зараз вантажівка ___ меблі на нову квартиру.|The lorry is taking the furniture to the new flat now.|везти / возити|uni;multi|uni|везе;возить;везуть;возив||uni_now|Зараз|
carry|Цей автобус щодня ___ туристів до замку.|This bus takes tourists to the castle every day.|везти / возити|uni;multi|multi|возить;везе;возять;віз||multi_rep|щодня|
carry|Він завжди ___ із собою парасольку.|He always carries an umbrella with him.|нести / носити|uni;multi|multi|носить;несе;носять;ніс||multi_rep|завжди|
carry|Куди ти ___ ці книжки?|Where are you taking these books?|нести / носити|uni;multi|uni|несеш;носиш;несе;ніс||uni_now|Куди ти|
pref|Коли ти ___ додому?|When will you get home?|іти + prefix|pry;vy;pere;ob|pry|прийдеш;вийдеш;перейдеш;обійдеш||pref_in|додому|
pref|Він ___ з кімнати й зачинив двері.|He went out of the room and shut the door.|іти + prefix|vy;pry;u;pere|vy|вийшов;прийшов;увійшов;перейшов||pref_in|з кімнати|
pref|По дорозі додому я ___ в аптеку.|On the way home I popped into the chemist’s.|іти + prefix|za;vy;pere;ob|za|зайшов;вийшов;перейшов;обійшов||pref_in|По дорозі|
pref|Він тихо ___ в кімнату.|He quietly came into the room.|іти + prefix|u;vy;ob;vid|u|увійшов;вийшов;обійшов;відійшов||pref_in|в кімнату|
pref|Гості вже ___, сідаймо за стіл.|The guests have arrived, let’s sit down at the table.|їхати + prefix|pry;vy;pere;ob|pry|приїхали;виїхали;переїхали;об’їхали||pref_in|сідаймо за стіл|
pref|Літак щойно ___, пасажири виходять.|The plane has just landed, the passengers are getting off.|летіти + prefix|pry;vy;pere;za|pry|прилетів;вилетів;перелетів;залетів||pref_in|пасажири виходять|
pref|Машина повільно ___ з гаража.|The car slowly drove out of the garage.|їхати + prefix|vy;pry;pere;pid|vy|виїхала;приїхала;переїхала;під’їхала||pref_in|з гаража|
pref|Завтра я ___ тобі цю книжку.|Tomorrow I’ll bring you this book.|нести + prefix|pry;vy;pere;ob|pry|принесу;винесу;перенесу;обнесу||pref_in|тобі|
pref|___ сміття, будь ласка.|Take the rubbish out, please.|нести + prefix|vy;pry;pere;za|vy|Винеси;Принеси;Перенеси;Занеси||pref_in|сміття|
pref|Ми ___ на заправку по дорозі до Львова.|We stopped off at a petrol station on the way to Lviv.|їхати + prefix|za;vy;pere;ob|za|заїхали;виїхали;переїхали;об’їхали||pref_in|по дорозі|
pref|Ми ___ вулицю на зелене світло.|We crossed the street on the green light.|іти + prefix|pere;vy;za;ob|pere|перейшли;вийшли;зайшли;обійшли||pref_path|вулицю|
pref|Торік ми ___ в нову квартиру.|Last year we moved to a new flat.|їхати + prefix|pere;pry;vy;za|pere|переїхали;приїхали;виїхали;заїхали||pref_path|в нову квартиру|
pref|Уже пізно, мені час ___ додому.|It’s late, it’s time for me to go home.|іти + prefix|po;pry;za;ob|po|піти;прийти;зайти;обійти||pref_path|мені час|
pref|Ми ___ до вокзалу за десять хвилин.|We got to the station in ten minutes.|іти + prefix|do;pro;za;pere|do|дійшли;пройшли;зайшли;перейшли||pref_path|до вокзалу|
pref|Будь ласка, ___ від дверей, вони зачиняються.|Please stand away from the doors, they’re closing.|іти + prefix|vid;pid;pro;pere|vid|відійдіть;підійдіть;пройдіть;перейдіть||pref_path|від дверей|
pref|___ до мене, будь ласка, після уроку.|Come up to me after the lesson, please.|іти + prefix|pid;vid;pere;ob|pid|Підійдіть;Відійдіть;Перейдіть;Обійдіть||pref_path|до мене|
pref|Ми ___ повз музей і не помітили його.|We walked past the museum and didn’t notice it.|іти + prefix|pro;za;pere;pry|pro|пройшли;зайшли;перейшли;прийшли||pref_path|повз|
pref|Ми ___ все озеро довкола.|We walked all the way round the lake.|іти + prefix|ob;pere;za;vy|ob|обійшли;перейшли;зайшли;вийшли||pref_path|довкола|
pref|Таксі ___ до самого під’їзду.|The taxi drove right up to the entrance.|їхати + prefix|pid;vid;pro;ob|pid|під’їхало;від’їхало;проїхало;об’їхало||pref_path|до самого під’їзду|
pref|Ой, ми ___ свою зупинку!|Oh, we’ve missed our stop!|їхати + prefix|pro;pry;za;do|pro|проїхали;приїхали;заїхали;доїхали||pref_path|свою зупинку|
`
});
