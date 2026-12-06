/* Scene 2: Meats, seafood & classic dishes (meats).
   Showpieces: Animal + 肉 Transparent Formula Grid, Seafood & 一条鱼 Classifier Card,
   鲜 = 鱼 + 羊 Umami Character Fusion, Animated Fire-Radical Wok & Steamer Board (火 vs 灬 with heatWaves),
   Singapore 海南鸡饭 & 北京烤鸭 Cultural Icons, and Worked Dish Decoder (西红柿炒鸡蛋). */
scene('meats', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('laoshi'); d.who('brush'); d.who('bao'); d.who('tone');

  /* 1. Animal + 肉 Transparent Rule ('animalrou') */
  const meatG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, meatG);
  T(meatG, 0, -184, '100% TRANSPARENT RULE:  ANIMAL + 肉 (ròu, meat)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(meatG, 0, -148, 'No unrelated pig→pork or cow→beef swaps — just add 肉!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const mCards = [
    [-165, -46, '猪 → 猪肉', 'zhūròu · pork', 'pig + meat', ZH.crimson],
    [165,  -46, '牛 → 牛肉', 'niúròu · beef', 'e.g. 牛肉面 (beef noodles)', ZH.gold],
    [-165,  96, '鸡 → 鸡肉', 'jīròu · chicken', 'chicken + meat', ZH.jade],
    [165,   96, '羊 → 羊肉', 'yángròu · lamb/mutton', 'sheep + meat', ZH.sky],
  ].map(([x, y, hz, py, note, col]) => {
    const c = G(meatG); tr(c, x, y);
    E('rect', { x: -152, y: -58, width: 304, height: 116, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, c);
    T(c, 0, -14, hz, { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(c, 0, 20, py, { size: 18, weight: 700, anchor: 'middle', fill: col, font: FB });
    T(c, 0, 44, note, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return c;
  });

  /* 2. Seafood & 一条鱼 Classifier ('seafood') */
  const seaG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, seaG);
  T(seaG, 0, -176, 'SEAFOOD (海鲜 hǎixiān) & EXACT CLASSIFIERS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Fish panel with vector fish silhouette
  E('rect', { x: -320, y: -136, width: 640, height: 152, rx: 16, fill: 'rgba(90,180,224,0.14)', stroke: ZH.sky, 'stroke-width': 3 }, seaG);
  const fish = G(seaG); tr(fish, -225, -60);
  E('path', { d: 'M-52,0 C-34,-30 22,-30 46,0 C22,30 -34,30 -52,0 Z', fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 3 }, fish);
  E('path', { d: 'M42,0 L68,-22 L68,22 Z', fill: '#0284C7', stroke: '#E0F2FE', 'stroke-width': 2.5 }, fish);
  E('circle', { cx: -30, cy: -5, r: 5, fill: '#0F172A' }, fish);
  T(seaG, -124, -86, '**一条鱼** (yī tiáo yú) — one whole fish', { size: 22, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(seaG, -124, -48, 'Long, flexible classifier **条** (tiáo)!', { size: 19, weight: 700, fill: '#BAE6FD', boldFill: '#56D69B', font: FB });
  T(seaG, -124, -14, '✗ NEVER write 一个鱼!', { size: 19, weight: 800, fill: '#FCA5A5', font: FB });
  // Prawn panel
  E('rect', { x: -320, y: 36, width: 640, height: 112, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: ZH.gold, 'stroke-width': 3 }, seaG);
  T(seaG, 0, 78, '**虾** (xiā, prawn / shrimp)', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(seaG, 0, 120, '**一只虾** (one prawn)   or   **一盘虾** (a plate of prawns)', { size: 21, weight: 700, anchor: 'middle', fill: '#FDE68A', boldFill: '#56D69B', font: FB });
  const fishStamp = zhStamp(d.fg, 'NO 一个鱼!', '#EF4444');

  /* 3. 鲜 = 鱼 + 羊 Character Fusion ('umami') */
  const umaG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, umaG);
  T(umaG, 0, -172, 'WHY DOES 鲜 (xiān) MEAN FRESH / SAVOURY?', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Equation blocks: 鱼 + 羊 = 鲜
  const drawUBox = (x, hz, lb, col) => {
    const b = G(umaG); tr(b, x, -42);
    E('rect', { x: -82, y: -74, width: 164, height: 148, rx: 18, fill: '#1C2A4A', stroke: col, 'stroke-width': 3.5 }, b);
    T(b, 0, 8, hz, { size: 64, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 52, lb, { size: 19, weight: 700, anchor: 'middle', fill: col, font: FB });
    return b;
  };
  const u1 = drawUBox(-220, '鱼', 'yú · fish', ZH.sky);
  T(umaG, -110, -32, '+', { size: 46, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const u2 = drawUBox(0, '羊', 'yáng · lamb', ZH.gold);
  T(umaG, 110, -32, '=', { size: 46, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const u3 = drawUBox(220, '鲜', 'xiān · fresh!', ZH.good);
  E('rect', { x: -316, y: 66, width: 632, height: 122, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: ZH.good, 'stroke-width': 2.5 }, umaG);
  T(umaG, 0, 108, 'Found in **海鲜** (hǎixiān, seafood) & **新鲜** (xīnxiān, fresh)!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(umaG, 0, 148, 'Cooking fish + lamb together unlocked savoury sweetness in ancient China!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  /* 4. SHOWPIECE: Animated Fire-Radical Wok & Steamer Board ('firerad') */
  const fireG = G(d.fg);
  E('rect', { x: -362, y: -236, width: 724, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.crimson, 'stroke-width': 4 }, fireG);
  T(fireG, 0, -188, 'DECODING COOKING VERBS VIA HEAT RADICALS (火 & 灬)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left Panel: 火 Direct Heat
  const directBox = G(fireG); tr(directBox, -172, 18);
  E('rect', { x: -162, y: -172, width: 324, height: 344, rx: 18, fill: '#2B1418', stroke: '#EF4444', 'stroke-width': 3.5 }, directBox);
  T(directBox, 0, -134, 'LEFT FIRE: 火 (huǒ)', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(directBox, 0, -106, 'Direct wok / oven / oil heat', { size: 17, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  const flameW = heatWaves(directBox, { n: 3, h: 24, spacing: 26, color: '#FB923C', width: 3.5 });
  tr(flameW, 0, 162);
  [
    [-58, '**炒** (chǎo) · stir-fry', '西红柿炒鸡蛋 · 炒饭'],
    [10,  '**烤** (kǎo) · roast / toast', '北京烤鸭 · 烤面包'],
    [78,  '**炸** (zhá) · deep-fry', '炸鸡 (fried chicken)'],
  ].forEach(([y, hd, ex]) => {
    E('rect', { x: -142, y: y - 28, width: 284, height: 60, rx: 12, fill: 'rgba(255,255,255,0.06)' }, directBox);
    T(directBox, -126, y - 4, hd, { size: 21, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(directBox, -126, y + 22, ex, { size: 16, weight: 700, fill: '#FDE68A', font: FB });
  });

  // Right Panel: 灬 Four Fire-Dots (Pot & Steam)
  const potBox = G(fireG); tr(potBox, 172, 18);
  E('rect', { x: -162, y: -172, width: 324, height: 344, rx: 18, fill: '#281F10', stroke: ZH.gold, 'stroke-width': 3.5 }, potBox);
  T(potBox, 0, -134, 'BOTTOM 4 DOTS: 灬', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(potBox, 0, -106, 'Flames under a cooking pot', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  const steamW = heatWaves(potBox, { n: 3, h: 24, spacing: 28, color: '#BAE6FD', width: 3.5 });
  tr(steamW, 0, 162);
  [
    [-52, '**煮** (zhǔ) · boil in water', '煮面条 · 煮鸡蛋'],
    [32,  '**蒸** (zhēng) · steam', '蒸鱼 (一条蒸鱼) · 蒸包子'],
  ].forEach(([y, hd, ex]) => {
    E('rect', { x: -142, y: y - 32, width: 284, height: 72, rx: 12, fill: 'rgba(255,255,255,0.06)' }, potBox);
    T(potBox, -126, y - 4, hd, { size: 22, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B' });
    T(potBox, -126, y + 24, ex, { size: 17, weight: 700, fill: '#CCFBF1', font: FB });
  });
  T(potBox, 0, 102, '4 dots 灬 = flames under a pot!', { size: 17, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* 5. Cultural Icons: 海南鸡饭 & 北京烤鸭 ('icons') */
  const iconG = G(d.fg);
  const ic1 = zhHanziCard(iconG, '海南鸡饭 / 鸡饭', 'Hǎinán jīfàn / jīfàn', 'Singapore’s national dish in every 小贩中心 · drops 肉 (vs 牛肉面 keeps 肉!)',
    { w: 715, h: 196, hanziSize: 40, pinyinSize: 24, enSize: 19, tab: 'SINGAPORE ICON', tabCol: '#0F766E', stroke: ZH.jade });
  tr(ic1, 0, -116);
  const ic2 = zhHanziCard(iconG, '北京烤鸭', 'Běijīng kǎoyā', 'Peking roast duck · high-value IGCSE cultural example (烤 = roast!)',
    { w: 715, h: 196, hanziSize: 42, pinyinSize: 24, enSize: 20, tab: 'BEIJING ICON', tabCol: '#B91C1C', stroke: ZH.gold });
  tr(ic2, 0, 116);

  /* 6. Worked Dish Breakdown ('worked') */
  const workG = G(d.fg);
  E('rect', { x: -358, y: -225, width: 716, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, workG);
  T(workG, 0, -176, 'WORKED DISH DECODER: 西红柿炒鸡蛋', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dishPat = zhPattern(workG, 'INGREDIENT A  +  COOKING VERB  +  INGREDIENT B', [
    { role: 'INGREDIENT A', hanzi: '西红柿', pinyin: 'xīhóngshì (tomato)', col: ZH.crimson, size: 28 },
    { role: 'COOKING VERB', hanzi: '炒', pinyin: 'chǎo (stir-fry)', col: ZH.gold, size: 34 },
    { role: 'INGREDIENT B', hanzi: '鸡蛋', pinyin: 'jīdàn (eggs)', col: ZH.jade, size: 28 },
  ], { w: 672, stroke: ZH.gold });
  tr(dishPat, 0, -24);
  E('rect', { x: -326, y: 102, width: 652, height: 92, rx: 16, fill: 'rgba(86,214,155,0.16)', stroke: ZH.good, 'stroke-width': 3 }, workG);
  T(workG, 0, 140, '**妈妈晚饭做西红柿炒鸡蛋。**', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(workG, 0, 174, 'Māma wǎnfàn zuò xīhóngshì chǎo jīdàn. (Mum makes tomato & eggs for dinner.)', { size: 17, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  /* Shots */
  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('seafood') - 0.05, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'smug' } } })
    .shot(at('umami') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('firerad') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('icons') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(meatG, at('animalrou') + 0.06, end('animalrou') + 0.2, 775, 385);
  d.pop(seaG, at('seafood') + 0.06, end('seafood') + 0.2, 780, 365);
  d.pop(umaG, at('umami') + 0.06, end('umami') + 0.2, 775, 385);
  d.pop(fireG, at('firerad') + 0.06, end('firerad') + 0.2, 778, 385);
  d.pop(iconG, at('icons') + 0.06, end('icons') + 0.2, 775, 385);
  d.pop(workG, at('worked') + 0.06, end('worked') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    mCards.forEach((c, i) => op(c, P(t, mid('animalrou', 0.16 + i * 0.14), 0.24, pop)));

    const fsOn = t >= mid('seafood', 0.45) && t <= end('seafood') + 0.2;
    op(fishStamp, fsOn ? 1 : 0);
    if (fsOn) { tr(fishStamp, 780, 558, 0.78); fishStamp.set(P(t, mid('seafood', 0.45), 0.38, linear)); }

    op(u1, P(t, mid('umami', 0.12), 0.24, pop));
    op(u2, P(t, mid('umami', 0.26), 0.24, pop));
    op(u3, P(t, mid('umami', 0.44), 0.28, pop));

    op(directBox, P(t, mid('firerad', 0.10), 0.26, pop));
    op(potBox, P(t, mid('firerad', 0.46), 0.26, pop));
    if (!S.reduce) { flameW.upd(t); steamW.upd(t); }

    op(dishPat, P(t, mid('worked', 0.12), 0.28, pop));
  };
});
