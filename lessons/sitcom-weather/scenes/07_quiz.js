/* Scene 7: Quick-fire quiz + callback stinger (quiz).
   Uses zhQuizScene (which automatically hides outroC before sting1), then unveils
   Chloe's SPOTLESS Weather Studio M4 Broadcast Take 2 Card (every Cold Open disaster fixed!)
   stamped 完美! PERFECT! by Bao, plus the 24°C Air-Con & Steamed Buns bar! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Chloe's FIXED Weather Studio M4 Forecast Card (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: '#FFFDF5', stroke: ZH.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -325, y: -176, width: 650, height: 50, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -142, 'WEATHER STUDIO M4 · BROADCAST TAKE 2', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fixRows = [
    ['1. 今天新加坡上午是晴天，下午会下大雨！', 'Sky noun 是晴天 · future 会 · split 下大雨!', '#DCFCE7', '#15803D'],
    ['2. 三十一度很潮湿！', 'Number + 度 · degree adverb 很 · ZERO 是!', '#E0F2FE', '#0369A1'],
    ['3. 出门别忘了带一把雨伞！', 'Practical advice 别忘了 · handle classifier 把!', '#FEF3C7', '#B45309'],
  ].map(([hz, note, bg, bd], i) => {
    const r = G(panel); tr(r, 0, -78 + i * 96);
    E('rect', { x: -318, y: -38, width: 636, height: 78, rx: 14, fill: bg, stroke: bd, 'stroke-width': 3 }, r);
    T(r, -296, -6, hz, { size: 23, weight: 800, fill: '#0F172A' });
    T(r, -296, 24, note, { size: 17, weight: 700, fill: bd, font: FB });
    tr(tick(r, 15, '#15803D'), 286, 0);
    return r;
  });

  // Bao's 24°C air-con & steamed buns banner at bottom
  const bunBar = G(panel); tr(bunBar, 0, 156);
  E('rect', { x: -318, y: -22, width: 636, height: 44, rx: 12, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 2.5 }, bunBar);
  T(bunBar, 0, 8, 'Outside: 太热了! · Inside air-con: 二十四度很舒服 + Steamed Buns!', { size: 19, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

  // Giant PERFECT stamp!
  const perfStamp = zhStamp(stg, '完美! PERFECT!', '#22C55E');

  const base = zhQuizScene(S, {
    accent: ZH.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      zhPop(panel, t, at('sting1'), 760, 415);
      fixRows.forEach((r, i) => op(r, P(t, mid('sting1', 0.12 + i * 0.24), 0.24, pop)));
      op(bunBar, P(t, mid('sting2', 0.46), 0.28, pop));
      const st2 = t >= mid('sting2', 0.10);
      op(perfStamp, st2 ? 1 : 0);
      if (st2) { tr(perfStamp, 760, 668, 0.80); perfStamp.set(P(t, mid('sting2', 0.10), 0.38, linear)); }
    },
  });
  return base;
});
