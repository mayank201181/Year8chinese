/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   4 Visual Memory Hooks stack + 6 numbered Exam Trap cards popping sequentially + MARKET READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('bao'); d.who('tone'); d.who('brush'); d.who('chloe');

  const introCard = zhCard(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**4** visual memory hooks to lock in the Hanzi\n**6** classic Year 8 market exam traps to dodge every time!',
    { w: 680, size: 28, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

  /* 4 Memory Hooks stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -182, '4 VISUAL MEMORY HOOKS TO REMEMBER', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. 卖 (SELL) vs 买 (BUY)', 'Extra stock 十 piled on top = shout mài! (4th tone) to SELL!', ZH.crimson],
    ['2. 鲜 (FRESH) & 甜 (SWEET)', '鱼 (fish) + 羊 (lamb) = 鲜; 舌 (tongue) + 甘 (sweet) = 甜!', ZH.good],
    ['3. 贵 (EXPENSIVE) SHELL 贝', 'Cowrie shells 贝 were ancient money — lots of shells = 贵!', ZH.gold],
    ['4. 有点儿 vs 一点儿 LOCK', 'Complaint BEFORE (有点儿贵) · Bargain AFTER (便宜一点儿吧)!', ZH.sky],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -108 + i * 94);
    E('rect', { x: -322, y: -36, width: 644, height: 74, rx: 13, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -300, -6, hd, { size: 22, weight: 800, fill: col });
    T(r, -300, 24, bd, { size: 18, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6 Exam Trap cards */
  const mkTrap = (num, wrong, fix, col) => zhCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 695, size: 26, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ZH.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, '**是** before adjectives (**草莓是很甜** ✗) or **吃多蔬菜** ✗.', '**草莓很甜 / 又新鲜又甜** ✓ · **多吃蔬菜** (**多** BEFORE **吃**)!', ZH.sky);
  const cT2 = mkTrap(2, 'Not doubling per-**斤** price for **一公斤**, or mixing **半斤** & **一斤半**.', '**1 公斤 = 两斤** (× 2!) · **半斤** = 250 g · **一斤半** = 750 g!', ZH.gold);
  const cT3 = mkTrap(3, 'Reading **三块五** as $3.05, or saying **三块五钱** ✗.', '**三块五 = $3.50** ($3.05 = **三块零五分**) · keep **毛**: **三块五毛钱**!', ZH.lilac);
  const cT4 = mkTrap(4, 'Writing **二斤 / 二块**, or calling **便宜** biànyí ✗.', 'Use **两** (**两斤苹果, 两块钱**) · ALWAYS pronounce **piányi**!', ZH.crimson);
  const cT5 = mkTrap(5, 'Saying **有点儿便宜吧** ✗, or reading **打八折** as 80% off.', '**便宜一点儿吧** ✓ · **打八折** = **PAY 80%** (20% off, × 0.8)!', ZH.jade);
  const cT6 = mkTrap(6, 'Dropping **胡** off **胡萝卜**, mixing **买/卖**, or writing **一共** for **找钱**.', 'Keep **胡** · **卖完了** = sold out · check **一共** vs **找多少钱**!', ZH.good);

  const readyStamp = zhStamp(d.fg, 'MARKET READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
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
  d.pop(cT6, at('t6') + 0.06, end('t6') + 0.25, 775, 340);

  return t => {
    d.upd(t);
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.08 + i * 0.20), 0.24, pop)));
    const stOn = t >= mid('t6', 0.45);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 575); readyStamp.set(P(t, mid('t6', 0.45), 0.38, linear)); }
  };
});
