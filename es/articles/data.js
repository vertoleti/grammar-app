/* Artículos y sustantivos: definite, indefinite or no article; gender (el problema, la mano, el agua);
   al and del; plurals; demonstratives; lo. Format: see shared/lines.js. The right form is listed first. */
buildLine({
  id: 'es-art', step1: 'Which pattern?', step1Short: 'Pattern', scoreLabel: 'Patterns right',
  kinds: [],
  topics: {
    def: 'Artículo o no · el, un or nothing',
    gen: 'Género · el or la',
    contr: 'al y del · a + el, de + el',
    plural: 'Plural · casas, ciudades, lápices',
    dem: 'Demostrativos · este, ese, aquel',
    lo: 'Lo · lo bueno, lo que'
  },
  levels: { def: 'A1', gen: 'A1', contr: 'A1', plural: 'A1', dem: 'A1', lo: 'B1' },
  subs: {
    def: [['gen', 'Likes and general truths: me gusta el café', 'def_gen'], ['one', 'un, una: one of many', 'indef'], ['none', 'No article: soy médico, tengo coche', 'none_job none_mass']],
    gen: [['end', 'Endings: -o, -a, -ción, -dad', 'gen_o gen_a gen_end'], ['exc', 'el problema, la mano, el día', 'gen_exc'], ['agua', 'el agua, las aguas', 'gen_agua']],
    plural: [['s', '-s and -es', 'pl_s pl_es'], ['z', 'lápiz → lápices; joven → jóvenes', 'pl_z pl_acc'], ['same', 'el lunes → los lunes', 'pl_same']]
  },
  opts: {
    def: { name: 'artículo definido · definite article', use: 'el, la, los, las: a known or unique thing, and things in general after gustar, encantar, preferir, odiar: me gusta el chocolate' },
    indef: { name: 'artículo indefinido · indefinite article', use: 'un, una (unos, unas): one of many, mentioned for the first time, and after hay: hay un bar' },
    none: { name: 'sin artículo · no article', use: 'a job or nationality after ser (es médico), an unspecified amount (bebo agua, compro pan), and things one normally has one of (tengo coche, no tengo móvil)' },
    masc: { name: 'masculino · masculine', use: 'el, un: most nouns in -o, and in -or, -aje, -ma (from Greek: el problema, el tema), days, months, rivers, seas, colours' },
    fem: { name: 'femenino · feminine', use: 'la, una: most nouns in -a, and all in -ción, -sión, -dad, -tad, -tud, -umbre; also la mano, la foto, la moto, la radio' },
    elf: { name: 'el + femenino · el agua', use: 'feminine nouns starting with a stressed a- or ha- take el and un in the singular: el agua, el aula, el hambre, un águila. The adjective stays feminine (el agua fría) and the plural is las aguas' },
    al: { name: 'al · a + el', use: 'a + el always join: voy al cine, al médico, al norte. a la, a los, a las do not change' },
    ala: { name: 'a la, a los, a las · no change', use: 'only a + el contracts: voy a la playa, a los Pirineos, a las tiendas' },
    del: { name: 'del · de + el', use: 'de + el always join: la casa del vecino, vengo del trabajo. de la, de los, de las do not change' },
    dela: { name: 'de la, de los, de las · no change', use: 'only de + el contracts: la puerta de la calle, el libro de los niños' },
    art: { name: 'con nombre propio · El as part of a name', use: 'when El is part of a proper name, it does not contract in writing: el museo de El Greco, viajo a El Salvador' },
    pls: { name: '+ s', use: 'nouns ending in a vowel add -s: casa → casas, coche → coches, café → cafés' },
    ples: { name: '+ es', use: 'nouns ending in a consonant (or -í, -ú stressed) add -es: ciudad → ciudades, árbol → árboles, mes → meses, inglés → ingleses' },
    plz: { name: 'z → ces', use: 'a final -z becomes -c- before -es: lápiz → lápices, vez → veces, luz → luces, pez → peces' },
    plsame: { name: 'sin cambio · no change', use: 'nouns in -s or -x with no stress on the last syllable stay the same; only the article shows the plural: el lunes → los lunes, la crisis → las crisis, el tórax → los tórax' },
    este: { name: 'este · this (near me)', use: 'este, esta, estos, estas: near the speaker, and the present (esta semana)' },
    ese: { name: 'ese · that (near you)', use: 'ese, esa, esos, esas: near the person spoken to, or a little further away' },
    aquel: { name: 'aquel · that (over there)', use: 'aquel, aquella, aquellos, aquellas: far from both, and the distant past (en aquella época)' },
    lo: { name: 'lo · neuter', use: 'lo + adjective (lo bueno, lo importante = the good thing, what is important) and lo que (what) for an idea, not a noun' },
    elque: { name: 'el que, la que · the one that', use: 'el que, la que, los que, las que when they stand for a noun with a gender: este libro no, el que está en la mesa' }
  },
  rules: {
    def_gen: ['Likes and general truths: el, la, los, las', 'Things in general take the definite article in Spanish, where English has none: me gusta el café, odio las mentiras, el tiempo es oro. Also with gustar, encantar, interesar, preferir.', 'Me encanta el chocolate.'],
    def_spec: ['A known thing: el, la', 'A thing both speakers know or one that is unique takes el or la: la estación, el presidente, la casa de mis padres. Days of the week too: el lunes (on Monday).', 'El lunes tengo médico.'],
    indef: ['One of many: un, una', 'un, una for one thing new in the conversation, and after hay: hay un bar en la esquina, tengo una idea. unos, unas = some, about.', 'Tengo una pregunta.'],
    none_job: ['No article: jobs and nationalities after ser', 'After ser, a job, nationality or religion takes no article: soy médica, es mexicano, somos estudiantes. With an adjective it does: es un médico muy bueno.', 'Mi madre es abogada.'],
    none_mass: ['No article: amounts and normal possessions', 'An unspecified amount takes no article: bebo agua, compramos pan, no tengo dinero. Things people usually have one of take none after tener and buscar: tengo coche, busco piso. Note otro takes none: otro café (another coffee).', 'No tengo coche.'],
    gen_o: ['Nouns in -o: masculine', 'Most nouns in -o are masculine: el libro, el vaso, el número. A few are feminine: la mano, and short forms like la foto (fotografía), la moto, la radio.', 'El libro está en la mesa.'],
    gen_a: ['Nouns in -a: feminine', 'Most nouns in -a are feminine: la casa, la mesa, la playa. Nouns in -ma from Greek are masculine: el problema, el tema, el sistema, el programa, el idioma, el clima. Also el día, el mapa, el sofá, el planeta.', 'La casa es muy bonita.'],
    gen_end: ['Endings that show the gender', 'Feminine: -ción, -sión, -dad, -tad, -tud, -umbre, -ie (la canción, la ciudad, la libertad, la costumbre, la serie). Masculine: -or (but la flor), -aje, -án, -ambre (el amor, el viaje, el pan).', 'La canción es preciosa.'],
    gen_exc: ['Common exceptions', 'Masculine in -a: el día, el mapa, el problema, el tema, el idioma, el sistema, el planeta, el clima, el sofá. Feminine in -o: la mano, la foto, la moto, la radio. Remember: el agua (feminine, but takes el).', 'Tengo un problema.'],
    gen_agua: ['el agua, el aula, el hambre', 'Feminine nouns that start with a stressed a- or ha- take el and un in the singular, to avoid two a sounds: el agua, el aula, el águila, el hacha, el hambre, un alma. They stay feminine: el agua está fría, las aguas, mucha hambre.', 'El agua está muy fría.'],
    contr: ['al and del', 'a + el = al, de + el = del: voy al cine, vengo del trabajo, el coche del vecino. a la, a los, a las, de la, de los, de las never change.', 'Vamos al parque.'],
    contr_name: ['El in a name', 'When El is part of a proper name, it is not contracted in writing: viajo a El Salvador, un cuadro de El Greco, el periódico El País.', 'Mañana salgo para El Cairo.'],
    pl_s: ['Plural: + s', 'Nouns ending in an unstressed vowel, or in -á, -é, -ó, add -s: casa → casas, coche → coches, café → cafés, sofá → sofás.', 'Hay dos cafés en la mesa.'],
    pl_es: ['Plural: + es', 'Nouns ending in a consonant add -es: ciudad → ciudades, árbol → árboles, mes → meses, flor → flores, país → países, rey → reyes.', 'Viajamos a tres ciudades.'],
    pl_z: ['Plural: z → ces', 'A final -z changes to -c- before -es: lápiz → lápices, vez → veces, luz → luces, actriz → actrices, nariz → narices.', 'Te lo he dicho tres veces.'],
    pl_acc: ['Plural: accents that come and go', 'The stress stays on the same syllable, so the written accent may appear or disappear: joven → jóvenes, examen → exámenes, inglés → ingleses, canción → canciones, alemán → alemanes.', 'Los exámenes son en junio.'],
    pl_same: ['Plural: no change', 'Nouns ending in -s or -x without the stress on the last syllable keep the same form: el lunes → los lunes, la crisis → las crisis, el paraguas → los paraguas, el cumpleaños → los cumpleaños.', 'Los lunes voy al gimnasio.'],
    dem: ['este, ese, aquel', 'este, esta, estos, estas = this (near me); ese, esa, esos, esas = that (near you); aquel, aquella, aquellos, aquellas = that (over there, far from both). They agree with the noun. Esto, eso, aquello are neuter: ¿qué es esto?', '¿Te gusta este vestido?'],
    dem_time: ['Demonstratives and time', 'este for the present (esta semana, este año), ese for a time just mentioned, aquel for the distant past (en aquella época, aquel verano).', 'En aquella época no había móviles.'],
    lo_adj: ['lo + adjective', 'lo + masculine adjective makes an abstract idea: lo bueno (the good thing), lo importante (what matters), lo mejor (the best thing), lo peor.', 'Lo importante es participar.'],
    lo_que: ['lo que: what, which', 'lo que means “what” or “the thing that” when it stands for an idea, not a noun: no entiendo lo que dices, haz lo que quieras. With a known noun use el que, la que: ¿qué falda? — la que llevas.', 'No entiendo lo que dices.']
  },
  data: `
def|Me gusta mucho ___ café.|I like coffee a lot.||def;indef;none|def|el;un;—;del||def_gen|Me gusta|
def|En mi calle hay ___ panadería.|There’s a bakery in my street.||def;indef;none|indef|una;la;—;de||indef|hay|
def|Mi hermano es ___.|My brother is a doctor.|médico|def;indef;none|none|médico;un médico;el médico;uno médico||none_job|Mi hermano es|
def|Odio ___ mentiras.|I hate lies.||def;indef;none|def|las;unas;—;de||def_gen|Odio|
def|Bebo ___ con la comida.|I drink water with my meals.|agua|def;indef;none|none|agua;el agua;un agua;del agua||none_mass|Bebo|
def|Tengo ___ pregunta.|I have a question.||def;indef;none|indef|una;la;—;uno||indef|Tengo|
def|___ lunes tengo clase de yoga.|On Mondays I have a yoga class.||def;indef;none|def|Los;Unos;—;En los||def_spec|tengo clase|Days take the article: el lunes = on Monday, los lunes = on Mondays.
def|No tengo ___.|I don’t have a car.|coche|def;indef;none|none|coche;el coche;del coche;uno coche||none_mass|No tengo|
def|Ana es ___.|Ana is Peruvian.|peruana|def;indef;none|none|peruana;una peruana;la peruana;de peruana||none_job|Ana es|
def|___ tiempo es oro.|Time is money.||def;indef;none|def|El;Un;—;Lo||def_gen|es oro|
def|Quiero ___, por favor.|I’d like another coffee, please.|otro café|def;indef;none|none|otro café;un otro café;uno otro café;otra café||none_mass|Quiero|otro never takes un: otro café, otra vez.|A2
def|Es ___ muy bueno.|He’s a very good teacher.|profesor|def;indef;none|indef|un profesor;profesor;el profesor;uno profesor||none_job|muy bueno|With an adjective, the article comes back: es un profesor muy bueno.|A2
def|¿Dónde está ___ estación de tren?|Where is the train station?||def;indef;none|def|la;una;—;el||def_spec|Dónde está|
def|Me interesan mucho ___ idiomas.|I’m very interested in languages.||def;indef;none|def|los;unos;—;las||def_gen|Me interesan|
gen|___ problema es muy complicado.|The problem is very complicated.||masc;fem;elf|masc|El;La;Lo;Los||gen_exc|es muy complicado|
gen|Me duele ___ mano derecha.|My right hand hurts.||masc;fem;elf|fem|la;el;lo;las||gen_exc|derecha|
gen|¿Qué tal ___ día?|How was the day?||masc;fem;elf|masc|el;la;lo;los||gen_exc|Qué tal|
gen|___ agua del mar está fría.|The sea water is cold.||masc;fem;elf|elf|El;La;Lo;Las||gen_agua|fría|
gen|Me encanta ___ canción.|I love this song.||masc;fem;elf|fem|esta;este;esto;estas||gen_end|Me encanta|
gen|Barcelona es ___ ciudad preciosa.|Barcelona is a beautiful city.||masc;fem;elf|fem|una;un;uno;el||gen_end|preciosa|
gen|___ playa está llena de gente.|The beach is full of people.||masc;fem;elf|fem|La;El;Lo;Las||gen_a|llena|
gen|Hablo ___ idioma muy raro.|I speak a very unusual language.||masc;fem;elf|masc|un;una;la;uno||gen_exc|muy raro|
gen|Tengo ___ hambre terrible.|I’m terribly hungry.||masc;fem;elf|elf|un;una;uno;el||gen_agua|terrible|hambre is feminine (mucha hambre), but takes un in the singular.|A2
gen|Mira ___ foto de mis vacaciones.|Look at this photo from my holiday.||masc;fem;elf|fem|esta;este;esto;estas||gen_exc|de mis vacaciones|
gen|___ viaje ha sido muy largo.|The journey has been very long.||masc;fem;elf|masc|El;La;Lo;Los||gen_end|muy largo|
gen|___ libertad es muy importante.|Freedom is very important.||masc;fem;elf|fem|La;El;Lo;Las||gen_end|importante|
gen|Los alumnos esperan en ___ aula.|The pupils are waiting in the classroom.||masc;fem;elf|elf|el;la;lo;al||gen_agua|esperan|A2
gen|Necesito ___ mapa de la ciudad.|I need a map of the city.||masc;fem;elf|masc|un;una;uno;la||gen_exc|de la ciudad|
gen|Este es ___ tema del examen.|This is the topic of the exam.||masc;fem;elf|masc|el;la;lo;un la||gen_exc|del examen|A2
gen|Mi hermano tiene ___ moto nueva.|My brother has a new motorbike.||masc;fem;elf|fem|una;un;uno;el||gen_exc|nueva|
gen|¿Qué ___ hace hoy?|What’s the weather like today?||masc;fem;elf|masc|tiempo;tiempa;tiempos;el tiempo||gen_o|hace hoy|
contr|Mañana vamos ___ cine.|Tomorrow we’re going to the cinema.||al;ala;del;dela|al|al;a el;a la;del||contr|vamos|
contr|Esta es la casa ___ vecino.|This is the neighbour’s house.||al;ala;del;dela|del|del;de el;de la;al||contr|la casa|
contr|Los domingos vamos ___ playa.|On Sundays we go to the beach.||al;ala;del;dela|ala|a la;al;a el;de la||contr|vamos|
contr|Vengo ___ trabajo muy cansado.|I’m coming from work very tired.||al;ala;del;dela|del|del;de el;de la;al||contr|Vengo|
contr|Tengo que ir ___ médico.|I have to go to the doctor.||al;ala;del;dela|al|al;a el;a la;del||contr|ir|
contr|El fin ___ película es muy triste.|The end of the film is very sad.||al;ala;del;dela|dela|de la;del;de el;a la||contr|El fin|
contr|Llamo ___ abuelos todos los domingos.|I call my grandparents every Sunday.||al;ala;del;dela|ala|a mis;al;a los mis;de mis||contr|Llamo|
contr|Las llaves ___ coche están en la mesa.|The car keys are on the table.||al;ala;del;dela|del|del;de el;de la;al||contr|Las llaves|
contr|Este verano viajamos ___ Salvador.|This summer we’re travelling to El Salvador.||al;ala;del;art|art|a El;al;a la;del||contr_name|viajamos|El is part of the name, so it isn’t contracted in writing.|B1
contr|Dale el libro ___ profesor.|Give the book to the teacher.||al;ala;del;dela|al|al;a el;del;a la||contr|Dale el libro|A2
plural|Tengo dos ___.|I have two cats.|gato|pls;ples;plz;plsame|pls|gatos;gates;gatoes;gato||pl_s|dos|
plural|España tiene muchas ___ bonitas.|Spain has many beautiful cities.|ciudad|pls;ples;plz;plsame|ples|ciudades;ciudads;ciudadas;ciudad||pl_es|muchas|
plural|Te lo he dicho mil ___.|I’ve told you a thousand times.|vez|pls;ples;plz;plsame|plz|veces;vezes;vezs;vez||pl_z|mil|
plural|Los ___ voy a nadar.|On Thursdays I go swimming.|jueves|pls;ples;plz;plsame|plsame|jueves;jueveses;juevess;juevs||pl_same|Los|
plural|Los ___ de hoy usan mucho el móvil.|Young people today use their phones a lot.|joven|pls;ples;plz;plsame|ples|jóvenes;jovenes;jóvens;joven||pl_acc|Los|
plural|Necesito dos ___ para dibujar.|I need two pencils to draw.|lápiz|pls;ples;plz;plsame|plz|lápices;lápizes;lápiz;lápizs||pl_z|dos|
plural|Mis compañeros son ___.|My colleagues are English.|inglés|pls;ples;plz;plsame|ples|ingleses;inglésses;inglés;inglesés||pl_acc|Mis compañeros|A2
plural|Me gustan las ___ de este grupo.|I like this band’s songs.|canción|pls;ples;plz;plsame|ples|canciones;canciónes;cancións;canción||pl_acc|Me gustan las|A2
plural|Hemos tomado tres ___.|We’ve had three coffees.|café|pls;ples;plz;plsame|pls|cafés;caféses;cafees;café||pl_s|tres|
plural|En el parque hay muchos ___.|There are a lot of trees in the park.|árbol|pls;ples;plz;plsame|ples|árboles;árbols;arboles;árbol||pl_es|muchos|
plural|Este año tengo dos ___ importantes.|This year I have two important exams.|examen|pls;ples;plz;plsame|ples|exámenes;examenes;examens;examen||pl_acc|dos|A2
plural|Hemos olvidado los ___ en el coche.|We’ve left the umbrellas in the car.|paraguas|pls;ples;plz;plsame|plsame|paraguas;paraguases;paraguass;paragua||pl_same|los|A2
plural|Por la noche se ven las ___ de la ciudad.|At night you can see the lights of the city.|luz|pls;ples;plz;plsame|plz|luces;luzes;luzs;luz||pl_z|las|A2
plural|Hay doce ___ en un año.|There are twelve months in a year.|mes|pls;ples;plz;plsame|ples|meses;mess;mes;meses de||pl_es|doce|
dem|¿Te gusta ___ vestido que llevo?|Do you like this dress I’m wearing?|near me|este;ese;aquel|este|este;esta;esto;ese||dem|que llevo|
dem|¿Qué es ___ que tienes en la mano?|What’s that you’ve got in your hand?|near you|este;ese;aquel|ese|eso;ese;esa;esto||dem|que tienes en la mano|For something you can’t name yet, use the neuter: esto, eso, aquello.|A2
dem|Mira ___ montañas a lo lejos.|Look at those mountains in the distance.|far away|este;ese;aquel|aquel|aquellas;aquellos;aquella;estas||dem|a lo lejos|
dem|___ semana tengo mucho trabajo.|I have a lot of work this week.|now|este;ese;aquel|este|Esta;Este;Esa;Aquella||dem_time|tengo mucho trabajo|
dem|¿Me pasas ___ libro que está a tu lado?|Can you pass me that book next to you?|near you|este;ese;aquel|ese|ese;esa;eso;este||dem|a tu lado|
dem|En ___ época no había móviles.|In those days there were no mobile phones.|long ago|este;ese;aquel|aquel|aquella;aquel;esta;aquello||dem_time|época|A2
dem|___ zapatos que llevo son nuevos.|These shoes I’m wearing are new.|near me|este;ese;aquel|este|Estos;Estas;Esos;Este||dem|que llevo|
dem|¿Recuerdas ___ verano en Cádiz?|Do you remember that summer in Cádiz?|long ago|este;ese;aquel|aquel|aquel;aquella;este;aquello||dem_time|Recuerdas|A2
lo|___ importante es que estáis bien.|The important thing is that you’re all right.|important|lo;elque|lo|Lo;El;La;Los||lo_adj|importante|
lo|No entiendo ___ dices.|I don’t understand what you’re saying.||lo;elque|lo|lo que;el que;que;qué||lo_que|No entiendo|
lo|___ mejor de Madrid es la gente.|The best thing about Madrid is the people.|best|lo;elque|lo|Lo;El;La;Las||lo_adj|de Madrid|
lo|¿Qué camisa te pones? — ___ me regalaste.|Which shirt are you wearing? — The one you gave me.||lo;elque|elque|La que;Lo que;Que;El que||lo_que|camisa|camisa is feminine, so: la que.
lo|Haz ___ quieras.|Do whatever you want.||lo;elque|lo|lo que;el que;que;cual||lo_que|quieras|
lo|___ malo es que no tengo tiempo.|The bad thing is that I don’t have time.|bad|lo;elque|lo|Lo;El;La;Los||lo_adj|no tengo tiempo|
lo|Este piso no me gusta; prefiero ___ vimos ayer.|I don’t like this flat; I prefer the one we saw yesterday.||lo;elque|elque|el que;lo que;que;la que||lo_que|prefiero|
lo|___ que más me gusta es viajar.|What I like most is travelling.||lo;elque|lo|Lo;El;La;Que||lo_que|más me gusta|
`
});
