/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   4 Memory Hooks stacked board + 6 numbered IGCSE 0547 Exam Trap cards + EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('bao'); d.who('brush'); d.who('tone'); d.who('chloe');

  const introCard = zhCard(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**4** visual memory hooks for particles & negation\n**6** classic IGCSE 0547 exam traps to dodge every time!',
    { w: 680, size: 28, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

  /* 4 Memory Hooks stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -188, '4 MEMORY HOOKS TO LOCK IN', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. WATER 没 (氵) vs 了 & BRIDGE 过', 'Water puts out 了 (吃了 → 没吃); stone bridge 过 survives (没去过)!', ZH.sky],
    ['2. 没有 ARE INSEPARABLE MATES', '有 ALWAYS takes 没 (没有) — 不有 does not exist, even tomorrow!', ZH.jade],
    ['3. CALENDAR SCROLL (上 → 下)', '上个 = past · 下个 = future · 去年 / 明年 NEVER take 个!', ZH.gold],
    ['4. SPECIFIC TIME NEEDS 就 (就要…了)', 'Time word in front → 就要…了 (八点就要上课了); none → 快要…了!', ZH.crimson],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -112 + i * 94);
    E('rect', { x: -322, y: -38, width: 644, height: 78, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -302, -8, hd, { size: 21, weight: 800, fill: col });
    T(r, -302, 22, bd, { size: 17, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6 Exam Trap cards */
  const mkTrap = (num, wrong, fix, col) => zhCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 700, size: 25, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ZH.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, 'Selecting **没去了** or **没有买了** on IGCSE MCQs!', 'Always DELETE **了** after **没**: **没去** · **没买** ✓!', ZH.crimson);
  const cT2 = mkTrap(2, 'Specific time before **快要…了** (**下星期快要考试了** ✗).', 'Use **明天会下雨** or **下个星期就要考试了** ✓!', ZH.sky);
  const cT3 = mkTrap(3, 'Writing **以前睡觉我刷牙** (English “before” order).', 'Put **以前** AFTER the event: **睡觉以前我刷牙** ✓!', ZH.gold);
  const cT4 = mkTrap(4, 'Swapping **不** and **没** (**昨天我不看 / 明天没去 / 不有**).', '**昨天我没看** · **明天我不去** · **明天没有空** ✓!', ZH.jade);
  const cT5 = mkTrap(5, '**…了没有吗？**, **妹妹正在唱歌了**, or **是在看电视**.', 'Drop **吗**, use **正在唱歌呢**, and ZERO **是** ✓!', ZH.lilac);
  const cT6 = mkTrap(6, 'Writing **二次** for “twice” or **上个年 / 下个年**.', '**去过两次** ✓ (**第二次** = 2nd time) · **去年 / 明年** ✓!', ZH.good);

  const readyStamp = zhStamp(d.fg, 'EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { bao: { x: 210, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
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
