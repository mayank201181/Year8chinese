/* Scene 0: Cold open (no card). Room M4 classroom -> Chloe's chaotic shopping list (星期七, 两双裤子, 在两点)
   -> Brush slams stamp -> Tone's 二 vs 两 & time warning -> Bao's Orchard Road quip -> Lǎoshī's roadmap -> Title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('title', zhTitle(d.bg, 'Episode 2: Two Trousers Too Many'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('chloe'); d.who('laoshi'); d.who('tone'); d.who('brush'); d.who('bao');

  const note = tmwShoppingNote(d.fg, { title: 'CHLOE’S WEEKEND PLAN (3 ERRORS!)', stroke: ZH.bad });
  const stamp = zhStamp(d.fg, 'STOP THE INK!', '#EF4444');
  const cTone = zhCard(d.fg, '**Time at the end?** Smuggled English order!\n**二 (èr) vs 两 (liǎng)?** Two words for "2"!\nMandarin follows crystal-clear rules for both.', { w: 660, size: 30, stroke: ZH.crimson, tab: 'TONE ALARM', tabCol: '#BE123C', boldFill: '#FFE45C' });
  const cBao = zhCard(d.fg, '**两双裤子** = literally two separate pairs?!\nLet’s rescue Chloe’s calendar and counting\nbefore she hits Orchard Road!', { w: 660, size: 30, stroke: ZH.gold, tab: 'ORCHARD ROAD', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cPlan = zhCard(d.fg, '**Today in Room M4:**\n1. **Big → Small** dates & days (年·月·号·星期)\n2. **二 (èr) vs 两 (liǎng)** & zero gaps\n3. **Visual measure words** (个·本·杯·件·条·双·只·张)\n4. **这/那/哪 + MW** & **WHEN vs HOW LONG**', { w: 680, size: 27, stroke: ZH.jade, tab: 'ROADMAP', tabCol: '#0F766E', boldFill: '#5EEAD4' });

  d.shot(0, { set: 'room', cam: [1, 1.04, 640, 320] })
    .shot(at('chloe1') - 0.05, { set: 'room', cast: { chloe: { x: 225, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('brush1') - 0.05, { conf: 'brush', cast: { brush: { x: 245, y: 445, s: 1.06, mood: 'shock' } } })
    .shot(at('tone1') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.05, mood: 'annoyed' } } })
    .shot(at('bao1') - 0.05, { conf: 'bao', cast: { bao: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('laoshi1') - 0.05, { set: 'room', cast: { laoshi: { x: 210, y: 485, s: 0.94, mood: 'happy' }, chloe: { x: 1055, y: 505, s: 0.78, mood: 'neutral' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      chloe: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      laoshi: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      tone: { x: 600, y: 635, s: 0.44, mood: 'happy' },
      brush: { x: 800, y: 635, s: 0.42, mood: 'smug' },
      bao: { x: 1000, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('chloe', at('chloe1') + 0.1, 2.7);
  d.lower('brush', at('brush1') + 0.1, 2.7);
  d.lower('tone', at('tone1') + 0.1, 2.7);
  d.lower('bao', at('bao1') + 0.1, 2.7);
  d.lower('laoshi', at('laoshi1') + 0.1, 2.7);
  d.shake(at('brush1') + 0.08, 10);

  d.pop(note, at('intro') + 0.1, end('brush1') + 0.18, 785, 385);
  d.pop(cTone, at('tone1') + 0.08, end('tone1') + 0.18, 785, 380);
  d.pop(cBao, at('bao1') + 0.08, end('bao1') + 0.18, 785, 380);
  d.pop(cPlan, at('laoshi1') + 0.08, end('laoshi1') + 0.18, 635, 315);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.42, linear));
    let hi = -1;
    if (t >= at('chloe1') && t < mid('chloe1', 0.36)) hi = 0;
    else if (t >= mid('chloe1', 0.36) && t < mid('chloe1', 0.7)) hi = 1;
    else if (t >= mid('chloe1', 0.7) && t < at('brush1')) hi = 2;
    else if (t >= at('brush1')) hi = t < mid('brush1', 0.5) ? 0 : 1;
    note.set({
      hi,
      rows: [
        { bad: true, main: '星期七  (xīngqī qī?)', sub: 'Sunday?  →  NO! Sunday is 星期天 / 星期日' },
        { bad: true, main: '两双裤子  (liǎng shuāng kùzi?)', sub: 'Two pairs of trousers?  →  NO! Use 条 (两条裤子)' },
        { bad: true, main: '学中文在两点  (at the end?)', sub: 'Clock time goes BEFORE the verb, no 在!' },
      ],
    });
    const showSt = t >= at('brush1') + 0.12 && t <= end('brush1') + 0.18;
    op(stamp, showSt ? 1 : 0);
    if (showSt) { tr(stamp, 985, 148, 0.62); stamp.set(P(t, at('brush1') + 0.12, 0.35, linear)); }
  };
});
