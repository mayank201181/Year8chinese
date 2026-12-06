/* Scene 0: Cold open (no card). Room M4, Marina Cove School, Singapore.
   32°C Orchard Road → 18°C mall chill badge; Chloe reads her 3-Disaster Sick-Leave Draft
   (老师王+你好, 我有感冒/发烧+头疼有点儿, 拿药+喝水多+不得吃药); Tone, Brush & Bao catch every trap
   with red crosses + steaming warm-water mug + GRAMMAR ALERT! stamp; Lǎoshī Lin frames GP clinic
   & IGCSE 0547; Chloe gives the 5-step roadmap; TONE PATROL Ep 5 Title Card with 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(18,26,48,0.95)', stroke: o.stroke || ZH.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', zhClassroom(d.bg));
  d.add('title', zhTitle(d.bg, 'Ep 5: Illness, Body & Seeing the Doctor'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('chloe'); d.who('laoshi'); d.who('tone'); d.who('brush'); d.who('bao');

  /* Location + Orchard Road chill badge ('open') */
  const openG = G(d.fg);
  const loc = chip(openG, 'Room M4 · Marina Cove School · Singapore', { size: 24, fill: 'rgba(18,26,48,0.95)', stroke: ZH.gold, sw: 3, color: '#FFFFFF' });
  tr(loc, 0, -28);
  const chill = chip(openG, '32°C Orchard Road  →  18°C Mall Air-Con  →  感冒!', { size: 21, fill: 'rgba(14,116,144,0.94)', stroke: '#38BDF8', sw: 3, color: '#E0F2FE' });
  tr(chill, 0, 34);

  /* Showpiece: Chloe's 3-Disaster Sick-Leave Note Draft Card */
  const draftG = G(d.fg);
  E('rect', { x: -345, y: -235, width: 690, height: 470, rx: 22, fill: '#FFFDF5', stroke: '#92400E', 'stroke-width': 6 }, draftG);
  E('rect', { x: -325, y: -215, width: 650, height: 54, rx: 12, fill: '#991B1B' }, draftG);
  T(draftG, 0, -179, 'CHLOE’S SICK-LEAVE NOTE (DRAFT 1)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Panel 1: 老师王，你好！
  const p1 = G(draftG); tr(p1, 0, -104);
  E('rect', { x: -315, y: -44, width: 630, height: 88, rx: 14, fill: '#FEF3C7', stroke: '#D97706', 'stroke-width': 3 }, p1);
  T(p1, -294, -10, '1. 老师王，你好！', { size: 26, weight: 800, fill: '#1E293B' });
  T(p1, -294, 24, 'Lǎoshī Wáng, nǐ hǎo!  (backwards title + casual 你!)', { size: 18, weight: 700, fill: '#92400E', font: FB });
  const x1 = cross(p1, 22, '#DC2626'); tr(x1, 276, 0);

  // Panel 2: 我有感冒，也有发烧，我头疼有点儿！
  const p2 = G(draftG); tr(p2, 0, 12);
  E('rect', { x: -315, y: -44, width: 630, height: 88, rx: 14, fill: '#FFE4E6', stroke: '#E11D48', 'stroke-width': 3 }, p2);
  T(p2, -294, -10, '2. 我有感冒，也有发烧，头疼有点儿！', { size: 25, weight: 800, fill: '#1E293B' });
  T(p2, -294, 24, 'Wǒ yǒu gǎnmào / fāshāo…  (illegal 有 + end 有点儿!)', { size: 18, weight: 700, fill: '#9F1239', font: FB });
  const x2 = cross(p2, 22, '#DC2626'); tr(x2, 276, 0);

  // Panel 3: 拿药一天三次，喝水多，不得吃药！
  const p3 = G(draftG); tr(p3, 0, 128);
  E('rect', { x: -315, y: -44, width: 630, height: 88, rx: 14, fill: '#EDE9FE', stroke: '#7C3AED', 'stroke-width': 3 }, p3);
  T(p3, -294, -10, '3. 拿药三次，应该喝水多，不得吃药！', { size: 25, weight: 800, fill: '#1E293B' });
  T(p3, -294, 24, 'ná yào · hē shuǐ duō · bùdé!  (wrong verb, end 多, legal ban!)', { size: 17, weight: 700, fill: '#5B21B6', font: FB });
  const x3 = cross(p3, 22, '#DC2626'); tr(x3, 276, 0);

  const alertStamp = zhStamp(d.fg, 'GRAMMAR ALERT!', '#EF4444');

  /* Steaming mug of 温水 badge for Bao ('bao') */
  const mugG = G(d.fg);
  E('rect', { x: -130, y: -56, width: 260, height: 112, rx: 18, fill: 'rgba(16,24,44,0.96)', stroke: ZH.sky, 'stroke-width': 3.5 }, mugG);
  // Simple mug icon on left
  E('rect', { x: -102, y: -16, width: 46, height: 48, rx: 8, fill: '#FEF3C7', stroke: '#B45309', 'stroke-width': 3 }, mugG);
  E('path', { d: 'M-56,-4 Q-38,-4 -38,10 Q-38,24 -56,24', fill: 'none', stroke: '#B45309', 'stroke-width': 4 }, mugG);
  const mugSteam = heatWaves(mugG, { n: 2, h: 28, spacing: 14, color: '#BAE6FD', width: 3 });
  tr(mugSteam, -79, -20);
  T(mugG, 36, -6, '温水 wēnshuǐ', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mugG, 36, 26, 'Warm water cure!', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* Lǎoshī & Roadmap cards */
  const laoshiCard = zhCard(d.fg,
    '**WELCOME TO CLINIC MANDARIN!**\nFrom a Singapore GP clinic (**诊所** zhěnsuǒ)\nto your **IGCSE 0547** health roleplay,\nevery body part, ache, and prescription follows crisp logic.',
    { w: 670, size: 26, tab: 'ROOM M4 · MANDARIN CLUB', tabCol: '#0F766E', stroke: ZH.jade, boldFill: '#FFE45C' });

  const roadCard = zhCard(d.fg,
    '**5 STEPS TO CURE CHLOE’S NOTE:**\n**1.** Body Parts & Radicals (**月 / 目 / 口**)\n**2.** Symptoms Without **有** (**头疼 / 发烧 / 感冒**)\n**3.** Clinic & Prescription (**吃药 / 一天三次，一次两片**)\n**4.** Advice (**应该 / 得 děi / 多 / 别**)   **5.** Polite **请假条**',
    { w: 690, size: 24, tab: 'EPISODE ROADMAP', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 355] })
    .shot(at('text') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('tone') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'shock', sweat: 1 } } })
    .shot(at('brush') - 0.05, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'shock', sweat: 1 } } })
    .shot(at('bao') - 0.05, { set: 'room', cast: { bao: { x: 210, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('laoshi') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('roadmap') - 0.05, { conf: 'chloe', cast: { chloe: { x: 255, y: 465, s: 1.02, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      chloe:  { x: 185, y: 635, s: 0.44, mood: 'happy' },
      laoshi: { x: 392, y: 635, s: 0.44, mood: 'happy' },
      tone:   { x: 600, y: 635, s: 0.44, mood: 'happy' },
      brush:  { x: 808, y: 635, s: 0.44, mood: 'smug' },
      bao:    { x: 1015, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('chloe', at('text') + 0.1, 2.8);
  d.lower('tone', at('tone') + 0.1, 2.8);
  d.lower('brush', at('brush') + 0.1, 2.8);
  d.lower('bao', at('bao') + 0.1, 2.8);
  d.lower('laoshi', at('laoshi') + 0.1, 3.0);

  d.shake(at('tone') + 0.08, 9);
  d.shake(at('brush') + 0.08, 8);
  d.shake(at('bao') + 0.10, 7);

  d.pop(openG, at('open') + 0.1, end('open') + 0.25, 600, 540);
  d.pop(mugG, at('bao') + 0.15, end('bao') + 0.2, 225, 220);
  d.pop(laoshiCard, at('laoshi') + 0.08, end('laoshi') + 0.2, 775, 365);
  d.pop(roadCard, at('roadmap') + 0.08, end('roadmap') + 0.2, 780, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    mugSteam.upd(t);

    const spVis = win(t, at('text') - 0.05, end('bao') + 0.22, 0.22);
    op(draftG, spVis);
    if (spVis > 0) {
      tr(draftG, 780, 395, 0.94);
      op(x1, P(t, mid('tone', 0.20), 0.25, pop));
      op(x2, P(t, mid('tone', 0.58), 0.25, pop));
      op(x3, P(t, mid('brush', 0.25), 0.25, pop));
    }

    const stOn = t >= mid('bao', 0.25) && t <= end('bao') + 0.22;
    op(alertStamp, stOn ? 1 : 0);
    if (stOn) { tr(alertStamp, 780, 128, 0.88); alertStamp.set(P(t, mid('bao', 0.25), 0.38, linear)); }
  };
});
