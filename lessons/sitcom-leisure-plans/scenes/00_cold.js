/* Scene 0: Cold open (no card). Room M4 (Mandarin Club), Marina Cove School, Singapore.
   Friday afternoon! Chloe sends her 3-disaster WhatsApp Weekend Invite (Draft 1);
   Tone, Brush & Bao catch every trap (1st-tone yǒu kōng "empty sky" + English end-piling,
   illegal 了 on habitual 常常 and past negative 没, future 打算+去了 + double question 怎么样吗);
   Lǎoshī Lin frames Stage-Before-Action; TONE PATROL Ep 7 Title Card with full 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(18,26,48,0.95)', stroke: o.stroke || ZH.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', zhClassroom(d.bg));
  d.add('title', zhTitle(d.bg, 'Ep 7: Free Time, Frequency & Weekend Plans'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('chloe'); d.who('laoshi'); d.who('tone'); d.who('brush'); d.who('bao');

  /* Location chip */
  const loc = pill('Room M4 · Marina Cove School · Friday 3:45 pm', { stroke: ZH.gold });

  /* Showpiece: Chloe's WhatsApp Weekend Invite Smartphone Card (Draft 1) */
  const phoneG = G(d.fg);
  E('rect', { x: -348, y: -245, width: 696, height: 490, rx: 28, fill: '#0F172A', stroke: '#475569', 'stroke-width': 6 }, phoneG);
  // App header bar
  E('rect', { x: -334, y: -231, width: 668, height: 56, rx: 16, fill: '#075E54' }, phoneG);
  E('circle', { cx: -300, cy: -203, r: 16, fill: '#F5B731', stroke: '#FFF7E8', 'stroke-width': 2.5 }, phoneG);
  T(phoneG, -300, -196, 'C', { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(phoneG, -270, -206, 'Y8 Weekend Hangout Chat', { size: 22, weight: 800, fill: '#FFFFFF' });
  T(phoneG, -270, -184, 'Chloe · Voice Invite (Draft 1)', { size: 16, weight: 700, fill: '#A7F3D0', font: FB });

  // Chat backdrop
  E('rect', { x: -334, y: -168, width: 668, height: 398, rx: 14, fill: '#1E293B' }, phoneG);

  // Bubble 1: yǒu kōng + English order
  const b1 = G(phoneG); tr(b1, 0, -110);
  E('rect', { x: -316, y: -44, width: 632, height: 90, rx: 16, fill: '#FEF3C7', stroke: '#D97706', 'stroke-width': 3 }, b1);
  T(b1, -296, -11, '1. 你有空吗 (kōng?!) 我逛街在乌节路这个周末跟朋友！', { size: 19, weight: 800, fill: '#1E293B' });
  T(b1, -296, 22, '1st-tone kōng = “empty sky” + time/place/friends at end!', { size: 16.5, weight: 700, fill: '#92400E', font: FB });
  const x1 = cross(b1, 22, '#DC2626'); tr(x1, 282, 0);

  // Bubble 2: 常常看了 + 没去了
  const b2 = G(phoneG); tr(b2, 0, 2);
  E('rect', { x: -316, y: -44, width: 632, height: 90, rx: 16, fill: '#EDE9FE', stroke: '#7C3AED', 'stroke-width': 3 }, b2);
  T(b2, -296, -11, '2. 我周末常常看了电影，上个周末我没去了公园！', { size: 22, weight: 800, fill: '#1E293B' });
  T(b2, -296, 22, 'Illegal 了 on habitual 常常 AND on past negative 没!', { size: 18, weight: 700, fill: '#5B21B6', font: FB });
  const x2 = cross(b2, 22, '#DC2626'); tr(x2, 282, 0);

  // Bubble 3: 打算去了 + 怎么样吗
  const b3 = G(phoneG); tr(b3, 0, 114);
  E('rect', { x: -316, y: -44, width: 632, height: 90, rx: 16, fill: '#FFE4E6', stroke: '#E11D48', 'stroke-width': 3 }, b3);
  T(b3, -296, -11, '3. 这个星期六我打算去了圣淘沙，怎么样吗？', { size: 22, weight: 800, fill: '#1E293B' });
  T(b3, -296, 22, 'Future 打算 crashed into 去了 + illegal double question 怎么样吗!', { size: 17, weight: 700, fill: '#9F1239', font: FB });
  const x3 = cross(b3, 22, '#DC2626'); tr(x3, 282, 0);

  // "Seen by everyone" ghost receipt bar
  const seenBar = G(phoneG); tr(seenBar, 0, 198);
  E('rect', { x: -240, y: -20, width: 480, height: 38, rx: 12, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 2 }, seenBar);
  T(seenBar, 0, 6, '✓✓  Seen by everyone...  (0 replies!)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });

  const alertStamp = zhStamp(d.fg, 'GRAMMAR ALERT!', '#EF4444');

  /* Lǎoshī framing & Chloe roadmap cards */
  const laoshiCard = zhCard(d.fg,
    '**这个周末你打算做什么？**\nZhège zhōumò nǐ dǎsuàn zuò shénme?\nWhat do you plan to do this weekend?\n**Rule:** Set the **stage first** (when, how often, who, where) — deliver the **action last**!',
    { w: 690, size: 25, tab: 'ROOM M4 · FRIDAY RESCUE', tabCol: '#0F766E', stroke: ZH.jade, boldFill: '#FFE45C' });

  const roadCard = zhCard(d.fg,
    '**5 STEPS TO RESCUE WEEKEND MANDARIN:**\n**1.** Leisure Activities & **STPV** (**看电影 / 逛街 / 散步**)\n**2.** Frequency (**总是 → 从不**) & Counted **次**\n**3.** Future Plans (**打算 / 准备 / 先…再…**)\n**4.** Inviting Friends (**跟…一起 / 怎么样？**)\n**5.** Past (**上个周末**) vs Next (**下个周末**)',
    { w: 690, size: 24, tab: 'EPISODE ROADMAP', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 355] })
    .shot(at('invite') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('tone') - 0.05, { conf: 'tone', cast: { tone: { x: 250, y: 445, s: 1.04, mood: 'shock', sweat: 1 } } })
    .shot(at('brush') - 0.05, { conf: 'brush', cast: { brush: { x: 250, y: 455, s: 1.02, mood: 'shock', sweat: 1 } } })
    .shot(at('bao') - 0.05, { set: 'room', cast: { bao: { x: 210, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('laoshi') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('roadmap') - 0.05, { conf: 'chloe', cast: { chloe: { x: 250, y: 465, s: 1.02, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      chloe:  { x: 185, y: 635, s: 0.44, mood: 'happy' },
      laoshi: { x: 392, y: 635, s: 0.44, mood: 'happy' },
      tone:   { x: 600, y: 635, s: 0.44, mood: 'happy' },
      brush:  { x: 808, y: 635, s: 0.44, mood: 'smug' },
      bao:    { x: 1015, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('chloe', at('invite') + 0.1, 2.8);
  d.lower('tone', at('tone') + 0.1, 2.8);
  d.lower('brush', at('brush') + 0.1, 2.8);
  d.lower('bao', at('bao') + 0.1, 2.8);
  d.lower('laoshi', at('laoshi') + 0.1, 3.0);

  d.shake(at('tone') + 0.08, 9);
  d.shake(at('brush') + 0.08, 8);
  d.shake(at('bao') + 0.10, 8);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(laoshiCard, at('laoshi') + 0.08, end('laoshi') + 0.2, 775, 370);
  d.pop(roadCard, at('roadmap') + 0.08, end('roadmap') + 0.2, 775, 370);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));

    const phVis = win(t, at('invite') - 0.05, end('bao') + 0.22, 0.22);
    op(phoneG, phVis);
    if (phVis > 0) {
      tr(phoneG, 780, 395, 0.94);
      op(x1, P(t, mid('tone', 0.20), 0.25, pop));
      op(x2, P(t, mid('brush', 0.20), 0.25, pop));
      op(x3, P(t, mid('bao', 0.18), 0.25, pop));
      op(seenBar, P(t, mid('bao', 0.55), 0.25, pop));
    }

    const stOn = t >= mid('bao', 0.38) && t <= end('bao') + 0.22;
    op(alertStamp, stOn ? 1 : 0);
    if (stOn) { tr(alertStamp, 780, 125, 0.85); alertStamp.set(P(t, mid('bao', 0.38), 0.38, linear)); }
  };
});
