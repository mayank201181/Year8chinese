/* Scene 1: Golden STPV word order (stpv).
   Showpiece: Animated 5-Car STPV Film-Director Train Sorter rearranging Chloe's scrambled
   English blocks into 我星期五下午跟朋友一起在学校打篮球 with rotating spoked wheels,
   plus Big-to-Small Time Funnel, Hawker Centre pattern, Transport-before-去 comparison,
   Worked Library Translation, and Topic-Prominent Zoom + Some Tigers Practise Violin hook. */
scene('stpv', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('tone'); d.who('brush'); d.who('bao'); d.who('chloe');

  /* 1. Film-Director Adverbials Card ('director') */
  const dirG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, dirG);
  // Clapperboard top strip
  E('rect', { x: -332, y: -210, width: 664, height: 52, rx: 12, fill: '#1E293B', stroke: ZH.gold, 'stroke-width': 2.5 }, dirG);
  for (let i = 0; i < 6; i++) {
    E('polygon', { points: `${-320 + i * 110},-210 ${-285 + i * 110},-210 ${-305 + i * 110},-158 ${-340 + i * 110},-158`, fill: ZH.gold, opacity: 0.28 }, dirG);
  }
  T(dirG, 0, -176, 'FILM-DIRECTOR ORDER: SET THE STAGE FIRST!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dirG, 0, -124, 'Adverbials = details telling WHEN, WITH WHOM, or WHERE.', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // English box
  E('rect', { x: -324, y: -96, width: 648, height: 112, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#F87171', 'stroke-width': 2.5 }, dirG);
  T(dirG, -300, -64, 'ENGLISH (Action first, details pile onto the tail):', { size: 18, weight: 800, fill: '#FCA5A5', font: FB });
  T(dirG, 0, -24, 'I  [eat chicken rice]  +  at the hawker centre  +  at noon.', { size: 21, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  T(dirG, 0, 2, '✗ 我打篮球跟朋友在学校星期五下午  (4 red arrows!)', { size: 19, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Mandarin box
  const manBox = G(dirG);
  E('rect', { x: -324, y: 38, width: 648, height: 162, rx: 14, fill: 'rgba(86,214,155,0.15)', stroke: ZH.good, 'stroke-width': 3.5 }, manBox);
  T(manBox, -300, 72, 'MANDARIN GOLDEN FORMULA (EVERY STAGE DETAIL BEFORE VERB):', { size: 17.5, weight: 800, fill: '#56D69B', font: FB });
  T(manBox, 0, 118, '**Subject** + **Time** + **(跟…一起)** + **(在 + Place)** + **Verb**', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(manBox, 0, 158, 'Who  →  When  →  With Whom  →  Where  →  Action!', { size: 21, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  /* 2. Showpiece: Animated 5-Car STPV Train-Car Sorter ('train') */
  const trainG = G(d.fg);
  E('rect', { x: -364, y: -234, width: 728, height: 468, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, trainG);
  T(trainG, 0, -186, 'STPV FILM-DIRECTOR TRAIN-CAR SORTER', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trainG, 0, -150, 'Scrambled:  打篮球 / 我 / 在学校 / 星期五下午 / 跟朋友一起', { size: 19, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Railway track
  E('line', { x1: -344, y1: 72, x2: 344, y2: 72, stroke: '#94A3B8', 'stroke-width': 5 }, trainG);
  for (let tx = -330; tx <= 330; tx += 30) {
    E('line', { x1: tx, y1: 72, x2: tx - 8, y2: 83, stroke: '#64748B', 'stroke-width': 3 }, trainG);
  }

  const carDefs = [
    [-286, 84,  '1. S',    '我',       'Wǒ',         ZH.sky,     28],
    [-162, 134, '2. TIME', '星期五下午', 'xīngqīwǔ xiàwǔ', ZH.gold, 21],
    [-12,  136, '3. WITH', '跟朋友一起', 'gēn péngyou', ZH.jade,   21],
    [134,  126, '4. PLACE','在学校',    'zài xuéxiào', ZH.lilac,  24],
    [274,  126, '5. VERB', '打篮球',    'dǎ lánqiú',   ZH.crimson,24],
  ];
  const wheels = [];
  const trainCars = carDefs.map(([cx, w, role, hz, py, col, fsz], idx) => {
    const cg = G(trainG); tr(cg, cx, -18);
    E('rect', { x: -w / 2, y: -74, width: w, height: 140, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3.5 }, cg);
    E('rect', { x: -w / 2 + 6, y: -66, width: w - 12, height: 28, rx: 7, fill: col, opacity: 0.24 }, cg);
    T(cg, 0, -47, role, { size: 14.5, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(cg, 0, 4, hz, { size: fsz, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(cg, 0, 40, py, { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    if (idx < 4) E('line', { x1: w / 2, y1: 20, x2: w / 2 + 16, y2: 20, stroke: '#FFE45C', 'stroke-width': 5 }, cg);
    const wOff = Math.max(20, w / 3);
    [-wOff, wOff].forEach(wx => {
      const wg = G(cg); tr(wg, wx, 75);
      E('circle', { r: 12, fill: '#334155', stroke: '#F8FAFC', 'stroke-width': 2.5 }, wg);
      E('line', { x1: -8, y1: 0, x2: 8, y2: 0, stroke: '#FFE45C', 'stroke-width': 2 }, wg);
      E('line', { x1: 0, y1: -8, x2: 0, y2: 8, stroke: '#FFE45C', 'stroke-width': 2 }, wg);
      wheels.push({ wg, wx });
    });
    return { cg, cx };
  });

  // Final assembled sentence bar
  const trainRes = G(trainG);
  E('rect', { x: -332, y: 108, width: 664, height: 96, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: ZH.good, 'stroke-width': 3 }, trainRes);
  T(trainRes, 0, 146, '**我星期五下午跟朋友一起在学校打篮球。**', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(trainRes, 0, 180, 'Wǒ xīngqīwǔ xiàwǔ gēn péngyou yìqǐ zài xuéxiào dǎ lánqiú.', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  /* 3. Big-to-Small Time Rules ('time') */
  const timeG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, timeG);
  T(timeG, 0, -182, 'TIME RULES: BIG → SMALL, NEVER AT THE END!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tSteps = [
    [-212, 'BIGGEST', '星期五', 'Friday', ZH.crimson],
    [0,    'MIDDLE',  '下午',   'afternoon', ZH.gold],
    [212,  'SMALLEST','四点',   '4 o’clock', ZH.sky],
  ].map(([x, lb, hz, en, col], i) => {
    const g = G(timeG); tr(g, x, -82);
    E('rect', { x: -86, y: -56, width: 172, height: 112, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -30, lb, { size: 15, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(g, 0, 10, hz, { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 40, en, { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    if (i < 2) T(timeG, x + 106, -74, '→', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return g;
  });
  // 2 allowed slots + 1 banned slot
  E('rect', { x: -322, y: 4, width: 644, height: 92, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ZH.good, 'stroke-width': 3 }, timeG);
  T(timeG, -298, 40, '✓ After Subject:   **我星期天**吃鸡饭。', { size: 22, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B' });
  T(timeG, -298, 76, '✓ Fronted:           **星期天我**吃鸡饭。 (emphasis!)', { size: 22, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
  E('rect', { x: -322, y: 114, width: 644, height: 84, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, timeG);
  T(timeG, 0, 152, '✗ NEVER AT THE END:  我吃鸡饭星期天！', { size: 23, weight: 800, anchor: 'middle', fill: '#FECDD3' });
  T(timeG, 0, 182, 'Time must ALWAYS stand before the verb!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const noEndStamp = zhStamp(d.fg, 'NEVER AT END!', '#EF4444');

  /* 4. Hawker Centre Full Pattern ('place') */
  const placeG = G(d.fg);
  E('rect', { x: -362, y: -230, width: 724, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, placeG);
  T(placeG, 0, -182, 'WITH WHOM (跟…一起) & PLACE (在…) BEFORE VERB', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hawkPat = zhPattern(placeG, 'SINGAPORE HAWKER CENTRE EXAMPLE', [
    { role: 'S', hanzi: '我', pinyin: 'Wǒ', col: ZH.sky, size: 26 },
    { role: 'TIME', hanzi: '星期天中午', pinyin: 'Sun noon', col: ZH.gold, size: 19 },
    { role: 'WITH', hanzi: '跟家人一起', pinyin: 'with family', col: ZH.jade, size: 19 },
    { role: 'PLACE', hanzi: '在小贩中心', pinyin: 'hawker ctr', col: ZH.lilac, size: 19 },
    { role: 'VERB', hanzi: '吃鸡饭', pinyin: 'eat chkn rice', col: ZH.crimson, size: 22 },
  ], { w: 688, stroke: ZH.jade });
  tr(hawkPat, 0, -48);
  E('rect', { x: -332, y: 74, width: 664, height: 126, rx: 14, fill: '#1C2A4A', stroke: ZH.gold, 'stroke-width': 2.5 }, placeG);
  T(placeG, 0, 110, '✓ **我在小贩中心吃鸡饭。**   ✗ 我吃鸡饭在小贩中心', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(placeG, 0, 148, '✓ **在东海岸公园骑自行车** (zài Dōnghǎi’àn Gōngyuán qí zìxíngchē)', { size: 19, weight: 700, anchor: 'middle', fill: '#FDE68A', boldFill: '#FFE45C', font: FB });
  T(placeG, 0, 180, 'Both 跟 + person + 一起 and 在 + Place lock BEFORE the verb!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 5. Transport before 去 ('transport') */
  const trCmp = zhCompare(d.fg,
    { title: '✗ VERB BEFORE TRANSPORT', body: '**我去乌节路坐地铁。** ✗\n(Means: go to Orchard Road in order to ride the MRT!)\n\n**我去圣淘沙坐公共汽车。** ✗' },
    { title: '✓ TRANSPORT BEFORE 去', body: '**我坐地铁去乌节路。** ✓\n(zuò dìtiě qù Wūjiélù — take MRT to go to Orchard Road!)\n\n**我坐公共汽车去圣淘沙。** ✓' },
    { w: 730 });

  /* 6. Worked Library Translation ('worked') */
  const wrkG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, wrkG);
  T(wrkG, 0, -182, 'WORKED TRANSLATION: HIGHLIGHT & SLOT', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(wrkG, 0, -138, '“My older sister revises Chinese with classmates in the library every evening.”', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const wPat = zhPattern(wrkG, 'S + T + WITH + P + V', [
    { role: 'SUBJECT', hanzi: '姐姐', pinyin: 'Jiějie', col: ZH.sky, size: 24 },
    { role: 'TIME', hanzi: '每天晚上', pinyin: 'every eve', col: ZH.gold, size: 20 },
    { role: 'WITH', hanzi: '跟同学一起', pinyin: 'classmates', col: ZH.jade, size: 19 },
    { role: 'PLACE', hanzi: '在图书馆', pinyin: 'in library', col: ZH.lilac, size: 20 },
    { role: 'VERB', hanzi: '复习中文', pinyin: 'revise ZH', col: ZH.crimson, size: 20 },
  ], { w: 684, stroke: ZH.good });
  tr(wPat, 0, -12);
  E('rect', { x: -326, y: 112, width: 652, height: 92, rx: 14, fill: 'rgba(90,180,224,0.16)', stroke: ZH.sky, 'stroke-width': 2.5 }, wrkG);
  T(wrkG, 0, 148, 'Unscramble check:  看书 / 我 / 星期天上午 / 在家', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(wrkG, 0, 184, '→ **我星期天上午在家看书。** (Or **星期天上午我在家看书。**)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });

  /* 7. Why It Works + Mnemonic + Result Complement ('why') */
  const whyG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, whyG);
  T(whyG, 0, -182, 'WHY IT WORKS: BACKGROUND → FOREGROUND', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Zoom rows
  const zRows = [
    ['DATES', 'Year → Month → Day  (2026年 6月 12日)', ZH.sky],
    ['CLAUSES', 'When → With Whom → Where → Action', ZH.jade],
  ].map(([k, v, col], i) => {
    const r = G(whyG); tr(r, 0, -112 + i * 64);
    E('rect', { x: -322, y: -24, width: 644, height: 48, rx: 10, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -298, 7, k, { size: 17, weight: 800, fill: col, font: FB });
    T(r, -160, 7, v, { size: 20, weight: 700, fill: '#FFFFFF', font: FB });
    return r;
  });
  // Mnemonic banner
  E('rect', { x: -322, y: 2, width: 644, height: 96, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ZH.gold, 'stroke-width': 3 }, whyG);
  T(whyG, 0, 38, 'MEMORY HOOK:  **S**ome **T**igers **P**ractise **V**iolin', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(whyG, 0, 74, 'Subject → Time → Place (+ 跟…一起) → Verb!', { size: 20, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  // Exception note
  E('rect', { x: -322, y: 118, width: 644, height: 84, rx: 14, fill: 'rgba(168,130,255,0.15)', stroke: ZH.lilac, 'stroke-width': 2.5 }, whyG);
  T(whyG, 0, 152, 'Result-location exception:  **我把书放在桌子上。**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#DDD6FE' });
  T(whyG, 0, 184, '(Put book onto table — 在桌子上 is the RESULT of 放, not the setting!)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('train') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('time') - 0.05, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'annoyed' } } })
    .shot(at('place') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('transport') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('why') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(dirG, at('director') + 0.06, end('director') + 0.2, 775, 385);
  d.pop(trainG, at('train') + 0.06, end('train') + 0.2, 775, 385);
  d.pop(timeG, at('time') + 0.06, end('time') + 0.2, 775, 385);
  d.pop(placeG, at('place') + 0.06, end('place') + 0.2, 775, 385);
  d.pop(trCmp, at('transport') + 0.06, end('transport') + 0.2, 780, 375);
  d.pop(wrkG, at('worked') + 0.06, end('worked') + 0.2, 775, 385);
  d.pop(whyG, at('why') + 0.06, end('why') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    op(manBox, P(t, mid('director', 0.36), 0.30, pop));

    // Train cars roll in sequentially from right to lock into place!
    trainCars.forEach(({ cg, cx }, i) => {
      const p = P(t, mid('train', 0.06 + i * 0.12), 0.36, easeOut);
      op(cg, clamp(p * 3));
      const slideX = S.reduce ? cx : lerp(cx + 80, cx, p);
      tr(cg, slideX, -18);
    });
    const wRot = S.reduce ? 0 : (t * 110) % 360;
    wheels.forEach(({ wg, wx }) => tr(wg, wx, 75, 1, wRot));
    op(trainRes, P(t, mid('train', 0.68), 0.28, pop));

    tSteps.forEach((g, i) => op(g, P(t, mid('time', 0.08 + i * 0.14), 0.24, pop)));
    const stOn = t >= mid('time', 0.65) && t <= end('time') + 0.2;
    op(noEndStamp, stOn ? 1 : 0);
    if (stOn) { tr(noEndStamp, 975, 145, 0.70); noEndStamp.set(P(t, mid('time', 0.65), 0.35, linear)); }

    op(wPat, P(t, mid('worked', 0.22), 0.30, pop));
    zRows.forEach((r, i) => op(r, P(t, mid('why', 0.08 + i * 0.18), 0.24, pop)));
  };
});
