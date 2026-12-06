/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   4 Visual Memory Hooks stack + 6 numbered Exam Trap cards popping in sequentially + EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('bao'); d.who('tone'); d.who('brush'); d.who('chloe');

  const introCard = zhCard(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**4** visual memory hooks to lock in the Hanzi\n**6** classic IGCSE health exam traps to dodge every time!',
    { w: 675, size: 28, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

  /* 4 Memory Hooks stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -188, '4 MEMORY HOOKS TO REMEMBER', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. 月 = 肉 (Flesh Radical)', '脸 · 脖子 · 肚子 · 腿 · 脚 — flesh, NOT the moon!', ZH.crimson],
    ['2. 疒 (Sickness Radical)', 'Sideways sickbed + sweat drops in 病, 疼, 痛!', ZH.sky],
    ['3. 休 & 药 (Rest & Medicine)', 'Person 亻 by tree 木 = 休 (rest) · herbs 艹 = 药!', ZH.good],
    ['4. 3 Faces of 得', 'Verb+得(de) · 得到(dé) · 得(děi)+Verb = MUST!', ZH.gold],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -110 + i * 94);
    E('rect', { x: -322, y: -38, width: 644, height: 78, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -302, -6, hd, { size: 22, weight: 800, fill: col });
    T(r, -302, 24, bd, { size: 18, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6 Exam Trap cards */
  const mkTrap = (num, wrong, fix, col) => zhCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 700, size: 25, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ZH.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, 'Adding **有** (**我有感冒 / 发烧** ✗) or end **有点儿** (**头疼有点儿** ✗).', 'Drop **有**, place **有点儿** BEFORE: **我感冒了，有点儿头疼** ✓!', ZH.sky);
  const cT2 = mkTrap(2, 'Saying **拿药** for swallowing pills, or **穿口罩** for a mask.', 'ALWAYS **吃药** (eat medicine) and **戴口罩** (wear mask) ✓!', ZH.lilac);
  const cT3 = mkTrap(3, 'Dosage maths slip, or writing **二片 / 二天** before classifiers.', '**一天三次，一次两片 = 6 片药** (3×2) · ALWAYS **两片 / 两天** ✓!', ZH.gold);
  const cT4 = mkTrap(4, 'Parking **多/少** at the end (**喝水多** ✗), or negating **得** as **不得**.', '**多喝水，多休息** · Negate **得** (děi) with **不用** (**不用吃药**) ✓!', ZH.crimson);
  const cT5 = mkTrap(5, 'Casual **你** or **老师王**, or confusing **医院 / 医生 / 医药**.', 'Polite **王老师，您好！** · **医院** hospital · **医生** doctor!', ZH.jade);
  const cT6 = mkTrap(6, 'Scrambling STPV (**看病在诊所今天早上** ✗) or **没** + **了** (**没去了** ✗).', '**我今天早上在诊所看病** · **我昨天没去学校** ✓!', ZH.good);

  const readyStamp = zhStamp(d.fg, 'EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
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
