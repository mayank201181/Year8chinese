/* Scene 3: Clothes & accessories: 穿 vs 戴 (clothing).
   Showpieces:
   1. Custom SVG 穿 vs 戴 Wardrobe Sorting Diagram (Left blue closet: 穿 + 件/条/双;
      Right gold accessory rack: 戴 + 顶/条/双/副/块) with live shelf highlighting!
   2. Washing-Line Test Visual (1 connected garment = 条 vs 2 separate pieces = 双 + 一条裤子 ✓ NOT 双! stamp)
   3. 眼镜 (glasses, metal 钅) vs 眼睛 (eyes, 目) Trap, Magnified 5-stroke 衤 vs 4-stroke 礻,
      Colour + 的 + Noun Pattern, and Winter Outfit Worked Example. */
scene('clothing', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('brush'); d.who('chloe'); d.who('bao'); d.who('tone');

  /* 1. Showpiece: Custom SVG 穿 vs 戴 Wardrobe Sorting Diagram ('split', 'chuan_top', 'chuan_bot', 'dai_acc') */
  const wardG = G(d.fg);
  E('rect', { x: -364, y: -244, width: 728, height: 488, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, wardG);
  T(wardG, 0, -200, '穿 (chuān) vs 戴 (dài) — WARDROBE SORTING DIAGRAM', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left Closet: 穿 (Pass limbs through opening)
  const leftZone = G(wardG); tr(leftZone, -176, 18);
  E('rect', { x: -168, y: -194, width: 336, height: 392, rx: 16, fill: '#0F253E', stroke: '#38BDF8', 'stroke-width': 3.5 }, leftZone);
  E('rect', { x: -152, y: -178, width: 304, height: 54, rx: 10, fill: '#0369A1' }, leftZone);
  // Mini hanger icon
  E('path', { d: 'M-128,-150 L-114,-162 L-100,-150 Z', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3 }, leftZone);
  T(leftZone, 14, -153, '穿 (chuān) — Clothes & Shoes', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(leftZone, 14, -132, 'Pass body / limbs THROUGH (穴+牙)', { size: 14, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const mkShelf = (parent, y, hd, body, sub, col) => {
    const s = G(parent); tr(s, 0, y);
    const box = E('rect', { x: -152, y: -44, width: 304, height: 88, rx: 12, fill: '#182845', stroke: col, 'stroke-width': 2.5 }, s);
    T(s, -136, -18, hd, { size: 19, weight: 800, fill: col });
    T(s, -136, 8, body, { size: 17, weight: 800, fill: '#FFFFFF' });
    T(s, -136, 32, sub, { size: 14, weight: 700, fill: '#CBD5E1', font: FB });
    return { s, box };
  };

  const shTop = mkShelf(leftZone, -68, '一件 (jiàn) · Tops & Coats', '衬衫 · T恤衫 · 毛衣 · 外套', '大衣 (overcoat) · 羽绒服 (puffer)', '#38BDF8');
  const shBot = mkShelf(leftZone,  34, '一条 (tiáo) · Lower (NOT 双!)', '裤子 · 短裤 · 牛仔裤 · 裙子', '连衣裙 (dress) · 牛仔裤 = cowboy', '#F87171');
  const shShoe = mkShelf(leftZone, 136, '一双 (shuāng) · 2 Separate', '运动鞋 · 皮鞋 · 凉鞋 · 靴子', '袜子 (socks) — ALWAYS 穿!', '#4ADE80');

  // Right Accessory Rack: 戴 (Perch / wrap / clip on outside)
  const rightZone = G(wardG); tr(rightZone, 176, 18);
  E('rect', { x: -168, y: -194, width: 336, height: 392, rx: 16, fill: '#2B1F0F', stroke: '#F5B731', 'stroke-width': 3.5 }, rightZone);
  E('rect', { x: -152, y: -178, width: 304, height: 54, rx: 10, fill: '#B45309' }, rightZone);
  // Mini cap icon
  E('path', { d: 'M-134,-146 Q-120,-166 -106,-146 Z', fill: '#FFE45C' }, rightZone);
  T(rightZone, 14, -153, '戴 (dài) — Accessories Only!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rightZone, 14, -132, 'Perch / wrap / clip onto outside', { size: 14, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });

  const shHat = mkShelf(rightZone, -68, '一顶 (dǐng) · Head’s Peak', '戴一顶帽子 (yì dǐng màozi)', '顶 = crown/peak (屋顶 · 山顶)', '#F5B731');
  const shScarf = mkShelf(rightZone, 34, '一条 / 一双 · Neck & Hands', '戴一条围巾 / 领带 · 一双手套', 'Outer gloves = 戴 (socks = 穿!)', '#FBBF24');
  const shGlass = mkShelf(rightZone, 136, '一副 / 一块 · Face & Wrist', '戴一副眼镜 / 太阳镜', '戴一块手表 (yí kuài shǒubiǎo)', '#A882FF');

  /* 2. Washing-Line Test Visual ('washline') */
  const washG = G(d.fg);
  E('rect', { x: -358, y: -235, width: 716, height: 470, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, washG);
  T(washG, 0, -188, 'THE WASHING-LINE TEST: 条 vs 双!', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Clothesline wire
  E('path', { d: 'M-315,-128 Q0,-108 315,-128', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 4 }, washG);
  // Left side: 1 connected pair of jeans on peg
  E('rect', { x: -178, y: -136, width: 14, height: 24, rx: 3, fill: '#F5B731' }, washG);
  E('path', { d: 'M-212,-114 L-130,-114 L-122,12 L-160,12 L-171,-58 L-182,12 L-220,12 Z', fill: '#2563EB', stroke: '#93C5FD', 'stroke-width': 3.5 }, washG);
  T(washG, -171, 56, '1 CONNECTED PIECE → 条', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(washG, -171, 88, '一条裤子 / 一条牛仔裤 / 一条裙子', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(washG, -171, 118, 'NEVER 一双裤子!', { size: 19, weight: 800, anchor: 'middle', fill: '#F87171', font: FB });

  // Right side: 2 separate trainers
  E('rect', { x: 112, y: -136, width: 14, height: 24, rx: 3, fill: '#F5B731' }, washG);
  E('rect', { x: 214, y: -136, width: 14, height: 24, rx: 3, fill: '#F5B731' }, washG);
  // Trainer 1 & Trainer 2
  [[119, -58], [221, -58]].forEach(([sx, sy]) => {
    const sh = G(washG); tr(sh, sx, sy);
    E('path', { d: 'M-34,26 L38,26 Q44,12 24,2 L6,-18 L-28,-10 L-34,26 Z', fill: '#22C55E', stroke: '#DCFCE7', 'stroke-width': 3 }, sh);
    E('rect', { x: -34, y: 20, width: 74, height: 10, rx: 4, fill: '#FFFFFF' }, sh);
  });
  T(washG, 170, 56, '2 SEPARATE PIECES → 双', { size: 22, weight: 800, anchor: 'middle', fill: '#4ADE80' });
  T(washG, 170, 88, '穿一双运动鞋 / 皮鞋 / 凉鞋 / 袜子', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(washG, 170, 118, 'Footwear = ALWAYS 穿 (NEVER 戴!)', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const lineStamp = zhStamp(d.fg, '一条裤子 ✓ NOT 双!', '#22C55E');

  /* 3. 眼镜 vs 眼睛 Reading Trap ('glasses') */
  const glCmp = zhCompare(d.fg,
    { title: '✓ 眼镜 (yǎnjìng) · GLASSES', col: ZH.good, body: '**戴一副眼镜** (4th tone **jìng**)\n\nMetal/mirror **钅** in **镜**\n= lenses & mirror frames!' },
    { title: '✗ 眼睛 (yǎnjing) · EYEBALLS', col: ZH.bad, body: '✗ **戴着一双眼睛** (neutral **jing**)\n\nEye radical **目** in **睛**\n= eyeballs — don’t wear them!' },
    { w: 740 });

  /* 4. Magnified 5-Stroke 衤 vs 4-Stroke 礻 ('radical') */
  const radG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, radG);
  T(radG, 0, -182, 'CLOTHING RADICAL 衤 (5 STROKES) vs 礻 (4 STROKES)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: 衤 (5 strokes)
  E('rect', { x: -322, y: -146, width: 306, height: 324, rx: 16, fill: '#0F2E22', stroke: '#4ADE80', 'stroke-width': 3.5 }, radG);
  T(radG, -169, -104, '✓ 衤 (yīzìpáng · 5 strokes)', { size: 21, weight: 800, anchor: 'middle', fill: '#4ADE80' });
  T(radG, -169, 26, '衤', { size: 124, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(radG, -169, 86, 'TWO right strokes = TWO sleeves!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(radG, -169, 126, '衬衫 · 裤子 · 裙子 · 袜子', { size: 22, weight: 800, anchor: 'middle', fill: '#DCFCE7' });
  // Right: 礻 (4 strokes)
  E('rect', { x: 16, y: -146, width: 306, height: 324, rx: 16, fill: '#331218', stroke: '#F87171', 'stroke-width': 3.5 }, radG);
  T(radG, 169, -104, '✗ 礻 (shìzìpáng · 4 strokes)', { size: 21, weight: 800, anchor: 'middle', fill: '#F87171' });
  T(radG, 169, 26, '礻', { size: 124, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(radG, 169, 86, 'Only 1 stroke = altar / blessing!', { size: 17, weight: 800, anchor: 'middle', fill: '#FECDD3', font: FB });
  T(radG, 169, 126, '祝 (wish) · 神 (spirit)', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(radG, 0, 206, 'MEMORY HOOK: Clothes need TWO sleeves → TWO right-hand strokes!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 5. Colour + 的 + Noun ('colours') */
  const colG = G(d.fg);
  const colPat = zhPattern(colG, 'ADDING COLOURS: KEEP 的 AFTER 2-CHAR COLOURS!', [
    { role: 'NUM + CL', hanzi: '一件', pinyin: 'yí jiàn', size: 28, col: ZH.sky },
    { role: 'COLOUR', hanzi: '红色', pinyin: 'hóngsè', size: 28, col: ZH.crimson },
    { role: 'LINK', hanzi: '的', pinyin: 'de', size: 32, col: ZH.gold },
    { role: 'GARMENT', hanzi: '毛衣', pinyin: 'máoyī', size: 28, col: ZH.good },
  ], { w: 720, stroke: ZH.gold });
  tr(colPat, 0, -102);
  const colEx = zhHanziCard(colG, '姐姐穿一件红色的毛衣和一条蓝色的牛仔裤。', 'Jiějie chuān yí jiàn hóngsè de máoyī hé yì tiáo lánsè de niúzǎikù.', 'My older sister wears a red jumper and a pair of blue jeans.', { w: 720, h: 185, hanziSize: 28, pinyinSize: 19, enSize: 21, stroke: ZH.sky });
  tr(colEx, 0, 118);

  /* 6. Worked Winter Outfit ('worked') */
  const workCard = zhCard(d.fg,
    '**WORKED WINTER OUTFIT (穿 FIRST → 戴 SECOND)**\n**冬天他穿一件黑色的大衣和一条蓝色的牛仔裤，**\n**戴一顶帽子和一条红色的围巾。**\n**穿:** 一件黑色的大衣 (coat) + 一条蓝色的牛仔裤 (jeans)\n**戴:** 一顶帽子 (hat) + 一条红色的围巾 (red scarf)',
    { w: 718, size: 24, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ZH.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('chuan_top') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('chuan_bot') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('washline') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('dai_acc') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('glasses') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('radical') - 0.05, { set: 'room', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('colours') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(washG, at('washline') + 0.06, end('washline') + 0.2, 775, 365);
  d.pop(glCmp, at('glasses') + 0.06, end('glasses') + 0.2, 780, 380);
  d.pop(radG, at('radical') + 0.06, end('radical') + 0.2, 775, 380);
  d.pop(colG, at('colours') + 0.06, end('colours') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 370);

  return t => {
    d.upd(t);

    // Wardrobe Sorting Diagram visible on split..chuan_bot AND again on dai_acc!
    const wA = win(t, at('split') - 0.05, end('chuan_bot') + 0.2, 0.2);
    const wB = win(t, at('dai_acc') - 0.05, end('dai_acc') + 0.2, 0.2);
    const wVis = Math.max(wA, wB);
    op(wardG, wVis);
    if (wVis > 0) {
      tr(wardG, 775, 385, 0.96);
      const onSplit = t < at('chuan_top') - 0.05;
      const onTop = t >= at('chuan_top') - 0.05 && t < at('chuan_bot') - 0.05;
      const onBot = t >= at('chuan_bot') - 0.05 && t < at('washline') - 0.05;
      const onDai = t >= at('dai_acc') - 0.05;

      op(leftZone, onDai ? 0.35 : 1);
      op(rightZone, (onTop || onBot) ? 0.35 : 1);
      op(shTop.s, onBot ? 0.45 : 1);
      op(shBot.s, onTop ? 0.45 : 1);
      op(shShoe.s, (onTop || onBot) ? 0.45 : 1);
      attr(shTop.box, 'stroke-width', onTop ? 4.5 : 2.5);
      attr(shBot.box, 'stroke-width', onBot ? 4.5 : 2.5);
      [shHat, shScarf, shGlass].forEach(sh => {
        op(sh.s, onSplit ? 0.85 : 1);
        attr(sh.box, 'stroke-width', onDai ? 4 : 2.5);
      });
    }

    const stOn = t >= mid('washline', 0.48) && t <= end('washline') + 0.2;
    op(lineStamp, stOn ? 1 : 0);
    if (stOn) { tr(lineStamp, 775, 590, 0.86); lineStamp.set(P(t, mid('washline', 0.48), 0.38, linear)); }
  };
});
