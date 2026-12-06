/* Scene 4: Appetite, lookalikes & table talk (appetite).
   Showpieces: Radical Twin Split Magnifier (喝 口 mouth vs 渴 氵 water),
   Stative Adjectives Table (我很饿 / 我饿了 / 我很渴 / 我吃饱了 — ZERO 是!),
   Food-Radical 饣 Hooks (饿 = 饣+我, 饱 = 饣+包), Never Drop 吃/喝 (ban 有!),
   Polite Table Talk (请慢用!) & Chopsticks (一双筷子 bamboo ⺮), and Worked Double-Bug Fix. */
scene('appetite', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('tone'); d.who('laoshi'); d.who('bao'); d.who('brush'); d.who('chloe');

  /* 1. SHOWPIECE: Radical Twin Split Magnifier (喝 vs 渴) ('twins') */
  const twinG = G(d.fg);
  E('rect', { x: -362, y: -236, width: 724, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.crimson, 'stroke-width': 4 }, twinG);
  T(twinG, 0, -188, 'RADICAL TWIN SPLIT:  喝 (drink)  vs  渴 (thirsty)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(twinG, 0, -154, 'Identical right side (曷) — ONLY the left radical tells them apart!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Left Twin: 喝 (口 mouth)
  const leftTw = G(twinG); tr(leftTw, -168, 12);
  E('rect', { x: -158, y: -140, width: 316, height: 280, rx: 18, fill: '#2B151D', stroke: ZH.crimson, 'stroke-width': 3.5 }, leftTw);
  T(leftTw, 0, -64, '喝', { size: 64, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(leftTw, 0, -30, 'hē · to drink (verb)', { size: 20, weight: 800, anchor: 'middle', fill: '#FDA4AF', font: FB });
  // Highlight badge for 口
  E('rect', { x: -134, y: -12, width: 268, height: 74, rx: 14, fill: 'rgba(232,93,117,0.22)', stroke: ZH.crimson, 'stroke-width': 2.5 }, leftTw);
  T(leftTw, 0, 20, 'Left radical: **口** (mouth)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(leftTw, 0, 48, 'Open your MOUTH to drink!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  T(leftTw, 0, 106, '喝水 · 喝茶 · 喝汤', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right Twin: 渴 (氵 water)
  const rightTw = G(twinG); tr(rightTw, 168, 12);
  E('rect', { x: -158, y: -140, width: 316, height: 280, rx: 18, fill: '#10253A', stroke: ZH.sky, 'stroke-width': 3.5 }, rightTw);
  T(rightTw, 0, -64, '渴', { size: 64, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rightTw, 0, -30, 'kě · thirsty (adjective)', { size: 20, weight: 800, anchor: 'middle', fill: ZH.sky, font: FB });
  // Highlight badge for 氵
  E('rect', { x: -134, y: -12, width: 268, height: 74, rx: 14, fill: 'rgba(90,180,224,0.22)', stroke: ZH.sky, 'stroke-width': 2.5 }, rightTw);
  T(rightTw, 0, 20, 'Left radical: **氵** (3 drops)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(rightTw, 0, 48, 'When thirsty you crave WATER!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(rightTw, 0, 106, '我很渴 · 我渴了！', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });

  T(twinG, 0, 198, 'Check the left side EVERY time: **口 喝** (mouth drinks) ≠ **氵 渴** (water thirsty)!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. Stative Adjectives Table ('stative') */
  const statG = G(d.fg);
  E('rect', { x: -358, y: -235, width: 716, height: 470, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, statG);
  T(statG, 0, -188, 'APPETITE STATES — ZERO 是 BEFORE ADJECTIVES!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sRows = [
    ['我很饿。', 'Wǒ hěn è.', 'I am very hungry (steady state — no 是!)', ZH.gold],
    ['我饿了！', 'Wǒ è le!', 'I am hungry now! (sentence-final 了 = new state)', ZH.crimson],
    ['我很渴。', 'Wǒ hěn kě (spoken hén kě!)', 'I am very thirsty (3rd + 3rd tone sandhi!)', ZH.sky],
    ['我吃饱了！', 'Wǒ chībǎo le!', 'I am full! (吃 eat + 饱 full + 了)', ZH.good],
  ].map(([hz, py, note, col], i) => {
    const r = G(statG); tr(r, 0, -118 + i * 82);
    E('rect', { x: -324, y: -33, width: 648, height: 68, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, 8, hz, { size: 27, weight: 800, fill: '#FFFFFF' });
    T(r, -124, -4, py, { size: 18, weight: 800, fill: col, font: FB });
    T(r, -124, 22, note, { size: 16, weight: 700, fill: '#E2E8F0', font: FB });
    return r;
  });
  E('rect', { x: -324, y: 174, width: 648, height: 44, rx: 12, fill: 'rgba(239,68,68,0.22)', stroke: '#EF4444', 'stroke-width': 2.5 }, statG);
  T(statG, 0, 203, '✗ NEVER write 我是很饿 or 我是很渴 — ban 是 before 饿 / 渴 / 饱!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 3. Food Radical 饣 Memory Hooks: 饿 & 饱 ('foodrad') */
  const frG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, frG);
  T(frG, 0, -176, 'DOUBLE FOOD-RADICAL (饣) MEMORY HOOKS', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // 饿 box
  const eBox = G(frG); tr(eBox, 0, -64);
  E('rect', { x: -320, y: -64, width: 640, height: 132, rx: 16, fill: 'rgba(232,93,117,0.16)', stroke: ZH.crimson, 'stroke-width': 3 }, eBox);
  T(eBox, -252, 18, '饿', { size: 68, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(eBox, -160, -14, '=  **饣** (food)  +  **我** (me, wǒ → è)', { size: 26, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(eBox, -160, 28, '“Food for ME — I’m starving!”  (è · hungry)', { size: 20, weight: 700, fill: '#FECDD3', font: FB });
  // 饱 box
  const bBox = G(frG); tr(bBox, 0, 96);
  E('rect', { x: -320, y: -64, width: 640, height: 132, rx: 16, fill: 'rgba(86,214,155,0.16)', stroke: ZH.good, 'stroke-width': 3 }, bBox);
  T(bBox, -252, 18, '饱', { size: 68, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bBox, -160, -14, '=  **饣** (food)  +  **包** (wrap, bāo → bǎo)', { size: 26, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B' });
  T(bBox, -160, 28, '“Wrapped FULL of food!”  (bǎo · full)', { size: 20, weight: 700, fill: '#BBF7D0', font: FB });

  /* 4. Never Drop 吃/喝 or Use 有 ('keepverb') */
  const keepCmp = zhCompare(d.fg,
    { title: '✗ NEVER “HAVE” WITH 有!', body: '**我有早饭在七点。** ✗\n\nLiterally means “I OWN some breakfast” — AND sticks time at the end!' },
    { title: '✓ KEEP 吃 + TIME FIRST!', body: '**我早上七点吃了早饭。** ✓\n\n(Wǒ zǎoshang qī diǎn chī le zǎofàn.)\nMeals ALWAYS use **吃** (eat)!' },
    { w: 735 });
  const keepStamp = zhStamp(d.fg, 'KEEP 吃!', '#EF4444');

  /* 5. Polite Table Talk & Cutlery ('etiquette') */
  const etqG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, etqG);
  T(etqG, 0, -184, 'POLITE TABLE ETIQUETTE & CUTLERY', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Etiquette top banner
  E('rect', { x: -324, y: -146, width: 648, height: 118, rx: 16, fill: 'rgba(46,196,182,0.16)', stroke: ZH.jade, 'stroke-width': 3 }, etqG);
  T(etqG, 0, -104, '**请慢用！**  (Qǐng mànyòng! — Please enjoy your meal!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(etqG, 0, -64, 'Finish before friends?  **我吃饱了，你们慢用！** (literally “eat slowly”)', { size: 19, weight: 700, anchor: 'middle', fill: '#CCFBF1', boldFill: '#56D69B', font: FB });
  // 3 cutlery cards
  const cutCards = [
    [-216, '一双筷子', 'yī shuāng kuàizi', '用 / 拿筷子 · bamboo ⺮!', 'pair 双 (NEVER 个!)', ZH.gold],
    [0,    '用刀叉', 'yòng dāochā', 'knife & fork', 'Western tableware', ZH.sky],
    [216,  '用勺子', 'yòng sháozi', 'use a spoon', 'for soup & congee', ZH.lilac],
  ].map(([x, hz, py, sub, tip, col], idx) => {
    const c = G(etqG); tr(c, x, 94);
    E('rect', { x: -100, y: -102, width: 200, height: 204, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, c);
    // Small chopsticks icon on card 0
    if (idx === 0) {
      E('line', { x1: -44, y1: -80, x2: 44, y2: -60, stroke: '#F59E0B', 'stroke-width': 5, 'stroke-linecap': 'round' }, c);
      E('line', { x1: -44, y1: -66, x2: 44, y2: -46, stroke: '#FDE68A', 'stroke-width': 5, 'stroke-linecap': 'round' }, c);
    } else if (idx === 1) {
      E('line', { x1: -16, y1: -84, x2: -16, y2: -46, stroke: '#BAE6FD', 'stroke-width': 5, 'stroke-linecap': 'round' }, c);
      E('line', { x1: 16, y1: -84, x2: 16, y2: -46, stroke: '#BAE6FD', 'stroke-width': 5, 'stroke-linecap': 'round' }, c);
    } else {
      E('ellipse', { cx: -22, cy: -66, rx: 18, ry: 11, fill: '#DDD6FE' }, c);
      E('line', { x1: -4, y1: -66, x2: 42, y2: -66, stroke: '#DDD6FE', 'stroke-width': 5, 'stroke-linecap': 'round' }, c);
    }
    T(c, 0, -10, hz, { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(c, 0, 22, py, { size: 16, weight: 700, anchor: 'middle', fill: col, font: FB });
    T(c, 0, 56, sub, { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(c, 0, 84, tip, { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    return c;
  });

  /* 6. Worked Double-Bug Fix ('worked') */
  const fixG = G(d.fg);
  E('rect', { x: -358, y: -225, width: 716, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, fixG);
  T(fixG, 0, -176, 'WORKED DOUBLE-FIX: BAN 是 & BAN 有!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Broken box
  E('rect', { x: -322, y: -136, width: 644, height: 120, rx: 16, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, fixG);
  T(fixG, -296, -98, '✗ TWO CLASSIC ENGLISH-TO-MANDARIN ERRORS:', { size: 18, weight: 800, fill: '#FCA5A5', font: FB });
  T(fixG, 0, -52, '我是饿，我要有晚饭。', { size: 34, weight: 800, anchor: 'middle', fill: '#FECDD3' });
  T(fixG, 0, -24, 'Error 1: 是 before adjective 饿    ·    Error 2: 有 before meal 晚饭', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const fArr = arrow(fixG, 0, -8, 0, 42, { color: ZH.good, width: 6, head: 16 });
  // Fixed box
  const fRight = G(fixG); tr(fRight, 0, 118);
  E('rect', { x: -322, y: -66, width: 644, height: 132, rx: 16, fill: 'rgba(86,214,155,0.16)', stroke: ZH.good, 'stroke-width': 3.5 }, fRight);
  T(fRight, -296, -34, '✓ NATURAL MANDARIN REWRITE:', { size: 18, weight: 800, fill: '#56D69B', font: FB });
  T(fRight, 0, 12, '我饿了，我想吃晚饭。', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(fRight, 0, 46, 'Wǒ è le, wǒ xiǎng chī wǎnfàn.  (or: 我很饿，我要吃晚饭。)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* Shots */
  d.shot(0, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('stative') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('foodrad') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('keepverb') - 0.05, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'annoyed' } } })
    .shot(at('etiquette') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(twinG, at('twins') + 0.06, end('twins') + 0.2, 780, 385);
  d.pop(statG, at('stative') + 0.06, end('stative') + 0.2, 775, 385);
  d.pop(frG, at('foodrad') + 0.06, end('foodrad') + 0.2, 775, 385);
  d.pop(keepCmp, at('keepverb') + 0.06, end('keepverb') + 0.2, 780, 340);
  d.pop(etqG, at('etiquette') + 0.06, end('etiquette') + 0.2, 775, 385);
  d.pop(fixG, at('worked') + 0.06, end('worked') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    op(leftTw, P(t, mid('twins', 0.24), 0.26, pop));
    op(rightTw, P(t, mid('twins', 0.50), 0.26, pop));

    sRows.forEach((r, i) => op(r, P(t, mid('stative', 0.12 + i * 0.18), 0.24, pop)));

    op(eBox, P(t, mid('foodrad', 0.16), 0.26, pop));
    op(bBox, P(t, mid('foodrad', 0.50), 0.26, pop));

    const kOn = t >= mid('keepverb', 0.42) && t <= end('keepverb') + 0.2;
    op(keepStamp, kOn ? 1 : 0);
    if (kOn) { tr(keepStamp, 780, 565, 0.9); keepStamp.set(P(t, mid('keepverb', 0.42), 0.38, linear)); }

    cutCards.forEach((c, i) => op(c, P(t, mid('etiquette', 0.28 + i * 0.18), 0.24, pop)));

    fArr.set(P(t, mid('worked', 0.36), 0.35, easeOut));
    op(fRight, P(t, mid('worked', 0.46), 0.28, pop));
  };
});
