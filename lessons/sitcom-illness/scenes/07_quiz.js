/* Scene 7: Quick-fire quiz + callback stinger (quiz).
   Uses zhQuizScene (which automatically hides outroC before sting1), then unveils
   Chloe's SPOTLESS Version 2.0 Sick-Leave Note (every Cold Open disaster cured!)
   with Bao's steaming 温水 + 18°C Orchard Road jacket reminder + 早日康复! stamp! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Chloe's FIXED Sick-Leave Note Card (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -348, y: -200, width: 696, height: 420, rx: 24, fill: '#FFFDF5', stroke: ZH.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -328, y: -182, width: 656, height: 48, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -149, 'CHLOE’S SICK-LEAVE NOTE (VERSION 2.0)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fixRows = [
    ['1. 王老师，您好！', 'Surname first + respectful 您 (heart 心)!', '#DCFCE7', '#15803D'],
    ['2. 因为我感冒了，发烧，有点儿头疼，想向您请一天病假。', 'ZERO 有 · 有点儿 before verb · 向您请假!', '#E0F2FE', '#0369A1'],
    ['3. 我按时吃药，也多喝温水！', '吃药 (swallow) · 多 BEFORE verb!', '#FEF3C7', '#B45309'],
  ].map(([hz, note, bg, bd], i) => {
    const r = G(panel); tr(r, 0, -86 + i * 88);
    E('rect', { x: -320, y: -36, width: 640, height: 74, rx: 14, fill: bg, stroke: bd, 'stroke-width': 3 }, r);
    T(r, -298, -6, hz, { size: hz.length > 22 ? 19 : 23, weight: 800, fill: '#0F172A' });
    T(r, -298, 22, note, { size: 17, weight: 700, fill: bd, font: FB });
    tr(tick(r, 15, '#15803D'), 288, 0);
    return r;
  });

  // Bao's warm-water + Orchard Road jacket banner at bottom (clean gap below row 3!)
  const warmBar = G(panel); tr(warmBar, 0, 174);
  E('rect', { x: -320, y: -22, width: 640, height: 44, rx: 12, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 2.5 }, warmBar);
  T(warmBar, 0, 8, 'Sip 温水 (warm water) — pack a jacket for the 18°C Orchard Road mall!', { size: 18, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

  // Giant 早日康复! stamp!
  const wellStamp = zhStamp(stg, '早日康复!', '#22C55E');

  const base = zhQuizScene(S, {
    accent: ZH.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      zhPop(panel, t, at('sting1'), 760, 442);
      fixRows.forEach((r, i) => op(r, P(t, mid('sting1', 0.12 + i * 0.24), 0.24, pop)));
      op(warmBar, P(t, mid('sting2', 0.45), 0.28, pop));
      const st2 = t >= mid('sting2', 0.10);
      op(wellStamp, st2 ? 1 : 0);
      if (st2) { tr(wellStamp, 975, 222, 0.68); wellStamp.set(P(t, mid('sting2', 0.10), 0.38, linear)); }
    },
  });
  return base;
});
