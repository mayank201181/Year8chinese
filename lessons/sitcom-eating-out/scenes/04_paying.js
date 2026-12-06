/* Scene 4: Paying the bill & takeaway (paying).
   Showpiece: Custom SVG Animated Restaurant Bill-Paying Receipt printing the exact
   worked items (四道菜 68元 + 两碗米饭 4元 + 一壶绿茶 12元 = 一共 84元, Cash 100元,
   找您 16元)! Plus 买单/结账 & cowrie-shell 贝 radical, 3 Payment Modes,
   打包 vs 外卖, and 不但…而且… + 便宜 (piányi) pronunciation trap. */
scene('paying', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('tone'); d.who('chloe'); d.who('bao'); d.who('brush');

  /* 1. Calling for the Bill + Cowrie-Shell 贝 Radical ('bill') */
  const billG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, billG);
  T(billG, 0, -190, 'SETTLING THE BILL: 买单 & 结账', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const bTop = G(billG); tr(bTop, 0, -96);
  E('rect', { x: -326, y: -56, width: 652, height: 112, rx: 16, fill: '#1C2A4A', stroke: ZH.crimson, 'stroke-width': 3 }, bTop);
  T(bTop, 0, -14, '服务员，买单！   /   服务员，结账！', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bTop, 0, 22, 'Fúwùyuán, mǎidān!  /  Fúwùyuán, jiézhàng!  (Waiter, the bill please!)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(bTop, 0, 46, 'Origin: Cantonese “maai daan” (totalling up the bill) → nationwide!', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const bBot = G(billG); tr(bBot, 0, 92);
  E('rect', { x: -326, y: -102, width: 652, height: 204, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: ZH.gold, 'stroke-width': 3 }, bBot);
  T(bBot, -238, 18, '贝', { size: 92, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bBot, -238, 66, 'bèi (cowrie shell)', { size: 17, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(bBot, -145, -52, 'ANCIENT CHINA’S FIRST MONEY RADICAL:', { size: 19, weight: 800, fill: '#FFE45C', font: FB });
  T(bBot, -145, -14, '**账** (zhàng) — bill / account', { size: 22, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B' });
  T(bBot, -145, 24, '**贵** (guì) — expensive', { size: 22, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B' });
  T(bBot, -145, 62, 'Spot **贝** → value, trade, or payment!', { size: 20, weight: 700, fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  /* 2. Asking Total & 3 Payment Modes ('paymodes') */
  const payG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, payG);
  T(payG, 0, -190, '请问一共多少钱？ (HOW MUCH ALTOGETHER?)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pCards = [
    [-220, 8, '1. 现金', 'xiànjīn', 'CASH', '不好意思，\n我们只收现金。', ZH.gold],
    [0, 8, '2. 刷卡', 'shuākǎ', 'CARD', '这里可以\n刷卡吗？', ZH.sky],
    [220, 8, '3. 扫码 / 手机', 'shǒujī zhīfù', 'MOBILE / QR', 'WeChat · Alipay\nSGQR PayNow!', ZH.good],
  ].map(([x, y, hz, py, en, ex, col]) => {
    const b = G(payG); tr(b, x, y);
    E('rect', { x: -102, y: -148, width: 204, height: 296, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3.5 }, b);
    T(b, 0, -104, en, { size: 19, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(b, 0, -52, hz, { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, -20, py, { size: 17, weight: 700, anchor: 'middle', fill: col, font: FB });
    E('line', { x1: -76, y1: 6, x2: 76, y2: 6, stroke: col, 'stroke-width': 2, opacity: 0.45 }, b);
    T(b, 0, 50, ex, { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 28 });
    return b;
  });
  T(payG, 0, 196, '一共 (yīgòng) = altogether · 扫码付钱 = scan QR to pay', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* 3. Showpiece: Custom SVG Animated Bill-Paying Receipt ('receipt') */
  const recG = G(d.fg);
  // Dark wooden tray backing
  E('rect', { x: -358, y: -244, width: 716, height: 488, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, recG);
  // Cream paper receipt slip centered slightly left + callout on right
  const slip = G(recG); tr(slip, -112, 0);
  E('rect', { x: -214, y: -216, width: 428, height: 432, rx: 14, fill: '#FFFDF5', stroke: '#92400E', 'stroke-width': 4 }, slip);
  E('rect', { x: -198, y: -200, width: 396, height: 46, rx: 8, fill: '#991B1B' }, slip);
  T(slip, 0, -169, '🏮 滨海湾中餐馆 · RECEIPT 🏮', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const rLine = (y, left, right, col, sz) => {
    const g = G(slip); tr(g, 0, y);
    T(g, -186, 0, left, { size: sz || 21, weight: 800, fill: col || '#1E293B' });
    T(g, 186, 0, right, { size: sz || 21, weight: 800, anchor: 'end', fill: col || '#1E293B' });
    return g;
  };
  const rl1 = rLine(-114, '四道菜 (4 dishes)', '68 元');
  const rl2 = rLine(-74, '两碗米饭 (2 rice)', '4 元');
  const rl3 = rLine(-34, '一壶绿茶 (green tea)', '12 元');
  const rDiv1 = E('line', { x1: -188, y1: -8, x2: 188, y2: -8, stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '6,5' }, slip);
  const rlTot = rLine(30, '一共 (TOTAL)', '84 元', '#B91C1C', 25);
  const rlCash = rLine(74, '现金 (CASH PAID)', '100 元', '#0F766E', 22);
  const rDiv2 = E('line', { x1: -188, y1: 96, x2: 188, y2: 96, stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '6,5' }, slip);
  const rlChg = rLine(136, '找您 (CHANGE)', '16 元', '#15803D', 26);
  const rlBot = T(slip, 0, 184, '一共八十四块，找您十六块。', { size: 21, weight: 800, anchor: 'middle', fill: '#1E293B' });

  // Right-side arithmetic breakdown box
  const mathBox = G(recG); tr(mathBox, 224, 0);
  E('rect', { x: -112, y: -178, width: 224, height: 356, rx: 16, fill: '#1C2A4A', stroke: ZH.good, 'stroke-width': 3 }, mathBox);
  T(mathBox, 0, -134, 'CHECK THE MATHS', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(mathBox, 0, -82, '68 + 4 + 12', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mathBox, 0, -44, '= 84 元', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -80, y1: -12, x2: 80, y2: -12, stroke: '#475569', 'stroke-width': 2 }, mathBox);
  T(mathBox, 0, 34, '100 − 84', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mathBox, 0, 72, '= 16 元', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mathBox, 0, 126, '找 (zhǎo) =', { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(mathBox, 0, 154, 'give change!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const paidStamp = zhStamp(d.fg, '结账! PAID!', '#22C55E');

  /* 4. Leftovers vs Delivery: 打包 vs 外卖 ('dabao') */
  const dbCmp = zhCompare(d.fg,
    { title: '打包 (dǎbāo) — TAKEAWAY', col: ZH.gold, body: 'Pack leftovers or order takeaway IN PERSON:\n**请帮我们打包。**\n\nOrigin of Singlish “dabao”!' },
    { title: '外卖 (wàimài) — DELIVERY', col: ZH.sky, body: 'Order food delivery to your home via an app:\n**点外卖** (diǎn wàimài)\n\nNever mix **打包** and **外卖**!' },
    { w: 740 });

  /* 5. Praising Value (不但…而且…) + 便宜 (piányi) Trap ('praise') */
  const prG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.lilac, 'stroke-width': 4 }, prG);
  T(prG, 0, -190, 'PRAISING VALUE: 不但…而且… + 便宜 TRAP', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -152, width: 652, height: 158, rx: 16, fill: '#1C2A4A', stroke: ZH.good, 'stroke-width': 3 }, prG);
  T(prG, 0, -114, '不但 (not only)… 而且 (but also)…', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(prG, 0, -68, '**这家餐厅的菜不但好吃，而且不贵！**', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(prG, 0, -24, '**服务员不但很热情，而且上菜很快。**', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5AB4E0' });

  E('rect', { x: -326, y: 26, width: 652, height: 180, rx: 16, fill: 'rgba(239,68,68,0.16)', stroke: ZH.crimson, 'stroke-width': 3.5 }, prG);
  T(prG, 0, 64, '多音字 (MULTI-READING CHARACTER) ALERT!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(prG, 0, 122, '便宜 =  **piányi** ✓   (cheap)', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(prG, 0, 174, '✗ NEVER “biànyi” (even though 方便 = fāngbiàn!)', { size: 20, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });

  /* Shots */
  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('paymodes') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('receipt') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('dabao') - 0.05, { conf: 'bao', cast: { bao: { x: 255, y: 455, s: 1.02, mood: 'happy' } } })
    .shot(at('praise') - 0.05, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'smug' } } });

  d.pop(billG, at('bill') + 0.06, end('bill') + 0.2, 775, 385);
  d.pop(payG, at('paymodes') + 0.06, end('paymodes') + 0.2, 775, 385);
  d.pop(recG, at('receipt') + 0.06, end('receipt') + 0.2, 775, 385);
  d.pop(dbCmp, at('dabao') + 0.06, end('dabao') + 0.2, 780, 365);
  d.pop(prG, at('praise') + 0.06, end('praise') + 0.25, 780, 385);

  return t => {
    d.upd(t);
    op(bTop, P(t, mid('bill', 0.04), 0.24, pop));
    op(bBot, P(t, mid('bill', 0.45), 0.28, pop));
    pCards.forEach((b, i) => op(b, P(t, mid('paymodes', 0.14 + i * 0.22), 0.24, pop)));

    // Receipt prints line by line during 'receipt'
    op(rl1, P(t, mid('receipt', 0.06), 0.20, pop));
    op(rl2, P(t, mid('receipt', 0.16), 0.20, pop));
    op(rl3, P(t, mid('receipt', 0.26), 0.20, pop));
    op(rDiv1, P(t, mid('receipt', 0.36), 0.15, linear));
    op(rlTot, P(t, mid('receipt', 0.42), 0.24, pop));
    op(rlCash, P(t, mid('receipt', 0.58), 0.22, pop));
    op(rDiv2, P(t, mid('receipt', 0.66), 0.15, linear));
    op(rlChg, P(t, mid('receipt', 0.72), 0.24, pop));
    op(rlBot, P(t, mid('receipt', 0.80), 0.24, pop));

    const stOn = t >= mid('receipt', 0.78) && t <= end('receipt') + 0.2;
    op(paidStamp, stOn ? 1 : 0);
    if (stOn) { tr(paidStamp, 775, 114, 0.72); paidStamp.set(P(t, mid('receipt', 0.78), 0.36, linear)); }
  };
});
