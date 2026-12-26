/* Drawn scenes. Light always comes from the left, so shadows fall right. */
(function () {
  const svg = (body, label, h) =>
    `<svg viewBox="0 0 800 ${h || 480}" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid slice">${body}</svg>`;

  const windows = (x, y, w, cols, rows, gx, gy, fill) => {
    let s = '';
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const X = x + c * gx, Y = y + r * gy;
      s += `<rect x="${X}" y="${Y}" width="${w}" height="${w * 1.45}" fill="${fill || '#2f5d73'}"/><path d="M${X} ${Y}h${w}l-${w} ${w}z" fill="#fff" opacity=".25"/><rect x="${X - 3}" y="${Y + w * 1.45}" width="${w + 6}" height="4" fill="#0002"/>`;
    }
    return s;
  };
  const block = (x, y, w, h, c, shade, roof) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><rect x="${x + w * .8}" y="${y}" width="${w * .2}" height="${h}" fill="${shade}"/>` +
    (roof ? `<path d="M${x - 8} ${y}L${x + w / 2} ${y - roof[1]}L${x + w + 8} ${y}z" fill="${roof[0]}"/><path d="M${x + w / 2} ${y - roof[1]}L${x + w + 8} ${y}h-${w * .3}z" fill="#0003"/>` : '');
  const person = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0L26 -4L30 0z" fill="#0003"/><rect x="-6" y="-22" width="5" height="22" fill="#22303a"/><rect x="1" y="-22" width="5" height="22" fill="#22303a"/><rect x="-8" y="-46" width="16" height="27" rx="6" fill="${c}"/><circle cx="0" cy="-53" r="6.5" fill="#a86f4c"/><path d="M-6.500 -54a6.500 6.500 0 0 1 13 0z" fill="#2b1d16"/></g>`;
  const cloud = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 20a16 16 0 0 1 14-22a24 24 0 0 1 44-4a18 18 0 0 1 28 26z" fill="#fff" opacity=".85"/>`;
  const sky = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="800" height="480" fill="url(#${id})"/>`;

  /* ---------- start page: the head office of an invented company ---------- */
  const F = 'font-family="Bahnschrift,DIN Alternate,Roboto Condensed,sans-serif" font-weight="700" text-anchor="middle"';
  const tree = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0L70 -14L74 -8L6 4z" fill="#0002"/><rect x="-5" y="-40" width="10" height="42" fill="#6f4a2d"/><circle cy="-74" r="42" fill="#3c8f55"/><path d="M8 -115a42 42 0 0 1 -8 83a60 60 0 0 0 8 -83z" fill="#2b7042"/></g>`;
  const hero = svg(
    sky('s0', '#4bb0e4', '#c9ecf7') + cloud(70, 60, 1) + cloud(600, 44, 1.25) +
    `<path d="M0 262Q140 190 300 240T600 214T800 246V340H0z" fill="#9ccf9d"/><path d="M0 300Q220 252 430 290T800 276V480H0z" fill="#6cb36c"/>
     <path d="M0 372Q400 340 800 372V480H0z" fill="#5aa35c"/><path d="M372 352H448L540 480H300z" fill="#e8d6b4"/><path d="M430 352H448L540 480H492z" fill="#d2bc92"/>` +
    tree(212, 326, .7) + tree(752, 344, .95) +
    `<path d="M590 352L690 334L694 344L590 366z" fill="#0003"/>` +
    block(228, 128, 364, 226, '#fff1c9', '#e2cd98') + `<rect x="218" y="116" width="384" height="16" fill="#3f5a6b"/><rect x="519" y="116" width="83" height="16" fill="#0003"/>` +
    windows(250, 184, 34, 6, 1, 55, 0) + windows(250, 262, 34, 2, 1, 55, 0) + windows(470, 262, 34, 2, 1, 55, 0) +
    `<rect x="282" y="54" width="256" height="54" rx="5" fill="#a80060"/><rect x="300" y="108" width="8" height="10" fill="#22303a"/><rect x="512" y="108" width="8" height="10" fill="#22303a"/><text x="410" y="92" font-size="30" fill="#fff" ${F}>FERROUS FOODS</text>
     <rect x="366" y="252" width="88" height="102" fill="#0e5a77"/><rect x="372" y="258" width="36" height="96" fill="#2f93c4"/><rect x="412" y="258" width="36" height="96" fill="#2f93c4"/><path d="M372 258h30l-30 50zM412 258h30l-30 50z" fill="#fff" opacity=".3"/><rect x="401" y="304" width="4" height="18" fill="#fff"/><rect x="415" y="304" width="4" height="18" fill="#fff"/>
     <path d="M362 354H458L472 376H348z" fill="#7a4a2a"/><path d="M366 358H454L462 371H358z" fill="#95603a"/><g transform="translate(386 366)" fill="none" stroke="#ffc72e" stroke-width="5"><circle r="7"/><path d="M7 0H36M28 0V8M35 0V8"/></g>
     <g transform="translate(44 0)"><path d="M150 412L206 396L210 408L150 426z" fill="#0003"/><rect x="28" y="318" width="124" height="96" fill="#b7793f"/><rect x="126" y="318" width="26" height="96" fill="#925c2c"/><path d="M40 318V414M58 318V414M76 318V414M94 318V414M112 318V414" stroke="#925c2c" stroke-width="2"/><path d="M14 322L90 270L166 322z" fill="#7d3b2a"/><path d="M90 270L166 322H132z" fill="#0003"/><rect x="52" y="340" width="48" height="74" fill="#2b1d16"/><path d="M52 340L30 350V424L52 414z" fill="#d39a5c"/><rect x="42" y="294" width="96" height="26" rx="3" fill="#fff"/><text x="90" y="313" font-size="18" fill="#1a1a1a" ${F}>TEST 2021</text></g>
     <path d="M640 440L690 428L692 436L642 450z" fill="#0003"/><rect x="632" y="376" width="10" height="70" fill="#5b3b22"/><path d="M598 346Q598 330 614 330H664Q680 330 680 346V384H598z" fill="#d8262f"/><path d="M660 330Q680 330 680 346V384H656V346Q656 336 650 330z" fill="#0003"/><rect x="608" y="350" width="40" height="6" fill="#1a1a1a"/><path d="M610 352L618 336H646L640 354z" fill="#fff"/>
     <path d="M520 462L590 446L592 456L524 472z" fill="#0003"/><rect x="484" y="392" width="8" height="74" fill="#5b3b22"/><rect x="566" y="392" width="8" height="74" fill="#5b3b22"/><rect x="474" y="376" width="110" height="60" rx="4" fill="#fff" stroke="#5b3b22" stroke-width="6"/><text x="529" y="401" font-size="17" fill="#1a1a1a" ${F}>JOBS</text><path d="M488 412H570M488 422H552" stroke="#8a9196" stroke-width="4"/>` +
    person(268, 420, 1.15, '#ffc72e') + person(318, 440, 1.2, '#0e5a77'),
    'Drawing of a company’s head office with a front door, a key on the doormat, an open shed marked Test 2021, a full letter box and a jobs board');
  const heroClues = [
    { x: 16, y: 80, t: 'The forgotten shed', d: 'An old test server that nobody switched off. It is often the easiest way in, and public certificate logs can reveal its name.' },
    { x: 51, y: 62, t: 'The front door', d: 'The website and its login pages. They have to be public, so they must be kept up to date and well locked.' },
    { x: 42.5, y: 78, t: 'The key under the mat', d: 'A password left in public code, or one that leaked from another website. Attackers look under every mat.' },
    { x: 81, y: 82, t: 'The letter box', d: 'Email. Public DNS records show which mail service a company uses, and whether others can easily fake its address.' },
    { x: 60.5, y: 91, t: 'The jobs board', d: 'A job advert that names the firewall and the software tells an attacker which flaws to read about.' }
  ];

  /* ---------- map ground used for the course ---------- */
  const blob = (cx, cy, r, seed, sx) => {
    const n = 9, p = [];
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, k = 1 + .2 * Math.sin(seed + i * 2.3) + .1 * Math.cos(seed * 2 + i * 1.7);
      p.push([cx + Math.cos(a) * r * k * (sx || 1.5), cy + Math.sin(a) * r * k]);
    }
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2].map(v => v.toFixed(1)).join(' ');
    return 'M' + mid(p[n - 1], p[0]) + p.map((q, i) => `Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${mid(q, p[(i + 1) % n])}`).join('') + 'z';
  };
  const hills = [[210, 150, 1.2, 7], [640, 420, 4.1, 8], [1010, 130, 2.6, 6], [1180, 470, 5.3, 6], [60, 520, 3.3, 5]];
  const map = `<svg class="ground" viewBox="0 0 1240 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="1240" height="600" fill="#ffd45c"/>
    <path d="${blob(420, 90, 90, 2, 2)}" fill="#fff"/><path d="${blob(880, 500, 110, 7, 1.9)}" fill="#fff"/><path d="${blob(1130, 260, 90, 3, 1.3)}" fill="#cfe8b4"/><path d="${blob(120, 380, 95, 9, 1.4)}" fill="#cfe8b4"/>
    <path d="${blob(660, 215, 62, 5, 2.1)}" fill="#7cc8ec" stroke="#1f7fb0" stroke-width="2.500"/><path d="M790 225Q900 250 930 330T1100 400T1240 380" fill="none" stroke="#1f7fb0" stroke-width="4"/>
    ${hills.map(([x, y, s, n]) => Array.from({ length: n }, (_, i) => `<path d="${blob(x, y, 20 + i * 24, s + i * .12)}" fill="none" stroke="#b8672c" stroke-width="${i % 4 === 3 ? 2.6 : 1.3}" opacity=".6"/>`).join('')).join('')}
    <path d="M0 300Q200 260 360 330T700 360T980 300T1240 200" fill="none" stroke="#1a1a1a" stroke-width="2.500" stroke-dasharray="14 7" opacity=".55"/></svg>`;

  window.SCENES = { hero, heroClues, map };
})();
