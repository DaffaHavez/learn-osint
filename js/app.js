/* Pages, navigation and saved progress. */
(function () {
  const main = document.getElementById('main'), KEY = 'plain-sight-security-v1', $ = (s, r) => (r || document).querySelector(s);

  /* ---- progress ---- */
  let mem = { done: {}, tick: {}, last: '' }, canStore = true;
  const clean = o => ({ done: o && typeof o.done === 'object' && o.done || {}, tick: o && typeof o.tick === 'object' && o.tick || {}, last: o && typeof o.last === 'string' ? o.last : '' });
  try { localStorage.setItem(KEY + '-test', '1'); localStorage.removeItem(KEY + '-test'); } catch (e) { canStore = false; }
  const load = () => { if (canStore) { try { mem = clean(JSON.parse(localStorage.getItem(KEY))); } catch (e) { mem = clean(null); } } return mem; };
  /* read again before writing, so that two open tabs do not undo each other */
  const change = fn => { load(); fn(mem); if (canStore) { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { canStore = false; warn(); } } foot(); };
  const warn = () => { $('#storage-note').hidden = canStore; };

  const tasks = l => l.parts.filter(p => p.ex).map(p => p.ex).concat('quiz-' + l.id);
  const got = l => tasks(l).filter(t => mem.done[t]).length;
  const full = l => got(l) === tasks(l).length;
  const next = () => LESSONS.find(l => l.id === mem.last && !full(l)) || LESSONS.find(l => !full(l));
  const foot = () => { const n = LESSONS.filter(full).length; $('#foot-progress').textContent = `${n} of ${LESSONS.length} lessons finished.`; };

  /* ---- pieces ---- */
  const POS = [[10, 30], [30, 16], [50, 34], [70, 17], [90, 32], [90, 74], [70, 62], [50, 76], [30, 62], [10, 75]];
  const course = () => {
    const nx = next();
    return `<div class="map">${SCENES.map}<svg class="line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${POS.map(p => p.join(',')).join(' ')}" fill="none" stroke="#a80060" stroke-width="4" vector-effect="non-scaling-stroke"/></svg>
      <ol class="stops">${LESSONS.map((l, i) => { const g = got(l), t = tasks(l).length; return `<li style="--x:${POS[i][0]}%;--y:${POS[i][1]}%" class="${full(l) ? 'full' : ''} ${nx === l ? 'now' : ''}"><a href="#/lesson/${l.id}"><span class="dot">${full(l) ? '✓' : i + 1}</span><span class="lab"><b>${l.title}</b><small>${full(l) ? 'Finished' : g ? `${g} of ${t} tasks done` : `About ${l.mins} min`}</small></span></a></li>`; }).join('')}</ol></div>`;
  };
  const ext = (name, href) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${name}<span class="vh"> (opens in a new tab)</span></a>`;
  const startBtn = () => { const n = next(), any = Object.keys(mem.done).length || mem.last; return n ? `<a class="btn mag" href="#/lesson/${n.id}">${any ? 'Continue with lesson ' + (LESSONS.indexOf(n) + 1) : 'Start learning'}</a>` : '<a class="btn mag" href="#/practice">Practise again</a>'; };

  /* ---- pages ---- */
  function home() {
    main.innerHTML = `<section class="hero"><div class="hero-in"><div class="words"><h1>See what attackers can see, and fix it first</h1><p class="lead"><b>OSINT</b> for security means using public information to find a company’s weak spots before criminals do. Learn it in ten short lessons, from zero.</p>${startBtn()}<p class="fine">Free. No account. About an hour in total.</p></div><div class="hold"></div></div></section>
      <section class="wrap band"><h2>One company, five open secrets</h2><p class="wide">Every company shows more to the outside than it thinks. Tap the circles in the picture to see what a careful visitor would notice. The company is invented, but the weak spots are real and common.</p>
      <div class="cols"><div><h3>Security teams</h3><p>Find their own forgotten systems.</p></div><div><h3>Penetration testers</h3><p>Plan a test that a company has ordered.</p></div><div><h3>Threat analysts</h3><p>Follow phishing sites and criminal groups.</p></div><div><h3>Bug bounty hunters</h3><p>Report flaws to companies that invite them.</p></div></div></section>
      <section class="field"><div class="wrap band"><h2>Your course</h2><p class="wide">Follow the line from start to finish, or jump to what you need. Every lesson has something to try.</p>${course()}</div></section>
      <section class="wrap band fair"><div><h2>Permission comes first</h2><p>You learn to read public information, not to break in. Look only at systems that are yours or that you have written permission to check. Lesson 2 shows where the lines are.</p><a class="btn" href="#/lesson/law-and-scope">Read the ground rules</a></div><div><h2>What can others see about you?</h2><p>Use the same idea on yourself. A twelve-step checklist helps you find and reduce your own public footprint.</p><a class="btn" href="#/footprint">Check my footprint</a></div></section>`;
    const s = EX.spots($('.hero .hold'), SCENES.hero, SCENES.heroClues); s.open(0, true);
    return 'Learn security OSINT';
  }

  function coursePage() {
    const n = LESSONS.filter(full).length;
    main.innerHTML = `<section class="field"><div class="wrap band"><h1>Your course</h1><p class="wide">${n === LESSONS.length ? 'You have finished every lesson. Well done.' : `${n} of ${LESSONS.length} lessons finished. A lesson is finished when you have done its exercises and its quiz.`}</p>${startBtn()}${course()}</div></section>`;
    return 'Your course';
  }

  const exBox = (id, title, intro) => `<section class="ex" id="ex-${id}" aria-labelledby="h-${id}"><header><h3 id="h-${id}">${title}</h3><span class="state">${mem.done[id] ? 'Done' : 'Try it'}</span></header><div class="body">${intro ? `<p>${intro}</p>` : ''}<div class="mount"></div></div></section>`;

  function lesson(id, spot) {
    const i = LESSONS.findIndex(l => l.id === id), l = LESSONS[i];
    if (!l) return missing();
    change(m => { m.last = l.id; });
    const prev = LESSONS[i - 1], nx = LESSONS[i + 1], q = 'quiz-' + l.id;
    main.innerHTML = `<header class="lesson-top"><div class="wrap"><p><a href="#/course">Course</a>, lesson ${i + 1} of ${LESSONS.length}</p><h1>${l.title}</h1><p class="lead">${l.goal}</p><p class="fine">About ${l.mins} minutes</p></div></header>
      <article class="read">${l.parts.map(p => p.ex ? exBox(p.ex, EXERCISES[p.ex].title, EXERCISES[p.ex].intro) : `<div class="text">${p}</div>`).join('')}
      <div class="text take"><h2>Remember</h2><ul>${l.take.map(t => `<li>${t}</li>`).join('')}</ul></div>${exBox(q, 'Quick quiz', '')}
      <div class="after"></div><nav class="pager" aria-label="Lessons">${prev ? `<a class="btn quiet" href="#/lesson/${prev.id}">Back: ${prev.title}</a>` : '<span></span>'}${nx ? `<a class="btn" href="#/lesson/${nx.id}">Next: ${nx.title}</a>` : '<a class="btn" href="#/course">See your course</a>'}</nav></article>`;
    const after = () => { $('.after').innerHTML = full(l) ? `<p class="done-note"><b>Lesson finished.</b> ${LESSONS.every(full) ? 'That was the last one: you have completed the whole course. Now practise on your own domain, or on training systems made for it. The <a href="#/tools">tools page</a> has good places to continue.' : 'Your progress is saved' + (canStore ? '.' : ' until you close this page.')}</p>` : `<p class="fine">${got(l)} of ${tasks(l).length} tasks done in this lesson.</p>`; };
    const did = t => () => { change(m => { m.done[t] = 1; }); $('#ex-' + t + ' .state').textContent = 'Done'; $('#ex-' + t).classList.add('is-done'); after(); };
    tasks(l).forEach(t => { const m = $('#ex-' + t + ' .mount'); if (mem.done[t]) $('#ex-' + t).classList.add('is-done'); t === q ? EX.quiz(m, { items: l.quiz }, did(t)) : EX.mount(m, t, did(t)); });
    after();
    if (spot && $('#ex-' + CSS.escape(spot))) setTimeout(() => $('#ex-' + CSS.escape(spot)).scrollIntoView(), 0);
    return l.title;
  }

  function practice() {
    main.innerHTML = `<div class="wrap band"><h1>Practice</h1><p class="wide">Every exercise in one place. Repeat them as often as you like.</p><ul class="plist">${LESSONS.flatMap(l => l.parts.filter(p => p.ex).map(p => { const e = EXERCISES[p.ex]; return `<li><a href="#/lesson/${l.id}/${p.ex}"><b>${e.title}</b><span>${l.title}</span><em>${mem.done[p.ex] ? 'Done' : 'Try it'}</em></a></li>`; })).join('')}</ul></div>`;
    return 'Practice';
  }

  function tools() {
    main.innerHTML = `<div class="wrap band"><h1>Free tools</h1><p class="wide">Well-known tools that are free, or free for basic use. All links were checked in December 2026. They lead to other websites, which have their own rules. Use them on systems that are yours or in your scope, and do not upload private material.</p>${TOOLS.map(g => `<section class="tgroup"><h2>${g.group}</h2><ul>${g.items.map(t => `<li><h3>${ext(t[0], t[1])}</h3><p>${t[2]}</p>${t[3] ? `<p class="care">${t[3]}</p>` : ''}</li>`).join('')}</ul></section>`).join('')}</div>`;
    return 'Free tools';
  }

  function glossary() {
    main.innerHTML = `<div class="wrap band"><h1>Glossary</h1><p class="wide">${GLOSSARY.length} words you will meet, in plain English.</p><label for="gl">Find a word</label><input id="gl" type="search" autocomplete="off"><p id="gl-n" class="fine" role="status"></p><dl class="gloss">${GLOSSARY.map(([w, t]) => `<div><dt>${w}</dt><dd>${t}</dd></div>`).join('')}</dl></div>`;
    $('#gl').oninput = e => { const v = e.target.value.trim().toLowerCase(); let n = 0; document.querySelectorAll('.gloss div').forEach(d => { d.hidden = !d.textContent.toLowerCase().includes(v); if (!d.hidden) n++; }); $('#gl-n').textContent = v ? (n ? `${n} found` : 'No match. Try a shorter word.') : ''; };
    return 'Glossary';
  }

  function footprint() {
    const all = FOOTPRINT.flatMap(g => g.items.map(i => i[0]));
    main.innerHTML = `<div class="wrap band"><h1>Check your own footprint</h1><p class="wide">Look at yourself the way a stranger would, then tidy up. Only check yourself, or someone who has asked you to. Your ticks are kept in this browser, and nothing you find is stored here.</p><p class="meter"><span><i></i></span><b id="fp-n" role="status"></b></p>${FOOTPRINT.map(g => `<section class="fgroup"><h2>${g.group}</h2>${g.items.map(([id, t, d]) => `<div class="fitem"><input type="checkbox" id="fp-${id}" data-id="${id}" ${mem.tick[id] ? 'checked' : ''}><div><label for="fp-${id}">${t.replace(/<[^>]+>/g, '')}</label><p>${d}${/<a/.test(t) ? ' ' + t.match(/<a.*<\/a>/)[0].replace(/>([^<]+)</, '>Open $1<') : ''}</p></div></div>`).join('')}</section>`).join('')}<p class="note">Is someone threatening you or publishing your details? Save the evidence, tell someone you trust, report it to the platform, and contact the police or a local support service.</p></div>`;
    const count = () => { const n = all.filter(i => mem.tick[i]).length; $('#fp-n').textContent = `${n} of ${all.length} done`; $('.meter i').style.width = n / all.length * 100 + '%'; };
    main.querySelectorAll('.fitem input').forEach(c => { c.onchange = () => { change(m => { c.checked ? m.tick[c.dataset.id] = 1 : delete m.tick[c.dataset.id]; }); count(); }; });
    count(); return 'My footprint';
  }

  function missing() { main.innerHTML = '<div class="wrap band"><h1>That page is not here</h1><p>The link may be old or mistyped.</p><a class="btn" href="#/">Go to the start page</a></div>'; return 'Page not found'; }

  /* ---- navigation ---- */
  let firstLoad = true;
  function route() {
    load();
    const [p, a, b] = location.hash.replace(/^#\/?/, '').split('/');
    const page = { '': home, course: coursePage, lesson: () => lesson(a, b), practice, tools, glossary, footprint }[p] || missing;
    const title = page();
    document.title = title + ' | Plain Sight';
    document.querySelectorAll('.top nav a').forEach(x => { const on = x.getAttribute('href') === '#/' + (p === 'lesson' ? 'course' : p); on ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'); });
    foot();
    if (!firstLoad) { if (!b) window.scrollTo(0, 0); main.focus({ preventScroll: true }); }
    firstLoad = false;
  }
  $('.skip').onclick = e => { e.preventDefault(); main.focus(); main.scrollIntoView(); };
  const ask = on => { $('#reset').hidden = on; $('#reset-confirm').hidden = !on; };
  $('#reset').onclick = () => { ask(true); $('#reset-said').textContent = ''; $('#reset-no').focus(); };
  $('#reset-no').onclick = () => { ask(false); $('#reset').focus(); };
  $('#reset-yes').onclick = () => { mem = clean(null); if (canStore) { try { localStorage.removeItem(KEY); } catch (e) { /* nothing to erase */ } } ask(false); if (/^#\/lesson/.test(location.hash)) location.hash = '#/course'; else route(); $('#reset-said').textContent = 'Progress erased.'; };
  window.addEventListener('hashchange', route);
  warn(); route();
})();
