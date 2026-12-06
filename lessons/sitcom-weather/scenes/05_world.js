/* Scene 5: Multi-city weather bulletins (world).
   Showpieces:
   1. Custom SVG 4-City TV Weather Forecast Board (Singapore, Beijing, London, Sydney)
      with live broadcast header and custom animated weather icons (storm+lightning, sun+wind,
      fog+drizzle, warm sun+cloud) highlighting city-by-city!
   2. Southern Hemisphere December Trap visual chart (北京/伦敦 Cold vs 新加坡 Equator vs 悉尼 Summer!)
   3. Temperature Ranges (到) & 气温 高/低 comparison bar (26°C vs −6°C = 32°C gap!)
   4. Practical Advice (应该 / 别忘了) + Full 2-Sentence IGCSE Forecast. */
scene('world', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('bao'); d.who('chloe'); d.who('laoshi'); d.who('brush'); d.who('tone');

  /* 1. Showpiece: Custom SVG 4-City TV Weather Forecast Board ('studio', 'cities1', 'cities2') */
  const tvG = G(d.fg);
  E('rect', { x: -362, y: -248, width: 724, height: 496, rx: 22, fill: '#0C162D', stroke: ZH.sky, 'stroke-width': 5 }, tvG);
  // Broadcast ticker header
  E('rect', { x: -346, y: -232, width: 692, height: 52, rx: 12, fill: '#1D4ED8' }, tvG);
  E('circle', { cx: -320, cy: -206, r: 8, fill: '#EF4444' }, tvG);
  T(tvG, -300, -198, 'LIVE · 十二月 WORLD WEATHER BULLETIN (IGCSE 0547)', { size: 22, weight: 800, fill: '#FFE45C' });

  // Helper to build each city card in a 2x2 grid
  const mkCity = (cx, cy, name, py, temp, cond1, cond2, col, drawIcon) => {
    const g = G(tvG); tr(g, cx, cy);
    const box = E('rect', { x: -166, y: -92, width: 332, height: 186, rx: 16, fill: '#162342', stroke: col, 'stroke-width': 3 }, g);
    T(g, -148, -56, name, { size: 28, weight: 800, fill: '#FFFFFF' });
    T(g, -148, -32, py, { size: 16, weight: 700, fill: col, font: FB });
    // Temperature pill top-right
    E('rect', { x: 26, y: -78, width: 126, height: 38, rx: 12, fill: col }, g);
    T(g, 89, -51, temp, { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A' });
    // Icon pocket on left-bottom
    const ic = G(g); tr(ic, -114, 34);
    drawIcon(ic);
    // Conditions text on right-bottom
    T(g, -60, 16, cond1, { size: 19, weight: 800, fill: '#F8FAFC' });
    T(g, -60, 46, cond2, { size: 16, weight: 700, fill: '#CBD5E1', font: FB });
    g.box = box; g.ic = ic;
    return g;
  };

  let sgBolt = null, bjRays = null, ldDrops = null, sySun = null;

  // City 1: Singapore (26–32°C, storm cloud + lightning)
  const cSG = mkCity(-174, -72, '新加坡', 'Xīnjiāpō · Equator', '26–32°C', '上午多云 · 雷阵雨', '很潮湿 (humid)', '#2EC4B6', g => {
    E('ellipse', { cx: 0, cy: -8, rx: 32, ry: 18, fill: '#64748B' }, g);
    E('circle', { cx: -16, cy: -16, r: 16, fill: '#94A3B8' }, g);
    E('circle', { cx: 12, cy: -18, r: 18, fill: '#CBD5E1' }, g);
    sgBolt = bolt(g, 0.34, '#FFE45C'); tr(sgBolt, 2, 22, 0.34);
  });

  // City 2: Beijing (−6–2°C, sun + strong wind streaks)
  const cBJ = mkCity(174, -72, '北京', 'Běijīng · N. Winter', '−6–2°C', '晴天 · 刮大风', '零下六度到两度 (干燥)', '#38BDF8', g => {
    bjRays = G(g);
    E('circle', { cx: -12, cy: -14, r: 16, fill: '#FBBF24' }, bjRays);
    for (let i = 0; i < 8; i++) {
      const a = i * TAU / 8;
      E('line', { x1: -12 + Math.cos(a) * 20, y1: -14 + Math.sin(a) * 20, x2: -12 + Math.cos(a) * 26, y2: -14 + Math.sin(a) * 26, stroke: '#FBBF24', 'stroke-width': 3, 'stroke-linecap': 'round' }, bjRays);
    }
    E('path', { d: 'M-24,14 Q0,8 22,14 M-18,26 Q4,20 28,26', fill: 'none', stroke: '#7DD3FC', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  });

  // City 3: London (4–9°C, fog bands + drizzle)
  const cLD = mkCity(-174, 134, '伦敦', 'Lúndūn · N. Winter', '4–9°C', '有雾 · 阴转小雨', '有点儿冷 (chilly)', '#A882FF', g => {
    E('ellipse', { cx: 0, cy: -14, rx: 30, ry: 16, fill: '#94A3B8' }, g);
    E('line', { x1: -28, y1: 10, x2: 28, y2: 10, stroke: '#CBD5E1', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.7 }, g);
    ldDrops = G(g);
    [-14, 0, 14].forEach(dx => E('line', { x1: dx, y1: 18, x2: dx - 4, y2: 30, stroke: '#60A5FA', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, ldDrops));
  });

  // City 4: Sydney (21–28°C, warm sun + cloud)
  const cSY = mkCity(174, 134, '悉尼', 'Xīní · S. Summer!', '21–28°C', '晴转多云', '暖和舒服 (warm!)', '#F5B731', g => {
    sySun = G(g); tr(sySun, 12, -16);
    E('circle', { r: 18, fill: '#FBBF24' }, sySun);
    E('ellipse', { cx: -8, cy: 6, rx: 28, ry: 16, fill: '#F8FAFC' }, g);
    E('circle', { cx: -18, cy: -2, r: 13, fill: '#F8FAFC' }, g);
  });

  const cities = [cSG, cBJ, cLD, cSY];

  /* 2. Southern Hemisphere December Map Card ('hemisphere') */
  const hemG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, hemG);
  T(hemG, 0, -188, 'SOUTHERN HEMISPHERE TRAP: 十二月 (DECEMBER)!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const bands = [
    ['NORTHERN WINTER (冷)', '北京 (−6–2°C)  ·  伦敦 (4–9°C)', 'Freezing wind, fog & winter drizzle!', '#38BDF8'],
    ['EQUATOR (全年热 · 潮湿)', '新加坡 (26–32°C)', 'Warm & humid all year round!', '#2EC4B6'],
    ['SOUTHERN SUMMER! (暖和)', '悉尼 (21–28°C)', 'December = SUMMER in Sydney! Don’t write 冷!', '#F59E0B'],
  ].map(([hd, ct, desc, col], i) => {
    const r = G(hemG); tr(r, 0, -96 + i * 116);
    E('rect', { x: -322, y: -46, width: 644, height: 96, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3.5 }, r);
    T(r, -298, -14, hd, { size: 21, weight: 800, fill: col });
    T(r, 298, -14, ct, { size: 22, weight: 800, anchor: 'end', fill: '#FFFFFF' });
    T(r, -298, 24, desc, { size: 19, weight: 700, fill: '#E2E8F0', font: FB });
    return r;
  });

  /* 3. Ranges (到) & 气温 高/低 + 32°C Gap ('gaodi') */
  const gdG = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, gdG);
  T(gdG, 0, -192, 'RANGES (到)  &  TEMPERATURES ARE 高 / 低!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -322, y: -158, width: 644, height: 96, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ZH.good, 'stroke-width': 3 }, gdG);
  T(gdG, 0, -120, 'Range: **A 到 B 度**  →  **零下六度到两度** (−6°C to 2°C)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(gdG, 0, -82, '✓ **气温高 / 气温低** (最高 / 最低气温)   ·   ✗ NEVER 气温大 / 小!', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B' });

  // 32°C comparison gap bar: Beijing -6°C vs Singapore 26°C
  E('rect', { x: -322, y: -36, width: 644, height: 244, rx: 16, fill: '#18243E', stroke: ZH.gold, 'stroke-width': 3 }, gdG);
  T(gdG, 0, 0, 'MINIMUM TEMP GAP: 26°C − (−6°C) = 32°C!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -250, y1: 68, x2: 250, y2: 68, stroke: '#64748B', 'stroke-width': 6, 'stroke-linecap': 'round' }, gdG);
  const gapBar = E('line', { x1: -220, y1: 68, x2: -220, y2: 68, stroke: '#F5B731', 'stroke-width': 10, 'stroke-linecap': 'round' }, gdG);
  E('circle', { cx: -220, cy: 68, r: 12, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 3 }, gdG);
  T(gdG, -220, 42, '北京 −6°C', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('circle', { cx: 220, cy: 68, r: 12, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 3 }, gdG);
  T(gdG, 220, 42, '新加坡 26°C', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(gdG, 0, 108, '← 32 degrees lower! →', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(gdG, 0, 152, '北京的最低气温比新加坡低三十二度！', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gdG, 0, 184, 'Běijīng de zuìdī qìwēn bǐ Xīnjiāpō dī sānshí’èr dù!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 4. Practical Advice ('advice') */
  const advCard = zhHanziCard(d.fg, '下午会下雨，出门别忘了带一把雨伞。', 'Xiàwǔ huì xià yǔ, chūmén bié wàng le dài yì bǎ yǔsǎn.', 'Use 应该 (should) or 别忘了 (don’t forget) to close with practical advice!', { w: 710, h: 255, hanziSize: 33, pinyinSize: 22, enSize: 21, tab: 'PRACTICAL ADVICE', tabCol: '#B45309', stroke: ZH.gold });

  /* 5. Worked 2-Sentence IGCSE Forecast ('worked') */
  const workCard = zhCard(d.fg,
    '**COMPLETE IGCSE MINI-FORECAST (FACT + ADVICE)**\n**明天新加坡的气温是二十五到三十一度，\n上午是晴天，下午会下大雨。\n出门的时候，你应该带一把雨伞。**\n(25–31°C · Sunny AM · Heavy rain PM · Bring an umbrella!)',
    { w: 715, size: 24, tab: 'WORKED IGCSE FORECAST', tabCol: '#0F766E', stroke: ZH.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage' })
    .shot(at('cities1') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('cities2') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('hemisphere') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('gaodi') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('advice') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(tvG, at('studio') + 0.06, end('cities2') + 0.2, 775, 388);
  d.pop(hemG, at('hemisphere') + 0.06, end('hemisphere') + 0.2, 775, 385);
  d.pop(gdG, at('gaodi') + 0.06, end('gaodi') + 0.2, 775, 385);
  d.pop(advCard, at('advice') + 0.06, end('advice') + 0.2, 780, 375);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);

    // Highlight active city tile on the 4-City TV Forecast Board
    let activeCity = -1;
    if (t >= at('cities1') && t < mid('cities1', 0.52)) activeCity = 0;
    else if (t >= mid('cities1', 0.52) && t < at('cities2')) activeCity = 1;
    else if (t >= at('cities2') && t < mid('cities2', 0.48)) activeCity = 2;
    else if (t >= mid('cities2', 0.48) && t <= end('cities2') + 0.3) activeCity = 3;

    cities.forEach((c, i) => {
      const dim = activeCity === -1 ? 1 : (i === activeCity ? 1 : 0.45);
      op(c, dim);
      attr(c.box, 'stroke-width', i === activeCity ? 5.5 : 3);
    });

    // Subtle live weather icon motion
    if (sgBolt) op(sgBolt, S.reduce ? 1 : (0.55 + 0.45 * Math.sin(t * 9)));
    if (ldDrops) tr(ldDrops, 0, S.reduce ? 0 : ((t * 14) % 8));
    if (sySun) tr(sySun, 12, -16, S.reduce ? 1 : (1 + 0.06 * Math.sin(t * 3)));

    // Hemisphere bands reveal
    bands.forEach((r, i) => op(r, P(t, mid('hemisphere', 0.08 + i * 0.22), 0.25, pop)));

    // 32°C gap bar animates across
    const gp = P(t, mid('gaodi', 0.42), 0.6, easeOut);
    attr(gapBar, 'x2', lerp(-220, 220, gp));
  };
});
