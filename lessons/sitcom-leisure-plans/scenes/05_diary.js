/* Scene 5: Contrasting last weekend vs next weekend in Singapore (diary).
   Showpieces: Past-vs-Future Draft Clash Fix, Classical Vertical Time Scroll (上个周末 UP ->
   平时周末 -> 下个周末 DOWN), NO 没…了! Past Negation Guard, Singapore Opinion & Reason Boosters
   (虽然…但是… / 因为…所以… / 觉得), Meimei's Two-Timeframe Annotated Paragraph,
   and Chloe's 4-Paragraph IGCSE 0547 Blueprint. */
scene('diary', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('laoshi'); d.who('tone'); d.who('brush'); d.who('bao'); d.who('chloe');

  /* 1. Past vs Future Draft Clash ('clash') */
  const clashCmp = zhCompare(d.fg,
    { title: '✗ CLASHING MARKERS', body: '**上个周末我打算去了乌节路。** ✗\n(Past weekend + future 打算!)\n\n**这个周末我跟妈妈去了看电影。** ✗\n(Upcoming weekend + past 了!)' },
    { title: '✓ CLEAN SEPARATION', body: '**上个周末我跟妈妈去了乌节路。** ✓\n(Completed past = Verb + **了**)\n\n**这个周末我打算跟妈妈一起去看电影。** ✓\n(Future plan = **打算** + Verb, NO 了!)' },
    { w: 736 });

  /* 2. SHOWPIECE: Vertical Time Scroll — Three-Timeframe Toolkit ('scroll') */
  const scrG = G(d.fg);
  E('rect', { x: -362, y: -240, width: 724, height: 480, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, scrG);
  T(scrG, 0, -194, 'VERTICAL SCROLL TIME: THE 3-TIMEFRAME TOOLKIT', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Vertical time spine arrow on left
  E('line', { x1: -292, y1: -146, x2: -292, y2: 184, stroke: '#F5B731', 'stroke-width': 6, 'stroke-linecap': 'round' }, scrG);
  E('path', { d: 'M-304,174 L-292,196 L-280,174 Z', fill: '#F5B731' }, scrG);
  T(scrG, -292, -158, 'UP · PAST', { size: 13, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(scrG, -292, 214, 'DOWN · FUTURE', { size: 13, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const tCards = [
    [-108, '上个周末  (ABOVE = LAST)', 'Verb + 了  (neg: 没)', '上个周末我跟朋友去了圣淘沙的海边，非常好玩！', ZH.sky],
    [16,   '平时 / 每个周末  (HABIT)', '常常 / 有时候  (NO 了!)', '平时周末我常常在家看书。', ZH.gold],
    [140,  '这个 / 下个周末  (BELOW = NEXT)', '打算 / 准备 / 想  (NO 了!)', '这个周末我打算先做作业，再跟姐姐去乌节路逛街。', ZH.good],
  ].map(([y, hd, mk, ex, col]) => {
    const r = G(scrG); tr(r, 34, y);
    E('circle', { cx: -326, cy: 0, r: 12, fill: col, stroke: '#FFFFFF', 'stroke-width': 3 }, r);
    E('rect', { x: -296, y: -50, width: 598, height: 102, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -276, -18, hd, { size: 18, weight: 800, fill: col, font: FB });
    T(r, 282, -18, mk, { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C', font: FB });
    T(r, -276, 24, ex, { size: ex.length > 21 ? 21 : 24, weight: 800, fill: '#FFFFFF' });
    return r;
  });

  /* 3. Past Negation Guard ('pastneg') */
  const negCmp = zhCompare(d.fg,
    { title: '✗ PAST NEGATION TRAPS', body: '**上个周末我不去公园。** ✗\n(Never use 不 for completed past!)\n\n**上个周末我没去了公园。** ✗\n(NEVER combine **没** + **了**!)' },
    { title: '✓ CLEAN PAST NEGATION', body: 'Use **没** or **没有** ALONE — drop **了**!\n\n**上个周末下雨，所以我没去公园散步。** ✓\n(It rained last weekend, so I didn’t walk in the park.)' },
    { w: 730 });
  const negStamp = zhStamp(d.fg, 'NO 没…了!', '#EF4444');

  /* 4. Top-Band Opinions & Reasons ('opinions') */
  const opG = G(d.fg);
  E('rect', { x: -360, y: -234, width: 720, height: 468, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, opG);
  T(opG, 0, -186, 'TOP-BAND OPINIONS & REASONS IN SINGAPORE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(opG, 0, -150, 'Connectors: 因为…所以… (because…so) · 觉得 (feel) · 虽然…但是… (although…but)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  const op1 = G(opG); tr(op1, 0, -56);
  E('rect', { x: -328, y: -64, width: 656, height: 132, rx: 16, fill: 'rgba(90,180,224,0.14)', stroke: ZH.sky, 'stroke-width': 3 }, op1);
  T(op1, -306, -32, 'PAST REFLECTION (虽然…但是…)', { size: 17, weight: 800, fill: ZH.sky, font: FB });
  T(op1, 0, 8, '**虽然**上个星期天天气很热，**但是**我们玩得非常开心！', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(op1, 0, 44, 'Although last Sunday was very hot, we had a great time!', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const op2 = G(opG); tr(op2, 0, 112);
  E('rect', { x: -328, y: -64, width: 656, height: 132, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: ZH.good, 'stroke-width': 3 }, op2);
  T(op2, -306, -32, 'FUTURE HOPE (因为… · EAST COAST PARK)', { size: 17, weight: 800, fill: ZH.good, font: FB });
  T(op2, 0, 8, '我希望这个星期六不会下雨，**因为**我们准备去**东海岸公园野餐**！', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(op2, 0, 44, 'I hope it won’t rain this Saturday, because we plan to picnic at East Coast Park!', { size: 17, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  /* 5. Worked Paragraph: Meimei's Two-Timeframe Message ('meimei') */
  const mmG = G(d.fg);
  E('rect', { x: -362, y: -236, width: 724, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, mmG);
  T(mmG, 0, -190, 'WORKED READING: MEIMEI’S TWO-TIMEFRAME MESSAGE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Clause 1: Past
  const mm1 = G(mmG); tr(mm1, 0, -76);
  E('rect', { x: -332, y: -74, width: 664, height: 152, rx: 16, fill: 'rgba(90,180,224,0.16)', stroke: ZH.sky, 'stroke-width': 3 }, mm1);
  T(mm1, -308, -42, 'CLAUSE 1 · LAST WEEKEND (PAST + 了 / 没有)', { size: 16, weight: 800, fill: ZH.sky, font: FB });
  T(mm1, 0, -2, '**上个周末**我很忙，在家**复习了**中文，**没有**出去玩。', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC' });
  T(mm1, 0, 44, 'Q1: Busy revising Chinese at home → didn’t go out (没有, not 不!)', { size: 18, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });

  // Clause 2: Future
  const mm2 = G(mmG); tr(mm2, 0, 108);
  E('rect', { x: -332, y: -82, width: 664, height: 166, rx: 16, fill: 'rgba(245,183,49,0.16)', stroke: ZH.gold, 'stroke-width': 3 }, mm2);
  T(mm2, -308, -50, 'CLAUSE 2 · THIS WEEKEND (有空 + 打算 + 然后)', { size: 16, weight: 800, fill: ZH.gold, font: FB });
  T(mm2, 0, -14, '**这个周末**我有空，**打算**星期六下午跟同学一起', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(mm2, 0, 22, '去电影院看一部新电影，**然后**去吃冰淇淋。', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(mm2, 0, 58, 'Q2: (1) Watch a new film with classmates → (2) Eat ice cream!', { size: 18, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });

  /* 6. 4-Paragraph IGCSE 0547 Blueprint ('blueprint') */
  const bpG = G(d.fg);
  E('rect', { x: -360, y: -236, width: 720, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, bpG);
  T(bpG, 0, -190, '4-PARAGRAPH IGCSE 0547 WEEKEND BLUEPRINT', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bpRows = [
    ['1. USUAL HABIT', '平时周末我常常…，有时候… (NO 了!)', ZH.sky],
    ['2. LAST WEEKEND', '上个周末我跟…去了… / 没去… + opinion (很开心 / 好玩)', ZH.lilac],
    ['3. THIS WEEKEND', '这个周末我打算先…，再… (who + when + where!)', ZH.gold],
    ['4. ASK PENPAL', '你呢？这个周末你打算做什么？', ZH.good],
  ].map(([hd, bd, col], i) => {
    const r = G(bpG); tr(r, 0, -120 + i * 94);
    E('rect', { x: -330, y: -36, width: 660, height: 76, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -308, -6, hd, { size: 18, weight: 800, fill: col, font: FB });
    T(r, -308, 24, bd, { size: 19, weight: 800, fill: '#FFFFFF' });
    return r;
  });

  /* Shots */
  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('scroll') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('pastneg') - 0.05, { conf: 'brush', cast: { brush: { x: 250, y: 455, s: 1.02, mood: 'annoyed' } } })
    .shot(at('opinions') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('meimei') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('blueprint') - 0.05, { conf: 'chloe', cast: { chloe: { x: 250, y: 465, s: 1.02, mood: 'happy' } } });

  d.pop(clashCmp, at('clash') + 0.06, end('clash') + 0.2, 780, 385);
  d.pop(scrG, at('scroll') + 0.06, end('scroll') + 0.2, 775, 390);
  d.pop(negCmp, at('pastneg') + 0.06, end('pastneg') + 0.2, 780, 340);
  d.pop(opG, at('opinions') + 0.06, end('opinions') + 0.2, 775, 385);
  d.pop(mmG, at('meimei') + 0.06, end('meimei') + 0.2, 775, 390);
  d.pop(bpG, at('blueprint') + 0.06, end('blueprint') + 0.25, 775, 390);

  return t => {
    d.upd(t);
    tCards.forEach((r, i) => op(r, P(t, mid('scroll', 0.10 + i * 0.24), 0.26, pop)));
    const stOn = t >= mid('pastneg', 0.42) && t <= end('pastneg') + 0.2;
    op(negStamp, stOn ? 1 : 0);
    if (stOn) { tr(negStamp, 780, 565, 0.88); negStamp.set(P(t, mid('pastneg', 0.42), 0.38, linear)); }
    op(op1, P(t, mid('opinions', 0.22), 0.28, pop));
    op(op2, P(t, mid('opinions', 0.56), 0.28, pop));
    op(mm1, P(t, mid('meimei', 0.08), 0.28, pop));
    op(mm2, P(t, mid('meimei', 0.46), 0.28, pop));
    bpRows.forEach((r, i) => op(r, P(t, mid('blueprint', 0.08 + i * 0.20), 0.25, pop)));
  };
});
