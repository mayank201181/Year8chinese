/* Scene 3: Right now: 正在 / 在 … (呢) (ongoing).
   Showpieces: Two jobs of 在 comparison, Custom Live-Camera Viewfinder (REC ●) for 正在/在…呢,
   Animated Double-在 Deduplication Merger (正在 + 在图书馆 → 正在图书馆),
   Two Red Cards (NO 是, NO 了) + stamp, Ongoing Negation (没在, drop 呢),
   Worked Examples (爷爷正在客厅喝茶呢 / 妈妈正在做晚饭呢), and 正在 vs 着 contrast. */
scene('ongoing', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('laoshi'); d.who('tone'); d.who('brush'); d.who('bao'); d.who('chloe');

  /* 1. Two Jobs of 在 ('twosai') */
  const zaiCmp = zhCompare(d.fg,
    { title: '在 + PLACE (PREPOSITION)', col: ZH.sky,
      body: '**姐姐在图书馆看书。**\nJiějie zài túshūguǎn kàn shū.\n\nBefore a **place**, **在** means **at / in**.' },
    { title: '在 + VERB (ONGOING -ING)', col: ZH.gold,
      body: '**姐姐在看书呢。**\nJiějie zài kàn shū ne.\n\nRight before a **verb**, **在** means **-ing right now**!' },
    { w: 740 });

  /* 2. Showpiece 1: Live-Camera Viewfinder ('frame') */
  const camG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(12,19,36,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, camG);
  // Viewfinder corner brackets
  [[-336, -220, 1, 1], [336, -220, -1, 1], [-336, 220, 1, -1], [336, 220, -1, -1]].forEach(([bx, by, sx, sy]) => {
    E('path', { d: `M${bx},${by + sy * 28} L${bx},${by} L${bx + sx * 28},${by}`, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linecap': 'round' }, camG);
  });
  const recDot = E('circle', { cx: -286, cy: -194, r: 9, fill: '#EF4444' }, camG);
  T(camG, -268, -186, 'LIVE', { size: 22, weight: 800, fill: '#FCA5A5' });
  T(camG, 40, -186, '正在 / 在 … (呢)  =  RIGHT NOW (-ING)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 4 live formula blocks
  const cBlocks = [
    [-256, 124, 'SUBJECT', '弟弟', 'Dìdi', ZH.crimson],
    [-92,  166, 'ONGOING', '正在 / 在', 'zhèngzài / zài', ZH.gold],
    [102,  182, 'VERB + OBJ', '做作业', 'zuò zuòyè', ZH.good],
    [270,  112, 'WARM', '(呢)', 'ne', ZH.jade],
  ];
  cBlocks.forEach(([x, w, role, hz, py, col]) => {
    E('rect', { x: x - w / 2, y: -152, width: w, height: 112, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, camG);
    T(camG, x, -124, role, { size: 15, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(camG, x, -82, hz, { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(camG, x, -52, py, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });

  const liveRows = [
    ['弟弟正在做作业呢。  /  弟弟正在看电视呢。', 'Full vivid form (正在 = precisely inside the action!)', ZH.good],
    ['妈妈在做晚饭呢。  /  外面下雨呢！', 'Everyday short form (在…呢) & spoken 呢 alone', ZH.sky],
    ['下雨了！  →  10 mins later:  外面正在下大雨呢！', 'Tropical downpour: started (了) → pouring right now (正在…呢)!', ZH.gold],
  ].map(([hz, sub, col], i) => {
    const r = G(camG); tr(r, 0, 14 + i * 74);
    E('rect', { x: -322, y: -30, width: 644, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -300, -2, hz, { size: 21, weight: 800, fill: '#FFFFFF' });
    T(r, -300, 22, sub, { size: 16, weight: 700, fill: col, font: FB });
    return r;
  });

  /* 3. Showpiece 2: Animated Double-在 Deduplication Merger ('merge') */
  const mrgG = G(d.fg);
  E('rect', { x: -355, y: -238, width: 710, height: 476, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.lilac, 'stroke-width': 4 }, mrgG);
  T(mrgG, 0, -194, 'DOUBLE-在 DEDUPLICATION: MERGE INTO ONE 正在!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated merging pills
  const boxA = G(mrgG), boxB = G(mrgG);
  E('rect', { x: -86, y: -36, width: 172, height: 72, rx: 14, fill: '#2B1B4A', stroke: ZH.gold, 'stroke-width': 3 }, boxA);
  T(boxA, 0, 10, '正在 (-ing)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -108, y: -36, width: 216, height: 72, rx: 14, fill: '#122E46', stroke: ZH.sky, 'stroke-width': 3 }, boxB);
  T(boxB, 0, 10, '在图书馆 (in library)', { size: 21, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  const mArrow = arrow(mrgG, 0, -68, 0, -10, { color: ZH.good, width: 6, head: 16 });
  const fused = G(mrgG); tr(fused, 0, 34);
  E('rect', { x: -290, y: -36, width: 580, height: 72, rx: 16, fill: 'rgba(86,214,155,0.18)', stroke: ZH.good, 'stroke-width': 3.5 }, fused);
  T(fused, 0, 10, '✓ 姐姐 **正在图书馆** 看书呢！', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });

  E('rect', { x: -318, y: 90, width: 636, height: 122, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: ZH.sky, 'stroke-width': 2.5 }, mrgG);
  T(mrgG, 0, 126, '✓ 哥哥**正在体育馆**打篮球呢！ (Gēge zhèngzài tǐyùguǎn dǎ lánqiú ne!)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(mrgG, 0, 164, '✗ NEVER write **姐姐正在在图书馆看书呢**!', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#EF4444', font: FB });
  T(mrgG, 0, 196, 'One merged 正在 handles BOTH ongoing AND location!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 4. Two Red Cards: NO 是, NO 了 ('shiban') */
  const banCmp = zhCompare(d.fg,
    { title: '✗ RED CARD 1: BAN 是!', body: '✗ **弟弟是在看电视。**\n(English “is -ing” trap!)\n\n✓ **弟弟正在看电视呢。**\nZERO **是** before **正在 / 在**!' },
    { title: '✗ RED CARD 2: BAN 了!', col: ZH.crimson, body: '✗ **我正在吃饭了。**\n✗ **妹妹正在唱歌了。**\n\nCan’t be in-progress AND finished! Use **呢** ✓!' },
    { w: 740 });
  const banStamp = zhStamp(d.fg, 'NO 是 · NO 了!', '#EF4444');

  /* 5. Ongoing Negation ('neg') */
  const negCard = zhCard(d.fg,
    '**NEGATE ONGOING: 没(在) + VERB (DROP 呢!)**\n✓ **我没在看电视，我在复习中文呢！**\n(I’m not watching TV — I’m revising Chinese right now!)\n✓ **弟弟没在睡觉。** (Little brother isn’t sleeping.)\n✗ NEVER write **不正在** — **没** handles ongoing reality!',
    { w: 710, size: 24, tab: 'ONGOING NEGATION', tabCol: '#0F766E', stroke: ZH.jade, boldFill: '#FFE45C' });

  /* 6. Worked Examples ('worked') */
  const workG = G(d.fg);
  const wk1 = zhHanziCard(workG, '爷爷正在客厅喝茶呢。', 'Yéye zhèngzài kètīng hē chá ne.', 'Grandpa is drinking tea in the living room (ONE 正在, ZERO 是!)', { w: 710, h: 194, hanziSize: 38, pinyinSize: 23, enSize: 18, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ZH.good });
  tr(wk1, 0, -112);
  const wk2 = zhHanziCard(workG, '妈妈正在做晚饭呢。', 'Māma zhèngzài zuò wǎnfàn ne.', 'Mum is cooking dinner right now. (Or 妈妈在做晚饭呢。)', { w: 710, h: 194, hanziSize: 38, pinyinSize: 23, enSize: 20, tab: 'YOUR TURN SOLVED', tabCol: '#B45309', stroke: ZH.gold });
  tr(wk2, 0, 114);

  /* 7. Bonus Contrast: 正在 vs 着 ('zhe') */
  const zheCmp = zhCompare(d.fg,
    { title: '正在 (ACTIVE MOTION)', col: ZH.gold,
      body: '**他正在穿衬衫呢。**\nTā zhèngzài chuān chènshān ne.\n\nHe is **putting on** a shirt right now (mid-action!).' },
    { title: '着 zhe (STEADY STATE)', col: ZH.jade,
      body: '**他穿着一件白衬衫。**\nTā chuān zhe yí jiàn bái chènshān.\n\nHe is **wearing** a white shirt (steady state!).' },
    { w: 740 });

  /* Shots */
  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('frame') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('merge') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('shiban') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('neg') - 0.05, { set: 'room', cast: { bao: { x: 210, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('zhe') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'smug' } } });

  d.pop(zaiCmp, at('twosai') + 0.06, end('twosai') + 0.2, 775, 375);
  d.pop(camG, at('frame') + 0.06, end('frame') + 0.2, 775, 388);
  d.pop(mrgG, at('merge') + 0.06, end('merge') + 0.2, 775, 385);
  d.pop(banCmp, at('shiban') + 0.06, end('shiban') + 0.2, 775, 345);
  d.pop(negCard, at('neg') + 0.06, end('neg') + 0.2, 775, 375);
  d.pop(workG, at('worked') + 0.06, end('worked') + 0.2, 775, 385);
  d.pop(zheCmp, at('zhe') + 0.06, end('zhe') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    op(recDot, Math.sin(t * TAU * 1.1) > 0 ? 1 : 0.2);
    liveRows.forEach((r, i) => op(r, P(t, mid('frame', 0.20 + i * 0.22), 0.25, pop)));

    // Animate Double-在 merge (cleanly slides together without overlap)
    const mp = P(t, mid('merge', 0.25), 0.75, easeOut);
    tr(boxA, lerp(-160, -104, mp), -114);
    tr(boxB, lerp(160, 114, mp), -114);
    mArrow.set(P(t, mid('merge', 0.35), 0.45, easeOut));
    op(fused, P(t, mid('merge', 0.48), 0.30, pop));

    const stOn = t >= mid('shiban', 0.42) && t <= end('shiban') + 0.2;
    op(banStamp, stOn ? 1 : 0);
    if (stOn) { tr(banStamp, 775, 582, 0.86); banStamp.set(P(t, mid('shiban', 0.42), 0.36, linear)); }
  };
});
