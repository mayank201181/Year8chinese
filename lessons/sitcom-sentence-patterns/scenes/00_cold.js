/* Scene 0: Cold open (no card). Room M4 (Mandarin Club), Marina Cove School, Singapore.
   Chloe reads her 4-disaster Chinglish weekend essay; Tone, Brush & Bao catch every trap
   (English word order at end, 比+很 allergic crash, dropped 但是 + misplaced 就, clause-level 和);
   Lǎoshī Lin frames Mandarin's Film-Director order; TONE PATROL Ep 11 Title Card with all 5 cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(18,26,48,0.95)', stroke: o.stroke || ZH.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', zhClassroom(d.bg));
  d.add('title', zhTitle(d.bg, 'Ep 11: Mandarin Sentence Patterns & Connectors'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('chloe'); d.who('laoshi'); d.who('tone'); d.who('brush'); d.who('bao');

  /* Location chip */
  const loc = pill('Room M4 · Marina Cove School · Singapore', { stroke: ZH.gold });

  /* Showpiece: Chloe's 4-Disaster Weekend Essay Card (Draft 1) */
  const essayG = G(d.fg);
  E('rect', { x: -346, y: -236, width: 692, height: 472, rx: 22, fill: '#FFFDF5', stroke: '#92400E', 'stroke-width': 6 }, essayG);
  E('rect', { x: -326, y: -216, width: 652, height: 50, rx: 12, fill: '#991B1B' }, essayG);
  T(essayG, 0, -182, 'CHLOE’S WEEKEND ESSAY (DRAFT 1)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const makeRow = (y, num, hz, note, bg, bd, noteCol) => {
    const p = G(essayG); tr(p, 0, y);
    E('rect', { x: -318, y: -39, width: 636, height: 78, rx: 13, fill: bg, stroke: bd, 'stroke-width': 3 }, p);
    T(p, -298, -8, num + ' ' + hz, { size: hz.length > 18 ? 19.5 : 22, weight: 800, fill: '#1E293B' });
    T(p, -298, 22, note, { size: 16.5, weight: 700, fill: noteCol, font: FB });
    const x = cross(p, 20, '#DC2626'); tr(x, 282, 0);
    return { p, x };
  };

  const r1 = makeRow(-112, '1.', '我打篮球跟朋友在学校星期五下午！', 'English tail order — time & place shoved after verb!', '#FEF3C7', '#D97706', '#92400E');
  const r2 = makeRow(-22,  '2.', '新加坡比北京很热！', 'Allergic crash — illegal 很 inside a 比 comparison!', '#EDE9FE', '#7C3AED', '#5B21B6');
  const r3 = makeRow(68,   '3.', '虽然鸡饭很好吃，很便宜。如果晴天，就我们去！', 'Missing 但是 + adverb 就 parked before subject!', '#FFE4E6', '#E11D48', '#9F1239');
  const r4 = makeRow(158,  '4.', '妈妈做晚饭和爸爸洗碗！', 'Clause-level 和 — 和 joins nouns ONLY!', '#E0F2FE', '#0284C7', '#0369A1');

  const alertStamp = zhStamp(d.fg, 'GRAMMAR ALERT!', '#EF4444');

  /* Film-director & roadmap cards */
  const laoshiCard = zhCard(d.fg,
    '**MANDARIN DIRECTS LIKE A FILM!**\nSet the entire scene BEFORE the action:\n**Who → When → With Whom → Where → Action**\nZero Chinglish — instant IGCSE clarity!',
    { w: 670, size: 26, tab: 'FILM-DIRECTOR ORDER', tabCol: '#0F766E', stroke: ZH.jade, boldFill: '#FFE45C' });

  const roadCard = zhCard(d.fg,
    '**5 STEPS TO IGCSE 0547 FLUENCY:**\n**1.** Golden **STPV** Word Order (**跟…一起 / 在**)\n**2.** Crisp Comparisons (**比 / 没有 / 一样**)\n**3.** Paired Links (**因为…所以 / 虽然…但是 / 如果…就**)\n**4.** Upgraders (**不但…而且 / 一边 / 先…再**)  **5.** IGCSE Flow',
    { w: 690, size: 23, tab: 'EPISODE 11 ROADMAP', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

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

    const esVis = win(t, at('draft') - 0.05, end('bao') + 0.22, 0.22);
    op(essayG, esVis);
    if (esVis > 0) {
      tr(essayG, 780, 395, 0.94);
      op(r1.x, P(t, mid('tone', 0.20), 0.25, pop));
      op(r2.x, P(t, mid('brush', 0.18), 0.25, pop));
      op(r3.x, P(t, mid('brush', 0.55), 0.25, pop));
      op(r4.x, P(t, mid('bao', 0.22), 0.25, pop));
    }

    const stOn = t >= mid('bao', 0.42) && t <= end('bao') + 0.22;
    op(alertStamp, stOn ? 1 : 0);
    if (stOn) { tr(alertStamp, 780, 128, 0.88); alertStamp.set(P(t, mid('bao', 0.42), 0.38, linear)); }
  };
});
