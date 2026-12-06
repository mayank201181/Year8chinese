/* Scene 0: Cold open (no card). Room M4 (Mandarin Club), Marina Cove School, Singapore.
   Chloe tests her 3-disaster Mandarin food diary; Tone, Brush & Bao catch every trap
   (我有早饭 / 给早饭 / 吃汤, 一个鱼 / 二杯奶茶 / 我是很饿, 吃多蔬菜);
   Lǎoshī Lin welcomes Room M4 with 你吃饭了吗？; TONE PATROL Ep 9 Title Card with full 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(18,26,48,0.95)', stroke: o.stroke || ZH.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', zhClassroom(d.bg));
  d.add('title', zhTitle(d.bg, 'Ep 9: Three Meals a Day & Drinks'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('chloe'); d.who('laoshi'); d.who('tone'); d.who('brush'); d.who('bao');

  /* Location chip */
  const loc = pill('Room M4 · Marina Cove School · Singapore', { stroke: ZH.gold });

  /* Showpiece: Chloe's 3-Disaster Food Diary & Hawker Order Card */
  const diaryG = G(d.fg);
  E('rect', { x: -345, y: -235, width: 690, height: 470, rx: 22, fill: '#FFFDF5', stroke: '#92400E', 'stroke-width': 6 }, diaryG);
  E('rect', { x: -325, y: -215, width: 650, height: 54, rx: 12, fill: '#991B1B' }, diaryG);
  T(diaryG, 0, -179, 'CHLOE’S FOOD DIARY (DRAFT 1)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Panel 1: 我有早饭在七点，吃面包给早饭！
  const p1 = G(diaryG); tr(p1, 0, -104);
  E('rect', { x: -315, y: -44, width: 630, height: 88, rx: 14, fill: '#FEF3C7', stroke: '#D97706', 'stroke-width': 3 }, p1);
  T(p1, -292, -10, '1. 我有早饭在七点，吃面包给早饭！', { size: 24, weight: 800, fill: '#1E293B' });
  T(p1, -292, 24, '有 instead of 吃 · time at end · illegal 给!', { size: 18, weight: 700, fill: '#92400E', font: FB });
  const x1 = cross(p1, 22, '#DC2626'); tr(x1, 278, 0);

  // Panel 2: 我晚饭吃一碗汤，买了一个鱼！
  const p2 = G(diaryG); tr(p2, 0, 12);
  E('rect', { x: -315, y: -44, width: 630, height: 88, rx: 14, fill: '#EDE9FE', stroke: '#7C3AED', 'stroke-width': 3 }, p2);
  T(p2, -292, -10, '2. 我晚饭吃一碗汤，买了一个鱼！', { size: 24, weight: 800, fill: '#1E293B' });
  T(p2, -292, 24, '吃汤 (drink soup: 喝汤!) · 一个鱼 (use 条!)', { size: 18, weight: 700, fill: '#5B21B6', font: FB });
  const x2 = cross(p2, 22, '#DC2626'); tr(x2, 278, 0);

  // Panel 3: 我是很饿，我要二杯奶茶，吃多蔬菜！
  const p3 = G(diaryG); tr(p3, 0, 128);
  E('rect', { x: -315, y: -44, width: 630, height: 88, rx: 14, fill: '#FFE4E6', stroke: '#E11D48', 'stroke-width': 3 }, p3);
  T(p3, -292, -10, '3. 我是很饿，二杯奶茶，吃多蔬菜！', { size: 24, weight: 800, fill: '#1E293B' });
  T(p3, -292, 24, 'Illegal 是 · 二杯 (两!) · 吃多 (多吃!)', { size: 18, weight: 700, fill: '#9F1239', font: FB });
  const x3 = cross(p3, 22, '#DC2626'); tr(x3, 278, 0);

  const alertStamp = zhStamp(d.fg, 'MENU ALERT!', '#EF4444');

  /* Reaction & roadmap cards */
  const laoshiCard = zhHanziCard(d.fg, '你吃饭了吗？ · 一日三餐', 'Nǐ chīfàn le ma?  ·  yī rì sān cān', 'Have you eaten yet?  ·  Three Meals a Day & Drinks',
    { w: 690, h: 240, hanziSize: 40, pinyinSize: 25, enSize: 22, tab: 'ROOM M4 · FOOD & GRAMMAR', tabCol: '#0F766E', stroke: ZH.jade });

  const roadCard = zhCard(d.fg,
    '**5 MENU MISSIONS TO RESCUE CHLOE’S DIARY:**\n**1.** Three Meals & Staples (**早饭 / 午饭 / 晚饭**)\n**2.** Meats & Fire Radicals (**猪肉 / 牛肉 / 火 / 灬**)\n**3.** Drinks & Containers (**喝汤 / 杯 / 瓶 / 碗 / 盘 / 盒**)\n**4.** Appetite (**喝 / 渴 / 饿 / 饱**)   **5.** Healthy Diet (**健康饮食**)',
    { w: 700, size: 24, tab: 'EPISODE 9 ROADMAP', tabCol: '#B45309', stroke: ZH.gold, boldFill: '#FFE45C' });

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
    op(diaryG, spVis);
    if (spVis > 0) {
      tr(diaryG, 780, 395, 0.94);
      op(x1, P(t, mid('tone', 0.25), 0.25, pop));
      op(x2, P(t, mid('brush', 0.25), 0.25, pop));
      op(x3, P(t, mid('bao', 0.25), 0.25, pop));
    }

    const stOn = t >= mid('bao', 0.35) && t <= end('bao') + 0.22;
    op(alertStamp, stOn ? 1 : 0);
    if (stOn) { tr(alertStamp, 780, 128, 0.88); alertStamp.set(P(t, mid('bao', 0.35), 0.38, linear)); }
  };
});
