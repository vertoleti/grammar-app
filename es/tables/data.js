/* Tablas: Spanish conjugation tables, articles, possessives and pronouns. Builds window.TABLES.T for tables/app.js. */
(function () {
  const P = ['yo', 'tú', 'él / ella / usted', 'nosotros', 'vosotros', 'ellos / ustedes'];
  const T = [];
  const one = (t, lv, key, title, sub, col, f) => T.push({ t, lv, key, title, sub, cols: ['', col], rows: P.map((p, i) => ({ h: p, cells: [f[i]] })) });
  const two = (t, lv, key, title, sub, cols, a, b) => T.push({ t, lv, key, title, sub, cols: ['', ...cols], rows: P.map((p, i) => ({ h: p, cells: [a[i], b[i]] })) });
  // Presente: [level, infinitive, English, yo, tú, él, nosotros, vosotros, ellos]
  [
    ['A1', 'hablar', 'to speak', 'hablo', 'hablas', 'habla', 'hablamos', 'habláis', 'hablan'],
    ['A1', 'comer', 'to eat', 'como', 'comes', 'come', 'comemos', 'coméis', 'comen'],
    ['A1', 'vivir', 'to live', 'vivo', 'vives', 'vive', 'vivimos', 'vivís', 'viven'],
    ['A1', 'ser', 'to be', 'soy', 'eres', 'es', 'somos', 'sois', 'son'],
    ['A1', 'estar', 'to be', 'estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
    ['A1', 'tener', 'to have', 'tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'],
    ['A1', 'ir', 'to go', 'voy', 'vas', 'va', 'vamos', 'vais', 'van'],
    ['A1', 'hacer', 'to do, make', 'hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen'],
    ['A1', 'querer', 'to want', 'quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren'],
    ['A1', 'poder', 'can', 'puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden'],
    ['A1', 'llamarse', 'to be called', 'me llamo', 'te llamas', 'se llama', 'nos llamamos', 'os llamáis', 'se llaman'],
    ['A2', 'venir', 'to come', 'vengo', 'vienes', 'viene', 'venimos', 'venís', 'vienen'],
    ['A2', 'decir', 'to say', 'digo', 'dices', 'dice', 'decimos', 'decís', 'dicen'],
    ['A2', 'pedir', 'to ask for', 'pido', 'pides', 'pide', 'pedimos', 'pedís', 'piden'],
    ['A2', 'dormir', 'to sleep', 'duermo', 'duermes', 'duerme', 'dormimos', 'dormís', 'duermen'],
    ['A2', 'jugar', 'to play', 'juego', 'juegas', 'juega', 'jugamos', 'jugáis', 'juegan'],
    ['A2', 'saber', 'to know', 'sé', 'sabes', 'sabe', 'sabemos', 'sabéis', 'saben'],
    ['A2', 'conocer', 'to know (a person, place)', 'conozco', 'conoces', 'conoce', 'conocemos', 'conocéis', 'conocen'],
    ['A2', 'poner', 'to put', 'pongo', 'pones', 'pone', 'ponemos', 'ponéis', 'ponen'],
    ['A2', 'salir', 'to go out', 'salgo', 'sales', 'sale', 'salimos', 'salís', 'salen'],
    ['A2', 'oír', 'to hear', 'oigo', 'oyes', 'oye', 'oímos', 'oís', 'oyen'],
    ['B1', 'seguir', 'to follow', 'sigo', 'sigues', 'sigue', 'seguimos', 'seguís', 'siguen'],
    ['B1', 'conducir', 'to drive', 'conduzco', 'conduces', 'conduce', 'conducimos', 'conducís', 'conducen']
  ].forEach(([lv, inf, en, ...f]) => one('pres', lv, 'pres:' + inf, inf, `${en} · presente, present tense`, 'Presente', f));
  // Indefinido + imperfecto
  [
    ['A2', 'hablar', 'to speak', ['hablé', 'hablaste', 'habló', 'hablamos', 'hablasteis', 'hablaron'], ['hablaba', 'hablabas', 'hablaba', 'hablábamos', 'hablabais', 'hablaban']],
    ['A2', 'comer', 'to eat', ['comí', 'comiste', 'comió', 'comimos', 'comisteis', 'comieron'], ['comía', 'comías', 'comía', 'comíamos', 'comíais', 'comían']],
    ['A2', 'vivir', 'to live', ['viví', 'viviste', 'vivió', 'vivimos', 'vivisteis', 'vivieron'], ['vivía', 'vivías', 'vivía', 'vivíamos', 'vivíais', 'vivían']],
    ['A2', 'ser / ir', 'to be / to go', ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'], ['era / iba', 'eras / ibas', 'era / iba', 'éramos / íbamos', 'erais / ibais', 'eran / iban']],
    ['A2', 'tener', 'to have', ['tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvisteis', 'tuvieron'], ['tenía', 'tenías', 'tenía', 'teníamos', 'teníais', 'tenían']],
    ['A2', 'estar', 'to be', ['estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvisteis', 'estuvieron'], ['estaba', 'estabas', 'estaba', 'estábamos', 'estabais', 'estaban']],
    ['A2', 'hacer', 'to do, make', ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron'], ['hacía', 'hacías', 'hacía', 'hacíamos', 'hacíais', 'hacían']],
    ['B1', 'poder', 'can', ['pude', 'pudiste', 'pudo', 'pudimos', 'pudisteis', 'pudieron'], ['podía', 'podías', 'podía', 'podíamos', 'podíais', 'podían']],
    ['B1', 'decir', 'to say', ['dije', 'dijiste', 'dijo', 'dijimos', 'dijisteis', 'dijeron'], ['decía', 'decías', 'decía', 'decíamos', 'decíais', 'decían']],
    ['B1', 'venir', 'to come', ['vine', 'viniste', 'vino', 'vinimos', 'vinisteis', 'vinieron'], ['venía', 'venías', 'venía', 'veníamos', 'veníais', 'venían']],
    ['B1', 'pedir', 'to ask for', ['pedí', 'pediste', 'pidió', 'pedimos', 'pedisteis', 'pidieron'], ['pedía', 'pedías', 'pedía', 'pedíamos', 'pedíais', 'pedían']],
    ['B1', 'dormir', 'to sleep', ['dormí', 'dormiste', 'durmió', 'dormimos', 'dormisteis', 'durmieron'], ['dormía', 'dormías', 'dormía', 'dormíamos', 'dormíais', 'dormían']],
    ['B1', 'ver', 'to see', ['vi', 'viste', 'vio', 'vimos', 'visteis', 'vieron'], ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían']],
    ['B1', 'leer', 'to read', ['leí', 'leíste', 'leyó', 'leímos', 'leísteis', 'leyeron'], ['leía', 'leías', 'leía', 'leíamos', 'leíais', 'leían']]
  ].forEach(([lv, inf, en, a, b]) => two('past', lv, 'past:' + inf, inf, `${en} · indefinido and imperfecto`, ['Indefinido', 'Imperfecto'], a, b));
  // Pretérito perfecto (he + participle)
  [
    ['A2', 'hablar', 'to speak', 'hablado'], ['A2', 'comer', 'to eat', 'comido'], ['A2', 'hacer', 'to do, make', 'hecho'], ['A2', 'ver', 'to see', 'visto'],
    ['B1', 'escribir', 'to write', 'escrito'], ['B1', 'volver', 'to come back', 'vuelto'], ['B1', 'decir', 'to say', 'dicho'], ['B1', 'poner', 'to put', 'puesto'], ['B1', 'abrir', 'to open', 'abierto']
  ].forEach(([lv, inf, en, pp]) => one('perf', lv, 'perf:' + inf, inf, `${en} · pretérito perfecto`, 'Perfecto', ['he', 'has', 'ha', 'hemos', 'habéis', 'han'].map(h => h + ' ' + pp)));
  // Futuro + condicional
  [
    ['A2', 'hablar', 'to speak', 'hablar'], ['A2', 'comer', 'to eat', 'comer'], ['A2', 'tener', 'to have', 'tendr'], ['A2', 'hacer', 'to do, make', 'har'],
    ['B1', 'poder', 'can', 'podr'], ['B1', 'decir', 'to say', 'dir'], ['B1', 'salir', 'to go out', 'saldr'], ['B1', 'venir', 'to come', 'vendr'], ['B1', 'saber', 'to know', 'sabr'],
    ['B1', 'poner', 'to put', 'pondr'], ['B1', 'querer', 'to want', 'querr'], ['B1', 'haber', 'to have (aux.)', 'habr']
  ].forEach(([lv, inf, en, st]) => two('fut', lv, 'fut:' + inf, inf, `${en} · futuro and condicional`, ['Futuro', 'Condicional'],
    ['é', 'ás', 'á', 'emos', 'éis', 'án'].map(e => st + e), ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'].map(e => st + e)));
  // Subjuntivo presente + imperfecto (-ra)
  [
    ['B1', 'hablar', 'to speak', ['hable', 'hables', 'hable', 'hablemos', 'habléis', 'hablen'], 'habla'],
    ['B1', 'comer', 'to eat', ['coma', 'comas', 'coma', 'comamos', 'comáis', 'coman'], 'comie'],
    ['B1', 'vivir', 'to live', ['viva', 'vivas', 'viva', 'vivamos', 'viváis', 'vivan'], 'vivie'],
    ['B1', 'tener', 'to have', ['tenga', 'tengas', 'tenga', 'tengamos', 'tengáis', 'tengan'], 'tuvie'],
    ['B1', 'hacer', 'to do, make', ['haga', 'hagas', 'haga', 'hagamos', 'hagáis', 'hagan'], 'hicie'],
    ['B1', 'ser', 'to be', ['sea', 'seas', 'sea', 'seamos', 'seáis', 'sean'], 'fue'],
    ['B1', 'ir', 'to go', ['vaya', 'vayas', 'vaya', 'vayamos', 'vayáis', 'vayan'], 'fue'],
    ['B1', 'estar', 'to be', ['esté', 'estés', 'esté', 'estemos', 'estéis', 'estén'], 'estuvie'],
    ['B2', 'poder', 'can', ['pueda', 'puedas', 'pueda', 'podamos', 'podáis', 'puedan'], 'pudie'],
    ['B2', 'querer', 'to want', ['quiera', 'quieras', 'quiera', 'queramos', 'queráis', 'quieran'], 'quisie'],
    ['B2', 'saber', 'to know', ['sepa', 'sepas', 'sepa', 'sepamos', 'sepáis', 'sepan'], 'supie'],
    ['B2', 'decir', 'to say', ['diga', 'digas', 'diga', 'digamos', 'digáis', 'digan'], 'dije'],
    ['B2', 'pedir', 'to ask for', ['pida', 'pidas', 'pida', 'pidamos', 'pidáis', 'pidan'], 'pidie'],
    ['B2', 'haber', 'to have (aux.)', ['haya', 'hayas', 'haya', 'hayamos', 'hayáis', 'hayan'], 'hubie']
  ].forEach(([lv, inf, en, a, st]) => {
    const acc = s => s.replace(/([aeiou])([^aeiou]*)$/, (m, v, c) => ({ a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' }[v] + c));
    two('subj', lv, 'subj:' + inf, inf, `${en} · subjuntivo presente and imperfecto (que yo …)`, ['Presente', 'Imperfecto'], a,
      ['ra', 'ras', 'ra', 'ramos', 'rais', 'ran'].map((e, i) => (i === 3 ? acc(st) : st) + e));
  });
  // Imperativo: tú, usted, vosotros, ustedes; and the negative tú form
  const IMP = ['tú', 'usted', 'vosotros', 'ustedes', 'no (tú)'];
  [
    ['B1', 'hablar', 'to speak', 'habla', 'hable', 'hablad', 'hablen', 'no hables'],
    ['B1', 'comer', 'to eat', 'come', 'coma', 'comed', 'coman', 'no comas'],
    ['B1', 'escribir', 'to write', 'escribe', 'escriba', 'escribid', 'escriban', 'no escribas'],
    ['B1', 'venir', 'to come', 'ven', 'venga', 'venid', 'vengan', 'no vengas'],
    ['B1', 'hacer', 'to do, make', 'haz', 'haga', 'haced', 'hagan', 'no hagas'],
    ['B1', 'decir', 'to say', 'di', 'diga', 'decid', 'digan', 'no digas'],
    ['B1', 'ir', 'to go', 've', 'vaya', 'id', 'vayan', 'no vayas'],
    ['B1', 'poner', 'to put', 'pon', 'ponga', 'poned', 'pongan', 'no pongas'],
    ['B2', 'tener', 'to have', 'ten', 'tenga', 'tened', 'tengan', 'no tengas'],
    ['B2', 'salir', 'to go out', 'sal', 'salga', 'salid', 'salgan', 'no salgas'],
    ['B2', 'ser', 'to be', 'sé', 'sea', 'sed', 'sean', 'no seas']
  ].forEach(([lv, inf, en, ...f]) => T.push({ t: 'imp', lv, key: 'imp:' + inf, title: inf, sub: `${en} · imperativo`, cols: ['', 'Imperativo'], rows: IMP.map((p, i) => ({ h: p, cells: [f[i]] })) }));
  // Articles, possessives and pronouns
  const grid = (t, lv, key, title, sub, cols, rows) => T.push({ t, lv, key, title, sub, cols, rows: rows.map(r => ({ h: r[0], cells: r.slice(1) })) });
  grid('art', 'A1', 'art:art', 'el, la, un, una', 'articles', ['', 'm', 'f', 'm pl', 'f pl'],
    [['definite', 'el', 'la', 'los', 'las'], ['indefinite', 'un', 'una', 'unos', 'unas']]);
  grid('art', 'A1', 'art:contr', 'al, del', 'a and de + the definite article', ['', 'el', 'la', 'los', 'las'], [['a', 'al', 'a la', 'a los', 'a las'], ['de', 'del', 'de la', 'de los', 'de las']]);
  grid('art', 'A1', 'art:poss', 'mi, tu, su', 'possessives before the noun', ['', 'm', 'f', 'm pl', 'f pl'],
    [['my', 'mi', 'mi', 'mis', 'mis'], ['your (tú)', 'tu', 'tu', 'tus', 'tus'], ['his, her, your (usted)', 'su', 'su', 'sus', 'sus'], ['our', 'nuestro', 'nuestra', 'nuestros', 'nuestras'], ['your (vosotros)', 'vuestro', 'vuestra', 'vuestros', 'vuestras'], ['their, your (ustedes)', 'su', 'su', 'sus', 'sus']]);
  grid('art', 'A2', 'art:posslong', 'mío, tuyo, suyo', 'possessives after the noun and el mío', ['', 'm', 'f', 'm pl', 'f pl'],
    [['mine', 'mío', 'mía', 'míos', 'mías'], ['yours (tú)', 'tuyo', 'tuya', 'tuyos', 'tuyas'], ['his, hers, yours', 'suyo', 'suya', 'suyos', 'suyas'], ['ours', 'nuestro', 'nuestra', 'nuestros', 'nuestras']]);
  grid('art', 'A1', 'art:dem', 'este, ese, aquel', 'demonstratives', ['', 'm', 'f', 'm pl', 'f pl', 'neuter'],
    [['this', 'este', 'esta', 'estos', 'estas', 'esto'], ['that', 'ese', 'esa', 'esos', 'esas', 'eso'], ['that (over there)', 'aquel', 'aquella', 'aquellos', 'aquellas', 'aquello']]);
  grid('pron', 'A2', 'pron:obj', 'me, lo, le', 'direct object, indirect object and after a preposition', ['', 'direct', 'indirect', 'after a preposition'],
    [['yo', 'me', 'me', 'mí'], ['tú', 'te', 'te', 'ti'], ['él', 'lo', 'le', 'él'], ['ella', 'la', 'le', 'ella'], ['usted', 'lo / la', 'le', 'usted'], ['nosotros', 'nos', 'nos', 'nosotros'], ['vosotros', 'os', 'os', 'vosotros'], ['ellos', 'los', 'les', 'ellos'], ['ellas', 'las', 'les', 'ellas']]);
  grid('pron', 'A1', 'pron:refl', 'me, te, se', 'reflexive pronouns with levantarse', ['', 'presente'],
    [['yo', 'me levanto'], ['tú', 'te levantas'], ['él / ella', 'se levanta'], ['nosotros', 'nos levantamos'], ['vosotros', 'os levantáis'], ['ellos / ellas', 'se levantan']]);
  grid('pron', 'A1', 'pron:gustar', 'me gusta, me gustan', 'gustar with one thing and with several', ['', 'one thing', 'several'],
    [['a mí', 'me gusta', 'me gustan'], ['a ti', 'te gusta', 'te gustan'], ['a él / ella', 'le gusta', 'le gustan'], ['a nosotros', 'nos gusta', 'nos gustan'], ['a vosotros', 'os gusta', 'os gustan'], ['a ellos', 'les gusta', 'les gustan']]);
  window.TABLES = {
    TOP: { smart: 'Recomendado · Recommended', pres: 'Presente · Present tense', past: 'Indefinido e imperfecto · Past tenses', perf: 'Pretérito perfecto · Present perfect', fut: 'Futuro y condicional · Future and conditional', subj: 'Subjuntivo · Subjunctive', imp: 'Imperativo · Imperative', art: 'Artículos y posesivos · Articles and possessives', pron: 'Pronombres · Pronouns' },
    T
  };
})();
