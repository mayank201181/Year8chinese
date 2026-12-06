/* Scene 3: Weights (斤 vs 公斤) & Chinese money (weights).
   Showpiece: Custom Animated SVG Market Balance Scale balancing 1 公斤 (1 kg) against 两斤 (500 g + 500 g),
   then tipping across 半斤 (250 g) and 一斤半 (750 g)! Plus Written (元/角) vs Spoken (块/毛) Price Tag,
   Spoken Shorthand Trap (三块五 = $3.50 NEVER $3.05), 两 vs 二 at the Stall, 买 vs 卖 (十 extra stock),
   and Worked Market Calculations (2 × 6.50 = 13; 8 + 25 = 33)! */
scene('weights', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('bao'); d.who('tone'); d.who('brush'); d.who('chloe');

  /* 1 & 2. Showpiece: Custom Animated SVG Market Balance Scale ('scale' + 'halves') */
  const scaleG = G(d.fg);
  E('rect', { x: -362, y: -242, width: 724, height: 484, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, scaleG);
  const scHead = T(scaleG, 0, -196, 'MARKET WEIGHTS: 1 公斤 (1 kg) = 两斤 (2 × 500 g)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Balance stand & animated pivoting beam
  const stand = G(scaleG); tr(stand, 0, 12);
  E('rect', { x: -115, y: 108, width: 230, height: 22, rx: 8, fill: '#92400E', stroke: '#F59E0B', 'stroke-width': 3 }, stand);
  E('rect', { x: -12, y: -64, width: 24, height: 174, rx: 6, fill: '#B45309', stroke: '#F59E0B', 'stroke-width': 3 }, stand);
  E('polygon', { points: '0,-82 -18,-56 18,-56', fill: '#FDE68A', stroke: '#92400E', 'stroke-width': 3 }, stand);

  const beamG = G(stand); tr(beamG, 0, -64);
  E('rect', { x: -235, y: -9, width: 470, height: 18, rx: 9, fill: '#F5B731', stroke: '#78350F', 'stroke-width': 3 }, beamG);
  E('circle', { r: 12, fill: '#FFF7E8', stroke: '#78350F', 'stroke-width': 3.5 }, beamG);

  // Left pan (counter-rotates so tray stays level!)
  const panL = G(beamG); tr(panL, -196, 6);
  E('line', { x1: 0, y1: 0, x2: -46, y2: 78, stroke: '#CBD5E1', 'stroke-width': 3 }, panL);
  E('line', { x1: 0, y1: 0, x2: 46, y2: 78, stroke: '#CBD5E1', 'stroke-width': 3 }, panL);
  E('path', { d: 'M-64,78 Q0,104 64,78 Z', fill: '#E2E8F0', stroke: '#475569', 'stroke-width': 3 }, panL);
  E('rect', { x: -54, y: 24, width: 108, height: 54, rx: 10, fill: '#0F766E', stroke: '#5EEAD4', 'stroke-width': 3 }, panL);
  const leftTop = T(panL, 0, 48, '一公斤', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const leftBot = T(panL, 0, 69, '1,000 g', { size: 16, weight: 700, anchor: 'middle', fill: '#99F6E4', font: FB });

  // Right pan
  const panR = G(beamG); tr(panR, 196, 6);
  E('line', { x1: 0, y1: 0, x2: -46, y2: 78, stroke: '#CBD5E1', 'stroke-width': 3 }, panR);
  E('line', { x1: 0, y1: 0, x2: 46, y2: 78, stroke: '#CBD5E1', 'stroke-width': 3 }, panR);
  E('path', { d: 'M-64,78 Q0,104 64,78 Z', fill: '#E2E8F0', stroke: '#475569', 'stroke-width': 3 }, panR);
  E('rect', { x: -58, y: 24, width: 116, height: 54, rx: 10, fill: '#991B1B', stroke: '#FCA5A5', 'stroke-width': 3 }, panR);
  const rightTop = T(panR, 0, 48, '两斤', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const rightBot = T(panR, 0, 69, '500g + 500g', { size: 15, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Bottom readout bar inside scaleG
  const scBar = G(scaleG); tr(scBar, 0, 184);
  E('rect', { x: -332, y: -38, width: 664, height: 76, rx: 14, fill: '#1C2A4A', stroke: ZH.jade, 'stroke-width': 3 }, scBar);
  const scNote1 = T(scBar, 0, -6, '1 斤 (yì jīn) = 500 g   |   1 公斤 (1 kg) = 两斤 (2 jin)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const scNote2 = T(scBar, 0, 24, 'Buying 一公斤 from a per-斤 sign? Multiply the price by 2!', { size: 18, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 3. Written (元/角) vs Spoken (块/毛) Money ('money') */
  const monG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, monG);
  T(monG, 0, -184, 'WRITTEN (元/角) vs SPOKEN (块/毛) MONEY', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(monG, 0, -148, '1 元 (yuán) = 10 角 (jiǎo) = 100 分 (fēn)', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const mRows = [
    ['5.00', '五元 (wǔ yuán)', '五块(钱) (wǔ kuài)', '#38BDF8'],
    ['3.50', '三元五角 (sān yuán wǔ jiǎo)', '三块五毛 → 三块五!', '#56D69B'],
    ['12.80', '十二元八角', '十二块八毛 → 十二块八!', '#FBBF24'],
  ].map(([amt, wr, sp, col], i) => {
    const r = G(monG); tr(r, 0, -76 + i * 78);
    E('rect', { x: -326, y: -30, width: 652, height: 62, rx: 13, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, -304, 8, amt, { size: 26, weight: 800, fill: col });
    T(r, -206, 8, wr, { size: 20, weight: 700, fill: '#E2E8F0', font: FB });
    T(r, 306, 8, sp, { size: 21, weight: 800, anchor: 'end', fill: '#FFFFFF' });
    return r;
  });
  E('rect', { x: -326, y: 140, width: 652, height: 66, rx: 14, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 2.8 }, monG);
  T(monG, 0, 168, 'China 人民币 (RMB) & Singapore 新币 (SGD):', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(monG, 0, 195, 'Singaporeans ALSO say 五块钱 ($5) & 三块五 ($3.50)!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 4. Spoken Shorthand Trap ('shorthand') */
  const shortG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.bad, 'stroke-width': 4 }, shortG);
  T(shortG, 0, -176, 'SPOKEN SHORTHAND TRAPS — WATCH 毛 & 零!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sItems = [
    ['✓ 三块五  =  $3.50', 'Short for 三块五毛 — NEVER $3.05!', '#14532D', '#56D69B'],
    ['✓ 两块零五分  =  $2.05', 'Cents under 10 MUST insert 零 (líng)!', '#1E3A5F', '#38BDF8'],
    ['✗ 三块五钱   →   ✓ 三块五 / 三块五毛钱', 'If you add 钱 at the end, NEVER drop 毛!', '#4C1D24', '#FB7185'],
  ].map(([hd, bd, bg, col], i) => {
    const r = G(shortG); tr(r, 0, -90 + i * 112);
    E('rect', { x: -322, y: -44, width: 644, height: 90, rx: 15, fill: bg, stroke: col, 'stroke-width': 3 }, r);
    T(r, 0, -6, hd, { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(r, 0, 28, bd, { size: 19, weight: 700, anchor: 'middle', fill: col, font: FB });
    return r;
  });
  const trapStamp = zhStamp(d.fg, '$3.50 NOT $3.05!', '#EF4444');

  /* 5. 两 vs 二 at the Stall ('lianger') */
  const leCmp = zhCompare(d.fg,
    { title: '✓ 两 BEFORE MEASURE WORDS', body: '**两斤** (2 jin) · **两公斤** (2 kg)\n**两块钱** ($2) · **两毛** ($0.20)\n**两盒草莓** (2 punnets)\n\nStandalone 2 + measure word = **两**!', col: ZH.good },
    { title: '✓ 二 IN MULTI-DIGITS & BARE', body: '**十二块** ($12) · **二十块** ($20)\n**两块二** (liǎng kuài èr = **$2.20**!)\n\nWhen **毛** drops at the end, bare ‘2’ switches back to **二**!', col: ZH.gold },
    { w: 736 });

  /* 6. Asking Price & 买 vs 卖 ('ask') */
  const askG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, askG);
  T(askG, 0, -186, 'ASKING PRICE & THE 买 (BUY) vs 卖 (SELL) HOOK', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -326, y: -158, width: 652, height: 96, rx: 14, fill: '#1C2A4A', stroke: ZH.sky, 'stroke-width': 3 }, askG);
  T(askG, 0, -120, '请问，苹果多少钱一斤 / 一盒？  (How much per jin?)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(askG, 0, -82, '老板，这个西瓜怎么卖？  (Boss, how is this sold?)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Left box: 买 (buy)
  const buyB = G(askG); tr(buyB, -166, 78);
  E('rect', { x: -156, y: -116, width: 312, height: 238, rx: 16, fill: '#122B22', stroke: '#34D399', 'stroke-width': 3.5 }, buyB);
  T(buyB, 0, -34, '买', { size: 76, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(buyB, 0, 14, 'mǎi · 3rd tone · BUY', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(buyB, 0, 52, 'Empty basket on top\n— dipping in to BUY!', { size: 18, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB, lh: 26 });
  // Right box: 卖 (sell)
  const sellB = G(askG); tr(sellB, 166, 78);
  E('rect', { x: -156, y: -116, width: 312, height: 238, rx: 16, fill: '#3B1422', stroke: '#FB7185', 'stroke-width': 3.5 }, sellB);
  T(sellB, 0, -34, '卖', { size: 76, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sellB, 0, 14, 'mài · 4th tone · SELL', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(sellB, 0, 52, 'Extra stock 十 on top\n— shouting to SELL!', { size: 18, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB, lh: 26 });

  /* 7. Worked Sign Check ('worked1') */
  const w1G = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, w1G);
  T(w1G, 0, -166, 'WORKED SIGN CHECK: 斤 → 公斤', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Cardboard fruit sign
  E('rect', { x: -245, y: -136, width: 490, height: 102, rx: 12, fill: '#FEF3C7', stroke: '#B45309', 'stroke-width': 5 }, w1G);
  T(w1G, 0, -92, '苹果：6.50元 / 斤', { size: 34, weight: 800, anchor: 'middle', fill: '#78350F' });
  T(w1G, 0, -52, 'Vendor calls: “六块五一斤！” (6.50 per 500 g)', { size: 20, weight: 700, anchor: 'middle', fill: '#92400E', font: FB });
  // Calculation
  E('rect', { x: -315, y: -8, width: 630, height: 186, rx: 16, fill: '#1C2A4A', stroke: ZH.good, 'stroke-width': 3 }, w1G);
  T(w1G, 0, 38, 'Want 1 公斤 (1 kg)? Ask for 两斤 (2 jin)!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(w1G, 0, 88, '2 × 6.50  =  13 yuan', { size: 36, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(w1G, 0, 138, '十三块钱  (shísān kuài qián)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 8. Worked Two-Item Total ('worked2') */
  const w2G = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, w2G);
  T(w2G, 0, -176, 'WORKED MARKET TOTAL (一共多少钱？)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const w2Steps = [
    ['1. 1 公斤西红柿', '四块/斤 × 两斤 (2 jin)  =  8 yuan', ZH.crimson],
    ['2. 两盒草莓', '十二块五 (12.50) × 2  =  25 yuan', ZH.sky],
    ['3. 一共 (Altogether)', '8 + 25  =  33 yuan (三十三块钱!)', ZH.good],
  ].map(([item, calc, col], i) => {
    const r = G(w2G); tr(r, 0, -90 + i * 112);
    E('rect', { x: -322, y: -44, width: 644, height: 88, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -298, -6, item, { size: 24, weight: 800, fill: col });
    T(r, -298, 28, calc, { size: 22, weight: 800, fill: '#FFFFFF', font: FB });
    return r;
  });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('halves') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('money') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('shorthand') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('lianger') - 0.05, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'smug' } } })
    .shot(at('ask') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(monG, at('money') + 0.06, end('money') + 0.2, 775, 385);
  d.pop(shortG, at('shorthand') + 0.06, end('shorthand') + 0.2, 778, 385);
  d.pop(leCmp, at('lianger') + 0.06, end('lianger') + 0.2, 778, 365);
  d.pop(askG, at('ask') + 0.06, end('ask') + 0.2, 775, 385);
  d.pop(w1G, at('worked1') + 0.06, end('worked1') + 0.2, 775, 385);
  d.pop(w2G, at('worked2') + 0.06, end('worked2') + 0.25, 775, 385);

  const setTilt = deg => {
    beamG.setAttribute('transform', `translate(0 -64) rotate(${deg.toFixed(2)})`);
    panL.setAttribute('transform', `translate(-196 6) rotate(${(-deg).toFixed(2)})`);
    panR.setAttribute('transform', `translate(196 6) rotate(${(-deg).toFixed(2)})`);
  };

  return t => {
    d.upd(t);
    mRows.forEach((r, i) => op(r, P(t, mid('money', 0.10 + i * 0.22), 0.24, pop)));
    sItems.forEach((r, i) => op(r, P(t, mid('shorthand', 0.08 + i * 0.26), 0.24, pop)));
    w2Steps.forEach((r, i) => op(r, P(t, mid('worked2', 0.10 + i * 0.28), 0.26, pop)));

    // Balance scale across 'scale' and 'halves'
    const scVis = win(t, at('scale') - 0.05, end('halves') + 0.22, 0.22);
    op(scaleG, scVis);
    if (scVis > 0) {
      tr(scaleG, 775, 385, 0.96);
      if (t < at('halves') - 0.05) {
        const settle = Math.sin(clamp((t - at('scale')) / 2.2) * Math.PI * 2) * (1 - clamp((t - at('scale')) / 2.2)) * 9;
        setTilt(settle);
        setText(scHead, 'MARKET WEIGHTS: 1 公斤 (1 kg) = 两斤 (2 × 500 g)');
        setText(leftTop, '一公斤'); setText(leftBot, '1,000 g (1 kg)');
        setText(rightTop, '两斤'); setText(rightBot, '500 g + 500 g');
        setText(scNote1, '1 斤 (yì jīn) = 500 g   |   1 公斤 (1 kg) = 两斤 (2 jin)');
        setText(scNote2, 'Buying 一公斤 from a per-斤 sign? Multiply the price by 2!');
      } else {
        const f = clamp((t - at('halves')) / Math.max(0.1, end('halves') - at('halves')));
        if (f < 0.45) {
          setTilt(-9 * P(t, at('halves'), 0.45, ease));
          setText(scHead, 'HALF BEFORE 斤: 半斤 (bàn jīn) = 250 g!');
          setText(leftTop, '一斤'); setText(leftBot, '500 g');
          setText(rightTop, '半斤'); setText(rightBot, '250 g (0.5 jin)');
          setText(scNote1, '半斤 (bàn jīn) = 250 g (half a jin — 半 BEFORE 斤!)');
          setText(scNote2, 'Lighter than 1 斤 — half the per-斤 price!');
        } else {
          setTilt(9 * P(t, mid('halves', 0.45), 0.45, ease));
          setText(scHead, 'HALF AFTER 斤: 一斤半 (yì jīn bàn) = 750 g!');
          setText(leftTop, '一斤'); setText(leftBot, '500 g');
          setText(rightTop, '一斤半'); setText(rightBot, '750 g (1.5 jin)');
          setText(scNote1, '一斤半 (yì jīn bàn) = 750 g (1.5 jin — 半 AFTER 斤!)');
          setText(scNote2, 'Old SG kati (司马斤, 16 taels) → idiom 半斤八两!');
        }
      }
    }

    const stOn = t >= mid('shorthand', 0.25) && t <= end('shorthand') + 0.2;
    op(trapStamp, stOn ? 1 : 0);
    if (stOn) { tr(trapStamp, 778, 112, 0.72); trapStamp.set(P(t, mid('shorthand', 0.25), 0.36, linear)); }
  };
});
