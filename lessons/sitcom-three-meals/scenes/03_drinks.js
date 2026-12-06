/* Scene 3: Drinks & container classifiers (drinks).
   Showpieces: 喝汤 (NEVER 吃汤!) Drinks Board, Tea Traps (红茶 / 绿茶 lv4 cha2 / 奶茶),
   Water 氵 vs Ice 冫 Radical Compare, Custom SVG Drink & Food Container Classifier Strip
   (drawn mug 杯, bottle 瓶, deep bowl 碗, flat plate 盘, school milk carton 盒),
   Two = 两 Alarm Comparison, and Worked Example (姐姐喝了两杯苹果汁和一碗汤). */
scene('drinks', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('laoshi'); d.who('tone'); d.who('bao'); d.who('brush'); d.who('chloe');

  /* 1. Core Drinks & 喝汤 Surprise ('hesoup') */
  const drkG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, drkG);
  T(drkG, 0, -184, 'CORE DRINKS (饮料 yǐnliào) & THE SOUP RULE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dRows = [
    ['Water & Milk', '水 · 冰水 · 热水 · 牛奶 · 豆浆', 'water · iced · hot · milk · soya milk', ZH.sky],
    ['Fruit + 汁 (zhī)', '果汁 · 苹果汁 · 橙汁 · 西瓜汁', 'fruit / apple / orange / watermelon juice', ZH.gold],
    ['Café & Fizzy', '咖啡 (kāfēi) · 可乐 (kělè)', 'coffee · cola', ZH.lilac],
  ].map(([cat, hz, en, col], i) => {
    const r = G(drkG); tr(r, 0, -112 + i * 78);
    E('rect', { x: -324, y: -32, width: 648, height: 66, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, -2, cat, { size: 17, weight: 800, fill: col, font: FB });
    T(r, -304, 24, en, { size: 16, weight: 700, fill: '#CBD5E1', font: FB });
    T(r, 304, 10, hz, { size: 22, weight: 800, anchor: 'end', fill: '#FFFFFF' });
    return r;
  });
  const soupBar = G(drkG); tr(soupBar, 0, 146);
  E('rect', { x: -324, y: -56, width: 648, height: 112, rx: 16, fill: 'rgba(232,93,117,0.2)', stroke: ZH.crimson, 'stroke-width': 3.5 }, soupBar);
  T(soupBar, 0, -14, 'ALL DRINKS + SOUP TAKE **喝** (hē, drink)!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(soupBar, 0, 26, '✓ **喝汤** (hē tāng — drink clear broth)   ≠   ✗ **吃汤**!', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C' });

  /* 2. Two Tea Traps ('tea') */
  const teaG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, teaG);
  T(teaG, 0, -176, 'TEA SECRETS: 红茶 · 奶茶 · 绿茶', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Box 1: 红茶
  E('rect', { x: -322, y: -136, width: 644, height: 112, rx: 14, fill: 'rgba(232,93,117,0.16)', stroke: ZH.crimson, 'stroke-width': 3 }, teaG);
  T(teaG, -296, -86, '红茶', { size: 36, weight: 800, fill: '#FDA4AF' });
  T(teaG, -196, -94, '**hóngchá** = English “black tea”!', { size: 21, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(teaG, -196, -56, 'Named after the amber-RED brewed tea (not the dark dry leaves!)', { size: 15.5, weight: 700, fill: '#FECDD3', font: FB });
  // Box 2: 奶茶
  E('rect', { x: -322, y: -6, width: 644, height: 84, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: ZH.gold, 'stroke-width': 2.5 }, teaG);
  T(teaG, -296, 46, '奶茶', { size: 36, weight: 800, fill: '#FDE68A' });
  T(teaG, -196, 44, '**nǎichá** — milk tea / bubble tea (**两杯奶茶**)', { size: 21, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
  // Box 3: 绿茶 umlaut warning
  E('rect', { x: -322, y: 96, width: 644, height: 102, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: ZH.good, 'stroke-width': 3 }, teaG);
  T(teaG, -296, 152, '绿茶', { size: 36, weight: 800, fill: '#56D69B' });
  T(teaG, -196, 134, '**lǜchá** — green tea · WATCH THE **ü** VOWEL!', { size: 21, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(teaG, -196, 170, 'Type **lv4 cha2** on keyboards — NEVER plain “lu cha”!', { size: 17.5, weight: 700, fill: '#BBF7D0', boldFill: '#56D69B', font: FB });

  /* 3. Water 氵 vs Ice 冫 Radical Compare ('waterrad') */
  const watCmp = zhCompare(d.fg,
    { title: '氵 3 WATER DROPS (LIQUID)', col: ZH.sky, body: '**汤** (tāng, soup)\n**汁** (zhī, juice)\n**汽水** (qìshuǐ, fizzy drink)\n**渴** (kě, thirsty)' },
    { title: '冫 2 ICE DROPS (FROZEN)', col: '#A5F3FC', body: '**冰** (bīng, ice)\n**冰水** (bīngshuǐ, iced water)\n\nWater frozen so solid that **one drop went missing**!' },
    { w: 735 });

  /* 4. SHOWPIECE PART 1: Custom SVG Container Classifier Strip (杯 / 瓶 / 碗) ('containers1') */
  const c1G = G(d.fg);
  E('rect', { x: -362, y: -236, width: 724, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, c1G);
  T(c1G, 0, -188, 'CONTAINER CLASSIFIERS: PICTURE THE VESSEL FIRST!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Helper for 3 vertical illustrated vessel cards
  const c1Cards = [];
  // Card 1: 杯 (cup / glass)
  const kBei = G(c1G); tr(kBei, -222, 22);
  E('rect', { x: -104, y: -176, width: 208, height: 352, rx: 18, fill: '#102A36', stroke: ZH.jade, 'stroke-width': 3.5 }, kBei);
  // Drawn teacup with handle
  E('path', { d: 'M-34,-128 L34,-128 L28,-66 C26,-54 16,-48 0,-48 C-16,-48 -26,-54 -28,-66 Z', fill: '#2EC4B6', stroke: '#CCFBF1', 'stroke-width': 3 }, kBei);
  E('path', { d: 'M32,-116 C52,-116 52,-76 30,-76', fill: 'none', stroke: '#CCFBF1', 'stroke-width': 5, 'stroke-linecap': 'round' }, kBei);
  T(kBei, 0, 8, '杯', { size: 52, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(kBei, 0, 42, 'bēi · cup / glass', { size: 18, weight: 800, anchor: 'middle', fill: ZH.jade, font: FB });
  T(kBei, 0, 84, '一杯茶', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(kBei, 0, 118, '一杯咖啡', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(kBei, 0, 152, '两杯奶茶', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  c1Cards.push(kBei);

  // Card 2: 瓶 (bottle)
  const kPing = G(c1G); tr(kPing, 0, 22);
  E('rect', { x: -104, y: -176, width: 208, height: 352, rx: 18, fill: '#11223B', stroke: ZH.sky, 'stroke-width': 3.5 }, kPing);
  // Drawn capped bottle
  E('rect', { x: -12, y: -150, width: 24, height: 14, rx: 4, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2 }, kPing);
  E('path', { d: 'M-10,-136 L10,-136 L14,-116 L24,-104 L24,-50 C24,-44 18,-42 0,-42 C-18,-42 -24,-44 -24,-50 L-24,-104 L-14,-116 Z', fill: '#0284C7', stroke: '#BAE6FD', 'stroke-width': 3 }, kPing);
  E('rect', { x: -20, y: -96, width: 40, height: 24, rx: 4, fill: '#E0F2FE', opacity: 0.85 }, kPing);
  T(kPing, 0, 8, '瓶', { size: 52, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(kPing, 0, 42, 'píng · bottle', { size: 18, weight: 800, anchor: 'middle', fill: ZH.sky, font: FB });
  T(kPing, 0, 84, '一瓶水', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(kPing, 0, 118, '两瓶可乐', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(kPing, 0, 152, '一瓶苹果汁', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  c1Cards.push(kPing);

  // Card 3: 碗 (bowl)
  const kWan = G(c1G); tr(kWan, 222, 22);
  E('rect', { x: -104, y: -176, width: 208, height: 352, rx: 18, fill: '#2B1F11', stroke: ZH.gold, 'stroke-width': 3.5 }, kWan);
  // Drawn deep soup bowl
  E('path', { d: 'M-46,-106 L46,-106 C42,-60 26,-48 0,-48 C-26,-48 -42,-60 -46,-106 Z', fill: '#D97706', stroke: '#FEF3C7', 'stroke-width': 3 }, kWan);
  E('rect', { x: -20, y: -48, width: 40, height: 8, rx: 3, fill: '#FEF3C7' }, kWan);
  E('line', { x1: 12, y1: -106, x2: 38, y2: -140, stroke: '#FDE68A', 'stroke-width': 5, 'stroke-linecap': 'round' }, kWan);
  T(kWan, 0, 8, '碗', { size: 52, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(kWan, 0, 42, 'wǎn · deep bowl', { size: 18, weight: 800, anchor: 'middle', fill: ZH.gold, font: FB });
  T(kWan, 0, 84, '一碗汤 · 一碗粥', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(kWan, 0, 118, '两碗米饭', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(kWan, 0, 152, '一碗面条', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  c1Cards.push(kWan);

  /* 5. SHOWPIECE PART 2: 盘 (plate) & 盒 (carton) + Home vs Backpack ('containers2') */
  const c2G = G(d.fg);
  E('rect', { x: -362, y: -236, width: 724, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, c2G);
  T(c2G, 0, -188, 'FLAT PLATES (盘) & CARTONS / BOXES (盒)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Plate card (Left)
  const kPan = G(c2G); tr(kPan, -168, -28);
  E('rect', { x: -158, y: -124, width: 316, height: 248, rx: 18, fill: '#2D141C', stroke: ZH.crimson, 'stroke-width': 3.5 }, kPan);
  // Vector flat oval plate
  E('ellipse', { cx: 0, cy: -74, rx: 64, ry: 22, fill: '#FEF2F2', stroke: '#EF4444', 'stroke-width': 3.5 }, kPan);
  E('ellipse', { cx: 0, cy: -74, rx: 42, ry: 12, fill: 'none', stroke: '#FCA5A5', 'stroke-width': 2 }, kPan);
  T(kPan, 0, -8, '盘', { size: 46, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(kPan, 0, 26, 'pán · flat plate / dish', { size: 18, weight: 800, anchor: 'middle', fill: '#FDA4AF', font: FB });
  T(kPan, 0, 68, '一盘炒饭 · 一盘饺子', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(kPan, 0, 102, '一盘鸡饭 (chicken rice!)', { size: 19, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });

  // Carton card (Right)
  const kHe = G(c2G); tr(kHe, 168, -28);
  E('rect', { x: -158, y: -124, width: 316, height: 248, rx: 18, fill: '#10291D', stroke: ZH.good, 'stroke-width': 3.5 }, kHe);
  // Vector pitched-top milk carton + straw
  E('polygon', { points: '-24,-84 0,-108 24,-84', fill: '#86EFAC', stroke: '#15803D', 'stroke-width': 2.5 }, kHe);
  E('rect', { x: -24, y: -84, width: 48, height: 42, rx: 4, fill: '#DCFCE7', stroke: '#15803D', 'stroke-width': 2.5 }, kHe);
  E('path', { d: 'M12,-96 L28,-116 L40,-112', fill: 'none', stroke: '#F59E0B', 'stroke-width': 4, 'stroke-linecap': 'round' }, kHe);
  T(kHe, 0, -8, '盒', { size: 46, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(kHe, 0, 26, 'hé · carton / box', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(kHe, 0, 68, '一盒牛奶 · 两盒果汁', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(kHe, 0, 102, '两盒鸡饭 (takeaway box!)', { size: 19, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  // Scene comparison bar at bottom
  E('rect', { x: -326, y: 118, width: 652, height: 88, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: ZH.gold, 'stroke-width': 2.5 }, c2G);
  T(c2G, 0, 154, 'VIVID SCENES: **一杯牛奶** (glass at home) vs **一盒牛奶** (carton in school bag!)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(c2G, 0, 184, 'Container classifiers show how a food or drink is served!', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* 6. Two = 两 Alarm ('liang') */
  const liangCmp = zhCompare(d.fg,
    { title: '✗ NEVER 二 + CLASSIFIER', body: '**二杯奶茶** ✗\n**二碗米饭** ✗\n**二瓶水** ✗\n\nNever put **二** before a measure word!' },
    { title: '✓ ALWAYS 两 (liǎng) FOR 2!', body: '**两杯奶茶** (2 bubble teas) ✓\n**两碗米饭** (2 bowls of rice) ✓\n**两瓶水** (2 bottles of water) ✓' },
    { w: 735 });
  const liangStamp = zhStamp(d.fg, 'TWO = 两!', '#EF4444');

  /* 7. Worked Example ('worked') */
  const workCard = zhCard(d.fg,
    '**WORKED EXAMPLE — 喝 + CONTAINER + 两**\n“Sister drank two glasses of apple juice and one bowl of soup.”\n**姐姐喝了两杯苹果汁和一碗汤。**\nJiějie hē le liǎng bēi píngguǒzhī hé yī wǎn tāng.\nBOTH juice & soup share **喝** + **了** (completed action)!',
    { w: 705, size: 24, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ZH.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('tea') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('waterrad') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('containers1') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('containers2') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('liang') - 0.05, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'annoyed' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(drkG, at('hesoup') + 0.06, end('hesoup') + 0.2, 775, 385);
  d.pop(teaG, at('tea') + 0.06, end('tea') + 0.2, 780, 385);
  d.pop(watCmp, at('waterrad') + 0.06, end('waterrad') + 0.2, 775, 375);
  d.pop(c1G, at('containers1') + 0.06, end('containers1') + 0.2, 778, 385);
  d.pop(c2G, at('containers2') + 0.06, end('containers2') + 0.2, 778, 385);
  d.pop(liangCmp, at('liang') + 0.06, end('liang') + 0.2, 780, 340);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    dRows.forEach((r, i) => op(r, P(t, mid('hesoup', 0.06 + i * 0.14), 0.24, pop)));
    op(soupBar, P(t, mid('hesoup', 0.56), 0.28, pop));

    c1Cards.forEach((c, i) => op(c, P(t, mid('containers1', 0.18 + i * 0.22), 0.26, pop)));
    op(kPan, P(t, mid('containers2', 0.08), 0.26, pop));
    op(kHe, P(t, mid('containers2', 0.34), 0.26, pop));

    const lOn = t >= mid('liang', 0.42) && t <= end('liang') + 0.2;
    op(liangStamp, lOn ? 1 : 0);
    if (lOn) { tr(liangStamp, 780, 565, 0.9); liangStamp.set(P(t, mid('liang', 0.42), 0.38, linear)); }
  };
});
