/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   4 Visual Memory Hooks stack + 6 numbered Exam Trap cards popping in sequentially + EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('bao'); d.who('chloe'); d.who('tone'); d.who('brush');

  const introCard = zhCard(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**4** visual memory hooks to lock in the Hanzi\n**6** classic Year 8 food & drink exam traps to dodge!',
    { w: 680, size: 28, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

  /* 4 Memory Hooks stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -358, y: -235, width: 716, height: 470, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -188, '4 MEMORY HOOKS TO REMEMBER', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. 喝 (口)  vs  渴 (氵)', 'Open MOUTH 口 to 喝 (drink); crave WATER 氵 when 渴 (thirsty)!', ZH.crimson],
    ['2. 饿 (饣+我)  &  饱 (饣+包)', 'Food for ME = hungry (饿); wrapped FULL of food = full (饱)!', ZH.gold],
    ['3. 粥 = 弓 + 米 + 弓', 'Rice (米) steaming between two curling puffs of vapour (zhōu)!', ZH.sky],
    ['4. 早吃好，午吃饱，晚吃少', 'Morning GOOD, Noon FULL, Evening LITTLE — instant proverb!', ZH.good],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -112 + i * 94);
    E('rect', { x: -324, y: -38, width: 648, height: 78, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -304, -6, hd, { size: 22, weight: 800, fill: col });
    T(r, -304, 24, bd, { size: 17, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6 Exam Trap cards */
  const mkTrap = (num, wrong, fix, col) => zhCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 700, size: 25, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ZH.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, 'Writing **我有早饭在七点** or **吃面包给早饭**.', 'Time first + keep **吃**, drop **给**: **我早上七点吃早饭 / 我早饭吃面包**!', ZH.gold);
  const cT2 = mkTrap(2, 'Saying **吃汤** (eating soup) or **一个鱼** (**个** for fish).', 'ALWAYS **喝汤** (drink soup) and **一条鱼** (classifier **条**)!', ZH.sky);
  const cT3 = mkTrap(3, '**二** before a classifier (**二杯奶茶**), or **lu cha** without **ü**.', 'ALWAYS **两** (**两杯奶茶 / 两碗米饭 / 两瓶水**) and **lǜchá** (**lv4 cha2**)!', ZH.lilac);
  const cT4 = mkTrap(4, 'Mixing **喝** / **渴**, or putting **是** before **饿 / 渴** (**我是很饿**).', '**口 喝** vs **氵 渴** · ZERO **是**: **我很饿 / 我饿了 / 我渴了**!', ZH.crimson);
  const cT5 = mkTrap(5, 'Mixing **米饭 / 面条 / 面包**, or writing **一个筷子**.', '**米** = rice, **面** = wheat · bamboo **⺮** + pair **双**: **一双筷子**!', ZH.jade);
  const cT6 = mkTrap(6, '**吃多蔬菜**, literal **好给身体**, or listing foods without reasons.', '**多吃蔬菜，少喝可乐，对身体好** + **因为 / 虽然…但是…**!', ZH.good);

  const readyStamp = zhStamp(d.fg, 'EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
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
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.06 + i * 0.18), 0.24, pop)));
    const stOn = t >= mid('t6', 0.45);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 570); readyStamp.set(P(t, mid('t6', 0.45), 0.38, linear)); }
  };
});
