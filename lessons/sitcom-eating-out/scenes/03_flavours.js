/* Scene 3: The five flavours & dietary requests (flavours).
   Showpiece: Custom SVG Animated Five-Flavour Pentagon Wheel (五味 — 酸甜苦辣咸)
   lighting up each taste node clockwise with its classic dish! Plus Radical Detective
   clues (舌+甘, 酉, 艹), 好吃 vs 好喝 soup trap + SOUP = 好喝! stamp, polite kitchen
   customisation (忌口), 对…过敏 allergy frame, and worked customisation example. */
scene('flavours', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('bao'); d.who('laoshi'); d.who('tone'); d.who('chloe'); d.who('brush');

  /* 1. Showpiece: Custom SVG Animated Five-Flavour Pentagon Wheel ('wheel') */
  const whG = G(d.fg);
  E('rect', { x: -362, y: -242, width: 724, height: 484, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, whG);
  T(whG, 0, -198, '五味 (wǔwèi) — THE FIVE FLAVOURS WHEEL', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Pentagon wheel centered at (-166, 20)
  const ringG = G(whG); tr(ringG, -166, 20);
  E('circle', { r: 122, fill: 'none', stroke: '#475569', 'stroke-width': 3, 'stroke-dasharray': '7,5' }, ringG);
  E('circle', { r: 36, fill: '#1C2A4A', stroke: ZH.gold, 'stroke-width': 3 }, ringG);
  T(ringG, 0, 1, '五味', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ringG, 0, 20, 'wǔwèi', { size: 12, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const fSpecs = [
    ['酸', 'suān', 'sour', '#F59E0B', '酸辣汤有一点儿酸', 'Hot-and-sour soup is tangy!'],
    ['甜', 'tián', 'sweet', '#EC4899', '酸甜鱼 (sour-sweet!)', 'Mandarin says 酸 BEFORE 甜!'],
    ['苦', 'kǔ', 'bitter', '#22C55E', '黑咖啡 / 苦瓜', 'Black coffee / bitter gourd'],
    ['辣', 'là', 'spicy', '#EF4444', '四川火锅又麻又辣！', 'Numbing & spicy hotpot!'],
    ['咸', 'xián', 'salty', '#38BDF8', '今天的汤太咸了。', 'Today’s soup is too salty!'],
  ];
  const fNodes = fSpecs.map(([hz, py, en, col], i) => {
    const a = -Math.PI / 2 + (i * TAU) / 5;
    const nx = Math.cos(a) * 124, ny = Math.sin(a) * 120;
    const n = G(ringG); tr(n, nx, ny);
    const box = E('rect', { x: -49, y: -29, width: 98, height: 58, rx: 12, fill: '#16213B', stroke: col, 'stroke-width': 3 }, n);
    T(n, 0, -4, hz + ' ' + py, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(n, 0, 19, en, { size: 14, weight: 700, anchor: 'middle', fill: col, font: FB });
    return { n, box, col };
  });

  // Live right-hand Flavour Spotlight card
  const spotG = G(whG); tr(spotG, 198, 20);
  E('rect', { x: -138, y: -150, width: 276, height: 300, rx: 16, fill: '#1C2A4A', stroke: ZH.gold, 'stroke-width': 3 }, spotG);
  T(spotG, 0, -112, 'CLASSIC ORDER:', { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(spotG, 0, -76, '酸 · 甜 · 苦 · 辣 · 咸', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wBig = T(spotG, 0, -4, '酸 suān', { size: 38, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const wDish = T(spotG, 0, 48, '酸辣汤有一点儿酸', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const wEn = T(spotG, 0, 86, 'Hot-and-sour soup is tangy!', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(spotG, 0, 128, 'NEVER say 甜酸 — ALWAYS 酸甜!', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 2. Radical Detective + 清淡 / 香 ('radicals') */
  const radG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, radG);
  T(radG, 0, -190, 'FLAVOUR RADICALS + EXTRA TASTE WORDS', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rRows = [
    ['甜 (tián, sweet)', '舌 (tongue) + 甘 (sweet) — tongue tasting sugar!', '#EC4899'],
    ['酸 (suān) & 醋 (cù)', '酉 (ancient wine jar) — wine ferments sour into vinegar!', '#F59E0B'],
    ['苦 (kǔ, bitter)', '艹 (grass/herb) + 古 — medicinal herbs & bitter gourd (苦瓜)!', '#22C55E'],
    ['清淡 & 香', 'qīngdàn (light/mild, 广东菜) · xiāng (fragrant, 烤鸭真香啊!)', ZH.sky],
  ].map(([hd, bd, col], i) => {
    const r = G(radG); tr(r, 0, -124 + i * 78);
    E('rect', { x: -326, y: -32, width: 652, height: 66, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -306, -4, hd, { size: 21, weight: 800, fill: col });
    T(r, -306, 22, bd, { size: 17, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });
  E('rect', { x: -326, y: 158, width: 652, height: 56, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: ZH.gold, 'stroke-width': 2.5 }, radG);
  T(radG, 0, 193, 'Metaphor: **生活的酸甜苦辣** — joys & sorrows of life!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* 3. Giant Trap: 好吃 vs 好喝 ('chihao') */
  const chCmp = zhCompare(d.fg,
    { title: '好吃 (hǎochī) — SOLID FOOD', col: ZH.gold, body: '**饺子很好吃！** ✓\n**海南鸡饭很好吃！** ✓\n\n✗ **酸辣汤很好吃！**\nNEVER use 好吃 for soup or drinks!' },
    { title: '好喝 (hǎohē) — DRINKS & 汤!', col: ZH.good, body: '**绿茶很好喝！** ✓\n**鱼汤很好喝！** ✓\n**酸辣汤很好喝！** ✓\n\nRule: **喝汤** → ALWAYS **好喝**!' },
    { w: 740 });
  const soupStamp = zhStamp(d.fg, 'SOUP = 好喝!', '#22C55E');

  /* 4. Polite Dietary Requests & Drinks ('diet') */
  const dietG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, dietG);
  T(dietG, 0, -190, '忌口 (jìkǒu) — POLITE KITCHEN REQUESTS', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dRows = [
    ['不要太辣 / 不要辣椒', 'bù yào tài là / làjiāo', 'Not too spicy / no chilli', ZH.crimson],
    ['少放盐 / 少放油', 'shǎo fàng yán / yóu', 'Put less salt / oil (keep 放!)', ZH.gold],
    ['不要放香菜', 'bù yào fàng xiāngcài', 'No coriander / cilantro', ZH.good],
    ['我吃素，不吃肉。', 'Wǒ chīsù, bù chī ròu.', 'I’m vegetarian, no meat', ZH.jade],
    ['少糖、不加冰', 'shǎotáng, bù jiā bīng', 'Less sugar, no ice (drinks)', ZH.sky],
  ].map(([hz, py, en, col], i) => {
    const r = G(dietG); tr(r, 0, -126 + i * 74);
    E('rect', { x: -326, y: -30, width: 652, height: 62, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -306, -3, hz, { size: 23, weight: 800, fill: '#FFFFFF' });
    T(r, -306, 21, py, { size: 16, weight: 700, fill: col, font: FB });
    T(r, 306, 8, en, { size: 18, weight: 700, anchor: 'end', fill: '#E2E8F0', font: FB });
    return r;
  });

  /* 5. Food Allergy Frame ('allergy') */
  const alG = G(d.fg);
  const alPat = zhPattern(alG, 'FOOD ALLERGY FRAME: 对…过敏', [
    { role: 'SUBJECT', hanzi: '我', pinyin: 'Wǒ (I)', col: ZH.sky, size: 32 },
    { role: 'ANCHOR!', hanzi: '对', pinyin: 'duì (towards)', col: ZH.crimson, size: 32 },
    { role: 'ALLERGEN', hanzi: '花生 / 海鲜', pinyin: 'peanuts / seafood', col: ZH.gold, size: 22 },
    { role: 'ALLERGIC', hanzi: '过敏', pinyin: 'guòmǐn', col: ZH.good, size: 30 },
  ], { w: 730, stroke: ZH.crimson });
  tr(alPat, 0, -76);
  const alCard = zhCard(alG,
    '✓ **我对花生过敏。** (Wǒ duì huāshēng guòmǐn.)\n✗ **我过敏花生。** (Never drop **对**!)',
    { w: 730, size: 26, stroke: ZH.gold, boldFill: '#56D69B' });
  tr(alCard, 0, 128);

  /* 6. Worked Kitchen Request ('worked') */
  const wCard = zhCard(d.fg,
    '**WORKED KITCHEN CUSTOMISATION**\n“Waiter, please don’t make the beef noodles too spicy,\nand don’t put coriander in.”\n\n**服务员，牛肉面请不要太辣，也不要放香菜。**\nFúwùyuán, niúròumiàn qǐng bù yào tài là, yě bù yào fàng xiāngcài.',
    { w: 710, size: 24, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ZH.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('radicals') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('chihao') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('diet') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('allergy') - 0.05, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(whG, at('wheel') + 0.06, end('wheel') + 0.2, 775, 385);
  d.pop(radG, at('radicals') + 0.06, end('radicals') + 0.2, 775, 385);
  d.pop(chCmp, at('chihao') + 0.06, end('chihao') + 0.2, 780, 345);
  d.pop(dietG, at('diet') + 0.06, end('diet') + 0.2, 775, 385);
  d.pop(alG, at('allergy') + 0.06, end('allergy') + 0.2, 780, 385);
  d.pop(wCard, at('worked') + 0.06, end('worked') + 0.25, 775, 365);

  return t => {
    d.upd(t);
    // Spin highlight clockwise across the 5 flavours during 'wheel'
    if (t >= at('wheel') - 0.05 && t <= end('wheel') + 0.3) {
      const f = clamp((t - at('wheel')) / Math.max(0.1, end('wheel') - at('wheel')));
      const idx = Math.min(4, Math.floor(f * 5));
      fNodes.forEach(({ box, col }, i) => {
        const on = i === idx;
        attr(box, 'stroke-width', on ? 5 : 2.5);
        attr(box, 'fill', on ? '#283A63' : '#141D34');
        attr(box, 'stroke', on ? '#FFE45C' : col);
      });
      const sp = fSpecs[idx];
      setText(wBig, sp[0] + ' ' + sp[1]);
      setText(wDish, sp[4]);
      setText(wEn, sp[5]);
    }
    rRows.forEach((r, i) => op(r, P(t, mid('radicals', 0.06 + i * 0.17), 0.24, pop)));
    dRows.forEach((r, i) => op(r, P(t, mid('diet', 0.06 + i * 0.14), 0.22, pop)));

    const stOn = t >= mid('chihao', 0.44) && t <= end('chihao') + 0.2;
    op(soupStamp, stOn ? 1 : 0);
    if (stOn) { tr(soupStamp, 780, 585, 0.88); soupStamp.set(P(t, mid('chihao', 0.44), 0.38, linear)); }
  };
});
