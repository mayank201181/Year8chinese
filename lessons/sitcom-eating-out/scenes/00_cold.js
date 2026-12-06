/* Scene 0: Cold open (no card). Room M4 (Mandarin Club), Marina Cove School, Singapore.
   Chloe performs her 3-disaster restaurant roleplay; Brush, Bao & Tone catch every trap
   (wrong classifier 个 / blunt 四个 / noun 座; keeping 菜 in 点菜 + calling soup 好吃;
   missing 对 in allergy + shouting 菜单 instead of 买单); Lǎoshī Lin frames 出去吃饭;
   TONE PATROL Ep 10 Title Card with full 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(18,26,48,0.95)', stroke: o.stroke || ZH.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', zhClassroom(d.bg));
  d.add('title', zhTitle(d.bg, 'Ep 10: Eating Out & Ordering at a Restaurant'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('chloe'); d.who('laoshi'); d.who('tone'); d.who('brush'); d.who('bao');

  /* Location chip */
  const loc = pill('Room M4 · Marina Cove School · Singapore', { stroke: ZH.gold });

  /* Showpiece: Chloe's 3-Disaster Restaurant Roleplay Slip */
  const orderG = G(d.fg);
  E('rect', { x: -345, y: -235, width: 690, height: 470, rx: 22, fill: '#FFFDF5', stroke: '#92400E', 'stroke-width': 6 }, orderG);
  E('rect', { x: -325, y: -215, width: 650, height: 54, rx: 12, fill: '#991B1B' }, orderG);
  T(orderG, 0, -179, 'CHLOE’S RESTAURANT ROLEPLAY (DRAFT 1)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Panel 1: 一个中国饭馆 + 四个，请座
  const p1 = G(orderG); tr(p1, 0, -104);
  E('rect', { x: -315, y: -44, width: 630, height: 88, rx: 14, fill: '#FEF3C7', stroke: '#D97706', 'stroke-width': 3 }, p1);
  T(p1, -292, -10, '1. 一个中国饭馆！四个，请座！', { size: 26, weight: 800, fill: '#1E293B' });
  T(p1, -292, 24, 'yī gè fànguǎn, sì gè, qǐng zuò!  (个 ≠ 家 · blunt · 座 ≠ 坐!)', { size: 18, weight: 700, fill: '#92400E', font: FB });
  const x1 = cross(p1, 22, '#DC2626'); tr(x1, 278, 0);

  // Panel 2: 点菜牛肉面 + 酸辣汤很好吃
  const p2 = G(orderG); tr(p2, 0, 12);
  E('rect', { x: -315, y: -44, width: 630, height: 88, rx: 14, fill: '#EDE9FE', stroke: '#7C3AED', 'stroke-width': 3 }, p2);
  T(p2, -292, -10, '2. 我想点菜一碗牛肉面！酸辣汤很好吃！', { size: 24, weight: 800, fill: '#1E293B' });
  T(p2, -292, 24, 'diǎncài niúròumiàn + tāng hǎochī!  (extra 菜 + soup = 好喝!)', { size: 18, weight: 700, fill: '#5B21B6', font: FB });
  const x2 = cross(p2, 22, '#DC2626'); tr(x2, 278, 0);

  // Panel 3: 我过敏花生 + 服务员，菜单！
  const p3 = G(orderG); tr(p3, 0, 128);
  E('rect', { x: -315, y: -44, width: 630, height: 88, rx: 14, fill: '#FFE4E6', stroke: '#E11D48', 'stroke-width': 3 }, p3);
  T(p3, -292, -10, '3. 我过敏花生！服务员，菜单！', { size: 26, weight: 800, fill: '#1E293B' });
  T(p3, -292, 24, 'guòmǐn huāshēng + càidān!  (missing 对 + menu ≠ 买单 bill!)', { size: 18, weight: 700, fill: '#9F1239', font: FB });
  const x3 = cross(p3, 22, '#DC2626'); tr(x3, 278, 0);

  const alertStamp = zhStamp(d.fg, 'KITCHEN ALERT!', '#EF4444');

  /* Reaction & roadmap cards */
  const laoshiCard = zhCard(d.fg,
    '**出去吃饭 (chūqù chīfàn) — EATING OUT!**\nFrom a Singapore hawker centre (**小贩中心**)\nto an Orchard Road **餐厅** and **IGCSE 0547**,\nmaster every stage of a real meal out.',
    { w: 670, size: 26, tab: 'ROOM M4 · MANDARIN CLUB', tabCol: '#0F766E', stroke: ZH.jade, boldFill: '#FFE45C' });

  const roadCard = zhCard(d.fg,
    '**5 COURSES TO SAVE CHLOE’S ROLEPLAY:**\n**1.** Arriving & Seating (**一家 / 请问几位 / 坐 vs 座**)\n**2.** Ordering Dishes (**点 / 要 / 来一碗… / 够了**)\n**3.** Five Flavours & Diet (**酸甜苦辣咸 / 好喝 / 对…过敏**)\n**4.** Bill & Takeaway (**买单 / 打包**)   **5.** 5-Star Review',
    { w: 690, size: 24, tab: 'EPISODE ROADMAP', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 355] })
    .shot(at('order') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('brush') - 0.05, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'shock', sweat: 1 } } })
    .shot(at('bao') - 0.05, { set: 'room', cast: { bao: { x: 215, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('tone') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'shock', sweat: 1 } } })
    .shot(at('laoshi') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('roadmap') - 0.05, { conf: 'chloe', cast: { chloe: { x: 255, y: 465, s: 1.02, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      chloe:  { x: 185, y: 635, s: 0.44, mood: 'happy' },
      laoshi: { x: 392, y: 635, s: 0.44, mood: 'happy' },
      tone:   { x: 600, y: 635, s: 0.44, mood: 'happy' },
      brush:  { x: 808, y: 635, s: 0.44, mood: 'smug' },
      bao:    { x: 1015, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('chloe', at('order') + 0.1, 2.8);
  d.lower('brush', at('brush') + 0.1, 2.8);
  d.lower('bao', at('bao') + 0.1, 2.8);
  d.lower('tone', at('tone') + 0.1, 2.8);
  d.lower('laoshi', at('laoshi') + 0.1, 3.0);

  d.shake(at('brush') + 0.08, 9);
  d.shake(at('bao') + 0.08, 8);
  d.shake(at('tone') + 0.10, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(laoshiCard, at('laoshi') + 0.08, end('laoshi') + 0.2, 775, 365);
  d.pop(roadCard, at('roadmap') + 0.08, end('roadmap') + 0.2, 780, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));

    const spVis = win(t, at('order') - 0.05, end('tone') + 0.22, 0.22);
    op(orderG, spVis);
    if (spVis > 0) {
      tr(orderG, 780, 395, 0.94);
      op(x1, P(t, mid('brush', 0.22), 0.25, pop));
      op(x2, P(t, mid('bao', 0.22), 0.25, pop));
      op(x3, P(t, mid('tone', 0.22), 0.25, pop));
    }

    const stOn = t >= mid('tone', 0.35) && t <= end('tone') + 0.22;
    op(alertStamp, stOn ? 1 : 0);
    if (stOn) { tr(alertStamp, 780, 126, 0.86); alertStamp.set(P(t, mid('tone', 0.35), 0.38, linear)); }
  };
});
