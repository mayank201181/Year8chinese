/* Scene 3: Preferences, interest & reasons (prefs).
   Showpieces: Animated Preference Thermometer (最喜欢 down to 讨厌), NO 很最! Stamp,
   Sliding Pre-Verbal 对 + Topic Frame (Subject + 对 + Hobby + 很/不 + 感兴趣),
   4 因为 Reason Cards + 有意思 vs 没意思, and Swimming Worked Two-Part Reason. */
scene('prefs', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('bao'); d.who('laoshi'); d.who('brush'); d.who('chloe');

  /* 1. Asking about Hobbies ('ask') */
  const askG = G(d.fg);
  const a1 = zhHanziCard(askG, '你的爱好是什么？', 'Nǐ de àihào shì shénme?', 'What is your hobby? (Remember 4th-tone àihào!)', { w: 700, h: 195, hanziSize: 42, stroke: ZH.gold, tab: 'ASK ABOUT HOBBIES', tabCol: '#B45309' });
  tr(a1, 0, -110);
  const a2 = zhHanziCard(askG, '你空的时候喜欢做什么？', 'Nǐ kòng de shíhou xǐhuan zuò shénme?', 'What do you like doing in your free time?', { w: 700, h: 195, hanziSize: 38, stroke: ZH.jade });
  tr(a2, 0, 114);

  /* 2. Showpiece: Animated Preference Thermometer ('thermo') */
  const thG = G(d.fg);
  E('rect', { x: -358, y: -238, width: 716, height: 476, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, thG);
  T(thG, 0, -192, 'THE PREFERENCE THERMOMETER (喜好程度)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Vertical thermometer on the left of card
  const thBar = thermometer(thG, 310, '#22C55E');
  tr(thBar, -282, 186);

  const levels = [
    ['★★★ 最喜欢', 'zuì xǐhuan', 'like best / favourite', '#22C55E'],
    ['★★ 非常喜欢', 'fēicháng xǐhuan', 'really / extremely like', '#2EC4B6'],
    ['★ 很喜欢 / 喜欢', 'hěn xǐhuan', 'like very much / like', '#5AB4E0'],
    ['☆ 不太喜欢', 'bú tài xǐhuan', 'don’t really like (polite)', '#F5B731'],
    ['− 不喜欢', 'bù xǐhuan', 'don’t like (direct)', '#FB923C'],
    ['✗ 讨厌 / 最讨厌', 'tǎoyàn', 'dislike / hate most', '#EF4444'],
  ].map(([hz, py, en, col], i) => {
    const r = G(thG); tr(r, 42, -134 + i * 62);
    E('rect', { x: -268, y: -25, width: 536, height: 50, rx: 11, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.6 }, r);
    T(r, -252, 6, hz, { size: 20, weight: 800, fill: col });
    T(r, -60, 6, py, { size: 16, weight: 700, fill: '#E2E8F0', font: FB });
    T(r, 254, 5, en, { size: 15, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
    return r;
  });

  /* 3. NO 很最 Trap ('zuitrap') */
  const zuiCmp = zhCompare(d.fg,
    { title: '✗ NEVER STACK 很 + 最!', body: '**我很最喜欢游泳。** ✗\n\n**最** (most) is already a superlative — never put **很** before **最**!' },
    { title: '✓ CLEAN SUPERLATIVE', body: '**我最喜欢游泳。** ✓\n(I like swimming best.)\n\n**我最喜欢的运动是篮球。** ✓' },
    { w: 730 });
  const zuiStamp = zhStamp(d.fg, 'NO 很最!', '#EF4444');

  /* 4. Showpiece 2: Sliding Pre-Verbal 对 + Topic Frame ('xingqu') */
  const xqG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, xqG);
  T(xqG, 0, -184, 'HIGH-SCORING INTEREST FRAME: 对…感兴趣', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(xqG, 0, -148, 'Coverb 对 (“towards”) + Topic ALWAYS jumps BEFORE 感兴趣!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // English vs Mandarin jump visual
  E('rect', { x: -324, y: -116, width: 648, height: 68, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, xqG);
  T(xqG, 0, -75, 'English: interested [in music]   →   ✗ 我感兴趣对中国音乐', { size: 18, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });

  const xqPat = zhPattern(xqG, 'MANDARIN GOLD ORDER', [
    { role: 'SUBJECT', hanzi: '我', pinyin: 'Wǒ', col: ZH.sky },
    { role: '对 + TOPIC', hanzi: '对中国书法', pinyin: 'duì shūfǎ', col: ZH.gold, size: 21 },
    { role: 'DEGREE', hanzi: '很 / 非常 / 不', pinyin: 'hěn / bù', col: ZH.jade, size: 19 },
    { role: 'FEELING', hanzi: '感兴趣', pinyin: 'gǎn xìngqù', col: ZH.crimson, size: 24 },
  ], { w: 676, stroke: ZH.good });
  tr(xqPat, 0, 74);

  T(xqG, 0, 206, 'Literally: I  →  towards Chinese calligraphy  →  very  →  feel interest!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 5. 对…感兴趣 Examples ('xingquex') */
  const xqeG = G(d.fg);
  const xe1 = zhHanziCard(xqeG, '我对中国音乐很感兴趣。', 'Wǒ duì Zhōngguó yīnyuè hěn gǎn xìngqù.', 'I am very interested in Chinese music.  (Also: 我对摄影很感兴趣。)', { w: 710, h: 186, hanziSize: 38, pinyinSize: 22, enSize: 20, stroke: ZH.gold });
  tr(xe1, 0, -116);
  const xe2 = zhHanziCard(xqeG, '弟弟对画画不感兴趣，他对踢足球感兴趣。', 'Dìdi duì huàhuà bù gǎn xìngqù, tā duì tī zúqiú gǎn xìngqù.', 'Negate 感兴趣 with 不 (不感兴趣) · Negate 有兴趣 with 没 (没兴趣)!', { w: 710, h: 194, hanziSize: 30, pinyinSize: 19, enSize: 20, stroke: ZH.sky });
  tr(xe2, 0, 108);

  /* 6. Rich Reasons (因为…) + 有意思 vs 没意思 ('reasons') */
  const rsnG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, rsnG);
  T(rsnG, 0, -184, 'ALWAYS JUSTIFY WITH 因为 (yīnwèi, BECAUSE)!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rCards = [
    [-168, -94, '因为很有意思 / 很好玩', 'interesting / fun', ZH.gold],
    [168,  -94, '因为对身体好 / 很健康', 'good for health / healthy', ZH.good],
    [-168,  10, '因为可以放松心情', 'helps me relax', ZH.sky],
    [168,   10, '因为可以交很多新朋友', 'make lots of new friends', ZH.lilac],
  ].map(([x, y, hz, en, col]) => {
    const g = G(rsnG); tr(g, x, y);
    E('rect', { x: -158, y: -42, width: 316, height: 84, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -6, hz, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 26, en, { size: 17, weight: 700, anchor: 'middle', fill: col, font: FB });
    return g;
  });
  // 有意思 vs 没意思 alert
  const yisiBox = G(rsnG); tr(yisiBox, 0, 140);
  E('rect', { x: -326, y: -56, width: 652, height: 112, rx: 16, fill: 'rgba(232,93,117,0.18)', stroke: ZH.crimson, 'stroke-width': 3 }, yisiBox);
  T(yisiBox, 0, -16, '**有意思** (yǒu yìsi, interesting)   ↔   **没意思** (méi yìsi, boring)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(yisiBox, 0, 24, 'Negate 有 with **没**!  NEVER write 不有意思 or 不意思!', { size: 20, weight: 700, anchor: 'middle', fill: '#FECDD3', boldFill: '#56D69B', font: FB });

  /* 7. Worked Two-Part Reason ('worked') */
  const workCard = zhCard(d.fg,
    '**WORKED TWO-PART REASON (对…感兴趣 + 不但…而且…)**\n**我对游泳很感兴趣，因为游泳不但很凉快，而且对身体好。**\nWǒ duì yóuyǒng hěn gǎn xìngqù, yīnwèi yóuyǒng búdàn hěn liángkuai, érqiě duì shēntǐ hǎo.\n**EXAM TIP:** Rotate **最喜欢**, **非常喜欢**, and **对…很感兴趣**!',
    { w: 710, size: 23, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ZH.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('thermo') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('zuitrap') - 0.05, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'annoyed' } } })
    .shot(at('xingqu') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('xingquex') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('reasons') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(askG, at('ask') + 0.06, end('ask') + 0.2, 775, 385);
  d.pop(thG, at('thermo') + 0.06, end('thermo') + 0.2, 775, 385);
  d.pop(zuiCmp, at('zuitrap') + 0.06, end('zuitrap') + 0.2, 780, 345);
  d.pop(xqG, at('xingqu') + 0.06, end('xingqu') + 0.2, 775, 385);
  d.pop(xqeG, at('xingquex') + 0.06, end('xingquex') + 0.2, 775, 385);
  d.pop(rsnG, at('reasons') + 0.06, end('reasons') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 365);

  return t => {
    d.upd(t);
    // Thermometer animates from hot (1.0) down to hate (0.12) matching narration
    const thVal = lerp(0.98, 0.14, P(t, at('thermo') + 0.4, Math.max(2, end('thermo') - at('thermo') - 1.2), ease));
    thBar.set(thVal);
    levels.forEach((r, i) => op(r, P(t, mid('thermo', 0.05 + i * 0.12), 0.22, pop)));

    const stOn = t >= mid('zuitrap', 0.42) && t <= end('zuitrap') + 0.2;
    op(zuiStamp, stOn ? 1 : 0);
    if (stOn) { tr(zuiStamp, 780, 565, 0.9); zuiStamp.set(P(t, mid('zuitrap', 0.42), 0.38, linear)); }

    op(xqPat, P(t, mid('xingqu', 0.32), 0.32, pop));
    rCards.forEach((c, i) => op(c, P(t, mid('reasons', 0.06 + i * 0.12), 0.24, pop)));
    op(yisiBox, P(t, mid('reasons', 0.56), 0.28, pop));
  };
});
