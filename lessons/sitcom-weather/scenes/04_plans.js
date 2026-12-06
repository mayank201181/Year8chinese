/* Scene 4: Weather & knock-on plans (plans).
   Showpieces:
   1. IGCSE Weather → Real-Life Decisions card
   2. Paired Connector Frame 1 (因为…，所以…) & Frame 2 (如果…，Subject + 就 + Verb)
   3. Position Lock Compare: 所以 BEFORE Subject vs 就 AFTER Subject + SUBJECT BEFORE 就! stamp
   4. 4-Tile Singapore Weather Survival Kit + Handle Classifier 把 & 带/戴/待 Homophone Untangler
   5. Worked Sentosa Beach Plan (如果明天是晴天，我们就去海边。). */
scene('plans', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('laoshi'); d.who('brush'); d.who('tone'); d.who('bao'); d.who('chloe');

  /* 1. Why link weather to plans ('why') */
  const whyCard = zhCard(d.fg,
    '**TOP-BAND IGCSE MOVE: WEATHER → REAL PLANS!**\nDon’t stop at "it’s raining" — add what happens next:\n• What gear you carry (**带一把雨伞 / 穿雨衣**)\n• Where you go (**去海边 / 待在家**)\n• What changes (**比赛取消了** — match cancelled!)',
    { w: 700, size: 25, tab: 'IGCSE SPEAKING & WRITING', tabCol: '#0F766E', stroke: ZH.jade, boldFill: '#FFE45C' });

  /* 2. Frame 1: 因为…，所以… ('yinwei') */
  const ywG = G(d.fg);
  const ywPat = zhPattern(ywG, 'FRAME 1: PAIRED CONNECTORS (KEEP BOTH HALVES!)', [
    { role: 'BECAUSE', hanzi: '因为', pinyin: 'Yīnwèi', col: ZH.gold },
    { role: 'WEATHER', hanzi: '今天下大雨，', pinyin: 'jīntiān xià dà yǔ,', size: 21, col: ZH.sky },
    { role: 'THEREFORE', hanzi: '所以', pinyin: 'suǒyǐ', col: ZH.crimson },
    { role: 'RESULT', hanzi: '我们待在家', pinyin: 'wǒmen dāi zài jiā', size: 21, col: ZH.good },
  ], { w: 720, stroke: ZH.gold });
  tr(ywPat, 0, -68);
  const ywSub = zhCard(ywG,
    '**因为今天下大雨，所以我们不能在操场上踢足球。**\nBecause it’s raining heavily today, we can’t play football on the field.\n(Unlike English, Mandarin LOVES pairing **因为** + **所以** together!)',
    { w: 720, size: 23, stroke: ZH.crimson, boldFill: '#FFE45C' });
  tr(ywSub, 0, 134);

  /* 3. Frame 2: 如果…，Subject + 就 + Verb ('ruguo') */
  const rgG = G(d.fg);
  const rgPat = zhPattern(rgG, 'FRAME 2: IF… THEN… CONDITIONAL PLANS', [
    { role: 'IF', hanzi: '如果', pinyin: 'Rúguǒ', col: ZH.jade },
    { role: 'CONDITION', hanzi: '明天下午下雨，', pinyin: 'míngtiān xiàwǔ xià yǔ,', size: 19, col: ZH.sky },
    { role: 'SUBJECT FIRST!', hanzi: '我', pinyin: 'wǒ', col: ZH.gold },
    { role: 'THEN + VERB', hanzi: '就带雨伞', pinyin: 'jiù dài yǔsǎn', size: 22, col: ZH.good },
  ], { w: 720, stroke: ZH.jade });
  tr(rgPat, 0, -68);
  const rgSub = zhCard(rgG,
    '**如果明天下午下雨，我就带一把雨伞。** (If it rains, I’ll bring an umbrella.)\n**如果明天是晴天，我们就去东海岸公园骑自行车！**\n(If tomorrow is sunny, we’ll cycle at East Coast Park!)',
    { w: 720, size: 23, stroke: ZH.gold, boldFill: '#FFE45C' });
  tr(rgSub, 0, 134);

  /* 4. Showpiece: 所以 vs 就 Position Lock ('jiulock') */
  const lockCmp = zhCompare(d.fg,
    { title: '所以 · BEFORE SUBJECT', col: ZH.sky, body: 'Conjunction opens clause **BEFORE** subject:\n**所以** + **我们** + Verb ✓\n\n**因为打雷，所以我们待在家。**' },
    { title: '就 · AFTER SUBJECT!', col: ZH.good, body: 'Adverb sits **AFTER** subject (like **也 / 常常**):\n**我 + 就 + 待在家** ✓\n\n✗ **就我待在家**  (WRONG!)' },
    { w: 740 });
  const lockStamp = zhStamp(d.fg, 'SUBJECT BEFORE 就!', '#22C55E');

  /* 5. Singapore Weather Survival Kit ('gear') */
  const kitG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, kitG);
  T(kitG, 0, -188, 'ESSENTIAL WEATHER GEAR & KNOCK-ON PLANS', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const gearTiles = [
    ['带一把雨伞', 'dài yì bǎ yǔsǎn', 'bring an umbrella (handle 把)', ZH.sky],
    ['穿一件雨衣', 'chuān yí jiàn yǔyī', 'wear a raincoat (top 件)', ZH.jade],
    ['待在家看书 / 看电影', 'dāi zài jiā kàn shū / diànyǐng', 'stay home to read / watch a film', ZH.lilac],
    ['去圣淘沙 / 去海边', 'qù Shèngtáoshā / hǎibiān', 'go to Sentosa / go to the beach', ZH.gold],
  ].map(([hz, py, en, col], i) => {
    const r = G(kitG); tr(r, 0, -110 + i * 94);
    E('rect', { x: -322, y: -38, width: 644, height: 78, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -300, -4, hz, { size: 25, weight: 800, fill: '#FFFFFF' });
    T(r, -300, 26, py, { size: 17, weight: 700, fill: col, font: FB });
    T(r, 300, 12, en, { size: 18, weight: 700, anchor: 'end', fill: '#E2E8F0', font: FB });
    return r;
  });

  /* 6. Handle Classifier 把 & 带/戴/待 Homophones ('classifier') */
  const clsG = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.crimson, 'stroke-width': 4 }, clsG);
  T(clsG, 0, -194, 'CLASSIFIER 把 (bǎ)  &  THREE SOUND-ALIKES!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top box: 把 handle classifier
  E('rect', { x: -322, y: -162, width: 644, height: 112, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: ZH.good, 'stroke-width': 3 }, clsG);
  T(clsG, 0, -120, '✓ **一把雨伞** (yì bǎ yǔsǎn)   ≠   ✗ 一个雨伞', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(clsG, 0, -76, 'Use measure word **把** (bǎ) for objects with a handle you grip!', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // Bottom 3 columns: 带 vs 戴 vs 待
  const homos = [
    ['带', 'dài', 'bring / carry', '带一把雨伞', ZH.sky],
    ['戴', 'dài', 'wear accessories', '戴帽子 / 眼镜', ZH.gold],
    ['待', 'dāi', 'stay somewhere', '待在家', ZH.lilac],
  ].map(([hz, py, en, ex, col], i) => {
    const c = G(clsG); tr(c, -216 + i * 216, 84);
    E('rect', { x: -98, y: -110, width: 196, height: 224, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3.5 }, c);
    T(c, 0, -40, hz, { size: 58, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(c, 0, 6, py, { size: 22, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(c, 0, 42, en, { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(c, 0, 82, ex, { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return c;
  });

  /* 7. Worked Sentosa Plan ('worked') */
  const workCard = zhCard(d.fg,
    '**WORKED EXAMPLE — SENTOSA BEACH PLAN**\n**如果明天是晴天，我们就去海边。**\nRúguǒ míngtiān shì qíngtiān, wǒmen jiù qù hǎibiān.\n(If tomorrow is a sunny day, we will go to the beach.)\n✓ Sky noun **晴天** takes **是**   ·   ✓ **我们** steps in BEFORE **就**!',
    { w: 715, size: 24, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ZH.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('yinwei') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('ruguo') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('jiulock') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('gear') - 0.05, { set: 'room', cast: { bao: { x: 210, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('classifier') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(whyCard, at('why') + 0.06, end('why') + 0.2, 775, 375);
  d.pop(ywG, at('yinwei') + 0.06, end('yinwei') + 0.2, 775, 375);
  d.pop(rgG, at('ruguo') + 0.06, end('ruguo') + 0.2, 775, 375);
  d.pop(lockCmp, at('jiulock') + 0.06, end('jiulock') + 0.2, 780, 335);
  d.pop(kitG, at('gear') + 0.06, end('gear') + 0.2, 775, 385);
  d.pop(clsG, at('classifier') + 0.06, end('classifier') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);

    const stOn = t >= mid('jiulock', 0.45) && t <= end('jiulock') + 0.2;
    op(lockStamp, stOn ? 1 : 0);
    if (stOn) { tr(lockStamp, 780, 580, 0.86); lockStamp.set(P(t, mid('jiulock', 0.45), 0.38, linear)); }

    gearTiles.forEach((r, i) => op(r, P(t, mid('gear', 0.06 + i * 0.18), 0.24, pop)));
    homos.forEach((c, i) => op(c, P(t, mid('classifier', 0.36 + i * 0.16), 0.24, pop)));
  };
});
