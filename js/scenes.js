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
  /* car seen from behind */
  const car = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="58" cy="66" rx="66" ry="8" fill="#0004"/><rect x="8" y="50" width="16" height="18" rx="4" fill="#1b1b1b"/><rect x="76" y="50" width="16" height="18" rx="4" fill="#1b1b1b"/><path d="M14 26L24 3Q25 0 29 0H71Q75 0 76 3L86 26z" fill="${c}"/><path d="M22 24L30 6H70L78 24z" fill="#24485a"/><path d="M30 6H48L36 24H22z" fill="#fff" opacity=".28"/><rect x="2" y="24" width="96" height="34" rx="8" fill="${c}"/><rect x="2" y="46" width="96" height="12" rx="5" fill="#0003"/><rect x="6" y="30" width="15" height="9" rx="2" fill="#e0202c"/><rect x="79" y="30" width="15" height="9" rx="2" fill="#e0202c"/><rect x="34" y="38" width="32" height="10" rx="1" fill="#fff"/></g>`;
  const palm = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 0Q6 -80 -2 -150L6 -150Q16 -80 8 0z" fill="#8a5a34"/><path d="M4 0Q14 -80 5 -150L6 -150Q16 -80 8 0z" fill="#0003"/>${[[-70, -140], [-55, -185], [-10, -205], [45, -192], [74, -150], [50, -115], [-46, -108]].map(([a, b], i) => `<path d="M2 -150Q${a * .5} ${b - 22} ${a} ${b}Q${a * .4} ${b + 12} 2 -150z" fill="${i % 2 ? '#2d7a45' : '#3c9656'}"/>`).join('')}</g>`;
  const person = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0L26 -4L30 0z" fill="#0003"/><rect x="-6" y="-22" width="5" height="22" fill="#22303a"/><rect x="1" y="-22" width="5" height="22" fill="#22303a"/><rect x="-8" y="-46" width="16" height="27" rx="6" fill="${c}"/><circle cx="0" cy="-53" r="6.5" fill="#a86f4c"/><path d="M-6.500 -54a6.500 6.500 0 0 1 13 0z" fill="#2b1d16"/></g>`;
  const cloud = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 20a16 16 0 0 1 14-22a24 24 0 0 1 44-4a18 18 0 0 1 28 26z" fill="#fff" opacity=".85"/>`;
  const sky = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="800" height="480" fill="url(#${id})"/>`;

  /* ---------- start page: an invented harbour town ---------- */
  const hero = svg(
    sky('s0', '#4bb0e4', '#c9ecf7') + cloud(90, 70, 1) + cloud(560, 46, 1.25) +
    `<path d="M0 232L90 160L200 210L330 190L452 96L540 182L600 160L800 236V300H0z" fill="#9cc7d6"/>
     <path d="M452 96L540 182L600 236H500L478 160z" fill="#7fb1c4"/><path d="M452 96L418 122L438 121L448 134L463 122L481 125z" fill="#fff"/>
     <rect y="226" width="800" height="110" fill="#2f93c4"/><path d="M0 250h800M0 274h800" stroke="#fff" stroke-width="2" stroke-dasharray="26 60" opacity=".45"/>
     <path d="M560 262Q650 214 800 226V300H560z" fill="#4e8f5b"/><path d="M660 230Q730 216 800 226V300H700z" fill="#3b7548"/>
     <path d="M676 226L684 112H712L720 226z" fill="#fff"/><path d="M681.500 150L680 172H716.500L715 150z" fill="#d8262f"/><path d="M678.500 190L677 212H719L717.500 190z" fill="#d8262f"/><path d="M702 112H712L720 226H706z" fill="#0002"/><rect x="678" y="104" width="40" height="8" fill="#22303a"/><rect x="687" y="82" width="22" height="22" fill="#ffe27a"/><path d="M682 82L698 64L714 82z" fill="#d8262f"/>
     <g transform="translate(440 262)"><path d="M0 0H104L86 26H14z" fill="#fff"/><path d="M4 8H98L94 14H8z" fill="#d8262f"/><path d="M50 -78L50 0H54V-78z" fill="#5b3b22"/><path d="M48 -70L48 -8L6 -8z" fill="#fff4d2"/><path d="M57 -76L57 -8L98 -8z" fill="#ffc72e"/></g>
     <path d="M0 322H800V480H0z" fill="#e8d6b4"/><path d="M0 322H800V336H0z" fill="#c9b28a"/><path d="M0 398L800 372V480H0z" fill="#59636b"/><path d="M0 440L800 412" stroke="#fff" stroke-width="6" stroke-dasharray="50 34"/>` +
    block(-10, 150, 130, 226, '#f07f5a', '#cf6242', ['#7d3b2a', 58]) + windows(14, 176, 24, 3, 2, 38, 62) +
    `<rect x="16" y="314" width="34" height="62" fill="#6d2f20"/>` +
    block(132, 122, 122, 252, '#fff1c9', '#e2cd98', ['#3f5a6b', 62]) +
    `<circle cx="193" cy="160" r="23" fill="#fff" stroke="#22303a" stroke-width="5"/><path d="M193 160L193 144M193 160L205 166" stroke="#22303a" stroke-width="4" stroke-linecap="round"/>` +
    windows(150, 204, 24, 3, 1, 34, 60) +
    `<rect x="142" y="262" width="104" height="30" rx="3" fill="#0e5a77"/><text x="194" y="283" text-anchor="middle" font-size="19" font-weight="700" fill="#fff" font-family="Bahnschrift,DIN Alternate,Roboto Condensed,sans-serif">PANADERÍA</text>
     <path d="M142 292H246L254 316H134z" fill="#fff"/><path d="M142 292h17l-4 24h-21zM176 292h17v24h-19zM211 292h17l5 24h-20z" fill="#d8262f"/><rect x="152" y="318" width="50" height="40" fill="#2f5d73"/><rect x="212" y="318" width="28" height="56" fill="#7a4a2a"/>` +
    block(266, 186, 104, 188, '#7fc3b1', '#5ea392', ['#7d3b2a', 46]) + windows(284, 210, 22, 2, 2, 42, 58) + `<rect x="304" y="326" width="30" height="48" fill="#2c5b4f"/>` +
    `<path d="M600 380L720 366L724 371L602 386z" fill="#0004"/><rect x="594" y="232" width="9" height="152" fill="#39444c"/><path d="M596 236Q598 216 622 216H640" fill="none" stroke="#39444c" stroke-width="7"/><path d="M632 214h26l6 14h-38z" fill="#39444c"/>` +
    person(430, 372, 1, '#d8262f') + person(520, 366, .95, '#0e5a77') + car(330, 390, 1.12, '#ffc72e'),
    'Drawing of a sunny harbour street with a bakery, a clock, a lighthouse, a mountain and a lamp post casting a shadow');
  const heroClues = [
    { x: 33, y: 63, t: 'The shop sign', d: '“Panadería” is Spanish for bakery. A language narrows the map, but Spanish is spoken in about twenty countries, so you need more clues.' },
    { x: 87, y: 31, t: 'The lighthouse', d: 'Lighthouses are listed and photographed. Its red bands and shape can be compared with public lists and maps.' },
    { x: 56.5, y: 23, t: 'The skyline', d: 'Mountains rarely change. Match the outline with satellite terrain and you can work out where the camera stood.' },
    { x: 84, y: 78.5, t: 'The shadow', d: 'Shadow direction and length depend on place, date and time. If you know two of those, you can test the third.' },
    { x: 56, y: 91, t: 'The car', d: 'Which side of the road people drive on rules out many countries at once.' }
  ];

  /* ---------- geolocation practice ---------- */
  const road = (c, line) => `<path d="M330 262H470L800 480H0z" fill="${c}"/><path d="M399 262h3l12 218h-28z" fill="${line}" opacity=".0"/>${[[270, 6, 3], [292, 12, 4], [324, 20, 7], [372, 34, 11], [438, 42, 16]].map(([y, h, w]) => `<path d="M${400 - w / 2} ${y}h${w}l${w * .15} ${h}h-${w * 1.3}z" fill="${line}"/>`).join('')}`;

  const ireland = svg(
    sky('s1', '#a9c6d6', '#e9f1f3') + cloud(120, 60, 1.5) + cloud(420, 40, 1.9) + cloud(620, 90, 1.2) +
    `<path d="M0 230Q140 150 290 214T560 190T800 220V300H0z" fill="#8fb39a"/><path d="M0 258Q200 210 420 246T800 240V330H0z" fill="#6ba35f"/>
     <path d="M0 262H800V480H0z" fill="#5a9a4c"/><path d="M0 330Q120 290 330 262H0zM800 330Q680 290 470 262H800z" fill="#7db866"/>` + road('#5d666c', '#fff') +
    `<defs><pattern id="stone" width="46" height="26" patternUnits="userSpaceOnUse"><rect width="46" height="26" fill="#6f7678"/><rect x="1" y="1" width="24" height="11" rx="4" fill="#a9afb0"/><rect x="27" y="1" width="17" height="11" rx="4" fill="#8f9698"/><rect x="-8" y="14" width="19" height="11" rx="4" fill="#989fa1"/><rect x="13" y="14" width="23" height="11" rx="4" fill="#b7bcbd"/><rect x="38" y="14" width="19" height="11" rx="4" fill="#989fa1"/></pattern></defs><path d="M0 432L322 264L316 252L0 364z" fill="url(#stone)"/><path d="M0 364L316 252L318 255L0 372z" fill="#cfd3d3"/><path d="M800 432L478 264L484 252L800 364z" fill="url(#stone)"/><path d="M800 432L478 264L484 252L800 364z" fill="#0002"/>` +
    `<path d="M470 236h60v30h-60z" fill="#fff"/><path d="M516 236h14v30h-14z" fill="#d5dadb"/><path d="M464 238L500 214L536 238z" fill="#4c4238"/><rect x="494" y="248" width="10" height="18" fill="#b3202c"/><rect x="478" y="246" width="9" height="9" fill="#2f5d73"/>` +
    car(216, 316, 1.05, '#2f6fb0') +
    `<rect x="663" y="230" width="9" height="178" fill="#8b9296"/><path d="M668 128L726 186L668 244L610 186z" fill="#f7c51e" stroke="#1a1a1a" stroke-width="6" stroke-linejoin="round"/><path d="M652 214V176Q652 156 672 156Q688 156 688 170" fill="none" stroke="#1a1a1a" stroke-width="10"/><path d="M676 168h24l-12 17z" fill="#1a1a1a"/>
     <rect x="70" y="226" width="8" height="180" fill="#8b9296"/><rect x="196" y="226" width="8" height="118" fill="#8b9296"/><rect x="42" y="142" width="190" height="88" rx="5" fill="#fff" stroke="#1a1a1a" stroke-width="4"/><text x="58" y="176" font-size="19" font-style="italic" fill="#1a1a1a" font-family="Arial,sans-serif">An Baile Samplach</text><text x="58" y="212" font-size="22" font-weight="700" fill="#1a1a1a" font-family="Arial,sans-serif">SAMPLETOWN</text><text x="214" y="212" text-anchor="end" font-size="22" font-weight="700" fill="#1a1a1a" font-family="Arial,sans-serif"></text>`,
    'Drawing of a country road between stone walls, with a two-language road sign and a yellow diamond warning sign');

  const japan = svg(
    sky('s2', '#6fbde6', '#eaf6fa') +
    `<path d="M200 262L370 96L416 96L600 262z" fill="#86a5c0"/><path d="M370 96L416 96L600 262H470z" fill="#6c8dab"/><path d="M370 96L334 131L356 128L372 146L392 126L410 144L426 124L450 127L416 96z" fill="#fff"/><path d="M0 262H800V480H0z" fill="#c8c6bd"/>` + road('#575f66', '#fff') +
    block(-20, 120, 190, 270, '#e9dfcf', '#cbbda6') + `<rect x="-20" y="112" width="198" height="14" fill="#5a6b75"/>` + windows(8, 146, 34, 3, 1, 50, 60) +
    `<rect x="0" y="222" width="160" height="44" fill="#c2272d"/><text x="80" y="254" text-anchor="middle" font-size="30" font-weight="700" fill="#fff" font-family="'Yu Gothic','Hiragino Sans','Noto Sans JP','Noto Sans CJK JP',Meiryo,sans-serif">さくらや</text>
     <rect x="10" y="280" width="62" height="96" fill="#3a5563"/><rect x="12" y="282" width="28" height="92" fill="#fff" opacity=".18"/>
     <g transform="translate(92 284)"><path d="M54 98L88 92L60 104z" fill="#0004"/><rect width="60" height="104" rx="3" fill="#fff"/><rect x="48" width="12" height="104" fill="#ccd5d9"/><rect x="5" y="6" width="42" height="50" fill="#20343f"/>${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<rect x="${8 + c * 10}" y="${10 + r * 16}" width="7" height="11" rx="2" fill="${['#d8262f', '#2f93c4', '#ffc72e', '#4e8f5b'][(r + c) % 4]}"/>`).join('')).join('')}<rect x="7" y="78" width="36" height="14" fill="#20343f"/><rect x="5" y="60" width="42" height="12" fill="#2f93c4"/></g>` +
    block(640, 96, 190, 300, '#b9cdd3', '#98b0b8') + windows(662, 120, 30, 3, 3, 46, 62) +
    `<rect x="586" y="60" width="10" height="330" fill="#6d6a63"/><rect x="560" y="84" width="62" height="6" fill="#6d6a63"/><rect x="566" y="104" width="50" height="5" fill="#6d6a63"/><rect x="598" y="114" width="18" height="30" rx="3" fill="#8f9a9f"/><path d="M0 40Q300 130 562 86T800 40M0 62Q300 146 570 106T800 66" fill="none" stroke="#2c3338" stroke-width="2.500"/>` +
    `<rect x="528" y="240" width="7" height="140" fill="#b7bfc3"/><path d="M482 176H582Q590 176 586 184L538 262Q532 270 526 262L478 184Q474 176 482 176z" fill="#d0202a" stroke="#fff" stroke-width="5"/><text x="532" y="212" text-anchor="middle" font-size="25" font-weight="700" fill="#fff" font-family="'Yu Gothic','Hiragino Sans','Noto Sans JP','Noto Sans CJK JP',Meiryo,sans-serif">止まれ</text>` +
    car(246, 310, .95, '#f4f4f4'),
    'Drawing of a city street with a snow-capped mountain, a drinks machine, overhead wires and a red triangular sign');

  const waves = [0, 1, 2, 3, 4].map(i => `<path d="M${-40} ${398 + i * 20}q30 -16 60 0t60 0t60 0t60 0t60 0t60 0" fill="none" stroke="#1f2427" stroke-width="8"/>`).join('');
  const brazil = svg(
    sky('s3', '#2f9fdc', '#c9eef8') + cloud(380, 60, 1.3) +
    `<path d="M150 262Q210 120 270 92Q340 104 372 262z" fill="#4c8a5e"/><path d="M270 92Q340 104 372 262H300z" fill="#37704a"/><path d="M340 262Q430 180 520 206T700 262z" fill="#6aa57c"/>
     <rect y="238" width="800" height="30" fill="#1f86bd"/><path d="M0 262H800V480H0z" fill="#ecd9a8"/>` + road('#5a6268', '#ffd23f') +
    `<clipPath id="wk"><path d="M0 390L330 262H300L0 340zM0 480V388L286 278L240 320L0 480z"/></clipPath><path d="M0 480V344L322 262L0 480z" fill="#f6f3ea"/><g clip-path="url(#wk)">${waves}${[0, 1, 2].map(i => `<path d="M-20 ${376 - i * 22}q20 -10 40 0t40 0t40 0t40 0t40 0t40 0t40 0" fill="none" stroke="#1f2427" stroke-width="${6 - i}"/>`).join('')}</g>` +
    block(600, 110, 220, 280, '#ffd98a', '#e0b45c') + windows(626, 132, 32, 4, 1, 50, 60) +
    `<rect x="612" y="196" width="196" height="42" fill="#0d7a4b"/><text x="708" y="225" text-anchor="middle" font-size="26" font-weight="700" fill="#fff" font-family="Bahnschrift,DIN Alternate,Roboto Condensed,sans-serif">FARMÁCIA</text><rect x="628" y="252" width="74" height="90" fill="#2f5d73"/><path d="M628 252h40l-40 60z" fill="#fff" opacity=".25"/><rect x="720" y="252" width="48" height="138" fill="#7a4a2a"/>` +
    palm(96, 372, 1.35) + palm(236, 300, .75) +
    `<rect x="555" y="236" width="8" height="150" fill="#9aa3a7"/><path d="M536 152H582L614 184V230L582 262H536L504 230V184z" fill="#fff"/><path d="M538 158H580L608 186V228L580 256H538L510 228V186z" fill="#cf1f2b"/><text x="559" y="218" text-anchor="middle" font-size="31" font-weight="700" fill="#fff" font-family="Arial,sans-serif">PARE</text>` +
    car(436, 322, 1, '#d8262f'),
    'Drawing of a beach road with a rounded mountain, palms, a black and white wave pavement and an eight-sided sign');

  /* ---------- fake-or-real pictures ---------- */
  const town = (id, a, b) => sky(id, a, b) + block(20, 130, 150, 260, '#e98b62', '#c56d47', ['#6b3a2a', 50]) + windows(44, 160, 26, 3, 2, 40, 66) + block(184, 170, 130, 220, '#f4e3b8', '#d6c18d', ['#3f5a6b', 44]) + windows(204, 194, 24, 3, 2, 34, 62) + block(500, 150, 150, 240, '#8fc4c9', '#6da5ab', ['#6b3a2a', 48]) + windows(522, 178, 26, 3, 2, 40, 64) + block(664, 120, 150, 270, '#d9d3e6', '#b6aec8', ['#3f5a6b', 50]) + windows(688, 150, 26, 3, 2, 38, 66);
  const flood = svg(town('s4', '#71828d', '#c2ccd0') +
    `<path d="M0 330H800V480H0z" fill="#8d7c5c"/><path d="M0 330H800V352H0z" fill="#a8987a"/><path d="M20 372h120M210 392h150M480 366h140M640 410h120M60 440h180M420 446h200" stroke="#cfc3a8" stroke-width="5" stroke-linecap="round"/>` +
    `<g transform="translate(352 296)"><path d="M-46 40Q50 74 146 40L128 70H-28z" fill="#d8262f"/><path d="M50 58Q110 56 146 40L128 70H50z" fill="#0003"/></g>` + person(388, 344, 1.1, '#ffc72e') + person(432, 346, 1.1, '#0e5a77') +
    Array.from({ length: 40 }, (_, i) => `<path d="M${(i * 97) % 800} ${(i * 61) % 320}l-7 22" stroke="#fff" opacity=".5" stroke-width="2"/>`).join(''), 'Drawing of two people in a red boat on a flooded street');
  const whale = svg(sky('s5', '#ff9e6b', '#ffe3b0') + `<rect y="230" width="800" height="250" fill="#2c7a9c"/><path d="M0 270h800M0 320h800M0 380h800" stroke="#ffe3b0" stroke-width="3" stroke-dasharray="40 70" opacity=".5"/><path d="M0 396H800V480H0z" fill="#7a5a3a"/><path d="M0 396H800V408H0z" fill="#9b7650"/>${[60, 220, 580, 740].map(x => `<rect x="${x}" y="360" width="12" height="44" fill="#4d3621"/>`).join('')}` +
    `<path d="M300 236Q312 60 420 52Q470 50 484 92Q520 180 486 252Q400 270 300 236z" fill="#33495a"/><path d="M420 52Q470 50 484 92Q520 180 486 252Q452 260 430 258Q470 160 420 52z" fill="#d7e2e6"/><path d="M440 74Q486 150 462 252M424 62Q470 150 446 254" fill="none" stroke="#9fb3bc" stroke-width="4"/><path d="M320 180Q260 190 236 150Q290 140 336 150z" fill="#25394a"/><circle cx="404" cy="100" r="5" fill="#fff"/><path d="M280 244Q400 214 510 250Q400 272 280 244z" fill="#fff" opacity=".8"/>` +
    `<path d="M100 402L170 440L178 436L110 400z" fill="#0006"/>` + person(100, 402, 1.4, '#d8262f').replace('<path d="M0 0L26 -4L30 0z" fill="#0003"/>', '') + `<path d="M660 402L590 440L584 436L650 400z" fill="#0006"/>` + person(660, 402, 1.4, '#0e5a77').replace('<path d="M0 0L26 -4L30 0z" fill="#0003"/>', ''), 'Drawing of a giant whale leaping beside a pier while two people watch. Their shadows fall in opposite directions');
  const snow = svg(sky('s6', '#a9bccb', '#edf3f6') + `<rect y="220" width="800" height="90" fill="#5c93ad"/><path d="M0 310Q240 280 480 300T800 290V480H0z" fill="#f5f9fb"/><path d="M0 390Q260 350 520 376T800 360V480H0z" fill="#dde8ee"/>` + palm(200, 400, 1.35) + palm(620, 380, 1.1) + `<path d="M130 196Q170 160 204 172Q250 150 290 200Q210 180 130 196zM560 208Q600 180 622 188Q664 176 694 212Q620 196 560 208z" fill="#fff"/><g transform="translate(400 380)"><path d="M10 0L70 -10L74 0z" fill="#0002"/><path d="M-40 0H40L30 -8H-30z" fill="#c98a52"/><rect x="-3" y="-90" width="6" height="90" fill="#8a5a34"/><path d="M-62 -76Q0 -140 62 -76z" fill="#d8262f"/><path d="M-20 -76Q0 -140 20 -76z" fill="#fff"/><path d="M-50 -88Q0 -134 50 -88Q0 -112 -50 -88z" fill="#fff"/></g>` + Array.from({ length: 46 }, (_, i) => `<circle cx="${(i * 137) % 800}" cy="${(i * 83) % 460}" r="${3 + i % 3}" fill="#fff"/>`).join(''), 'Drawing of a beach with palms and a parasol, all covered in snow');
  const queue = svg(town('s7', '#8cc5e2', '#e4f3f8') + `<path d="M0 390H800V480H0z" fill="#b9bdbd"/><path d="M0 390H800V400H0z" fill="#94999a"/><rect x="326" y="190" width="164" height="200" fill="#f3f0e8"/><rect x="340" y="210" width="136" height="36" fill="#22303a"/><text x="408" y="235" text-anchor="middle" font-size="22" font-weight="700" fill="#fff" font-family="Arial,sans-serif">SHOP</text><rect x="344" y="262" width="70" height="80" fill="#2f5d73"/><rect x="430" y="262" width="42" height="128" fill="#6d4a2f"/>` + [470, 512, 552, 596, 640, 682, 728, 772].map((x, i) => person(x, 432, 1.35, ['#d8262f', '#ffc72e', '#0e5a77', '#4e8f5b', '#7a5aa6', '#e98b62', '#22303a', '#2f93c4'][i])).join(''), 'Drawing of a queue of eight people outside a small shop');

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

  window.SCENES = { hero, heroClues, ireland, japan, brazil, flood, whale, snow, queue, map };
})();
