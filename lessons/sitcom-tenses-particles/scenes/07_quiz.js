/* Scene 7: Quick-fire quiz + callback stinger (quiz).
   Uses zhQuizScene (which automatically hides outroC before sting1), then unveils
   Chloe's SPOTLESS Version 2.0 Mandarin Diary Card (all 4 Cold Open disasters fixed!)
   stamped 完美! PERFECT! by Bao with a 下雨了 dumpling invite! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Chloe's FIXED Diary Card (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -348, y: -215, width: 696, height: 430, rx: 24, fill: '#FFFDF5', stroke: ZH.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -328, y: -196, width: 656, height: 48, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -163, 'CHLOE’S WEEKLY MANDARIN DIARY (VERSION 2.0)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fixRows = [
    ['1. 昨天我很开心，因为去年我常常去游泳。', 'Static 很 + past habit 常常 → ZERO 了!', '#DCFCE7', '#15803D'],
    ['2. 昨天我没去图书馆，也没有零花钱。', 'Dropped 了 after 没 + ALWAYS 没有!', '#E0F2FE', '#0369A1'],
    ['3. 弟弟正在看电视呢！', 'Ongoing 正在…呢 · ZERO 是 · ZERO 了!', '#FEF3C7', '#B45309'],
    ['4. 明天会下雨，下个星期就要考试了！', 'Forecast 会 + Specific time 就要…了!', '#EDE9FE', '#6D28D9'],
  ].map(([hz, note, bg, bd], i) => {
    const r = G(panel); tr(r, 0, -104 + i * 78);
    E('rect', { x: -320, y: -32, width: 640, height: 66, rx: 12, fill: bg, stroke: bd, 'stroke-width': 2.5 }, r);
    T(r, -300, -4, hz, { size: 20, weight: 800, fill: '#0F172A' });
    T(r, -300, 22, note, { size: 15, weight: 700, fill: bd, font: FB });
    tr(tick(r, 13, '#15803D'), 290, 0);
    return r;
  });

  // Bao's 下雨了 dumpling banner at bottom
  const dumBar = G(panel); tr(dumBar, 0, 178);
  E('rect', { x: -320, y: -22, width: 640, height: 44, rx: 12, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 2.5 }, dumBar);
  T(dumBar, 0, 8, '下雨了！ Who has 吃过 (chī guo) 小笼包? Time for hot dumplings!', { size: 19, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

  const perfStamp = zhStamp(stg, '完美! PERFECT!', '#22C55E');

  const base = zhQuizScene(S, {
    accent: ZH.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      zhPop(panel, t, at('sting1'), 760, 445);
      fixRows.forEach((r, i) => op(r, P(t, mid('sting1', 0.08 + i * 0.20), 0.24, pop)));
      op(dumBar, P(t, mid('sting2', 0.45), 0.28, pop));
      const st2 = t >= mid('sting2', 0.10);
      op(perfStamp, st2 ? 1 : 0);
      if (st2) { tr(perfStamp, 980, 212, 0.58); perfStamp.set(P(t, mid('sting2', 0.10), 0.38, linear)); }
    },
  });
  return base;
});
