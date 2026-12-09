// Checks every grammar line of every language (each <lang>/<line>/data.js built with buildLine, and Russian's at the root):
// one gap per sentence, topics, rules and choices exist, answers point at real choices and forms, a level is set,
// "also right" forms are real alternatives, the signal word is in the sentence, and no sentence appears twice.
// Russian and German have stricter checks of their own (tools/validate.js, tools/validate_de.js).
// Run: node tools/validate_all.js [lang ...]
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const LINESJS = fs.readFileSync(path.join(ROOT, 'shared/lines.js'), 'utf8');
const LANGS = ['ru', 'de', 'fr', 'es', 'it', 'he', 'ar', 'tr', 'vi', 'uk', 'fi'];
const only = process.argv.slice(2);

function lineFiles(lang) {
  const dir = lang === 'ru' ? ROOT : path.join(ROOT, lang);
  return fs.readdirSync(dir, { withFileTypes: true }).filter(d => d.isDirectory())
    .map(d => path.join(dir, d.name, 'data.js'))
    .filter(f => fs.existsSync(f) && /buildLine\s*\(/.test(fs.readFileSync(f, 'utf8')));
}

let bad = 0, total = 0, lines = 0;
const report = (where, msg) => { bad++; console.log(where, msg); };
for (const lang of LANGS) {
  if (only.length && !only.includes(lang)) continue;
  let n0 = total;
  for (const file of lineFiles(lang)) {
    const id = path.relative(ROOT, path.dirname(file));
    const W = {}, warn = [];
    try {
      new Function('window', 'console', LINESJS)(W, { warn: (...a) => warn.push(a.join(' ')), log() {} });
      new Function('window', 'buildLine', fs.readFileSync(file, 'utf8'))(W, W.buildLine);
    } catch (e) { report(id, 'does not load: ' + e.message); continue; }
    const E = W.EXERCISE; if (!E || !E.items) { report(id, 'no EXERCISE'); continue; }
    lines++;
    warn.forEach(w => report(id, 'WARN ' + w));
    const seen = new Map();
    E.items.forEach((q, n) => {
      total++;
      const p = [];
      if ((q.ru.match(/___/g) || []).length !== 1) p.push('needs exactly one ___');
      if (E.topics && !E.topics[q.t]) p.push('unknown topic ' + q.t);
      if (q.rule && E.rules && !E.rules[q.rule]) p.push('unknown rule ' + q.rule);
      if (E.opts) q.o1.forEach(o => { if (!E.opts[o.kind]) p.push('unknown choice ' + o.kind); });
      if (q.a1 < 0 || q.a1 >= q.o1.length) p.push('answer is not one of the choices');
      if (q.a2 < 0 || q.a2 >= q.forms.length) p.push('form answer is not one of the forms');
      if (!q.forms[q.a2]) p.push('empty right form');
      const lv = q.lv || (E.levels || {})[q.t]; if (!/^[ABC][12]$/.test(lv || '')) p.push('no level (' + lv + ')');
      if (new Set(q.forms).size < 2 && !E.twoStepOnly) p.push('only one distinct form');
      if (!q.en) p.push('no English');
      if (q.cue && !q.ru.toLowerCase().includes(q.cue.toLowerCase())) p.push(`signal “${q.cue}” is not in the sentence`);
      (q.also || []).forEach(a => { if (a === q.forms[q.a2]) p.push('“also right” repeats the answer'); });
      const key = q.t + '|' + q.ru + '|' + q.forms[q.a2];   // the same sentence may drill two different topics
      if (seen.has(key)) p.push('same sentence and answer as item ' + seen.get(key)); else seen.set(key, n);
      if (p.length) report(`${id} #${n}`, p.join('; ') + ' | ' + q.ru);
    });
  }
  if (total > n0) console.log(`${lang}: ${total - n0} sentences`);
}
console.log(`total ${total} sentences in ${lines} lines, problems ${bad}`);
process.exit(bad ? 1 : 0);
