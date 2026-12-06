/* Scene 7: Quick-fire quiz + callback stinger (quiz).
   Uses zhQuizScene (which automatically hides outroC before sting1), then unveils
   Chloe's SPOTLESS Version 2.0 Self-Introduction Card (every Cold Open disaster fixed!)
   stamped 完美！ PERFECT! by Bao! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Chloe's FIXED Self-Introduction Card (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: '#FFFDF5', stroke: ZH.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -325, y: -176, width: 650, height: 50, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -142, 'CHLOE’S SELF-INTRO SPEECH (VERSION 2.0)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fixRows = [
    ['1. 老师您好！我叫克洛伊，今年十三岁，上八年级。', 'Polite 您好 + ZERO 是 before age!', '#DCFCE7', '#15803D'],
    ['2. 我家有四口人，还养了一只小狗。', '口 for family · 还 also · 只 for puppy!', '#E0F2FE', '#0369A1'],
    ['3. 我每天早上六点半起床！', 'Golden STPV order · ZERO 在 before time!', '#FEF3C7', '#B45309'],
  ].map(([hz, note, bg, bd], i) => {
    const r = G(panel); tr(r, 0, -78 + i * 96);
    E('rect', { x: -318, y: -38, width: 636, height: 78, rx: 14, fill: bg, stroke: bd, 'stroke-width': 3 }, r);
    T(r, -296, -6, hz, { size: 22, weight: 800, fill: '#0F172A' });
    T(r, -296, 24, note, { size: 17, weight: 700, fill: bd, font: FB });
    tr(tick(r, 15, '#15803D'), 286, 0);
    return r;
  });

  // Bao's hawker bun invite banner at bottom
  const bunBar = G(panel); tr(bunBar, 0, 156);
  E('rect', { x: -318, y: -22, width: 636, height: 44, rx: 12, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 2.5 }, bunBar);
  T(bunBar, 0, 8, 'Hawker centre steamed buns at 下午三点半 (3:30 pm)!', { size: 20, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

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
      op(bunBar, P(t, mid('sting2', 0.48), 0.28, pop));
      const st2 = t >= mid('sting2', 0.10);
      op(perfStamp, st2 ? 1 : 0);
      if (st2) { tr(perfStamp, 975, 222, 0.62); perfStamp.set(P(t, mid('sting2', 0.10), 0.38, linear)); }
    },
  });
  return base;
});
