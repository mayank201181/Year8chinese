/* Scene 4: Bargaining, 有点儿 vs 一点儿 & discounts (bargain).
   Showpiece: 有点儿 (BEFORE = complaint) vs 一点儿 (AFTER = polite request) Grammar Lock,
   Live 打折 Chinese Discount Calculator (打八折 = PAY 80% = 20% off, ¥50 × 0.8 = ¥40),
   Checkout Loop & 找钱, Worked Mango Bargain Till (20 − 18 = 2 → 找您两块钱), and Cashless QR Bonus. */
scene('bargain', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('bao'); d.who('chloe'); d.who('laoshi'); d.who('brush'); d.who('tone');

  /* 1. 贵 (cowrie shell 贝) & 便宜 (piányi!) ('prices') */
  const prG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, prG);
  T(prG, 0, -184, 'WET-MARKET BARGAINING: 贵 vs 便宜', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const guiBox = G(prG); tr(guiBox, -168, 22);
  E('rect', { x: -158, y: -165, width: 316, height: 334, rx: 18, fill: '#3B1422', stroke: '#FB7185', 'stroke-width': 3.5 }, guiBox);
  T(guiBox, 0, -96, '贵', { size: 84, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(guiBox, 0, -40, 'guì · expensive', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: -134, y: -14, width: 268, height: 146, rx: 14, fill: 'rgba(0,0,0,0.28)', stroke: '#FBBF24', 'stroke-width': 2.5 }, guiBox);
  T(guiBox, 0, 22, 'SHELL RADICAL: 贝', { size: 20, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(guiBox, 0, 58, 'Cowrie shells (贝) were\nancient Chinese money —\nlots of shells = expensive!', { size: 17, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB, lh: 25 });

  const pyBox = G(prG); tr(pyBox, 168, 22);
  E('rect', { x: -158, y: -165, width: 316, height: 334, rx: 18, fill: '#122B22', stroke: '#34D399', 'stroke-width': 3.5 }, pyBox);
  T(pyBox, 0, -96, '便宜', { size: 74, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pyBox, 0, -40, 'piányi · cheap', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: -134, y: -14, width: 268, height: 146, rx: 14, fill: 'rgba(0,0,0,0.28)', stroke: '#34D399', 'stroke-width': 2.5 }, pyBox);
  T(pyBox, 0, 22, 'PRONUNCIATION TRAP!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pyBox, 0, 62, '✓ ALWAYS piányi', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(pyBox, 0, 102, '✗ NEVER biànyí!', { size: 22, weight: 800, anchor: 'middle', fill: '#FB7185', font: FB });

  /* 2. 太 + Adj + 了 ('taile') */
  const tlWrap = G(d.fg);
  const tlPat = zhPattern(tlWrap, 'DRAMATIC REACTIONS: 太 + ADJ + 了', [
    { role: 'TOO / SO', hanzi: '太', pinyin: 'tài', size: 34, col: ZH.crimson },
    { role: 'ADJECTIVE', hanzi: '贵 / 甜 / 好吃', pinyin: 'guì / tián / hǎochī', size: 22, col: ZH.gold },
    { role: 'EXCLAMATION', hanzi: '了！', pinyin: 'le!', size: 34, col: ZH.jade },
  ], { w: 730 });
  tr(tlPat, 0, -86);
  const tlEx = G(tlWrap); tr(tlEx, 0, 112);
  E('rect', { x: -365, y: -76, width: 730, height: 156, rx: 18, fill: 'rgba(16,24,44,0.96)', stroke: ZH.gold, 'stroke-width': 3.5 }, tlEx);
  T(tlEx, 0, -34, '**太贵了！**  (Tài guì le! — Too expensive!)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FB7185' });
  T(tlEx, 0, 10, '**太甜了！**  (Tài tián le! — So sweet!)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(tlEx, 0, 52, '**太好吃了！**  (Tài hǎochī le! — So delicious!)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });

  /* 3 & 4. Showpiece 1: 有点儿 BEFORE vs 一点儿 AFTER ('contrast' + 'request') */
  const posG = G(d.fg);
  E('rect', { x: -362, y: -236, width: 724, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, posG);
  const posHead = T(posG, 0, -190, 'POSITION LOCK: 有点儿 + ADJ  vs  ADJ + 一点儿', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const leftPos = G(posG); tr(leftPos, -174, 24);
  const lpBg = E('rect', { x: -166, y: -170, width: 332, height: 344, rx: 18, fill: '#3B1422', stroke: '#FB7185', 'stroke-width': 4 }, leftPos);
  T(leftPos, 0, -126, 'BEFORE ADJ: 有点儿', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(leftPos, 0, -96, 'yǒudiǎnr = mild complaint', { size: 17, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  E('rect', { x: -146, y: -74, width: 292, height: 68, rx: 12, fill: 'rgba(0,0,0,0.3)' }, leftPos);
  T(leftPos, 0, -40, '榴莲有点儿贵。', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(leftPos, 0, -15, 'Durian is a bit pricey.', { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  E('rect', { x: -146, y: 8, width: 292, height: 68, rx: 12, fill: 'rgba(0,0,0,0.3)' }, leftPos);
  T(leftPos, 0, 42, '草莓有点儿酸。', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(leftPos, 0, 67, 'Strawberries are a bit sour.', { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(leftPos, 0, 124, '✗ NEVER 有点儿便宜!', { size: 21, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(leftPos, 0, 152, '(Nobody complains it’s cheap!)', { size: 15, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });

  const rightPos = G(posG); tr(rightPos, 174, 24);
  const rpBg = E('rect', { x: -166, y: -170, width: 332, height: 344, rx: 18, fill: '#122B22', stroke: '#34D399', 'stroke-width': 4 }, rightPos);
  T(rightPos, 0, -126, 'AFTER ADJ: 一点儿', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rightPos, 0, -96, 'yìdiǎnr = polite request', { size: 17, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  E('rect', { x: -146, y: -74, width: 292, height: 74, rx: 12, fill: 'rgba(0,0,0,0.3)' }, rightPos);
  T(rightPos, 0, -42, '老板，便宜一点儿吧！', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rightPos, 0, -14, 'Make it a bit cheaper, go on!', { size: 16, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  E('rect', { x: -146, y: 14, width: 292, height: 74, rx: 12, fill: 'rgba(0,0,0,0.3)' }, rightPos);
  T(rightPos, 0, 46, '可以便宜一点儿吗？', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rightPos, 0, 74, 'Could it be a little cheaper?', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(rightPos, 0, 124, 'Compliment + Qty + 吧:', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(rightPos, 0, 152, '真新鲜！买两盒，便宜一点儿吧！', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* 5. Showpiece 2: Live Chinese Discount Calculator ('discount') */
  const discG = G(d.fg);
  E('rect', { x: -358, y: -235, width: 716, height: 470, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -186, 'CHINESE DISCOUNT TRAP: 打折 (dǎ zhé)', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(discG, 0, -148, 'Mandarin states the FRACTION YOU PAY — NOT the % off!', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Big visual flow: ¥50 -> 打八折 (× 0.8) -> ¥40
  const tag50 = G(discG); tr(tag50, -236, -34);
  E('rect', { x: -84, y: -58, width: 168, height: 116, rx: 16, fill: '#FEF3C7', stroke: '#D97706', 'stroke-width': 4 }, tag50);
  T(tag50, 0, -16, 'ORIGINAL', { size: 16, weight: 800, anchor: 'middle', fill: '#92400E', font: FB });
  T(tag50, 0, 32, '¥50', { size: 48, weight: 800, anchor: 'middle', fill: '#78350F' });

  const midBadge = G(discG); tr(midBadge, 0, -34);
  E('rect', { x: -116, y: -58, width: 232, height: 116, rx: 16, fill: '#991B1B', stroke: '#FFE45C', 'stroke-width': 4 }, midBadge);
  T(midBadge, 0, -12, '打八折', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(midBadge, 0, 22, 'PAY 80% (× 0.8)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(midBadge, 0, 46, '= 20% OFF!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const tag40 = G(discG); tr(tag40, 236, -34);
  E('rect', { x: -84, y: -58, width: 168, height: 116, rx: 16, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 4 }, tag40);
  T(tag40, 0, -16, 'YOU PAY', { size: 16, weight: 800, anchor: 'middle', fill: '#A7F3D0', font: FB });
  T(tag40, 0, 32, '¥40', { size: 48, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Quick-multiply strip
  const qMult = [
    ['打七折', 'Pay 70% (× 0.7)', '30% OFF', ZH.sky],
    ['打九折', 'Pay 90% (× 0.9)', '10% OFF', ZH.good],
    ['打七五折', 'Pay 75% (× 0.75)', '25% OFF', ZH.lilac],
  ].map(([hz, mult, off, col], i) => {
    const c = G(discG); tr(c, -220 + i * 220, 128);
    E('rect', { x: -98, y: -58, width: 196, height: 120, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, c);
    T(c, 0, -16, hz, { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(c, 0, 16, mult, { size: 17, weight: 700, anchor: 'middle', fill: col, font: FB });
    T(c, 0, 44, off, { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    return c;
  });
  const pay80Stamp = zhStamp(d.fg, 'PAY 80%!', '#22C55E');

  /* 6. Checkout Loop & 找钱 ('checkout') */
  const chkG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, chkG);
  T(chkG, 0, -184, 'CHECKOUT LOOP & CHANGE (找钱 zhǎo qián)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const chkRows = [
    ['SELLER', '还要别的吗？  (Hái yào bié de ma?)', 'Anything else?', ZH.gold],
    ['BUYER', '不要了，够了。一共多少钱？', 'Enough. How much in total?', ZH.sky],
    ['BUYER', '给您二十块钱。  (Gěi nín èrshí kuài.)', 'Here is 20 yuan for you.', ZH.lilac],
    ['SELLER', '一共十八块，找您两块！', '18 total — 2 yuan change!', ZH.good],
  ].map(([spk, hz, en, col], i) => {
    const r = G(chkG); tr(r, 0, -112 + i * 78);
    E('rect', { x: -324, y: -30, width: 648, height: 64, rx: 13, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, -304, 6, spk, { size: 15, weight: 800, fill: col, font: FB });
    T(r, -220, 6, hz, { size: 20, weight: 800, fill: '#FFFFFF' });
    T(r, 306, 6, en, { size: 16, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
    return r;
  });
  T(chkG, 0, 194, '找 (zhǎo) in 找钱 = ‘balance the account difference’ (give change)!', { size: 18, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 7. Worked Mango Bargain & Change ('worked') */
  const wmG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, wmG);
  T(wmG, 0, -184, 'WORKED BARGAIN + CHANGE RECEIPT', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wmRows = [
    ['1. Original (芒果)', '十块钱一斤 × 两斤  =  20 yuan', ZH.gold],
    ['2. Bargain!', '老板，便宜一点儿吧！ → 两斤十八块 (18 yuan!)', ZH.sky],
    ['3. Change (找钱)', 'Pay 20 − Total 18  =  2 yuan change!', ZH.crimson],
    ['4. Seller says:', '✓ 找您两块钱！ (Zhǎo nín liǎng kuài qián — use 两!)', ZH.good],
  ].map(([lbl, val, col], i) => {
    const r = G(wmG); tr(r, 0, -108 + i * 92);
    E('rect', { x: -324, y: -36, width: 648, height: 74, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -300, -4, lbl, { size: 20, weight: 800, fill: col, font: FB });
    T(r, -300, 24, val, { size: 21, weight: 800, fill: '#FFFFFF' });
    return r;
  });

  /* 8. Cashless QR Bonus ('cashless') */
  const qrG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, qrG);
  T(qrG, 0, -164, 'CASHLESS MARKETS IN CHINA: SCAN & PAY!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Draw two stylized mini QR code plaques (WeChat Green & Alipay Blue)
  const drawQR = (cx, col, title) => {
    const q = G(qrG); tr(q, cx, -16);
    E('rect', { x: -92, y: -92, width: 184, height: 184, rx: 16, fill: col, stroke: '#FFFFFF', 'stroke-width': 3.5 }, q);
    E('rect', { x: -64, y: -70, width: 128, height: 128, rx: 8, fill: '#FFFFFF' }, q);
    // Corner finder squares + pattern dots
    [[-52, -58], [20, -58], [-52, 14]].forEach(([qx, qy]) => {
      E('rect', { x: qx, y: qy, width: 32, height: 32, fill: '#0F172A' }, q);
      E('rect', { x: qx + 6, y: qy + 6, width: 20, height: 20, fill: '#FFFFFF' }, q);
      E('rect', { x: qx + 11, y: qy + 11, width: 10, height: 10, fill: '#0F172A' }, q);
    });
    [[-10, -46], [4, -32], [-10, -18], [8, -10], [26, -6], [4, 10], [24, 18], [38, 30], [10, 32]].forEach(([dx, dy]) =>
      E('rect', { x: dx, y: dy, width: 11, height: 11, fill: '#0F172A' }, q));
    T(q, 0, 82, title, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  };
  drawQR(-148, '#16A34A', 'WeChat Pay 微信');
  drawQR(148, '#0284C7', 'Alipay 支付宝');
  T(qrG, 0, 128, 'Scan exact totals like **八块六毛** (¥8.60) in two seconds!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(qrG, 0, 166, 'Beijing & Chengdu veg stalls — zero loose 毛 coins needed!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('taile') - 0.05, { conf: 'chloe', cast: { chloe: { x: 255, y: 465, s: 1.02, mood: 'shock' } } })
    .shot(at('contrast') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('request') - 0.05, { set: 'room', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('discount') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('checkout') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('cashless') - 0.05, { conf: 'bao', cast: { bao: { x: 255, y: 455, s: 1.02, mood: 'happy' } } });

  d.pop(prG, at('prices') + 0.06, end('prices') + 0.2, 775, 385);
  d.pop(tlWrap, at('taile') + 0.06, end('taile') + 0.2, 778, 385);
  d.pop(discG, at('discount') + 0.06, end('discount') + 0.2, 778, 385);
  d.pop(chkG, at('checkout') + 0.06, end('checkout') + 0.2, 775, 385);
  d.pop(wmG, at('worked') + 0.06, end('worked') + 0.2, 775, 385);
  d.pop(qrG, at('cashless') + 0.06, end('cashless') + 0.25, 778, 380);

  return t => {
    d.upd(t);
    op(guiBox, P(t, mid('prices', 0.16), 0.28, pop));
    op(pyBox, P(t, mid('prices', 0.56), 0.28, pop));
    qMult.forEach((c, i) => op(c, P(t, mid('discount', 0.38 + i * 0.11), 0.24, pop)));
    chkRows.forEach((r, i) => op(r, P(t, mid('checkout', 0.10 + i * 0.20), 0.24, pop)));
    wmRows.forEach((r, i) => op(r, P(t, mid('worked', 0.08 + i * 0.22), 0.24, pop)));

    // 有点儿 vs 一点儿 stays across contrast + request
    const posVis = win(t, at('contrast') - 0.05, end('request') + 0.22, 0.22);
    op(posG, posVis);
    if (posVis > 0) {
      tr(posG, 775, 385, 0.96);
      const inReq = t >= at('request') - 0.05;
      op(leftPos, inReq ? 0.52 : 1);
      op(rightPos, inReq ? P(t, at('request'), 0.35, pop) : 0.22);
      attr(lpBg, 'stroke-width', inReq ? 2.5 : 5);
      attr(rpBg, 'stroke-width', inReq ? 5 : 2.5);
      setText(posHead, inReq ? 'POLITE REQUEST: ADJ + 一点儿 + 吧!' : 'MILD COMPLAINT: 有点儿 + ADJ (NEVER 便宜!)');
    }

    const stOn = t >= mid('discount', 0.34) && t <= end('discount') + 0.2;
    op(pay80Stamp, stOn ? 1 : 0);
    if (stOn) { tr(pay80Stamp, 778, 114, 0.78); pay80Stamp.set(P(t, mid('discount', 0.34), 0.36, linear)); }
  };
});
