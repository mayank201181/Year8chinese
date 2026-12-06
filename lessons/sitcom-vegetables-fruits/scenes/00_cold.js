/* Scene 0: Cold open (no card). Room M4, Marina Cove School, Singapore.
   Chloe rehearses her Tiong Bahru wet-market (巴刹) roleplay with 3 classic market disasters:
   1. 这些草莓是很甜 (illegal 是 before adj + calling 便宜 biànyí);
   2. 我要二斤番茄 · 三块五 = $3.05? (wrong 二斤 + misreading $3.50);
   3. 老板，有点儿便宜吧！打八折 = 80% off! (backwards 有点儿 + flipped discount).
   Tone, Brush & Bao catch every trap; Lǎoshī Lin frames 5 market skills; TONE PATROL Ep 8 Title Card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(18,26,48,0.95)', stroke: o.stroke || ZH.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', zhClassroom(d.bg));
  d.add('title', zhTitle(d.bg, 'Ep 8: Vegetables, Fruits & Market Shopping'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('chloe'); d.who('laoshi'); d.who('tone'); d.who('brush'); d.who('bao');

  /* Location chip */
  const loc = pill('Room M4 · Marina Cove School · Singapore', { stroke: ZH.gold });

  /* Showpiece: Chloe's 3-Disaster Tiong Bahru Market Script Card */
  const speechG = G(d.fg);
  E('rect', { x: -342, y: -235, width: 684, height: 470, rx: 22, fill: '#FFFDF5', stroke: '#92400E', 'stroke-width': 6 }, speechG);
  E('rect', { x: -322, y: -215, width: 644, height: 54, rx: 12, fill: '#991B1B' }, speechG);
  T(speechG, 0, -179, 'CHLOE’S WET-MARKET SCRIPT (DRAFT 1)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Panel 1: Illegal 是 before adjective + biànyí
  const p1 = G(speechG); tr(p1, 0, -104);
  E('rect', { x: -312, y: -44, width: 624, height: 88, rx: 14, fill: '#FEF3C7', stroke: '#D97706', 'stroke-width': 3 }, p1);
  T(p1, -290, -10, '1. 这些草莓是很甜！', { size: 27, weight: 800, fill: '#1E293B' });
  T(p1, -290, 24, 'cǎoméi shì hěn tián!  (illegal 是 + calling 便宜 biànyí!)', { size: 18, weight: 700, fill: '#92400E', font: FB });
  const x1 = cross(p1, 23, '#DC2626'); tr(x1, 274, 0);

  // Panel 2: 二斤 + 三块五 = $3.05?
  const p2 = G(speechG); tr(p2, 0, 12);
  E('rect', { x: -312, y: -44, width: 624, height: 88, rx: 14, fill: '#EDE9FE', stroke: '#7C3AED', 'stroke-width': 3 }, p2);
  T(p2, -290, -10, '2. 我要二斤番茄 · 三块五 = $3.05?', { size: 25, weight: 800, fill: '#1E293B' });
  T(p2, -290, 24, 'èr jīn + sān kuài wǔ = $3.05?  (use 两斤 · means $3.50!)', { size: 18, weight: 700, fill: '#5B21B6', font: FB });
  const x2 = cross(p2, 23, '#DC2626'); tr(x2, 274, 0);

  // Panel 3: 有点儿便宜吧 + 打八折 = 80% off
  const p3 = G(speechG); tr(p3, 0, 128);
  E('rect', { x: -312, y: -44, width: 624, height: 88, rx: 14, fill: '#FFE4E6', stroke: '#E11D48', 'stroke-width': 3 }, p3);
  T(p3, -290, -10, '3. 老板，有点儿便宜吧！打八折 = 80% off!', { size: 22, weight: 800, fill: '#1E293B' });
  T(p3, -290, 24, 'yǒudiǎnr piányi + dǎ bā zhé  (backwards + PAY 80%!)', { size: 18, weight: 700, fill: '#9F1239', font: FB });
  const x3 = cross(p3, 23, '#DC2626'); tr(x3, 274, 0);

  const alertStamp = zhStamp(d.fg, 'MARKET ALERT!', '#EF4444');

  /* Reaction & roadmap cards */
  const laoshiCard = zhCard(d.fg,
    '**WELCOME TO MARKET MANDARIN!**\nFrom a Tiong Bahru **巴刹** (bāshā, wet market)\nto a Beijing **菜市场** (càishìchǎng),\nfive crisp skills make you a confident shopper.',
    { w: 670, size: 26, tab: 'ROOM M4 · MANDARIN CLUB', tabCol: '#0F766E', stroke: ZH.jade, boldFill: '#FFE45C' });

  const roadCard = zhCard(d.fg,
    '**5 MARKET MISSIONS TODAY:**\n**1.** Fruits, Radicals & Taste (**水果 · 又…又…**)\n**2.** Veg, History & Health (**蔬菜 · 多吃**)\n**3.** Weights & Money (**斤/公斤 · 块/毛**)\n**4.** Bargaining & **打折**   **5.** Full **巴刹** Dialogue',
    { w: 685, size: 25, tab: 'EPISODE 8 ROADMAP', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 355] })
    .shot(at('speech') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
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

  d.lower('chloe', at('speech') + 0.1, 2.8);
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

    const spVis = win(t, at('speech') - 0.05, end('bao') + 0.22, 0.22);
    op(speechG, spVis);
    if (spVis > 0) {
      tr(speechG, 780, 395, 0.94);
      op(x1, P(t, mid('tone', 0.25), 0.25, pop));
      op(x2, P(t, mid('brush', 0.25), 0.25, pop));
      op(x3, P(t, mid('bao', 0.25), 0.25, pop));
    }

    const stOn = t >= mid('bao', 0.35) && t <= end('bao') + 0.22;
    op(alertStamp, stOn ? 1 : 0);
    if (stOn) { tr(alertStamp, 780, 125, 0.86); alertStamp.set(P(t, mid('bao', 0.35), 0.38, linear)); }
  };
});
