/* Scene 2: Comparisons with 比, 没有 & 一样 (compare).
   Showpiece: Animated 比 vs 没有 vs 跟…一样 Comparison Balance Scale (tipping left for A > B,
   tipping right for A < B, balancing flat for A = B), plus 比 = 匕+匕 two-people origin visual,
   Allergic Rivals strike-through on 很/非常/真, Degree-Gap rail (得多 / 一点儿 AFTER Adj),
   更 before Adj card, and Worked Flip Check (大餐厅比小贩中心贵得多 ⇄ 小贩中心没有大餐厅那么贵). */
scene('compare', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('brush'); d.who('tone'); d.who('bao'); d.who('chloe');

  /* Helper: reusable animated Comparison Balance Scale */
  function makeBalance(parent, leftLbl, rightLbl, fulcrumTxt, accent) {
    const g = G(parent);
    // Base & pillar
    E('polygon', { points: '-54,104 54,104 0,4', fill: '#334155', stroke: accent, 'stroke-width': 3.5 }, g);
    E('rect', { x: -92, y: 98, width: 184, height: 18, rx: 8, fill: '#1E293B', stroke: accent, 'stroke-width': 2.5 }, g);
    // Pivoting beam group
    const beam = G(g); tr(beam, 0, 8);
    E('line', { x1: -215, y1: 0, x2: 215, y2: 0, stroke: '#FFE45C', 'stroke-width': 8, 'stroke-linecap': 'round' }, beam);
    E('circle', { r: 16, fill: accent, stroke: '#FFF7E8', 'stroke-width': 3 }, beam);
    // Left pan
    const lp = G(beam); tr(lp, -205, 0);
    E('line', { x1: 0, y1: 0, x2: -36, y2: 56, stroke: '#CBD5E1', 'stroke-width': 2.5 }, lp);
    E('line', { x1: 0, y1: 0, x2: 36, y2: 56, stroke: '#CBD5E1', 'stroke-width': 2.5 }, lp);
    E('rect', { x: -82, y: 46, width: 164, height: 50, rx: 12, fill: '#1C2A4A', stroke: ZH.sky, 'stroke-width': 3 }, lp);
    T(lp, 0, 79, leftLbl, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    // Right pan
    const rp = G(beam); tr(rp, 205, 0);
    E('line', { x1: 0, y1: 0, x2: -36, y2: 56, stroke: '#CBD5E1', 'stroke-width': 2.5 }, rp);
    E('line', { x1: 0, y1: 0, x2: 36, y2: 56, stroke: '#CBD5E1', 'stroke-width': 2.5 }, rp);
    E('rect', { x: -82, y: 46, width: 164, height: 50, rx: 12, fill: '#1C2A4A', stroke: ZH.gold, 'stroke-width': 3 }, rp);
    T(rp, 0, 79, rightLbl, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    // Fulcrum label chip (floats cleanly above beam)
    const fc = chip(g, fulcrumTxt, { size: 21, fill: '#0F172A', stroke: accent, sw: 3, color: '#FFE45C' });
    tr(fc, 0, -52);
    g.setTilt = deg => {
      tr(beam, 0, 8, 1, deg);
      tr(lp, -205, 0, 1, -deg);
      tr(rp, 205, 0, 1, -deg);
    };
    g.setTilt(0);
    return g;
  }

  /* 1. Discovery Error ('trap') */
  const trapG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.crimson, 'stroke-width': 4 }, trapG);
  T(trapG, 0, -182, 'SPOT THE HIDDEN 比 (bǐ) ERROR!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Simple sentence (OK)
  E('rect', { x: -322, y: -140, width: 644, height: 108, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ZH.good, 'stroke-width': 3 }, trapG);
  T(trapG, -296, -104, '✓ SIMPLE DESCRIPTION (很 is a dummy link):', { size: 18, weight: 800, fill: '#56D69B', font: FB });
  T(trapG, 0, -56, '新加坡**很**热。  (Xīnjiāpō hěn rè — Singapore is hot)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  // Broken 比 sentence
  E('rect', { x: -322, y: -8, width: 644, height: 120, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, trapG);
  T(trapG, -296, 26, '✗ BROKEN COMPARISON (clashes with 比!):', { size: 18, weight: 800, fill: '#FCA5A5', font: FB });
  T(trapG, 0, 74, '新加坡**比**北京**很**热！', { size: 36, weight: 800, anchor: 'middle', fill: '#FECDD3', boldFill: '#EF4444' });
  const henStrike = strike(trapG, 52, 62, 92, '#EF4444');
  // Explanation footer
  E('rect', { x: -322, y: 130, width: 644, height: 72, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: ZH.gold, 'stroke-width': 2.5 }, trapG);
  T(trapG, 0, 174, '**比** already sets up a **comparative** (more-than) scale — drop **很**!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* 2. 比 = 匕 + 匕 Character Origin & Allergic Rivals ('rivals') */
  const rivG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, rivG);
  T(rivG, 0, -182, '比 (bǐ) & 很 (hěn) ARE ALLERGIC RIVALS!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left visual: 匕 + 匕 = 比
  E('rect', { x: -326, y: -144, width: 300, height: 224, rx: 16, fill: '#1C2A4A', stroke: ZH.sky, 'stroke-width': 3 }, rivG);
  T(rivG, -176, -110, 'CHARACTER ORIGIN', { size: 17, weight: 800, anchor: 'middle', fill: ZH.sky, font: FB });
  T(rivG, -176, -14, '匕 + 匕  →  比', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rivG, -176, 30, 'Two people standing side', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(rivG, -176, 56, 'by side to compare height!', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // Right visual: Banned boosters
  E('rect', { x: -4, y: -144, width: 330, height: 224, rx: 16, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 3 }, rivG);
  T(rivG, 161, -110, 'BANNED WITH 比:', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(rivG, 161, -34, '✗ 很 (hěn)   ✗ 非常   ✗ 真', { size: 24, weight: 800, anchor: 'middle', fill: '#FECDD3' });
  const banLine = strike(rivG, 24, -44, 298, '#EF4444');
  T(rivG, 161, 30, 'Absolute words clash with', { size: 18, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  T(rivG, 161, 56, 'a relative 比 comparison!', { size: 18, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  // Clean frame
  E('rect', { x: -326, y: 102, width: 652, height: 98, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: ZH.good, 'stroke-width': 3.5 }, rivG);
  T(rivG, 0, 142, '✓ **A + 比 + B + Adjective**  →  **新加坡比北京热。**', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(rivG, 0, 178, 'Xīnjiāpō bǐ Běijīng rè.  (Singapore is hotter than Beijing.)', { size: 18, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  const noHenStamp = zhStamp(d.fg, 'NO 很 WITH 比!', '#EF4444');

  /* 3. Degree Gap AFTER Adjective ('degree') */
  const degG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, degG);
  T(degG, 0, -182, 'DEGREE GAP SITS AFTER THE ADJECTIVE!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const degPat = zhPattern(degG, 'A + 比 + B + ADJ + GAP', [
    { role: 'A', hanzi: '新加坡', pinyin: 'Singapore', col: ZH.sky, size: 24 },
    { role: '比', hanzi: '比', pinyin: 'bǐ', col: ZH.crimson, size: 28 },
    { role: 'B', hanzi: '北京', pinyin: 'Beijing', col: ZH.lilac, size: 24 },
    { role: 'ADJ', hanzi: '热', pinyin: 'rè (hot)', col: ZH.jade, size: 28 },
    { role: 'AFTER!', hanzi: '得多', pinyin: 'de duō', col: ZH.gold, size: 26 },
  ], { w: 682, stroke: ZH.sky });
  tr(degPat, 0, -48);
  const dRows = [
    ['MUCH MORE (+ 得多)', '飞机比公共汽车快得多。  (Planes are much faster than buses)', ZH.gold],
    ['A LITTLE (+ 一点儿)', '这条裤子比那条便宜一点儿。  (NEVER 比昨天一点儿冷 ✗!)', ZH.good],
  ].map(([hd, ex, col], i) => {
    const r = G(degG); tr(r, 0, 96 + i * 74);
    E('rect', { x: -326, y: -29, width: 652, height: 60, rx: 12, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, -4, hd, { size: 16, weight: 800, fill: col, font: FB });
    T(r, -304, 22, ex, { size: 19, weight: 700, fill: '#FFFFFF', font: FB });
    return r;
  });

  /* 4. 更 (even more) Before Adjective ('geng') */
  const gengCard = zhHanziCard(d.fg, '今天比昨天更潮湿。', 'Jīntiān bǐ zuótiān gèng cháoshī.',
    'Today is EVEN MORE humid than yesterday.\n更 (gèng) IS allowed before Adj when B already has it!',
    { w: 690, h: 290, tab: 'ALLOWED BEFORE ADJ: 更 (gèng)', tabCol: '#0F766E', stroke: ZH.jade, hanziSize: 40, enSize: 19 });

  /* 5. Showpiece Balance Scale: 没有 (A < B) ('meiyou') */
  const meiG = G(d.fg);
  E('rect', { x: -358, y: -234, width: 716, height: 468, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, meiG);
  T(meiG, 0, -188, 'NOT AS … AS (A < B):  A + 没有 + B + (那么) + Adj', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const balLess = makeBalance(meiG, '上海 (A)', '哈尔滨 (B)', '没有…那么', ZH.gold);
  tr(balLess, 0, -76, 0.84);
  E('rect', { x: -326, y: 66, width: 652, height: 66, rx: 12, fill: '#1C2A4A', stroke: ZH.gold, 'stroke-width': 2.5 }, meiG);
  T(meiG, 0, 96, '**上海没有哈尔滨那么冷。**   ·   **今天没有昨天那么热。**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(meiG, 0, 122, 'Shànghǎi méiyǒu Hā’ěrbīn nàme lěng — Shanghai is not as cold as Harbin.', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Equal-height nuance bar
  E('rect', { x: -326, y: 146, width: 652, height: 64, rx: 12, fill: 'rgba(168,130,255,0.16)', stroke: ZH.lilac, 'stroke-width': 2.5 }, meiG);
  T(meiG, 0, 174, 'Both 165 cm? **我不比你高** (TRUE!) vs **我没有你高** (strictly shorter!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#DDD6FE', font: FB });
  T(meiG, 0, 198, 'Always use 没有 (not clunky 不比) for standard “not as … as”!', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 6. Showpiece Balance Scale: 跟…一样 (A = B) ('yiyang') */
  const yiyG = G(d.fg);
  E('rect', { x: -358, y: -234, width: 716, height: 468, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, yiyG);
  T(yiyG, 0, -188, 'AS … AS (A = B):  A + 跟 / 和 + B + 一样 (+ Adj)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const balEq = makeBalance(yiyG, '哥哥 (A)', '爸爸 (B)', '跟…一样 (=)', ZH.jade);
  tr(balEq, 0, -72, 0.86);
  E('rect', { x: -326, y: 74, width: 652, height: 130, rx: 14, fill: '#1C2A4A', stroke: ZH.jade, 'stroke-width': 3 }, yiyG);
  T(yiyG, 0, 110, '✓ **哥哥跟爸爸一样高。**  (Older brother is as tall as Dad)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(yiyG, 0, 146, '✓ **小贩中心跟餐厅一样好吃。**  (As delicious as restaurants!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(yiyG, 0, 184, 'Different? Negate 一样 → **A 跟 B 不一样。** (A is different from B)', { size: 18.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FCA5A5', font: FB });

  /* 7. Worked Flip Check ('worked') */
  const flpG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, flpG);
  T(flpG, 0, -182, 'WORKED FLIP CHECK: TWO WAYS TO SAY ONE FACT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Box A
  E('rect', { x: -322, y: -140, width: 644, height: 120, rx: 16, fill: 'rgba(232,93,117,0.16)', stroke: ZH.crimson, 'stroke-width': 3 }, flpG);
  T(flpG, -298, -104, '(a) A + 比 + B + Adj + 得多  (NO 很!):', { size: 18, weight: 800, fill: '#FDA4AF', font: FB });
  T(flpG, 0, -56, '**大餐厅**比**小贩中心**贵得多。', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(flpG, 0, -28, 'Big restaurants are much more expensive than hawker centres.', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  // Swap arrow
  const swArr = arrow(flpG, 0, -14, 0, 42, { color: ZH.good, width: 6, head: 16 });
  T(flpG, 18, 22, 'FLIP A & B!', { size: 19, weight: 800, fill: '#56D69B', font: FB });
  // Box B
  const flpB = G(flpG);
  E('rect', { x: -322, y: 50, width: 644, height: 132, rx: 16, fill: 'rgba(86,214,155,0.16)', stroke: ZH.good, 'stroke-width': 3.5 }, flpB);
  T(flpB, -298, 86, '(b) B + 没有 + A + (那么) + Adj:', { size: 18, weight: 800, fill: '#56D69B', font: FB });
  T(flpB, 0, 134, '**小贩中心**没有**大餐厅**那么贵。', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(flpB, 0, 166, 'Hawker centres are not as expensive as big restaurants.', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('rivals') - 0.05, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'annoyed' } } })
    .shot(at('degree') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('geng') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('meiyou') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('yiyang') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(trapG, at('trap') + 0.06, end('trap') + 0.2, 775, 385);
  d.pop(rivG, at('rivals') + 0.06, end('rivals') + 0.2, 775, 385);
  d.pop(degG, at('degree') + 0.06, end('degree') + 0.2, 775, 385);
  d.pop(gengCard, at('geng') + 0.06, end('geng') + 0.2, 775, 365);
  d.pop(meiG, at('meiyou') + 0.06, end('meiyou') + 0.2, 775, 385);
  d.pop(yiyG, at('yiyang') + 0.06, end('yiyang') + 0.2, 775, 385);
  d.pop(flpG, at('worked') + 0.06, end('worked') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    henStrike.set(P(t, mid('trap', 0.55), 0.35, easeOut));
    banLine.set(P(t, mid('rivals', 0.48), 0.32, easeOut));

    const stOn = t >= mid('rivals', 0.58) && t <= end('rivals') + 0.2;
    op(noHenStamp, stOn ? 1 : 0);
    if (stOn) { tr(noHenStamp, 975, 145, 0.72); noHenStamp.set(P(t, mid('rivals', 0.58), 0.36, linear)); }

    dRows.forEach((r, i) => op(r, P(t, mid('degree', 0.22 + i * 0.28), 0.25, pop)));

    // Balance Scale 1: tips right (Harbin heavier/colder than Shanghai)
    const pLess = P(t, mid('meiyou', 0.12), 0.7, easeOut);
    balLess.setTilt(lerp(0, 8.5, pLess));

    // Balance Scale 2: wobbles gently then locks flat at 0 deg (Equal!)
    const pEq = P(t, mid('yiyang', 0.12), 0.85, easeOut);
    const wob = S.reduce ? 0 : Math.sin(pEq * Math.PI * 2.5) * (1 - pEq) * 10;
    balEq.setTilt(wob);

    swArr.set(P(t, mid('worked', 0.40), 0.35, easeOut));
    op(flpB, P(t, mid('worked', 0.48), 0.28, pop));
  };
});
