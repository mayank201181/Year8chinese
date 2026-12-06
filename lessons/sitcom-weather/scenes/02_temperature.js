/* Scene 2: Temperatures, feelings & no 是 (temperature).
   Showpieces:
   1. Custom SVG Animated Thermometer sweeping from 零下十度 (−10°C) & 零下五度 (−5°C)
      through 零度 (0°C) and 二十四度 (24°C) up to 三十三度 (33°C) with live badge!
   2. 6 Weather Feelings tile grid (neutral-tone badges) + 2, 3, 4 Radical Temperature Dots ladder
   3. 很热 ✓ vs 是热 ✗ Trap Comparison + giant slamming 很热 ✓ vs 是热 ✗ Stamp!
   4. 很冷 Tone Sandhi, Singapore's 2 Climates (32°C vs 20°C MRT), and Harbin −12°C Worked Example. */
scene('temperature', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('tone'); d.who('bao'); d.who('brush'); d.who('chloe');

  /* 1. Showpiece: Custom SVG Animated Thermometer ('celsius' & 'subzero') */
  const thG = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, thG);
  T(thG, 0, -194, 'MANDARIN THERMOMETER: 零下五度 TO 三十三度', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Vertical glass tube on left side of panel (x = -225, bottom y = 114, top y = -138 => height 252)
  const tx = -225, yBot = 114, yTop = -138, tubeH = yBot - yTop; // 252 px
  E('rect', { x: tx - 18, y: yTop - 10, width: 36, height: tubeH + 20, rx: 18, fill: '#0F172A', stroke: '#94A3B8', 'stroke-width': 4 }, thG);
  const bulb = E('circle', { cx: tx, cy: yBot + 22, r: 28, fill: '#EF4444', stroke: '#94A3B8', 'stroke-width': 4 }, thG);
  const merc = E('rect', { x: tx - 10, y: yBot, width: 20, height: 10, rx: 8, fill: '#EF4444' }, thG);
  // Zero line across scale
  const tempToY = c => lerp(yBot - 12, yTop + 12, clamp((c + 18) / (33 + 18)));
  const yZero = tempToY(0);
  E('line', { x1: tx - 26, y1: yZero, x2: tx + 28, y2: yZero, stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, thG);

  // Reference markers alongside thermometer
  const marks = [
    { c: 33,  hz: '三十三度 (33°C)',  sub: '新加坡 · 太热了 / 潮湿', col: '#EF4444' },
    { c: 24,  hz: '二十四度 (24°C)',  sub: '空调 · 很舒服', col: '#F59E0B' },
    { c: 0,   hz: '零度 (0°C)',       sub: 'líng dù · Freezing point', col: '#2EC4B6' },
    { c: -5,  hz: '零下五度 (−5°C)',  sub: 'língxià wǔ dù (below zero)', col: '#38BDF8' },
    { c: -18, hz: '零下十八度 (−18°C)', sub: '哈尔滨 · 非常冷', col: '#818CF8' },
  ];
  const markEls = marks.map((m, idx) => {
    const my = tempToY(m.c);
    E('line', { x1: tx + 20, y1: my, x2: tx + 42, y2: my, stroke: m.col, 'stroke-width': 3 }, thG);
    const boxY = -126 + idx * 72;
    E('path', { d: `M${tx + 42},${my.toFixed(1)} L${tx + 72},${boxY}`, fill: 'none', stroke: m.col, 'stroke-width': 2, opacity: 0.6 }, thG);
    const row = G(thG); tr(row, 84, boxY);
    E('rect', { x: -232, y: -28, width: 472, height: 58, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: m.col, 'stroke-width': 2.5 }, row);
    T(row, -214, -1, m.hz, { size: 22, weight: 800, fill: '#FFFFFF' });
    T(row, -214, 21, m.sub, { size: 16, weight: 700, fill: m.col, font: FB });
    return row;
  });

  // Live readout badge cleanly below bulb (bulb bottom = 164; badge sits at y = 184..224)
  E('rect', { x: tx - 56, y: 180, width: 112, height: 42, rx: 12, fill: '#0F172A', stroke: ZH.gold, 'stroke-width': 2.5 }, thG);
  const degLabel = T(thG, tx, 210, '30°C', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 2. Six Essential Weather Feelings + Neutral Tones ('feelings') */
  const feelG = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, feelG);
  T(feelG, 0, -194, 'SIX ESSENTIAL WEATHER FEELINGS', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const feelItems = [
    ['热', 'rè', 'hot (灬 fire)', '#EF4444'],
    ['冷', 'lěng', 'cold (冫 ice)', '#38BDF8'],
    ['暖和', 'nuǎnhuo ★', 'warm (neutral huo!)', '#F59E0B'],
    ['凉快', 'liángkuai ★', 'cool (neutral kuai)', '#2EC4B6'],
    ['潮湿 / 干燥', 'cháoshī / gānzào', 'humid / dry', '#60A5FA'],
    ['舒服', 'shūfu ★', 'comfortable (neutral)', '#56D69B'],
  ].map(([hz, py, en, col], i) => {
    const cx = (i % 2 === 0 ? -168 : 168), cy = -104 + Math.floor(i / 2) * 114;
    const tile = G(feelG); tr(tile, cx, cy);
    E('rect', { x: -156, y: -46, width: 312, height: 96, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, tile);
    T(tile, -138, -2, hz, { size: hz.length > 3 ? 28 : 38, weight: 800, fill: '#FFFFFF' });
    T(tile, -138, 30, py, { size: 19, weight: 700, fill: col, font: FB });
    T(tile, 140, 26, en, { size: 16, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
    return tile;
  });
  T(feelG, 0, 208, '★ Neutral tone = light, short, unstressed second syllable (NOT hé!)', { size: 19, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* 3. 2, 3, 4 Radical Temperature Dots ('dots') */
  const dotG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, dotG);
  T(dotG, 0, -186, '2 · 3 · 4 RADICAL TEMPERATURE DOTS!', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dotRows = [
    ['2 DOTS · 冫', '冷 (lěng) · 凉 (liáng)', '2 ice crystals = FREEZING! (NEVER 3-dot 氵!)', '#38BDF8'],
    ['3 DOTS · 氵', '温 (wēn) · 潮湿 (cháoshī)', '3 liquid water drops = MOISTURE & HUMIDITY!', '#2EC4B6'],
    ['4 DOTS · 灬', '热 (rè)', '4 roaring flames underneath = BLAZING HOT!', '#EF4444'],
  ].map(([badge, hz, desc, col], i) => {
    const r = G(dotG); tr(r, 0, -86 + i * 116);
    E('rect', { x: -322, y: -46, width: 644, height: 96, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3.5 }, r);
    E('rect', { x: -306, y: -32, width: 176, height: 64, rx: 12, fill: col }, r);
    T(r, -218, 8, badge, { size: 23, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, -110, -4, hz, { size: 28, weight: 800, fill: '#FFFFFF' });
    T(r, -110, 28, desc, { size: 18, weight: 700, fill: '#CBD5E1', font: FB });
    return r;
  });

  /* 4. Showpiece: Golden No-是 Rule + 很热 ✓ vs 是热 ✗ Stamp ('noshi') */
  const shiCmp = zhCompare(d.fg,
    { title: '✗ NEVER 是 + ADJECTIVE', body: '**今天新加坡是热。** ✗\n**今天是冷。** ✗\n\nAdjectives are **stative verbs**;\nthey ALREADY mean "is"!' },
    { title: '✓ DEGREE ADVERB + ADJ', body: '**今天新加坡很热。** ✓\n**非常冷 / 有点儿冷** ✓\n**今天太热了！** ✓\n(Negative **不太热** drops **了**!)' },
    { w: 740 });
  const trapStamp = zhStamp(d.fg, '很热 ✓  vs  是热 ✗', '#22C55E');

  /* 5. 很冷 Tone Sandhi ('sandhi') */
  const sanCard = zhHanziCard(d.fg, '很冷  (hěn lěng  →  hén lěng)', '3rd tone + 3rd tone  →  spoken as 2nd ↗ + 3rd ∨', 'Smooth speech glides 很 up — still write Pinyin as hěn lěng!', { w: 700, h: 250, hanziSize: 38, pinyinSize: 24, enSize: 22, tab: 'TONE SANDHI CHECK', tabCol: '#BE123C', stroke: ZH.crimson });

  /* 6. Singapore's Two Climates ('indoor') */
  const indCmp = zhCompare(d.fg,
    { title: '乌节路 OUTSIDE · 32°C', col: ZH.bad, body: '**外面三十二度，太热了！**\nWàimiàn sānshí’èr dù, tài rè le!\n\nHot & humid (**潮湿**) tropical afternoon!' },
    { title: '地铁空调 INSIDE · 20°C / 24°C', col: ZH.sky, body: '**地铁空调二十度，太冷了！**\nDìtiě kōngtiáo èrshí dù, tài lěng le!\n\nClassroom at **二十四度很舒服** ✓' },
    { w: 740 });

  /* 7. Worked Example: Harbin −12°C ('worked') */
  const workCard = zhCard(d.fg,
    '**WORKED EXAMPLE — HARBIN (−12°C)**\n**哈尔滨今天的气温是零下十二度，非常冷。**\nHā’ěrbīn jīntiān de qìwēn shì língxià shí’èr dù, fēicháng lěng.\n(**是** links the number **零下十二度** — NEVER **冷**!)\nQuick check: −8°C = **零下八度** (língxià bā dù)',
    { w: 715, size: 24, tab: 'WORKED EXAMPLE', tabCol: '#0369A1', stroke: ZH.sky, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('subzero') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('feelings') - 0.05, { set: 'room', cast: { bao: { x: 210, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('dots') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('noshi') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'annoyed' } } })
    .shot(at('sandhi') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('indoor') - 0.05, { set: 'room', cast: { bao: { x: 210, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(thG, at('celsius') + 0.06, end('subzero') + 0.2, 775, 385);
  d.pop(feelG, at('feelings') + 0.06, end('feelings') + 0.2, 775, 385);
  d.pop(dotG, at('dots') + 0.06, end('dots') + 0.2, 775, 385);
  d.pop(shiCmp, at('noshi') + 0.06, end('noshi') + 0.2, 775, 335);
  d.pop(sanCard, at('sandhi') + 0.06, end('sandhi') + 0.2, 780, 375);
  d.pop(indCmp, at('indoor') + 0.06, end('indoor') + 0.2, 775, 380);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);

    // Animated thermometer temperature sweep: 0°C -> 33°C during celsius, then plunges to -5°C -> -18°C during subzero!
    let curC = 30;
    if (t < at('subzero')) {
      const p1 = P(t, at('celsius') + 0.3, Math.max(1.5, end('celsius') - at('celsius') - 0.8), ease);
      curC = lerp(0, 33, p1);
    } else {
      const p2 = P(t, at('subzero') + 0.15, Math.max(1.5, end('subzero') - at('subzero') - 0.8), ease);
      curC = lerp(0, -18, p2);
    }
    const curY = tempToY(curC);
    const col = curC <= 0 ? '#38BDF8' : (curC < 26 ? '#F59E0B' : '#EF4444');
    attr(merc, 'y', curY);
    attr(merc, 'height', Math.max(8, yBot - curY + 20));
    attr(merc, 'fill', col);
    attr(bulb, 'fill', col);
    const rounded = Math.round(curC);
    setText(degLabel, (rounded < 0 ? '−' + Math.abs(rounded) : String(rounded)) + '°C');
    attr(degLabel, 'fill', curC <= 0 ? '#7DD3FC' : '#FFE45C');
    markEls.forEach((el, i) => op(el, P(t, i < 3 ? mid('celsius', 0.1 + i * 0.2) : mid('subzero', 0.12 + (i - 3) * 0.3), 0.25, pop)));

    feelItems.forEach((tile, i) => op(tile, P(t, mid('feelings', 0.05 + i * 0.11), 0.22, pop)));
    dotRows.forEach((r, i) => op(r, P(t, mid('dots', 0.08 + i * 0.22), 0.26, pop)));

    const stOn = t >= mid('noshi', 0.40) && t <= end('noshi') + 0.2;
    op(trapStamp, stOn ? 1 : 0);
    if (stOn) { tr(trapStamp, 775, 580, 0.88); trapStamp.set(P(t, mid('noshi', 0.40), 0.38, linear)); }
  };
});
