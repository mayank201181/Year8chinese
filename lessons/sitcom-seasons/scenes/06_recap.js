/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   4 Visual Memory Hooks stack + 6 numbered Exam Trap cards popping in sequentially + EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('bao'); d.who('brush'); d.who('tone'); d.who('chloe');

  const introCard = zhCard(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**4** visual memory hooks to lock in Hanzi & classifiers\n**6** classic Year 8 exam traps to dodge every time!',
    { w: 680, size: 28, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

  /* 4 Visual Memory Hooks stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -188, '4 VISUAL MEMORY HOOKS TO REMEMBER', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. 秋 = 禾 + 火  ·  冬 / 寒 = 冫', 'Grain + fire = red autumn leaves; 2 ice dots = freezing winter!', ZH.gold],
    ['2. WASHING-LINE TEST (条 vs 双)', '1 connected piece = 条 (裤子/裙子); 2 separate = 双 (鞋/手套)!', ZH.sky],
    ['3. 一顶帽子 (HEAD’S PEAK)', '顶 = rooftop (屋顶) / mountain peak (山顶) → hat sits on top!', ZH.crimson],
    ['4. 衤 = TWO SLEEVES (5 STROKES)', 'Clothing radical 衤 has TWO right strokes — never 4-stroke 礻!', ZH.good],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -108 + i * 94);
    E('rect', { x: -324, y: -38, width: 648, height: 78, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -304, -6, hd, { size: 21, weight: 800, fill: col });
    T(r, -304, 24, bd, { size: 17, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6 Exam Trap cards */
  const mkTrap = (num, wrong, fix, col) => zhCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 700, size: 25, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ZH.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, '**一双裤子** / **一双牛仔裤** / **一双裙子** (translating English "pair").', '**一条裤子 / 一条牛仔裤 / 一条裙子** (1 connected piece = **条**!)', ZH.sky);
  const cT2 = mkTrap(2, 'Swapping **穿** and **戴** (**穿帽子 / 穿眼镜** or **戴运动鞋 / 戴袜子**).', 'Core clothes & shoes = **穿** · Accessories (hat/scarf/glasses/gloves) = **戴**!', ZH.crimson);
  const cT3 = mkTrap(3, '**比新加坡很冷** (illegal **很**!) or **新加坡都一年四季很热**.', '**北京的冬天比新加坡冷得多** · **新加坡一年四季都很热**!', ZH.gold);
  const cT4 = mkTrap(4, 'Mixing **带** (pack) vs **戴** (wear), or **眼镜** (glasses) vs **眼睛** (eyes).', '**行李箱里带毛衣** · **戴帽子** · **戴一副眼镜** (metal **钅** in **镜**)!', ZH.jade);
  const cT5 = mkTrap(5, 'Drawing 4-stroke **礻** on **衬衫/裤/裙/袜**, or dropping **的** after colours.', '5-stroke **衤** (2 right strokes!) · **一件红色的毛衣** (keep **的**!)', ZH.lilac);
  const cT6 = mkTrap(6, 'Leaving **虽然…** without **但是/可是**, or writing **我的最喜欢季节**.', '**虽然…，但是…** (BOTH halves!) · **我最喜欢的季节 / 我最喜欢秋天**!', ZH.good);

  const readyStamp = zhStamp(d.fg, 'EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(introCard, at('intro') + 0.06, end('intro') + 0.2, 775, 365);
  d.pop(hookG, at('hooks') + 0.06, end('hooks') + 0.2, 775, 385);
  d.pop(cT1, at('t1') + 0.06, end('t1') + 0.2, 775, 365);
  d.pop(cT2, at('t2') + 0.06, end('t2') + 0.2, 775, 365);
  d.pop(cT3, at('t3') + 0.06, end('t3') + 0.2, 775, 365);
  d.pop(cT4, at('t4') + 0.06, end('t4') + 0.2, 775, 365);
  d.pop(cT5, at('t5') + 0.06, end('t5') + 0.2, 775, 365);
  d.pop(cT6, at('t6') + 0.06, end('t6') + 0.25, 775, 345);

  return t => {
    d.upd(t);
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.06 + i * 0.18), 0.24, pop)));
    const stOn = t >= mid('t6', 0.45);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 570); readyStamp.set(P(t, mid('t6', 0.45), 0.38, linear)); }
  };
});
