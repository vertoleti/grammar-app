/* Tableaux: French conjugation tables, articles and pronouns. Builds window.TABLES.T for tables/app.js. */
(function () {
  const P = ['je', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles'];
  const T = [];
  const one = (t, lv, key, title, sub, col, f) => T.push({ t, lv, key, title, sub, cols: ['', col], rows: P.map((p, i) => ({ h: p, cells: [f[i]] })) });
  const two = (t, lv, key, title, sub, cols, a, b) => T.push({ t, lv, key, title, sub, cols: ['', ...cols], rows: P.map((p, i) => ({ h: p, cells: [a[i], b[i]] })) });
  // Présent: [level, infinitive, English, je, tu, il, nous, vous, ils]
  [
    ['A1', 'être', 'to be', 'suis', 'es', 'est', 'sommes', 'êtes', 'sont'],
    ['A1', 'avoir', 'to have', 'ai', 'as', 'a', 'avons', 'avez', 'ont'],
    ['A1', 'parler', 'to speak', 'parle', 'parles', 'parle', 'parlons', 'parlez', 'parlent'],
    ['A1', 'aller', 'to go', 'vais', 'vas', 'va', 'allons', 'allez', 'vont'],
    ['A1', 'faire', 'to do, make', 'fais', 'fais', 'fait', 'faisons', 'faites', 'font'],
    ['A1', 'finir', 'to finish', 'finis', 'finis', 'finit', 'finissons', 'finissez', 'finissent'],
    ['A1', 'prendre', 'to take', 'prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'],
    ['A1', 'venir', 'to come', 'viens', 'viens', 'vient', 'venons', 'venez', 'viennent'],
    ['A2', 'attendre', 'to wait', 'attends', 'attends', 'attend', 'attendons', 'attendez', 'attendent'],
    ['A2', 'pouvoir', 'can', 'peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'],
    ['A2', 'vouloir', 'to want', 'veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'],
    ['A2', 'devoir', 'must', 'dois', 'dois', 'doit', 'devons', 'devez', 'doivent'],
    ['A2', 'savoir', 'to know', 'sais', 'sais', 'sait', 'savons', 'savez', 'savent'],
    ['A2', 'dire', 'to say', 'dis', 'dis', 'dit', 'disons', 'dites', 'disent'],
    ['A2', 'boire', 'to drink', 'bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'],
    ['A2', 'mettre', 'to put', 'mets', 'mets', 'met', 'mettons', 'mettez', 'mettent'],
    ['A2', 'voir', 'to see', 'vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'],
    ['A2', 'acheter', 'to buy', 'achète', 'achètes', 'achète', 'achetons', 'achetez', 'achètent'],
    ['A2', 'appeler', 'to call', 'appelle', 'appelles', 'appelle', 'appelons', 'appelez', 'appellent'],
    ['A2', 'se lever', 'to get up', 'me lève', 'te lèves', 'se lève', 'nous levons', 'vous levez', 'se lèvent'],
    ['B1', 'écrire', 'to write', 'écris', 'écris', 'écrit', 'écrivons', 'écrivez', 'écrivent'],
    ['B1', 'connaître', 'to know (a person, place)', 'connais', 'connais', 'connaît', 'connaissons', 'connaissez', 'connaissent'],
    ['B1', 'recevoir', 'to receive', 'reçois', 'reçois', 'reçoit', 'recevons', 'recevez', 'reçoivent']
  ].forEach(([lv, inf, en, ...f]) => one('pres', lv, 'pres:' + inf, inf, `${en} · présent, present tense`, 'Présent', f));
  // Passé composé + imparfait
  [
    ['A2', 'parler', 'to speak', ['ai parlé', 'as parlé', 'a parlé', 'avons parlé', 'avez parlé', 'ont parlé'], ['parlais', 'parlais', 'parlait', 'parlions', 'parliez', 'parlaient']],
    ['A2', 'aller', 'to go', ['suis allé/suis allée', 'es allé/es allée', 'est allé/est allée', 'sommes allés/sommes allées', 'êtes allé/êtes allés/êtes allée/êtes allées', 'sont allés/sont allées'], ['allais', 'allais', 'allait', 'allions', 'alliez', 'allaient']],
    ['A2', 'faire', 'to do, make', ['ai fait', 'as fait', 'a fait', 'avons fait', 'avez fait', 'ont fait'], ['faisais', 'faisais', 'faisait', 'faisions', 'faisiez', 'faisaient']],
    ['A2', 'être', 'to be', ['ai été', 'as été', 'a été', 'avons été', 'avez été', 'ont été'], ['étais', 'étais', 'était', 'étions', 'étiez', 'étaient']],
    ['A2', 'avoir', 'to have', ['ai eu', 'as eu', 'a eu', 'avons eu', 'avez eu', 'ont eu'], ['avais', 'avais', 'avait', 'avions', 'aviez', 'avaient']],
    ['B1', 'finir', 'to finish', ['ai fini', 'as fini', 'a fini', 'avons fini', 'avez fini', 'ont fini'], ['finissais', 'finissais', 'finissait', 'finissions', 'finissiez', 'finissaient']],
    ['B1', 'prendre', 'to take', ['ai pris', 'as pris', 'a pris', 'avons pris', 'avez pris', 'ont pris'], ['prenais', 'prenais', 'prenait', 'prenions', 'preniez', 'prenaient']],
    ['B1', 'venir', 'to come', ['suis venu/suis venue', 'es venu/es venue', 'est venu/est venue', 'sommes venus/sommes venues', 'êtes venu/êtes venus/êtes venue/êtes venues', 'sont venus/sont venues'], ['venais', 'venais', 'venait', 'venions', 'veniez', 'venaient']],
    ['B1', 'se lever', 'to get up', ['me suis levé/me suis levée', 't’es levé/t’es levée', 's’est levé/s’est levée', 'nous sommes levés/nous sommes levées', 'vous êtes levé/vous êtes levés/vous êtes levée/vous êtes levées', 'se sont levés/se sont levées'], ['me levais', 'te levais', 'se levait', 'nous levions', 'vous leviez', 'se levaient']],
    ['B1', 'voir', 'to see', ['ai vu', 'as vu', 'a vu', 'avons vu', 'avez vu', 'ont vu'], ['voyais', 'voyais', 'voyait', 'voyions', 'voyiez', 'voyaient']]
  ].forEach(([lv, inf, en, a, b]) => two('passe', lv, 'passe:' + inf, inf, `${en} · passé composé and imparfait`, ['Passé composé', 'Imparfait'], a, b));
  // Futur + conditionnel
  [
    ['A2', 'parler', 'to speak', ['parlerai', 'parleras', 'parlera', 'parlerons', 'parlerez', 'parleront'], ['parlerais', 'parlerais', 'parlerait', 'parlerions', 'parleriez', 'parleraient']],
    ['A2', 'être', 'to be', ['serai', 'seras', 'sera', 'serons', 'serez', 'seront'], ['serais', 'serais', 'serait', 'serions', 'seriez', 'seraient']],
    ['A2', 'avoir', 'to have', ['aurai', 'auras', 'aura', 'aurons', 'aurez', 'auront'], ['aurais', 'aurais', 'aurait', 'aurions', 'auriez', 'auraient']],
    ['B1', 'aller', 'to go', ['irai', 'iras', 'ira', 'irons', 'irez', 'iront'], ['irais', 'irais', 'irait', 'irions', 'iriez', 'iraient']],
    ['B1', 'faire', 'to do, make', ['ferai', 'feras', 'fera', 'ferons', 'ferez', 'feront'], ['ferais', 'ferais', 'ferait', 'ferions', 'feriez', 'feraient']],
    ['B1', 'venir', 'to come', ['viendrai', 'viendras', 'viendra', 'viendrons', 'viendrez', 'viendront'], ['viendrais', 'viendrais', 'viendrait', 'viendrions', 'viendriez', 'viendraient']],
    ['B1', 'pouvoir', 'can', ['pourrai', 'pourras', 'pourra', 'pourrons', 'pourrez', 'pourront'], ['pourrais', 'pourrais', 'pourrait', 'pourrions', 'pourriez', 'pourraient']],
    ['B1', 'vouloir', 'to want', ['voudrai', 'voudras', 'voudra', 'voudrons', 'voudrez', 'voudront'], ['voudrais', 'voudrais', 'voudrait', 'voudrions', 'voudriez', 'voudraient']],
    ['B1', 'voir', 'to see', ['verrai', 'verras', 'verra', 'verrons', 'verrez', 'verront'], ['verrais', 'verrais', 'verrait', 'verrions', 'verriez', 'verraient']],
    ['B1', 'finir', 'to finish', ['finirai', 'finiras', 'finira', 'finirons', 'finirez', 'finiront'], ['finirais', 'finirais', 'finirait', 'finirions', 'finiriez', 'finiraient']]
  ].forEach(([lv, inf, en, a, b]) => two('fut', lv, 'fut:' + inf, inf, `${en} · futur and conditionnel`, ['Futur', 'Conditionnel'], a, b));
  // Subjonctif présent: que je …
  [
    ['B1', 'parler', 'to speak', 'parle', 'parles', 'parle', 'parlions', 'parliez', 'parlent'],
    ['B1', 'finir', 'to finish', 'finisse', 'finisses', 'finisse', 'finissions', 'finissiez', 'finissent'],
    ['B1', 'être', 'to be', 'sois', 'sois', 'soit', 'soyons', 'soyez', 'soient'],
    ['B1', 'avoir', 'to have', 'aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'],
    ['B1', 'aller', 'to go', 'aille', 'ailles', 'aille', 'allions', 'alliez', 'aillent'],
    ['B1', 'faire', 'to do, make', 'fasse', 'fasses', 'fasse', 'fassions', 'fassiez', 'fassent'],
    ['B2', 'pouvoir', 'can', 'puisse', 'puisses', 'puisse', 'puissions', 'puissiez', 'puissent'],
    ['B2', 'savoir', 'to know', 'sache', 'saches', 'sache', 'sachions', 'sachiez', 'sachent'],
    ['B2', 'vouloir', 'to want', 'veuille', 'veuilles', 'veuille', 'voulions', 'vouliez', 'veuillent'],
    ['B2', 'prendre', 'to take', 'prenne', 'prennes', 'prenne', 'prenions', 'preniez', 'prennent'],
    ['B2', 'venir', 'to come', 'vienne', 'viennes', 'vienne', 'venions', 'veniez', 'viennent']
  ].forEach(([lv, inf, en, ...f]) => one('subj', lv, 'subj:' + inf, inf, `${en} · subjonctif présent (que je …)`, 'Subjonctif', f));
  // Articles and pronouns
  const grid = (t, lv, key, title, sub, cols, rows) => T.push({ t, lv, key, title, sub, cols, rows: rows.map(r => ({ h: r[0], cells: r.slice(1) })) });
  grid('art', 'A1', 'art:art', 'le, un, du', 'articles: type the article only', ['', 'm', 'f', 'before a vowel', 'plural'],
    [['definite', 'le', 'la', 'l’', 'les'], ['indefinite', 'un', 'une', 'un / une', 'des'], ['partitive', 'du', 'de la', 'de l’', 'des'], ['after a negation', 'de', 'de', 'd’', 'de']]);
  grid('art', 'A1', 'art:contr', 'au, du', 'à and de + the definite article', ['', 'le', 'la', 'l’', 'les'], [['à', 'au', 'à la', 'à l’', 'aux'], ['de', 'du', 'de la', 'de l’', 'des']]);
  grid('art', 'A1', 'art:poss', 'mon, ma, mes', 'possessives', ['', 'm', 'f', 'f before a vowel', 'plural'],
    [['my', 'mon', 'ma', 'mon', 'mes'], ['your (tu)', 'ton', 'ta', 'ton', 'tes'], ['his, her', 'son', 'sa', 'son', 'ses'], ['our', 'notre', 'notre', 'notre', 'nos'], ['your (vous)', 'votre', 'votre', 'votre', 'vos'], ['their', 'leur', 'leur', 'leur', 'leurs']]);
  grid('art', 'A2', 'art:dem', 'ce, cet, cette', 'demonstratives', ['', 'm', 'm before a vowel', 'f', 'plural'], [['this, that', 'ce', 'cet', 'cette', 'ces']]);
  grid('art', 'A2', 'art:beau', 'beau, bel, belle', 'irregular adjectives', ['', 'm', 'm before a vowel', 'f', 'm pl', 'f pl'],
    [['beautiful', 'beau', 'bel', 'belle', 'beaux', 'belles'], ['new', 'nouveau', 'nouvel', 'nouvelle', 'nouveaux', 'nouvelles'], ['old', 'vieux', 'vieil', 'vieille', 'vieux', 'vieilles']]);
  grid('pron', 'A2', 'pron:obj', 'me, le, lui', 'subject, direct object, indirect object and stressed pronouns', ['', 'direct', 'indirect', 'stressed'],
    [['je', 'me', 'me', 'moi'], ['tu', 'te', 'te', 'toi'], ['il', 'le', 'lui', 'lui'], ['elle', 'la', 'lui', 'elle'], ['nous', 'nous', 'nous', 'nous'], ['vous', 'vous', 'vous', 'vous'], ['ils', 'les', 'leur', 'eux'], ['elles', 'les', 'leur', 'elles']]);
  grid('pron', 'A2', 'pron:refl', 'me, te, se', 'reflexive pronouns with se laver', ['', 'présent'],
    [['je', 'me lave'], ['tu', 'te laves'], ['il / elle', 'se lave'], ['nous', 'nous lavons'], ['vous', 'vous lavez'], ['ils / elles', 'se lavent']]);
  grid('pron', 'B2', 'pron:lequel', 'lequel, auquel, duquel', 'lequel with à and de', ['', 'm', 'f', 'm pl', 'f pl'],
    [['lequel', 'lequel', 'laquelle', 'lesquels', 'lesquelles'], ['à + lequel', 'auquel', 'à laquelle', 'auxquels', 'auxquelles'], ['de + lequel', 'duquel', 'de laquelle', 'desquels', 'desquelles']]);
  window.TABLES = {
    TOP: { smart: 'Recommandé · Recommended', pres: 'Présent · Present tense', passe: 'Passé composé et imparfait · Past tenses', fut: 'Futur et conditionnel · Future and conditional', subj: 'Subjonctif · Subjunctive', art: 'Articles et adjectifs · Articles and adjectives', pron: 'Pronoms · Pronouns' },
    T
  };
})();
