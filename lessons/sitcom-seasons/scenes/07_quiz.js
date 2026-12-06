/* Scene 7: Quick-fire quiz + callback stinger (quiz).
   Uses zhQuizScene (which automatically hides outroC before sting1), then unveils
   Chloe's SPOTLESS Version 2.0 Beijing Packing Checklist (fixing every Cold Open trap!)
   plus Bao's 22°C Singapore monsoon jumper banner & giant 完美! PERFECT! stamp. */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Chloe's FIXED Packing Checklist Card (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -348, y: -206, width: 696, height: 412, rx: 24, fill: '#FFFDF5', stroke: ZH.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -328, y: -188, width: 656, height: 48, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -156, 'CHLOE’S BEIJING PACKING CHECKLIST (V2.0)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fixRows = [
    ['1. 虽然新加坡一年四季如夏，但是北京冬天比新加坡冷得多！', '虽然…但是… locked · ZERO 很 with 比 · 得多 after 冷!', '#DCFCE7', '#15803D'],
    ['2. 我要带一件羽绒服和一条蓝色的牛仔裤。', '带 = pack in bag · 一条牛仔裤 (NOT 双!) · 蓝色的!', '#E0F2FE', '#0369A1'],
    ['3. 穿运动鞋、戴一顶帽子和一条红色的围巾去堆雪人！', '穿 shoes · 戴 hat & scarf · chronological serial verbs!', '#FEF3C7', '#B45309'],
  ].map(([hz, note, bg, bd], i) => {
    const r = G(panel); tr(r, 0, -90 + i * 84);
    E('rect', { x: -320, y: -35, width: 640, height: 72, rx: 14, fill: bg, stroke: bd, 'stroke-width': 3 }, r);
    T(r, -298, -5, hz, { size: 18, weight: 800, fill: '#0F172A' });
    T(r, -298, 22, note, { size: 15, weight: 700, fill: bd, font: FB });
    tr(tick(r, 14, '#15803D'), 290, 0);
    return r;
  });

  // Bao's 22°C monsoon jumper bar at bottom
  const baoBar = G(panel); tr(baoBar, 0, 160);
  E('rect', { x: -320, y: -22, width: 640, height: 44, rx: 12, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 2.5 }, baoBar);
  T(baoBar, 0, 8, 'Singapore monsoon hits 二十二度 (22°C)? Bao wears 穿一件毛衣!', { size: 18, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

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
      op(baoBar, P(t, mid('sting2', 0.45), 0.28, pop));
      const st2 = t >= mid('sting2', 0.10);
      op(perfStamp, st2 ? 1 : 0);
      if (st2) { tr(perfStamp, 975, 222, 0.62); perfStamp.set(P(t, mid('sting2', 0.10), 0.38, linear)); }
    },
  });
  return base;
});
