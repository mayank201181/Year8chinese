/* Scene 1: Completed action & change of state: 了 (le).
   Showpieces: Tense vs Aspect split, Job 1 Completed Tick-Box & Quantity Magnet,
   Job 2 Animated State-Flip Toggle (下雨了 / 我饿了), Already 已经…了 + Singapore Hawker Greeting,
   4 Golden NO-了 Zones 2x2 Shield (lit sequentially across nozone1 & nozone2 + NO 了 ZONE! stamp),
   Worked Examples, and Future-了 Proof (我明天吃了早饭就去学校). */
scene('le', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('laoshi'); d.who('brush'); d.who('bao'); d.who('tone'); d.who('chloe');

  /* 1. Tense vs Aspect ('aspect') */
  const aspCmp = zhCompare(d.fg,
    { title: 'TENSE = CALENDAR WHEN', col: ZH.sky,
      body: 'Answered by **time words**:\n**昨天** (yesterday)\n**现在** (now) · **明天** (tomorrow)\n\nMandarin verbs NEVER conjugate!' },
    { title: 'ASPECT (了) = EVENT SHAPE', col: ZH.gold,
      body: '**了 (le)** is NOT past tense!\n\nIt marks:\n**1.** One bounded action finished\n**2.** A state just flipped!' },
    { w: 740 });

  /* 2. Showpiece: Job 1 Completed Action Tick-Box & Quantity Magnet ('job1') */
  const job1G = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, job1G);
  T(job1G, 0, -196, 'JOB 1: COMPLETED ACTION (VERB + 了)', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Formula bar with Quantity Magnet highlight
  const j1Slots = [
    [-246, 152, 'Subj + Time', '妈妈昨天', ZH.sky],
    [-96,  128, 'Verb + 了', '买了', ZH.good],
    [150,  344, 'Quantity Magnet (Num + MW + Noun)', '三斤苹果', ZH.gold],
  ];
  j1Slots.forEach(([x, w, role, hz, col]) => {
    E('rect', { x: x - w / 2, y: -168, width: w, height: 84, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, job1G);
    T(job1G, x, -140, role, { size: 15, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(job1G, x, -100, hz, { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });

  const j1Rows = [
    ['妈妈昨天买了三斤苹果。', 'Māma zuótiān mǎi le sān jīn píngguǒ.', 'Mum bought 1.5 kg of apples yesterday.'],
    ['弟弟吃了八个小笼包。', 'Dìdi chī le bā gè xiǎolóngbāo.', 'Little brother ate 8 soup dumplings.'],
    ['我吃了两碗米饭。', 'Wǒ chī le liǎng wǎn mǐfàn.', 'I ate two bowls of rice.'],
  ].map(([hz, py, en], i) => {
    const r = G(job1G); tr(r, 0, -28 + i * 92);
    E('rect', { x: -322, y: -38, width: 644, height: 78, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: ZH.good, 'stroke-width': 2.5 }, r);
    // Tick box on left
    E('rect', { x: -304, y: -20, width: 40, height: 40, rx: 8, fill: '#0F2922', stroke: ZH.good, 'stroke-width': 2.5 }, r);
    tr(tick(r, 12, '#56D69B'), -284, 0);
    T(r, -246, -6, hz, { size: 25, weight: 800, fill: '#FFFFFF' });
    T(r, -246, 24, `${py}  —  ${en}`, { size: 16, weight: 700, fill: '#CBD5E1', font: FB });
    return r;
  });

  /* 3. Job 2: Animated State-Flip Toggle ('job2') */
  const job2G = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, job2G);
  T(job2G, 0, -196, 'JOB 2: CHANGE OF STATE (SENTENCE-FINAL 了)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated Toggle Switch: BEFORE -> NOW!
  E('rect', { x: -318, y: -168, width: 636, height: 112, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: ZH.gold, 'stroke-width': 3 }, job2G);
  T(job2G, -210, -124, 'BEFORE', { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(job2G, -210, -90, 'Dry sky / Not hungry', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -58, y: -136, width: 116, height: 50, rx: 25, fill: '#1E293B', stroke: ZH.gold, 'stroke-width': 3 }, job2G);
  const knob = E('circle', { cx: -32, cy: -111, r: 18, fill: ZH.gold }, job2G);
  T(job2G, 200, -124, 'NEW STATE (+ 了!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(job2G, 200, -86, '外面下雨了！', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const flipItems = [
    ['我饿了！ / 我渴了！', 'Wǒ è le! / Wǒ kě le!', 'I’m hungry now! / I’m thirsty now!', ZH.crimson],
    ['十点半了！', 'Shí diǎn bàn le!', 'It’s already 10:30 now!', ZH.sky],
    ['昨天天气很热  vs  天热了！', 'Static (NO 了) vs Turned hot (+ 了)', 'Only a FLIP takes 了!', ZH.jade],
  ].map(([hz, py, en, col], i) => {
    const r = G(job2G); tr(r, 0, -2 + i * 82);
    E('rect', { x: -318, y: -32, width: 636, height: 68, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -296, -2, hz, { size: 24, weight: 800, fill: '#FFFFFF' });
    T(r, -296, 24, `${py}  ·  ${en}`, { size: 16, weight: 700, fill: col, font: FB });
    return r;
  });

  /* 4. Already 已经…了 + Singapore Hawker Greeting ('already') */
  const alrG = G(d.fg);
  const alrTop = zhHanziCard(alrG, '我已经吃晚饭了。 / 已经做完作业了。', 'Wǒ yǐjīng chī wǎnfàn le.  (已经 … 了 = already)', 'Ask with …了吗？ or …了没有？ (NEVER both!)', { w: 710, h: 205, hanziSize: 30, pinyinSize: 21, enSize: 21, tab: 'ALREADY (已经…了)', tabCol: '#B45309', stroke: ZH.gold });
  tr(alrTop, 0, -118);
  const hawker = zhCard(alrG,
    '**SINGAPORE HAWKER GREETING:**\n**你吃饱了吗？** (Nǐ chībǎo le ma? — Eaten full yet?)\n✓ **吃饱了！** (Eaten full!)   ✓ **还没吃呢！** (Not yet — ZERO **了**!)',
    { w: 710, size: 24, tab: 'REAL SINGAPORE', tabCol: '#0F766E', stroke: ZH.jade, boldFill: '#FFE45C' });
  tr(hawker, 0, 118);

  /* 5 & 6. Persistent 4 Golden NO-了 Zone Shield ('nozone1' + 'nozone2') */
  const noG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(28,12,18,0.97)', stroke: '#EF4444', 'stroke-width': 4 }, noG);
  T(noG, 0, -198, 'THE 4 GOLDEN NO-了 ZONES', { size: 27, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const mkNoQuad = (x, y, num, title, good, bad) => {
    const q = G(noG); tr(q, x, y);
    E('rect', { x: -162, y: -92, width: 324, height: 184, rx: 16, fill: '#221426', stroke: '#EF4444', 'stroke-width': 3 }, q);
    T(q, 0, -56, `${num}. ${title}`, { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(q, 0, -16, good, { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(q, 0, 26, bad, { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
    return q;
  };
  const nq1 = mkNoQuad(-170, -72, '1', 'HABITS (EVEN PAST!)', '✓ 去年常常去游泳', '✗ 去年常常去游泳了\n✓ 我每天七点起床');
  const nq2 = mkNoQuad(170,  -72, '2', '很 / 非常 + ADJECTIVE', '✓ 昨天我很开心', '✗ 昨天我很开心了\n✓ 昨天天气很热');
  const nq3 = mkNoQuad(-170, 128, '3', 'STATE / MENTAL VERBS', '✓ 昨天是星期一', '✗ 昨天是了星期一\n是 · 有 · 在 · 喜欢 · 觉得');
  const nq4 = mkNoQuad(170,  128, '4', 'NEGATIVE WITH 没', '✓ 我昨天没看电视', '✗ NEVER 没看了!\n✗ NEVER 没去了!');
  const noStamp = zhStamp(d.fg, 'NO 了 ZONE!', '#EF4444');

  /* 7. Worked Examples ('worked') */
  const workG = G(d.fg);
  const w1 = zhHanziCard(workG, '我今天早上喝了两杯牛奶。', 'Wǒ jīntiān zǎoshang hē le liǎng bēi niúnǎi.', 'This morning I drank two cups of milk. (Verb + 了 + Quantity)', { w: 710, h: 195, hanziSize: 34, pinyinSize: 21, enSize: 20, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ZH.good });
  tr(w1, 0, -112);
  const w2 = zhHanziCard(workG, '妈妈昨天买了三件衬衫。', 'Māma zuótiān mǎi le sān jiàn chènshān.', 'Mum bought three shirts yesterday. (Quantity Magnet!)', { w: 710, h: 195, hanziSize: 34, pinyinSize: 22, enSize: 20, tab: 'YOUR TURN SOLVED', tabCol: '#B45309', stroke: ZH.gold });
  tr(w2, 0, 114);

  /* 8. Future-了 Proof ('futureproof') */
  const futCard = zhHanziCard(d.fg, '我明天吃了早饭就去学校。', 'Wǒ míngtiān chī le zǎofàn jiù qù xuéxiào.', 'Tomorrow, after eating breakfast, I’ll go to school\n了 marks completion — NOT past tense!', { w: 720, h: 268, hanziSize: 36, pinyinSize: 23, enSize: 19, tab: 'FUTURE-了 PROOF!', tabCol: '#7C3AED', stroke: ZH.lilac });

  /* Shots */
  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('job1') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('job2') - 0.05, { set: 'room', cast: { bao: { x: 210, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('already') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('nozone1') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('nozone2') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('futureproof') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'smug' } } });

  d.pop(aspCmp, at('aspect') + 0.06, end('aspect') + 0.2, 775, 375);
  d.pop(job1G, at('job1') + 0.06, end('job1') + 0.2, 775, 385);
  d.pop(job2G, at('job2') + 0.06, end('job2') + 0.2, 775, 385);
  d.pop(alrG, at('already') + 0.06, end('already') + 0.2, 775, 385);
  d.pop(noG, at('nozone1') + 0.06, end('nozone2') + 0.2, 775, 388);
  d.pop(workG, at('worked') + 0.06, end('worked') + 0.2, 775, 385);
  d.pop(futCard, at('futureproof') + 0.06, end('futureproof') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    j1Rows.forEach((r, i) => op(r, P(t, mid('job1', 0.22 + i * 0.20), 0.25, pop)));

    const flp = P(t, mid('job2', 0.18), 0.55, easeOut);
    attr(knob, 'cx', lerp(-32, 32, flp));
    flipItems.forEach((r, i) => op(r, P(t, mid('job2', 0.28 + i * 0.20), 0.25, pop)));

    op(nq1, P(t, mid('nozone1', 0.12), 0.28, pop));
    op(nq2, P(t, mid('nozone1', 0.52), 0.28, pop));
    op(nq3, P(t, mid('nozone2', 0.10), 0.28, pop));
    op(nq4, P(t, mid('nozone2', 0.48), 0.28, pop));
    const stOn = t >= mid('nozone2', 0.65) && t <= end('nozone2') + 0.2;
    op(noStamp, stOn ? 1 : 0);
    if (stOn) { tr(noStamp, 1020, 118, 0.56); noStamp.set(P(t, mid('nozone2', 0.65), 0.35, linear)); }
  };
});
