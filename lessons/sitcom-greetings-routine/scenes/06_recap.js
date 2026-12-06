/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   5 Memory Hooks stack + 6 numbered Exam Trap cards popping in sequentially + TONE PATROL READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('bao'); d.who('tone'); d.who('brush'); d.who('chloe');

  const introCard = zhCard(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**5** visual memory hooks to lock in the Hanzi\n**6** classic Year 8 exam traps to dodge every time!',
    { w: 670, size: 29, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

  /* 5 Memory Hooks stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -188, '5 MEMORY HOOKS TO REMEMBER', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. 您 = 你 + 心', 'Put your teacher on your HEART (nín hǎo)!', ZH.crimson],
    ['2. 家 = 宀 + 豕', 'A pig safe under a roof = settled HOME (jiā)!', ZH.gold],
    ['3. 妹 = 女 + 未', 'Girl + not yet grown = younger sister (mèimei)!', ZH.sky],
    ['4. 早 & 睡', 'Sun 日 over horizon 十 (early); drooping eyes 目+垂 (sleep)!', ZH.lilac],
    ['5. S · T · P · V', 'Subject + Time (Big→Small) + Place + Action Verb!', ZH.good],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -126 + i * 76);
    E('rect', { x: -322, y: -31, width: 644, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -302, -4, hd, { size: 21, weight: 800, fill: col });
    T(r, -302, 22, bd, { size: 18, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6 Exam Trap cards */
  const mkTrap = (num, wrong, fix, col) => zhCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 690, size: 26, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ZH.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, '是 before age/adjectives, 吗 with 什么/哪, or 那 for 哪.', '**我十三岁** · **你叫什么名字？** · **哪** has mouth **口**!', ZH.sky);
  const cT2 = mkTrap(2, 'Writing **不有**, or joining two clauses with **和**.', 'ALWAYS **没有** (méiyǒu) · **和** joins **nouns only**!', ZH.lilac);
  const cT3 = mkTrap(3, 'Forgetting **和我** in **四口人**, or mixing **他** and **她**.', 'Count **4 nouns** (incl. **和我**) · **亻** = he, **女** = she!', ZH.gold);
  const cT4 = mkTrap(4, 'Saying **二点**, am/pm at end, or reading **差十分八点** as 8:10.', '**两点** · period first · **差十分八点 = 7:50**!', ZH.crimson);
  const cT5 = mkTrap(5, '**在** before clock time, dropping **吃**, or writing **回在家**.', 'NO **在** + time · **吃早饭** · clean **回家**!', ZH.jade);
  const cT6 = mkTrap(6, 'Putting **以后** BEFORE the event (**以后放学** ✗).', 'Put **以后** AFTER the event: **放学以后** ✓!', ZH.good);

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
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.06 + i * 0.14), 0.24, pop)));
    const stOn = t >= mid('t6', 0.45);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 570); readyStamp.set(P(t, mid('t6', 0.45), 0.38, linear)); }
  };
});
