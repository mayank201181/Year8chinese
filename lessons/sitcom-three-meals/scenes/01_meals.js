/* Scene 1: Three meals & staple foods (meals).
   Showpieces: 一日三餐 Meal Grid (早饭/午饭/晚饭 vs 早餐/午餐/晚餐), Between-Meal Card,
   Custom SVG 3-Meal Bento Tray (Breakfast/Lunch/Dinner compartments with vector staples),
   North-Wheat vs South-Rice Geography Card, Food Radical 饣 + Steaming 粥 (弓+米+弓),
   No-'For' Frame Comparison (ban 给!), and Worked Example Pattern (哥哥午饭吃炒饭和饺子). */
scene('meals', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('laoshi'); d.who('bao'); d.who('tone'); d.who('brush'); d.who('chloe');

  /* 1. 一日三餐 Meal Table ('yirisan') */
  const mealG = G(d.fg);
  E('rect', { x: -358, y: -235, width: 716, height: 470, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, mealG);
  T(mealG, 0, -188, '一日三餐 (yī rì sān cān) — THREE DAILY MEALS', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mRows = [
    ['早饭 / 早餐', 'zǎofàn / zǎocān · Breakfast', '我早上七点吃早饭。', ZH.gold],
    ['午饭 / 午餐', 'wǔfàn / wǔcān · Lunch', '我们在学校吃午饭。', ZH.jade],
    ['晚饭 / 晚餐', 'wǎnfàn / wǎncān · Dinner', '妈妈晚上做晚饭。', ZH.crimson],
  ].map(([hz, py, ex, col], i) => {
    const r = G(mealG); tr(r, 0, -110 + i * 96);
    E('rect', { x: -324, y: -38, width: 648, height: 78, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -304, -6, hz, { size: 26, weight: 800, fill: '#FFFFFF' });
    T(r, -304, 24, py, { size: 17, weight: 700, fill: col, font: FB });
    T(r, 304, 10, ex, { size: 22, weight: 800, anchor: 'end', fill: '#F8FAFC' });
    return r;
  });
  const fanNote = G(mealG); tr(fanNote, 0, 174);
  E('rect', { x: -324, y: -34, width: 648, height: 68, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ZH.gold, 'stroke-width': 2.5 }, fanNote);
  T(fanNote, 0, -4, '**饭** (fàn, everyday) = cooked grain/rice → expanded to “meal”!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(fanNote, 0, 24, '**餐** (cān) = slightly more formal / written on restaurant menus', { size: 18, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* 2. Between Meals & Traditional Greeting ('extras') */
  const extG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, extG);
  T(extG, 0, -176, 'BETWEEN-MEAL FAVOURITES & WARM GREETINGS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const extTiles = [
    [-162, -76, '零食', 'língshí', 'snacks', ZH.gold],
    [162,  -76, '快餐', 'kuàicān', 'fast food', ZH.crimson],
    [-162,  36, '甜点', 'tiándiǎn', 'dessert', ZH.lilac],
    [162,   36, '夜宵', 'yèxiāo', 'late-night supper (SG!)', ZH.jade],
  ].map(([x, y, hz, py, en, col]) => {
    const c = G(extG); tr(c, x, y);
    E('rect', { x: -148, y: -44, width: 296, height: 88, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, c);
    T(c, -126, -6, hz, { size: 30, weight: 800, fill: '#FFFFFF' });
    T(c, -126, 26, py, { size: 17, weight: 700, fill: col, font: FB });
    T(c, 130, 8, en, { size: 18, weight: 700, anchor: 'end', fill: '#E2E8F0', font: FB });
    return c;
  });
  E('rect', { x: -312, y: 108, width: 624, height: 92, rx: 16, fill: 'rgba(46,196,182,0.16)', stroke: ZH.jade, 'stroke-width': 3 }, extG);
  T(extG, 0, 144, '**你吃饭了吗？** / **你吃饱了吗？**', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(extG, 0, 178, 'Nǐ chīfàn le ma? — Traditional warm greeting: “How are you doing?”', { size: 18, weight: 700, anchor: 'middle', fill: '#CCFBF1', font: FB });

  /* 3. SHOWPIECE: Custom SVG 3-Meal Bento Tray ('staples') */
  const bentoG = G(d.fg);
  // Outer lacquered bento tray
  E('rect', { x: -362, y: -242, width: 724, height: 484, rx: 26, fill: '#2B1810', stroke: '#D97706', 'stroke-width': 6 }, bentoG);
  E('rect', { x: -346, y: -226, width: 692, height: 452, rx: 18, fill: '#141B2D', stroke: '#78350F', 'stroke-width': 3 }, bentoG);
  T(bentoG, 0, -186, '3-MEAL BENTO TRAY · 主食 (zhǔshí, staples) + 菜 (cài)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Compartment 1 (Top-Left): Breakfast & Western
  const bBox1 = G(bentoG); tr(bBox1, -168, -68);
  E('rect', { x: -162, y: -92, width: 324, height: 184, rx: 16, fill: '#261D12', stroke: ZH.gold, 'stroke-width': 3 }, bBox1);
  T(bBox1, -142, -62, '早饭 07:00 · BREAKFAST', { size: 17, weight: 800, fill: ZH.gold, font: FB });
  // Vector steamed bun (包子) + fried egg (鸡蛋)
  E('path', { d: 'M-112,2 C-114,-28 -90,-42 -68,-42 C-46,-42 -22,-28 -24,2 C-26,18 -46,22 -68,22 C-90,22 -110,18 -112,2 Z', fill: '#FFF7E8', stroke: '#B45309', 'stroke-width': 2.5 }, bBox1);
  E('path', { d: 'M-78,-38 Q-68,-28 -58,-38', fill: 'none', stroke: '#C8B08A', 'stroke-width': 2.5 }, bBox1);
  E('ellipse', { cx: 18, cy: -8, rx: 32, ry: 22, fill: '#FFFFFF', stroke: '#CBD5E1', 'stroke-width': 2 }, bBox1);
  E('circle', { cx: 18, cy: -8, r: 12, fill: '#F59E0B' }, bBox1);
  // Vector bread slice
  E('rect', { x: 74, y: -32, width: 58, height: 50, rx: 10, fill: '#FDE68A', stroke: '#B45309', 'stroke-width': 3 }, bBox1);
  T(bBox1, 0, 50, '面包 · 鸡蛋 · 包子 · 馒头', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bBox1, 0, 76, '三明治 · 汉堡包 · 比萨饼', { size: 18, weight: 700, anchor: 'middle', fill: '#FDE68A' });

  // Compartment 2 (Top-Right): Lunch & Wheat/Noodles
  const bBox2 = G(bentoG); tr(bBox2, 168, -68);
  E('rect', { x: -162, y: -92, width: 324, height: 184, rx: 16, fill: '#0F262C', stroke: ZH.jade, 'stroke-width': 3 }, bBox2);
  T(bBox2, -142, -62, '午饭 12:30 · WHEAT & LUNCH', { size: 17, weight: 800, fill: ZH.jade, font: FB });
  // Vector noodle bowl + chopsticks
  E('path', { d: 'M-118,-10 L-30,-10 C-32,20 -50,28 -74,28 C-98,28 -116,20 -118,-10 Z', fill: '#0D9488', stroke: '#CCFBF1', 'stroke-width': 2.5 }, bBox2);
  E('path', { d: 'M-108,-12 Q-92,-34 -74,-12 Q-56,-34 -40,-12', fill: 'none', stroke: '#FDE68A', 'stroke-width': 4, 'stroke-linecap': 'round' }, bBox2);
  E('line', { x1: -62, y1: -42, x2: -22, y2: -14, stroke: '#D97706', 'stroke-width': 3.5 }, bBox2);
  E('line', { x1: -50, y1: -44, x2: -16, y2: -18, stroke: '#D97706', 'stroke-width': 3.5 }, bBox2);
  // Vector crescent dumpling (饺子)
  E('path', { d: 'M24,14 C32,-26 88,-26 98,14 Q61,24 24,14 Z', fill: '#FEF3C7', stroke: '#B45309', 'stroke-width': 2.5 }, bBox2);
  E('path', { d: 'M36,-4 Q61,-18 86,-4', fill: 'none', stroke: '#D97706', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, bBox2);
  T(bBox2, 0, 50, '面条 · 饺子 · 小笼包', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bBox2, 0, 76, 'miàntiáo · jiǎozi · xiǎolóngbāo', { size: 16, weight: 700, anchor: 'middle', fill: '#99F6E4', font: FB });

  // Compartment 3 (Bottom-Wide): Dinner & Rice Family
  const bBox3 = G(bentoG); tr(bBox3, 0, 124);
  E('rect', { x: -330, y: -84, width: 660, height: 168, rx: 16, fill: '#2A141E', stroke: ZH.crimson, 'stroke-width': 3 }, bBox3);
  T(bBox3, -308, -54, '晚饭 19:00 · RICE FAMILY (米饭 · 炒饭 · 蛋炒饭 · 粥)', { size: 17, weight: 800, fill: '#FDA4AF', font: FB });
  // Vector white rice bowl
  E('path', { d: 'M-278,-12 C-276,-42 -214,-42 -212,-12 Z', fill: '#FFFFFF' }, bBox3);
  E('path', { d: 'M-288,-12 L-202,-12 C-206,24 -222,34 -245,34 C-268,34 -284,24 -288,-12 Z', fill: '#DC2626', stroke: '#FFE45C', 'stroke-width': 2.5 }, bBox3);
  // Text beside rice bowl
  T(bBox3, -176, -10, '**米饭** (mǐfàn, white rice) · **炒饭 / 蛋炒饭** (fried rice)', { size: 18, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(bBox3, -176, 24, '**粥** (zhōu, congee / porridge) — takes **喝粥** or **吃粥**!', { size: 18, weight: 700, fill: '#FECDD3', boldFill: '#56D69B', font: FB });
  T(bBox3, 0, 64, 'Balance staples (**主食**) with accompanying dishes (**菜**)!', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* 4. Geography & Cultural Contrast ('geography') */
  const geoG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, geoG);
  T(geoG, 0, -184, 'NORTH WHEAT vs SOUTH RICE · SINGAPORE HAWKER TRAY', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top two boxes: North vs South
  E('rect', { x: -326, y: -146, width: 312, height: 146, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: ZH.gold, 'stroke-width': 3 }, geoG);
  T(geoG, -170, -112, 'NORTHERN CHINA (Wheat)', { size: 19, weight: 800, anchor: 'middle', fill: ZH.gold, font: FB });
  T(geoG, -170, -70, '面条 · 包子 · 饺子 · 馒头', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(geoG, -170, -30, 'Beijing breakfast: 包子 + 粥 + 豆浆', { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  E('rect', { x: 14, y: -146, width: 312, height: 146, rx: 14, fill: 'rgba(46,196,182,0.14)', stroke: ZH.jade, 'stroke-width': 3 }, geoG);
  T(geoG, 170, -112, 'SOUTHERN CHINA (Rice)', { size: 19, weight: 800, anchor: 'middle', fill: ZH.jade, font: FB });
  T(geoG, 170, -70, '米饭 · 炒饭 · 粥', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(geoG, 170, -30, 'Qinling–Huaihe river dividing line', { size: 16, weight: 700, anchor: 'middle', fill: '#99F6E4', font: FB });

  // Bottom Singapore + CNY boxes
  E('rect', { x: -326, y: 20, width: 652, height: 86, rx: 14, fill: 'rgba(232,93,117,0.16)', stroke: ZH.crimson, 'stroke-width': 2.5 }, geoG);
  T(geoG, 0, 54, 'SINGAPORE KOPITIAM:  **咖椰烤面包** (kaya toast) + **鸡蛋** + **咖啡 / 奶茶**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(geoG, 0, 86, 'Hawker centres combine Hainanese rice dishes AND Shanghai 小笼包 on one tray!', { size: 17, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });

  E('rect', { x: -326, y: 124, width: 652, height: 78, rx: 14, fill: 'rgba(90,180,224,0.14)', stroke: ZH.sky, 'stroke-width': 2.5 }, geoG);
  T(geoG, 0, 158, 'CNY **饺子** (jiǎozi): shaped like silver ingots (**元宝**) for wealth & reunion!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 5. Character Radicals: 饣, 粥 = 弓+米+弓, 米 vs 面 ('radicals') */
  const radG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.lilac, 'stroke-width': 4 }, radG);
  T(radG, 0, -184, 'FOOD RADICAL CLUES TO LOCK IN HANZI', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Row 1: 饣 food radical
  E('rect', { x: -322, y: -146, width: 644, height: 102, rx: 14, fill: 'rgba(168,130,255,0.16)', stroke: ZH.lilac, 'stroke-width': 3 }, radG);
  T(radG, -274, -84, '饣', { size: 54, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(radG, -210, -104, 'Food radical (shí) flags cooked foods on the left:', { size: 19, weight: 700, fill: '#DDD6FE', font: FB });
  T(radG, -210, -64, '**饭** (meal/rice) · **饺** (dumpling) · **馒** (bun) · **饼** (flatbread)', { size: 21, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B' });
  // Row 2: 粥 = 弓 + 米 + 弓 with live steam waves
  E('rect', { x: -322, y: -24, width: 644, height: 122, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: ZH.gold, 'stroke-width': 3 }, radG);
  T(radG, -256, 52, '粥', { size: 60, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const zhouSteam = heatWaves(radG, { n: 2, h: 36, spacing: 20, color: '#FDE68A', width: 3.5 });
  tr(zhouSteam, -256, -4);
  T(radG, -180, 14, '**弓** (steam)  +  **米** (rice)  +  **弓** (steam)', { size: 25, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(radG, -180, 52, 'zhōu — Rice steaming between two curling puffs of vapour!', { size: 18, weight: 700, fill: '#FDE68A', font: FB });
  // Row 3: 米 vs 面
  E('rect', { x: -322, y: 118, width: 644, height: 84, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ZH.good, 'stroke-width': 3 }, radG);
  T(radG, 0, 152, '**米** (rice) → **米饭** (white rice)   vs   **面** (flour) → **面包 · 面条**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(radG, 0, 184, 'Never mix up 米饭 (rice), 面条 (noodles), and 面包 (bread)!', { size: 17, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  /* 6. No-'For' Frame Comparison ('nofor') */
  const noForCmp = zhCompare(d.fg,
    { title: '✗ NEVER ADD 给 FOR MEALS', body: '**我吃面包给早饭。** ✗\n(Direct English copy!)\n\nNEVER translate “for breakfast” using **给** (gěi)!' },
    { title: '✓ NO-“FOR” FRAME', body: '**Subject + Meal + 吃 + Food**\n\n**我早饭吃面包和鸡蛋。** ✓\n**我早饭吃包子。** ✓' },
    { w: 735 });
  const noGeiStamp = zhStamp(d.fg, 'NO 给 FOR MEALS!', '#EF4444');

  /* 7. Worked Example Pattern ('worked') */
  const workG = G(d.fg);
  E('rect', { x: -358, y: -225, width: 716, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, workG);
  T(workG, 0, -176, 'WORKED EXAMPLE: SAYING WHAT SOMEONE EATS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(workG, 0, -134, '“My older brother eats fried rice and dumplings for lunch.”', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const pat = zhPattern(workG, 'SUBJECT + MEAL + 吃 + FOOD', [
    { role: 'SUBJECT', hanzi: '哥哥', pinyin: 'Gēge', col: ZH.sky },
    { role: 'MEAL (no 给)', hanzi: '午饭', pinyin: 'wǔfàn', col: ZH.gold },
    { role: 'VERB', hanzi: '吃', pinyin: 'chī', col: ZH.crimson },
    { role: 'FOOD (和)', hanzi: '炒饭和饺子', pinyin: 'chǎofàn hé jiǎozi', col: ZH.good, size: 22 },
  ], { w: 672, stroke: ZH.good });
  tr(pat, 0, 8);
  T(workG, 0, 166, 'Your turn:  **我早饭吃面包和鸡蛋。**  (Wǒ zǎofàn chī miànbāo hé jīdàn.)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('extras') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('staples') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('geography') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('radicals') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('nofor') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(mealG, at('yirisan') + 0.06, end('yirisan') + 0.2, 775, 385);
  d.pop(extG, at('extras') + 0.06, end('extras') + 0.2, 775, 385);
  d.pop(bentoG, at('staples') + 0.06, end('staples') + 0.2, 778, 385);
  d.pop(geoG, at('geography') + 0.06, end('geography') + 0.2, 775, 385);
  d.pop(radG, at('radicals') + 0.06, end('radicals') + 0.2, 780, 385);
  d.pop(noForCmp, at('nofor') + 0.06, end('nofor') + 0.2, 775, 340);
  d.pop(workG, at('worked') + 0.06, end('worked') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    mRows.forEach((r, i) => op(r, P(t, mid('yirisan', 0.08 + i * 0.16), 0.24, pop)));
    op(fanNote, P(t, mid('yirisan', 0.56), 0.28, pop));

    extTiles.forEach((c, i) => op(c, P(t, mid('extras', 0.08 + i * 0.14), 0.24, pop)));

    op(bBox1, P(t, mid('staples', 0.50), 0.28, pop));
    op(bBox2, P(t, mid('staples', 0.30), 0.28, pop));
    op(bBox3, P(t, mid('staples', 0.08), 0.28, pop));

    if (!S.reduce) zhouSteam.upd(t);

    const stOn = t >= mid('nofor', 0.42) && t <= end('nofor') + 0.2;
    op(noGeiStamp, stOn ? 1 : 0);
    if (stOn) { tr(noGeiStamp, 775, 565, 0.88); noGeiStamp.set(P(t, mid('nofor', 0.42), 0.38, linear)); }

    op(pat, P(t, mid('worked', 0.18), 0.30, pop));
  };
});
