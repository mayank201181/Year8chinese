/* Scene 0: Cold open (no card). Room M4 (Mandarin Club), Marina Cove School, Singapore.
   Chloe delivers her 3-disaster Self-Introduction speech; Tone, Brush & Bao catch every trap
   (casual 你好 + illegal 是 before age, wrong classifier 个 + illegal 不有, English time-at-end + 在);
   Lǎoshī Lin frames the 5 building blocks; TONE PATROL Ep 1 Title Card with full 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(18,26,48,0.95)', stroke: o.stroke || ZH.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', zhClassroom(d.bg));
  d.add('title', zhTitle(d.bg, 'Ep 1: Self-Introduction, Family & Daily Routine'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('chloe'); d.who('laoshi'); d.who('tone'); d.who('brush'); d.who('bao');

  /* Location chip */
  const loc = pill('Room M4 · Marina Cove School · Singapore', { stroke: ZH.gold });

  /* Showpiece: Chloe's 3-Disaster Self-Introduction Speech Card */
  const speechG = G(d.fg);
  E('rect', { x: -340, y: -235, width: 680, height: 470, rx: 22, fill: '#FFFDF5', stroke: '#92400E', 'stroke-width': 6 }, speechG);
  E('rect', { x: -320, y: -215, width: 640, height: 54, rx: 12, fill: '#991B1B' }, speechG);
  T(speechG, 0, -179, 'CHLOE’S SELF-INTRO SPEECH (DRAFT 1)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Panel 1: Casual 你好 + 我是十三岁
  const p1 = G(speechG); tr(p1, 0, -104);
  E('rect', { x: -310, y: -44, width: 620, height: 88, rx: 14, fill: '#FEF3C7', stroke: '#D97706', 'stroke-width': 3 }, p1);
  T(p1, -288, -10, '1. 你好老师！我是十三岁！', { size: 27, weight: 800, fill: '#1E293B' });
  T(p1, -288, 24, 'Nǐ hǎo lǎoshī! Wǒ shì shísān suì!  (casual + illegal 是!)', { size: 19, weight: 700, fill: '#92400E', font: FB });
  const x1 = cross(p1, 24, '#DC2626'); tr(x1, 272, 0);

  // Panel 2: 四个狗 + 不有哥哥
  const p2 = G(speechG); tr(p2, 0, 12);
  E('rect', { x: -310, y: -44, width: 620, height: 88, rx: 14, fill: '#EDE9FE', stroke: '#7C3AED', 'stroke-width': 3 }, p2);
  T(p2, -288, -10, '2. 我家有四个狗，我不有哥哥！', { size: 27, weight: 800, fill: '#1E293B' });
  T(p2, -288, 24, 'sì gè gǒu, wǒ bù yǒu gēge!  (wrong 个 + forbidden 不有!)', { size: 19, weight: 700, fill: '#5B21B6', font: FB });
  const x2 = cross(p2, 24, '#DC2626'); tr(x2, 272, 0);

  // Panel 3: 我起床在六点半每天早上
  const p3 = G(speechG); tr(p3, 0, 128);
  E('rect', { x: -310, y: -44, width: 620, height: 88, rx: 14, fill: '#FFE4E6', stroke: '#E11D48', 'stroke-width': 3 }, p3);
  T(p3, -288, -10, '3. 我起床在六点半每天早上！', { size: 27, weight: 800, fill: '#1E293B' });
  T(p3, -288, 24, 'qǐchuáng zài liù diǎn bàn… (English order + 在!)', { size: 17, weight: 700, fill: '#9F1239', font: FB });
  const x3 = cross(p3, 24, '#DC2626'); tr(x3, 272, 0);

  const alertStamp = zhStamp(d.fg, 'GRAMMAR ALERT!', '#EF4444');

  /* Reaction & roadmap cards */
  const laoshiCard = zhCard(d.fg,
    '**WELCOME TO YEAR 8 MANDARIN!**\nFrom Singapore hawker centres (**小贩中心**)\nto your **IGCSE 0547** speaking roleplay,\nevery conversation starts right here.',
    { w: 660, size: 27, tab: 'ROOM M4 · MANDARIN CLUB', tabCol: '#0F766E', stroke: ZH.jade, boldFill: '#FFE45C' });

  const roadCard = zhCard(d.fg,
    '**5 STEPS TO RESCUE CHLOE’S SPEECH:**\n**1.** Greetings & Identity (**您好 / 叫 / 哪国人**)\n**2.** Family & Pets (**口 / 个 / 只 / 没有**)\n**3.** Clock Times (**点 / 半 / 刻 / 差**)\n**4.** Daily Routine (**S · T · P · V**)   **5.** Full Self-Intro',
    { w: 680, size: 25, tab: 'EPISODE ROADMAP', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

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
    if (stOn) { tr(alertStamp, 780, 128, 0.88); alertStamp.set(P(t, mid('bao', 0.35), 0.38, linear)); }
  };
});
