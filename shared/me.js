/* Progress tab, personal part: today's goal ring, practice calendar, charts,
   daily goal and target, and the account box. Used by every language hub
   (it replaced the separate profile page). Needs coach.js, levels.js, account.js. */
window.GRMe = (function () {
  const $ = id => document.getElementById(id);
  const C = window.GRCoach;
  const LS = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const GOALS = [10, 20, 30, 50, 80];
  let onChange = () => {};

  function today() {
    const box = $('me-today'); if (!box) return;
    const p = C.profile(), t = C.today(), sk = C.streak();
    const frac = Math.min(1, t.done / t.goal), R = 46, L = 2 * Math.PI * R;
    box.innerHTML = `<svg viewBox="0 0 112 112" aria-hidden="true"><circle cx="56" cy="56" r="${R}" fill="none" stroke="var(--line)" stroke-width="12"/><circle cx="56" cy="56" r="${R}" fill="none" stroke="var(--red)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${L * (1 - frac)}" transform="rotate(-90 56 56)"/><text x="56" y="62" text-anchor="middle" style="font:700 1.25rem Inter,sans-serif;fill:var(--ink)">${Math.round(frac * 100)}%</text></svg>
<div><span class="eyebrow">${p.name ? `Today, ${esc(p.name)}` : 'Today'}</span><p class="mev">${t.done}<small> / ${t.goal}</small></p><p>${t.met ? 'Goal met today. Well done!' : `${t.goal - t.done} more to reach today’s goal.`}</p><p><b>${sk.now} day${sk.now === 1 ? '' : 's'}</b> streak · best ${sk.best}</p></div>`;
  }

  function calendar() {
    const box = $('me-cal'); if (!box) return;
    const log = LS.get('gr-log', {}), goal = C.today().goal;
    const weeks = 20, cell = 15, gap = 3, days = weeks * 7, end = new Date(); end.setHours(0, 0, 0, 0);
    const start = new Date(end); start.setDate(start.getDate() - days + 1); start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    let out = '', months = ''; const W = (weeks + 1) * (cell + gap) + 30;
    for (let d = new Date(start), i = 0; d <= end; d.setDate(d.getDate() + 1), i++) {
      const col = Math.floor(i / 7), row = i % 7, k = C.dkey(d), v = log[k] ? (log[k].a || 0) + (log[k].c || 0) : 0;
      const fill = v >= goal ? 'var(--red)' : v > 0 ? 'color-mix(in srgb,var(--red) 40%,var(--bg))' : 'var(--line)';
      out += `<rect x="${30 + col * (cell + gap)}" y="${18 + row * (cell + gap)}" width="${cell}" height="${cell}" rx="3" fill="${fill}"><title>${k}: ${v}</title></rect>`;
      if (d.getDate() <= 7 && row === 0) months += `<text x="${30 + col * (cell + gap)}" y="12">${d.toLocaleString('en', { month: 'short' })}</text>`;
    }
    const lab = ['Mon', '', 'Wed', '', 'Fri', '', ''].map((l, i) => l ? `<text x="0" y="${18 + i * (cell + gap) + 12}">${l}</text>` : '').join('');
    box.innerHTML = `<svg width="${W}" height="${18 + 7 * (cell + gap)}" role="img" aria-label="Practice calendar for the last ${weeks} weeks">${months}${lab}${out}</svg>`;
    box.scrollLeft = box.scrollWidth;
  }

  function chart(id, fn) {
    const s = $(id); if (!s) return;
    const draw = () => { if (s.clientWidth) s.innerHTML = fn(s.clientWidth, s.clientHeight); };
    if (!s._ro) { s._ro = new ResizeObserver(draw); s._ro.observe(s); }
    draw();
  }
  function act() {
    chart('me-act', (W, H) => {
      const log = LS.get('gr-log', {}), m = { l: 34, r: 34, t: 12, b: 26 }, iw = W - m.l - m.r, ih = H - m.t - m.b;
      const days = []; for (let i = 29; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = C.dkey(d), e = log[k] || {}; days.push({ k, d, a: (e.a || 0) + (e.c || 0), acc: e.a ? (e.ok || 0) / e.a : null }); }
      const max = Math.max(10, ...days.map(d => d.a)), bw = iw / 30;
      let g = `<line x1="${m.l}" x2="${W - m.r}" y1="${m.t + ih}" y2="${m.t + ih}" stroke="var(--line)"/>`;
      [0, .5, 1].forEach(f => { g += `<text x="${m.l - 6}" y="${m.t + ih - f * ih + 4}" text-anchor="end">${Math.round(max * f)}</text><text x="${W - m.r + 6}" y="${m.t + ih - f * ih + 4}">${Math.round(f * 100)}%</text>`; });
      days.forEach((d, i) => { const h = d.a / max * ih; g += `<rect x="${m.l + i * bw + 1}" y="${m.t + ih - h}" width="${Math.max(1, bw - 2)}" height="${h}" rx="2" fill="color-mix(in srgb,var(--red) 70%,var(--bg))"><title>${d.k}: ${d.a}</title></rect>`; if (i % (W < 520 ? 10 : 5) === 0) g += `<text x="${m.l + i * bw}" y="${H - 6}">${d.d.getDate()}.${d.d.getMonth() + 1}</text>`; });
      const pts = days.map((d, i) => d.acc === null ? null : [m.l + i * bw + bw / 2, m.t + ih - d.acc * ih]).filter(Boolean);
      if (pts.length > 1) g += `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="var(--ok)" stroke-width="2.5"/>`;
      pts.forEach(p => { g += `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="var(--ok)"/>`; });
      return `<svg role="img" aria-label="Answers per day and accuracy, last 30 days">${g}</svg>`;
    });
  }
  function lvl() {
    chart('me-lvl', (W, H) => {
      const H0 = LS.get('gr-levels', {}), O = C.ORDER, m = { l: 34, r: 12, t: 12, b: 26 }, iw = W - m.l - m.r, ih = H - m.t - m.b;
      const ks = Object.keys(H0).sort(); let g = '';
      O.forEach((c, i) => { const y = m.t + ih - (i + 1) / O.length * ih; g += `<line x1="${m.l}" x2="${W - m.r}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-dasharray="2 4"/><text x="${m.l - 8}" y="${y + 4}" text-anchor="end">${c}</text>`; });
      if (ks.length) {
        const t0 = new Date(ks[0]).getTime(), t1 = Math.max(t0 + 86400000, Date.now()), X = t => m.l + (t - t0) / (t1 - t0) * iw, Y = c => m.t + ih - (c ? O.indexOf(c) + 1 : 0) / O.length * ih;
        let d = `M${X(t0)},${Y(H0[ks[0]])}`; ks.forEach((k, i) => { if (i) d += ` H${X(new Date(k).getTime())} V${Y(H0[k])}`; }); d += ` H${X(t1)}`;
        g += `<path d="${d}" fill="none" stroke="var(--red)" stroke-width="3"/><text x="${m.l}" y="${H - 6}">${ks[0]}</text><text x="${W - m.r}" y="${H - 6}" text-anchor="end">today</text>`;
      } else g += `<text x="${m.l + 8}" y="${m.t + ih / 2}">Your level estimate will be drawn here.</text>`;
      return `<svg role="img" aria-label="Estimated grammar level over time">${g}</svg>`;
    });
  }

  // daily goal, name and target
  function form() {
    const box = $('me-form'); if (!box || box.dataset.ready) return fill();
    box.dataset.ready = 1;
    box.innerHTML = `<label class="mef" for="p-name">Name</label><input class="met" id="p-name" autocomplete="given-name" placeholder="Your name">
<div class="merow"><div><label class="mef" for="p-target">Target level</label><select class="met" id="p-target"></select></div><div><label class="mef" for="p-by">By</label><input class="met" id="p-by" type="month"></div></div>
<label class="mef" id="goal-l">Daily goal: answers plus flashcards</label><div class="meseg" id="p-goal" role="group" aria-labelledby="goal-l"></div>
<p class="msg" id="p-msg">Saved automatically.</p>`;
    const save = f => { const p = C.profile(); f(p); LS.set('gr-profile', p); $('p-msg').textContent = 'Saved.'; onChange(); };
    $('p-name').addEventListener('change', () => save(p => { p.name = $('p-name').value.trim(); }));
    $('p-target').addEventListener('change', () => save(p => { p.target = $('p-target').value; }));
    $('p-by').addEventListener('change', () => save(p => { p.by = $('p-by').value; }));
    $('p-goal').addEventListener('click', e => { const b = e.target.closest('button'); if (b) save(p => { p.goal = +b.dataset.g; }); });
    fill();
  }
  function fill() {
    const p = C.profile();
    if (document.activeElement !== $('p-name')) $('p-name').value = p.name || '';
    $('p-target').innerHTML = '<option value="">No target</option>' + (window.CEFR || []).map(l => `<option value="${l.code}" ${p.target === l.code ? 'selected' : ''}>${l.code} · ${l.en}</option>`).join('');
    $('p-by').value = p.by || '';
    $('p-goal').innerHTML = GOALS.map(g => `<button data-g="${g}" aria-pressed="${(p.goal || 20) === g}">${g}</button>`).join('');
    const s = $('goalst'); if (s) s.textContent = `${p.goal || 20} a day${p.target ? ` · aiming for ${p.target}` : ''}`;
  }

  // account: sign in with an emailed code, sync status
  function acct() {
    const box = $('acct'); if (!box) return;
    const A = window.GRAccount, P = window.GRProgress, st0 = $('acst');
    if (!A || !A.enabled) { if (st0) st0.textContent = 'saved in this browser'; box.innerHTML = `<p>Login isn’t switched on yet, so your progress is saved in this browser. Use <b>Backup</b> below to move it to another device.</p>`; return; }
    const st = A.status();
    if (st.signedIn) {
      const ps = P && P.status ? P.status() : {};
      if (st0) st0.textContent = esc(st.email);
      box.innerHTML = `<p>Signed in as <b>${esc(st.email)}</b>.</p><p class="msg" id="a-sync">${ps.error ? 'Sync problem: ' + esc(ps.error) : ps.busy ? 'Saving…' : ps.last ? `Synced ${Math.round((Date.now() - ps.last) / 60000) < 1 ? 'just now' : Math.round((Date.now() - ps.last) / 60000) + ' min ago'}. Both devices must be signed in with this email.` : 'Saving your progress…'}</p><div class="btns"><button class="btn fill" id="a-now">Sync now</button><button class="btn" id="a-out">Sign out</button></div><p class="msg">Progress is sent a few seconds after every answer and when you leave the app, and fetched whenever you open the app or come back to it. Safari and the Home Screen app count as two devices: sign in on both.</p>`;
      $('a-now').onclick = () => P.sync(); $('a-out').onclick = () => { A.signOut(); acct(); };
      return;
    }
    if (st0) st0.textContent = 'not signed in';
    box.innerHTML = `<p>Sign in to save your progress to your account and use it on every device. No password: we email you a 6-digit code.</p>
<label class="mef" for="a-email">Email</label><input class="met" id="a-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com">
<div class="btns"><button class="btn fill" id="a-send">Send code</button></div>
<div id="a-step2" hidden><label class="mef" for="a-code">The code from the email, or its sign-in link</label><input class="met" id="a-code" autocomplete="one-time-code" autocapitalize="none" spellcheck="false" placeholder="123456 or paste the link"><p class="msg">If the email has a link instead of a code, don’t tap it: press and hold the link, choose <b>Copy Link</b>, and paste it here.</p><div class="btns"><button class="btn fill" id="a-verify">Sign in</button></div></div>
<p class="msg" id="a-msg"></p>`;
    const msg = (t, e) => { $('a-msg').textContent = t; $('a-msg').className = 'msg' + (e ? ' err' : ''); };
    $('a-send').onclick = async () => { const e = $('a-email').value.trim(); if (!/\S+@\S+\.\S+/.test(e)) { msg('Enter your email address.', 1); return; } $('a-send').disabled = true; msg('Sending…'); try { await A.sendCode(e); $('a-step2').hidden = false; $('a-code').focus(); msg('Email sent. Check your inbox (and spam).'); } catch (err) { msg(err.message, 1); } $('a-send').disabled = false; };
    $('a-verify').onclick = async () => { const e = $('a-email').value.trim(), c = $('a-code').value.trim(); if (!c) { msg('Enter the code or paste the link.', 1); return; } $('a-verify').disabled = true; msg('Signing in…'); try { await A.verify(e, c); acct(); onChange(); } catch (err) { msg(err.message, 1); $('a-verify').disabled = false; } };
  }

  function draw() { today(); calendar(); act(); lvl(); form(); }
  function init(cb) {
    onChange = cb || draw;
    acct();
    if (window.GRAccount) window.GRAccount.on(() => acct());
    const P = window.GRProgress;
    if (P && P.on) P.on(() => { const el = $('a-sync'); if (el) { const s = P.status(); el.textContent = s.error ? 'Sync problem: ' + s.error : s.busy ? 'Saving…' : 'Progress saved to your account.'; } });
  }
  return { draw, init, acct };
})();
