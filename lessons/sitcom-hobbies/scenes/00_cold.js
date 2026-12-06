/* Scene 0: Cold open (no card). Room M4 (Mandarin Club), Marina Cove School, Singapore.
   CCA Fair Day! Chloe reads her 3-disaster CCA card (玩篮球/玩足球 + 弹小提琴,
   我感兴趣对中国音乐, 发烧不会去游泳 + 弹钢琴得非常好); Tone, Brush & Bao catch every trap;
   Lǎoshī Lin frames Mandarin's physical-motion verb logic; TONE PATROL Ep 6 Title Card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(18,26,48,0.95)', stroke: o.stroke || ZH.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', zhClassroom(d.bg));
  d.add('title', zhTitle(d.bg, 'Ep 6: Hobbies, Sports & Music'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('chloe'); d.who('laoshi'); d.who('tone'); d.who('brush'); d.who('bao');

  /* Location chip */
  const loc = pill('Room M4 · Marina Cove School · CCA Fair Day', { stroke: ZH.gold });

  /* Showpiece: Chloe's 3-Disaster CCA Fair Card (Draft 1) */
  const speechG = G(d.fg);
  E('rect', { x: -348, y: -235, width: 696, height: 470, rx: 22, fill: '#FFFDF5', stroke: '#92400E', 'stroke-width': 6 }, speechG);
  E('rect', { x: -328, y: -215, width: 656, height: 54, rx: 12, fill: '#991B1B' }, speechG);
  T(speechG, 0, -179, 'CHLOE’S CCA FAIR CARD (DRAFT 1)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Panel 1: 玩篮球 / 玩足球 + 弹小提琴
  const p1 = G(speechG); tr(p1, 0, -104);
  E('rect', { x: -318, y: -44, width: 636, height: 88, rx: 14, fill: '#FEF3C7', stroke: '#D97706', 'stroke-width': 3 }, p1);
  T(p1, -296, -10, '1. 喜欢玩篮球、玩足球，弟弟会弹小提琴！', { size: 24, weight: 800, fill: '#1E293B' });
  T(p1, -296, 24, 'wán lánqiú / tán xiǎotíqín  (NO 玩 for sports · NO 弹 for violin!)', { size: 17, weight: 700, fill: '#92400E', font: FB });
  const x1 = cross(p1, 22, '#DC2626'); tr(x1, 282, 0);

  // Panel 2: 我感兴趣对中国音乐
  const p2 = G(speechG); tr(p2, 0, 12);
  E('rect', { x: -318, y: -44, width: 636, height: 88, rx: 14, fill: '#EDE9FE', stroke: '#7C3AED', 'stroke-width': 3 }, p2);
  T(p2, -296, -10, '2. 我感兴趣对中国音乐！', { size: 25, weight: 800, fill: '#1E293B' });
  T(p2, -296, 24, 'gǎn xìngqù duì Zhōngguó yīnyuè  (对+Topic MUST go first!)', { size: 17, weight: 700, fill: '#5B21B6', font: FB });
  const x2 = cross(p2, 22, '#DC2626'); tr(x2, 282, 0);

  // Panel 3: 发烧不会去游泳 + 弹钢琴得非常好
  const p3 = G(speechG); tr(p3, 0, 128);
  E('rect', { x: -318, y: -44, width: 636, height: 88, rx: 14, fill: '#FFE4E6', stroke: '#E11D48', 'stroke-width': 3 }, p3);
  T(p3, -296, -10, '3. 发烧不会去游泳，姐姐弹钢琴得非常好！', { size: 24, weight: 800, fill: '#1E293B' });
  T(p3, -296, 24, 'bú huì + tán gāngqín de  (use 不能 for fever · 得 hugs verb!)', { size: 17, weight: 700, fill: '#9F1239', font: FB });
  const x3 = cross(p3, 22, '#DC2626'); tr(x3, 282, 0);

  const alertStamp = zhStamp(d.fg, 'VERB ALERT!', '#EF4444');

  /* Bao physics-of-motion + Lǎoshī welcome + roadmap cards */
  const baoCard = zhCard(d.fg,
    '**MANDARIN THINKS LIKE A PHYSICIST!**\nFrom East Coast Park (**东海岸公园**) cycling\nto Singapore CCAs (**课外活动**),\nevery verb matches **how your body moves**!',
    { w: 660, size: 26, tab: 'SINGAPORE LIFE', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

  const laoshiCard = zhCard(d.fg,
    '**DITCH ENGLISH UMBRELLA “PLAY”!**\n**打** (hand) · **踢** (foot) · **骑** (ride)\n**弹** (keys/pluck) · **拉** (bow) · **吹** (blow)\n**下** (chess) · **玩** (computer games only!)',
    { w: 660, size: 26, tab: 'ROOM M4 · MANDARIN CLUB', tabCol: '#0F766E', stroke: ZH.jade, boldFill: '#FFE45C' });

  const roadCard = zhCard(d.fg,
    '**5 FIXES BEFORE CCA FAIR:**\n**1.** Sports Verbs (**打 / 踢 / 骑 / 游泳**)\n**2.** Music & Quiet Hobbies (**弹 / 拉 / 吹 / 一边…一边…**)\n**3.** Preferences & Interest (**最喜欢 / 对…感兴趣**)\n**4.** Three “Cans” (**会 / 能 / 可以**) + **得**   **5.** CCAs (**课外活动**)',
    { w: 690, size: 24, tab: 'EPISODE ROADMAP', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 355] })
    .shot(at('speech') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('tone') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'shock', sweat: 1 } } })
    .shot(at('brush') - 0.05, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'shock', sweat: 1 } } })
    .shot(at('bao') - 0.05, { set: 'room', cast: { bao: { x: 215, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('laoshi') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('roadmap') - 0.05, { conf: 'chloe', cast: { chloe: { x: 255, y: 465, s: 1.02, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      chloe:  { x: 185, y: 635, s: 0.44, mood: 'happy' },
      laoshi: { x: 392, y: 635, s: 0.44, mood: 'happy' },
      tone:   { x: 600, y: 635, s: 0.44, mood: 'happy' },
      brush:  { x: 808, y: 635, s: 0.44, mood: 'smug' },
      bao:    { x: 1015, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('chloe', at('speech') + 0.1, 2.8);
  d.lower('tone', at('tone') + 0.1, 2.8);
  d.lower('brush', at('brush') + 0.1, 2.8);
  d.lower('bao', at('bao') + 0.1, 2.8);
  d.lower('laoshi', at('laoshi') + 0.1, 3.0);

  d.shake(at('tone') + 0.08, 9);
  d.shake(at('brush') + 0.08, 8);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(baoCard, at('bao') + 0.08, end('bao') + 0.2, 775, 365);
  d.pop(laoshiCard, at('laoshi') + 0.08, end('laoshi') + 0.2, 775, 365);
  d.pop(roadCard, at('roadmap') + 0.08, end('roadmap') + 0.2, 780, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));

    const spVis = win(t, at('speech') - 0.05, end('brush') + 0.22, 0.22);
    op(speechG, spVis);
    if (spVis > 0) {
      tr(speechG, 780, 395, 0.94);
      op(x1, P(t, mid('tone', 0.22), 0.25, pop));
      op(x2, P(t, mid('brush', 0.16), 0.25, pop));
      op(x3, P(t, mid('brush', 0.48), 0.25, pop));
    }

    const stOn = t >= mid('brush', 0.52) && t <= end('brush') + 0.22;
    op(alertStamp, stOn ? 1 : 0);
    if (stOn) { tr(alertStamp, 780, 128, 0.88); alertStamp.set(P(t, mid('brush', 0.52), 0.38, linear)); }
  };
});
