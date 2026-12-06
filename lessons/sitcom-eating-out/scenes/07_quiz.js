/* Scene 7: Quick-fire quiz + callback stinger (quiz).
   Uses zhQuizScene (which automatically hides outroC before sting1), then unveils
   Chloe's SPOTLESS Version 2.0 Restaurant Roleplay Card (every Cold Open disaster fixed!)
   stamped 美味! DELICIOUS! by Bao! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Chloe's FIXED Restaurant Roleplay Card (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -348, y: -198, width: 696, height: 396, rx: 24, fill: '#FFFDF5', stroke: ZH.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -328, y: -178, width: 656, height: 50, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -144, 'CHLOE’S RESTAURANT ROLEPLAY (VERSION 2.0)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fixRows = [
    ['1. 我们有四位，请问可以看菜单吗？', 'Polite 位 for guests · 菜单 for menu!', '#DCFCE7', '#15803D'],
    ['2. 来一碗牛肉面、一碗酸辣汤，请不要太辣！', 'Lively 来 + exact classifiers · drop 菜!', '#E0F2FE', '#0369A1'],
    ['3. 我对花生过敏。汤很好喝，服务员，买单！', '对…过敏 · soup = 好喝 · 买单 for bill!', '#FEF3C7', '#B45309'],
  ].map(([hz, note, bg, bd], i) => {
    const r = G(panel); tr(r, 0, -84 + i * 86);
    E('rect', { x: -320, y: -35, width: 640, height: 70, rx: 14, fill: bg, stroke: bd, 'stroke-width': 3 }, r);
    T(r, -298, -5, hz, { size: 21, weight: 800, fill: '#0F172A' });
    T(r, -298, 22, note, { size: 16, weight: 700, fill: bd, font: FB });
    tr(tick(r, 14, '#15803D'), 288, 0);
    return r;
  });

  // Bao's hawker dabao invite banner at bottom
  const baoBar = G(panel); tr(baoBar, 0, 158);
  E('rect', { x: -320, y: -22, width: 640, height: 44, rx: 12, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 2.5 }, baoBar);
  T(baoBar, 0, 8, 'Time to 打包 (dǎbāo) 海南鸡饭 at the 小贩中心! ★★★★★', { size: 20, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

  // Giant DELICIOUS stamp!
  const delStamp = zhStamp(stg, '美味! DELICIOUS!', '#22C55E');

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
      const st2 = t >= mid('sting2', 0.08);
      op(delStamp, st2 ? 1 : 0);
      if (st2) { tr(delStamp, 982, 210, 0.56); delStamp.set(P(t, mid('sting2', 0.08), 0.38, linear)); }
    },
  });
  return base;
});
