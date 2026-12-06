/* Scene 5: At a wet market or supermarket (market).
   Showpiece: Custom SVG Tiong Bahru 巴刹 Wet-Market Stall backdrop (striped awning, hanging price signs)
   + Live 3-Column Listening Scratch Table / Receipt Calculator tracking Grandma ($5 + $6 = $11),
   the 6-Turn Fruit Stall Dialogue ($26 + $4 = $30, change $20), and Mum's Watermelon & Oranges Till
   ($12 + $16 = $28, change $2)! Plus 巴刹 vs 超市 Essay Upgrade & 茄子! (Qiézi!) Photo Grin. */
scene('market', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  /* Custom SVG Tiong Bahru 巴刹 Wet-Market Stall Backdrop */
  const mkStallBg = parent => {
    const g = G(parent);
    E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#1A263C', '#0E1526', true) }, g);
    // Warm market tiled floor & timber counter
    E('rect', { x: 0, y: 585, width: 1200, height: 165, fill: '#2D2016' }, g);
    E('rect', { x: 0, y: 575, width: 1200, height: 14, fill: '#B45309', stroke: '#78350F', 'stroke-width': 3 }, g);
    // Striped red & cream wet-market awning along top-right (keeps x < 560, y < 100 clean!)
    for (let i = 0; i < 10; i++) {
      E('rect', { x: 580 + i * 62, y: 0, width: 62, height: 64, fill: i % 2 === 0 ? '#B91C1C' : '#FEF3C7', opacity: 0.9 }, g);
      E('path', { d: `M${580 + i * 62},64 Q${611 + i * 62},82 ${642 + i * 62},64 Z`, fill: i % 2 === 0 ? '#991B1B' : '#FDE68A', opacity: 0.9 }, g);
    }
    // Subtle wooden stall pillars
    E('rect', { x: 356, y: 64, width: 16, height: 512, fill: '#78350F', opacity: 0.55 }, g);
    E('rect', { x: 1168, y: 64, width: 16, height: 512, fill: '#78350F', opacity: 0.55 }, g);
    // Crisp market signboard in upper-right
    E('rect', { x: 826, y: 12, width: 344, height: 42, rx: 10, fill: '#141B30', stroke: '#F5B731', 'stroke-width': 3 }, g);
    T(g, 998, 40, '中峇鲁巴刹 · TIONG BAHRU', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    g.upd = () => {};
    return g;
  };

  d.add('stall', mkStallBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('bao'); d.who('laoshi'); d.who('chloe'); d.who('tone');

  /* 1. 巴刹 (Wet Market) vs 超市 (Supermarket) ('basha') */
  const bshCmp = zhCompare(d.fg,
    { title: '巴刹 (bāshā · WET MARKET)', body: 'From Malay pasar (Persian bāzār)!\n\nTiong Bahru & Tekka:\n• Early-morning fresh **青菜**\n• Friendly chat & **讲价** (bargaining!)', col: ZH.gold },
    { title: '超市 (chāoshì · SUPERMARKET)', body: 'FairPrice & modern stores:\n\n• Cool air-conditioning (**冷气**)\n• Clear metric **公斤** tags\n• Fixed prices & **打折** promos!', col: ZH.sky },
    { w: 736 });

  /* 2. Showpiece: Live 3-Column Listening Receipt Calculator — Grandma ('grandma') */
  const gmaG = G(d.fg);
  E('rect', { x: -362, y: -234, width: 724, height: 468, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, gmaG);
  T(gmaG, 0, -186, 'LISTENING 3-COLUMN SCRATCH TABLE: GRANDMA’S BILL', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Table header
  E('rect', { x: -332, y: -158, width: 664, height: 46, rx: 10, fill: '#0F766E' }, gmaG);
  T(gmaG, -310, -128, 'ITEM', { size: 19, weight: 800, fill: '#FFE45C', font: FB });
  T(gmaG, -78, -128, 'QTY × UNIT PRICE', { size: 19, weight: 800, fill: '#FFE45C', font: FB });
  T(gmaG, 310, -128, 'SUBTOTAL', { size: 19, weight: 800, anchor: 'end', fill: '#FFE45C', font: FB });

  const gRow1 = G(gmaG); tr(gRow1, 0, -64);
  E('rect', { x: -332, y: -34, width: 664, height: 70, rx: 12, fill: '#1C2A4A', stroke: '#34D399', 'stroke-width': 2.8 }, gRow1);
  T(gRow1, -310, 8, '青菜 (greens)', { size: 22, weight: 800, fill: '#FFFFFF' });
  T(gRow1, -78, 8, '两斤 × 两块五 (2 × 2.50)', { size: 20, weight: 700, fill: '#A7F3D0', font: FB });
  T(gRow1, 310, 10, '$5.00', { size: 26, weight: 800, anchor: 'end', fill: '#56D69B' });

  const gRow2 = G(gmaG); tr(gRow2, 0, 26);
  E('rect', { x: -332, y: -34, width: 664, height: 70, rx: 12, fill: '#1C2A4A', stroke: '#FB7185', 'stroke-width': 2.8 }, gRow2);
  T(gRow2, -310, 8, '西红柿 (tomato)', { size: 22, weight: 800, fill: '#FFFFFF' });
  T(gRow2, -78, 8, '一斤半 × 四块 (1.5 × 4.00)', { size: 20, weight: 700, fill: '#FECDD3', font: FB });
  T(gRow2, 310, 10, '$6.00', { size: 26, weight: 800, anchor: 'end', fill: '#FFE45C' });

  const gTot = G(gmaG); tr(gTot, 0, 140);
  E('rect', { x: -332, y: -52, width: 664, height: 106, rx: 16, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 3.5 }, gTot);
  T(gTot, 0, -8, '一共 (Total):  5.00 + 6.00  =  $11.00', { size: 29, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gTot, 0, 32, '十一块钱  (shíyī kuài qián)  ·  Watch 一斤半 = 1.5 jin!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 3 & 4. Full 6-Turn Wet-Market Stall Dialogue ('turns1' + 'turns2') */
  const dlgG = G(d.fg);
  E('rect', { x: -362, y: -236, width: 724, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, dlgG);
  const dlgHead = T(dlgG, 0, -188, '6-TURN FRUIT STALL DIALOGUE (TURNS 1–3)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkTurnRow = (parent, y, tag, hz, note, col) => {
    const r = G(parent); tr(r, 0, y);
    E('rect', { x: -332, y: -46, width: 664, height: 94, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -310, -14, tag, { size: 17, weight: 800, fill: col, font: FB });
    T(r, -206, -10, hz, { size: 21, weight: 800, fill: '#FFFFFF' });
    T(r, -206, 24, note, { size: 17, weight: 700, fill: '#CBD5E1', font: FB });
    return r;
  };

  const t1Wrap = G(dlgG);
  const tr1 = mkTurnRow(t1Wrap, -100, '1. BUYER', '老板，请问草莓怎么卖？', 'Polite address + ask unit price', ZH.sky);
  const tr2 = mkTurnRow(t1Wrap, 12, '2. SELLER', '今天的草莓又大又甜，十五块钱一盒！', 'Praise with 又…又… + quote $15/punnet', ZH.gold);
  const tr3 = mkTurnRow(t1Wrap, 124, '3. BUYER', '十五块有点儿贵！买两盒，便宜一点儿吧。', 'Mild complaint 有点儿 + bargain 一点儿吧', ZH.crimson);

  const t2Wrap = G(dlgG);
  const tr4 = mkTurnRow(t2Wrap, -100, '4. SELLER', '好吧，两盒二十六块！还要别的吗？', 'Offer deal ($26 for 2) + ‘anything else?’', ZH.gold);
  const tr5 = mkTurnRow(t2Wrap, 12, '5. BUYER', '再来一串香蕉吧。一共多少钱？', 'Brisk ordering verb 来 + ask total!', ZH.sky);
  const tr6 = mkTurnRow(t2Wrap, 124, '6. SELLER', '香蕉四块，一共三十块。给五十，找您二十！', '26 + 4 = $30 total; 50 − 30 = $20 change!', ZH.good);

  /* 5. Worked Exam Till Calculator ('worked') */
  const exmG = G(d.fg);
  E('rect', { x: -358, y: -234, width: 716, height: 468, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.crimson, 'stroke-width': 4 }, exmG);
  T(exmG, 0, -186, 'WORKED EXAM TILL: 一共 (TOTAL) vs 找钱 (CHANGE)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const exRows = [
    ['1. 西瓜 (1 whole)', '十二块  =  12 yuan', ZH.good],
    ['2. 三斤橙子 (3 jin)', '3 × 6 = 18  →  便宜两块 = 16 yuan (十六块!)', ZH.gold],
    ['3. 一共 (Total)', '12 + 16  =  28 yuan (二十八块)', ZH.sky],
    ['4. 找钱 (Change)', 'Mum pays 30 − 28  =  2 yuan → 找您两块!', ZH.crimson],
  ].map(([lbl, calc, col], i) => {
    const r = G(exmG); tr(r, 0, -112 + i * 78);
    E('rect', { x: -326, y: -30, width: 652, height: 64, rx: 13, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, -304, 6, lbl, { size: 20, weight: 800, fill: col, font: FB });
    T(r, 306, 6, calc, { size: 20, weight: 800, anchor: 'end', fill: '#FFFFFF' });
    return r;
  });
  E('rect', { x: -326, y: 162, width: 652, height: 50, rx: 12, fill: '#991B1B', stroke: '#FFE45C', 'stroke-width': 2.5 }, exmG);
  T(exmG, 0, 195, 'EXAM CHECK: Read whether the question asks 一共 or 找多少钱!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 6. Top-Band IGCSE Essay Card ('essay') */
  const essCard = zhCard(d.fg,
    '**虽然**巴刹没有冷气，有点儿热，\n**但是**那里的蔬菜和水果**又新鲜又便宜**，\n还可以跟老板**讲价**！\nAlthough the wet market has no air-con and is a bit hot, the veg and fruit are fresh and cheap, and you can bargain!',
    { w: 720, size: 25, tab: 'TOP-BAND IGCSE ESSAY (虽然…但是…)', tabCol: '#0F766E', stroke: ZH.jade, boldFill: '#FFE45C' });

  /* 7. Cultural Grin: 茄子! (Qiézi!) ('qiezi') */
  const qzG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.lilac, 'stroke-width': 4 }, qzG);
  // Camera viewfinder corners
  [[-320, -175, 1, 1], [320, -175, -1, 1], [-320, 175, 1, -1], [320, 175, -1, -1]].forEach(([cx, cy, sx, sy]) => {
    E('path', { d: `M${cx},${cy + sy * 28} L${cx},${cy} L${cx + sx * 28},${cy}`, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, qzG);
  });
  // Smiling purple SVG aubergine!
  const aub = G(qzG); tr(aub, -188, -14);
  E('path', { d: 'M-14,-62 C18,-62 42,-20 34,30 C28,68 -24,78 -42,42 C-56,12 -46,-62 -14,-62 Z', fill: '#7E22CE', stroke: '#3B0764', 'stroke-width': 4 }, aub);
  E('path', { d: 'M-30,-56 Q-12,-76 6,-56 Q-4,-42 -14,-44 Q-24,-42 -30,-56 Z', fill: '#22C55E', stroke: '#14532D', 'stroke-width': 3 }, aub);
  E('circle', { cx: -20, cy: -8, r: 5.5, fill: '#FFFFFF' }, aub);
  E('circle', { cx: 6, cy: -8, r: 5.5, fill: '#FFFFFF' }, aub);
  E('path', { d: 'M-22,16 Q-7,34 10,16', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, aub);

  T(qzG, 82, -62, '茄子！', { size: 78, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(qzG, 82, -8, 'Qiézi!  (Aubergine!)', { size: 28, weight: 800, anchor: 'middle', fill: '#D8B4FE', font: FB });
  T(qzG, 82, 46, 'Instead of English “Cheese!”,\nMandarin speakers shout 茄子！', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 32 });
  T(qzG, 82, 128, 'The rising syllable qié stretches your mouth into a grin!', { size: 18, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  /* Shots */
  d.shot(0, { set: 'stall', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('grandma') - 0.05, { set: 'stall', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('turns1') - 0.05, { set: 'stall', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('turns2') - 0.05, { set: 'stall', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'stall', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('essay') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('qiezi') - 0.05, { conf: 'chloe', cast: { chloe: { x: 255, y: 465, s: 1.02, mood: 'happy' } } });

  d.pop(bshCmp, at('basha') + 0.06, end('basha') + 0.2, 778, 375);
  d.pop(gmaG, at('grandma') + 0.06, end('grandma') + 0.2, 775, 395);
  d.pop(exmG, at('worked') + 0.06, end('worked') + 0.2, 775, 395);
  d.pop(essCard, at('essay') + 0.06, end('essay') + 0.2, 778, 365);
  d.pop(qzG, at('qiezi') + 0.06, end('qiezi') + 0.25, 778, 375);

  return t => {
    d.upd(t);
    op(gRow1, P(t, mid('grandma', 0.18), 0.24, pop));
    op(gRow2, P(t, mid('grandma', 0.40), 0.24, pop));
    op(gTot, P(t, mid('grandma', 0.62), 0.26, pop));
    exRows.forEach((r, i) => op(r, P(t, mid('worked', 0.10 + i * 0.20), 0.24, pop)));

    // 6-Turn Dialogue panel stays across turns1 + turns2
    const dlgVis = win(t, at('turns1') - 0.05, end('turns2') + 0.22, 0.22);
    op(dlgG, dlgVis);
    if (dlgVis > 0) {
      tr(dlgG, 775, 395, 0.96);
      const in2 = t >= at('turns2') - 0.05;
      op(t1Wrap, in2 ? 0 : 1);
      op(t2Wrap, in2 ? 1 : 0);
      setText(dlgHead, in2 ? '6-TURN FRUIT STALL DIALOGUE (TURNS 4–6)' : '6-TURN FRUIT STALL DIALOGUE (TURNS 1–3)');
      if (!in2) {
        op(tr1, P(t, mid('turns1', 0.08), 0.22, pop));
        op(tr2, P(t, mid('turns1', 0.36), 0.22, pop));
        op(tr3, P(t, mid('turns1', 0.66), 0.22, pop));
      } else {
        op(tr4, P(t, mid('turns2', 0.08), 0.22, pop));
        op(tr5, P(t, mid('turns2', 0.38), 0.22, pop));
        op(tr6, P(t, mid('turns2', 0.68), 0.22, pop));
      }
    }
  };
});
