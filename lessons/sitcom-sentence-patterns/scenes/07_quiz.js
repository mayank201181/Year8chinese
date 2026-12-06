/* Scene 7: Quick-fire quiz + callback stinger (quiz).
   Uses zhQuizScene (which automatically hides outroC before sting1), then unveils
   Chloe's SPOTLESS Version 2.0 Weekend Essay Card (every Cold Open crash fixed!)
   stamped 完美! PERFECT! by Bao, with Maxwell Hawker Centre 先洗手，再吃鸡饭！ banner! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Chloe's FIXED Weekend Essay Card (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -348, y: -198, width: 696, height: 396, rx: 24, fill: '#FFFDF5', stroke: ZH.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -328, y: -179, width: 656, height: 50, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -145, 'CHLOE’S WEEKEND ESSAY (VERSION 2.0)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fixRows = [
    ['1. 星期五下午，我跟朋友一起在学校打篮球。', 'Golden STPV order — Time, Companion & Place BEFORE verb!', '#DCFCE7', '#15803D'],
    ['2. 虽然新加坡比北京热得多，但是如果明天晴天，我们就坐地铁去…', '比…得多 (NO 很!) · 虽然…但是 · 就 pinned after 我们!', '#E0F2FE', '#0369A1'],
    ['3. …因为那里的鸡饭不但便宜，而且非常好吃！', 'Paired 因为 + 不但…而且 — top-band IGCSE flow!', '#FEF3C7', '#B45309'],
  ].map(([hz, note, bg, bd], i) => {
    const r = G(panel); tr(r, 0, -82 + i * 86);
    E('rect', { x: -320, y: -36, width: 640, height: 74, rx: 13, fill: bg, stroke: bd, 'stroke-width': 3 }, r);
    T(r, -300, -6, hz, { size: hz.length > 26 ? 16.5 : 21, weight: 800, fill: '#0F172A' });
    T(r, -300, 22, note, { size: 15.5, weight: 700, fill: bd, font: FB });
    tr(tick(r, 14, '#15803D'), 290, 0);
    return r;
  });

  // Bao's hawker centre banner at bottom
  const bunBar = G(panel); tr(bunBar, 0, 162);
  E('rect', { x: -320, y: -22, width: 640, height: 44, rx: 12, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 2.5 }, bunBar);
  T(bunBar, 0, 8, 'Maxwell Hawker Centre: 先洗手，再吃鸡饭！ (First wash, then eat!)', { size: 19, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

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
      op(bunBar, P(t, mid('sting2', 0.45), 0.28, pop));
      const st2 = t >= mid('sting2', 0.10);
      op(perfStamp, st2 ? 1 : 0);
      if (st2) { tr(perfStamp, 975, 222, 0.62); perfStamp.set(P(t, mid('sting2', 0.10), 0.38, linear)); }
    },
  });
  return base;
});
