/* Taulukot: Finnish conjugation and declension tables. Builds window.TABLES.T for tables/app.js.
   A cell with a / accepts either form; the first one is shown. */
(function () {
  const P = ['minä', 'sinä', 'hän', 'me', 'te', 'he'];
  const T = [];
  const one = (t, lv, key, title, sub, col, f) => T.push({ t, lv, key, title, sub, cols: ['', col], rows: P.map((p, i) => ({ h: p, cells: [f[i]] })) });
  const two = (t, lv, key, title, sub, cols, a, b) => T.push({ t, lv, key, title, sub, cols: ['', ...cols], rows: P.map((p, i) => ({ h: p, cells: [a[i], b[i]] })) });
  const grid = (t, lv, key, title, sub, cols, rows) => T.push({ t, lv, key, title, sub, cols, rows: rows.map(r => ({ h: r[0], cells: r.slice(1) })) });
  // Preesens: [level, infinitive, English, verb type, minä, sinä, hän, me, te, he]
  [
    ['A1', 'puhua', 'to speak', '1', 'puhun', 'puhut', 'puhuu', 'puhumme', 'puhutte', 'puhuvat'],
    ['A1', 'asua', 'to live', '1', 'asun', 'asut', 'asuu', 'asumme', 'asutte', 'asuvat'],
    ['A1', 'ottaa', 'to take', '1', 'otan', 'otat', 'ottaa', 'otamme', 'otatte', 'ottavat'],
    ['A1', 'lukea', 'to read', '1', 'luen', 'luet', 'lukee', 'luemme', 'luette', 'lukevat'],
    ['A1', 'olla', 'to be', '3', 'olen', 'olet', 'on', 'olemme', 'olette', 'ovat'],
    ['A1', 'syödä', 'to eat', '2', 'syön', 'syöt', 'syö', 'syömme', 'syötte', 'syövät'],
    ['A1', 'juoda', 'to drink', '2', 'juon', 'juot', 'juo', 'juomme', 'juotte', 'juovat'],
    ['A1', 'tulla', 'to come', '3', 'tulen', 'tulet', 'tulee', 'tulemme', 'tulette', 'tulevat'],
    ['A1', 'mennä', 'to go', '3', 'menen', 'menet', 'menee', 'menemme', 'menette', 'menevät'],
    ['A1', 'haluta', 'to want', '4', 'haluan', 'haluat', 'haluaa', 'haluamme', 'haluatte', 'haluavat'],
    ['A2', 'tehdä', 'to do, make', '2', 'teen', 'teet', 'tekee', 'teemme', 'teette', 'tekevät'],
    ['A2', 'nähdä', 'to see', '2', 'näen', 'näet', 'näkee', 'näemme', 'näette', 'näkevät'],
    ['A2', 'ymmärtää', 'to understand', '1', 'ymmärrän', 'ymmärrät', 'ymmärtää', 'ymmärrämme', 'ymmärrätte', 'ymmärtävät'],
    ['A2', 'tavata', 'to meet', '4', 'tapaan', 'tapaat', 'tapaa', 'tapaamme', 'tapaatte', 'tapaavat'],
    ['A2', 'tarvita', 'to need', '5', 'tarvitsen', 'tarvitset', 'tarvitsee', 'tarvitsemme', 'tarvitsette', 'tarvitsevat'],
    ['A2', 'ajatella', 'to think', '3', 'ajattelen', 'ajattelet', 'ajattelee', 'ajattelemme', 'ajattelette', 'ajattelevat'],
    ['B1', 'vanheta', 'to grow old', '6', 'vanhenen', 'vanhenet', 'vanhenee', 'vanhenemme', 'vanhenette', 'vanhenevat'],
    ['B1', 'pestä', 'to wash', '3', 'pesen', 'peset', 'pesee', 'pesemme', 'pesette', 'pesevät']
  ].forEach(([lv, inf, en, type, ...f]) => one('pres', lv, 'pres:' + inf, inf, `${en} · verb type ${type}`, 'Preesens', f));
  // Imperfekti and the negative present
  [
    ['A2', 'puhua', 'to speak', ['puhuin', 'puhuit', 'puhui', 'puhuimme', 'puhuitte', 'puhuivat'], ['en puhu', 'et puhu', 'ei puhu', 'emme puhu', 'ette puhu', 'eivät puhu']],
    ['A2', 'olla', 'to be', ['olin', 'olit', 'oli', 'olimme', 'olitte', 'olivat'], ['en ole', 'et ole', 'ei ole', 'emme ole', 'ette ole', 'eivät ole']],
    ['A2', 'ottaa', 'to take', ['otin', 'otit', 'otti', 'otimme', 'otitte', 'ottivat'], ['en ota', 'et ota', 'ei ota', 'emme ota', 'ette ota', 'eivät ota']],
    ['A2', 'syödä', 'to eat', ['söin', 'söit', 'söi', 'söimme', 'söitte', 'söivät'], ['en syö', 'et syö', 'ei syö', 'emme syö', 'ette syö', 'eivät syö']],
    ['A2', 'tehdä', 'to do', ['tein', 'teit', 'teki', 'teimme', 'teitte', 'tekivät'], ['en tee', 'et tee', 'ei tee', 'emme tee', 'ette tee', 'eivät tee']],
    ['B1', 'haluta', 'to want', ['halusin', 'halusit', 'halusi', 'halusimme', 'halusitte', 'halusivat'], ['en halua', 'et halua', 'ei halua', 'emme halua', 'ette halua', 'eivät halua']],
    ['B1', 'tietää', 'to know', ['tiesin', 'tiesit', 'tiesi', 'tiesimme', 'tiesitte', 'tiesivät'], ['en tiedä', 'et tiedä', 'ei tiedä', 'emme tiedä', 'ette tiedä', 'eivät tiedä']]
  ].forEach(([lv, inf, en, past, neg]) => two('past', lv, 'past:' + inf, inf, `${en} · past tense and present negative`, ['Imperfekti', 'Kielteinen'], past, neg));
  // Perfekti and konditionaali
  [
    ['B1', 'tulla', 'to come', ['olen tullut', 'olet tullut', 'on tullut', 'olemme tulleet', 'olette tulleet', 'ovat tulleet'], ['tulisin', 'tulisit', 'tulisi', 'tulisimme', 'tulisitte', 'tulisivat']],
    ['B1', 'lukea', 'to read', ['olen lukenut', 'olet lukenut', 'on lukenut', 'olemme lukeneet', 'olette lukeneet', 'ovat lukeneet'], ['lukisin', 'lukisit', 'lukisi', 'lukisimme', 'lukisitte', 'lukisivat']],
    ['B1', 'syödä', 'to eat', ['olen syönyt', 'olet syönyt', 'on syönyt', 'olemme syöneet', 'olette syöneet', 'ovat syöneet'], ['söisin', 'söisit', 'söisi', 'söisimme', 'söisitte', 'söisivät']],
    ['B1', 'haluta', 'to want', ['olen halunnut', 'olet halunnut', 'on halunnut', 'olemme halunneet', 'olette halunneet', 'ovat halunneet'], ['haluaisin', 'haluaisit', 'haluaisi', 'haluaisimme', 'haluaisitte', 'haluaisivat']]
  ].forEach(([lv, inf, en, perf, cond]) => two('cond', lv, 'cond:' + inf, inf, `${en} · perfect and conditional`, ['Perfekti', 'Konditionaali'], perf, cond));
  // Imperatiivi and passiivi
  grid('imp', 'A2', 'imp:all', 'puhu, puhukaa, älä puhu', 'imperative: sinä, te, and negative', ['', 'sinä', 'te', 'älä', 'älkää'],
    [['puhua', 'puhu', 'puhukaa', 'älä puhu', 'älkää puhuko'], ['ottaa', 'ota', 'ottakaa', 'älä ota', 'älkää ottako'], ['syödä', 'syö', 'syökää', 'älä syö', 'älkää syökö'], ['tulla', 'tule', 'tulkaa', 'älä tule', 'älkää tulko'], ['mennä', 'mene', 'menkää', 'älä mene', 'älkää menkö'], ['tehdä', 'tee', 'tehkää', 'älä tee', 'älkää tehkö']]);
  grid('imp', 'B1', 'pass:all', 'puhutaan, puhuttiin', 'passive: present, past, negative', ['', 'preesens', 'imperfekti', 'kielteinen'],
    [['puhua', 'puhutaan', 'puhuttiin', 'ei puhuta'], ['ottaa', 'otetaan', 'otettiin', 'ei oteta'], ['syödä', 'syödään', 'syötiin', 'ei syödä'], ['mennä', 'mennään', 'mentiin', 'ei mennä'], ['tehdä', 'tehdään', 'tehtiin', 'ei tehdä'], ['haluta', 'halutaan', 'haluttiin', 'ei haluta']]);
  // Substantiivit
  const C = ['Nominatiivi', 'Genetiivi', 'Partitiivi', 'Inessiivi', 'Elatiivi', 'Illatiivi', 'Adessiivi', 'Ablatiivi', 'Allatiivi', 'Essiivi', 'Translatiivi'];
  const nouns = (lv, key, title, sub, cols, ...words) => grid('noun', lv, key, title, sub, ['', ...cols], C.map((c, i) => [c, ...words.map(w => w[i])]));
  nouns('A2', 'noun:vowel', 'talo, kauppa, katu', 'vowel stems with gradation', ['talo', 'kauppa', 'katu'],
    ['talo', 'talon', 'taloa', 'talossa', 'talosta', 'taloon', 'talolla', 'talolta', 'talolle', 'talona', 'taloksi'],
    ['kauppa', 'kaupan', 'kauppaa', 'kaupassa', 'kaupasta', 'kauppaan', 'kaupalla', 'kaupalta', 'kaupalle', 'kauppana', 'kaupaksi'],
    ['katu', 'kadun', 'katua', 'kadussa', 'kadusta', 'katuun', 'kadulla', 'kadulta', 'kadulle', 'katuna', 'kaduksi']);
  nouns('A2', 'noun:ie', 'kivi, huone, pöytä', 'words in -i, -e and front vowels', ['kivi', 'huone', 'pöytä'],
    ['kivi', 'kiven', 'kiveä', 'kivessä', 'kivestä', 'kiveen', 'kivellä', 'kiveltä', 'kivelle', 'kivenä', 'kiveksi'],
    ['huone', 'huoneen', 'huonetta', 'huoneessa', 'huoneesta', 'huoneeseen', 'huoneella', 'huoneelta', 'huoneelle', 'huoneena', 'huoneeksi'],
    ['pöytä', 'pöydän', 'pöytää', 'pöydässä', 'pöydästä', 'pöytään', 'pöydällä', 'pöydältä', 'pöydälle', 'pöytänä', 'pöydäksi']);
  nouns('B1', 'noun:cons', 'ihminen, avain, kysymys', 'consonant stems', ['ihminen', 'avain', 'kysymys'],
    ['ihminen', 'ihmisen', 'ihmistä', 'ihmisessä', 'ihmisestä', 'ihmiseen', 'ihmisellä', 'ihmiseltä', 'ihmiselle', 'ihmisenä', 'ihmiseksi'],
    ['avain', 'avaimen', 'avainta', 'avaimessa', 'avaimesta', 'avaimeen', 'avaimella', 'avaimelta', 'avaimelle', 'avaimena', 'avaimeksi'],
    ['kysymys', 'kysymyksen', 'kysymystä', 'kysymyksessä', 'kysymyksestä', 'kysymykseen', 'kysymyksellä', 'kysymykseltä', 'kysymykselle', 'kysymyksenä', 'kysymykseksi']);
  nouns('B1', 'noun:pl', 'talot, kirjat, ihmiset', 'plural', ['talo', 'kirja', 'ihminen'],
    ['talot', 'talojen', 'taloja', 'taloissa', 'taloista', 'taloihin', 'taloilla', 'taloilta', 'taloille', 'taloina', 'taloiksi'],
    ['kirjat', 'kirjojen', 'kirjoja', 'kirjoissa', 'kirjoista', 'kirjoihin', 'kirjoilla', 'kirjoilta', 'kirjoille', 'kirjoina', 'kirjoiksi'],
    ['ihmiset', 'ihmisten / ihmisien', 'ihmisiä', 'ihmisissä', 'ihmisistä', 'ihmisiin', 'ihmisillä', 'ihmisiltä', 'ihmisille', 'ihmisinä', 'ihmisiksi']);
  // Pronominit
  grid('pron', 'A2', 'pron:pers', 'minä, minun, minua', 'personal pronouns', ['', 'minä', 'sinä', 'hän', 'me', 'te', 'he'],
    [['Nominatiivi', 'minä', 'sinä', 'hän', 'me', 'te', 'he'], ['Genetiivi', 'minun', 'sinun', 'hänen', 'meidän', 'teidän', 'heidän'], ['Partitiivi', 'minua', 'sinua', 'häntä', 'meitä', 'teitä', 'heitä'], ['Akkusatiivi', 'minut', 'sinut', 'hänet', 'meidät', 'teidät', 'heidät'], ['Inessiivi', 'minussa', 'sinussa', 'hänessä', 'meissä', 'teissä', 'heissä'], ['Elatiivi', 'minusta', 'sinusta', 'hänestä', 'meistä', 'teistä', 'heistä'], ['Illatiivi', 'minuun', 'sinuun', 'häneen', 'meihin', 'teihin', 'heihin'], ['Adessiivi', 'minulla', 'sinulla', 'hänellä', 'meillä', 'teillä', 'heillä'], ['Ablatiivi', 'minulta', 'sinulta', 'häneltä', 'meiltä', 'teiltä', 'heiltä'], ['Allatiivi', 'minulle', 'sinulle', 'hänelle', 'meille', 'teille', 'heille']]);
  grid('pron', 'B1', 'pron:poss', 'kirjani, kirjasi', 'possessive suffixes', ['', 'kirja', 'talossa', 'äidille'],
    [['minun', 'kirjani', 'talossani', 'äidilleni'], ['sinun', 'kirjasi', 'talossasi', 'äidillesi'], ['hänen', 'kirjansa', 'talossaan / talossansa', 'äidilleen / äidillensä'], ['meidän', 'kirjamme', 'talossamme', 'äidillemme'], ['teidän', 'kirjanne', 'talossanne', 'äidillenne'], ['heidän', 'kirjansa', 'talossaan / talossansa', 'äidilleen / äidillensä']]);
  // Adjektiivit
  grid('adj', 'A2', 'adj:comp', 'iso, isompi, isoin', 'comparison', ['', 'positiivi', 'komparatiivi', 'superlatiivi'],
    [['big', 'iso', 'isompi', 'isoin'], ['old', 'vanha', 'vanhempi', 'vanhin'], ['cheap', 'halpa', 'halvempi', 'halvin'], ['fast', 'nopea', 'nopeampi', 'nopein'], ['beautiful', 'kaunis', 'kauniimpi', 'kaunein'], ['warm', 'lämmin', 'lämpimämpi', 'lämpimin'], ['good', 'hyvä', 'parempi', 'paras'], ['long', 'pitkä', 'pidempi / pitempi', 'pisin']]);
  window.TABLES = {
    TOP: { smart: 'Suositellut · Recommended', pres: 'Preesens · Present tense', past: 'Imperfekti ja kielto · Past and negative', cond: 'Perfekti ja konditionaali · Perfect and conditional', imp: 'Imperatiivi ja passiivi · Imperative and passive', noun: 'Substantiivit · Nouns', adj: 'Adjektiivit · Adjectives', pron: 'Pronominit · Pronouns' },
    T
  };
})();
