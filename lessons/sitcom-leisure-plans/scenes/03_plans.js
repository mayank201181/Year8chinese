/* Scene 3: Future plans — 打算, 准备, 想, 要 & 先…再… (plans).
   Showpieces: Habit vs Plan Discovery Flip (Sentence A vs B), 4 Future Intention Verbs Ladder
   (打算 + noun bonus / 准备 / 想 / 要), Future Negation & 会 Weather Guard, Animated Sequence Rail
   (先 Action 1 -> 再 / 然后 Action 2), 先 AFTER SUBJECT! stamp, Worked Saturday & Sentosa Plans,
   and Top-Band Routine-to-Plan IGCSE Upgrade. */
scene('plans', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('laoshi'); d.who('bao'); d.who('brush'); d.who('tone'); d.who('chloe');

  /* 1. Habit vs Plan Discovery Flip ('flip') */
  const flipG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, flipG);
  T(flipG, 0, -184, 'HABIT vs SPECIFIC PLAN (ZERO VERB ENDINGS!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Sentence A
  const boxA = G(flipG); tr(boxA, 0, -90);
  E('rect', { x: -324, y: -56, width: 648, height: 112, rx: 16, fill: 'rgba(90,180,224,0.16)', stroke: ZH.sky, 'stroke-width': 3 }, boxA);
  T(boxA, -300, -24, 'SENTENCE A · REGULAR HABIT', { size: 17, weight: 800, fill: ZH.sky, font: FB });
  T(boxA, 0, 14, '我**周末常常**去游泳。', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC' });
  T(boxA, 0, 44, 'Wǒ zhōumò chángcháng qù yóuyǒng.  (I often go swimming at weekends.)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Sentence B
  const boxB = G(flipG); tr(boxB, 0, 48);
  E('rect', { x: -324, y: -56, width: 648, height: 112, rx: 16, fill: 'rgba(245,183,49,0.16)', stroke: ZH.gold, 'stroke-width': 3.5 }, boxB);
  T(boxB, -300, -24, 'SENTENCE B · SPECIFIC FUTURE PLAN', { size: 17, weight: 800, fill: ZH.gold, font: FB });
  T(boxB, 0, 14, '**这个周末**我**打算**去游泳。', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(boxB, 0, 44, 'Zhège zhōumò wǒ dǎsuàn qù yóuyǒng.  (This weekend I plan to swim.)', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  // Formula bar
  E('rect', { x: -324, y: 128, width: 648, height: 70, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ZH.good, 'stroke-width': 2.5 }, flipG);
  T(flipG, 0, 158, 'Frame: **Subject + Future Time + [打算 / 准备 / 想 / 要] + Action**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(flipG, 0, 184, 'Auxiliary intention verb = helper verb placed right before the action!', { size: 17, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  /* 2. Four Future Intention Verbs Ladder ('verbs') */
  const verbG = G(d.fg);
  E('rect', { x: -360, y: -236, width: 720, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, verbG);
  T(verbG, 0, -190, '4 FUTURE INTENTION VERBS (AUXILIARIES)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const vRows = [
    ['打算', 'dǎsuàn', 'plan to (thought-out)', '这个周末我打算去看电影 · Noun: 你有什么打算？', ZH.gold],
    ['准备', 'zhǔnbèi', 'prepare / intend to', '下个周末我们准备去圣淘沙。', ZH.jade],
    ['想',   'xiǎng',   'would like to (wish)', '星期天下午我想在家休息。', ZH.sky],
    ['要',   'yào',     'going to / scheduled', '明天上午我要上钢琴课。 (piano lesson)', ZH.crimson],
  ].map(([hz, py, en, ex, col], i) => {
    const r = G(verbG); tr(r, 0, -122 + i * 94);
    E('rect', { x: -332, y: -38, width: 664, height: 80, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, r);
    E('rect', { x: -320, y: -28, width: 112, height: 60, rx: 10, fill: col, opacity: 0.2 }, r);
    T(r, -264, -2, hz, { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(r, -264, 22, py, { size: 15, weight: 700, anchor: 'middle', fill: col, font: FB });
    T(r, -192, -6, en, { size: 19, weight: 800, fill: col, font: FB });
    T(r, -192, 22, ex, { size: 17, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 3. Future Negation & 会 Weather Guard ('negate') */
  const negCmp = zhCompare(d.fg,
    { title: '✗ FUTURE PLAN TRAPS', body: '**我没打算去。** / **打算去了。** ✗\n(NEVER past 没 or 了 on plans!)\n\n**不要 + Verb** = “Don’t do it!”\n**明天会下雨** = weather (**会** ≠ plan!)' },
    { title: '✓ CLEAN FUTURE NEGATION', body: '**我不打算去。** ✓\n(Negate future plans with **不**!)\n\n**我不想去。** ✓\n(“I don’t want to go” — polite & natural!)' },
    { w: 730 });

  /* 4. Animated Sequence Rail: 先…，再 / 然后… ('sequence') */
  const seqG = G(d.fg);
  E('rect', { x: -360, y: -234, width: 720, height: 468, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, seqG);
  T(seqG, 0, -186, 'SEQUENCING TWO PLANS:  先…，再 / 然后…', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(seqG, 0, -150, 'xiān… (first)  →  zài / ránhòu… (then / afterwards)', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Step 1 box
  const step1 = G(seqG); tr(step1, -172, -34);
  E('rect', { x: -146, y: -76, width: 292, height: 152, rx: 18, fill: '#1C2A4A', stroke: ZH.gold, 'stroke-width': 3.5 }, step1);
  T(step1, 0, -44, 'STEP 1 · 先 (xiān)', { size: 18, weight: 800, anchor: 'middle', fill: ZH.gold, font: FB });
  T(step1, 0, 4, '**先**做作业', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(step1, 0, 44, 'first do homework', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const seqArr = arrow(seqG, -18, -34, 24, -34, { color: ZH.good, width: 7, head: 18 });

  // Step 2 box
  const step2 = G(seqG); tr(step2, 174, -34);
  E('rect', { x: -146, y: -76, width: 292, height: 152, rx: 18, fill: '#1C2A4A', stroke: ZH.good, 'stroke-width': 3.5 }, step2);
  T(step2, 0, -44, 'STEP 2 · 再 / 然后', { size: 18, weight: 800, anchor: 'middle', fill: ZH.good, font: FB });
  T(step2, 0, 4, '**再**去商场买东西', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(step2, 0, 44, 'then go to the mall to shop', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -326, y: 74, width: 652, height: 132, rx: 16, fill: 'rgba(86,214,155,0.12)', stroke: ZH.good, 'stroke-width': 2.5 }, seqG);
  T(seqG, 0, 114, '**星期六我打算先做作业，再去商场买东西。**', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(seqG, 0, 152, 'Why **再** (zài) and NOT **又** (yòu)?', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC', boldFill: '#56D69B', font: FB });
  T(seqG, 0, 182, '再 = upcoming future step  ·  又 = action that already happened!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 5. Guard 先 Position ('xiantrap') */
  const xianCmp = zhCompare(d.fg,
    { title: '✗ ADVERB BEFORE SUBJECT', body: '**先我做作业，再看电视。** ✗\n\nNever copy English “First I…”!\n**先** cannot stand before **我**!' },
    { title: '✓ 先 AFTER SUBJECT!', body: '**我先做作业，再看电视。** ✓\n\nBoth **先** and **再** are adverbs:\nSubject → **先** + Verb 1 → **再** + Verb 2!' },
    { w: 730 });
  const xianStamp = zhStamp(d.fg, '先 AFTER SUBJECT!', '#EF4444');

  /* 6. Worked Future Examples ('worked') */
  const wkG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, wkG);
  T(wkG, 0, -184, 'WORKED WEEKEND PLAN EXAMPLES', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wk1 = G(wkG); tr(wk1, 0, -74);
  E('rect', { x: -326, y: -66, width: 652, height: 134, rx: 16, fill: '#1C2A4A', stroke: ZH.gold, 'stroke-width': 3 }, wk1);
  T(wk1, -304, -34, '1. This Saturday I plan to do sport first, then watch a film:', { size: 18, weight: 700, fill: '#FDE68A', font: FB });
  T(wk1, 0, 10, '这个星期六我**打算先**做运动，**再**看电影。', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(wk1, 0, 44, 'Zhège xīngqīliù wǒ dǎsuàn xiān zuò yùndòng, zài kàn diànyǐng.', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const wk2 = G(wkG); tr(wk2, 0, 106);
  E('rect', { x: -326, y: -66, width: 652, height: 134, rx: 16, fill: '#1C2A4A', stroke: ZH.jade, 'stroke-width': 3 }, wk2);
  T(wk2, -304, -34, '2. Next weekend we plan to go to Sentosa:', { size: 18, weight: 700, fill: '#99F6E4', font: FB });
  T(wk2, 0, 10, '**下个周末**我们**打算**去圣淘沙。', { size: 29, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(wk2, 0, 44, 'Xià gè zhōumò wǒmen dǎsuàn qù Shèngtáoshā.  (下周末 also OK!)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 7. Top-band Routine + Plan Contrast ('contrast') */
  const conCard = zhCard(d.fg,
    '**TOP-BAND IGCSE UPGRADE: ROUTINE + PLAN!**\n**平时周末**我**常常**在家看书，\n**可是这个周末**我**打算先**去图书馆学习，\n**再**跟朋友去吃午饭。\n(Usually I read at home, but this weekend I plan to study first, then have lunch with friends!)',
    { w: 700, size: 24, tab: 'IGCSE SOPHISTICATION', tabCol: '#0F766E', stroke: ZH.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('verbs') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('negate') - 0.05, { conf: 'brush', cast: { brush: { x: 250, y: 455, s: 1.02, mood: 'annoyed' } } })
    .shot(at('sequence') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('xiantrap') - 0.05, { conf: 'brush', cast: { brush: { x: 250, y: 455, s: 1.02, mood: 'shock', sweat: 1 } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('contrast') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(flipG, at('flip') + 0.06, end('flip') + 0.2, 775, 385);
  d.pop(verbG, at('verbs') + 0.06, end('verbs') + 0.2, 775, 390);
  d.pop(negCmp, at('negate') + 0.06, end('negate') + 0.2, 780, 385);
  d.pop(seqG, at('sequence') + 0.06, end('sequence') + 0.2, 775, 385);
  d.pop(xianCmp, at('xiantrap') + 0.06, end('xiantrap') + 0.2, 780, 340);
  d.pop(wkG, at('worked') + 0.06, end('worked') + 0.2, 775, 385);
  d.pop(conCard, at('contrast') + 0.06, end('contrast') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    op(boxA, P(t, mid('flip', 0.08), 0.26, pop));
    op(boxB, P(t, mid('flip', 0.34), 0.26, pop));
    vRows.forEach((r, i) => op(r, P(t, mid('verbs', 0.06 + i * 0.20), 0.25, pop)));
    op(step1, P(t, mid('sequence', 0.10), 0.26, pop));
    seqArr.set(P(t, mid('sequence', 0.30), 0.30, easeOut));
    op(step2, P(t, mid('sequence', 0.38), 0.26, pop));
    const stOn = t >= mid('xiantrap', 0.42) && t <= end('xiantrap') + 0.2;
    op(xianStamp, stOn ? 1 : 0);
    if (stOn) { tr(xianStamp, 780, 565, 0.88); xianStamp.set(P(t, mid('xiantrap', 0.42), 0.38, linear)); }
    op(wk1, P(t, mid('worked', 0.08), 0.28, pop));
    op(wk2, P(t, mid('worked', 0.50), 0.28, pop));
  };
});
