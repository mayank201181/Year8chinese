/* Scene 1: Weather types & verb-object splits (conditions).
   Showpieces: Asking weather HanziCard, Three Grammar Families chart (Sky Nouns + 是,
   Cloud State no 是, Verb + Object NEVER 是), Animated Verb-Object Splitter (下 + 大/小 + 雨,
   刮 + 大 + 风), Worked Singapore storm sentence, Rain Roof 雨 radical showcase,
   晴 (日) vs 阴 (月) radical compare, and 大风 / 台风 → Typhoon wind-swirl card. */
scene('conditions', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('laoshi'); d.who('brush'); d.who('chloe'); d.who('tone'); d.who('bao');

  /* 1. Asking about weather ('ask') */
  const askG = G(d.fg);
  const askPat = zhPattern(askG, 'ASKING ABOUT WEATHER (NO DUMMY "IT"!)', [
    { role: 'TIME', hanzi: '今天', pinyin: 'Jīntiān', col: ZH.sky },
    { role: 'PLACE', hanzi: '新加坡的', pinyin: 'Xīnjiāpō de', col: ZH.gold },
    { role: 'WEATHER', hanzi: '天气', pinyin: 'tiānqì', col: ZH.jade },
    { role: 'HOW IS IT?', hanzi: '怎么样？', pinyin: 'zěnmeyàng?', col: ZH.crimson },
  ], { w: 720, stroke: ZH.gold });
  tr(askPat, 0, -68);
  const askSub = zhCard(askG, '**今天新加坡的天气怎么样？**\nWhat is Singapore’s weather like today?\nPut **Time + Place** right at the front!', { w: 720, size: 25, stroke: ZH.jade, boldFill: '#FFE45C' });
  tr(askSub, 0, 138);

  /* 2. Three Grammar Families chart ('families' & 'verbobj') */
  const famG = G(d.fg);
  E('rect', { x: -358, y: -240, width: 716, height: 480, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, famG);
  T(famG, 0, -196, 'THREE GRAMMAR FAMILIES OF WEATHER WORDS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const famCols = [
    { x: -224, title: '1. SKY NOUNS', tag: 'USE 是 ✓', fill: 'rgba(245,183,49,0.16)', col: ZH.gold,
      words: ['晴天 qíngtiān', '阴天 yīntiān'], ex1: '今天是晴天。', ex2: '昨天是阴天。', note: 'Ends in 天 (day)' },
    { x: 0, title: '2. CLOUD STATE', tag: 'NO 是', fill: 'rgba(46,196,182,0.16)', col: ZH.jade,
      words: ['多云 duōyún', '有雾 yǒu wù'], ex1: '今天上午多云。', ex2: '伦敦早上有雾。', note: 'Cloudy / Foggy' },
    { x: 224, title: '3. VERB + OBJECT', tag: 'NEVER 是 ✗', fill: 'rgba(232,93,117,0.18)', col: ZH.crimson,
      words: ['下雨 · 下雪', '刮风 · 打雷'], ex1: '今天下雨。 ✓', ex2: '今天是下雨 ✗', note: 'Action + Noun!' },
  ].map(f => {
    const c = G(famG); tr(c, f.x, 12);
    E('rect', { x: -104, y: -178, width: 208, height: 368, rx: 16, fill: f.fill, stroke: f.col, 'stroke-width': 3 }, c);
    T(c, 0, -142, f.title, { size: 19, weight: 800, anchor: 'middle', fill: f.col });
    E('rect', { x: -72, y: -128, width: 144, height: 32, rx: 16, fill: f.col }, c);
    T(c, 0, -106, f.tag, { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(c, 0, -56, f.words[0], { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(c, 0, -22, f.words[1], { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    E('rect', { x: -92, y: 12, width: 184, height: 96, rx: 12, fill: 'rgba(15,23,42,0.85)' }, c);
    T(c, 0, 48, f.ex1, { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(c, 0, 86, f.ex2, { size: 19, weight: 700, anchor: 'middle', fill: f.col === ZH.crimson ? '#FCA5A5' : '#E2E8F0' });
    T(c, 0, 152, f.note, { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return c;
  });

  const voStamp = zhStamp(d.fg, 'NO 是 + VERB!', '#EF4444');

  /* 3. Showpiece: Animated Verb-Object Splitter ('split') */
  const splG = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, splG);
  T(splG, 0, -194, 'SPLIT VERB-OBJECT PAIRS TO INSERT 大 / 小!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated tiles: 下 ... 大 ... 雨
  const tileL = G(splG), tileM = G(splG), tileR = G(splG);
  const mkTile = (g, hz, py, role, col) => {
    E('rect', { x: -78, y: -62, width: 156, height: 124, rx: 18, fill: '#1C2A4A', stroke: col, 'stroke-width': 4 }, g);
    T(g, 0, -32, role, { size: 17, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(g, 0, 18, hz, { size: 48, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 48, py, { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  };
  mkTile(tileL, '下', 'xià (fall)', 'VERB', ZH.sky);
  mkTile(tileM, '大 / 小', 'dà / xiǎo', 'INSERT HERE!', ZH.gold);
  mkTile(tileR, '雨', 'yǔ (rain)', 'NOUN OBJECT', ZH.jade);

  // Result strip + Wrong comparison strip
  const resBox = G(splG); tr(resBox, 0, 82);
  E('rect', { x: -322, y: -44, width: 644, height: 88, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ZH.good, 'stroke-width': 3 }, resBox);
  T(resBox, 0, -8, '✓  **下大雨** (heavy rain)  ·  **下小雨** (drizzle)  ·  **刮大风** (strong wind)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(resBox, 0, 26, 'xià dà yǔ   ·   xià xiǎo yǔ   ·   guā dà fēng', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const badBox = G(splG); tr(badBox, 0, 178);
  E('rect', { x: -322, y: -32, width: 644, height: 64, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: ZH.bad, 'stroke-width': 3 }, badBox);
  T(badBox, 0, 8, '✗ NEVER PUT 大 FIRST:  大下雨 ✗   大刮风 ✗', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  /* 4. Worked example ('worked') */
  const workCard = zhCard(d.fg,
    '**WORKED EXAMPLE — HEAVY RAIN & STRONG WIND**\n**今天新加坡下大雨，也刮大风。**\nJīntiān Xīnjiāpō xià dà yǔ, yě guā dà fēng.\n(Today Singapore is raining heavily and has strong winds.)\nDrizzle (light rain) = **下小雨** (xià xiǎo yǔ)',
    { w: 710, size: 25, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ZH.good, boldFill: '#FFE45C' });

  /* 5. Radical Detective: Rain Roof 雨 ('rainroof') */
  const roofG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, roofG);
  T(roofG, 0, -176, 'RADICAL DETECTIVE: THE RAIN ROOF 雨 (yǔ)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -240, y: -148, width: 480, height: 74, rx: 16, fill: 'rgba(90,180,224,0.2)', stroke: ZH.sky, 'stroke-width': 3 }, roofG);
  T(roofG, 0, -98, '雨  =  4 raindrops under one cloud roof!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const roofChars = [
    ['雪', 'xuě', 'snow', ZH.sky],
    ['雷', 'léi', 'thunder', ZH.gold],
    ['雾', 'wù', 'fog', ZH.lilac],
    ['零', 'líng', 'zero', ZH.jade],
  ].map(([hz, py, en, col], i) => {
    const c = G(roofG); tr(c, -234 + i * 156, 48);
    E('rect', { x: -68, y: -96, width: 136, height: 196, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3.5 }, c);
    T(c, 0, -56, '雨 on top', { size: 15, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(c, 0, 12, hz, { size: 64, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(c, 0, 52, py, { size: 20, weight: 700, anchor: 'middle', fill: col, font: FB });
    T(c, 0, 82, en, { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return c;
  });

  /* 6. 晴 vs 阴 Radical Compare ('sunshade') */
  const sunCmp = zhCompare(d.fg,
    { title: '晴 (qíng) · SUNNY', col: ZH.gold, body: 'Sun radical **日** on the left!\n**晴天** (qíngtiān) = clear sunny day\n\nDON’T MIX UP:\n**请** (qǐng, please — speech **讠**)\n**情** (qíng, feeling — heart **忄**)' },
    { title: '阴 (yīn) · OVERCAST', col: ZH.sky, body: 'Moon / shade **月** on the right!\n**阴天** (yīntiān) = grey overcast day\n\nSun is hidden behind shade:\n**昨天是阴天。**' },
    { w: 740 });

  /* 7. Real-world Typhoon link ('typhoon') */
  const typG = G(d.fg);
  const typCard = zhHanziCard(typG, '大风  /  台风  →  TYPHOON!', 'dà fēng (big wind)   ·   táifēng (typhoon)', 'Fierce South China Sea storms gave English the word "typhoon"!', { w: 700, h: 250, hanziSize: 40, pinyinSize: 24, enSize: 22, tab: 'REAL-WORLD LINK', tabCol: '#0369A1', stroke: ZH.sky });
  const swirl = G(typG); tr(swirl, 278, -68);
  E('circle', { r: 34, fill: 'none', stroke: ZH.sky, 'stroke-width': 4, 'stroke-dasharray': '16 10' }, swirl);
  E('circle', { r: 18, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '10 8' }, swirl);

  /* Shots */
  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('families') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('verbobj') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('split') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('rainroof') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('sunshade') - 0.05, { set: 'room', cast: { bao: { x: 210, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('typhoon') - 0.05, { set: 'stage', cast: { bao: { x: 210, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(askG, at('ask') + 0.06, end('ask') + 0.2, 775, 375);
  d.pop(famG, at('families') + 0.06, end('verbobj') + 0.2, 775, 385);
  d.pop(splG, at('split') + 0.06, end('split') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.2, 775, 375);
  d.pop(roofG, at('rainroof') + 0.06, end('rainroof') + 0.2, 780, 385);
  d.pop(sunCmp, at('sunshade') + 0.06, end('sunshade') + 0.2, 775, 380);
  d.pop(typG, at('typhoon') + 0.06, end('typhoon') + 0.25, 775, 375);

  return t => {
    d.upd(t);

    // Three Grammar Families sequential reveal
    op(famCols[0], P(t, mid('families', 0.08), 0.28, pop));
    op(famCols[1], P(t, mid('families', 0.48), 0.28, pop));
    op(famCols[2], P(t, at('verbobj') + 0.08, 0.28, pop));

    const stOn = t >= mid('verbobj', 0.58) && t <= end('verbobj') + 0.2;
    op(voStamp, stOn ? 1 : 0);
    if (stOn) { tr(voStamp, 775, 672, 0.78); voStamp.set(P(t, mid('verbobj', 0.58), 0.36, linear)); }

    // Animated Verb-Object Splitter: 下 + 雨 start close, slide apart, 大/小 drops into the gap!
    const sp = P(t, mid('split', 0.14), 0.75, easeOut);
    tr(tileL, lerp(-84, -206, sp), -72);
    tr(tileR, lerp(84, 206, sp), -72);
    const dp = P(t, mid('split', 0.28), 0.55, pop);
    op(tileM, clamp(dp * 2));
    tr(tileM, 0, lerp(-165, -72, clamp(dp)));
    op(resBox, P(t, mid('split', 0.46), 0.28, pop));
    op(badBox, P(t, mid('split', 0.72), 0.28, pop));

    // Rain Roof characters pop in
    roofChars.forEach((c, i) => op(c, P(t, mid('rainroof', 0.16 + i * 0.14), 0.24, pop)));

    // Spinning typhoon swirl
    tr(swirl, 278, -68, 1, S.reduce ? 0 : (t * 95) % 360);
  };
});
