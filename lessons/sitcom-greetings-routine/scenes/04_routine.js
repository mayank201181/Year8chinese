/* Scene 4: School-day routine & STPV order (routine).
   Showpieces: Animated STPV Mandarin Routine Train (Subject -> Time [no 在!] -> Place -> Action),
   Chloe's broken sentence crash-to-fix, 在 place-only trap, Morning routine + 早 (sun over horizon) clue,
   School/Bedtime routine + 睡 (drooping eyes) clue, Separable Verb-Object (离合词) split-open visual,
   and Worked Unscramble blocks. */
scene('routine', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('chloe'); d.who('laoshi'); d.who('brush'); d.who('bao'); d.who('tone');

  /* 1. Crash-to-Fix ('crash') */
  const crashG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.crimson, 'stroke-width': 4 }, crashG);
  T(crashG, 0, -176, 'ENGLISH ORDER CRASH → NATIVE MANDARIN FIX', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Wrong box
  E('rect', { x: -320, y: -136, width: 640, height: 122, rx: 16, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, crashG);
  T(crashG, -296, -98, '✗ CHLOE’S LITERAL TRANSLATION:', { size: 19, weight: 800, fill: '#FCA5A5', font: FB });
  T(crashG, 0, -52, '我起床在六点半每天早上。', { size: 32, weight: 800, anchor: 'middle', fill: '#FECDD3' });
  T(crashG, 0, -24, '(Time stuck at the end + illegal 在 before clock time!)', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const cArr = arrow(crashG, 0, -8, 0, 42, { color: ZH.good, width: 6, head: 16 });
  // Right box
  const rightBox = G(crashG); tr(rightBox, 0, 118);
  E('rect', { x: -320, y: -66, width: 640, height: 132, rx: 16, fill: 'rgba(86,214,155,0.16)', stroke: ZH.good, 'stroke-width': 3.5 }, rightBox);
  T(rightBox, -296, -34, '✓ NATIVE SINGAPORE MANDARIN:', { size: 19, weight: 800, fill: '#56D69B', font: FB });
  T(rightBox, 0, 12, '我每天早上六点半起床。', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rightBox, 0, 46, 'Wǒ měitiān zǎoshang liù diǎn bàn qǐchuáng.', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 2. Showpiece: Animated STPV Mandarin Routine Train ('train') */
  const trainG = G(d.fg);
  E('rect', { x: -362, y: -232, width: 724, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, trainG);
  T(trainG, 0, -184, 'THE GOLDEN S · T · P · V ROUTINE TRAIN', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trainG, 0, -148, 'Set the stage (WHO → WHEN → WHERE) before filming the ACTION!', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Railway track line
  E('line', { x1: -334, y1: 88, x2: 334, y2: 88, stroke: '#94A3B8', 'stroke-width': 5 }, trainG);
  for (let tx = -320; tx <= 320; tx += 32) E('line', { x1: tx, y1: 88, x2: tx - 8, y2: 98, stroke: '#64748B', 'stroke-width': 3 }, trainG);

  const carsData = [
    [-250, 118, '1. SUBJECT', '我', 'Wǒ (I)', ZH.sky],
    [-82,  176, '2. TIME (no 在!)', '下午五点', 'xiàwǔ wǔ diǎn', ZH.gold],
    [82,   116, '3. PLACE', '在家', 'zài jiā', ZH.good],
    [244,  156, '4. ACTION', '做作业', 'zuò zuòyè', ZH.crimson],
  ];
  const wheels = [];
  const cars = carsData.map(([cx, w, role, hz, py, col], idx) => {
    const cg = G(trainG); tr(cg, cx, -8);
    E('rect', { x: -w / 2, y: -74, width: w, height: 146, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3.5 }, cg);
    E('rect', { x: -w / 2 + 8, y: -66, width: w - 16, height: 32, rx: 8, fill: col, opacity: 0.22 }, cg);
    T(cg, 0, -44, role, { size: 15, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(cg, 0, 8, hz, { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(cg, 0, 44, py, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    // Coupler link to next car
    if (idx < 3) E('line', { x1: w / 2, y1: 24, x2: w / 2 + 24, y2: 24, stroke: '#FFE45C', 'stroke-width': 5 }, cg);
    // Two wheels per car
    [-w / 3, w / 3].forEach(wx => {
      const wg = G(cg); tr(wg, wx, 80);
      E('circle', { r: 14, fill: '#334155', stroke: '#F8FAFC', 'stroke-width': 3 }, wg);
      E('line', { x1: -10, y1: 0, x2: 10, y2: 0, stroke: '#FFE45C', 'stroke-width': 2.5 }, wg);
      E('line', { x1: 0, y1: -10, x2: 0, y2: 10, stroke: '#FFE45C', 'stroke-width': 2.5 }, wg);
      wheels.push({ wg, wx });
    });
    return cg;
  });
  E('rect', { x: -320, y: 122, width: 640, height: 76, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ZH.good, 'stroke-width': 2.5 }, trainG);
  T(trainG, 0, 156, '**我下午五点在家做作业。**', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(trainG, 0, 184, 'I do homework at home at 5:00 pm.', { size: 19, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  /* 3. 在 Place-Only Trap ('zaitrap') */
  const zaiCmp = zhCompare(d.fg,
    { title: '✗ NEVER 在 + CLOCK TIME', body: '**我在下午五点做作业。** ✗\n**我做作业下午五点。** ✗\n\nNever translate English “at” before a time as **在**!' },
    { title: '✓ 在 FOR PLACES ONLY!', body: '**在家** (at home) ✓\n**在学校** (at school) ✓\n\n**我下午五点在家做作业。** ✓' },
    { w: 730 });
  const zaiStamp = zhStamp(d.fg, 'NO 在 + TIME!', '#EF4444');

  /* 4. Morning Routine Strip + 早 Clue ('morning') */
  const mornG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, mornG);
  T(mornG, 0, -182, 'MORNING ROUTINE VERBS', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mCards = [
    [-218, '起床', 'qǐchuáng', 'get up', '(rise + bed)', ZH.sky],
    [0,    '刷牙洗脸', 'shuā yá xǐ liǎn', 'brush & wash', '(drop “my”!)', ZH.jade],
    [218,  '吃早饭', 'chī zǎofàn', 'eat breakfast', '(KEEP 吃!)', ZH.gold],
  ].map(([x, hz, py, en, tip, col]) => {
    const c = G(mornG); tr(c, x, -42);
    E('rect', { x: -100, y: -96, width: 200, height: 192, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, c);
    T(c, 0, -34, hz, { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(c, 0, 6, py, { size: 17, weight: 700, anchor: 'middle', fill: col, font: FB });
    T(c, 0, 42, en, { size: 20, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
    T(c, 0, 72, tip, { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
    return c;
  });
  E('rect', { x: -322, y: 78, width: 644, height: 122, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: ZH.gold, 'stroke-width': 2.5 }, mornG);
  T(mornG, 0, 114, 'CHARACTER CLUE:  **早** (zǎo) = Sun **日** rising over horizon **十**!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(mornG, 0, 152, '**哥哥早上七点吃早饭。**  (Older brother eats breakfast at 7:00 am)', { size: 21, weight: 700, anchor: 'middle', fill: '#FDE68A', boldFill: '#56D69B', font: FB });
  T(mornG, 0, 182, 'Never write 我七点早饭 — ALWAYS keep 吃 (eat)!', { size: 18, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });

  /* 5. School & Bedtime Strip + 睡 Clue ('school') */
  const schG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, schG);
  T(schG, 0, -184, 'SCHOOL & EVENING ROUTINE VERBS', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sRows = [
    ['上午八点', '开始上课', 'kāishǐ shàngkè — start class at 8:00 am', ZH.sky],
    ['下午三点半', '放学 · 四点回家', 'fàngxué / huí jiā — NEVER 回在家 or 回家家!', ZH.jade],
    ['晚上九点', '睡觉', 'shuìjiào — 睡 = drooping eyes (目 + 垂)!', ZH.lilac],
  ].map(([tm, hz, note, col], i) => {
    const r = G(schG); tr(r, 0, -94 + i * 108);
    E('rect', { x: -324, y: -42, width: 648, height: 86, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -302, -4, tm, { size: 20, weight: 800, fill: col, font: FB });
    T(r, -302, 28, hz, { size: 27, weight: 800, fill: '#FFFFFF' });
    T(r, 304, 12, note, { size: 18, weight: 700, anchor: 'end', fill: '#E2E8F0', font: FB });
    return r;
  });

  /* 6. Separable Verb-Object Pairs 离合词 ('liheci') */
  const lhcG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.lilac, 'stroke-width': 4 }, lhcG);
  T(lhcG, 0, -176, 'SEPARABLE VERB-OBJECT PAIRS (离合词 líhécí)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lhcG, 0, -140, 'Verb + Noun glued together — split open to slip a detail inside!', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Split 1: 上课 -> 上 + 中文 + 课
  E('rect', { x: -320, y: -102, width: 640, height: 120, rx: 16, fill: 'rgba(90,180,224,0.14)', stroke: ZH.sky, 'stroke-width': 3 }, lhcG);
  T(lhcG, -220, -34, '上课', { size: 40, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(lhcG, -120, -34, '→', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lhcG, 88, -42, '上  +  **中文**  +  课', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(lhcG, 88, -4, 'shàng Zhōngwén kè  (attend Chinese class!)', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // Split 2: 睡觉 -> 睡 + 午 + 觉
  E('rect', { x: -320, y: 46, width: 640, height: 120, rx: 16, fill: 'rgba(168,130,255,0.16)', stroke: ZH.lilac, 'stroke-width': 3 }, lhcG);
  T(lhcG, -220, 114, '睡觉', { size: 40, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(lhcG, -120, 114, '→', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lhcG, 88, 106, '睡  +  **午**  +  觉', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(lhcG, 88, 144, 'shuì wǔjiào  (take a noon nap!)', { size: 19, weight: 700, anchor: 'middle', fill: '#DDD6FE', font: FB });

  /* 7. Worked Unscramble ('unscramble') */
  const unsG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, unsG);
  T(unsG, 0, -176, 'WORKED STPV UNSCRAMBLE', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(unsG, 0, -124, 'Scrambled:  吃早饭  /  我  /  七点一刻  /  每天早上', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const pat = zhPattern(unsG, 'SOLVED STPV ORDER', [
    { role: 'SUBJECT', hanzi: '我', pinyin: 'Wǒ', col: ZH.sky },
    { role: 'BIG TIME', hanzi: '每天早上', pinyin: 'měitiān zǎoshang', col: ZH.gold, size: 22 },
    { role: 'CLOCK', hanzi: '七点一刻', pinyin: 'qī diǎn yí kè', col: ZH.jade, size: 22 },
    { role: 'ACTION', hanzi: '吃早饭', pinyin: 'chī zǎofàn', col: ZH.crimson, size: 24 },
  ], { w: 660, stroke: ZH.good });
  tr(pat, 0, 10);
  T(unsG, 0, 168, 'Bedtime:  **我晚上九点半睡觉。**  (I go to bed at 9:30 pm)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { conf: 'chloe', cast: { chloe: { x: 255, y: 465, s: 1.02, mood: 'shock', sweat: 1 } } })
    .shot(at('train') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('zaitrap') - 0.05, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'annoyed' } } })
    .shot(at('morning') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('school') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('liheci') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('unscramble') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(crashG, at('crash') + 0.06, end('crash') + 0.2, 780, 385);
  d.pop(trainG, at('train') + 0.06, end('train') + 0.2, 775, 385);
  d.pop(zaiCmp, at('zaitrap') + 0.06, end('zaitrap') + 0.2, 780, 340);
  d.pop(mornG, at('morning') + 0.06, end('morning') + 0.2, 775, 385);
  d.pop(schG, at('school') + 0.06, end('school') + 0.2, 775, 385);
  d.pop(lhcG, at('liheci') + 0.06, end('liheci') + 0.2, 775, 385);
  d.pop(unsG, at('unscramble') + 0.06, end('unscramble') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    cArr.set(P(t, mid('crash', 0.35), 0.35, easeOut));
    op(rightBox, P(t, mid('crash', 0.45), 0.28, pop));

    cars.forEach((c, i) => op(c, P(t, mid('train', 0.08 + i * 0.14), 0.25, pop)));
    const wRot = S.reduce ? 0 : (t * 90) % 360;
    wheels.forEach(({ wg, wx }) => tr(wg, wx, 80, 1, wRot));

    const stOn = t >= mid('zaitrap', 0.42) && t <= end('zaitrap') + 0.2;
    op(zaiStamp, stOn ? 1 : 0);
    if (stOn) { tr(zaiStamp, 780, 565, 0.9); zaiStamp.set(P(t, mid('zaitrap', 0.42), 0.38, linear)); }

    mCards.forEach((c, i) => op(c, P(t, mid('morning', 0.14 + i * 0.20), 0.24, pop)));
    sRows.forEach((r, i) => op(r, P(t, mid('school', 0.10 + i * 0.24), 0.25, pop)));
    op(pat, P(t, mid('unscramble', 0.22), 0.30, pop));
  };
});
