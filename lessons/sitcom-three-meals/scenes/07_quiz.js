/* Scene 7: Quick-fire quiz + callback stinger (quiz).
   Uses zhQuizScene (which automatically hides outroC before sting1), then unveils
   Chloe's SPOTLESS Version 2.0 Meal Diary Card (every Cold Open disaster fixed!)
   stamped 完美! PERFECT! by Bao! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Chloe's FIXED Meal Diary Card (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -348, y: -195, width: 696, height: 390, rx: 24, fill: '#FFFDF5', stroke: ZH.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -328, y: -176, width: 656, height: 50, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -142, 'CHLOE’S FOOD DIARY (VERSION 2.0)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fixRows = [
    ['1. 我早上七点吃早饭，早饭吃面包和鸡蛋。', 'Time before 吃 · ZERO 有 · ZERO 给!', '#DCFCE7', '#15803D'],
    ['2. 午饭吃一盘鸡饭，喝一碗汤。', '一盘鸡饭 (plate) · 喝汤 (drink soup!)', '#E0F2FE', '#0369A1'],
    ['3. 晚饭多吃蔬菜，少喝可乐，对身体很好！', '多/少 BEFORE verb · 对身体好!', '#FEF3C7', '#B45309'],
  ].map(([hz, note, bg, bd], i) => {
    const r = G(panel); tr(r, 0, -78 + i * 96);
    E('rect', { x: -320, y: -38, width: 640, height: 78, rx: 14, fill: bg, stroke: bd, 'stroke-width': 3 }, r);
    T(r, -298, -6, hz, { size: 22, weight: 800, fill: '#0F172A' });
    T(r, -298, 24, note, { size: 17, weight: 700, fill: bd, font: FB });
    tr(tick(r, 15, '#15803D'), 288, 0);
    return r;
  });

  // Bao's hawker chicken rice + green tea invite banner at bottom
  const hawkerBar = G(panel); tr(hawkerBar, 0, 156);
  E('rect', { x: -320, y: -22, width: 640, height: 44, rx: 12, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 2.5 }, hawkerBar);
  T(hawkerBar, 0, 8, 'Hawker lunch: 一盘海南鸡饭 + 一杯少糖绿茶 — 请慢用！', { size: 19, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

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
      op(hawkerBar, P(t, mid('sting2', 0.45), 0.28, pop));
      const st2 = t >= mid('sting2', 0.10);
      op(perfStamp, st2 ? 1 : 0);
      if (st2) { tr(perfStamp, 975, 222, 0.62); perfStamp.set(P(t, mid('sting2', 0.10), 0.38, linear)); }
    },
  });
  return base;
});
