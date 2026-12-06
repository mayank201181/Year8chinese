/* Scene 2: Family members & pets (family).
   Showpieces: Custom SVG Family-Tree Hanzi Tiles (爷爷/奶奶 -> 爸爸/妈妈 -> 哥哥/弟弟/姐姐/妹妹),
   Character Radical Breakdown (家 = 宀+豕, 妹 = 女+未, 妈 = 女+马),
   3-Classifier Showcase (口 family / 个 people / 只 pets + 养),
   Headcount Check with dùnhào 、 + 和我, 没有 vs 不有, 和 noun-only trap, and 他 vs 她. */
scene('family', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('bao'); d.who('laoshi'); d.who('brush'); d.who('chloe');

  /* 1. Showpiece: Custom SVG Family-Tree Hanzi Tiles ('tree') */
  const treeG = G(d.fg);
  E('rect', { x: -358, y: -240, width: 716, height: 480, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, treeG);
  T(treeG, 0, -196, 'MANDARIN FAMILY-TREE HANZI TILES', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Connector lines between tiers
  E('path', { d: 'M-85,-118 H85 M0,-118 V-48 M-145,-48 H145 M0,-48 V48 M-240,48 H240 M-240,48 V78 M-80,48 V78 M80,48 V78 M240,48 V78', fill: 'none', stroke: '#475569', 'stroke-width': 3.5 }, treeG);

  const mkTile = (x, y, w, h, hz, py, en, col) => {
    const g = G(treeG); tr(g, x, y);
    E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -10, hz, { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 14, py, { size: 16, weight: 700, anchor: 'middle', fill: col, font: FB });
    T(g, 0, 35, en, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  };
  const tGP1 = mkTile(-115, -124, 152, 86, '爷爷', 'yéye', 'Dad’s grandpa', ZH.lilac);
  const tGP2 = mkTile(115, -124, 152, 86, '奶奶', 'nǎinai', 'Dad’s grandma', ZH.lilac);
  const tDad = mkTile(-145, -12, 162, 86, '爸爸', 'bàba', 'Dad', ZH.sky);
  const tMum = mkTile(145, -12, 162, 86, '妈妈', 'māma', 'Mum', ZH.crimson);
  const tBro1 = mkTile(-240, 122, 144, 90, '哥哥', 'gēge', 'Older bro', ZH.jade);
  const tBro2 = mkTile(-80, 122, 144, 90, '弟弟', 'dìdi', 'Younger bro', ZH.jade);
  const tSis1 = mkTile(80, 122, 144, 90, '姐姐', 'jiějie', 'Older sis', ZH.gold);
  const tSis2 = mkTile(240, 122, 144, 90, '妹妹', 'mèimei', 'Younger sis', ZH.gold);
  T(treeG, 0, 206, 'Tip: The second syllable is a light neutral tone! (bàba, gēge, mèimei)', { size: 19, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* 2. Character Radical Breakdown ('radicals') */
  const radG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, radG);
  T(radG, 0, -182, '3 UNFORGETTABLE CHARACTER CLUES', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rRows = [
    ['家', 'jiā', 'Roof 宀  +  Pig 豕  =  Settled family HOME!', ZH.gold],
    ['妹', 'mèi', 'Female 女  +  未 (not yet grown)  =  Younger sister!', ZH.crimson],
    ['妈', 'mā', 'Female 女  +  马 (mǎ sound)  =  Phono-semantic compound!', ZH.sky],
  ].map(([hz, py, desc, col], i) => {
    const r = G(radG); tr(r, 0, -96 + i * 116);
    E('rect', { x: -322, y: -46, width: 644, height: 92, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -270, 10, hz, { size: 52, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(r, -206, -12, py, { size: 24, weight: 800, fill: col, font: FB });
    T(r, -206, 22, desc, { size: 20, weight: 700, fill: '#E2E8F0', font: FB });
    return r;
  });

  /* 3. Three Classifiers: 口 vs 个 vs 只 ('classifiers') */
  const clsG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.lilac, 'stroke-width': 4 }, clsG);
  T(clsG, 0, -188, 'MEASURE WORDS (CLASSIFIERS): NUMBER + MW + NOUN', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const clsData = [
    [-225, '口', 'kǒu', 'TOTAL FAMILY', '我家有五口人', '一口人 (yì kǒu)', ZH.gold],
    [0,    '个', 'gè',  'INDIVIDUALS',  '一个哥哥', '两个妹妹', ZH.sky],
    [225,  '只', 'zhī', 'PETS (+ 养)',   '养了两只猫', '和一只狗', ZH.good],
  ];
  const clsCols = clsData.map(([x, hz, py, title, ex1, ex2, col]) => {
    const c = G(clsG); tr(c, x, 14);
    E('rect', { x: -104, y: -162, width: 208, height: 326, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3.5 }, c);
    T(c, 0, -124, title, { size: 18, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(c, 0, -48, hz, { size: 62, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(c, 0, -8, py, { size: 24, weight: 700, anchor: 'middle', fill: col, font: FB });
    E('line', { x1: -80, y1: 14, x2: 80, y2: 14, stroke: col, 'stroke-width': 2, opacity: 0.5 }, c);
    T(c, 0, 62, ex1, { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(c, 0, 108, ex2, { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
    return c;
  });

  /* 4. Worked Headcount Check ('headcount') */
  const hcG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, hcG);
  T(hcG, 0, -176, 'HEADCOUNT CHECK + LISTING COMMA (、)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hcG, 0, -110, '我家有四口人：爸爸、妈妈、妹妹和我。', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hcG, 0, -72, 'Wǒ jiā yǒu sì kǒu rén: bàba, māma, mèimei hé wǒ.', { size: 21, weight: 700, anchor: 'middle', fill: ZH.sky, font: FB });
  // 4 numbered headcount badges
  const hcBadges = [
    ['1. 爸爸', 'Dad', -235],
    ['2. 妈妈', 'Mum', -78],
    ['3. 妹妹', 'Sister', 78],
    ['4. 和我!', 'AND ME!', 235],
  ].map(([t1, t2, x], i) => {
    const b = G(hcG); tr(b, x, 14);
    const hi = i === 3;
    E('rect', { x: -70, y: -38, width: 140, height: 76, rx: 14, fill: hi ? 'rgba(86,214,155,0.22)' : '#1C2A4A', stroke: hi ? ZH.good : ZH.gold, 'stroke-width': hi ? 3.5 : 2.5 }, b);
    T(b, 0, -4, t1, { size: 23, weight: 800, anchor: 'middle', fill: hi ? '#56D69B' : '#FFFFFF' });
    T(b, 0, 24, t2, { size: 17, weight: 700, anchor: 'middle', fill: hi ? '#FFE45C' : '#CBD5E1', font: FB });
    return b;
  });
  E('rect', { x: -315, y: 84, width: 630, height: 108, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: ZH.gold, 'stroke-width': 2.5 }, hcG);
  T(hcG, 0, 124, 'Pet sentence:  **我家养了一只狗。**', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(hcG, 0, 162, 'Wǒ jiā yǎng le yì zhī gǒu.  (养 = keep/raise · 只 = pet classifier)', { size: 20, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* 5. 没有 vs 不有 ('meiyou') */
  const myCmp = zhCompare(d.fg,
    { title: '✗ 100% ILLEGAL', body: '**我不有弟弟。** ✗\n\nNever pair **不** with **有**!' },
    { title: '✓ ALWAYS 没有', body: '**我没有弟弟。** ✓\n**我没有哥哥。** ✓\n\n**有** ONLY takes **没** (méi)!' },
    { w: 720 });
  const myStamp = zhStamp(d.fg, 'NEVER 不有!', '#EF4444');

  /* 6. 和 Noun-Only Trap ('hetrap') */
  const heCmp = zhCompare(d.fg,
    { title: '✗ NEVER JOIN CLAUSES', body: '**我有一个哥哥，\n和他十五岁。** ✗\n\n**和** cannot glue two full verb sentences!' },
    { title: '✓ NOUNS ONLY!', body: '**爸爸和妈妈** ✓\n**我有一个哥哥，\n他十五岁。** ✓\nUse a comma, or **也 / 还有**!' },
    { w: 730 });

  /* 7. 他 vs 她 ('pronouns') */
  const proCmp = zhCompare(d.fg,
    { title: '他 (tā) — HE', col: ZH.sky, body: 'Left radical: **亻** (person)\n\nUse for dad, grandpa, older & younger brothers!' },
    { title: '她 (tā) — SHE', col: ZH.crimson, body: 'Left radical: **女** (female)\n\nUse for mum, grandma, older & younger sisters!' },
    { w: 720 });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('radicals') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('classifiers') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('headcount') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('meiyou') - 0.05, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'shock', sweat: 1 } } })
    .shot(at('hetrap') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('pronouns') - 0.05, { conf: 'bao', cast: { bao: { x: 255, y: 455, s: 1.02, mood: 'happy' } } });

  d.pop(treeG, at('tree') + 0.06, end('tree') + 0.2, 775, 385);
  d.pop(radG, at('radicals') + 0.06, end('radicals') + 0.2, 775, 385);
  d.pop(clsG, at('classifiers') + 0.06, end('classifiers') + 0.2, 775, 385);
  d.pop(hcG, at('headcount') + 0.06, end('headcount') + 0.2, 775, 385);
  d.pop(myCmp, at('meiyou') + 0.06, end('meiyou') + 0.2, 780, 340);
  d.pop(heCmp, at('hetrap') + 0.06, end('hetrap') + 0.2, 775, 370);
  d.pop(proCmp, at('pronouns') + 0.06, end('pronouns') + 0.25, 780, 370);

  return t => {
    d.upd(t);
    [tDad, tMum].forEach((el, i) => op(el, P(t, mid('tree', 0.08 + i * 0.08), 0.24, pop)));
    [tBro1, tBro2, tSis1, tSis2].forEach((el, i) => op(el, P(t, mid('tree', 0.26 + i * 0.09), 0.24, pop)));
    [tGP1, tGP2].forEach((el, i) => op(el, P(t, mid('tree', 0.58 + i * 0.08), 0.24, pop)));

    rRows.forEach((r, i) => op(r, P(t, mid('radicals', 0.12 + i * 0.24), 0.28, pop)));
    clsCols.forEach((c, i) => op(c, P(t, mid('classifiers', 0.14 + i * 0.24), 0.28, pop)));
    hcBadges.forEach((b, i) => op(b, P(t, mid('headcount', 0.12 + i * 0.14), 0.24, pop)));

    const stOn = t >= mid('meiyou', 0.45) && t <= end('meiyou') + 0.2;
    op(myStamp, stOn ? 1 : 0);
    if (stOn) { tr(myStamp, 780, 565, 0.92); myStamp.set(P(t, mid('meiyou', 0.45), 0.38, linear)); }
  };
});
