/* Scene 2: Frequency adverbs & counted 次 (frequency).
   Showpiece: Custom Animated 0%–100% Frequency Thermometer / Spectrum Scale (总是 100% down to 从不 0%)
   with glowing percentage fill bars, Pre-verbal Frequency Slot Strip, NO 了 WITH HABITS! stamp,
   Post-verbal Complement 次 splitting 看电影 -> 看 + 两次 + 电影, 每天…都… glue, Worked Drills,
   and 从来不 vs 从来没…过 distinction. */
scene('frequency', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('tone'); d.who('brush'); d.who('bao'); d.who('chloe');

  /* 1. SHOWPIECE: Custom Animated 0%–100% Frequency Scale ('scale') */
  const scaleG = G(d.fg);
  E('rect', { x: -362, y: -242, width: 724, height: 484, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, scaleG);
  T(scaleG, 0, -196, 'MANDARIN 0%–100% FREQUENCY SCALE (BEFORE VERB!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const levels = [
    [1.00, '100%', '总是', 'zǒngshì', 'always', '#EF4444', '哥哥周末总是睡懒觉'],
    [0.75, '~75%', '常常 / 经常', 'chángcháng', 'often', '#F59E0B', '我常常跟朋友聊天'],
    [0.50, '~50%', '有时候', 'yǒushíhou', 'sometimes', '#22C55E', '她有时候去图书馆'],
    [0.20, '~20%', '偶尔', 'ǒu’ěr', 'occasionally', '#06B6D4', '爸爸偶尔看电视'],
    [0.10, '~10%', '很少', 'hěn shǎo', 'rarely', '#38BDF8', '爷爷很少上网'],
    [0.00, '0%',   '从不 / 从来不', 'cóng bù', 'never', '#94A3B8', '弟弟从不喝咖啡'],
  ];
  const barMaxW = 240;
  const rungs = levels.map(([frac, pct, hz, py, en, col, ex], i) => {
    const ry = -146 + i * 64;
    const rg = G(scaleG); tr(rg, 0, ry);
    E('rect', { x: -334, y: -26, width: 668, height: 54, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, rg);
    // Percentage badge
    E('rect', { x: -324, y: -18, width: 72, height: 38, rx: 10, fill: col, opacity: 0.25 }, rg);
    T(rg, -288, 7, pct, { size: 17, weight: 800, anchor: 'middle', fill: col, font: FB });
    // Hanzi + Pinyin
    T(rg, -238, -2, hz, { size: hz.length > 4 ? 19 : 23, weight: 800, fill: '#FFFFFF' });
    T(rg, -238, 19, `${py} · ${en}`, { size: 14, weight: 700, fill: '#CBD5E1', font: FB });
    // Meter track + animated fill bar
    E('rect', { x: -16, y: -14, width: barMaxW, height: 14, rx: 7, fill: '#0F172A', stroke: '#334155', 'stroke-width': 1.5 }, rg);
    const fillBar = E('rect', { x: -16, y: -14, width: 0, height: 14, rx: 7, fill: col }, rg);
    T(rg, -16, 19, ex, { size: 15, weight: 700, fill: '#FDE68A', font: FB });
    // Right visual dot
    E('circle', { cx: 302, cy: 0, r: 10, fill: col, opacity: 0.9 }, rg);
    return { rg, fillBar, frac };
  });

  /* 2. Rule 1: Pre-verbal Frequency Slot ('slot') */
  const slotG = G(d.fg);
  E('rect', { x: -362, y: -232, width: 724, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, slotG);
  T(slotG, 0, -184, 'RULE 1: FREQUENCY GOES BEFORE VERB (AND 在/跟/去!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fBlocks = [
    [-264, 96,  'SUBJ', '我', 'Wǒ', ZH.sky],
    [-154, 108, 'TIME', '周末', 'zhōumò', ZH.gold],
    [-30,  124, 'FREQ ★', '常常', 'chángcháng', ZH.crimson],
    [104,  128, 'WITH', '跟朋友', 'gēn péngyou', ZH.jade],
    [252,  150, 'ACTION', '去看电影', 'qù kàn diànyǐng', ZH.good],
  ].map(([cx, w, role, hz, py, col]) => {
    const cg = G(slotG); tr(cg, cx, -58);
    E('rect', { x: -w / 2, y: -64, width: w, height: 132, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -38, role, { size: 15, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(cg, 0, 8, hz, { size: hz.length > 3 ? 23 : 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(cg, 0, 44, py, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return cg;
  });
  E('rect', { x: -332, y: 42, width: 664, height: 158, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: ZH.good, 'stroke-width': 3 }, slotG);
  T(slotG, 0, 78, 'IGCSE DOUBLE-CLAUSE UPGRADE:  **有时候…，有时候…**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(slotG, 0, 122, '周末我**有时候**在家看书，**有时候**去公园散步。', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(slotG, 0, 162, 'At the weekend I sometimes read at home, and sometimes walk in the park.', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 3. Two Frequency Guards + NO 了 stamp ('nole') */
  const noleCmp = zhCompare(d.fg,
    { title: '✗ HABIT TRAPS', body: '**常常我看电影。** ✗\n(Never open with 常常 before 我!)\n\n**我周末常常看了电影。** ✗\n(NEVER add 了 to habits!)' },
    { title: '✓ CLEAN HABITS', body: '**我周末常常看电影。** ✓\n(Subject + Time + Frequency + Verb)\n\n**有时候** is flexible (before or after 我)!' },
    { w: 730 });
  const noleStamp = zhStamp(d.fg, 'NO 了 WITH HABITS!', '#EF4444');

  /* 4. Rule 2: Counted Frequency with 次 ('counts') */
  const cntG = G(d.fg);
  E('rect', { x: -360, y: -234, width: 720, height: 468, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, cntG);
  T(cntG, 0, -186, 'RULE 2: EXACT COUNTS WITH 次 (POST-VERBAL!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cntG, 0, -150, 'Number + 次 splits verb-object pairs RIGHT DOWN THE MIDDLE!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Split visual: 看电影 -> 看 + [两次] + 电影
  E('rect', { x: -326, y: -116, width: 652, height: 156, rx: 16, fill: '#1C2A4A', stroke: ZH.sky, 'stroke-width': 3 }, cntG);
  T(cntG, -238, -28, '看电影', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cntG, -142, -28, '→', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Split boxes
  E('rect', { x: -106, y: -88, width: 92, height: 92, rx: 14, fill: '#0F172A', stroke: ZH.sky, 'stroke-width': 3 }, cntG);
  T(cntG, -60, -34, '看', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cntG, -60, -8, 'VERB', { size: 14, weight: 800, anchor: 'middle', fill: ZH.sky, font: FB });

  const cMid = G(cntG); tr(cMid, 62, -42);
  E('rect', { x: -66, y: -50, width: 132, height: 100, rx: 14, fill: 'rgba(245,183,49,0.22)', stroke: ZH.gold, 'stroke-width': 4 }, cMid);
  T(cMid, 0, 2, '两次', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cMid, 0, 32, 'liǎng cì (×2)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFF7E8', font: FB });

  E('rect', { x: 140, y: -88, width: 156, height: 92, rx: 14, fill: '#0F172A', stroke: ZH.jade, 'stroke-width': 3 }, cntG);
  T(cntG, 218, -34, '电影', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cntG, 218, -8, 'OBJECT', { size: 14, weight: 800, anchor: 'middle', fill: ZH.jade, font: FB });

  // Model sentence + 两 vs 二 warning
  E('rect', { x: -326, y: 60, width: 652, height: 142, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: ZH.good, 'stroke-width': 3 }, cntG);
  T(cntG, 0, 100, '✓ **我一个星期看两次电影。**', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(cntG, 0, 134, 'Wǒ yí gè xīngqī kàn liǎng cì diànyǐng. (I watch films twice a week.)', { size: 18, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  T(cntG, 0, 174, '✗ NEVER 二次 (always 两!)   ·   ✗ NEVER 我两次看电影!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 5. Native Glue: 每天…都… ('meidou') */
  const mdCard = zhHanziCard(d.fg, '爷爷每天都去公园散步。',
    'Yéye měitiān dōu qù gōngyuán sànbù.',
    'Grandpa goes for a walk in the park every day. (Glue 每 + 都!)',
    { w: 700, h: 255, stroke: ZH.gold, tab: 'NATIVE GLUE · 每…都…', tabCol: '#B45309', hanziSize: 40, pinyinSize: 25, enSize: 22 });

  /* 6. Worked Frequency Drills ('worked') */
  const wkG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, wkG);
  T(wkG, 0, -184, 'WORKED FREQUENCY DRILLS', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(wkG, 0, -138, '1. Unscramble:  看电视  /  很少  /  平时  /  我', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const wPat = zhPattern(wkG, 'SOLVED PRE-VERBAL ORDER', [
    { role: 'SUBJECT', hanzi: '我', pinyin: 'Wǒ', col: ZH.sky },
    { role: 'TIME', hanzi: '平时', pinyin: 'píngshí', col: ZH.gold },
    { role: 'FREQ', hanzi: '很少', pinyin: 'hěn shǎo', col: ZH.crimson },
    { role: 'ACTION', hanzi: '看电视', pinyin: 'kàn diànshì', col: ZH.good, size: 24 },
  ], { w: 664, stroke: ZH.good });
  tr(wPat, 0, -10, 0.94);
  const sisBox = G(wkG); tr(sisBox, 0, 152);
  E('rect', { x: -322, y: -48, width: 644, height: 100, rx: 16, fill: 'rgba(168,130,255,0.16)', stroke: ZH.lilac, 'stroke-width': 3 }, sisBox);
  T(sisBox, 0, -10, '2. **妹妹从不玩手机。**  (Mèimei cóng bù wán shǒujī.)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(sisBox, 0, 26, 'My younger sister never plays on her mobile phone.', { size: 19, weight: 700, anchor: 'middle', fill: '#DDD6FE', font: FB });

  /* 7. Bonus: 从来不 vs 从来没…过 ('deeper') */
  const depCmp = zhCompare(d.fg,
    { title: '从来不 (PERSONAL RULE)', col: ZH.gold, body: '**我从来不看恐怖电影。**\n\nHabit or personal rule:\n“I never watch horror films — not now, not ever!”' },
    { title: '从来没…过 (PAST EXP.)', col: ZH.jade, body: '**我从来没看过恐怖电影。**\n\nLife experience up to now:\n“I’ve never watched one before (might try tomorrow!).”' },
    { w: 730 });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('slot') - 0.05, { set: 'room', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('nole') - 0.05, { conf: 'brush', cast: { brush: { x: 250, y: 455, s: 1.02, mood: 'annoyed' } } })
    .shot(at('counts') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('meidou') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('deeper') - 0.05, { conf: 'brush', cast: { brush: { x: 250, y: 455, s: 1.02, mood: 'smug' } } });

  d.pop(scaleG, at('scale') + 0.06, end('scale') + 0.2, 775, 390);
  d.pop(slotG, at('slot') + 0.06, end('slot') + 0.2, 775, 385);
  d.pop(noleCmp, at('nole') + 0.06, end('nole') + 0.2, 780, 340);
  d.pop(cntG, at('counts') + 0.06, end('counts') + 0.2, 775, 385);
  d.pop(mdCard, at('meidou') + 0.06, end('meidou') + 0.2, 775, 380);
  d.pop(wkG, at('worked') + 0.06, end('worked') + 0.2, 775, 385);
  d.pop(depCmp, at('deeper') + 0.06, end('deeper') + 0.25, 780, 385);

  return t => {
    d.upd(t);
    rungs.forEach(({ rg, fillBar, frac }, i) => {
      const p = P(t, mid('scale', 0.14 + i * 0.12), 0.30, easeOut);
      op(rg, clamp(p * 2.5));
      attr(fillBar, 'width', Math.max(frac > 0 ? 12 : 0, barMaxW * frac * p));
    });
    fBlocks.forEach((b, i) => op(b, P(t, mid('slot', 0.06 + i * 0.10), 0.22, pop)));
    const stOn = t >= mid('nole', 0.48) && t <= end('nole') + 0.2;
    op(noleStamp, stOn ? 1 : 0);
    if (stOn) { tr(noleStamp, 780, 565, 0.88); noleStamp.set(P(t, mid('nole', 0.48), 0.38, linear)); }
    op(cMid, P(t, mid('counts', 0.25), 0.30, pop));
    op(wPat, P(t, mid('worked', 0.16), 0.28, pop));
    op(sisBox, P(t, mid('worked', 0.56), 0.28, pop));
  };
});
