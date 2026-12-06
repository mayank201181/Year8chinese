/* Scene 0: Cold open (no card). Room M4 (Mandarin Club), Marina Cove School, Singapore.
   Chloe reads her 3-disaster December Beijing packing script; Tone, Brush & Bao catch every trap
   (misplaced 都 + illegal 很 with 比, swapped 穿/戴 + 一双牛仔裤, 戴眼睛 eyeballs + dangling 虽然);
   Lǎoshī Lin frames Singapore vs winter travel; TONE PATROL Ep 4 Title Card with full 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(18,26,48,0.95)', stroke: o.stroke || ZH.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', zhClassroom(d.bg));
  d.add('title', zhTitle(d.bg, 'Ep 4: Four Seasons & Clothing'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('chloe'); d.who('laoshi'); d.who('tone'); d.who('brush'); d.who('bao');

  /* Location chip */
  const loc = pill('Room M4 · Marina Cove School · Singapore (32°C)', { stroke: ZH.gold });

  /* Showpiece: Chloe's 3-Disaster Beijing Packing Draft */
  const draftG = G(d.fg);
  E('rect', { x: -345, y: -238, width: 690, height: 476, rx: 22, fill: '#FFFDF5', stroke: '#92400E', 'stroke-width': 6 }, draftG);
  E('rect', { x: -325, y: -218, width: 650, height: 54, rx: 12, fill: '#991B1B' }, draftG);
  T(draftG, 0, -182, 'CHLOE’S BEIJING PACKING DRAFT (TAKE 1)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Panel 1: 都一年四季 + 比新加坡很冷
  const p1 = G(draftG); tr(p1, 0, -104);
  E('rect', { x: -315, y: -44, width: 630, height: 88, rx: 14, fill: '#FEF3C7', stroke: '#D97706', 'stroke-width': 3 }, p1);
  T(p1, -294, -10, '1. 新加坡都一年四季很热，冬天比新加坡很冷！', { size: 23, weight: 800, fill: '#1E293B' });
  T(p1, -294, 24, 'dōu before 一年四季  +  illegal 很 inside 比!', { size: 19, weight: 700, fill: '#92400E', font: FB });
  const x1 = cross(p1, 22, '#DC2626'); tr(x1, 276, 0);

  // Panel 2: 穿帽子 + 戴运动鞋 + 一双牛仔裤
  const p2 = G(draftG); tr(p2, 0, 12);
  E('rect', { x: -315, y: -44, width: 630, height: 88, rx: 14, fill: '#EDE9FE', stroke: '#7C3AED', 'stroke-width': 3 }, p2);
  T(p2, -294, -10, '2. 穿一顶帽子、戴一双运动鞋、穿一双牛仔裤！', { size: 23, weight: 800, fill: '#1E293B' });
  T(p2, -294, 24, 'Swapped 穿 & 戴  +  一双牛仔裤 (NOT 条!)', { size: 19, weight: 700, fill: '#5B21B6', font: FB });
  const x2 = cross(p2, 22, '#DC2626'); tr(x2, 276, 0);

  // Panel 3: 戴一副眼睛 + dangling 虽然
  const p3 = G(draftG); tr(p3, 0, 128);
  E('rect', { x: -315, y: -44, width: 630, height: 88, rx: 14, fill: '#FFE4E6', stroke: '#E11D48', 'stroke-width': 3 }, p3);
  T(p3, -294, -10, '3. 戴一副眼睛！虽然不下雪，我最喜欢冬天！', { size: 23, weight: 800, fill: '#1E293B' });
  T(p3, -294, 24, 'Wearing eyeballs (眼睛)  +  虽然 missing 但是!', { size: 19, weight: 700, fill: '#9F1239', font: FB });
  const x3 = cross(p3, 22, '#DC2626'); tr(x3, 276, 0);

  const alertStamp = zhStamp(d.fg, 'PACKING ALERT!', '#EF4444');

  /* Reaction & roadmap cards */
  const laoshiCard = zhCard(d.fg,
    '**SINGAPORE TO WINTER SKIES!**\nDaily Singapore: **一件T恤衫** + **一条短裤**\nHoliday flights: **北京** · **哈尔滨** · **伦敦**\nUnlock climates, **比**, **穿 vs 戴** & classifiers!',
    { w: 670, size: 26, tab: 'ROOM M4 · MANDARIN CLUB', tabCol: '#0F766E', stroke: ZH.jade, boldFill: '#FFE45C' });

  const roadCard = zhCard(d.fg,
    '**5 STEPS TO RESCUE CHLOE’S SUITCASE:**\n**1.** Four Seasons (**春天 · 夏天 · 秋天 · 冬天**)\n**2.** Climates (**新加坡 vs 北京** · **比** & **一样**)\n**3.** **穿 vs 戴** + 5 Classifiers (**件/条/双/顶/副**)\n**4.** Activities & Packing   **5.** Top-Band Writing',
    { w: 690, size: 24, tab: 'EPISODE ROADMAP', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 355] })
    .shot(at('draft') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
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

  d.lower('chloe', at('draft') + 0.1, 2.8);
  d.lower('tone', at('tone') + 0.1, 2.8);
  d.lower('brush', at('brush') + 0.1, 2.8);
  d.lower('bao', at('bao') + 0.1, 2.8);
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

    const drVis = win(t, at('draft') - 0.05, end('bao') + 0.22, 0.22);
    op(draftG, drVis);
    if (drVis > 0) {
      tr(draftG, 780, 395, 0.94);
      op(x1, P(t, mid('tone', 0.25), 0.25, pop));
      op(x2, P(t, mid('brush', 0.25), 0.25, pop));
      op(x3, P(t, mid('bao', 0.25), 0.25, pop));
    }

    const stOn = t >= mid('bao', 0.35) && t <= end('bao') + 0.22;
    op(alertStamp, stOn ? 1 : 0);
    if (stOn) { tr(alertStamp, 780, 128, 0.88); alertStamp.set(P(t, mid('bao', 0.35), 0.38, linear)); }
  };
});
