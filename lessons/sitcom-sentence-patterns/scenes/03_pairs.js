/* Scene 3: Cause, contrast & condition pairs (pairs).
   Showpiece: Animated Paired-Connector Suspension Bridges for 因为…所以…, 虽然…但是/可是…,
   and 如果/要是…Subject + 就 + Verb, plus Chopsticks-in-Pairs comparison, Worked Hawker Merge,
   and animated 就 Adverb Pin sliding behind Subject (S-A-V Glue). */
scene('pairs', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('laoshi'); d.who('brush'); d.who('bao'); d.who('chloe'); d.who('tone');

  /* Helper: Paired-Connector Suspension Bridge */
  function makeBridge(parent, title, leftHd, leftEx, midSym, rightHd, rightEx, foot1, foot2, colL, colR) {
    const g = G(parent);
    E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: colL, 'stroke-width': 4 }, g);
    T(g, 0, -184, title, { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    // Glowing bridge arch cable connecting both pillars cleanly above the cards
    const arch = E('path', { d: 'M-175,-90 Q0,-166 175,-90', fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, g);
    // Suspension vertical cables cleanly dropping from arch down to card top edge (y = -88)
    [-110, -55, 55, 110].forEach(rx => {
      const ay = -128 + (rx * rx) / 820;
      E('line', { x1: rx, y1: ay, x2: rx, y2: -88, stroke: '#FDE68A', 'stroke-width': 2.2, opacity: 0.7 }, g);
    });
    // Left tower card
    const L = G(g); tr(L, -172, -22);
    E('rect', { x: -152, y: -64, width: 304, height: 132, rx: 16, fill: '#1C2A4A', stroke: colL, 'stroke-width': 3.5 }, L);
    T(L, 0, -28, leftHd, { size: 22, weight: 800, anchor: 'middle', fill: colL });
    T(L, 0, 14, leftEx, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(L, 0, 48, 'Clause 1 (Opens link)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    // Bridge midpoint symbol
    T(g, 0, -12, midSym, { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    // Right tower card
    const R = G(g); tr(R, 172, -22);
    E('rect', { x: -152, y: -64, width: 304, height: 132, rx: 16, fill: '#1C2A4A', stroke: colR, 'stroke-width': 3.5 }, R);
    T(R, 0, -28, rightHd, { size: 22, weight: 800, anchor: 'middle', fill: colR });
    T(R, 0, 14, rightEx, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(R, 0, 48, 'Clause 2 (Locks pair!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    // Footer examples box
    E('rect', { x: -324, y: 66, width: 648, height: 136, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: colR, 'stroke-width': 2.5 }, g);
    T(g, 0, 110, foot1, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(g, 0, 156, foot2, { size: 18.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });
    g.setArch = p => arch.setAttribute('stroke-dashoffset', (1 - clamp(p)).toFixed(4));
    g.L = L; g.R = R;
    g.setArch(1);
    return g;
  }

  /* 1. English vs Mandarin Bookends ('bookends') */
  const bkCmp = zhCompare(d.fg,
    { title: 'ENGLISH (1 CONNECTOR ONLY)', body: '✗ “Because it rained, so we stayed.”\n✗ “Although hard, but fun.”\n\nEnglish bans double connectors!' },
    { title: 'MANDARIN (PAIRED BOOKENDS!)', body: '✓ **因为…，所以…** (because… so)\n✓ **虽然…，但是…** (although… but)\n\nPairs give **acoustic symmetry** across homophones!' },
    { w: 736 });

  /* 2. Bridge 1: 因为…所以… ('yinwei') */
  const bYin = makeBridge(d.fg,
    'PAIR 1 · CAUSE ⇒ RESULT: 因为…，所以…',
    '因为 (yīnwèi) + Cause，', '因为外面下大雨，', '⇒',
    '所以 (suǒyǐ) + Result。', '所以我们待在家。',
    '**因为**今天我发烧了，**所以**我去看医生。',
    'Shared subject: **因为我生病了…** OR **我因为生病了…** (both ✓!)',
    ZH.crimson, ZH.good);

  /* 3. Bridge 2: 虽然…但是/可是… ('suiran') */
  const bSui = makeBridge(d.fg,
    'PAIR 2 · CONCESSION ⇌ CONTRAST: 虽然…，但是…',
    '虽然 (suīrán) + Fact，', '虽然榴莲很贵，', '⇌',
    '但是 / 可是 + Contrast。', '但是爸爸很喜欢吃。',
    '**虽然**汉字很难写，**但是**非常有意思。',
    'Concession = admitting one side first. NEVER drop **但是 / 可是**!',
    ZH.gold, ZH.sky);

  /* 4. Worked Hawker Merge ('worked') */
  const wrkG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, wrkG);
  T(wrkG, 0, -182, 'WORKED HAWKER-CENTRE MERGE', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -140, width: 644, height: 96, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: ZH.sky, 'stroke-width': 2.5 }, wrkG);
  T(wrkG, 0, -102, 'Two ideas:  “This hawker centre is small.”  +  “Chicken rice is delicious.”', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(wrkG, 0, -64, 'Step 1: Add **虽然** to Clause 1, immediately write **，但是**!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  const wAns = G(wrkG);
  E('rect', { x: -322, y: -14, width: 644, height: 146, rx: 16, fill: 'rgba(86,214,155,0.16)', stroke: ZH.good, 'stroke-width': 3.5 }, wAns);
  T(wAns, 0, 38, '**虽然**这个小贩中心很小，**但是**鸡饭很好吃。', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(wAns, 0, 78, 'Suīrán zhège xiǎofàn zhōngxīn hěn xiǎo, dànshì jīfàn hěn hǎochī.', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  T(wAns, 0, 110, 'Bookend Check: both chopsticks locked in place!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(wrkG, 0, 182, 'Remember: a lone 虽然 without 但是 sounds unfinished in Mandarin!', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 5. Bridge 3: 如果/要是…，Subject + 就 + Verb ('ruguo') */
  const bRug = makeBridge(d.fg,
    'PAIR 3 · CONDITION → CONSEQUENCE: 如果…，就…',
    '如果 / 要是 (if) + Cond，', '如果明天晴天，', '→',
    'Subject + 就 + Verb！', '我们就去圣淘沙。',
    '**如果**明天不下雨，我们**就**去东海岸公园！',
    'rúguǒ / yàoshi… jiù… — Singapore tropical weather contingency plans!',
    ZH.jade, ZH.lilac);

  /* 6. 就 Adverb Pinning Trap ('jiutrap') */
  const jiuG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.crimson, 'stroke-width': 4 }, jiuG);
  T(jiuG, 0, -182, 'WATCH SUBJECT PLACEMENT WITH 就 (jiù)!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(jiuG, 0, -144, '所以 & 但是 are conjunctions (before Subject) — 就 is an ADVERB (after Subject)!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Wrong slot
  E('rect', { x: -322, y: -116, width: 644, height: 96, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, jiuG);
  T(jiuG, 0, -76, '✗ 如果明天下雨，**就我们**不去公园。', { size: 28, weight: 800, anchor: 'middle', fill: '#FECDD3', boldFill: '#EF4444' });
  T(jiuG, 0, -40, 'WRONG — adverb 就 shoved in front of the subject!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Animated sliding track showing 就 pinning between Subject and Verb!
  E('rect', { x: -322, y: 12, width: 644, height: 176, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: ZH.good, 'stroke-width': 3.5 }, jiuG);
  T(jiuG, 0, 48, '✓ PIN 就 RIGHT BETWEEN SUBJECT AND VERB (S-A-V GLUE!):', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  // 3 tiles: 我们 | 就 (sliding) | 不去公园
  const tSub = chip(jiuG, '我们 (Subject)', { size: 22, fill: '#1C2A4A', stroke: ZH.sky, sw: 3, color: '#FFFFFF' });
  tr(tSub, -182, 106);
  const tVrb = chip(jiuG, '不去公园 (Verb)', { size: 22, fill: '#1C2A4A', stroke: ZH.good, sw: 3, color: '#FFFFFF' });
  tr(tVrb, 178, 106);
  const jiuPin = chip(jiuG, '就', { size: 28, fill: '#B45309', stroke: '#FFE45C', sw: 3.5, color: '#FFFFFF' });
  tr(jiuPin, 0, 106);
  T(jiuG, 0, 166, '✓ **如果明天下雨，我们就不去公园。** (Like 也 and 都!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  const jiuStamp = zhStamp(d.fg, 'NO 就 + SUBJECT!', '#EF4444');

  /* 7. Worked Movie Condition Check + Chopsticks ('check') */
  const chkG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, chkG);
  T(chkG, 0, -182, 'WORKED CHECK & CHOPSTICKS HOOK', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -138, width: 644, height: 132, rx: 16, fill: 'rgba(86,214,155,0.16)', stroke: ZH.good, 'stroke-width': 3.5 }, chkG);
  T(chkG, 0, -100, '“If you are free tomorrow, we will go watch a film.”', { size: 19, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  T(chkG, 0, -56, '**如果你明天有空，我们就去看电影。**', { size: 29, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(chkG, 0, -22, 'Rúguǒ nǐ míngtiān yǒu kòng, wǒmen jiù qù kàn diànyǐng.', { size: 17.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  // Golden chopsticks visual
  const chopG = G(chkG); tr(chopG, 0, 104);
  E('rect', { x: -322, y: -82, width: 644, height: 168, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: ZH.gold, 'stroke-width': 3 }, chopG);
  // Two diagonal gold chopsticks icon on left
  E('line', { x1: -288, y1: -44, x2: -196, y2: 44, stroke: '#F5B731', 'stroke-width': 8, 'stroke-linecap': 'round' }, chopG);
  E('line', { x1: -264, y1: -56, x2: -172, y2: 32, stroke: '#FFE45C', 'stroke-width': 8, 'stroke-linecap': 'round' }, chopG);
  T(chopG, 48, -32, 'CHOPSTICKS COME IN PAIRS!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(chopG, 48, 8, '**因为 + 所以**   ·   **虽然 + 但是**   ·   **如果 + 就**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(chopG, 48, 46, 'You can’t pick up dumplings with one chopstick!', { size: 18, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* Shots */
  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('yinwei') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('suiran') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('ruguo') - 0.05, { set: 'room', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('jiutrap') - 0.05, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'annoyed' } } })
    .shot(at('check') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(bkCmp, at('bookends') + 0.06, end('bookends') + 0.2, 775, 375);
  d.pop(bYin, at('yinwei') + 0.06, end('yinwei') + 0.2, 775, 385);
  d.pop(bSui, at('suiran') + 0.06, end('suiran') + 0.2, 775, 385);
  d.pop(wrkG, at('worked') + 0.06, end('worked') + 0.2, 775, 385);
  d.pop(bRug, at('ruguo') + 0.06, end('ruguo') + 0.2, 775, 385);
  d.pop(jiuG, at('jiutrap') + 0.06, end('jiutrap') + 0.2, 775, 385);
  d.pop(chkG, at('check') + 0.06, end('check') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    bYin.setArch(P(t, mid('yinwei', 0.14), 0.55, easeOut));
    bSui.setArch(P(t, mid('suiran', 0.14), 0.55, easeOut));
    bRug.setArch(P(t, mid('ruguo', 0.14), 0.55, easeOut));
    op(wAns, P(t, mid('worked', 0.30), 0.30, pop));

    // Slide 就 pin from wrong left position into the centre S-A-V slot
    const pJiu = P(t, mid('jiutrap', 0.34), 0.55, easeOut);
    tr(jiuPin, lerp(-280, -4, pJiu), 106);

    const stOn = t >= mid('jiutrap', 0.65) && t <= end('jiutrap') + 0.2;
    op(jiuStamp, stOn ? 1 : 0);
    if (stOn) { tr(jiuStamp, 975, 148, 0.66); jiuStamp.set(P(t, mid('jiutrap', 0.65), 0.36, linear)); }
    op(chopG, P(t, mid('check', 0.45), 0.30, pop));
  };
});
