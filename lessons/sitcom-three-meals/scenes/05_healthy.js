/* Scene 5: Describing a balanced diet (healthy).
   Showpieces: 多 / 少 BEFORE Verb Comparison, Custom SVG Healthy Balanced Diet Plate & Pyramid
   (健康饮食 · 营养均衡 — Singapore HPB Healthy Plate + 3-Tier Pyramid),
   对身体好 / 对身体不好 Justification Board, IGCSE Paired Connectors (虽然…但是… / 因为…所以…),
   Singapore Nutri-Grade A–D Badges + 15-Character Proverb, and Worked Health Check. */
scene('healthy', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('laoshi'); d.who('bao'); d.who('brush'); d.who('tone'); d.who('chloe');

  /* 1. 多 / 少 BEFORE Verb ('duoshao') */
  const dsCmp = zhCompare(d.fg,
    { title: '✗ AFTER VERB (ENGLISH)', body: '**吃多蔬菜** ✗\n**喝少可乐** ✗\n\nSounds unnatural in standard Mandarin!' },
    { title: '✓ 多 / 少 + VERB + NOUN', body: '**我们应该多吃蔬菜和水果，**\n**多喝水。** ✓\n**我们要少吃快餐和零食，**\n**少喝可乐和奶茶。** ✓' },
    { w: 740 });
  const dsStamp = zhStamp(d.fg, '多/少 BEFORE VERB!', '#22C55E');

  /* 2. SHOWPIECE: Custom SVG Healthy Balanced Diet Plate & Pyramid ('plate') */
  const plateG = G(d.fg);
  E('rect', { x: -362, y: -240, width: 724, height: 480, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, plateG);
  T(plateG, 0, -192, '健康饮食 · 营养均衡 (HEALTHY BALANCED DIET)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left Half: 3-Tier Diet Pyramid
  const pyrG = G(plateG); tr(pyrG, -172, 10);
  // Base (Green: 多吃)
  const pBase = G(pyrG);
  E('polygon', { points: '-162,140 -114,52 114,52 162,140', fill: '#14532D', stroke: '#4ADE80', 'stroke-width': 3 }, pBase);
  T(pBase, 0, 92, '多吃 / 多喝', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pBase, 0, 120, '蔬菜 · 水果 · 米饭 · 温水', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Middle (Amber: 适量)
  const pMid = G(pyrG);
  E('polygon', { points: '-114,52 -64,-36 64,-36 114,52', fill: '#78350F', stroke: '#FBBF24', 'stroke-width': 3 }, pMid);
  T(pMid, 0, -2, '适量 · 很有营养', { size: 16, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(pMid, 0, 26, '鱼·鸡肉·牛奶·鸡蛋', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Peak (Red: 少吃)
  const pTop = G(pyrG);
  E('polygon', { points: '0,-124 -64,-36 64,-36', fill: '#7F1D1D', stroke: '#F87171', 'stroke-width': 3 }, pTop);
  T(pTop, 0, -54, '少吃', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(pTop, 0, -138, '糖 · 炸鸡 · 可乐 · 奶茶', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Right Half: Custom SVG Singapore HPB-Style Healthy Plate
  const dishG = G(plateG); tr(dishG, 178, -6);
  // Plate rim
  E('circle', { cx: 0, cy: 0, r: 122, fill: '#F8FAFC', stroke: '#CBD5E1', 'stroke-width': 5 }, dishG);
  // Left semicircle: 1/2 Green Veg & Fruit
  E('path', { d: 'M0,-106 A106,106 0 0,0 0,106 Z', fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 3 }, dishG);
  T(dishG, -52, -16, '1/2', { size: 22, weight: 800, anchor: 'middle', fill: '#052E16' });
  T(dishG, -52, 12, '蔬菜水果', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(dishG, -52, 36, '多吃!', { size: 17, weight: 800, anchor: 'middle', fill: '#FEF08A' });
  // Top-right quarter: 1/4 Amber Protein
  E('path', { d: 'M0,0 L0,-106 A106,106 0 0,1 106,0 Z', fill: '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 3 }, dishG);
  T(dishG, 48, -46, '1/4', { size: 18, weight: 800, anchor: 'middle', fill: '#451A03' });
  T(dishG, 48, -22, '鱼·肉·蛋', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Bottom-right quarter: 1/4 Sky Staples
  E('path', { d: 'M0,0 L106,0 A106,106 0 0,1 0,106 Z', fill: '#0EA5E9', stroke: '#FFFFFF', 'stroke-width': 3 }, dishG);
  T(dishG, 48, 36, '1/4', { size: 18, weight: 800, anchor: 'middle', fill: '#082F49' });
  T(dishG, 48, 62, '米饭主食', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(dishG, 0, 154, 'HPB Healthy Plate + **多喝水**!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // Bottom warning strip
  T(plateG, 0, 206, 'Limit **太油腻** (too greasy) & **太甜** (too sweet) foods for **营养均衡**!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. Explaining WHY: 对身体好 / 对身体不好 ('duishenti') */
  const duiG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, duiG);
  T(duiG, 0, -184, 'JUSTIFYING OPINIONS:  对身体好 / 对身体不好', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Good box
  E('rect', { x: -324, y: -146, width: 648, height: 112, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: ZH.good, 'stroke-width': 3 }, duiG);
  T(duiG, -302, -108, '✓ GOOD FOR YOUR HEALTH — 对身体好 (duì shēntǐ hǎo):', { size: 18, weight: 800, fill: '#56D69B', font: FB });
  T(duiG, 0, -64, '牛奶、鸡蛋和鱼很有营养，对身体很好。', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Bad box
  E('rect', { x: -324, y: -16, width: 648, height: 112, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, duiG);
  T(duiG, -302, 22, '✗ BAD FOR YOUR HEALTH — 对身体不好 (duì shēntǐ bù hǎo):', { size: 18, weight: 800, fill: '#FCA5A5', font: FB });
  T(duiG, 0, 66, '炸鸡太油腻了，可乐太甜了，对身体不好。', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Warning + breakfast rule
  E('rect', { x: -324, y: 114, width: 648, height: 92, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ZH.gold, 'stroke-width': 2.5 }, duiG);
  T(duiG, 0, 150, '✗ NEVER write 好给身体 or 是好!   ✓ **不吃早饭对身体不好。**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(duiG, 0, 182, 'Skipping breakfast is bad for your health!', { size: 18, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* 4. IGCSE Paired Connector Upgrade ('upgrade') */
  const upgG = G(d.fg);
  E('rect', { x: -358, y: -225, width: 716, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.lilac, 'stroke-width': 4 }, upgG);
  T(upgG, 0, -176, 'IGCSE ESSAY UPGRADE: PAIRED CONNECTORS', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(upgG, 0, -138, 'Don’t just list 6 foods — link opinions & reasons!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const conPat = zhPattern(upgG, '虽然…但是… (although… however…) + 所以 (therefore)', [
    { role: 'ALTHOUGH', hanzi: '虽然汉堡包很好吃', pinyin: 'suīrán… hěn hǎochī', col: ZH.sky, size: 20 },
    { role: 'HOWEVER', hanzi: '但是太油腻了', pinyin: 'dànshì tài yóunì le', col: ZH.crimson, size: 21 },
    { role: 'THEREFORE', hanzi: '所以我很少吃', pinyin: 'suǒyǐ wǒ hěn shǎo chī', col: ZH.good, size: 21 },
  ], { w: 676, stroke: ZH.lilac });
  tr(conPat, 0, -4);
  T(upgG, 0, 156, 'Also pair **因为…所以…** (because… therefore…) + **很有营养 / 营养均衡**!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 5. Singapore Nutri-Grade A–D & 15-Character Proverb ('nutri') */
  const nutG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, nutG);
  T(nutG, 0, -184, 'SINGAPORE NUTRI-GRADE & CLASSIC PROVERB', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Nutri-Grade A B C D colour badges
  const grades = [
    [-210, 'A', '#15803D', '水 / 无糖'],
    [-70,  'B', '#65A30D', '少糖'],
    [70,   'C', '#D97706', '半糖'],
    [210,  'D', '#DC2626', '少喝含糖!'],
  ].map(([x, lt, col, lb]) => {
    const b = G(nutG); tr(b, x, -96);
    E('rect', { x: -58, y: -44, width: 116, height: 88, rx: 14, fill: col, stroke: '#FFFFFF', 'stroke-width': 3 }, b);
    T(b, 0, 2, lt, { size: 38, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 32, lb, { size: 14, weight: 800, anchor: 'middle', fill: '#FEF9C3' });
    return b;
  });
  T(nutG, 0, -16, 'Menu labels: **少糖 / 半糖 / 无糖**   ·   Full sentences: **少放糖 / 少吃糖**!', { size: 19, weight: 800, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  // 15-character proverb hero box
  const provBox = G(nutG); tr(provBox, 0, 114);
  E('rect', { x: -324, y: -86, width: 648, height: 172, rx: 18, fill: 'rgba(245,183,49,0.16)', stroke: ZH.gold, 'stroke-width': 3.5 }, provBox);
  T(provBox, 0, -48, '15-CHARACTER CHINESE HEALTH PROVERB:', { size: 18, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(provBox, 0, 0, '早饭要吃好，午饭要吃饱，晚饭要吃少。', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(provBox, 0, 36, 'Zǎofàn yào chī hǎo, wǔfàn yào chī bǎo, wǎnfàn yào chī shǎo.', { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(provBox, 0, 68, '“Eat breakfast well, eat lunch until full, eat a light dinner!”', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 6. Worked Health-Advice Check ('worked') */
  const workG = G(d.fg);
  E('rect', { x: -358, y: -225, width: 716, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, workG);
  T(workG, 0, -176, 'WORKED IGCSE HEALTH-ADVICE SENTENCES', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hPat = zhPattern(workG, '多 / 少 + VERB + NOUN  +  对身体好', [
    { role: 'ADVERB + VERB', hanzi: '多吃', pinyin: 'duō chī', col: ZH.gold },
    { role: 'HEALTHY FOODS', hanzi: '蔬菜和水果', pinyin: 'shūcài hé shuǐguǒ', col: ZH.good, size: 23 },
    { role: 'HEALTH FRAME', hanzi: '对身体好', pinyin: 'duì shēntǐ hǎo', col: ZH.sky, size: 24 },
  ], { w: 672, stroke: ZH.good });
  tr(hPat, 0, -24);
  E('rect', { x: -322, y: 102, width: 644, height: 92, rx: 16, fill: 'rgba(232,93,117,0.16)', stroke: ZH.crimson, 'stroke-width': 3 }, workG);
  T(workG, 0, 140, 'Your turn (“Drink less cola”):  **少喝可乐** (shǎo hē kělè)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(workG, 0, 174, 'Put 少 (less) right BEFORE 喝 (drink) — NEVER 喝少可乐!', { size: 18, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });

  /* Shots */
  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('plate') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('duishenti') - 0.05, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'smug' } } })
    .shot(at('upgrade') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('nutri') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(dsCmp, at('duoshao') + 0.06, end('duoshao') + 0.2, 778, 340);
  d.pop(plateG, at('plate') + 0.06, end('plate') + 0.2, 778, 385);
  d.pop(duiG, at('duishenti') + 0.06, end('duishenti') + 0.2, 780, 385);
  d.pop(upgG, at('upgrade') + 0.06, end('upgrade') + 0.2, 775, 385);
  d.pop(nutG, at('nutri') + 0.06, end('nutri') + 0.2, 780, 385);
  d.pop(workG, at('worked') + 0.06, end('worked') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    const dsOn = t >= mid('duoshao', 0.42) && t <= end('duoshao') + 0.2;
    op(dsStamp, dsOn ? 1 : 0);
    if (dsOn) { tr(dsStamp, 778, 565, 0.84); dsStamp.set(P(t, mid('duoshao', 0.42), 0.38, linear)); }

    op(pBase, P(t, mid('plate', 0.14), 0.26, pop));
    op(pMid, P(t, mid('plate', 0.38), 0.26, pop));
    op(pTop, P(t, mid('plate', 0.62), 0.26, pop));
    op(dishG, P(t, mid('plate', 0.24), 0.30, pop));

    op(conPat, P(t, mid('upgrade', 0.14), 0.28, pop));

    grades.forEach((b, i) => op(b, P(t, mid('nutri', 0.08 + i * 0.09), 0.22, pop)));
    op(provBox, P(t, mid('nutri', 0.56), 0.28, pop));

    op(hPat, P(t, mid('worked', 0.14), 0.28, pop));
  };
});
