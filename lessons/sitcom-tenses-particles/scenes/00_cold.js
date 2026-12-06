/* Scene 0: Cold open (no card). Room M4 (Mandarin Club), Marina Cove School, Singapore.
   Chloe reads her 4-disaster weekly Mandarin diary; Tone, Brush & Bao catch every particle trap
   (了 on static 很开心 & past habit 常常, 没去了 + 不有, 是在看电视了, 天气打算 + 下个星期快要);
   Lǎoshī Lin reveals the unchanging verb 吃 & custom Past/Present/Future Particle Timeline;
   TONE PATROL Ep 12 Title Card with full 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(18,26,48,0.95)', stroke: o.stroke || ZH.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', zhClassroom(d.bg));
  d.add('title', zhTitle(d.bg, 'Ep 12: Time & Aspect Particles in Mandarin'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('chloe'); d.who('laoshi'); d.who('tone'); d.who('brush'); d.who('bao');

  const loc = pill('Room M4 · Marina Cove School · Singapore', { stroke: ZH.gold });

  /* Showpiece 1: Chloe's 4-Disaster Weekly Diary Card */
  const diaryG = G(d.fg);
  E('rect', { x: -348, y: -252, width: 696, height: 504, rx: 22, fill: '#FFFDF5', stroke: '#92400E', 'stroke-width': 6 }, diaryG);
  E('rect', { x: -328, y: -234, width: 656, height: 50, rx: 12, fill: '#991B1B' }, diaryG);
  T(diaryG, 0, -200, 'CHLOE’S WEEKLY MANDARIN DIARY (DRAFT 1)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkRow = (y, bg, bd, hz, note, noteCol) => {
    const r = G(diaryG); tr(r, 0, y);
    E('rect', { x: -322, y: -42, width: 644, height: 84, rx: 14, fill: bg, stroke: bd, 'stroke-width': 3 }, r);
    T(r, -302, -8, hz, { size: 22, weight: 800, fill: '#1E293B' });
    T(r, -302, 24, note, { size: 17, weight: 700, fill: noteCol, font: FB });
    const x = cross(r, 20, '#DC2626'); tr(x, 286, 0);
    return { r, x };
  };
  const r1 = mkRow(-126, '#FEF3C7', '#D97706', '1. 昨天我很开心了，因为去年我常常去游泳了！', 'Stamped 了 on static 很开心 & past habit 常常!', '#92400E');
  const r2 = mkRow(-28,  '#EDE9FE', '#7C3AED', '2. 昨天我没去了图书馆，也不有零花钱！', 'Deadly 没去了 (没 + 了!) & forbidden 不有!', '#5B21B6');
  const r3 = mkRow(70,   '#FFE4E6', '#E11D48', '3. 弟弟是在看电视了！', 'Smuggled 是 before 在 AND mixed with 了!', '#9F1239');
  const r4 = mkRow(168,  '#E0F2FE', '#0284C7', '4. 明天天气打算下雨，下个星期快要考试了！', 'Clouds can’t 打算 (plan) + time before 快要…了!', '#075985');

  const alertStamp = zhStamp(d.fg, 'GRAMMAR ALERT!', '#EF4444');

  /* Showpiece 2: Unchanging Verb 吃 + Past / Present / Future Particle Timeline */
  const timeG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, timeG);
  T(timeG, 0, -198, 'MANDARIN VERBS NEVER CONJUGATE!', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Unchanging 吃 badge
  E('rect', { x: -322, y: -178, width: 644, height: 86, rx: 14, fill: 'rgba(46,196,182,0.16)', stroke: ZH.jade, 'stroke-width': 3 }, timeG);
  T(timeG, -275, -118, '吃', { size: 54, weight: 800, anchor: 'middle', fill: '#FFF7E8' });
  T(timeG, -205, -142, '**chī**  —  eat · ate · eaten · eating', { size: 24, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(timeG, -205, -110, 'Not a single stroke ever changes! Snap particles around it:', { size: 19, weight: 700, fill: '#CBD5E1', font: FB });

  // Animated Timeline Rail
  E('line', { x1: -285, y1: -32, x2: 285, y2: -32, stroke: '#475569', 'stroke-width': 8, 'stroke-linecap': 'round' }, timeG);
  const railFill = E('line', { x1: -285, y1: -32, x2: -285, y2: -32, stroke: ZH.gold, 'stroke-width': 8, 'stroke-linecap': 'round' }, timeG);
  const nodes = [
    [-215, 'PAST', '了 / 过', '昨天 · 以前', ZH.crimson],
    [0,    'RIGHT NOW', '正在 / 在…呢', '现在', ZH.jade],
    [215,  'FUTURE', '会 · 打算 · 要', '明天 · 快要…了', ZH.sky],
  ].map(([nx, topLbl, hz, sub, col]) => {
    const ng = G(timeG);
    E('circle', { cx: nx, cy: -32, r: 14, fill: col, stroke: '#FFFFFF', 'stroke-width': 3 }, ng);
    E('rect', { x: nx - 98, y: 2, width: 196, height: 122, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, ng);
    T(ng, nx, 30, topLbl, { size: 17, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(ng, nx, 72, hz, { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(ng, nx, 106, sub, { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return ng;
  });
  const cursor = E('circle', { cx: -285, cy: -32, r: 10, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, timeG);

  // Bottom negation bar
  E('rect', { x: -322, y: 146, width: 644, height: 70, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ZH.gold, 'stroke-width': 3 }, timeG);
  T(timeG, 0, 178, 'NEGATION: **不** (bù: habit / future / adj) vs **没** (méi: past / 有)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(timeG, 0, 204, 'Time words + Aspect particles = crystal-clear Mandarin!', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  const roadCard = zhCard(d.fg,
    '**5 STEPS TO RESCUE CHLOE’S DIARY:**\n**1.** Completed & New-State **了** (le) + NO-了 Zones\n**2.** Life Experience **过** (guo) & **没去过**\n**3.** Live-Camera Ongoing **正在 / 在 … (呢)**\n**4.** Future Markers (**会 / 打算 / 要 / 快要…了**)\n**5.** Ultimate Showdown: **不** (bù) vs **没 / 没有** (méi)',
    { w: 690, size: 24, tab: 'EPISODE 12 ROADMAP', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 355] })
    .shot(at('diary') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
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

  d.lower('chloe', at('diary') + 0.1, 2.8);
  d.lower('tone', at('tone') + 0.1, 2.8);
  d.lower('brush', at('brush') + 0.1, 2.8);
  d.lower('bao', at('bao') + 0.1, 2.8);
  d.lower('laoshi', at('laoshi') + 0.1, 3.0);

  d.shake(at('tone') + 0.08, 9);
  d.shake(at('brush') + 0.08, 8);
  d.shake(at('bao') + 0.10, 8);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(timeG, at('laoshi') + 0.06, end('laoshi') + 0.2, 775, 385);
  d.pop(roadCard, at('roadmap') + 0.08, end('roadmap') + 0.2, 780, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));

    const diVis = win(t, at('diary') - 0.05, end('bao') + 0.22, 0.22);
    op(diaryG, diVis);
    if (diVis > 0) {
      tr(diaryG, 780, 392, 0.94);
      op(r1.x, P(t, mid('tone', 0.20), 0.25, pop));
      op(r3.x, P(t, mid('tone', 0.58), 0.25, pop));
      op(r2.x, P(t, mid('brush', 0.25), 0.25, pop));
      op(r4.x, P(t, mid('bao', 0.25), 0.25, pop));
    }

    const stOn = t >= mid('bao', 0.40) && t <= end('bao') + 0.22;
    op(alertStamp, stOn ? 1 : 0);
    if (stOn) { tr(alertStamp, 780, 96, 0.72); alertStamp.set(P(t, mid('bao', 0.40), 0.38, linear)); }

    // Animate timeline sweep during laoshi's line
    const pRail = P(t, mid('laoshi', 0.22), 2.4, easeOut);
    const cx = lerp(-285, 285, pRail);
    attr(railFill, 'x2', cx);
    attr(cursor, 'cx', cx);
    nodes.forEach((n, i) => op(n, P(t, mid('laoshi', 0.26 + i * 0.14), 0.28, pop)));
  };
});
