/* Scene 1: Parts of the body: 身体部位 (body).
   Showpieces:
   1. 月 = 肉 (Flesh Radical) Discovery Reveal across 脸, 脖子, 肚子, 腿, 脚
   2. Custom SVG Labelled Body-Parts Diagram (head-to-toe) illuminating Head & Face first ('head'),
      then Torso & Limbs ('limbs') with dashed pointers & radical clues (目 / 口 / 月)
   3. Neutral-Tone Body Nouns board, Measure Word Match Table (双 / 只 / 张 / 颗 / 条 + 两),
      Topic-Comment Feature card (ZERO 是), Puppy Worked Example, and 3-Radical X-Ray Cheat Sheet. */
scene('body', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('laoshi'); d.who('bao'); d.who('chloe'); d.who('tone'); d.who('brush');

  /* 1. Flesh Radical Discovery: 月 = 肉 ('flesh') */
  const flG = G(d.fg);
  E('rect', { x: -355, y: -238, width: 710, height: 476, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, flG);
  T(flG, 0, -190, 'PLOT TWIST:  月 ON BODY WORDS = 肉 (FLESH)!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const flWords = [
    ['脸', 'liǎn', 'face'],
    ['脖子', 'bózi', 'neck'],
    ['肚子', 'dùzi', 'tummy'],
    ['腿', 'tuǐ', 'leg'],
    ['脚', 'jiǎo', 'foot'],
  ].map(([hz, py, en], i) => {
    const bx = -256 + i * 128;
    const b = G(flG); tr(b, bx, -84);
    E('rect', { x: -58, y: -62, width: 116, height: 124, rx: 16, fill: '#1C2A4A', stroke: ZH.crimson, 'stroke-width': 3 }, b);
    T(b, 0, -12, hz, { size: hz.length > 1 ? 30 : 40, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 22, py, { size: 18, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
    T(b, 0, 46, en, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return b;
  });

  // Evolution strip: 肉 (meat/flesh) -> 月 (ròuyuèpáng)
  const evo = G(flG); tr(evo, 0, 96);
  E('rect', { x: -324, y: -88, width: 648, height: 176, rx: 16, fill: 'rgba(232,93,117,0.15)', stroke: ZH.crimson, 'stroke-width': 3 }, evo);
  T(evo, -210, -26, '肉 (ròu)', { size: 34, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(evo, -210, 10, 'flesh / meat', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const evoArr = arrow(evo, -108, -14, -22, -14, { color: ZH.gold, width: 6, head: 16 });
  T(evo, 148, -26, '月 (ròuyuèpáng)', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(evo, 148, 10, 'Compressed left-side FLESH RADICAL!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(evo, 0, 62, 'NOT the moon! Spot **月** on the left → almost always a body part!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 2. Showpiece: Custom SVG Labelled Body-Parts Diagram ('head' & 'limbs') */
  const bodyG = G(d.fg);
  E('rect', { x: -362, y: -246, width: 724, height: 492, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, bodyG);
  const diagTitle = T(bodyG, 0, -204, '身体部位 · HEAD-TO-TOE BODY DIAGRAM', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Stylized friendly human silhouette in centre (x = 0)
  const fig = G(bodyG); tr(fig, 0, 12);
  // Head
  E('circle', { cx: 0, cy: -136, r: 38, fill: '#FDE68A', stroke: '#D97706', 'stroke-width': 3.5 }, fig);
  // Hair cap
  E('path', { d: 'M-36,-144 Q-36,-178 0,-180 Q36,-178 36,-144 Q16,-162 0,-160 Q-16,-162 -36,-144 Z', fill: '#1E293B' }, fig);
  // Eyes, ears, nose, mouth
  E('circle', { cx: -13, cy: -140, r: 4, fill: '#1E293B' }, fig);
  E('circle', { cx: 13, cy: -140, r: 4, fill: '#1E293B' }, fig);
  E('ellipse', { cx: -39, cy: -136, rx: 5, ry: 9, fill: '#FDE68A', stroke: '#D97706', 'stroke-width': 2.5 }, fig);
  E('ellipse', { cx: 39, cy: -136, rx: 5, ry: 9, fill: '#FDE68A', stroke: '#D97706', 'stroke-width': 2.5 }, fig);
  E('line', { x1: 0, y1: -136, x2: 0, y2: -127, stroke: '#B45309', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, fig);
  E('path', { d: 'M-11,-118 Q0,-109 11,-118', fill: 'none', stroke: '#DC2626', 'stroke-width': 3, 'stroke-linecap': 'round' }, fig);
  // Neck / Throat
  E('rect', { x: -12, y: -98, width: 24, height: 22, rx: 6, fill: '#FDE68A', stroke: '#D97706', 'stroke-width': 2.5 }, fig);
  // Torso (tummy highlight)
  E('rect', { x: -38, y: -76, width: 76, height: 118, rx: 22, fill: '#0F766E', stroke: '#5EEAD4', 'stroke-width': 3 }, fig);
  E('ellipse', { cx: 0, cy: 4, rx: 22, ry: 20, fill: 'rgba(255,228,92,0.22)', stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, fig);
  // Arms & hands
  E('line', { x1: -38, y1: -56, x2: -84, y2: 14, stroke: '#5EEAD4', 'stroke-width': 12, 'stroke-linecap': 'round' }, fig);
  E('line', { x1: 38, y1: -56, x2: 84, y2: 14, stroke: '#5EEAD4', 'stroke-width': 12, 'stroke-linecap': 'round' }, fig);
  E('circle', { cx: -86, cy: 18, r: 10, fill: '#FDE68A', stroke: '#D97706', 'stroke-width': 2.5 }, fig);
  E('circle', { cx: 86, cy: 18, r: 10, fill: '#FDE68A', stroke: '#D97706', 'stroke-width': 2.5 }, fig);
  // Legs & knees & feet
  E('line', { x1: -18, y1: 42, x2: -26, y2: 158, stroke: '#38BDF8', 'stroke-width': 14, 'stroke-linecap': 'round' }, fig);
  E('line', { x1: 18, y1: 42, x2: 26, y2: 158, stroke: '#38BDF8', 'stroke-width': 14, 'stroke-linecap': 'round' }, fig);
  E('ellipse', { cx: -32, cy: 168, rx: 18, ry: 9, fill: '#F59E0B', stroke: '#78350F', 'stroke-width': 2.5 }, fig);
  E('ellipse', { cx: 32, cy: 168, rx: 18, ry: 9, fill: '#F59E0B', stroke: '#78350F', 'stroke-width': 2.5 }, fig);

  const mkCall = (x, y, px, py, tx, ty, w, hz, sub, col) => {
    const cg = G(bodyG);
    E('line', { x1: px, y1: py, x2: tx, y2: ty, stroke: col, 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, cg);
    E('circle', { cx: tx, cy: ty, r: 4.5, fill: col }, cg);
    E('rect', { x: x - w / 2, y: y - 28, width: w, height: 56, rx: 11, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.8 }, cg);
    T(cg, x, y - 2, hz, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(cg, x, y + 20, sub, { size: 14, weight: 700, anchor: 'middle', fill: col, font: FB });
    return cg;
  };

  // Head & Face callouts (6 boxes: 3 left, 3 right — upper half)
  const headCalls = [
    mkCall(-232, -148, -120, -148, -28, -148, 224, '头 tóu · 头发 tóufa', 'head & hair', ZH.gold),
    mkCall(-232, -80,  -120, -80,  -41, -124, 224, '耳朵 ěrduo · 鼻子 bízi', 'ears & nose', ZH.sky),
    mkCall(-232, -12,  -120, -12,  -14, -76,  224, '嗓子 / 喉咙 (SG!)', 'sǎngzi / hóulóng · throat 口', ZH.crimson),
    mkCall(232,  -148, 120,  -148, 18,  -128, 224, '眼睛 yǎnjing (目 eye)', 'eye radical 目', ZH.gold),
    mkCall(232,  -80,  120,  -80,  14,  -106, 224, '嘴 zuǐ · 牙 yáchǐ', 'mouth 口 & teeth', ZH.crimson),
    mkCall(232,  -12,  120,  -12,  34,  -132, 224, '脸 liǎn (月 flesh)', 'face · 一张脸', ZH.lilac),
  ];

  // Limbs & Torso callouts (4 boxes: 2 left, 2 right — lower half)
  const limbCalls = [
    mkCall(-232, 68,  -120, 68,  -86, 30,  224, '手 shǒu · 手臂 · 手指', 'hand, arm & finger · 一双手', ZH.jade),
    mkCall(-232, 148, -120, 148, -25, 118, 224, '腿 tuǐ · 膝盖 (月!)', 'leg & knee · 两条腿', ZH.sky),
    mkCall(232,  68,  120,  68,  22,  16,  224, '肚子 dùzi · 胃 · 背', 'tummy 月, stomach & back', ZH.gold),
    mkCall(232,  148, 120,  148, 36,  178, 224, '脚 jiǎo (月 flesh)', 'foot · 一双脚 · 脖子/肩膀', ZH.good),
  ];

  T(bodyG, 0, 226, '身体 (shēntǐ) = physical body AND overall health!', { size: 19, weight: 800, anchor: 'middle', fill: '#A7F3D0', font: FB });

  /* 3. Neutral Tone Ear Check ('neutral') */
  const neuG = G(d.fg);
  E('rect', { x: -350, y: -232, width: 700, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.crimson, 'stroke-width': 4 }, neuG);
  T(neuG, 0, -184, 'NEUTRAL TONE: LIGHT, SHORT 2ND SYLLABLE', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const neuPills = [
    ['头发', 'tóu · fa', 'hair'],
    ['眼睛', 'yǎn · jing', 'eyes'],
    ['耳朵', 'ěr · duo', 'ears'],
    ['鼻子', 'bí · zi', 'nose'],
    ['嘴巴', 'zuǐ · ba', 'mouth'],
    ['嗓子', 'sǎng · zi', 'throat'],
    ['肚子', 'dù · zi', 'tummy'],
  ].map(([hz, py, en], i) => {
    const colIdx = i % 2, rowIdx = Math.floor(i / 2);
    const cx = i === 6 ? 0 : (colIdx === 0 ? -162 : 162);
    const cy = -110 + rowIdx * 82;
    const p = G(neuG); tr(p, cx, cy);
    E('rect', { x: -150, y: -32, width: 300, height: 64, rx: 14, fill: '#1C2A4A', stroke: ZH.crimson, 'stroke-width': 2.8 }, p);
    T(p, -132, 8, hz, { size: 28, weight: 800, fill: '#FFFFFF' });
    T(p, -26, 6, py, { size: 20, weight: 800, fill: '#FFE45C', font: FB });
    T(p, 134, 6, en, { size: 17, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
    return p;
  });
  T(neuG, 0, 200, 'Drop the stress on the second syllable — short and effortless!', { size: 19, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });

  /* 4. Measure Word Match Board ('measure') */
  const mwG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.lilac, 'stroke-width': 4 }, mwG);
  T(mwG, 0, -188, 'BODY-PART MEASURE WORDS (CLASSIFIERS)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mwRows = [
    ['双 shuāng', 'a pair of', '一双眼睛 / 一双手 / 一双脚', ZH.gold],
    ['只 zhī', 'one of a pair', '一只眼睛 / 一只手 / 两只耳朵', ZH.sky],
    ['张 zhāng', 'flat / wide', '一张脸 / 一张嘴', ZH.jade],
    ['颗 kē', 'small round', '一颗牙 (one pearly tooth)', ZH.crimson],
    ['条 tiáo', 'long & flexible', '两条腿  (ALWAYS 两, NEVER 二!)', ZH.good],
  ].map(([mw, use, ex, col], i) => {
    const r = G(mwG); tr(r, 0, -124 + i * 74);
    E('rect', { x: -324, y: -30, width: 648, height: 62, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.8 }, r);
    E('rect', { x: -310, y: -22, width: 144, height: 44, rx: 9, fill: col }, r);
    T(r, -238, 7, mw, { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, -150, 7, use, { size: 17, weight: 700, fill: '#CBD5E1', font: FB });
    T(r, 310, 7, ex, { size: 19, weight: 800, anchor: 'end', fill: '#FFFFFF' });
    return r;
  });

  /* 5. Describing Features Without 是 ('features') */
  const featCard = zhHanziCard(d.fg, '妹妹的眼睛很大，头发很长。', 'Mèimei de yǎnjing hěn dà, tóufa hěn cháng.', 'Topic-Comment: My little sister’s eyes are big, hair is long — ZERO 是!', { w: 715, h: 255, hanziSize: 40, pinyinSize: 23, enSize: 21, tab: 'TOPIC-COMMENT · NO 是!', tabCol: '#0F766E', stroke: ZH.jade });

  /* 6. Worked Example: Puppy ('worked') */
  const workCard = zhCard(d.fg,
    '**WORKED EXAMPLE — MY PUPPY**\n“My puppy has two big ears and four short legs.”\n**我的小狗有两只大耳朵和四条短腿。**\nWǒ de xiǎogǒu yǒu liǎng zhī dà ěrduo hé sì tiáo duǎn tuǐ.\nQuick check: two legs = **两条腿** (liǎng tiáo tuǐ)!',
    { w: 710, size: 24, tab: 'WORKED EXAMPLE', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

  /* 7. 3-Radical Reading X-Ray ('xray') */
  const xrG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, xrG);
  T(xrG, 0, -180, 'RADICAL X-RAY: DECODE MEDICAL WORDS ON SIGHT', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const xrRows = [
    ['月', 'FLESH / ORGANS', '脸 (face) · 脖子 (neck) · 肚子 (tummy) · 腿 (leg) · 脚 (foot)', ZH.crimson],
    ['目', 'EYES / VISION', '眼睛 (yǎnjing, eyes) · 睡 (sleep)', ZH.gold],
    ['口', 'MOUTH / THROAT', '嘴 (mouth) · 嗓子 / 喉咙 (throat) · 咳嗽 (cough)', ZH.sky],
  ].map(([rad, name, ex, col], i) => {
    const r = G(xrG); tr(r, 0, -80 + i * 114);
    E('rect', { x: -324, y: -44, width: 648, height: 92, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    E('rect', { x: -306, y: -32, width: 72, height: 64, rx: 12, fill: col }, r);
    T(r, -270, 14, rad, { size: 42, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, -214, -6, name, { size: 22, weight: 800, fill: col });
    T(r, -214, 24, ex, { size: 18, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* Shots */
  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('head') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('limbs') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('neutral') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('measure') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('features') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('xray') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(flG, at('flesh') + 0.06, end('flesh') + 0.2, 775, 385);
  d.pop(bodyG, at('head') + 0.06, end('limbs') + 0.2, 778, 385);
  d.pop(neuG, at('neutral') + 0.06, end('neutral') + 0.2, 780, 385);
  d.pop(mwG, at('measure') + 0.06, end('measure') + 0.2, 775, 385);
  d.pop(featCard, at('features') + 0.06, end('features') + 0.2, 775, 370);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.2, 775, 370);
  d.pop(xrG, at('xray') + 0.06, end('xray') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    flWords.forEach((b, i) => op(b, P(t, mid('flesh', 0.04 + i * 0.08), 0.24, pop)));
    op(evo, P(t, mid('flesh', 0.44), 0.3, pop));
    evoArr.set(P(t, mid('flesh', 0.52), 0.4, easeOut));

    // Head-to-toe progressive reveal across 'head' then 'limbs'
    headCalls.forEach((c, i) => op(c, P(t, mid('head', 0.06 + i * 0.13), 0.24, pop)));
    limbCalls.forEach((c, i) => op(c, P(t, mid('limbs', 0.06 + i * 0.18), 0.24, pop)));
    if (t >= at('limbs') - 0.05) setText(diagTitle, '身体部位 · TORSO, ARMS, LEGS & FEET');
    else setText(diagTitle, '身体部位 · HEAD & FACIAL FEATURES');

    neuPills.forEach((p, i) => op(p, P(t, mid('neutral', 0.08 + i * 0.10), 0.22, pop)));
    mwRows.forEach((r, i) => op(r, P(t, mid('measure', 0.06 + i * 0.14), 0.24, pop)));
    xrRows.forEach((r, i) => op(r, P(t, mid('xray', 0.08 + i * 0.22), 0.26, pop)));
  };
});
