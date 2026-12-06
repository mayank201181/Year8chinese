/* Scene 2: Life experience: Verb + 过 (guo).
   Showpieces: Uncle Chen Beijing puzzle, 了 Tick-Box vs 过 Passport-Stamp Diagram,
   Foodie & travel 过 patterns, Frequency word-order pattern (两次 vs 二次/第二次),
   Animated Water (没's 氵) vs Stone Bridge (过) Negation Diagram,
   Singapore snow & durian contrast, and Worked Examples. */
scene('guo', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('chloe'); d.who('laoshi'); d.who('bao'); d.who('tone'); d.who('brush');

  /* 1. Uncle Chen Beijing Puzzle ('mystery') */
  const mysG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, mysG);
  T(mysG, 0, -176, 'THE UNCLE CHEN BEIJING PUZZLE', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -315, y: -138, width: 630, height: 112, rx: 14, fill: 'rgba(232,93,117,0.16)', stroke: ZH.crimson, 'stroke-width': 3 }, mysG);
  T(mysG, -290, -96, 'SENTENCE A', { size: 18, weight: 800, fill: '#FCA5A5', font: FB });
  T(mysG, -290, -54, '陈叔叔去了北京。', { size: 34, weight: 800, fill: '#FFFFFF' });
  T(mysG, 290, -60, 'Chén shūshu qù le Běijīng.', { size: 19, weight: 700, anchor: 'end', fill: '#FECDD3', font: FB });

  E('rect', { x: -315, y: -4, width: 630, height: 112, rx: 14, fill: 'rgba(90,180,224,0.16)', stroke: ZH.sky, 'stroke-width': 3 }, mysG);
  T(mysG, -290, 38, 'SENTENCE B', { size: 18, weight: 800, fill: '#BAE6FD', font: FB });
  T(mysG, -290, 80, '陈叔叔去过北京。', { size: 34, weight: 800, fill: '#FFFFFF' });
  T(mysG, 290, 74, 'Chén shūshu qù guo Běijīng.', { size: 19, weight: 700, anchor: 'end', fill: '#BAE6FD', font: FB });

  E('rect', { x: -315, y: 128, width: 630, height: 68, rx: 14, fill: 'rgba(245,183,49,0.18)', stroke: ZH.gold, 'stroke-width': 2.5 }, mysG);
  T(mysG, 0, 170, 'In ONLY ONE could Uncle Chen still be in Beijing right now!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 2. Showpiece 1: 了 Tick-Box vs 过 Passport-Stamp Diagram ('bridge') */
  const brG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, brG);
  T(brG, 0, -198, '了 (TICK-BOX EVENT)  vs  过 (PASSPORT STAMP)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: 了 Tick-Box
  const colL = G(brG); tr(colL, -172, 18);
  E('rect', { x: -162, y: -182, width: 324, height: 378, rx: 16, fill: 'rgba(232,93,117,0.14)', stroke: ZH.crimson, 'stroke-width': 3 }, colL);
  T(colL, 0, -146, 'Verb + 了  (TICK-BOX)', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // SVG Checkbox icon
  E('rect', { x: -36, y: -124, width: 72, height: 72, rx: 14, fill: '#2B1520', stroke: ZH.crimson, 'stroke-width': 4 }, colL);
  tr(tick(colL, 22, '#FCA5A5'), 0, -88);
  T(colL, 0, -12, '陈叔叔去了北京。', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(colL, 0, 22, 'Trip departure ticked off!', { size: 18, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  E('rect', { x: -140, y: 48, width: 280, height: 122, rx: 12, fill: '#1E1528', stroke: '#F43F5E', 'stroke-width': 2 }, colL);
  T(colL, 0, 82, 'HOTEL STATUS:', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(colL, 0, 114, 'Might STILL be sitting', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(colL, 0, 144, 'in Beijing right now!', { size: 19, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right: 过 Passport Stamp
  const colR = G(brG); tr(colR, 172, 18);
  E('rect', { x: -162, y: -182, width: 324, height: 378, rx: 16, fill: 'rgba(90,180,224,0.14)', stroke: ZH.sky, 'stroke-width': 3 }, colR);
  T(colR, 0, -146, 'Verb + 过  (PASSPORT)', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Circular Passport Stamp Seal
  const seal = G(colR); tr(seal, 0, -86, 1, -10);
  E('circle', { r: 42, fill: 'rgba(14,165,233,0.18)', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-dasharray': '7 4' }, seal);
  E('circle', { r: 32, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2 }, seal);
  T(seal, 0, -2, '去过', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(seal, 0, 18, 'BEIJING', { size: 12, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(colR, 0, -12, '陈叔叔去过北京。', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(colR, 0, 22, '过 (guò) = crossed a bridge!', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  E('rect', { x: -140, y: 48, width: 280, height: 122, rx: 12, fill: '#102438', stroke: '#38BDF8', 'stroke-width': 2 }, colR);
  T(colR, 0, 82, 'LIFE BADGE EARNED:', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(colR, 0, 114, 'Trip is OVER — he has', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(colR, 0, 144, 'been there & returned!', { size: 19, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 3. Foodie & Travel 过 Patterns ('patterns') */
  const patCard = zhCard(d.fg,
    '**LIFE-EXPERIENCE PATTERNS (以前 · 过)**\n**我以前去过长城。**  (Been to the Great Wall before)\n**我以前吃过北京烤鸭。**  (Eaten Peking duck before)\n**你吃过北京烤鸭吗？ / 没有？**  (NEVER both!)\n**我都吃过，可是还没尝过四川火锅！**',
    { w: 710, size: 24, tab: 'FOODIE BUCKET LIST', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

  /* 4. Frequency Word Order ('freq') */
  const freqG = G(d.fg);
  const fPat = zhPattern(freqG, 'FREQUENCY ORDER: VERB + 过 + PLACE / OBJ + TIMES', [
    { role: 'SUBJECT', hanzi: '我', pinyin: 'Wǒ', col: ZH.sky },
    { role: 'VERB + 过', hanzi: '去过', pinyin: 'qù guo', col: ZH.gold },
    { role: 'PLACE', hanzi: '北京', pinyin: 'Běijīng', col: ZH.jade },
    { role: 'TIMES (次)', hanzi: '两次', pinyin: 'liǎng cì', col: ZH.crimson },
  ], { w: 730 });
  tr(fPat, 0, -82);
  const fNote = zhCard(freqG,
    '**那部电影我看过两次。**  (Watched that film twice)\n✓ **两次** (liǎng cì = twice)   ✗ NEVER **二次**!\n**第二次** (dì-èr cì) = the second time.',
    { w: 730, size: 24, stroke: ZH.crimson, boldFill: '#FFE45C' });
  tr(fNote, 0, 128);

  /* 5. Showpiece 2: Animated Water (氵) vs Stone Bridge (过) Negation Diagram ('negkeep') */
  const watG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, watG);
  T(watG, 0, -198, 'WATER (没 氵) PUTS OUT 了 — STONE BRIDGE 过 SURVIVES!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left box: 没 + 了 extinguished
  const wL = G(watG); tr(wL, -172, 20);
  E('rect', { x: -160, y: -182, width: 320, height: 378, rx: 16, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 3 }, wL);
  T(wL, 0, -146, 'NEGATING 了 → DROP 了!', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Water drops pouring from 没 onto spark 了
  const drops = [-36, 0, 36].map(dx => E('path', { d: `M${dx},-110 Q${dx + 10},-92 ${dx},-84 Q${dx - 10},-92 ${dx},-110 Z`, fill: '#38BDF8', stroke: '#BAE6FD', 'stroke-width': 1.5 }, wL));
  const flame = G(wL); tr(flame, 0, -34);
  E('path', { d: 'M0,-32 C22,-10 26,18 0,28 C-26,18 -22,-10 0,-32 Z', fill: '#F97316', stroke: '#FFE45C', 'stroke-width': 2.5 }, flame);
  T(flame, 0, 8, '了', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(wL, 0, 42, '吃了  →  **没吃**', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(wL, 0, 86, '✓ 我昨天没吃鸡饭。', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(wL, 0, 126, '✗ NEVER write 没吃了!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(wL, 0, 162, '没’s 氵 splashes out 了!', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Right box: 没 + 过 bridge survives
  const wR = G(watG); tr(wR, 172, 20);
  E('rect', { x: -160, y: -182, width: 320, height: 378, rx: 16, fill: 'rgba(46,196,182,0.14)', stroke: ZH.jade, 'stroke-width': 3 }, wR);
  T(wR, 0, -146, 'NEGATING 过 → KEEP 过!', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Stone arch bridge over blue river
  E('path', { d: 'M-112,-34 Q0,-108 112,-34 L112,-14 L64,-14 Q0,-64 -64,-14 L-112,-14 Z', fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 3 }, wR);
  T(wR, 0, -48, '过', { size: 28, weight: 800, anchor: 'middle', fill: '#0F172A' });
  const river = E('path', { d: 'M-120,-8 Q-60,4 0,-8 Q60,-20 120,-8', fill: 'none', stroke: '#38BDF8', 'stroke-width': 7, 'stroke-linecap': 'round' }, wR);
  T(wR, 0, 42, '去过  →  **没去过**', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(wR, 0, 86, '✓ 我没去过北京。', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(wR, 0, 126, '✓ 我没吃过北京烤鸭。', { size: 20, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(wR, 0, 162, 'Stone bridge 过 stands firm!', { size: 17, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 6. Singapore Snow & Durian Contrast ('snow') */
  const snowG = G(d.fg);
  const sCmp = zhCompare(snowG,
    { title: '我没去北京', col: ZH.gold, body: 'Didn’t go to Beijing\n**(that specific time)**.' },
    { title: '我没去过北京', col: ZH.sky, body: 'Have **NEVER** been to\nBeijing **(in my life!)**.' },
    { w: 720 });
  tr(sCmp, 0, -96);
  const sCard = zhCard(snowG,
    '**SINGAPORE EQUATOR CLASSICS (从来没…过):**\n**我没吃过榴莲。** (Never eaten durian)\n**我以前从来没看过下雪，今年十二月我打算去哈尔滨看雪！**',
    { w: 720, size: 22, tab: 'NEVER ONCE (从来没…过)', tabCol: '#0284C7', stroke: ZH.sky, boldFill: '#FFE45C' });
  tr(sCard, 0, 124);

  /* 7. Worked Examples ('worked') */
  const wG = G(d.fg);
  const wg1 = zhCard(wG,
    '**Q:** **你去过上海吗？** (Nǐ qù guo Shànghǎi ma?)\n**A:** **我没去过上海，但是我去过北京两次。**\n(KEEP **过** in negative · **两次** after **北京**!)',
    { w: 710, size: 24, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ZH.good, boldFill: '#FFE45C' });
  tr(wg1, 0, -104);
  const wg2 = zhHanziCard(wG, '我没看过下雪。 / 我从来没看过下雪！', 'Wǒ (cónglái) méi kàn guo xià xuě.', 'I have never (once) seen snow. (Keep 过!)', { w: 710, h: 186, hanziSize: 30, pinyinSize: 22, enSize: 20, tab: 'YOUR TURN SOLVED', tabCol: '#B45309', stroke: ZH.gold });
  tr(wg2, 0, 124);

  /* Shots */
  d.shot(0, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('bridge') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('patterns') - 0.05, { set: 'room', cast: { bao: { x: 210, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('freq') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('negkeep') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('snow') - 0.05, { set: 'room', cast: { bao: { x: 210, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(mysG, at('mystery') + 0.06, end('mystery') + 0.2, 775, 385);
  d.pop(brG, at('bridge') + 0.06, end('bridge') + 0.2, 775, 385);
  d.pop(patCard, at('patterns') + 0.06, end('patterns') + 0.2, 775, 375);
  d.pop(freqG, at('freq') + 0.06, end('freq') + 0.2, 775, 385);
  d.pop(watG, at('negkeep') + 0.06, end('negkeep') + 0.2, 775, 385);
  d.pop(snowG, at('snow') + 0.06, end('snow') + 0.2, 775, 385);
  d.pop(wG, at('worked') + 0.06, end('worked') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    op(colL, P(t, mid('bridge', 0.05), 0.28, pop));
    op(colR, P(t, mid('bridge', 0.36), 0.28, pop));

    // Animate water drops extinguishing 了 flame + gently bobbing river under stone bridge
    const pExt = P(t, mid('negkeep', 0.24), 0.85, easeOut);
    drops.forEach((dr, i) => {
      const f = ((t * 1.4 + i * 0.33) % 1);
      tr(dr, 0, f * 66);
      op(dr, 1 - f * 0.7);
    });
    tr(flame, 0, -34, Math.max(0.05, 1 - 0.82 * pExt));
    op(flame, Math.max(0.18, 1 - 0.82 * pExt));
    tr(river, Math.sin(t * 3) * 6, 0);
  };
});
