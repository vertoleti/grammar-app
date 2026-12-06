/* The streak tree on the Progress tab. It grows a little with every day of the streak:
   new branch levels keep appearing for about two and a half months, the trunk keeps thickening, the crown gets denser,
   grass and flowers spread on the ground, blossoms come at two weeks, fruit at a month, birds at two months,
   gold at a hundred days and roots at a year.
   The shape is seeded, so the tree keeps its form from day to day and only gets bigger.
   When the tree comes into view, what grew since you last looked is animated (branches draw in, leaves pop),
   then the crown sways gently. GRTree.render(el, streak, best, today) fills el. */
(function () {
  const STAGES = [[0, 'Seed'], [1, 'Sprout'], [3, 'Seedling'], [7, 'Sapling'], [14, 'Young tree'], [30, 'Tree in fruit'], [60, 'Big tree'], [100, 'Golden tree'], [200, 'Old tree'], [365, 'Ancient tree']];
  const MAXD = 9;
  const G = n => 1 + 2.25 * Math.log(1 + Math.max(0, n) / 1.5);   // grown levels, continuous (trunk = level 0)
  const born = d => d < 1 ? 0 : Math.ceil(1.5 * (Math.exp((d - 1) / 2.25) - 1));   // the streak day a level first shows
  function rnd(seed) { let s = seed >>> 0 || 7; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
  const hash = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const stage = n => { let s = STAGES[0]; STAGES.forEach(x => { if (n >= x[0]) s = x; }); return s; };
  const nextStage = n => STAGES.find(x => x[0] > n);

  // the tree as segments and tips, in a 200 × 200 box with the root at (100, 186)
  function build(n) {
    const g = Math.min(G(n), MAXD + 1), segs = [], tips = [];
    const L0 = 24 + 30 * (1 - Math.exp(-n / 30)), W0 = 2.2 + 7 * (1 - Math.exp(-n / 40)) + 4 * (1 - Math.exp(-n / 300));
    (function grow(id, d, x, y, a, len, w) {
      const f = Math.max(0, Math.min(1, g - d)); if (!f) return;
      const r = rnd(hash(id)), bend = (r() - .5) * .35;
      const l = len * f, x2 = x + Math.sin(a) * l, y2 = y - Math.cos(a) * l;
      const cx = x + Math.sin(a + bend) * l * .55, cy = y - Math.cos(a + bend) * l * .55;
      segs.push({ d, x, y, x2, y2, cx, cy, w: Math.max(.6, w * (.55 + .45 * f)), len: l, born: born(d) });
      const kids = d < MAXD && g - d > 1 ? (d >= 2 && r() < .35 ? 3 : 2) : 0;
      if (!kids) { tips.push({ d, x: x2, y: y2, f, id, born: born(d) }); return; }
      if (d >= 2 && g - d < 3.2) tips.push({ d, x: x2, y: y2, f: .75, id: id + 'i', born: born(d + 1), inner: true });   // leaves inside the crown too
      const spread = (.34 + r() * .26) * (1 - d * .04);
      for (let k = 0; k < kids; k++) {
        const t = kids === 2 ? (k ? 1 : -1) : k - 1;
        // branches lean back towards the light, so the crown stays round instead of drooping
        grow(id + k, d + 1, x2, y2, (a + t * spread + (r() - .5) * .2) * .86, len * (.72 + r() * .1), w * .66);
      }
    })('t', 0, 100, 186, 0, L0, W0);
    return { segs, tips };
  }

  function svg(n, seen) {
    const { segs, tips } = build(n);
    // fit: grow freely, shrink only when the crown would leave the box
    let minX = 100, maxX = 100, minY = 186;
    segs.forEach(s => { minX = Math.min(minX, s.x2 - 8); maxX = Math.max(maxX, s.x2 + 8); minY = Math.min(minY, s.y2 - 9); });
    const sc = Math.min(1, 176 / (186 - minY), 92 / Math.max(100 - minX, maxX - 100));
    const isNew = b => b > seen;
    const LEAF = n >= 100 ? ['#3f9b4f', '#4caf50', '#2e7d32', '#d9a520', '#e8b830', '#38913f'] : ['#3f9b4f', '#4caf50', '#2e7d32', '#66bb6a', '#38913f'];
    let br = '', lv = '';
    segs.forEach(s => {
      const nw = isNew(s.born);
      br += `<path class="br${nw ? ' nw' : ''}" d="M${s.x.toFixed(1)} ${s.y.toFixed(1)}Q${s.cx.toFixed(1)} ${s.cy.toFixed(1)} ${s.x2.toFixed(1)} ${s.y2.toFixed(1)}" stroke-width="${s.w.toFixed(2)}" stroke-dasharray="${(s.len + 2).toFixed(1)}" style="--l:${(s.len + 2).toFixed(1)};--d:${s.d}"/>`;
    });
    const edge = Math.max(...tips.map(t => t.d)) - 1, today = seen >= 0 && seen < n;   // a new day: the outer leaves pop again
    tips.forEach((t, i) => {
      const r = rnd(hash(t.id + 'L')), nw = isNew(t.born) || (today && t.d >= edge), big = (n < 1 ? 3.2 : 2.6 + 3.4 * t.f) * (t.d < 2 ? .9 : 1);
      const k = n < 1 ? 2 : 2 + Math.floor(r() * 2) + (n >= 120 && r() < .5 ? 1 : 0);
      for (let j = 0; j < k; j++) {
        const ox = (r() - .5) * big * 1.6, oy = (r() - .5) * big * 1.4, c = LEAF[Math.floor(r() * LEAF.length)];
        lv += `<ellipse class="lf${nw ? ' nw' : ''}" cx="${(t.x + ox).toFixed(1)}" cy="${(t.y + oy).toFixed(1)}" rx="${(big * (.8 + r() * .4)).toFixed(1)}" ry="${(big * (.65 + r() * .3)).toFixed(1)}" fill="${c}" style="--d:${t.d}"/>`;
      }
      const pick = r();
      if (n >= 14 && pick < .14 + Math.min(.12, n / 2000)) lv += `<circle class="bl${nw ? ' nw' : ''}" cx="${(t.x + (r() - .5) * 4).toFixed(1)}" cy="${(t.y - 1).toFixed(1)}" r="${(1.6 + r()).toFixed(1)}" style="--d:${t.d + 1}"/>`;
      else if (n >= 30 && pick > .9 - Math.min(.1, n / 3000)) lv += `<circle class="fr${nw ? ' nw' : ''}" cx="${(t.x + (r() - .5) * 4).toFixed(1)}" cy="${(t.y + 2).toFixed(1)}" r="${(2 + r() * .8).toFixed(1)}" style="--d:${t.d + 1}"/>`;
    });
    let gd = '';
    const gr = rnd(99), tufts = Math.min(16, Math.floor(n / 5)), flowers = Math.max(0, Math.min(12, Math.floor((n - 10) / 8)));
    for (let i = 0; i < tufts; i++) { const x = 100 + (gr() < .5 ? -1 : 1) * (14 + gr() * (30 + Math.min(42, n / 2))), y = 187 + gr() * 3;
      gd += `<path class="gs" d="M${(x - 3).toFixed(1)} ${y.toFixed(1)}l1.5 -${(4 + gr() * 3).toFixed(1)}M${x.toFixed(1)} ${y.toFixed(1)}l0 -${(5 + gr() * 3).toFixed(1)}M${(x + 3).toFixed(1)} ${y.toFixed(1)}l-1.5 -${(4 + gr() * 3).toFixed(1)}"/>`; }
    for (let i = 0; i < flowers; i++) { const x = 100 + (gr() < .5 ? -1 : 1) * (12 + gr() * (32 + Math.min(40, n / 2))), y = 188 + gr() * 2;
      gd += `<g class="gf"><path d="M${x.toFixed(1)} ${y.toFixed(1)}v-5"/><circle cx="${x.toFixed(1)}" cy="${(y - 6).toFixed(1)}" r="1.7" fill="${['#f48fb1', '#ffd54f', '#ba68c8', '#fff'][i % 4]}"/></g>`; }
    if (n >= 365) gd += `<path class="br" d="M97 186q-9 2 -16 6M103 186q9 2 16 6M100 187q-2 4 -6 7" stroke-width="2.2"/>`;
    let birds = '';
    if (n >= 60) { const bn = Math.min(3, 1 + Math.floor((n - 60) / 100)); for (let i = 0; i < bn; i++) { const x = 40 + i * 52 + gr() * 20, y = 18 + gr() * 18; birds += `<path class="bd" d="M${x.toFixed(1)} ${y.toFixed(1)}q3 -3 6 0q3 -3 6 0"/>`; } }
    const from = seen < 0 ? .35 : seen < n ? Math.min(.86, Math.max(.5, Math.sqrt(G(seen) / G(n)))) : 1;   // the size it had when you last looked
    const vb = n < 3 ? '40 120 120 80' : n < 7 ? '20 60 160 140' : '0 0 200 200';   // a young tree is shown close up, so the box isn’t mostly empty
    return `<svg class="tree" viewBox="${vb}" preserveAspectRatio="xMidYMax meet" role="img" aria-label="${stage(n)[1]}, ${n} day streak">
<ellipse class="gd" cx="100" cy="188" rx="${(40 + Math.min(40, n / 2)).toFixed(0)}" ry="7"/>${gd}${birds}
<g class="crown" style="--from:${from.toFixed(2)}"><g transform="translate(100 186) scale(${sc.toFixed(3)}) translate(-100 -186)">${br}${lv}</g></g></svg>`;
  }

  function render(el, n, best, today) {
    if (!el) return;
    let seen = -1; try { seen = JSON.parse(localStorage.getItem('gr-tree-seen') || '-1'); } catch (e) {}
    if (seen > n) seen = n;   // the streak broke: the new tree just grows from here
    const st = stage(n), nx = nextStage(n);
    const left = today.met ? '' : Math.max(0, today.goal - today.done);
    const msg = n === 0 && best > 0
      ? `Your streak ended, so a new tree starts. Your record is ${best} day${best === 1 ? '' : 's'}.`
      : today.met ? 'Grown today. Come back tomorrow to make it bigger.'
      : `Answer ${left} more today to grow it${n ? ' and keep your streak' : ''}.`;
    el.innerHTML = `<div class="treebox${n < 3 ? ' young' : n < 7 ? ' mid' : ''}">${svg(n, seen)}</div>
<div class="treetxt"><div class="trow"><p class="tbig">${n}<span> day${n === 1 ? '' : 's'}</span></p><div><span class="eyebrow">Your streak tree</span><b>${st[1]}</b>
<small>${nx ? `${nx[0] - n} more day${nx[0] - n === 1 ? '' : 's'} to ${nx[1].toLowerCase()}` : 'Fully grown'}${best > n ? ` · record ${best}` : ''}</small></div></div>
<p class="tmsg${today.met ? ' ok' : ''}">${msg}</p></div>`;
    const t = el.querySelector('.tree');
    const play = () => {
      if (seen < n || seen < 0) { t.classList.add('grow'); try { localStorage.setItem('gr-tree-seen', JSON.stringify(n)); } catch (e) {} }
      else t.classList.add('still');
    };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { io.disconnect(); play(); } }, { threshold: .4 });
      io.observe(t);
    } else play();
  }
  window.GRTree = { render, svg, stage, G, born };
})();
