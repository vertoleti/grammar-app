/* Adjetivos: agreement, short forms (buen, gran, primer), comparison, superlatives and -ísimo,
   possessives (mi, mío, el mío). Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'es-adj', step1: 'Which form?', step1Short: 'Form', scoreLabel: 'Forms right',
  kinds: [],
  topics: {
    acc: 'Concordancia · rojo, roja, rojos, rojas',
    apoc: 'Formas cortas · buen, gran, primer',
    comp: 'Comparación · más que, tan como, mejor',
    sup: 'Superlativo · el más alto, altísimo',
    poss: 'Posesivos · mi, mío, el mío'
  },
  levels: { acc: 'A1', apoc: 'A2', comp: 'A2', sup: 'B1', poss: 'A1' },
  subs: {
    acc: [['o', 'Adjectives in -o', 'acc_o'], ['e', 'In -e and a consonant', 'acc_e'], ['nat', 'Nationalities: español, española', 'acc_nat']],
    comp: [['mas', 'más … que, menos … que', 'comp_mas'], ['tan', 'tan … como, tanto … como', 'comp_tan comp_tanto'], ['irr', 'mejor, peor, mayor, menor', 'comp_irr']],
    sup: [['el', 'el más … de', 'sup_el'], ['isimo', '-ísimo', 'sup_isimo']],
    poss: [['short', 'mi, tu, su, nuestro', 'poss_short'], ['long', 'mío, tuyo; el mío', 'poss_long poss_pron']]
  },
  opts: {
    ms: { name: 'masculino singular · masculine singular', use: 'the form in the dictionary: un coche rojo, un chico alto' },
    fs: { name: 'femenino singular · feminine singular', use: '-o → -a: una casa roja. Adjectives in -e and most in a consonant don’t change: una mesa grande, una falda azul. Nationalities and -dor add -a: española, trabajadora' },
    mp: { name: 'masculino plural · masculine plural', use: 'a vowel adds -s, a consonant -es: rojos, grandes, azules, españoles; -z → -ces: felices. Also for a mixed group' },
    fp: { name: 'femenino plural · feminine plural', use: 'the feminine + -s: rojas, grandes, azules, españolas' },
    short: { name: 'forma corta · short form', use: 'before a masculine singular noun: buen, mal, primer, tercer, algún, ningún, un; before any singular noun: gran (un gran hombre, una gran idea)' },
    full: { name: 'forma completa · full form', use: 'after the noun, alone, or before a feminine or plural noun: un hombre bueno, es bueno, la primera vez, unos buenos amigos' },
    mas: { name: 'más / menos … que', use: 'more or less than: más alto que, menos caro que; with a number: más de diez' },
    tan: { name: 'tan … como · as … as', use: 'tan + adjective or adverb + como: tan alto como, tan rápido como' },
    tanto: { name: 'tanto … como · as much as', use: 'tanto, tanta, tantos, tantas + noun + como (tantos libros como), or verb + tanto como (trabajo tanto como tú)' },
    irr: { name: 'irregular · mejor, peor, mayor, menor', use: 'bueno → mejor, malo → peor, grande (age) → mayor, pequeño (age) → menor. Never más bueno or más mejor' },
    sup: { name: 'el más … de · the most', use: 'el, la, los, las + más / menos + adjective + de: la ciudad más bonita de España, el mejor del mundo' },
    isimo: { name: '-ísimo · very, extremely', use: 'drop the final vowel and add -ísimo: guapo → guapísimo, rico → riquísimo, fácil → facilísimo. It agrees: guapísima' },
    pshort: { name: 'posesivo corto · before the noun', use: 'mi, tu, su, nuestro, vuestro, su (+ s in the plural): mi casa, tus libros, nuestra familia' },
    plong: { name: 'posesivo largo · after the noun or ser', use: 'mío, tuyo, suyo, nuestro, vuestro, suyo after the noun or ser: un amigo mío, ¿es tuyo?' },
    ppron: { name: 'el mío · pronoun', use: 'el, la, los, las + mío, tuyo, suyo … to replace a noun: tu coche es rojo y el mío es azul' }
  },
  rules: {
    acc_o: ['Adjectives in -o: four forms', 'Adjectives in -o change for gender and number: rojo, roja, rojos, rojas. They agree with the noun: un vestido negro, una camisa negra, unos zapatos negros.', 'Tiene los ojos negros.'],
    acc_e: ['Adjectives in -e and a consonant: two forms', 'Adjectives in -e or a consonant have one form for both genders and add -s or -es in the plural: grande, grandes; azul, azules; fácil, fáciles; feliz, felices. With a mixed group, use the masculine plural.', 'Las preguntas son fáciles.'],
    acc_nat: ['Nationalities and -dor', 'Nationalities ending in a consonant, and adjectives in -dor, -ón, -án, add -a for the feminine: español → española, inglés → inglesa, alemán → alemana, trabajador → trabajadora. Those in -a, -e, -í don’t change: belga, canadiense, marroquí.', 'Mi profesora es alemana.'],
    apoc: ['Short forms before the noun', 'bueno, malo, primero, tercero, alguno, ninguno, uno lose -o before a masculine singular noun: un buen libro, el primer día, algún problema, ningún amigo. grande becomes gran before any singular noun (and means great): una gran actriz. After the noun, or before a feminine or plural noun, the full form stays: la primera vez, buenos días.', 'Hoy hace muy buen tiempo.'],
    comp_mas: ['más … que, menos … que', 'más or menos + adjective, adverb or noun + que: Juan es más alto que Pedro, este piso es menos caro que el otro. Before a number use de: más de cien personas.', 'El tren es más rápido que el autobús.'],
    comp_tan: ['tan … como', 'For equality with an adjective or adverb: tan + adjective + como: es tan alta como su madre, no corro tan rápido como tú.', 'Este hotel es tan caro como el otro.'],
    comp_tanto: ['tanto … como', 'With a noun, tanto agrees: tanto dinero, tanta paciencia, tantos libros, tantas horas como. After a verb, tanto como doesn’t change: trabajo tanto como tú.', 'No tengo tanto tiempo como tú.'],
    comp_irr: ['mejor, peor, mayor, menor', 'bueno and bien → mejor, malo and mal → peor; for age, mayor (older) and menor (younger). They have no -o/-a ending: mi hermana mayor. Never más bueno que for quality or más mejor.', 'Mi hermana es mayor que yo.'],
    sup_el: ['The superlative: el más … de', 'el, la, los, las + (noun) + más or menos + adjective + de: el edificio más alto de la ciudad, la mejor película del año. In is de, not en.', 'Es el restaurante más caro de la ciudad.'],
    sup_isimo: ['-ísimo: very, extremely', 'Drop the last vowel and add -ísimo, -ísima, -ísimos, -ísimas: caro → carísimo, guapa → guapísima, fácil → facilísimo. Spelling: rico → riquísimo, largo → larguísimo, feliz → felicísimo.', 'La comida está riquísima.'],
    poss_short: ['mi, tu, su before the noun', 'mi, tu, su add -s in the plural (mis libros); nuestro and vuestro also agree in gender (nuestra casa, vuestras hijas). su can mean his, her, its, your (usted) or their.', 'Nuestra casa está cerca del mar.'],
    poss_long: ['mío, tuyo after the noun or ser', 'After the noun or after ser use the long forms, which agree: un amigo mío, unas primas tuyas, este libro es mío, ¿esas gafas son tuyas?', '¿Es tuya esta chaqueta?'],
    poss_pron: ['el mío, la tuya: replacing a noun', 'To avoid repeating the noun, use the article + long possessive: mi coche es rojo y el tuyo es azul; tu casa es más grande que la mía.', 'Tu móvil es más nuevo que el mío.']
  },
  data: `
acc|Tengo una camisa ___.|I have a white shirt.|blanco|ms;fs;mp;fp|fs|blanca;blanco;blancas;blancos||acc_o|camisa|
acc|Mis hermanos son muy ___.|My brothers are very tall.|alto|ms;fs;mp;fp|mp|altos;alto;altas;alta||acc_o|Mis hermanos|
acc|Las playas de aquí son ___.|The beaches here are lovely.|precioso|ms;fs;mp;fp|fp|preciosas;preciosos;preciosa;precioso||acc_o|Las playas|
acc|Es una ciudad muy ___.|It’s a very big city.|grande|ms;fs;mp;fp|fs|grande;granda;grandes;gran||acc_e|ciudad|
acc|Los exámenes fueron ___.|The exams were easy.|fácil|ms;fs;mp;fp|mp|fáciles;fácils;fácilos;fácil||acc_e|Los exámenes|
acc|Tiene los ojos ___.|She has blue eyes.|azul|ms;fs;mp;fp|mp|azules;azuls;azulos;azul||acc_e|los ojos|
acc|Mi profesora es ___.|My teacher is German.|alemán|ms;fs;mp;fp|fs|alemana;alemán;alemanes;alemána||acc_nat|Mi profesora|
acc|Mis vecinas son ___.|My neighbours are English.|inglés|ms;fs;mp;fp|fp|inglesas;ingleses;inglésas;inglés||acc_nat|Mis vecinas|
acc|Mi madre es muy ___.|My mother is very hard-working.|trabajador|ms;fs;mp;fp|fs|trabajadora;trabajador;trabajadores;trabajadoras||acc_nat|Mi madre|
acc|Los niños estaban muy ___.|The children were very happy.|feliz|ms;fs;mp;fp|mp|felices;felizes;feliz;felizs||acc_e|Los niños|
acc|Mi hermano y mi hermana son ___.|My brother and sister are blond.|rubio|ms;fs;mp;fp|mp|rubios;rubias;rubio;rubia||acc_o|Mi hermano y mi hermana|A mixed group takes the masculine plural.|A2
acc|Las paredes son ___.|The walls are green.|verde|ms;fs;mp;fp|fp|verdes;verdas;verde;verdos||acc_e|Las paredes|
acc|Tenemos un coche ___.|We have a black car.|negro|ms;fs;mp;fp|ms|negro;negra;negros;negras||acc_o|coche|
acc|Mi amiga es ___.|My friend is Canadian.|canadiense|ms;fs;mp;fp|fs|canadiense;canadiensa;canadienses;canadiensea||acc_nat|Mi amiga|A2
apoc|Hoy hace muy ___ tiempo.|The weather is very good today.|bueno|short;full|short|buen;bueno;buena;buenos||apoc|tiempo|
apoc|Es el ___ día de clase.|It’s the first day of class.|primero|short;full|short|primer;primero;primera;primo||apoc|día|
apoc|Es la ___ vez que vengo.|It’s the first time I’ve come.|primero|short;full|full|primera;primer;primero;primeras||apoc|vez|
apoc|Picasso fue un ___ pintor.|Picasso was a great painter.|grande|short;full|short|gran;grande;grandes;granda||apoc|pintor|gran before the noun = great; grande after it = big.
apoc|Vivimos en una casa muy ___.|We live in a very big house.|grande|short;full|full|grande;gran;grandes;granda||apoc|muy|
apoc|No hay ___ problema.|There’s no problem.|ninguno|short;full|short|ningún;ninguno;ninguna;ningunos||apoc|problema|
apoc|¿Tienes ___ libro de cocina?|Do you have a cookery book?|alguno|short;full|short|algún;alguno;alguna;algunos||apoc|libro|
apoc|Ha sido un día muy ___.|It’s been a very bad day.|malo|short;full|full|malo;mal;mala;malos||apoc|un día muy|After the noun, the full form: un día malo, un día muy malo.|B1
apoc|Vivo en el ___ piso.|I live on the third floor.|tercero|short;full|short|tercer;tercero;tercera;tres||apoc|piso|
apoc|Tengo una ___ noticia para ti.|I have some great news for you.|grande|short;full|short|gran;grande;granda;grandes||apoc|noticia|gran works before feminine nouns too.
apoc|Es un ___ chico, muy amable.|He’s a good lad, very kind.|bueno|short;full|short|buen;bueno;buena;bien||apoc|chico|
apoc|Te deseo ___ suerte.|I wish you good luck.|bueno|short;full|full|buena;buen;bueno;bien||apoc|suerte|
comp|El tren es ___ el autobús.|The train is faster than the bus.|rápido|mas;tan;tanto;irr|mas|más rápido que;más rápido como;tan rápido que;más rápido de||comp_mas|el autobús|
comp|Mi hermana es ___ mi madre.|My sister is as tall as my mother.|alta|mas;tan;tanto;irr|tan|tan alta como;tanto alta como;tan alta que;tan alta de||comp_tan|Mi hermana|
comp|No tengo ___ tú.|I don’t have as much time as you.|tiempo|mas;tan;tanto;irr|tanto|tanto tiempo como;tan tiempo como;tanto tiempo que;tanta tiempo como||comp_tanto|No tengo|
comp|Esta película es ___ que la otra.|This film is better than the other one.|bueno|mas;tan;tanto;irr|irr|mejor;más buena;más mejor;buenísima||comp_irr|la otra|
comp|Mi hermano es dos años ___ que yo.|My brother is two years older than me.|grande (age)|mas;tan;tanto;irr|irr|mayor;más grande;más viejo;mayores||comp_irr|dos años|
comp|Hay ___ cien personas en la sala.|There are more than a hundred people in the room.|more|mas;tan;tanto;irr|mas|más de;más que;más como;tan de||comp_mas|cien personas|Before a number: más de.|B1
comp|Este piso es ___ caro que el otro.|This flat is less expensive than the other one.|less|mas;tan;tanto;irr|mas|menos;más poco;tan;menor||comp_mas|el otro|
comp|Hoy me siento ___ que ayer.|I feel worse today than yesterday.|mal|mas;tan;tanto;irr|irr|peor;más mal;más malo;peores||comp_irr|que ayer|
comp|Ana trabaja ___ como su jefe.|Ana works as much as her boss.|as much as|mas;tan;tanto;irr|tanto|tanto;tan;tanta;tanto que||comp_tanto|trabaja|
comp|Tengo ___ tú.|I have as many books as you.|libros|mas;tan;tanto;irr|tanto|tantos libros como;tantas libros como;tan libros como;tanto libros como||comp_tanto|Tengo|
comp|Mi hija ___ tiene diez años.|My younger daughter is ten.|pequeño (age)|mas;tan;tanto;irr|irr|menor;más pequeña;menora;menos||comp_irr|Mi hija|
comp|Hablas español ___ un nativo.|You speak Spanish as well as a native speaker.|bien|mas;tan;tanto;irr|tan|tan bien como;tanto bien como;tan bien que;tan bueno como||comp_tan|español|B1
sup|Es el edificio ___ la ciudad.|It’s the tallest building in the city.|alto|sup;isimo|sup|más alto de;más alto en;muy alto de;más alto que||sup_el|el edificio|
sup|Es la ___ película del año.|It’s the best film of the year.|bueno|sup;isimo|sup|mejor;más buena;buenísima;más mejor||sup_el|del año|
sup|La comida estaba ___.|The food was really delicious.|rico|sup;isimo|isimo|riquísima;ricísima;muy riquísima;riquísimo||sup_isimo|La comida|
sup|El examen fue ___.|The exam was extremely easy.|fácil|sup;isimo|isimo|facilísimo;fácilísimo;facilísima;más fácil||sup_isimo|El examen|
sup|Tu hermana es ___.|Your sister is really pretty.|guapo|sup;isimo|isimo|guapísima;guapísimo;guapísma;muy guapísima||sup_isimo|Tu hermana|
sup|Es la ciudad más bonita ___ España.|It’s the most beautiful city in Spain.|in|sup;isimo|sup|de;en;que;por||sup_el|más bonita|In a superlative, “in” is de.
sup|Estos zapatos son ___.|These shoes are very expensive.|caro|sup;isimo|isimo|carísimos;carisimos;carísimas;muy carísimos||sup_isimo|Estos zapatos|
sup|Es el chico ___ simpático de la clase.|He’s the nicest boy in the class.|the most|sup;isimo|sup|más;muy;mucho;el más||sup_el|de la clase|
sup|El viaje fue ___.|The journey was extremely long.|largo|sup;isimo|isimo|larguísimo;largísimo;larguísima;más largo||sup_isimo|El viaje|B2
sup|Es el peor restaurante ___ barrio.|It’s the worst restaurant in the neighbourhood.|in|sup;isimo|sup|del;de el;en el;que el||sup_el|el peor restaurante|
poss|___ casa está cerca del centro.|My house is near the centre.|my|pshort;plong;ppron|pshort|Mi;Mía;Mí;La mía||poss_short|casa|
poss|¿Dónde están ___ llaves?|Where are your keys?|your (tú)|pshort;plong;ppron|pshort|tus;tu;tuyas;tús||poss_short|llaves|
poss|___ padres viven en Málaga.|Our parents live in Málaga.|our|pshort;plong;ppron|pshort|Nuestros;Nuestras;Nuestro;Nosotros||poss_short|padres|
poss|¿Es ___ esta chaqueta?|Is this jacket yours?|yours (tú)|pshort;plong;ppron|plong|tuya;tu;tuyo;tuyas||poss_long|esta chaqueta|
poss|Un amigo ___ trabaja en la radio.|A friend of mine works on the radio.|of mine|pshort;plong;ppron|plong|mío;mi;de mí;mía||poss_long|Un amigo|
poss|Tu coche es rojo y ___ es azul.|Your car is red and mine is blue.|mine|pshort;plong;ppron|ppron|el mío;mío;mi;la mía||poss_pron|Tu coche|
poss|Mi casa es más pequeña que ___.|My house is smaller than yours.|yours (tú)|pshort;plong;ppron|ppron|la tuya;tuya;tu;el tuyo||poss_pron|Mi casa|
poss|Ana y Luis venden ___ piso.|Ana and Luis are selling their flat.|their|pshort;plong;ppron|pshort|su;sus;suyo;sú||poss_short|piso|su = their too, with one thing owned.|A2
poss|¿Estas gafas son ___? — No, no son mías.|Are these glasses yours? — No, they’re not mine.|yours (usted)|pshort;plong;ppron|plong|suyas;sus;suyos;su||poss_long|no son mías|A2
poss|___ hija estudia medicina.|Your daughter is studying medicine.|your (vosotros)|pshort;plong;ppron|pshort|Vuestra;Vuestro;Vuestras;Su vuestra||poss_short|hija|A2
`
});
