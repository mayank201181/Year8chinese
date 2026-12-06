/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   4 Memory Hooks stack + 6 numbered Exam Trap cards popping in sequentially + EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('bao'); d.who('tone'); d.who('brush'); d.who('chloe');

  const introCard = zhCard(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**4** visual memory hooks to lock in verbs & modals\n**6** classic Year 8 exam traps to dodge every time!',
    { w: 670, size: 29, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

  /* 4 Memory Hooks stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -186, '4 MEMORY HOOKS TO LOCK IT IN', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. 打 (扌 hand) vs 踢 (足 foot)', 'Left-hand radical draws the body part touching the ball/racket!', ZH.crimson],
    ['2. 弹 · 拉 · 吹 (Mime It!)', 'Keys/pluck = 弹 · Pull a bow = 拉 · Mouth 口 blows = 吹!', ZH.jade],
    ['3. 乒 (pīng) & 乓 (pāng)', 'Ping-pong table 丘 with ball bouncing left 丿 and right 丶!', ZH.gold],
    ['4. Joseph Schooling 3-B Rule', 'Brain = 会 (skill) · Body/today = 能 · Boss/rules = 可以!', ZH.sky],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -112 + i * 94);
    E('rect', { x: -322, y: -36, width: 644, height: 74, rx: 13, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -302, -6, hd, { size: 22, weight: 800, fill: col });
    T(r, -302, 24, bd, { size: 18, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6 Exam Trap cards */
  const mkTrap = (num, wrong, fix, col) => zhCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 696, size: 25, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ZH.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, 'Saying **玩篮球**, **玩钢琴**, or **弹小提琴**!', '**打篮球** · **踢足球** · **弹钢琴** · **拉小提琴** (reserve **玩** for **玩电脑游戏**!)', ZH.crimson);
  const cT2 = mkTrap(2, 'Reading **爱好** as àihǎo, or **音乐 / 乐器** as lè!', '**爱好** = 4th-tone **àihào** · **音乐 / 乐器** = **yīnyuè / yuèqì**!', ZH.gold);
  const cT3 = mkTrap(3, '**很最喜欢**, **我感兴趣对中国音乐**, or **不意思**!', '**最喜欢** · **我对中国音乐很感兴趣** · **没意思** (boring)!', ZH.lilac);
  const cT4 = mkTrap(4, '**发烧不会去游泳**, or **得** after a noun (**打篮球得很好**)!', 'Illness = **不能去游泳** · Verb-hugger: **打篮球打得很好** / **篮球打得很好**!', ZH.sky);
  const cT5 = mkTrap(5, 'Joining two clauses with **和**, or time/place at the end!', 'Separate clauses with a **comma** · Golden STPV: **我星期六在体育馆打羽毛球**!', ZH.jade);
  const cT6 = mkTrap(6, 'Duration before verb (**我一个小时跑步**) or **一个比赛**!', 'Split separable verb (**我跑了一个小时步**) · Match classifier **一场足球比赛**!', ZH.good);

  const readyStamp = zhStamp(d.fg, 'EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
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
