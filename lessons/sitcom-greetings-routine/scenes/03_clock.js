/* Scene 3: Telling the clock time (clock).
   Showpiece: Custom Animated SVG Mandarin Clock Face whose hands smoothly sweep across
   6:05 (六点零五分), 7:15 (七点一刻), 7:30 (七点半), 8:45 (八点三刻), and 7:55 (差五分八点)
   with glowing quarter markers and a red 差 subtraction arc! Plus Big-to-Small Zoom Ladder,
   5 Time-of-Day Arcs, 两点 vs 二点, Worked Conversions, and Singapore MRT board. */
scene('clock', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('tone'); d.who('laoshi'); d.who('brush'); d.who('chloe'); d.who('bao');

  /* 1. Big-to-Small Time Zoom Ladder ('ask') */
  const askG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, askG);
  T(askG, 0, -182, '现在几点？ (Xiànzài jǐ diǎn?) — BIG → SMALL ZOOM!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const zoomRows = [
    ['1. DAY', '每天', 'měitiān (every day)', ZH.sky, 600],
    ['2. PART OF DAY', '早上', 'zǎoshang (early morning)', ZH.gold, 520],
    ['3. HOUR', '七点', 'qī diǎn (7 o’clock)', ZH.crimson, 440],
    ['4. MINUTES', '半 / 一刻 / 分', 'bàn / yí kè / fēn', ZH.good, 360],
  ].map(([lbl, hz, py, col, w], i) => {
    const r = G(askG); tr(r, 0, -112 + i * 76);
    E('rect', { x: -w / 2, y: -28, width: w, height: 58, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -w / 2 + 20, 8, lbl, { size: 17, weight: 800, fill: col, font: FB });
    T(r, 12, 9, hz, { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(r, w / 2 - 18, 8, py, { size: 16, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
    return r;
  });
  T(askG, 0, 194, 'Result:  **每天早上七点半**  (7:30 every morning!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });

  /* 2. Five Time-of-Day Labels ('periods') */
  const perG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, perG);
  T(perG, 0, -188, 'PUT PART OF DAY BEFORE THE HOUR!', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pRows = [
    ['早上', 'zǎoshang', '~6:00–8:59', '早上六点半 (6:30 am)', '#FBBF24'],
    ['上午', 'shàngwǔ', '~9:00–11:59', '上午十点一刻 (10:15 am)', '#38BDF8'],
    ['中午', 'zhōngwǔ', '~12:00–12:59', '中午十二点 (12:00 pm)', '#FB923C'],
    ['下午', 'xiàwǔ', '~1:00–5:59', '下午两点二十分 (2:20 pm)', '#34D399'],
    ['晚上', 'wǎnshang', '~6:00–11:59', '晚上九点半 (9:30 pm)', '#A78BFA'],
  ].map(([hz, py, span, ex, col], i) => {
    const r = G(perG); tr(r, 0, -128 + i * 74);
    E('rect', { x: -322, y: -28, width: 644, height: 58, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, 9, hz, { size: 27, weight: 800, fill: '#FFFFFF' });
    T(r, -228, 8, py, { size: 19, weight: 700, fill: col, font: FB });
    T(r, -92, 8, span, { size: 18, weight: 700, fill: '#CBD5E1', font: FB });
    T(r, 304, 8, ex, { size: 19, weight: 700, anchor: 'end', fill: '#FFFFFF', font: FB });
    return r;
  });

  /* 3. 两点 vs 二点 ('liang') */
  const liangCmp = zhCompare(d.fg,
    { title: '✗ NEVER 二点!', body: '**二点半** ✗\n\n**点** (o’clock) acts like a measure word — never use **二** alone for 2:00!' },
    { title: '✓ ALWAYS 两点!', body: '**两点** (liǎng diǎn) = 2:00 ✓\n\nMulti-digit keeps **二**:\n**十二点** (12:00) · **二十分** (:20)' },
    { w: 730 });

  /* 4 & 5. Showpiece: Custom Animated SVG Mandarin Clock Face ('quarters' + 'cha') */
  const clkG = G(d.fg);
  E('rect', { x: -362, y: -242, width: 724, height: 484, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, clkG);
  const clkHead = T(clkG, 0, -198, 'MANDARIN CLOCK FACE: QUARTERS & 差', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Clock dial on left of panel (cx=-168, cy=16, r=104)
  const dialG = G(clkG); tr(dialG, -168, 18);
  E('circle', { r: 104, fill: '#FFFDF5', stroke: '#1E293B', 'stroke-width': 5.5 }, dialG);
  E('circle', { r: 95, fill: 'none', stroke: '#CBD5E1', 'stroke-width': 2 }, dialG);
  // Red 差 subtraction wedge (50..60 mins = 300..360 deg from top -> -60..0 deg)
  const chaArc = E('path', { d: 'M0,0 L-81,-47 A94,94 0 0,1 0,-94 Z', fill: 'rgba(239,68,68,0.28)', stroke: '#EF4444', 'stroke-width': 3 }, dialG);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU - Math.PI / 2;
    const major = i % 3 === 0;
    E('line', {
      x1: (Math.cos(a) * (major ? 78 : 86)).toFixed(1),
      y1: (Math.sin(a) * (major ? 78 : 86)).toFixed(1),
      x2: (Math.cos(a) * 94).toFixed(1),
      y2: (Math.sin(a) * 94).toFixed(1),
      stroke: major ? '#0F172A' : '#64748B', 'stroke-width': major ? 4 : 2.2,
    }, dialG);
  }
  // Dial numbers 12, 3, 6, 9
  T(dialG, 0, -56, '12', { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(dialG, 62, 7, '3', { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(dialG, 0, 71, '6', { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(dialG, -62, 7, '9', { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A' });
  // Outer callout badges around dial (cleanly spaced from left border and readout card!)
  T(dialG, 0, -118, '…点整 (:00)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dialG, 0, 134, '半 (:30 bàn)', { size: 18, weight: 800, anchor: 'middle', fill: '#FBBF24' });
  T(dialG, 114, 6, '一刻 :15', { size: 16, weight: 800, anchor: 'start', fill: '#34D399' });
  T(dialG, -114, 6, '三刻 :45', { size: 16, weight: 800, anchor: 'end', fill: '#38BDF8' });
  // Animated hands
  const hHand = E('line', { x1: 0, y1: 6, x2: 0, y2: -50, stroke: '#0F172A', 'stroke-width': 6.5, 'stroke-linecap': 'round' }, dialG);
  const mHand = E('line', { x1: 0, y1: 10, x2: 0, y2: -76, stroke: '#E11D48', 'stroke-width': 4, 'stroke-linecap': 'round' }, dialG);
  E('circle', { r: 6.5, fill: '#E11D48', stroke: '#0F172A', 'stroke-width': 2.5 }, dialG);

  // Right-side digital readout + live Mandarin panel
  const readG = G(clkG); tr(readG, 198, 8);
  E('rect', { x: -136, y: -154, width: 272, height: 320, rx: 16, fill: '#1C2A4A', stroke: ZH.jade, 'stroke-width': 3 }, readG);
  const digTxt = T(readG, 0, -96, '7:30', { size: 52, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hzTxt = T(readG, 0, -32, '七点半', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const pyTxt = T(readG, 0, 10, 'qī diǎn bàn', { size: 21, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  const note1 = T(readG, 0, 62, '1 刻 (kè) = 15 min', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const note2 = T(readG, 0, 94, '(water-clock notch 刂)', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const note3 = T(readG, 0, 134, '半 = half (:30)', { size: 19, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });

  const subStamp = zhStamp(d.fg, 'SUBTRACT!', '#EF4444');

  /* 6. Worked Conversions ('worked') */
  const workG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, workG);
  T(workG, 0, -176, 'WORKED CLOCK CONVERSIONS', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wRows = [
    ['2:30 pm', '下午两点半', 'xiàwǔ liǎng diǎn bàn  (下午 + 两点 + 半)', ZH.gold],
    ['7:50 am', '早上七点五十分', 'OR  早上差十分八点  (10 short of 8!)', ZH.crimson],
    ['3:15 pm', '下午三点一刻', 'xiàwǔ sān diǎn yí kè  (1 quarter = 15m)', ZH.good],
  ].map(([en, hz, py, col], i) => {
    const r = G(workG); tr(r, 0, -90 + i * 112);
    E('rect', { x: -322, y: -44, width: 644, height: 88, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -296, 8, en, { size: 28, weight: 800, fill: col });
    T(r, -138, -8, hz, { size: 30, weight: 800, fill: '#FFFFFF' });
    T(r, -138, 26, py, { size: 18, weight: 700, fill: '#CBD5E1', font: FB });
    return r;
  });

  /* 7. Singapore MRT Real-World Card ('mrt') */
  const mrtCard = zhHanziCard(d.fg, '每天早上七点一刻', 'měitiān zǎoshang qī diǎn yí kè', 'Orchard (乌节) → Clementi (金文泰) MRT · Big → Small every morning!', { w: 710, h: 245, hanziSize: 44, enSize: 21, tab: 'SINGAPORE MRT REAL LIFE', tabCol: '#0369A1', stroke: ZH.sky });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('periods') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('liang') - 0.05, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'smug' } } })
    .shot(at('quarters') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('cha') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('mrt') - 0.05, { conf: 'bao', cast: { bao: { x: 255, y: 455, s: 1.02, mood: 'happy' } } });

  d.pop(askG, at('ask') + 0.06, end('ask') + 0.2, 775, 385);
  d.pop(perG, at('periods') + 0.06, end('periods') + 0.2, 775, 385);
  d.pop(liangCmp, at('liang') + 0.06, end('liang') + 0.2, 780, 365);
  d.pop(workG, at('worked') + 0.06, end('worked') + 0.2, 775, 385);
  d.pop(mrtCard, at('mrt') + 0.06, end('mrt') + 0.25, 780, 370);

  const setClock = (hr, min) => {
    const hDeg = ((hr % 12) + min / 60) * 30;
    const mDeg = min * 6;
    hHand.setAttribute('transform', `rotate(${hDeg.toFixed(1)})`);
    mHand.setAttribute('transform', `rotate(${mDeg.toFixed(1)})`);
  };

  return t => {
    d.upd(t);
    zoomRows.forEach((r, i) => op(r, P(t, mid('ask', 0.14 + i * 0.16), 0.24, pop)));
    pRows.forEach((r, i) => op(r, P(t, mid('periods', 0.08 + i * 0.15), 0.24, pop)));
    wRows.forEach((r, i) => op(r, P(t, mid('worked', 0.10 + i * 0.26), 0.26, pop)));

    // Clock Face stays up across quarters + cha
    const clkVis = win(t, at('quarters') - 0.05, end('cha') + 0.22, 0.22);
    op(clkG, clkVis);
    if (clkVis > 0) {
      tr(clkG, 775, 385, 0.96);
      const inCha = t >= at('cha') - 0.05;
      op(chaArc, inCha ? 1 : 0);
      if (!inCha) {
        setText(clkHead, 'MANDARIN CLOCK FACE: 分 · 一刻 · 半 · 三刻');
        const f = clamp((t - at('quarters')) / Math.max(0.1, end('quarters') - at('quarters')));
        if (f < 0.28) {
          setClock(6, 5);
          setText(digTxt, '6:05'); setText(hzTxt, '六点零五分'); setText(pyTxt, 'liù diǎn líng wǔ fēn');
          setText(note1, 'Use 零 (líng) for :05'); setText(note2, '6 o’clock zero-5 mins'); setText(note3, 'Never skip 零!');
        } else if (f < 0.58) {
          setClock(7, 15);
          setText(digTxt, '7:15'); setText(hzTxt, '七点一刻'); setText(pyTxt, 'qī diǎn yí kè');
          setText(note1, '1 刻 (kè) = 15 mins'); setText(note2, 'Ancient water-clock'); setText(note3, 'carved notch (刂)!');
        } else if (f < 0.80) {
          setClock(7, 30);
          setText(digTxt, '7:30'); setText(hzTxt, '早上七点半'); setText(pyTxt, 'zǎoshang qī diǎn bàn');
          setText(note1, '半 (bàn) = half (:30)'); setText(note2, 'Or 七点三十分'); setText(note3, 'Never say 两刻!');
        } else {
          setClock(8, 45);
          setText(digTxt, '8:45'); setText(hzTxt, '八点三刻'); setText(pyTxt, 'bā diǎn sān kè');
          setText(note1, '3 quarters = :45'); setText(note2, 'Or 差一刻九点'); setText(note3, '(quarter to 9!)');
        }
      } else {
        setText(clkHead, 'THE 差 (chà) TRAP: MINUTES TO THE NEXT HOUR!');
        const f2 = clamp((t - at('cha')) / Math.max(0.1, end('cha') - at('cha')));
        if (f2 < 0.65) {
          setClock(7, 55);
          setText(digTxt, '7:55'); setText(hzTxt, '差五分八点'); setText(pyTxt, 'chà wǔ fēn bā diǎn');
          setText(note1, '8:00 − 5 min = 7:55'); setText(note2, 'Short 5 mins of 8!'); setText(note3, 'NOT 8:05!');
        } else {
          setClock(7, 50);
          setText(digTxt, '7:50'); setText(hzTxt, '差十分八点'); setText(pyTxt, 'chà shí fēn bā diǎn');
          setText(note1, '8:00 − 10 min = 7:50'); setText(note2, 'Short 10 mins of 8!'); setText(note3, 'NOT 8:10!');
        }
      }
    }

    const stOn = t >= mid('cha', 0.42) && t <= end('cha') + 0.2;
    op(subStamp, stOn ? 1 : 0);
    if (stOn) { tr(subStamp, 775, 108, 0.80); subStamp.set(P(t, mid('cha', 0.42), 0.38, linear)); }
  };
});
