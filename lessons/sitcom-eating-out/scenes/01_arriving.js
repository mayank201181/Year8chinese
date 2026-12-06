/* Scene 1: Arriving at a restaurant (arriving).
   Showpieces: 5-Venue Classifier 家 Table, 4-Step Doorway Arrival Flow,
   Polite 位 vs Blunt 个 comparison, Visual Radical Split 坐 (人人+土 = sit) vs 座 (广+坐 = seat),
   Worked Menu Request, and Singapore 小贩中心 Chope Cultural Spotlight. */
scene('arriving', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('laoshi'); d.who('bao'); d.who('brush'); d.who('tone'); d.who('chloe');

  /* 1. Where Are We Eating Out? (一家 + Venue) ('venues') */
  const venG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, venG);
  T(venG, 0, -190, 'WHERE TO EAT?  CLASSIFIER 家 (jiā)', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const vRows = [
    ['一家饭馆', 'yī jiā fànguǎn', 'Restaurant (food radical 饣 in both!)', ZH.crimson],
    ['一家餐厅', 'yī jiā cāntīng', 'Modern dining hall (中餐馆 / 西餐厅)', ZH.gold],
    ['小贩中心', 'xiǎofàn zhōngxīn', 'Open-air Singapore hawker centre', ZH.good],
    ['食阁', 'shígé', 'Air-con mall food court (e.g. 乌节路)', ZH.sky],
    ['咖啡店', 'kāfēidiàn', 'Café or neighbourhood kopitiam', ZH.lilac],
  ].map(([hz, py, en, col], i) => {
    const r = G(venG); tr(r, 0, -126 + i * 74);
    E('rect', { x: -324, y: -30, width: 648, height: 62, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -306, -3, hz, { size: 24, weight: 800, fill: '#FFFFFF' });
    T(r, -306, 21, py, { size: 16, weight: 700, fill: col, font: FB });
    T(r, 306, 8, en, { size: 18, weight: 700, anchor: 'end', fill: '#E2E8F0', font: FB });
    return r;
  });

  /* 2. Why 家 (jiā)? ('jiawhy') */
  const jiaCard = zhHanziCard(d.fg, '一家饭馆 · 一家餐厅', 'yī jiā fànguǎn · yī jiā cāntīng', 'Historically family-run courtyard inns — so 家 counts restaurants & shops!', { w: 710, h: 250, hanziSize: 42, enSize: 21, tab: 'WHY CLASSIFIER 家 (jiā)?', tabCol: '#B45309', stroke: ZH.gold });

  /* 3. Showpiece: 4-Step Doorway Arrival Flow ('doorway') */
  const doorG = G(d.fg);
  E('rect', { x: -358, y: -240, width: 716, height: 480, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, doorG);
  T(doorG, 0, -196, '进餐厅四步曲 — 4-STEP ARRIVAL FLOW', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const steps = [
    [-168, -74, '1. 欢迎 (GREET)', '欢迎光临！请问几位？', 'Huānyíng guānglín! Qǐngwèn jǐ wèi?', '服务员 (fúwùyuán) welcomes you', ZH.crimson],
    [168, -74, '2. 人数 (PARTY)', '我们有四位。有座位吗？', 'Wǒmen yǒu sì wèi. Yǒu zuòwèi ma?', '靠窗户有座位吗？ (window seat?)', ZH.gold],
    [-168, 104, '3. 入座 (SEAT)', '有，这边请坐！这是菜单。', 'Zhèbiān qǐng zuò! Zhè shì càidān.', '一张桌子 (one table) · 菜单 menu', ZH.sky],
    [168, 104, '4. 特色 (SPECIALS)', '有什么特色菜？', 'Yǒu shénme tèsècài?', 'Or scan QR: 扫码点菜 (sǎomǎ diǎncài)', ZH.good],
  ].map(([x, y, hd, hz, py, note, col]) => {
    const b = G(doorG); tr(b, x, y);
    E('rect', { x: -156, y: -74, width: 312, height: 150, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, b);
    T(b, 0, -44, hd, { size: 18, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(b, 0, -4, hz, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 28, py, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(b, 0, 58, note, { size: 15, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
    return b;
  });

  /* 4. Polite 位 vs Blunt 个 ('wei') */
  const weiCmp = zhCompare(d.fg,
    { title: '✗ BLUNT / WRONG', body: '**一个中国饭馆** ✗\n(Use **家** for restaurants!)\n\n**请问几个？** ✗\nAsking guests with **个** sounds blunt!' },
    { title: '✓ POLITE MANDARIN', body: '**一家中国饭馆** ✓\n**请问几位？ → 我们有四位。** ✓\n(**位** wèi = polite guest classifier!)\nTable: **一张桌子** (yī zhāng zhuōzi)' },
    { w: 740 });

  /* 5. Showpiece: Visual Radical Detective 坐 vs 座 ('zuozuo') */
  const zuoG = G(d.fg);
  E('rect', { x: -358, y: -235, width: 716, height: 470, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.crimson, 'stroke-width': 4 }, zuoG);
  T(zuoG, 0, -188, 'RADICAL DETECTIVE: 坐 (VERB) vs 座 (NOUN)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left card: 坐
  const zLeft = G(zuoG); tr(zLeft, -182, 22);
  E('rect', { x: -146, y: -165, width: 292, height: 330, rx: 18, fill: '#1C2A4A', stroke: ZH.sky, 'stroke-width': 3.5 }, zLeft);
  T(zLeft, 0, -124, 'VERB: TO SIT', { size: 21, weight: 800, anchor: 'middle', fill: ZH.sky, font: FB });
  T(zLeft, 0, -24, '坐', { size: 96, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(zLeft, 0, 24, 'zuò', { size: 25, weight: 700, anchor: 'middle', fill: ZH.sky, font: FB });
  T(zLeft, 0, 66, '人人 (two people)', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(zLeft, 0, 96, '+ 土 (on ground)', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(zLeft, 0, 140, '**请坐！** (Please sit!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });

  // Center arrow: + 广 roof
  const zArr = arrow(zuoG, -28, 12, 28, 12, { color: ZH.gold, width: 6, head: 15 });
  T(zuoG, 0, -18, '+ 广', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(zuoG, 0, 46, 'roof', { size: 18, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Right card: 座
  const zRight = G(zuoG); tr(zRight, 182, 22);
  E('rect', { x: -146, y: -165, width: 292, height: 330, rx: 18, fill: '#1C2A4A', stroke: ZH.gold, 'stroke-width': 3.5 }, zRight);
  T(zRight, 0, -124, 'NOUN: A SEAT', { size: 21, weight: 800, anchor: 'middle', fill: ZH.gold, font: FB });
  T(zRight, 0, -24, '座', { size: 96, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(zRight, 0, 24, 'zuò', { size: 25, weight: 700, anchor: 'middle', fill: ZH.gold, font: FB });
  T(zRight, 0, 66, '广 (shelter roof)', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(zRight, 0, 96, '+ 坐 (sit inside)', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(zRight, 0, 140, '**座位** (zuòwèi = seat)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* 6. Worked Example ('worked') */
  const workCard = zhCard(d.fg,
    '**WORKED DOORWAY LINES**\nMenu: **服务员，我们可以看菜单吗？**\nFúwùyuán, wǒmen kěyǐ kàn càidān ma?\n(Or softer: **看一下菜单**)\nParty of 4: **请问几位？ → 我们有四位！**',
    { w: 700, size: 25, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ZH.good, boldFill: '#FFE45C' });

  /* 7. Singapore Hawker Real-Life Card ('hawker') */
  const hawkCard = zhCard(d.fg,
    '**SINGAPORE 小贩中心 (HAWKER CENTRE)**\nAt Lau Pa Sat or Maxwell, there is no **服务员**!\nLocals chope a **座位** (seat) with tissues,\nthen **排队** (páiduì, queue) at famous stalls!',
    { w: 700, size: 26, tab: 'SINGAPORE REAL LIFE', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('jiawhy') - 0.05, { conf: 'bao', cast: { bao: { x: 255, y: 455, s: 1.02, mood: 'happy' } } })
    .shot(at('doorway') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('wei') - 0.05, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'smug' } } })
    .shot(at('zuozuo') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hawker') - 0.05, { conf: 'bao', cast: { bao: { x: 255, y: 455, s: 1.02, mood: 'happy' } } });

  d.pop(venG, at('venues') + 0.06, end('venues') + 0.2, 775, 385);
  d.pop(jiaCard, at('jiawhy') + 0.06, end('jiawhy') + 0.2, 780, 370);
  d.pop(doorG, at('doorway') + 0.06, end('doorway') + 0.2, 775, 385);
  d.pop(weiCmp, at('wei') + 0.06, end('wei') + 0.2, 780, 365);
  d.pop(zuoG, at('zuozuo') + 0.06, end('zuozuo') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.2, 775, 365);
  d.pop(hawkCard, at('hawker') + 0.06, end('hawker') + 0.25, 780, 365);

  return t => {
    d.upd(t);
    vRows.forEach((r, i) => op(r, P(t, mid('venues', 0.06 + i * 0.14), 0.24, pop)));
    steps.forEach((b, i) => op(b, P(t, mid('doorway', 0.06 + i * 0.19), 0.24, pop)));
    op(zLeft, P(t, mid('zuozuo', 0.10), 0.26, pop));
    zArr.set(P(t, mid('zuozuo', 0.44), 0.35, easeOut));
    op(zRight, P(t, mid('zuozuo', 0.50), 0.28, pop));
  };
});
