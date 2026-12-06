/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   4 Memory Hooks animated stack + 6 numbered Exam Trap cards popping in sequentially + EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('bao'); d.who('tone'); d.who('brush'); d.who('chloe');

  const introCard = zhCard(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**4** visual memory hooks to lock in weekend Mandarin\n**6** classic Year 8 & IGCSE exam traps to dodge every time!',
    { w: 690, size: 28, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

  /* 4 Memory Hooks stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -188, '4 MEMORY HOOKS TO LOCK IT IN', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. 休 (xiū) = 亻 + 木', 'Tired hiker leaning against a shady tree = REST (休息)!', ZH.good],
    ['2. 上 / 下 Vertical Time', 'UP = 上个周末 (last weekend) · DOWN = 下个周末 (next)!', ZH.sky],
    ['3. Golden S-T-F-W-P-V', 'Subject → Time → Freq → With → Place → Verb!', ZH.gold],
    ['4. 4th-Tone 有空 (kòng)', 'Drop into a 4th-tone slot in your calendar (NOT sky kōng)!', ZH.crimson],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -118 + i * 94);
    E('rect', { x: -326, y: -36, width: 652, height: 76, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -304, -5, hd, { size: 22, weight: 800, fill: col });
    T(r, -304, 24, bd, { size: 18, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6 Exam Trap cards */
  const mkTrap = (num, wrong, fix, col) => zhCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 696, size: 25, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ZH.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, 'Dumping time/place/跟朋友 at the end, or **先我做作业** ✗.', 'Stage first + **先** AFTER subject: **我先做作业，再看电视** ✓!', ZH.sky);
  const cT2 = mkTrap(2, 'Sticking a person straight after separable **聊天 / 见面** ✗.', 'Use **跟朋友聊天** · **跟朋友见面** · **在门口见面** ✓!', ZH.lilac);
  const cT3 = mkTrap(3, 'Writing **二次**, **我两次看电影**, or habitual **常常看了** ✗.', '**我看两次电影** (always **两**!) · ZERO **了** with **常常** ✓!', ZH.gold);
  const cT4 = mkTrap(4, 'Doubling **怎么样吗？** or refusing rudely with **不去** ✗.', '**…，怎么样？ / 好吗？** · **不好意思，我有事，我们改天再去吧！** ✓', ZH.crimson);
  const cT5 = mkTrap(5, 'Saying 1st-tone **yǒu kōng** (empty sky!) in IGCSE Speaking ✗.', 'Drop cleanly to 4th-tone **yǒu kòng** (**有空**, free time) ✓!', ZH.jade);
  const cT6 = mkTrap(6, 'Mixing **没 + 了** (**没去了**) or **打算 + 了** (**打算去了**) ✗.', 'Drop **了** in both: **没去** / **打算去** ✓ (optional **个** in **上周末**)!', ZH.good);

  const readyStamp = zhStamp(d.fg, 'EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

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
