/* Scene 4: Seasonal activities & suitcase packing (activities).
   Showpieces:
   1. 3-Column Travel Verb Showdown (带 Pack/Bring vs 穿 Wear Clothes vs 戴 Wear Accessories)
   2. Harbin December Packing Sentence (colour-coded 带 / 穿 / 戴)
   3. 4-Season Activities Grid (Spring blossoms, Summer beach, Autumn Fragrant Hills red leaves, Winter skiing/snowman)
   4. Golden STPV Train + Animated Chronological Serial Verb Chain (穿 → 去 → 滑雪)
   5. Changi Airport Suitcase Packing (收拾行李箱 + June Beijing vs Sydney flip) + Autumn Worked Example. */
scene('activities', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('chloe'); d.who('bao'); d.who('brush');

  /* 1. Showpiece: 3-Column Travel Trio: 带 vs 穿 vs 戴 ('trio') */
  const trioG = G(d.fg);
  E('rect', { x: -360, y: -236, width: 720, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, trioG);
  T(trioG, 0, -190, 'THE TRAVEL TRIO: 带 (dài) vs 穿 (chuān) vs 戴 (dài)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tCols = [
    [-228, '1. 带 (dài)', 'PACK / BRING IN BAG', '带一件羽绒服\n带一把雨伞\n收拾行李箱', 'Homophone of 戴!', '#4ADE80'],
    [   0, '2. 穿 (chuān)', 'WEAR CORE CLOTHES', '穿羽绒服 · 毛衣\n穿牛仔裤 · 靴子\n穿T恤衫 · 短裤', 'Torso, legs & feet!', '#38BDF8'],
    [ 228, '3. 戴 (dài)', 'WEAR ACCESSORIES', '戴一顶帽子\n戴一条围巾\n戴一双手套 / 太阳镜', 'Head, neck & hands!', '#F5B731'],
  ].map(([cx, hd, sub, items, foot, col]) => {
    const c = G(trioG); tr(c, cx, 18);
    E('rect', { x: -104, y: -168, width: 208, height: 342, rx: 16, fill: '#182644', stroke: col, 'stroke-width': 3.5 }, c);
    T(c, 0, -124, hd, { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(c, 0, -90, sub, { size: 15, weight: 800, anchor: 'middle', fill: col, font: FB });
    E('line', { x1: -84, y1: -72, x2: 84, y2: -72, stroke: col, 'stroke-width': 2, opacity: 0.5 }, c);
    T(c, 0, -34, items, { size: 19, weight: 800, anchor: 'middle', fill: '#F1F5F9', lh: 34 });
    E('rect', { x: -90, y: 112, width: 180, height: 42, rx: 10, fill: 'rgba(255,255,255,0.08)' }, c);
    T(c, 0, 139, foot, { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    return c;
  });

  /* 2. Harbin December Triple-Verb Sentence ('harbin') */
  const harG = G(d.fg);
  E('rect', { x: -358, y: -220, width: 716, height: 440, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, harG);
  T(harG, 0, -172, 'ALL THREE VERBS IN ONE HARBIN TRIP (十二月去哈尔滨)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hSteps = [
    ['1. PACK IN SUITCASE (带)', '行李箱里要**带**一件羽绒服', 'xínglǐxiāng lǐ yào dài yí jiàn yǔróngfú', '#4ADE80'],
    ['2. DRESS ON ARRIVAL (穿)', '到了哈尔滨，要**穿**羽绒服', 'dào le Hā’ěrbīn, yào chuān yǔróngfú', '#38BDF8'],
    ['3. ACCESSORISE FOR SNOW (戴)', '**戴**帽子和手套去**堆雪人**！', 'dài màozi hé shǒutào qù duī xuěrén!', '#F5B731'],
  ].map(([lbl, hz, py, col], i) => {
    const r = G(harG); tr(r, 0, -82 + i * 112);
    E('rect', { x: -324, y: -44, width: 648, height: 92, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -304, -14, lbl, { size: 18, weight: 800, fill: col, font: FB });
    T(r, -304, 16, hz, { size: 25, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 304, 24, py, { size: 15, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
    return r;
  });

  /* 3. 4-Season Activity Map ('seasons_act') */
  const actG = G(d.fg);
  E('rect', { x: -358, y: -240, width: 716, height: 480, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, actG);
  T(actG, 0, -194, 'SIGNATURE ACTIVITIES ACROSS ALL FOUR SEASONS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const actTiles = [
    [-168, -72, '春天 · Spring', '去公园看花 (blossoms)\n去植物园野餐 (picnic)\n散步 (stroll)', '#4ADE80'],
    [ 168, -72, '夏天 · Summer', '去海边游泳 (swim)\n吃冰淇淋 (ice cream)\n穿T恤衫和短裤', '#F87171'],
    [-168, 108, '秋天 · Autumn', '去爬山 (hike) · 骑自行车\n看红叶 (red leaves)\n北京香山红叶 (Oct!)', '#FBBF24'],
    [ 168, 108, '冬天 · Winter', '去滑雪 (ski) · 滑冰 (skate)\n在院子里堆雪人\n(堆 pile + 雪人 snowman)', '#38BDF8'],
  ].map(([cx, cy, hd, bd, col]) => {
    const t = G(actG); tr(t, cx, cy);
    E('rect', { x: -158, y: -78, width: 316, height: 156, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, t);
    T(t, -140, -42, hd, { size: 23, weight: 800, fill: col });
    T(t, -140, -4, bd, { size: 19, weight: 700, fill: '#FFFFFF', lh: 30, font: FB });
    return t;
  });

  /* 4. Golden STPV Train ('stpv') */
  const stpvG = G(d.fg);
  const stpvPat = zhPattern(stpvG, 'GOLDEN STPV ORDER: TIME + SUBJECT + PLACE + ACTION', [
    { role: 'SEASON / TIME', hanzi: '夏天', pinyin: 'Xiàtiān', size: 26, col: ZH.gold },
    { role: 'SUBJECT', hanzi: '我常常', pinyin: 'wǒ chángcháng', size: 22, col: ZH.sky },
    { role: 'PLACE', hanzi: '去圣淘沙', pinyin: 'qù Shèngtáoshā', size: 22, col: ZH.jade },
    { role: 'VERB', hanzi: '游泳', pinyin: 'yóuyǒng', size: 26, col: ZH.good },
  ], { w: 730, stroke: ZH.gold });
  tr(stpvPat, 0, -104);
  const stpvEx = zhHanziCard(stpvG, '十二月我们全家打算去日本滑雪。', 'Shí’èryuè wǒmen quánjiā dǎsuàn qù Rìběn huá xuě.', 'In December our whole family plans to go to Japan to ski.', { w: 730, h: 185, hanziSize: 32, pinyinSize: 21, enSize: 21, tab: 'WINTER PLAN', tabCol: '#0369A1', stroke: ZH.sky });
  tr(stpvEx, 0, 118);

  /* 5. Chronological Serial Verbs ('serial') */
  const serG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.lilac, 'stroke-width': 4 }, serG);
  T(serG, 0, -166, 'CHRONOLOGICAL SERIAL VERBS (REAL-TIME ORDER!)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const serBoxes = [
    [-225, 'STEP 1 · DRESS', '穿羽绒服', 'chuān yǔróngfú', 'Put on puffer jacket', ZH.sky],
    [   0, 'STEP 2 · GO',    '去滑雪场', 'qù huáxuěchǎng', 'Go to the ski slope', ZH.gold],
    [ 225, 'STEP 3 · DO',    '滑雪',     'huá xuě',        'Ski down the mountain!', ZH.good],
  ].map(([cx, st, hz, py, en, col]) => {
    const b = G(serG); tr(b, cx, 8);
    E('rect', { x: -94, y: -116, width: 188, height: 224, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3.5 }, b);
    T(b, 0, -76, st, { size: 17, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(b, 0, -16, hz, { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 22, py, { size: 17, weight: 700, anchor: 'middle', fill: col, font: FB });
    T(b, 0, 68, en, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return b;
  });
  const sArr1 = arrow(serG, -124, 8, -100, 8, { color: ZH.gold, width: 5, head: 14 });
  const sArr2 = arrow(serG,  100, 8,  124, 8, { color: ZH.good, width: 5, head: 14 });
  T(serG, 0, 166, 'Full phrase:  **穿羽绒服去滑雪**  (Dress → Go to place → Do activity!)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 6. Changi Airport Suitcase Packing + June Flip ('suitcase') */
  const bagG = G(d.fg);
  const bagCard = zhCard(bagG,
    '**收拾行李箱 (shōushi xínglǐxiāng) · 樟宜机场**\n**我下个星期去北京旅行，正在收拾行李箱呢。**\n**因为北京现在是冬天，所以我带了**\n**一件羽绒服、两条牛仔裤、一顶帽子和一双手套。**',
    { w: 718, size: 21, tab: 'PACKING CHECKLIST', tabCol: '#15803D', stroke: ZH.good, boldFill: '#FFE45C' });
  tr(bagCard, 0, -76);
  const juneCard = zhCard(bagG,
    '**JUNE HOLIDAY FLIP (六月):**  **北京** = Summer (**T恤衫 · 短裤**)  ↔  **悉尼** (Sydney) = Winter (**羽绒服 · 毛衣**)!',
    { w: 718, size: 21, stroke: ZH.gold, boldFill: '#FFE45C' });
  tr(juneCard, 0, 146);

  /* 7. Worked Autumn Example ('worked') */
  const workCard = zhCard(d.fg,
    '**WORKED EXAMPLE — AUTUMN ACTIVITIES & OUTFIT**\n**秋天我喜欢穿一件毛衣和一双运动鞋**\n**去爬山、看红叶。**\nQiūtiān wǒ xǐhuan chuān yí jiàn máoyī hé yì shuāng yùndòngxié\nqù pá shān, kàn hóngyè.  (Season → Dress → Hike & view red leaves!)',
    { w: 718, size: 23, tab: 'WORKED EXAMPLE', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('harbin') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('seasons_act') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('stpv') - 0.05, { set: 'room', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('serial') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('suitcase') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(trioG, at('trio') + 0.06, end('trio') + 0.2, 775, 385);
  d.pop(harG, at('harbin') + 0.06, end('harbin') + 0.2, 775, 380);
  d.pop(actG, at('seasons_act') + 0.06, end('seasons_act') + 0.2, 775, 385);
  d.pop(stpvG, at('stpv') + 0.06, end('stpv') + 0.2, 775, 385);
  d.pop(serG, at('serial') + 0.06, end('serial') + 0.2, 775, 380);
  d.pop(bagG, at('suitcase') + 0.06, end('suitcase') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 370);

  return t => {
    d.upd(t);
    tCols.forEach((c, i) => op(c, P(t, mid('trio', 0.08 + i * 0.26), 0.25, pop)));
    hSteps.forEach((r, i) => op(r, P(t, mid('harbin', 0.08 + i * 0.28), 0.26, pop)));
    actTiles.forEach((tl, i) => op(tl, P(t, mid('seasons_act', 0.06 + i * 0.21), 0.24, pop)));
    serBoxes.forEach((b, i) => op(b, P(t, mid('serial', 0.10 + i * 0.26), 0.25, pop)));
    sArr1.set(P(t, mid('serial', 0.30), 0.35, easeOut));
    sArr2.set(P(t, mid('serial', 0.56), 0.35, easeOut));
  };
});
