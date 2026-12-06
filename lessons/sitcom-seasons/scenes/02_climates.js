/* Scene 2: Comparing climates: 新加坡 vs 北京 (climates).
   Showpieces:
   1. Custom SVG Singapore vs Beijing Climate Thermometer Cards (live animated thermometers:
      Singapore steady 26–33°C tropical crimson vs Beijing sweeping −10°C icy blue to 37°C July!).
   2. 都 Word-Order Lock (一年四季都很热 ✓ vs 都一年四季很热 ✗)
   3. A + 比 + B + Adj (+ 得多) with giant NO 很 WITH 比! stamp + A 跟 B 一样 / 不一样
   4. Worked Climate Comparison + Real-World Twins (春城昆明 四季如春 & Singapore 22°C Monsoon). */
scene('climates', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('bao'); d.who('laoshi'); d.who('brush'); d.who('tone'); d.who('chloe');

  /* 1. Showpiece: Singapore vs Beijing Climate Thermometer Cards ('sg' & 'bj') */
  const climG = G(d.fg);
  E('rect', { x: -362, y: -242, width: 724, height: 484, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, climG);
  T(climG, 0, -198, 'CLIMATE SHOWDOWN: 新加坡 vs 北京 (气候比较)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Helper to build a climate thermometer card
  const mkThermCard = (cx, title, sub, stroke, badgeBg, facts) => {
    const g = G(climG); tr(g, cx, 10);
    E('rect', { x: -166, y: -180, width: 332, height: 356, rx: 18, fill: '#141E38', stroke, 'stroke-width': 3.5 }, g);
    E('rect', { x: -150, y: -164, width: 300, height: 42, rx: 10, fill: badgeBg }, g);
    T(g, 0, -135, title, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, -98, sub, { size: 17, weight: 800, anchor: 'middle', fill: stroke, font: FB });

    // Thermometer on left side of card (x = -124, yBot = 112, yTop = -68, h = 180)
    const tx = -124, yBot = 108, yTop = -68;
    E('rect', { x: tx - 13, y: yTop - 8, width: 26, height: yBot - yTop + 16, rx: 13, fill: '#0B1224', stroke: '#94A3B8', 'stroke-width': 3 }, g);
    const bulb = E('circle', { cx: tx, cy: yBot + 20, r: 24, fill: stroke, stroke: '#94A3B8', 'stroke-width': 3 }, g);
    const merc = E('rect', { x: tx - 7, y: yBot, width: 14, height: 10, rx: 6, fill: stroke }, g);
    const read = T(g, tx, yBot + 62, '30°C', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

    // Facts on right side of thermometer
    facts.forEach((f, i) => {
      T(g, -82, -52 + i * 48, f.top, { size: 19, weight: 800, fill: '#FFFFFF' });
      T(g, -82, -30 + i * 48, f.bot, { size: 15, weight: 700, fill: f.col || '#CBD5E1', font: FB });
    });

    g.setTemp = (deg, col) => {
      const f = clamp((deg + 15) / 55); // maps -15..40°C
      const h = lerp(16, yBot - yTop - 6, f);
      attr(merc, 'y', yBot - h + 8);
      attr(merc, 'height', h + 10);
      attr(merc, 'fill', col);
      attr(bulb, 'fill', col);
      setText(read, (deg < 0 ? '−' + Math.abs(Math.round(deg)) : Math.round(deg)) + '°C');
    };
    return g;
  };

  const sgCard = mkThermCard(-174, '新加坡 · Singapore (1°N)', '热带气候 · 一年四季如夏', '#F87171', '#991B1B', [
    { top: '一年四季都很热', bot: '26–33°C all year round', col: '#FCA5A5' },
    { top: '没有冬天 / 秋天', bot: 'No winter or autumn', col: '#FDE68A' },
    { top: '又热又潮湿', bot: 'Hot & humid · 常常下大雨', col: '#BAE6FD' },
    { top: '从来不下雪！', bot: 'Never snows!', col: '#F87171' },
  ]);

  const bjCard = mkThermCard(174, '北京 · Beijing (40°N)', '气候四季分明 (4 Seasons)', '#38BDF8', '#075985', [
    { top: '春暖花开 · 秋凉快', bot: 'Warm spring · cool autumn', col: '#4ADE80' },
    { top: '夏天炎热 35–37°C', bot: 'July hotter than SG (32°C)!', col: '#F87171' },
    { top: '冬天寒冷 −10°C', bot: 'Freezing & 干燥 (dry)', col: '#38BDF8' },
    { top: '冬天有时候下雪', bot: 'Sometimes snows!', col: '#BAE6FD' },
  ]);

  T(climG, 0, 218, 'Singapore steady 26–33°C   ↔   Beijing dramatic swing −10°C to 37°C!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 2. 都 Word-Order Lock ('doulock') */
  const douCmp = zhCompare(d.fg,
    { title: '✗ MISPLACED 都', body: '**新加坡都一年四季很热。** ✗\n\nNever put **都** (all) BEFORE\n**一年四季**!' },
    { title: '✓ 都 AFTER 一年四季', body: '**新加坡一年四季都很热。** ✓\n\nAdverb **都** stands AFTER\n**一年四季** and right before **很热**!' },
    { w: 740 });

  /* 3. Pattern 1: 比 Comparison + NO 很 Stamp ('bitrap') */
  const biG = G(d.fg);
  const biPat = zhPattern(biG, 'PATTERN 1:  A + 比 + B + ADJECTIVE (+ 得多 / 一点儿)', [
    { role: 'A', hanzi: '北京的冬天', pinyin: 'Běijīng dōngtiān', size: 22, col: ZH.sky },
    { role: 'THAN', hanzi: '比', pinyin: 'bǐ', size: 34, col: ZH.gold },
    { role: 'B', hanzi: '新加坡', pinyin: 'Xīnjiāpō', size: 25, col: ZH.crimson },
    { role: 'ADJ + DEGREE', hanzi: '冷得多', pinyin: 'lěng de duō', size: 25, col: ZH.good },
  ], { w: 730, stroke: ZH.gold });
  tr(biPat, 0, -112);
  const biWarn = zhCard(biG,
    '✗ **北京的冬天比新加坡很冷。**  (ILLEGAL **很**!)\n✓ **北京的冬天比新加坡冷。**  /  **冷得多！** (**得多** AFTER **冷**!)',
    { w: 730, size: 24, stroke: ZH.crimson, boldFill: '#FFE45C' });
  tr(biWarn, 0, 82);
  const biStamp = zhStamp(d.fg, 'NO 很 WITH 比!', '#EF4444');

  /* 4. Patterns 2 & 3: 跟…不一样 & 跟…一样 ('sameDiff') */
  const sdCmp = zhCompare(d.fg,
    { title: 'DIFFERENT · 跟…不一样', col: ZH.gold, body: '**A + 跟/和 + B + (很)不一样**\n\n**新加坡的气候跟北京很不一样。**\nXīnjiāpō de qìhòu gēn Běijīng hěn bù yíyàng.' },
    { title: 'SAME · 跟…一样 (+ Adj)', col: ZH.good, body: '**A + 跟/和 + B + 一样 (+ Adj)**\n\n**北京的夏天跟新加坡一样热！**\nBěijīng de xiàtiān gēn Xīnjiāpō yíyàng rè!' },
    { w: 744 });

  /* 5. Worked Climate Comparison ('worked') */
  const workCard = zhCard(d.fg,
    '**WORKED EXAMPLE — CLIMATE COMPARISON**\n**新加坡的气候跟北京不一样，**\n**北京的冬天比新加坡冷得多。**\nXīnjiāpō de qìhòu gēn Běijīng bù yíyàng,\nBěijīng de dōngtiān bǐ Xīnjiāpō lěng de duō.',
    { w: 710, size: 25, tab: 'WORKED EXAMPLE', tabCol: '#0369A1', stroke: ZH.sky, boldFill: '#FFE45C' });

  /* 6. Real-World Climate Twins ('realworld') */
  const rwCmp = zhCompare(d.fg,
    { title: '春城昆明 · 四季如春', col: ZH.good, body: 'Kunming (Yunnan, **1,900 m**):\n**18–22°C** all year round!\n\nNicknamed **春城** ("Spring City")\n— like spring all year (**四季如春**)!' },
    { title: '新加坡 22°C MONSOON', col: ZH.sky, body: 'Dec–Jan Northeast Monsoon dips\nto **二十二度 (22°C)** with rain!\n\nOrchard Road happily wears\n**毛衣** (jumpers) & **外套** (jackets)!' },
    { w: 740 });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('bj') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('doulock') - 0.05, { set: 'room', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('bitrap') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('samediff') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('realworld') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(douCmp, at('doulock') + 0.06, end('doulock') + 0.2, 775, 375);
  d.pop(biG, at('bitrap') + 0.06, end('bitrap') + 0.2, 780, 365);
  d.pop(sdCmp, at('samediff') + 0.06, end('samediff') + 0.2, 775, 380);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.2, 775, 370);
  d.pop(rwCmp, at('realworld') + 0.06, end('realworld') + 0.25, 775, 380);

  return t => {
    d.upd(t);

    // Climate Thermometer Cards span 'sg' -> end of 'bj'
    const cVis = win(t, at('sg') - 0.05, end('bj') + 0.22, 0.22);
    op(climG, cVis);
    if (cVis > 0) {
      tr(climG, 775, 385, 0.96);
      // Singapore mercury hovers smoothly 26–33°C
      const sgDeg = S.reduce ? 32 : 29.5 + 3.5 * Math.sin(t * 1.4);
      sgCard.setTemp(sgDeg, '#EF4444');

      // Beijing card dims gently during 'sg', lights up & sweeps -10 -> 37°C during 'bj'
      const bjOn = t >= at('bj') - 0.08;
      op(sgCard, bjOn ? 0.65 : 1);
      op(bjCard, bjOn ? 1 : 0.35);
      const pSweep = bjOn ? P(t, mid('bj', 0.15), Math.max(2.0, (end('bj') - at('bj')) * 0.6), ease) : 0;
      const bjDeg = lerp(-10, 37, pSweep);
      const bjCol = bjDeg < 5 ? '#38BDF8' : (bjDeg < 22 ? '#4ADE80' : '#EF4444');
      bjCard.setTemp(bjDeg, bjCol);
    }

    const stOn = t >= mid('bitrap', 0.42) && t <= end('bitrap') + 0.2;
    op(biStamp, stOn ? 1 : 0);
    if (stOn) { tr(biStamp, 780, 588, 0.88); biStamp.set(P(t, mid('bitrap', 0.42), 0.38, linear)); }
  };
});
