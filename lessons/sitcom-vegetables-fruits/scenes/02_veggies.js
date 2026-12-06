/* Scene 2: Vegetables, edible history & healthy eating (veggies).
   Showpiece: Edible History Vegetable Decoder (Native Colour Crops · Silk Road 胡/西 · Sea Trade 洋/番),
   Singapore Dual-Vocab Badge (西红柿=番茄, 土豆=马铃薯), Core Veg Basket (黄瓜/青菜/蘑菇/豆腐),
   胡萝卜 vs 萝卜 Trap, 多/少 BEFORE 吃 Comparison, Golden Health Frame, and Worked Translation. */
scene('veggies', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('laoshi'); d.who('bao'); d.who('chloe'); d.who('tone'); d.who('brush');

  /* 1. Showpiece: Edible History Vegetable Decoder ('history') */
  const histG = G(d.fg);
  E('rect', { x: -358, y: -235, width: 716, height: 470, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, histG);
  T(histG, 0, -188, '蔬菜 (shūcài · both wear 艹!) — EDIBLE HISTORY', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hCols = [
    ['NATIVE COLOURS', 'Direct Chinese names', '青菜 (greens)\n白菜 (bok choy!)', 'qīngcài · báicài', '#122B22', '#34D399'],
    ['SILK ROAD (胡/西)', 'Overland from West', '胡萝卜 (carrot)\n西瓜 (watermelon)', 'húluóbo · xīguā', '#2B1F11', '#FBBF24'],
    ['SEA TRADE (洋/番)', 'Arrived by ocean', '洋葱 (onion)\n番茄 (tomato)', 'yángcōng · fānqié', '#10253A', '#38BDF8'],
  ].map(([hd, sub, ex, py, bg, col], i) => {
    const c = G(histG); tr(c, -226 + i * 226, 22);
    E('rect', { x: -104, y: -168, width: 208, height: 344, rx: 16, fill: bg, stroke: col, 'stroke-width': 3 }, c);
    T(c, 0, -124, hd, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(c, 0, -96, sub, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    E('line', { x1: -80, y1: -76, x2: 80, y2: -76, stroke: col, 'stroke-width': 2, opacity: 0.45 }, c);
    T(c, 0, -16, ex, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 44 });
    T(c, 0, 126, py, { size: 15, weight: 700, anchor: 'middle', fill: col, font: FB });
    return c;
  });

  /* 2. Singapore Dual-Vocab Superpower ('regional') */
  const regG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, regG);
  T(regG, 0, -174, 'SINGAPORE DUAL-VOCAB SUPERPOWER!', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rRows = [
    ['TOMATO', '西红柿 (xīhóngshì)', '番茄 (fānqié)', 'Northern ‘western red persimmon’  =  SG / South', ZH.crimson],
    ['POTATO', '土豆 (tǔdòu)', '马铃薯 (mǎlíngshǔ)', 'Northern ‘earth-bean’ (土=soil)  =  SG / South', ZH.gold],
  ].map(([lbl, nZh, sZh, note, col], i) => {
    const r = G(regG); tr(r, 0, -64 + i * 148);
    E('rect', { x: -324, y: -58, width: 648, height: 118, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -300, -24, lbl, { size: 18, weight: 800, fill: col, font: FB });
    T(r, -165, 10, nZh, { size: 24, weight: 800, fill: '#FFFFFF' });
    T(r, 75, 10, '=', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(r, 102, 10, sZh, { size: 24, weight: 800, fill: '#56D69B' });
    T(r, 0, 44, note, { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return r;
  });
  T(regG, 0, 190, 'IGCSE 0547 Reading & Listening test BOTH forms!', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 3. Core Veg Basket ('core') */
  const coreG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, coreG);
  T(coreG, 0, -184, 'CORE VEGETABLES & TOFU BASKET', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const vRows = [
    ['黄瓜', 'huángguā · cucumber', '一根黄瓜 — ripe ones turn golden yellow!', '#34D399'],
    ['青菜 / 炒青菜', 'qīngcài · leafy greens', 'Classic dish: stir-fried greens!', '#2EC4B6'],
    ['蘑菇', 'mógu · mushroom', 'Neutral gu · BOTH chars wear 艹!', '#A78BFA'],
    ['豆腐', 'dòufu · tofu / bean curd', '一块 / 一盒豆腐 — soya beans (豆)!', '#FBBF24'],
  ].map(([hz, py, note, col], i) => {
    const r = G(coreG); tr(r, 0, -108 + i * 92);
    E('rect', { x: -322, y: -36, width: 644, height: 74, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -298, -4, hz, { size: 27, weight: 800, fill: '#FFFFFF' });
    T(r, -298, 24, py, { size: 17, weight: 700, fill: col, font: FB });
    T(r, 300, 8, note, { size: 17, weight: 700, anchor: 'end', fill: '#E2E8F0', font: FB });
    return r;
  });

  /* 4. 胡萝卜 vs 萝卜 Alert ('carrot') */
  const carCmp = zhCompare(d.fg,
    { title: '✗ 萝卜 (WHITE RADISH)', body: '**萝卜** (luóbo)\n\nDropping **胡** turns carrot into **white radish**!' },
    { title: '✓ 胡萝卜 (CARROT)', body: '**胡萝卜** (húluóbo)\n\nAlways keep **胡** upfront — neutral **bo** at the end!' },
    { w: 730 });
  const huStamp = zhStamp(d.fg, 'KEEP 胡!', '#F59E0B');

  /* 5. 多/少 BEFORE Verb ('duochi') */
  const duoCmp = zhCompare(d.fg,
    { title: '✗ NEVER 吃多蔬菜!', body: '**我们应该吃多蔬菜。** ✗\n\nCopying English ‘eat more’ breaks Mandarin — **吃多了** after the verb means you **overate**!' },
    { title: '✓ 多 / 少 BEFORE VERB!', body: '**多吃青菜** (eat more greens) ✓\n**少喝可乐** (drink less cola) ✓\n\nAdverbs **多 / 少** sit directly BEFORE **吃 / 喝**!' },
    { w: 730 });

  /* 6. Golden Health Advice Frame ('health') */
  const hlthWrap = G(d.fg);
  const hlthPat = zhPattern(hlthWrap, 'GOLDEN IGCSE HEALTHY-EATING FRAME', [
    { role: 'HEALTHY FOOD', hanzi: '胡萝卜和青菜', pinyin: 'carrots & greens', size: 20, col: ZH.good },
    { role: 'NUTRITION', hanzi: '很有营养', pinyin: 'hěn yǒu yíngyǎng', size: 22, col: ZH.gold },
    { role: 'BENEFIT', hanzi: '对身体很好', pinyin: 'duì shēntǐ hěn hǎo', size: 21, col: ZH.sky },
  ], { w: 736 });
  tr(hlthPat, 0, -70);
  const hlthEx = zhHanziCard(hlthWrap, '胡萝卜和青菜很有营养，对身体很好。', 'Húluóbo hé qīngcài hěn yǒu yíngyǎng, duì shēntǐ hěn hǎo.', 'Carrots and greens are very nutritious and very good for your health.', { w: 736, h: 175, hanziSize: 29, pinyinSize: 20, enSize: 19, stroke: ZH.good });
  tr(hlthEx, 0, 145);

  /* 7. Worked Translation ('worked') */
  const workG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, workG);
  T(workG, 0, -172, 'WORKED HEALTH ADVICE TRANSLATION', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(workG, 0, -132, '“We should eat plenty of vegetables and fruit, and eat less sugar.”', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const wSteps = [
    ['1. Subject + Modal', '我们应该  (wǒmen yīnggāi)', ZH.sky],
    ['2. 多 BEFORE 吃!', '多吃蔬菜和水果  (duō chī shūcài hé shuǐguǒ)', ZH.good],
    ['3. 少 BEFORE 吃!', '少吃糖  (shǎo chī táng — eat less sugar)', ZH.crimson],
  ].map(([st, hz, col], i) => {
    const r = G(workG); tr(r, 0, -64 + i * 82);
    E('rect', { x: -322, y: -32, width: 644, height: 66, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -298, 8, st, { size: 19, weight: 800, fill: col, font: FB });
    T(r, 300, 8, hz, { size: 21, weight: 800, anchor: 'end', fill: '#FFFFFF' });
    return r;
  });
  const wAns = G(workG); tr(wAns, 0, 174);
  E('rect', { x: -322, y: -30, width: 644, height: 60, rx: 14, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 3 }, wAns);
  T(wAns, 0, 10, '✓ 我们应该多吃蔬菜和水果，少吃糖。', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('regional') - 0.05, { conf: 'bao', cast: { bao: { x: 255, y: 455, s: 1.02, mood: 'happy' } } })
    .shot(at('core') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('carrot') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('duochi') - 0.05, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'annoyed' } } })
    .shot(at('health') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(histG, at('history') + 0.06, end('history') + 0.2, 775, 385);
  d.pop(regG, at('regional') + 0.06, end('regional') + 0.2, 778, 385);
  d.pop(coreG, at('core') + 0.06, end('core') + 0.2, 775, 385);
  d.pop(carCmp, at('carrot') + 0.06, end('carrot') + 0.2, 778, 365);
  d.pop(duoCmp, at('duochi') + 0.06, end('duochi') + 0.2, 778, 365);
  d.pop(hlthWrap, at('health') + 0.06, end('health') + 0.2, 778, 375);
  d.pop(workG, at('worked') + 0.06, end('worked') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    hCols.forEach((c, i) => op(c, P(t, mid('history', 0.10 + i * 0.24), 0.26, pop)));
    rRows.forEach((r, i) => op(r, P(t, mid('regional', 0.14 + i * 0.30), 0.26, pop)));
    vRows.forEach((r, i) => op(r, P(t, mid('core', 0.08 + i * 0.20), 0.24, pop)));
    wSteps.forEach((r, i) => op(r, P(t, mid('worked', 0.10 + i * 0.22), 0.24, pop)));
    op(wAns, P(t, mid('worked', 0.78), 0.26, pop));

    const stOn = t >= mid('carrot', 0.35) && t <= end('carrot') + 0.2;
    op(huStamp, stOn ? 1 : 0);
    if (stOn) { tr(huStamp, 778, 126, 0.80); huStamp.set(P(t, mid('carrot', 0.35), 0.36, linear)); }
  };
});
