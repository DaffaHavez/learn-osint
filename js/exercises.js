/* Exercise engine. mount(element, id, onDone) draws one exercise. */
(function () {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const say = (box, kind, title, text) => { box.className = 'say ' + kind; box.innerHTML = `<b>${title}</b> ${text || ''}`; };
  const clear = box => { box.className = 'say'; box.innerHTML = ''; };
  const LIVE = '<div class="say" role="status" aria-live="polite"></div>';
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

  /* One question after another. Used for quizzes and most sorting exercises. */
  function sort(root, d, done) {
    let i = 0, first = 0, missed = false;
    const n = d.items.length;
    const draw = (focus) => {
      const it = d.items[i], choices = it.choices || d.choices;
      root.innerHTML = `<p class="count">Question ${i + 1} of ${n}</p><p class="q" tabindex="-1">${it.q}</p>
        <div class="choices ${choices.some(c => c.length > 34) ? 'long' : ''}">${choices.map((c, k) => `<button type="button" class="choice" data-k="${k}">${c}</button>`).join('')}</div>${LIVE}
        <div class="row"><button type="button" class="btn quiet hint">Hint</button><button type="button" class="btn dark next" hidden>${i + 1 < n ? 'Next' : 'See result'}</button></div>`;
      const box = root.querySelector('.say'), next = root.querySelector('.next'), hint = root.querySelector('.hint');
      missed = false;
      root.querySelectorAll('.choice').forEach(b => b.onclick = () => {
        if (+b.dataset.k === it.a) {
          if (!missed) first++;
          b.classList.add('right');
          root.querySelectorAll('.choice').forEach(x => { x.disabled = true; });
          say(box, 'ok', 'Right.', it.why); hint.hidden = true; next.hidden = false; next.focus({ preventScroll: true });
        } else { missed = true; b.classList.add('wrong'); b.disabled = true; say(box, 'no', 'Not quite. Try again.', it.hint); }
      });
      hint.onclick = () => say(box, 'tip', 'Hint:', it.hint);
      next.onclick = () => { i++; i < n ? draw(true) : end(); };
      if (focus) root.querySelector('.q').focus({ preventScroll: true });
    };
    const end = () => {
      root.innerHTML = `<p class="result" tabindex="-1"><b>${first} of ${n}</b> right first time.</p><p>${first === n ? 'Excellent. You have got this.' : 'You worked out every answer. Go again if you want to fix it in your memory.'}</p><button type="button" class="btn quiet again">Do it again</button>`;
      root.querySelector('.again').onclick = () => { i = 0; first = 0; draw(true); };
      root.querySelector('.result').focus({ preventScroll: true });
      done();
    };
    draw(false);
  }

  function order(root, d, done) {
    let cur = d.start.slice();
    const draw = (focusSel) => {
      root.innerHTML = `<ol class="order">${cur.map((s, i) => `<li><span>${d.steps[s]}</span><button type="button" data-i="${i}" data-m="-1" aria-label="Move up: ${esc(d.steps[s])}" ${i === 0 ? 'disabled' : ''}>↑</button><button type="button" data-i="${i}" data-m="1" aria-label="Move down: ${esc(d.steps[s])}" ${i === cur.length - 1 ? 'disabled' : ''}>↓</button></li>`).join('')}</ol>${LIVE}
        <div class="row"><button type="button" class="btn quiet hint">Hint</button><button type="button" class="btn dark check">Check the order</button></div>`;
      const box = root.querySelector('.say'), lis = root.querySelectorAll('li');
      root.querySelectorAll('.order button').forEach(b => b.onclick = () => {
        const i = +b.dataset.i, m = +b.dataset.m, j = i + m;
        [cur[i], cur[j]] = [cur[j], cur[i]];
        draw(`[data-i="${j}"][data-m="${m}"]`);
      });
      root.querySelector('.hint').onclick = () => say(box, 'tip', 'Hint:', d.hint);
      root.querySelector('.check').onclick = () => {
        const ok = cur.map((s, i) => s === i);
        lis.forEach((li, i) => { li.className = ok[i] ? 'right' : 'wrong'; });
        if (ok.every(Boolean)) { say(box, 'ok', 'That’s the cycle.', d.why); done(); }
        else say(box, 'no', `${ok.filter(Boolean).length} of ${cur.length} in the right place.`, 'The marked steps still need to move.');
      };
      if (focusSel) { const f = root.querySelector(focusSel); (f && !f.disabled ? f : lis[0].parentNode.querySelector(focusSel.replace(/\[data-m.*/, '') + ':not(:disabled)')).focus({ preventScroll: true }); }
    };
    draw();
  }

  /* ---- mini search engine ---- */
  const words = s => s.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
  const dateOf = v => { const m = /^(\d{4})(?:[-/](\d{1,2}))?(?:[-/](\d{1,2}))?$/.exec(v); return m ? `${m[1]}-${(m[2] || '1').padStart(2, '0')}-${(m[3] || '1').padStart(2, '0')}` : null; };
  function runSearch(query, docs) {
    const notes = [], q = query.replace(/[“”„]/g, '"').replace(/[‘’]/g, "'").replace(/[–—]/g, '-');
    if (/\b(site|filetype|before|after|intitle):\s/i.test(q + ' ')) notes.push('There is a space after a colon. Remove it, or the operator will not work.');
    if ((q.match(/"/g) || []).length % 2) notes.push('One quotation mark is missing.');
    const tests = [], re = /(-?)(?:(site|filetype|before|after|intitle):)?(?:"([^"]+)"|([^\s"]+))/gi;
    let m;
    while ((m = re.exec(q))) {
      const neg = m[1] === '-', op = (m[2] || '').toLowerCase(), val = (m[3] || m[4]).toLowerCase();
      let f;
      if (op === 'site') { const v = val.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/.*$/, ''); f = x => x.s === v || x.s.endsWith('.' + v.replace(/^\./, '')); }
      else if (op === 'filetype') f = x => x.f === val.replace(/^\./, '');
      else if (op === 'before' || op === 'after') { const dt = dateOf(val); if (!dt) { notes.push(`Write dates like ${op}:2025-01-01.`); continue; } f = x => op === 'before' ? x.d < dt : x.d > dt; }
      else {
        const w = words(val); if (!w.length) continue;
        const hay = x => ' ' + words(x.t).join(' ') + ' | ' + (op === 'intitle' ? '' : words(x.x).join(' ')) + ' ';
        f = x => hay(x).includes(' ' + w.join(' ') + ' ');
      }
      tests.push(neg ? x => !f(x) : f);
    }
    return { hits: tests.length ? docs.map((x, i) => i).filter(i => tests.every(t => t(docs[i]))) : [], notes, empty: !tests.length };
  }

  function search(root, d, done) {
    let k = 0;
    const chips = [['"exact words"', '"', '"'], ['site:', ' site:', ''], ['filetype:', ' filetype:', ''], ['-word', ' -', ''], ['before:', ' before:', ''], ['after:', ' after:', '']];
    const draw = (focus) => {
      const m = d.missions[k];
      root.innerHTML = `<p class="count">Mission ${k + 1} of ${d.missions.length}</p><p class="q" tabindex="-1">${m.goal}</p>
        <form class="sbar"><label class="vh" for="lab-q">Your search</label><input id="lab-q" type="text" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn dark" type="submit">Search</button></form>
        <div class="chips" role="group" aria-label="Add an operator">${chips.map((c, i) => `<button type="button" data-c="${i}">${esc(c[0])}</button>`).join('')}</div>${LIVE}
        <div class="row"><button type="button" class="btn quiet hint">Hint</button><button type="button" class="btn quiet show" hidden>Show a solution</button><button type="button" class="btn dark next" hidden>${k + 1 < d.missions.length ? 'Next mission' : 'Finish'}</button></div><div class="hits"></div>`;
      const inp = root.querySelector('input'), box = root.querySelector('.say'), hits = root.querySelector('.hits'), next = root.querySelector('.next'), show = root.querySelector('.show');
      inp.value = m.start;
      const go = (judge) => {
        const r = runSearch(inp.value, d.docs), win = r.hits.length <= m.max && m.target.every(t => r.hits.includes(t));
        hits.innerHTML = r.empty ? '<p class="none">Type something to search for.</p>' : `<p class="count">${plural(r.hits.length, 'result')}</p>` + (r.hits.length ? r.hits.map(i => { const x = d.docs[i]; return `<article><p class="addr">${x.s}${x.f === 'pdf' ? ' <b>PDF</b>' : ''} <span>${x.d}</span></p><h4>${x.t}</h4><p>${x.x}</p></article>`; }).join('') : '<p class="none">No page matches all of that. Try fewer words.</p>');
        if (!judge) return;
        if (win) { say(box, 'ok', 'Found it.', m.why); next.hidden = false; }
        else { show.hidden = false; say(box, 'no', r.notes[0] || (r.hits.length ? (m.target.every(t => r.hits.includes(t)) ? 'It is in there, but so are other pages.' : 'The right page is not in these results.') : 'No results.'), r.notes[0] ? '' : 'Change your search and try again.'); }
      };
      root.querySelector('form').onsubmit = e => { e.preventDefault(); go(true); };
      root.querySelectorAll('.chips button').forEach(b => b.onclick = () => {
        const [, a, z] = chips[+b.dataset.c]; let s = inp.selectionStart, e = inp.selectionEnd, v = inp.value;
        if (z) { if (s === e) { s = 0; e = v.length; } inp.value = v.slice(0, s) + a + v.slice(s, e).replace(/"/g, '').trim() + z + v.slice(e); inp.focus(); }
        else { inp.value = v.trimEnd() + (v.trim() ? a : a.trim()); inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      });
      root.querySelector('.hint').onclick = () => say(box, 'tip', 'Hint:', m.hint);
      show.onclick = () => { inp.value = m.ans; go(true); };
      next.onclick = () => { k++; if (k < d.missions.length) draw(true); else end(); };
      go(false);
      if (focus) root.querySelector('.q').focus({ preventScroll: true });
    };
    const end = () => {
      root.innerHTML = `<p class="result" tabindex="-1"><b>All ${d.missions.length} missions done.</b></p><p>These operators also work in Google, though real results will be messier.</p><button type="button" class="btn quiet again">Do it again</button>`;
      root.querySelector('.again').onclick = () => { k = 0; draw(true); }; root.querySelector('.result').focus({ preventScroll: true }); done();
    };
    draw(false);
  }

  function cases(root, d, done) {
    let k = 0;
    const draw = (focus) => {
      const c = d.cases[k]; let seen = 0;
      root.innerHTML = `<p class="count">Post ${k + 1} of ${d.cases.length}</p><div class="case"><figure class="pic">${SCENES[c.pic]}<figcaption tabindex="-1" class="q">${c.claim}</figcaption></figure>
        <div><h4>Run your checks</h4><div class="checks">${c.checks.map((x, i) => `<div><button type="button" data-i="${i}" aria-expanded="false">${x[0]}</button><p hidden>${x[1]}</p></div>`).join('')}</div>
        <h4>Your verdict</h4><div class="choices">${d.verdicts.map((v, i) => `<button type="button" class="choice" data-k="${i}">${v}</button>`).join('')}</div>${LIVE}
        <div class="row"><button type="button" class="btn quiet hint">Hint</button><button type="button" class="btn dark next" hidden>${k + 1 < d.cases.length ? 'Next post' : 'Finish'}</button></div></div></div>`;
      const box = root.querySelector('.say'), next = root.querySelector('.next');
      root.querySelectorAll('.checks button').forEach(b => b.onclick = () => { if (b.getAttribute('aria-expanded') === 'false') seen++; b.setAttribute('aria-expanded', 'true'); b.nextElementSibling.hidden = false; });
      root.querySelectorAll('.choice').forEach(b => b.onclick = () => {
        if (seen < 2) return say(box, 'tip', 'Check first.', 'Run at least two checks before you decide.');
        if (+b.dataset.k === c.a) { b.classList.add('right'); root.querySelectorAll('.choice').forEach(x => { x.disabled = true; }); say(box, 'ok', 'Right.', c.why); next.hidden = false; next.focus({ preventScroll: true }); }
        else { b.classList.add('wrong'); b.disabled = true; say(box, 'no', 'Not quite. Try again.', c.hint); }
      });
      root.querySelector('.hint').onclick = () => say(box, 'tip', 'Hint:', c.hint);
      next.onclick = () => { k++; k < d.cases.length ? draw(true) : finish(root, 'All four posts checked.', 'Notice that only one of them was edited.', () => { k = 0; draw(true); }, done); };
      if (focus) { root.querySelector('.q').focus({ preventScroll: true }); up(root); }
    };
    draw(false);
  }
  const up = root => { const y = root.closest('.ex').getBoundingClientRect().top; if (y < 0) window.scrollBy(0, y - 12); };
  const finish = (root, title, text, again, done) => {
    root.innerHTML = `<p class="result" tabindex="-1"><b>${title}</b></p><p>${text}</p><button type="button" class="btn quiet again">Do it again</button>`;
    root.querySelector('.again').onclick = again; root.querySelector('.result').focus({ preventScroll: true }); up(root); done();
  };

  /* Picture with circles to tap. Also used on the start page. */
  function spots(holder, svg, clues, onOpen) {
    const fig = el(`<div class="scene"><div class="art"><div class="box">${svg}${clues.map((c, i) => `<button type="button" class="spot" style="left:${c.x}%;top:${c.y}%" data-i="${i}" aria-pressed="false" aria-label="Clue ${i + 1}: ${esc(c.t)}"><span>${i + 1}</span></button>`).join('')}</div></div><div class="clue" role="status" aria-live="polite"></div></div>`);
    const out = fig.querySelector('.clue'), seen = new Set();
    const open = (i, quiet) => { fig.querySelectorAll('.spot').forEach((b, j) => { b.setAttribute('aria-pressed', j === i); if (j === i) b.classList.add('seen'); }); out.innerHTML = `<b>${clues[i].t}</b> ${clues[i].d}`; seen.add(i); if (!quiet && onOpen) onOpen(seen.size); };
    fig.querySelectorAll('.spot').forEach(b => b.onclick = () => open(+b.dataset.i));
    holder.appendChild(fig);
    return { open, out };
  }

  function places(root, d, done) {
    let k = 0;
    const draw = (focus) => {
      const p = d.places[k]; let seen = 0;
      root.innerHTML = `<p class="count q" tabindex="-1">Place ${k + 1} of ${d.places.length}</p><div class="hold"></div><h4>Which country is it?</h4><div class="choices">${p.options.map((o, i) => `<button type="button" class="choice" data-k="${i}">${o}</button>`).join('')}</div>${LIVE}
        <div class="row"><button type="button" class="btn quiet hint">Hint</button><button type="button" class="btn dark next" hidden>${k + 1 < d.places.length ? 'Next place' : 'Finish'}</button></div>`;
      const box = root.querySelector('.say'), next = root.querySelector('.next');
      const s = spots(root.querySelector('.hold'), SCENES[p.pic], p.clues, n => { seen = n; });
      s.out.textContent = 'Tap a circle to study that clue.';
      root.querySelectorAll('.choice').forEach(b => b.onclick = () => {
        if (seen < 3) return say(box, 'tip', 'Look first.', `Open at least three clues before you decide. You have opened ${seen}.`);
        if (+b.dataset.k === p.a) { b.classList.add('right'); root.querySelectorAll('.choice').forEach(x => { x.disabled = true; }); say(box, 'ok', p.options[p.a] + '.', p.why); next.hidden = false; next.focus({ preventScroll: true }); }
        else { b.classList.add('wrong'); b.disabled = true; say(box, 'no', 'One of the clues rules that out.', p.hint); }
      });
      root.querySelector('.hint').onclick = () => say(box, 'tip', 'Hint:', p.hint);
      next.onclick = () => { k++; k < d.places.length ? draw(true) : finish(root, 'All three places found.', 'You crossed out what could not fit until one answer was left. Real geolocation works the same way.', () => { k = 0; draw(true); }, done); };
      if (focus) { root.querySelector('.q').focus({ preventScroll: true }); up(root); }
    };
    draw(false);
  }

  function shadow(root, d, done) {
    root.innerHTML = `<div class="shadow"><svg viewBox="-110 -110 220 220" role="img" aria-labelledby="sh-out"><circle r="100" fill="#ffe08a"/><circle r="100" fill="none" stroke="#1a1a1a" stroke-width="1.500"/><g font-size="13" font-weight="700" text-anchor="middle" fill="#1a1a1a"><text y="-84">N</text><text y="94">S</text><text x="89" y="5">E</text><text x="-88" y="5">W</text></g><line class="sh" x1="0" y1="0" stroke="#1a1a1a" stroke-width="9" stroke-linecap="round" opacity=".55"/><circle r="8" fill="#a80060"/><g class="sun"><circle r="10" fill="#ff8a00" stroke="#1a1a1a" stroke-width="1.500"/></g></svg>
      <div><label for="sh-t">Time of day: <output id="sh-time"></output></label><input id="sh-t" type="range" min="6" max="18" step="0.5" value="9"><fieldset><legend>Where are you?</legend><label><input type="radio" name="hemi" value="1" checked> North of the tropics</label><label><input type="radio" name="hemi" value="-1"> South of the tropics</label></fieldset><p id="sh-out" class="clue"></p><p class="fine">Seen from above. The pink dot is a pole and the orange dot shows the direction of the sun. Real directions shift with the season, and clocks do not match the sun exactly. For real work use SunCalc.</p></div></div><div class="sub"></div>`;
    const t = root.querySelector('#sh-t'), names = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
    const upd = () => {
      const h = +t.value, hem = +root.querySelector('[name=hemi]:checked').value, a = (h - 12) * 15 * Math.PI / 180;
      /* sun bearing: 90 at 06:00, 180 (or 0) at noon, 270 at 18:00 */
      const sx = -Math.sin(a), sy = Math.cos(a) * hem, len = 26 + 46 * Math.abs(Math.sin(a));
      const set = (e, o) => Object.entries(o).forEach(([k, v]) => e.setAttribute(k, v));
      set(root.querySelector('.sh'), { x2: (-sx * len).toFixed(1), y2: (-sy * len).toFixed(1) });
      root.querySelector('.sun').setAttribute('transform', `translate(${(sx * 68).toFixed(1)} ${(sy * 68).toFixed(1)})`);
      const dir = names[Math.round(((Math.atan2(-sx, sy) * 180 / Math.PI + 360) % 360) / 45) % 8];
      const clock = `${String(Math.floor(h)).padStart(2, '0')}:${h % 1 ? '30' : '00'}`;
      root.querySelector('#sh-time').textContent = clock;
      root.querySelector('#sh-out').textContent = `At ${clock} the shadow points ${dir}${len < 36 ? ' and is at its shortest' : ''}.`;
    };
    t.oninput = upd; root.querySelectorAll('[name=hemi]').forEach(r => { r.onchange = upd; }); upd();
    sort(root.querySelector('.sub'), { items: d.questions }, done);
  }

  function url(root, d, done) {
    let k = 0;
    const draw = (focus) => {
      const u = d.urls[k];
      root.innerHTML = `<p class="count q" tabindex="-1">Address ${k + 1} of ${d.urls.length}</p><div class="url" role="group" aria-label="Parts of the address">${u.parts.map((p, i) => `<button type="button" data-k="${i}">${p}</button>`).join('')}</div>${LIVE}<div class="row"><button type="button" class="btn quiet hint">Hint</button><button type="button" class="btn dark next" hidden>${k + 1 < d.urls.length ? 'Next address' : 'Finish'}</button></div>`;
      const box = root.querySelector('.say'), next = root.querySelector('.next');
      root.querySelectorAll('.url button').forEach(b => b.onclick = () => {
        if (+b.dataset.k === u.a) { b.classList.add('right'); root.querySelectorAll('.url button').forEach(x => { x.disabled = true; }); say(box, 'ok', 'Right.', u.why); next.hidden = false; next.focus({ preventScroll: true }); }
        else { b.classList.add('wrong'); b.disabled = true; say(box, 'no', 'Not that part.', u.hint); }
      });
      root.querySelector('.hint').onclick = () => say(box, 'tip', 'Hint:', u.hint);
      next.onclick = () => { k++; k < d.urls.length ? draw(true) : finish(root, 'You can read an address.', 'Do this before you type a password anywhere.', () => { k = 0; draw(true); }, done); };
      if (focus) root.querySelector('.q').focus({ preventScroll: true });
    };
    draw(false);
  }

  function flags(root, d, done) {
    const all = d.tabs.flatMap((t, i) => t.rows.map(r => ({ t: i, r }))), need = all.filter(x => x.r[1]).length;
    const start = () => {
      const on = new Set(), seen = new Set([0]); let cur = 0, checked = false;
      root.innerHTML = `<div class="browser"><p class="bar">https://${d.site}</p><div class="tabs" role="tablist" aria-label="Sources">${d.tabs.map((t, i) => `<button type="button" role="tab" id="tb${i}" aria-controls="tp" data-i="${i}">${t.t}</button>`).join('')}</div><div class="panel" role="tabpanel" id="tp"></div></div><p class="tally"></p>${LIVE}<div class="row"><button type="button" class="btn quiet hint">Hint</button><button type="button" class="btn dark check">Check my warning signs</button></div>`;
      const box = root.querySelector('.say'), panel = root.querySelector('.panel'), tabs = [...root.querySelectorAll('[role=tab]')];
      const draw = () => {
        tabs.forEach((b, i) => { b.setAttribute('aria-selected', i === cur); b.tabIndex = i === cur ? 0 : -1; b.classList.toggle('seen', seen.has(i)); });
        panel.setAttribute('aria-labelledby', 'tb' + cur);
        panel.innerHTML = all.map((x, i) => x.t === cur ? `<div class="flag ${checked ? (on.has(i) === !!x.r[1] ? 'right' : 'wrong') : ''}"><label><input type="checkbox" id="fl${i}" data-i="${i}" ${on.has(i) ? 'checked' : ''}> <span>${x.r[0]}</span></label>${checked ? `<p>${x.r[1] ? '<b>Warning sign.</b> ' : '<b>Normal.</b> '}${x.r[2].replace(/^Normal[.,] ?/, m => m === 'Normal, ' ? 'It is ' : '')}</p>` : ''}</div>` : '').join('');
        panel.querySelectorAll('input').forEach(c => { c.onchange = () => { const i = +c.dataset.i; c.checked ? on.add(i) : on.delete(i); if (checked) { checked = false; clear(box); draw(); root.querySelector('#fl' + i).focus(); } tally(); }; });
        tally();
      };
      const tally = () => { root.querySelector('.tally').textContent = `${plural(on.size, 'warning sign')} marked. ${seen.size} of ${d.tabs.length} tabs opened.`; };
      const pick = i => { cur = i; seen.add(i); draw(); };
      tabs.forEach((b, i) => { b.onclick = () => pick(i); b.onkeydown = e => { const m = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (m) { const j = (i + m + tabs.length) % tabs.length; pick(j); tabs[j].focus(); } }; });
      root.querySelector('.hint').onclick = () => say(box, 'tip', 'Hint:', d.hint);
      root.querySelector('.check').onclick = () => {
        if (seen.size < d.tabs.length) return say(box, 'tip', 'Keep looking.', 'Open every tab before you decide.');
        const hit = all.filter((x, i) => x.r[1] && on.has(i)).length, extra = on.size - hit;
        checked = true; draw();
        if (hit === need && !extra) { say(box, 'ok', 'All five warning signs found.', d.why); done(); }
        else say(box, 'no', `${hit} of ${need} warning signs found${extra ? `, and ${extra} normal ${extra === 1 ? 'thing' : 'things'} marked` : ''}.`, 'Look through the tabs again to see why, change your marks, and check again.');
      };
      draw();
    };
    start();
  }

  function compose(root, d, done) {
    const bad = /\b(definitely|obviously|clearly|certainly|proves?|proven|undoubtedly|everyone knows|100 ?%|without a doubt|always|never)\b/i;
    root.innerHTML = `<div class="facts"><h4>What you know</h4><ul><li>The council’s notice says the Ellery Bay footbridge is closed from 3 March 2025.</li><li>Your own photo from 4 March shows a barrier on the bridge.</li><li>An inspection report from November 2024 found rust.</li><li>The council has not given a reason for the closure.</li></ul></div>
      <div class="compose"><div class="form"><label for="c-a">1. The answer: is the bridge closed?</label><textarea id="c-a" rows="3" placeholder="The Ellery Bay footbridge …"></textarea>
      <label for="c-s">2. How do you know? Name two sources.</label><textarea id="c-s" rows="3" placeholder="The council’s notice …"></textarea>
      <label for="c-g">3. What do you not know?</label><textarea id="c-g" rows="3" placeholder="We do not know …"></textarea>
      <label for="c-c">4. How sure are you that it is closed?</label><select id="c-c"><option value="">Choose…</option><option>Low</option><option>Moderate</option><option>High</option></select></div>
      <div class="paper"><h4>Your finding</h4><div class="out"></div><button type="button" class="btn quiet copy">Copy text</button><p class="fine copied" role="status">What you type here is not saved or sent.</p></div></div>
      <h4>Wording check</h4><ul class="ticks"></ul>${LIVE}<div class="row"><button type="button" class="btn quiet ex-show">Show an example</button></div>`;
    const g = id => root.querySelector('#' + id), out = root.querySelector('.out'), box = root.querySelector('.say'); let won = false, used = false;
    const text = () => [g('c-a').value.trim(), g('c-s').value.trim() && 'Evidence: ' + g('c-s').value.trim(), g('c-g').value.trim() && 'Not known: ' + g('c-g').value.trim(), g('c-c').value && 'Confidence: ' + g('c-c').value].filter(Boolean);
    const upd = () => {
      const a = g('c-a').value, s = g('c-s').value, n = g('c-g').value, c = g('c-c').value, whole = a + ' ' + s + ' ' + n;
      const src = [/council|notice/i, /photo|picture|barrier/i].filter(r => r.test(s)).length;
      const tests = [
        ['The answer says that the bridge is closed', /clos|shut/i.test(a)],
        ['It says when', /\b(march|2025|03[-/]0?3|3[./]3)\b/i.test(a + s)],
        ['It names two sources for the closure', src === 2],
        ['It says that the reason is not known', n.trim().length > 8 && /reason|why|caus|rust/i.test(n)],
        ['No overconfident words', whole.trim().length > 0 && !bad.test(whole)],
        ['The confidence fits the evidence', c === 'High']];
      root.querySelector('.ticks').innerHTML = tests.map(([t, ok]) => `<li class="${ok ? 'yes' : ''}"><span class="vh">${ok ? 'Done: ' : 'To do: '}</span>${t}</li>`).join('');
      out.innerHTML = text().map(x => `<p>${esc(x)}</p>`).join('') || '<p class="none">Start typing and your text appears here.</p>';
      const m = bad.exec(whole);
      if (tests.every(x => x[1])) { if (!won) { won = true; say(box, 'ok', used ? 'That is the example.' : 'That is an honest, useful finding.', used ? 'Now try it in your own words.' : 'It answers the question, shows the evidence and admits the gap.'); if (!used) done(); } }
      else { won = false; if (m) say(box, 'tip', `“${esc(m[0])}” is a strong word.`, 'Try to say only what the evidence shows.'); else if (c && c !== 'High') say(box, 'tip', 'Look at the evidence again.', 'You have an official notice and your own photo. Both show that the bridge is closed. Only the reason is uncertain.'); else clear(box); }
    };
    ['c-a', 'c-s', 'c-g', 'c-c'].forEach(i => { g(i).addEventListener('input', () => { used = false; upd(); }); });
    root.querySelector('.ex-show').onclick = () => { used = true; won = false; g('c-a').value = 'The Ellery Bay footbridge has been closed since 3 March 2025.'; g('c-s').value = 'The council’s notice gives this date, and our photo from 4 March shows a barrier on the bridge.'; g('c-g').value = 'The council has not given a reason. An earlier report found rust, but we could not confirm a link.'; g('c-c').value = 'High'; upd(); };
    root.querySelector('.copy').onclick = async () => { const p = root.querySelector('.copied'); try { await navigator.clipboard.writeText(text().join('\n')); p.textContent = 'Copied.'; } catch (e) { p.textContent = 'Your browser blocked copying. Select the text and copy it by hand.'; } };
    upd();
  }

  const TYPES = { sort, order, search, cases, places, shadow, url, flags, compose };
  window.EX = {
    esc, spots, runSearch,
    mount(root, id, done) {
      const d = EXERCISES[id];
      if (d.post) root.insertAdjacentHTML('beforeend', `<div class="post"><p><b>${d.post.name}</b> <span>${d.post.at}</span></p><p>${d.post.body}</p><p><span>${d.post.meta}</span></p></div>`);
      const inner = el('<div></div>'); root.appendChild(inner); TYPES[d.type](inner, d, done);
    },
    quiz: sort
  };
})();
