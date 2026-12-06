/* Scene 4: Talking about the future: 要, 会, 打算, 快要…了 (future).
   Showpieces: Absurd cloud-planner gag, 4-Shade Future Control Grid (hui + dasuan),
   Singapore MRT imminent announcement (快要…了), Specific-Time Trigger (就要…了),
   Custom Animated Vertical Chinese Calendar Scroll (上 → 下 + 去年/明年 NO 个!),
   and 3-part Worked Wins card. */
scene('future', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('bao'); d.who('tone'); d.who('laoshi'); d.who('brush'); d.who('chloe');

  /* 1. Clouds Can't Plan Gag ('clouds') */
  const cldG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, cldG);
  T(cldG, 0, -176, 'WHO CONTROLS THE FUTURE?', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Cartoon cloud
  const cl = G(cldG); tr(cl, -210, -82);
  E('circle', { cx: -32, cy: 8, r: 28, fill: '#94A3B8' }, cl);
  E('circle', { cx: 0, cy: -8, r: 36, fill: '#CBD5E1' }, cl);
  E('circle', { cx: 36, cy: 8, r: 26, fill: '#94A3B8' }, cl);
  E('rect', { x: -34, y: 12, width: 72, height: 24, fill: '#94A3B8' }, cl);
  T(cldG, 70, -96, '✗ 明天天气打算下雨。', { size: 30, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(cldG, 70, -60, '“Tomorrow the weather PLANS to rain”?!', { size: 20, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  tr(cross(cldG, 18, '#EF4444'), -115, -88);

  E('rect', { x: -315, y: -12, width: 630, height: 96, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ZH.good, 'stroke-width': 3 }, cldG);
  T(cldG, 0, 24, '✓ Clear time words alone already signal future:', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(cldG, 0, 62, '**我明天去乌节路。**  (Wǒ míngtiān qù Wūjiélù.)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  E('rect', { x: -315, y: 106, width: 630, height: 88, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: ZH.gold, 'stroke-width': 2.5 }, cldG);
  T(cldG, 0, 144, 'Future markers split cleanly by **control**:', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(cldG, 0, 176, 'Forecast (**会**) · Plan (**打算**) · Schedule (**要**) · Imminent (**快要/就要…了**)', { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* 2 & 3. Persistent Future Markers Showcase ('hui' + 'dasuan') */
  const futG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, futG);
  T(futG, 0, -198, 'CHOOSE THE RIGHT MANDARIN FUTURE MARKER', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkShade = (y, col, title, hz, sub) => {
    const r = G(futG); tr(r, 0, y);
    E('rect', { x: -322, y: -62, width: 644, height: 126, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3.2 }, r);
    T(r, -300, -30, title, { size: 19, weight: 800, fill: col, font: FB });
    T(r, -300, 10, hz, { size: 24, weight: 800, fill: '#FFFFFF' });
    T(r, -300, 44, sub, { size: 17, weight: 700, fill: '#CBD5E1', font: FB });
    return r;
  };
  const s1 = mkShade(-106, ZH.sky, '1. PREDICTION / PROMISE — 会 (huì)', '明天下午会下雨。 / 我一定会来！', 'Negate: 不会下雨  ·  Same potential as skill 我会游泳!');
  const s2 = mkShade(34, ZH.good, '2. DELIBERATE HUMAN PLAN — 打算 / 准备 (dǎsuàn / zhǔnbèi)', '暑假我打算去上海旅行。 / 周末打算去圣淘沙。', 'Conscious personal plans (Softer wish: 想去)');
  const s3 = mkShade(174, ZH.gold, '3. SCHEDULED / GOING TO — 要 (yào)', '下个星期学校要开运动会。 / 明天要去看牙医。', 'Negate future action with 不去 (NOT stubborn toddler 不要去!)');

  /* 4. Imminent Future + Singapore MRT ('imminent') */
  const immG = G(d.fg);
  const immCard = zhCard(immG,
    '**4. ABOUT TO HAPPEN SOON — 快要…了 / 快…了**\nUse when **NO specific time word** stands in front!\n**快要放假了！** (Holidays are about to start!)\n**电影快开始了！** (The film is about to begin!)',
    { w: 710, size: 24, tab: 'NO SPECIFIC TIME WORD!', tabCol: '#B91C1C', stroke: ZH.crimson, boldFill: '#FFE45C' });
  tr(immCard, 0, -104);
  // Singapore MRT Platform Board
  const mrt = G(immG); tr(mrt, 0, 122);
  E('rect', { x: -355, y: -86, width: 710, height: 172, rx: 18, fill: '#0F172A', stroke: '#FACC15', 'stroke-width': 4 }, mrt);
  E('rect', { x: -335, y: -68, width: 670, height: 42, rx: 8, fill: '#15803D' }, mrt);
  T(mrt, 0, -39, 'SINGAPORE MRT PLATFORM ANNOUNCEMENT', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mrt, 0, 16, '列车快到了，请站在黄线后面。', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mrt, 0, 56, 'The train is about to arrive — please stand behind the yellow line!', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* 5. Specific-Time Trigger: 快要…了 vs 就要…了 ('jiuyao') */
  const jiuG = G(d.fg);
  const jCmp = zhCompare(jiuG,
    { title: 'NO TIME → 快要…了', col: ZH.sky,
      body: '**快要放假了！** ✓\n**快要上课了！** ✓\n\n✗ **下个星期快要考试了**' },
    { title: 'SPECIFIC TIME → 就要…了', col: ZH.good,
      body: '**下个星期就要考试了！** ✓\n**还有五分钟就要上课了！** ✓\n**八点就要上课了！** ✓' },
    { w: 730 });
  tr(jCmp, 0, -64);
  const whyLe = zhCard(jiuG,
    '**WHY IS 了 IN A FUTURE SENTENCE?**\nSentence-final **了** marks a **change of state**, NOT past tense!\n**快要下雨了** = “The new state of raining is just about to arrive!”',
    { w: 730, size: 22, stroke: ZH.gold, boldFill: '#FFE45C' });
  tr(whyLe, 0, 152);

  /* 6. Showpiece: Custom Vertical Chinese Calendar Scroll (上 → 下) ('scroll') */
  const scrG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, scrG);
  T(scrG, 0, -198, 'CALENDAR SCROLL (上 → 下)  &  NO-个 YEARS!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Vertical hanging scroll on left
  const scRoll = G(scrG); tr(scRoll, -162, 22);
  E('rect', { x: -168, y: -180, width: 336, height: 18, rx: 9, fill: '#92400E', stroke: '#F5B731', 'stroke-width': 2.5 }, scRoll);
  E('rect', { x: -152, y: -162, width: 304, height: 336, fill: '#FFF7E8', stroke: '#D97706', 'stroke-width': 3 }, scRoll);
  E('rect', { x: -168, y: 174, width: 336, height: 18, rx: 9, fill: '#92400E', stroke: '#F5B731', 'stroke-width': 2.5 }, scRoll);

  // Scroll bands: 上 (past) -> 这个 (now) -> 下 (future)
  const bands = [
    [-108, '#FEE2E2', '#DC2626', '上 (ABOVE = PAST)', '上个星期 · 上个月'],
    [6,    '#FEF3C7', '#B45309', '这个 (NOW)', '这个星期 · 这个月'],
    [120,  '#DCFCE7', '#15803D', '下 (BELOW = FUTURE)', '下个星期 · 下个月'],
  ].map(([by, bg, col, top, hz]) => {
    const b = G(scRoll); tr(b, 14, by);
    E('rect', { x: -124, y: -42, width: 248, height: 84, rx: 12, fill: bg, stroke: col, 'stroke-width': 2.5 }, b);
    T(b, 0, -10, top, { size: 15, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(b, 0, 24, hz, { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
    return b;
  });
  const scArrow = arrow(scRoll, -130, -142, -130, 156, { color: '#B45309', width: 5, head: 14 });

  // Right side: NO-个 Days & Years Box
  const yrBox = G(scrG); tr(yrBox, 180, 22);
  E('rect', { x: -156, y: -176, width: 312, height: 364, rx: 18, fill: '#221426', stroke: '#EF4444', 'stroke-width': 3.5 }, yrBox);
  T(yrBox, 0, -134, 'DAYS & YEARS:', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(yrBox, 0, -102, 'ZERO 个 ALLOWED!', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(yrBox, 0, -48, '✓ 昨天 / 今天 / 明天', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(yrBox, 0, -16, 'yesterday / today / tomorrow', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('line', { x1: -124, y1: 12, x2: 124, y2: 12, stroke: '#475569', 'stroke-width': 2 }, yrBox);
  T(yrBox, 0, 54, '✓ 去年 / 今年 / 明年', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(yrBox, 0, 86, 'qùnián / jīnnián / míngnián', { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  E('rect', { x: -134, y: 112, width: 268, height: 56, rx: 12, fill: 'rgba(239,68,68,0.22)', stroke: '#EF4444', 'stroke-width': 2 }, yrBox);
  T(yrBox, 0, 148, '✗ NEVER 上个年 / 下个年!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 7. Worked Wins ('worked') */
  const workCard = zhCard(d.fg,
    '**THREE WORKED FUTURE WINS**\n**(a) Forecast → 会:** **天气预报说明天会是晴天。**\n(Tiānqì yùbào shuō míngtiān huì shì qíngtiān.)\n**(b) Imminent (no time) → 快要…了:** **快要放假了！**\n**(c) Personal plan → 打算:** **我下个星期打算学弹吉他。**\n(Or fronted: **下个星期我打算学弹吉他。**)',
    { w: 720, size: 23, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ZH.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { bao: { x: 210, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('hui') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('dasuan') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('imminent') - 0.05, { set: 'room', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('jiuyao') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('scroll') - 0.05, { set: 'stage', cast: { bao: { x: 210, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(cldG, at('clouds') + 0.06, end('clouds') + 0.2, 775, 385);
  d.pop(futG, at('hui') + 0.06, end('dasuan') + 0.2, 775, 388);
  d.pop(immG, at('imminent') + 0.06, end('imminent') + 0.2, 775, 388);
  d.pop(jiuG, at('jiuyao') + 0.06, end('jiuyao') + 0.2, 775, 385);
  d.pop(scrG, at('scroll') + 0.06, end('scroll') + 0.2, 775, 388);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    op(s1, P(t, at('hui') + 0.08, 0.28, pop));
    op(s2, P(t, at('dasuan') + 0.08, 0.28, pop));
    op(s3, P(t, mid('dasuan', 0.44), 0.28, pop));

    bands.forEach((b, i) => op(b, P(t, mid('scroll', 0.08 + i * 0.14), 0.26, pop)));
    scArrow.set(P(t, mid('scroll', 0.12), 0.75, easeOut));
    op(yrBox, P(t, mid('scroll', 0.50), 0.30, pop));
  };
});
