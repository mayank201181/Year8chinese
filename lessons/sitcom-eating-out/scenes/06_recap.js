/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   3 Visual Memory Hooks stack + 6 numbered Exam Trap cards popping in sequentially
   + EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('bao'); d.who('brush'); d.who('tone'); d.who('chloe');

  const introCard = zhCard(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**3** visual character memory hooks to lock in the Hanzi\n**6** classic Year 8 restaurant exam traps to dodge every time!',
    { w: 680, size: 28, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

  /* 3 Memory Hooks stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -188, '3 VISUAL MEMORY HOOKS', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. 坐 (sit) vs 座 (seat)', '人人 on ground 土 = 坐 (请坐); add roof 广 = 座 (座位)!', ZH.sky],
    ['2. 甜 · 酸 / 醋 · 苦', '舌 tongue + 甘 = 甜; wine jar 酉 = 酸 / 醋; herb 艹 = 苦!', ZH.crimson],
    ['3. 菜单 vs 买单 (+ 贝)', 'Start: pick 菜 from 菜单; End: pay 买单! Cowrie shell 贝 = 账 / 贵!', ZH.good],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -96 + i * 116);
    E('rect', { x: -326, y: -44, width: 652, height: 92, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -304, -10, hd, { size: 24, weight: 800, fill: col });
    T(r, -304, 24, bd, { size: 17, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6 Exam Trap cards */
  const mkTrap = (num, wrong, fix, col) => zhCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 695, size: 25, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ZH.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, '**一个饭馆**, **请座 / 坐位**, or blunt **几个？**', '**一家饭馆** · **请坐** (verb) / **座位** (noun) · polite **几位**!', ZH.sky);
  const cT2 = mkTrap(2, 'Keeping **菜** before a dish (**点菜一盘饺子** ✗).', 'Drop **菜** immediately: **点一盘饺子** or **来一盘饺子** ✓!', ZH.lilac);
  const cT3 = mkTrap(3, 'Calling soup/drinks **好吃**, or saying **甜酸**.', 'Drinks & **汤** = **好喝** ✓ · ALWAYS **酸甜** (sour-sweet)!', ZH.gold);
  const cT4 = mkTrap(4, 'Forgetting **放** (**少盐菜** ✗) or dropping **对** (**我过敏花生** ✗).', '**请少放盐** ✓ · Anchor **对**: **我对花生过敏** ✓!', ZH.crimson);
  const cT5 = mkTrap(5, 'Mixing **买单 / 菜单**, **打包 / 外卖**, or saying **biànyi**.', '**买单** bill · **打包** takeaway · **便宜 = piányi** ✓!', ZH.jade);
  const cT6 = mkTrap(6, 'Writing **是便宜和好吃**, or listing only food in a review.', '**又便宜又好吃** / **不但…而且…** + **环境 · 服务 · 推荐**!', ZH.good);

  const readyStamp = zhStamp(d.fg, 'EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(introCard, at('intro') + 0.06, end('intro') + 0.2, 775, 365);
  d.pop(hookG, at('hooks') + 0.06, end('hooks') + 0.2, 775, 385);
  d.pop(cT1, at('t1') + 0.06, end('t1') + 0.2, 775, 365);
  d.pop(cT2, at('t2') + 0.06, end('t2') + 0.2, 775, 365);
  d.pop(cT3, at('t3') + 0.06, end('t3') + 0.2, 775, 365);
  d.pop(cT4, at('t4') + 0.06, end('t4') + 0.2, 775, 365);
  d.pop(cT5, at('t5') + 0.06, end('t5') + 0.2, 775, 365);
  d.pop(cT6, at('t6') + 0.06, end('t6') + 0.25, 775, 340);

  return t => {
    d.upd(t);
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.06 + i * 0.26), 0.26, pop)));
    const stOn = t >= mid('t6', 0.45);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 570); readyStamp.set(P(t, mid('t6', 0.45), 0.38, linear)); }
  };
});
