/* Scene 7: Quick-fire quiz + callback stinger (quiz).
   Uses zhQuizScene (which automatically hides outroC before sting1), then unveils
   Chloe's SPOTLESS Version 2.0 CCA Fair Card (every Cold Open disaster fixed!)
   + Bao's East Coast Park cycling & satay banner + 完美! PERFECT! stamp! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Chloe's FIXED CCA Fair Card (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -348, y: -195, width: 696, height: 390, rx: 24, fill: '#FFFDF5', stroke: ZH.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -328, y: -176, width: 656, height: 50, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -142, 'CHLOE’S CCA FAIR CARD (VERSION 2.0)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fixRows = [
    ['1. 我周末喜欢打篮球和踢足球！', '打 (扌 hand) + 踢 (足 foot) — ZERO 玩!', '#DCFCE7', '#15803D'],
    ['2. 弟弟会拉小提琴，我对中国音乐很感兴趣！', '拉 (pull bow) + 对+Topic BEFORE 感兴趣!', '#E0F2FE', '#0369A1'],
    ['3. 今天发烧不能去游泳，可是姐姐弹钢琴弹得非常好！', '不能 (fever!) + Verb-Echo 弹得非常好!', '#FEF3C7', '#B45309'],
  ].map(([hz, note, bg, bd], i) => {
    const r = G(panel); tr(r, 0, -78 + i * 96);
    E('rect', { x: -320, y: -38, width: 640, height: 78, rx: 14, fill: bg, stroke: bd, 'stroke-width': 3 }, r);
    T(r, -298, -6, hz, { size: hz.length > 22 ? 20 : 22, weight: 800, fill: '#0F172A' });
    T(r, -298, 24, note, { size: 17, weight: 700, fill: bd, font: FB });
    tr(tick(r, 15, '#15803D'), 288, 0);
    return r;
  });

  // Bao's East Coast Park cycling & satay banner at bottom
  const ecpBar = G(panel); tr(ecpBar, 0, 156);
  E('rect', { x: -320, y: -22, width: 640, height: 44, rx: 12, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 2.5 }, ecpBar);
  T(ecpBar, 0, 8, '东海岸公园骑自行车 — East Coast Park cycling + satay!', { size: 20, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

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
      op(ecpBar, P(t, mid('sting2', 0.45), 0.28, pop));
      const st2 = t >= mid('sting2', 0.10);
      op(perfStamp, st2 ? 1 : 0);
      if (st2) { tr(perfStamp, 975, 222, 0.62); perfStamp.set(P(t, mid('sting2', 0.10), 0.38, linear)); }
    },
  });
  return base;
});
