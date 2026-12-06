/* Scene 7: Quick-fire quiz + callback stinger (quiz).
   Uses zhQuizScene (which automatically hides outroC before sting1), then unveils
   Chloe's SPOTLESS Version 2.0 Tiong Bahru Wet-Market Script Card (fixing every Cold Open disaster!)
   stamped 完美! PERFECT! by Bao + 茄子! (Qiézi!) fruit-stall photo banner! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Chloe's FIXED Wet-Market Script Card (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -345, y: -200, width: 690, height: 404, rx: 24, fill: '#FFFDF5', stroke: ZH.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -325, y: -182, width: 650, height: 46, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -150, 'CHLOE’S WET-MARKET SCRIPT (VERSION 2.0)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fixRows = [
    ['1. 老板，您的草莓又新鲜又甜！', '又…又… dual description · ZERO 是 before adjectives!', '#DCFCE7', '#15803D'],
    ['2. 我要两斤西红柿和两盒草莓。', '两 before measure words (斤 / 盒) · crisp classifiers!', '#E0F2FE', '#0369A1'],
    ['3. 便宜一点儿吧！给您五十块！', '一点儿 AFTER 便宜 (piányi!) · smooth checkout!', '#FEF3C7', '#B45309'],
  ].map(([hz, note, bg, bd], i) => {
    const r = G(panel); tr(r, 0, -82 + i * 84);
    E('rect', { x: -318, y: -36, width: 636, height: 72, rx: 14, fill: bg, stroke: bd, 'stroke-width': 3 }, r);
    T(r, -296, -6, hz, { size: 22, weight: 800, fill: '#0F172A' });
    T(r, -296, 22, note, { size: 17, weight: 700, fill: bd, font: FB });
    tr(tick(r, 15, '#15803D'), 286, 0);
    return r;
  });

  // Bao's 茄子! fruit-stall photo banner at bottom
  const photoBar = G(panel); tr(photoBar, 0, 162);
  E('rect', { x: -318, y: -22, width: 636, height: 44, rx: 12, fill: '#F3E8FF', stroke: '#7E22CE', 'stroke-width': 2.5 }, photoBar);
  T(photoBar, 0, 8, 'Fruit-stall group photo: smile wide and shout 茄子！ (Qiézi!)', { size: 20, weight: 800, anchor: 'middle', fill: '#581C87', font: FB });

  // Giant PERFECT stamp!
  const perfStamp = zhStamp(stg, '完美! PERFECT!', '#22C55E');

  const base = zhQuizScene(S, {
    accent: ZH.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      zhPop(panel, t, at('sting1'), 760, 445);
      fixRows.forEach((r, i) => op(r, P(t, mid('sting1', 0.12 + i * 0.24), 0.24, pop)));
      op(photoBar, P(t, mid('sting2', 0.45), 0.28, pop));
      const st2 = t >= mid('sting2', 0.10);
      op(perfStamp, st2 ? 1 : 0);
      if (st2) { tr(perfStamp, 975, 222, 0.62); perfStamp.set(P(t, mid('sting2', 0.10), 0.38, linear)); }
    },
  });
  return base;
});
