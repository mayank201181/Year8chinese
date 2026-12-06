/* Scene 1: Fruits, radicals & taste descriptions (fruits).
   Showpiece: Botanical Radical Fruit Baskets (艹 herb/berry/vine top vs 木 woody tree left,
   with drawn SVG fruit badges), Shape & Container Classifier Rack, Taste & Freshness Clues
   (鲜=鱼+羊, 甜=舌+甘), Stative Adjective No-是 Comparison, Why 很 Neutralises Comparison,
   又…又… Pattern Builder, Worked Examples, and Silk Road 西瓜 vs 木瓜! */
scene('fruits', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('brush'); d.who('bao'); d.who('tone'); d.who('chloe');

  /* 1. Showpiece: Botanical Radical Fruit Baskets ('radicals') */
  const radG = G(d.fg);
  E('rect', { x: -358, y: -235, width: 716, height: 470, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, radG);
  T(radG, 0, -188, '水果 (shuǐguǒ · ‘water-fruit’) — RADICAL BOTANY!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left Basket: 艹 Plant / Vine Top
  const bLeft = G(radG); tr(bLeft, -172, 26);
  E('rect', { x: -162, y: -175, width: 324, height: 356, rx: 18, fill: '#122B22', stroke: '#34D399', 'stroke-width': 3.5 }, bLeft);
  T(bLeft, 0, -132, '艹  PLANT / VINE TOP', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Cute SVG strawberry & grapes badge
  const berry = G(bLeft); tr(berry, -55, -76);
  E('path', { d: 'M0,-24 C18,-24 24,-4 14,16 C8,28 -8,28 -14,16 C-24,-4 -18,-24 0,-24 Z', fill: '#F43F5E', stroke: '#881337', 'stroke-width': 2.5 }, berry);
  E('path', { d: 'M-12,-22 L0,-30 L12,-22 L0,-16 Z', fill: '#22C55E' }, berry);
  [[-6, -4], [6, -2], [0, 8], [-5, 14], [5, 13]].forEach(([sx, sy]) => E('circle', { cx: sx, cy: sy, r: 2, fill: '#FDE68A' }, berry));
  const grape = G(bLeft); tr(grape, 55, -76);
  E('path', { d: 'M0,-28 Q6,-18 0,-12', fill: 'none', stroke: '#22C55E', 'stroke-width': 4, 'stroke-linecap': 'round' }, grape);
  [[-12, -8], [0, -8], [12, -8], [-6, 4], [6, 4], [0, 16]].forEach(([gx, gy]) => E('circle', { cx: gx, cy: gy, r: 8, fill: '#A855F7', stroke: '#581C87', 'stroke-width': 2 }, grape));

  const leftItems = [
    ['苹果', 'píngguǒ', 'apple'],
    ['草莓', 'cǎoméi', 'strawberry'],
    ['葡萄', 'pútao', 'grape'],
    ['芒果', 'mángguǒ', 'mango'],
  ];
  leftItems.forEach(([hz, py, en], i) => {
    const yy = -12 + i * 44;
    T(bLeft, -140, yy, hz, { size: 25, weight: 800, fill: '#FFFFFF' });
    T(bLeft, -68, yy, py, { size: 17, weight: 700, fill: '#A7F3D0', font: FB });
    T(bLeft, 140, yy, en, { size: 17, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  });

  // Right Basket: 木 Woody Tree Left
  const bRight = G(radG); tr(bRight, 172, 26);
  E('rect', { x: -162, y: -175, width: 324, height: 356, rx: 18, fill: '#2B1F11', stroke: '#FBBF24', 'stroke-width': 3.5 }, bRight);
  T(bRight, 0, -132, '木  TREE RADICAL LEFT', { size: 22, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  // Cute SVG orange & spiky durian badge
  const org = G(bRight); tr(org, -55, -76);
  E('circle', { r: 22, fill: '#F97316', stroke: '#9A3412', 'stroke-width': 2.5 }, org);
  E('path', { d: 'M0,-22 Q12,-34 18,-22 Q8,-18 0,-22 Z', fill: '#22C55E' }, org);
  const dur = G(bRight); tr(dur, 55, -76);
  let spD = '';
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU, r = i % 2 === 0 ? 25 : 18;
    spD += (i === 0 ? 'M' : 'L') + (Math.cos(a) * r).toFixed(1) + ',' + (Math.sin(a) * r).toFixed(1);
  }
  E('path', { d: spD + 'Z', fill: '#84CC16', stroke: '#3F6212', 'stroke-width': 2.5 }, dur);
  E('circle', { r: 10, fill: '#FDE047', opacity: 0.7 }, dur);

  const rightItems = [
    ['橙子', 'chéngzi', 'orange'],
    ['桃子', 'táozi', 'peach'],
    ['木瓜', 'mùguā', 'papaya'],
    ['榴莲', 'liúlián', 'durian'],
  ];
  rightItems.forEach(([hz, py, en], i) => {
    const yy = -12 + i * 44;
    T(bRight, -140, yy, hz, { size: 25, weight: 800, fill: '#FFFFFF' });
    T(bRight, -68, yy, py, { size: 17, weight: 700, fill: '#FDE68A', font: FB });
    T(bRight, 140, yy, en, { size: 17, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  });

  /* 2. Fruit Shape & Container Classifiers ('vocab') */
  const clsG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.lilac, 'stroke-width': 4 }, clsG);
  T(clsG, 0, -184, 'ESSENTIAL FRUIT CLASSIFIERS (MEASURE WORDS)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cRows = [
    ['一根 / 一串香蕉', 'yì gēn / yí chuàn xiāngjiāo', '1 banana / 1 bunch', '#FBBF24'],
    ['一个 / 一块西瓜', 'yí gè / yí kuài xīguā', '1 whole / 1 slice', '#FB7185'],
    ['一盒 / 一颗草莓', 'yì hé / yì kē cǎoméi', '1 punnet / 1 berry', '#34D399'],
    ['一串葡萄 · 一个苹果/橙子/芒果', 'yí chuàn pútao · yí gè…', 'bunch · whole fruit', '#38BDF8'],
    ['一个 / 一盒榴莲 + 山竹', 'liúlián (King) & shānzhú (Queen)', 'SG durian & mangosteen!', '#A78BFA'],
  ].map(([hz, py, en, col], i) => {
    const r = G(clsG); tr(r, 0, -120 + i * 74);
    E('rect', { x: -324, y: -29, width: 648, height: 60, rx: 13, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, -304, -3, hz, { size: 22, weight: 800, fill: '#FFFFFF' });
    T(r, -304, 21, py, { size: 16, weight: 700, fill: col, font: FB });
    T(r, 306, 7, en, { size: 18, weight: 700, anchor: 'end', fill: '#E2E8F0', font: FB });
    return r;
  });

  /* 3. Taste & Freshness Clues ('taste') */
  const tasteG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, tasteG);
  T(tasteG, 0, -184, 'DESCRIBING TASTE, FRESHNESS & TEXTURE', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tCards = [
    ['新鲜', 'xīnxiān · fresh', '鲜 = 鱼 (fish) + 羊 (lamb)!', ZH.good],
    ['甜', 'tián · sweet', '甜 = 舌 (tongue) + 甘 (sweet)!', ZH.gold],
    ['酸', 'suān · sour / tangy', '柠檬有点儿酸 (lemons)', ZH.crimson],
    ['好吃', 'hǎochī · delicious', 'For solid food!', ZH.sky],
    ['多汁', 'duōzhī · juicy', 'Full of fruit juice!', ZH.jade],
    ['香', 'xiāng · fragrant', 'Mangoes & durians!', ZH.lilac],
  ].map(([hz, py, clue, col], i) => {
    const cx = (i % 2 === 0 ? -168 : 168), cy = -94 + Math.floor(i / 2) * 116;
    const c = G(tasteG); tr(c, cx, cy);
    E('rect', { x: -156, y: -48, width: 312, height: 96, rx: 15, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, c);
    T(c, 0, -10, hz, { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(c, 0, 18, py, { size: 17, weight: 700, anchor: 'middle', fill: col, font: FB });
    T(c, 0, 40, clue, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return c;
  });

  /* 4. Stative Verbs: No 是 Before Plain Adjectives ('stative') */
  const statCmp = zhCompare(d.fg,
    { title: '✗ NEVER 是 + ADJ!', body: '**草莓是甜。** ✗\n**这些草莓是很甜。** ✗\n\nNever translate English ‘is / are’ as **是** before an adjective!' },
    { title: '✓ STATIVE ADJECTIVES!', body: '**草莓很甜。** ✓\n**柠檬有点儿酸。** ✓\n\nSubject + **很 / 非常 / 有点儿** + Adj — **ZERO 是**!' },
    { w: 730 });
  const noShiStamp = zhStamp(d.fg, 'NO 是!', '#EF4444');

  /* 5. Why 西瓜很甜 Needs 很 ('henwhy') */
  const henCmp = zhCompare(d.fg,
    { title: 'BARE: 西瓜甜', body: '**西瓜甜** (no **很**)\n\nSounds **comparative**:\n‘Watermelon is **sweeter** [than the other fruit]!’', col: ZH.gold },
    { title: 'NEUTRAL: 西瓜很甜', body: '**西瓜很甜** (with soft **很**)\n\nNeutralises comparison:\nSimple ‘Watermelon is **sweet**.’', col: ZH.good },
    { w: 730 });

  /* 6. 又…又… Dual-Quality Builder ('youyou') */
  const yyWrap = G(d.fg);
  const yyPat = zhPattern(yyWrap, 'BOTH … AND …  (NO 是!)', [
    { role: 'SUBJECT', hanzi: '这盒草莓', pinyin: 'zhè hé cǎoméi', size: 22, col: ZH.sky },
    { role: 'BOTH', hanzi: '又', pinyin: 'yòu', size: 32, col: ZH.gold },
    { role: 'ADJ 1', hanzi: '新鲜', pinyin: 'xīnxiān', size: 26, col: ZH.good },
    { role: 'AND', hanzi: '又', pinyin: 'yòu', size: 32, col: ZH.gold },
    { role: 'ADJ 2', hanzi: '甜！', pinyin: 'tián!', size: 28, col: ZH.crimson },
  ], { w: 735 });
  tr(yyPat, 0, -90);
  const yyEx = G(yyWrap); tr(yyEx, 0, 108);
  E('rect', { x: -367, y: -74, width: 734, height: 152, rx: 18, fill: 'rgba(16,24,44,0.96)', stroke: ZH.jade, 'stroke-width': 3.5 }, yyEx);
  T(yyEx, 0, -32, '这个西瓜**又大又多汁**。  (Both big and juicy!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(yyEx, 0, 12, '这些芒果**又香又甜**！  (Both fragrant and sweet!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(yyEx, 0, 52, 'Pair two positive (or two negative) adjectives cleanly — zero 是!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 7. Worked Examples ('worked') */
  const workG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, workG);
  T(workG, 0, -172, 'WORKED FRUIT TRANSLATIONS', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const w1 = G(workG); tr(w1, 0, -64);
  E('rect', { x: -322, y: -62, width: 644, height: 126, rx: 15, fill: '#1C2A4A', stroke: ZH.good, 'stroke-width': 3 }, w1);
  T(w1, -300, -30, '1. “This bunch of grapes is both fresh and sweet.”', { size: 19, weight: 700, fill: '#A7F3D0', font: FB });
  T(w1, -300, 12, '这串葡萄又新鲜又甜。', { size: 32, weight: 800, fill: '#FFFFFF' });
  T(w1, -300, 46, 'Zhè chuàn pútao yòu xīnxiān yòu tián.  (classifier 串 + 又…又…)', { size: 17, weight: 700, fill: '#CBD5E1', font: FB });
  const w2 = G(workG); tr(w2, 0, 102);
  E('rect', { x: -322, y: -56, width: 644, height: 114, rx: 15, fill: '#1C2A4A', stroke: ZH.gold, 'stroke-width': 3 }, w2);
  T(w2, -300, -24, '2. “Watermelon is very sweet.”', { size: 19, weight: 700, fill: '#FDE68A', font: FB });
  T(w2, -300, 16, '西瓜很甜。  (Xīguā hěn tián.)', { size: 30, weight: 800, fill: '#FFFFFF' });
  T(w2, -300, 44, 'Subject + 很 + Adjective — ZERO 是!', { size: 17, weight: 700, fill: '#CBD5E1', font: FB });

  /* 8. Silk Road 西瓜 vs 木瓜 ('silkroad') */
  const guaCmp = zhCompare(d.fg,
    { title: '西瓜 · WESTERN MELON', body: '**西瓜** (xīguā = watermelon)\n\n**西** (west) + **瓜** (melon):\nArrived from Central & Western Asia along the **Silk Road**!', col: ZH.crimson },
    { title: '木瓜 · TREE MELON', body: '**木瓜** (mùguā = papaya)\n\n**木** (tree) + **瓜** (melon):\nTropical fruit hanging straight off a **tree trunk**!', col: ZH.gold },
    { w: 730 });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('vocab') - 0.05, { set: 'room', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('taste') - 0.05, { conf: 'bao', cast: { bao: { x: 255, y: 455, s: 1.02, mood: 'happy' } } })
    .shot(at('stative') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('henwhy') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('youyou') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('silkroad') - 0.05, { conf: 'bao', cast: { bao: { x: 255, y: 455, s: 1.02, mood: 'happy' } } });

  d.pop(radG, at('radicals') + 0.06, end('radicals') + 0.2, 775, 385);
  d.pop(clsG, at('vocab') + 0.06, end('vocab') + 0.2, 775, 385);
  d.pop(tasteG, at('taste') + 0.06, end('taste') + 0.2, 775, 385);
  d.pop(statCmp, at('stative') + 0.06, end('stative') + 0.2, 778, 365);
  d.pop(henCmp, at('henwhy') + 0.06, end('henwhy') + 0.2, 778, 365);
  d.pop(yyWrap, at('youyou') + 0.06, end('youyou') + 0.2, 778, 385);
  d.pop(workG, at('worked') + 0.06, end('worked') + 0.2, 775, 385);
  d.pop(guaCmp, at('silkroad') + 0.06, end('silkroad') + 0.25, 778, 370);

  return t => {
    d.upd(t);
    op(bLeft, P(t, mid('radicals', 0.16), 0.28, pop));
    op(bRight, P(t, mid('radicals', 0.56), 0.28, pop));
    cRows.forEach((r, i) => op(r, P(t, mid('vocab', 0.06 + i * 0.16), 0.24, pop)));
    tCards.forEach((c, i) => op(c, P(t, mid('taste', 0.05 + i * 0.10), 0.22, pop)));
    op(w1, P(t, mid('worked', 0.12), 0.26, pop));
    op(w2, P(t, mid('worked', 0.62), 0.26, pop));

    const stOn = t >= mid('stative', 0.35) && t <= end('stative') + 0.2;
    op(noShiStamp, stOn ? 1 : 0);
    if (stOn) { tr(noShiStamp, 778, 128, 0.82); noShiStamp.set(P(t, mid('stative', 0.35), 0.36, linear)); }
  };
});
