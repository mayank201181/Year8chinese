/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   4 Memory Hooks stack + 6 numbered IGCSE Exam Trap cards + EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('bao'); d.who('tone'); d.who('brush'); d.who('chloe');

  const introCard = zhCard(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**4** unforgettable memory hooks\n**6** high-frequency IGCSE exam traps to dodge every time!',
    { w: 675, size: 28, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

  /* 4 Memory Hooks stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -358, y: -234, width: 716, height: 468, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -186, '4 MEMORY HOOKS TO LOCK IN', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. Some Tigers Practise Violin', 'Subject → Time → Place (+ 跟…一起) → Verb!', ZH.sky],
    ['2. 比 & 很 Are Allergic Rivals', 'Drop 很 / 非常 with 比! Put 得多 / 一点儿 AFTER Adj!', ZH.crimson],
    ['3. Chopsticks Come in Pairs!', 'Keep BOTH halves: 因为+所以 · 虽然+但是 · 不但+而且!', ZH.gold],
    ['4. S-A-V Glue (Subj → Adv → Verb)', 'Pin short adverbs 就, 先, 再, 也, 都 right before Verb!', ZH.good],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -114 + i * 94);
    E('rect', { x: -326, y: -38, width: 652, height: 78, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -304, -8, hd, { size: 22, weight: 800, fill: col });
    T(r, -304, 24, bd, { size: 18, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6 Exam Trap cards */
  const mkTrap = (num, wrong, fix, col) => zhCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 695, size: 25, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ZH.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, 'Time/Place/**跟朋友** at end, or **我去圣淘沙坐公共汽车** ✗.', '**我跟朋友一起去电影院** ✓ · **我坐公共汽车去圣淘沙** ✓!', ZH.sky);
  const cT2 = mkTrap(2, '**很 / 非常** with **比**, or **比昨天一点儿冷** ✗.', 'ZERO **很**! Put gap AFTER Adj: **比昨天冷一点儿** ✓ / **热得多** ✓!', ZH.crimson);
  const cT3 = mkTrap(3, 'Dropping **但是** after **虽然**, or **就我们去海边** ✗.', 'Keep both chopsticks! Pin **就** after Subject: **我们就去海边** ✓!', ZH.gold);
  const cT4 = mkTrap(4, 'Gluing clauses with **和**, or tail **我喜欢吃鸡饭也** ✗.', '**和** joins **nouns only**! Glue **也** before Verb: **我也喜欢吃鸡饭** ✓!', ZH.lilac);
  const cT5 = mkTrap(5, '**先我做作业** ✗, or misplacing Subject 1 in two-person **不但**.', 'Subject before **先**: **我先做作业** ✓ · **不但我去，而且弟弟也去** ✓!', ZH.jade);
  const cT6 = mkTrap(6, 'Mixing **或者** / **还是**, or **你想喝茶还是咖啡吗？** ✗.', '**或者** = statements · **还是** = choice questions with **ZERO 吗**!', ZH.good);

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
