/* Scene 0: Cold open (no card). Room M4 (Weather Studio M4), Marina Cove School, Singapore.
   Chloe tests her 3-disaster Mandarin TV weather bulletin; Tone, Brush & Bao slam red crosses
   on every trap (是热/是下雨/大刮风, 比昨天很热/没下雨了, 就我带一个雨伞);
   Lǎoshī Lin frames the weather families; TONE PATROL Ep 3 Title Card with full 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(18,26,48,0.95)', stroke: o.stroke || ZH.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', zhClassroom(d.bg));
  d.add('title', zhTitle(d.bg, 'Ep 3: Weather & Forecasts'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('chloe'); d.who('laoshi'); d.who('tone'); d.who('brush'); d.who('bao');

  /* Location chip */
  const loc = pill('Room M4 · Weather Studio · Singapore (32°C outside)', { stroke: ZH.gold });

  /* Showpiece: Chloe's 3-Disaster Weather Broadcast Teleprompter (Draft 1) */
  const teleG = G(d.fg);
  E('rect', { x: -345, y: -235, width: 690, height: 470, rx: 22, fill: '#FFFDF5', stroke: '#0F766E', 'stroke-width': 6 }, teleG);
  E('rect', { x: -325, y: -215, width: 650, height: 54, rx: 12, fill: '#0F172A' }, teleG);
  E('circle', { cx: -296, cy: -188, r: 9, fill: '#EF4444' }, teleG);
  T(teleG, 10, -179, 'LIVE · WEATHER STUDIO M4 (DRAFT 1)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Panel 1: 是热 / 是下雨 / 大刮风
  const p1 = G(teleG); tr(p1, 0, -104);
  E('rect', { x: -315, y: -44, width: 630, height: 88, rx: 14, fill: '#FEF3C7', stroke: '#D97706', 'stroke-width': 3 }, p1);
  T(p1, -294, -10, '1. 今天新加坡是热，是下雨，也大刮风！', { size: 24, weight: 800, fill: '#1E293B' });
  T(p1, -294, 24, 'Illegal 是 before 热 & 下雨 + 大 stuck outside 刮风!', { size: 18, weight: 700, fill: '#92400E', font: FB });
  const x1 = cross(p1, 24, '#DC2626'); tr(x1, 278, 0);

  // Panel 2: 比昨天很热 / 昨天没下雨了
  const p2 = G(teleG); tr(p2, 0, 12);
  E('rect', { x: -315, y: -44, width: 630, height: 88, rx: 14, fill: '#EDE9FE', stroke: '#7C3AED', 'stroke-width': 3 }, p2);
  T(p2, -294, -10, '2. 今天比昨天很热！昨天没下雨了！', { size: 24, weight: 800, fill: '#1E293B' });
  T(p2, -294, 24, 'Forbidden 很 inside 比 + keeping 了 after 没!', { size: 18, weight: 700, fill: '#5B21B6', font: FB });
  const x2 = cross(p2, 24, '#DC2626'); tr(x2, 278, 0);

  // Panel 3: 就我带一个雨伞
  const p3 = G(teleG); tr(p3, 0, 128);
  E('rect', { x: -315, y: -44, width: 630, height: 88, rx: 14, fill: '#FFE4E6', stroke: '#E11D48', 'stroke-width': 3 }, p3);
  T(p3, -294, -10, '3. 如果明天下雨，就我带一个雨伞！', { size: 24, weight: 800, fill: '#1E293B' });
  T(p3, -294, 24, '就 before subject 我 + wrong classifier 个 (need 把)!', { size: 18, weight: 700, fill: '#9F1239', font: FB });
  const x3 = cross(p3, 24, '#DC2626'); tr(x3, 278, 0);

  const alertStamp = zhStamp(d.fg, 'WEATHER ALERT!', '#EF4444');

  /* Reaction & roadmap cards */
  const laoshiCard = zhCard(d.fg,
    '**WELCOME TO WEATHER STUDIO M4!**\nMandarin weather words split into crisp grammar families —\nspot the family to forecast **新加坡**, **北京**, **伦敦**, & **悉尼**!',
    { w: 670, size: 26, tab: 'ROOM M4 · MANDARIN CLUB', tabCol: '#0F766E', stroke: ZH.jade, boldFill: '#FFE45C' });

  const roadCard = zhCard(d.fg,
    '**5 STEPS TO RESCUE CHLOE’S FORECAST:**\n**1.** Weather types & verb-object splits (**下大雨 / 刮大风**)\n**2.** Temperatures & feelings (**零下 / 很热** — NO **是**!)\n**3.** Multi-day forecasts & **比**   **4.** Knock-on plans (**因为/如果**)\n**5.** Four-city world weather bulletins (IGCSE 0547)',
    { w: 690, size: 24, tab: 'EPISODE ROADMAP', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 355] })
    .shot(at('broadcast') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('tone') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'shock', sweat: 1 } } })
    .shot(at('brush') - 0.05, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'shock', sweat: 1 } } })
    .shot(at('bao') - 0.05, { set: 'room', cast: { bao: { x: 215, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('laoshi') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('roadmap') - 0.05, { conf: 'chloe', cast: { chloe: { x: 255, y: 465, s: 1.02, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      chloe:  { x: 185, y: 635, s: 0.44, mood: 'happy' },
      laoshi: { x: 392, y: 635, s: 0.44, mood: 'happy' },
      tone:   { x: 600, y: 635, s: 0.44, mood: 'happy' },
      brush:  { x: 808, y: 635, s: 0.44, mood: 'smug' },
      bao:    { x: 1015, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('chloe', at('broadcast') + 0.1, 2.8);
  d.lower('tone', at('tone') + 0.1, 2.6);
  d.lower('brush', at('brush') + 0.1, 2.6);
  d.lower('bao', at('bao') + 0.1, 2.6);
  d.lower('laoshi', at('laoshi') + 0.1, 3.0);

  d.shake(at('tone') + 0.08, 9);
  d.shake(at('brush') + 0.08, 8);
  d.shake(at('bao') + 0.10, 8);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(laoshiCard, at('laoshi') + 0.08, end('laoshi') + 0.2, 775, 365);
  d.pop(roadCard, at('roadmap') + 0.08, end('roadmap') + 0.2, 780, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));

    const spVis = win(t, at('broadcast') - 0.05, end('bao') + 0.22, 0.22);
    op(teleG, spVis);
    if (spVis > 0) {
      tr(teleG, 780, 395, 0.94);
      op(x1, P(t, mid('tone', 0.22), 0.24, pop));
      op(x2, P(t, mid('brush', 0.22), 0.24, pop));
      op(x3, P(t, mid('bao', 0.22), 0.24, pop));
    }

    const stOn = t >= mid('bao', 0.35) && t <= end('bao') + 0.22;
    op(alertStamp, stOn ? 1 : 0);
    if (stOn) { tr(alertStamp, 780, 128, 0.86); alertStamp.set(P(t, mid('bao', 0.35), 0.38, linear)); }
  };
});
