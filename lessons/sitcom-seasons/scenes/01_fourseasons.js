/* Scene 1: The four seasons: 春天, 夏天, 秋天, 冬天 (fourseasons).
   Showpieces:
   1. Custom SVG 4-Season Wheel (一年有四个季节 · 春夏秋冬) with rotating pointer & 4 live idiom detail tiles!
   2. Radical Detective (春=日, 秋=禾+火, 冬/寒=冫) & Double-Fire Triplication (炎 → 焱 / 森)
   3. Favourite Season & Balanced Frame (不冷也不热), 最喜欢 verb trap, and Spring Worked Example. */
scene('fourseasons', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('bao'); d.who('tone'); d.who('brush'); d.who('chloe');

  /* 1. Showpiece: Custom SVG 4-Season Wheel ('year', 'wheel1', 'wheel2') */
  const wheelG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, wheelG);
  T(wheelG, 0, -198, '一年有四个季节 — THE FOUR SEASONS WHEEL', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: SVG 4-quadrant wheel centered at (-158, 22), radius 160
  const wx = -158, wy = 24, R = 158;
  const wRoot = G(wheelG); tr(wRoot, wx, wy);
  const quadSpec = [
    { a0: 180, a1: 270, fill: '#14532D', stroke: '#4ADE80', hz: '春天', py: 'chūntiān', lx: -72, ly: -64 }, // top-left: Spring
    { a0: 270, a1: 360, fill: '#7F1D1D', stroke: '#F87171', hz: '夏天', py: 'xiàtiān',  lx:  72, ly: -64 }, // top-right: Summer
    { a0:   0, a1:  90, fill: '#78350F', stroke: '#FBBF24', hz: '秋天', py: 'qiūtiān',  lx:  72, ly:  72 }, // bottom-right: Autumn
    { a0:  90, a1: 180, fill: '#0C4A6E', stroke: '#38BDF8', hz: '冬天', py: 'dōngtiān', lx: -72, ly:  72 }, // bottom-left: Winter
  ];
  const quadEls = quadSpec.map(q => {
    const r0 = q.a0 * Math.PI / 180, r1 = q.a1 * Math.PI / 180;
    const x0 = Math.cos(r0) * R, y0 = Math.sin(r0) * R, x1 = Math.cos(r1) * R, y1 = Math.sin(r1) * R;
    const g = G(wRoot);
    const wedge = E('path', { d: `M0,0 L${x0.toFixed(1)},${y0.toFixed(1)} A${R},${R} 0 0,1 ${x1.toFixed(1)},${y1.toFixed(1)} Z`, fill: q.fill, stroke: q.stroke, 'stroke-width': 3.5 }, g);
    T(g, q.lx, q.ly - 4, q.hz, { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, q.lx, q.ly + 22, q.py, { size: 17, weight: 700, anchor: 'middle', fill: q.stroke, font: FB });
    return { g, wedge, stroke: q.stroke };
  });

  // Outer rotating rim ring + pointer dot
  const ringG = G(wRoot);
  E('circle', { cx: 0, cy: 0, r: R + 8, fill: 'none', stroke: ZH.gold, 'stroke-width': 3, 'stroke-dasharray': '10 10', opacity: 0.7 }, ringG);
  // Center hub
  E('circle', { cx: 0, cy: 0, r: 46, fill: '#0F172A', stroke: ZH.gold, 'stroke-width': 4 }, wRoot);
  T(wRoot, 0, -4, '春夏', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(wRoot, 0, 22, '秋冬', { size: 22, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  // Right side: 4 seasonal detail tiles (x = 178, y = -114..162)
  const tileData = [
    ['春天 · Spring', '暖和 (warm) · 常下小雨', '成语: 春暖花开 (warm & flowers bloom)', '#4ADE80'],
    ['夏天 · Summer', '炎热 (scorching) · 常下大雨', '烈日炎炎  /  又热又潮湿 (hot & humid)', '#F87171'],
    ['秋天 · Autumn', '凉快 (cool) · 干燥 (dry)', '成语: 秋高气爽 (clear skies & crisp air)', '#FBBF24'],
    ['冬天 · Winter', '寒冷 (freezing) · 常下雪', '成语: 冰天雪地 (world of ice & snow)', '#38BDF8'],
  ];
  const tileEls = tileData.map(([hd, midT, idiom, col], i) => {
    const tG = G(wheelG); tr(tG, 180, -118 + i * 94);
    const box = E('rect', { x: -162, y: -40, width: 324, height: 82, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, tG);
    T(tG, -146, -14, hd, { size: 20, weight: 800, fill: col });
    T(tG, -146, 10, midT, { size: 16, weight: 700, fill: '#FFFFFF', font: FB });
    T(tG, -146, 32, idiom, { size: 15, weight: 700, fill: '#FFE45C', font: FB });
    return { tG, box };
  });

  /* 2. Radical Detective ('radicals') */
  const radG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, radG);
  T(radG, 0, -186, 'RADICAL DETECTIVE: NATURE IN THE CALENDAR!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const radRows = [
    ['春', 'chūn · Spring', '日 (Sun) at bottom', 'Warm sun awakens green shoots!', '#4ADE80'],
    ['秋', 'qiū · Autumn', '禾 (Grain) + 火 (Fire)', 'Golden grain turns fiery red-orange!', '#FBBF24'],
    ['冬 / 寒', 'dōng / hán · Winter', '冫 (2-Dot Ice Crystals)', 'Two ice strokes freeze the ground solid!', '#38BDF8'],
  ].map(([hz, py, clue, desc, col], i) => {
    const r = G(radG); tr(r, 0, -86 + i * 116);
    E('rect', { x: -324, y: -46, width: 648, height: 96, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3.5 }, r);
    E('rect', { x: -308, y: -34, width: 138, height: 68, rx: 12, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -239, 10, hz, { size: hz.length > 2 ? 30 : 44, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(r, -152, -12, `${py}  ·  ${clue}`, { size: 21, weight: 800, fill: col, font: FB });
    T(r, -152, 22, desc, { size: 19, weight: 700, fill: '#E2E8F0', font: FB });
    return r;
  });

  /* 3. Double Fire & Triplication ('doublefire') */
  const triG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.crimson, 'stroke-width': 4 }, triG);
  T(triG, 0, -176, 'CHARACTER STACKING: DOUBLE & TRIPLE!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const triCols = [
    [-218, '炎', 'yán (in 炎热)', '火 + 火\nScorching hot!', '#F87171'],
    [   0, '焱', 'yàn', '火 + 火 + 火\nBlazing flames!', '#FB923C'],
    [ 218, '森', 'sēn', '木 + 木 + 木\nDense forest!', '#4ADE80'],
  ];
  const triCards = triCols.map(([cx, hz, py, desc, col]) => {
    const c = G(triG); tr(c, cx, 22);
    E('rect', { x: -96, y: -148, width: 192, height: 296, rx: 18, fill: '#1C2A4A', stroke: col, 'stroke-width': 3.5 }, c);
    T(c, 0, -52, hz, { size: 78, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(c, 0, 8, py, { size: 22, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(c, 0, 62, desc, { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return c;
  });

  /* 4. Asking & Answering Favourite Season ('favourite') */
  const favG = G(d.fg);
  const favQ = zhHanziCard(favG, '你最喜欢哪个季节？为什么？', 'Nǐ zuì xǐhuan nǎge jìjié? Wèishénme?', 'Which season do you like best? Why?', { w: 710, h: 180, hanziSize: 36, pinyinSize: 23, enSize: 21, tab: 'ASKING', tabCol: '#0369A1', stroke: ZH.sky });
  tr(favQ, 0, -118);
  const favA = zhHanziCard(favG, '我最喜欢秋天，因为秋天不冷也不热，非常凉快。', 'Wǒ zuì xǐhuan qiūtiān, yīnwèi qiūtiān bù lěng yě bú rè, fēicháng liángkuai.', 'Balanced IGCSE Frame:  不 + Adj 1 + 也不 + Adj 2  (neither cold nor hot!)', { w: 716, h: 204, hanziSize: 26, pinyinSize: 17, enSize: 18, tab: 'ANSWERING', tabCol: '#0F766E', stroke: ZH.good });
  tr(favA, 0, 114);

  /* 5. 最喜欢 Verb-Phrase Trap ('zuitrap') */
  const zuiCmp = zhCompare(d.fg,
    { title: '✗ ENGLISH ADJECTIVE TRAP', body: '**我的最喜欢季节是秋天。** ✗\n\nMandarin **喜欢** is a VERB,\nand **最** is an ADVERB scaling it!' },
    { title: '✓ NATURAL MANDARIN', body: '**我最喜欢冬天。** ✓\n(I like winter the most!)\n\n**我最喜欢的季节是秋天。** ✓\n(Include **的** before **季节**!)' },
    { w: 740 });
  const zuiStamp = zhStamp(d.fg, '最喜欢 = VERB!', '#22C55E');

  /* 6. Worked Example: Spring + 秋高气爽 ('worked') */
  const workCard = zhCard(d.fg,
    '**WORKED EXAMPLE — FAVOURITE SEASON**\n**我最喜欢春天，因为春天春暖花开，非常暖和。**\nWǒ zuì xǐhuan chūntiān, yīnwèi chūntiān chūn nuǎn huā kāi, fēicháng nuǎnhuo.\n(I like spring best, because spring is warm & flowers bloom.)\n**Bonus 成语:** **秋高气爽** (qiū gāo qì shuǎng — crisp autumn air!)',
    { w: 715, size: 23, tab: 'WORKED EXAMPLE', tabCol: '#15803D', stroke: ZH.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('wheel1') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('wheel2') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('radicals') - 0.05, { set: 'room', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('doublefire') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('favourite') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('zuitrap') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(radG, at('radicals') + 0.06, end('radicals') + 0.2, 775, 385);
  d.pop(triG, at('doublefire') + 0.06, end('doublefire') + 0.2, 780, 380);
  d.pop(favG, at('favourite') + 0.06, end('favourite') + 0.2, 775, 385);
  d.pop(zuiCmp, at('zuitrap') + 0.06, end('zuitrap') + 0.2, 775, 345);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 370);

  return t => {
    d.upd(t);

    // 4-Season Wheel spans 'year' -> end of 'wheel2'
    const wVis = win(t, at('year') - 0.05, end('wheel2') + 0.22, 0.22);
    op(wheelG, wVis);
    if (wVis > 0) {
      tr(wheelG, 775, 385, 0.96);
      tr(ringG, 0, 0, 1, S.reduce ? 0 : (t * 14) % 360);
      // Determine which seasons are spotlighted
      let active = [1, 1, 1, 1];
      if (t >= at('wheel1') && t < mid('wheel1', 0.52)) active = [1, 0.35, 0.35, 0.35];
      else if (t >= mid('wheel1', 0.52) && t < at('wheel2')) active = [0.45, 1, 0.35, 0.35];
      else if (t >= at('wheel2') && t < mid('wheel2', 0.55)) active = [0.35, 0.35, 1, 0.35];
      else if (t >= mid('wheel2', 0.55)) active = [0.35, 0.35, 0.45, 1];
      quadEls.forEach((q, i) => op(q.g, active[i]));
      tileEls.forEach((tl, i) => {
        const show = t >= at('wheel1') - 0.05 || i < 4;
        op(tl.tG, show ? active[i] : 0);
        attr(tl.box, 'stroke-width', active[i] > 0.8 ? 4 : 2);
      });
    }

    radRows.forEach((r, i) => op(r, P(t, mid('radicals', 0.08 + i * 0.26), 0.25, pop)));
    triCards.forEach((c, i) => op(c, P(t, mid('doublefire', 0.06 + i * 0.26), 0.26, pop)));

    const stOn = t >= mid('zuitrap', 0.45) && t <= end('zuitrap') + 0.2;
    op(zuiStamp, stOn ? 1 : 0);
    if (stOn) { tr(zuiStamp, 775, 575, 0.88); zuiStamp.set(P(t, mid('zuitrap', 0.45), 0.38, linear)); }
  };
});
