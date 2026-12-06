/* Scene 3: Past, today & tomorrow's forecast (forecasts).
   Showpieces:
   1. Big-to-small Time Pin card (明天下午 ✓ vs 下午明天 ✗, unchanged 下雨)
   2. Animated 3-Day Forecast Timeline (昨天 → 今天 → 明天) lighting up across past/now/future
   3. A + 比 + B + Adjective pattern + NO 很 AFTER 比! trap comparison & stamp
   4. Broadcast shorthand 转 (多云转晴 / 阴转小雨) + Worked multi-day forecast. */
scene('forecasts', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('brush'); d.who('bao'); d.who('tone'); d.who('chloe');

  /* 1. Unchanged Verbs + Big-to-Small Time Pin ('notense') */
  const pinG = G(d.fg);
  const pinPat = zhPattern(pinG, 'NO VERB ENDINGS — PIN TIME BIG → SMALL AT FRONT!', [
    { role: 'YESTERDAY', hanzi: '昨天 下雨 了', pinyin: 'zuótiān xià yǔ le', size: 22, col: ZH.lilac },
    { role: 'TODAY', hanzi: '今天 没下雨', pinyin: 'jīntiān méi xià yǔ', size: 22, col: ZH.gold },
    { role: 'TOMORROW', hanzi: '明天 会下雨', pinyin: 'míngtiān huì xià yǔ', size: 22, col: ZH.sky },
  ], { w: 720, stroke: ZH.gold });
  tr(pinPat, 0, -68);
  const pinSub = zhCard(pinG,
    '**下雨** NEVER changes shape — tiny marker words do the tense work!\nBig → Small time order: **明天下午** ✓ (Tomorrow afternoon) · NEVER **下午明天** ✗',
    { w: 720, size: 24, stroke: ZH.jade, boldFill: '#FFE45C' });
  tr(pinSub, 0, 134);

  /* 2. Showpiece: Animated 3-Day Forecast Board ('past', 'now', 'future') */
  const boardG = G(d.fg);
  E('rect', { x: -358, y: -240, width: 716, height: 480, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, boardG);
  T(boardG, 0, -196, '3-DAY FORECAST TIMELINE: 昨天 → 今天 → 明天', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const daySpecs = [
    { x: -224, hd: '昨天 YESTERDAY', badge: 'PAST: 了 / 没', col: ZH.lilac,
      l1: '(+) 昨天下雨了', l1s: '27°C · completed 了', l2: '(−) 昨天没下雨', l2s: 'DROP 了 with 没!',
      foot: '✗ 昨天没下雨了' },
    { x: 0, hd: '今天 / 现在 NOW', badge: '正在…呢 / 快要…了', col: ZH.gold,
      l1: '外面正在下大雨呢', l1s: 'Pouring right now!', l2: '看黑云，快要下雨了', l2s: 'About to rain soon!',
      foot: '今天是晴天 · 31°C' },
    { x: 224, hd: '明天 TOMORROW', badge: 'FUTURE: 会 / 不会', col: ZH.sky,
      l1: '(+) 明天下午会刮大风', l1s: 'Will blow strong wind', l2: '(−) 明天不会下雨', l2s: 'Will not rain',
      foot: '会 = natural prediction' },
  ];
  const dayCards = daySpecs.map(ds => {
    const c = G(boardG); tr(c, ds.x, 12);
    const box = E('rect', { x: -104, y: -178, width: 208, height: 368, rx: 16, fill: '#18243E', stroke: ds.col, 'stroke-width': 3 }, c);
    T(c, 0, -142, ds.hd, { size: 19, weight: 800, anchor: 'middle', fill: ds.col });
    E('rect', { x: -88, y: -128, width: 176, height: 32, rx: 14, fill: ds.col }, c);
    T(c, 0, -106, ds.badge, { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
    E('rect', { x: -94, y: -80, width: 188, height: 92, rx: 12, fill: 'rgba(86,214,155,0.12)', stroke: ZH.good, 'stroke-width': 2 }, c);
    T(c, 0, -44, ds.l1, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(c, 0, -12, ds.l1s, { size: 15, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
    E('rect', { x: -94, y: 26, width: 188, height: 92, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: ds.col, 'stroke-width': 2 }, c);
    T(c, 0, 62, ds.l2, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(c, 0, 94, ds.l2s, { size: 15, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
    T(c, 0, 158, ds.foot, { size: 16, weight: 800, anchor: 'middle', fill: ds.col === ZH.lilac ? '#FCA5A5' : '#CBD5E1', font: FB });
    c.box = box;
    return c;
  });

  /* 3. Comparing Days with 比 ('bi') */
  const biG = G(d.fg);
  const biPat = zhPattern(biG, 'COMPARING TWO DAYS: A + 比 + B + ADJECTIVE', [
    { role: 'DAY A (31°C)', hanzi: '今天', pinyin: 'Jīntiān', col: ZH.gold },
    { role: 'COMPARE', hanzi: '比', pinyin: 'bǐ (than)', col: ZH.crimson },
    { role: 'DAY B (27°C)', hanzi: '昨天', pinyin: 'zuótiān', col: ZH.sky },
    { role: 'BARE ADJ', hanzi: '热', pinyin: 'rè (hotter)', col: ZH.good },
  ], { w: 720, stroke: ZH.gold });
  tr(biPat, 0, -68);
  const biEx = zhCard(biG,
    '**今天比昨天热。** (31°C > 27°C — Today is hotter than yesterday.)\n**今天比昨天凉快。** (Jīntiān bǐ zuótiān liángkuai — Cooler than yesterday.)',
    { w: 720, size: 24, stroke: ZH.jade, boldFill: '#FFE45C' });
  tr(biEx, 0, 130);

  /* 4. No 很 After 比 Trap ('nobitrap') */
  const biCmp = zhCompare(d.fg,
    { title: '✗ NEVER 很 INSIDE 比!', body: '**今天比昨天很热。** ✗\n**今天比昨天非常冷。** ✗\n\n**很** and **非常** are BANNED\nbefore the adjective in **比**!' },
    { title: '✓ ADD DEGREE AFTER ADJ', body: '**今天比昨天热。** ✓\n**明天比今天热一点儿。** ✓ (a little)\n**今天比昨天热得多。** ✓ (much more)' },
    { w: 740 });
  const biStamp = zhStamp(d.fg, 'NO 很 AFTER 比!', '#EF4444');

  /* 5. Broadcast Shorthand 转 ('zhuan') */
  const zhG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, zhG);
  T(zhG, 0, -174, 'APP & TV SHORTHAND: 转 (zhuǎn = TURNING TO)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkShift = (y, left, right, hz, py, en, col) => {
    const r = G(zhG); tr(r, 0, y);
    E('rect', { x: -318, y: -64, width: 636, height: 132, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -286, -16, left, { size: 22, weight: 800, fill: '#CBD5E1' });
    const ar = arrow(r, -166, -24, -84, -24, { color: col, width: 5, head: 14 });
    T(r, -64, -16, right, { size: 22, weight: 800, fill: col });
    T(r, 294, -10, hz, { size: 36, weight: 800, anchor: 'end', fill: '#FFFFFF' });
    T(r, -286, 36, en, { size: 20, weight: 700, fill: '#E2E8F0', font: FB });
    T(r, 294, 36, py, { size: 20, weight: 700, anchor: 'end', fill: col, font: FB });
    r.ar = ar;
    return r;
  };
  const sh1 = mkShift(-58, 'Cloudy', 'Sunny', '多云转晴', 'duōyún zhuǎn qíng', '4 crisp syllables for mid-day shifts!', ZH.gold);
  const sh2 = mkShift(110, 'Overcast', 'Drizzle', '阴转小雨', 'yīn zhuǎn xiǎoyǔ', 'Used on every Chinese weather app!', ZH.sky);

  /* 6. Worked Forecast ('worked') */
  const workCard = zhCard(d.fg,
    '**WORKED FORECAST — TOMORROW AFTERNOON**\n**天气预报说明天下午不会下雨，\n明天比今天凉快。**\nTiānqì yùbào shuō míngtiān xiàwǔ bú huì xià yǔ,\nmíngtiān bǐ jīntiān liángkuai.\n(Big→small time · **不会** · ZERO **很** after **比**!)',
    { w: 715, size: 24, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ZH.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('past') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('now') - 0.05, { set: 'room', cast: { bao: { x: 210, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('future') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('bi') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('nobitrap') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('zhuan') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(pinG, at('notense') + 0.06, end('notense') + 0.2, 775, 375);
  d.pop(boardG, at('past') + 0.06, end('future') + 0.2, 775, 385);
  d.pop(biG, at('bi') + 0.06, end('bi') + 0.2, 775, 375);
  d.pop(biCmp, at('nobitrap') + 0.06, end('nobitrap') + 0.2, 775, 335);
  d.pop(zhG, at('zhuan') + 0.06, end('zhuan') + 0.2, 780, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);

    // Highlight active day on 3-Day Forecast Board
    const active = t < at('now') ? 0 : (t < at('future') ? 1 : 2);
    dayCards.forEach((c, i) => {
      const shown = i === 0 ? P(t, at('past') + 0.08, 0.28, pop)
        : i === 1 ? P(t, at('now') + 0.08, 0.28, pop)
        : P(t, at('future') + 0.08, 0.28, pop);
      op(c, shown > 0 ? (i === active ? 1 : 0.45) : 0);
      attr(c.box, 'stroke-width', i === active ? 5 : 2.5);
    });

    const stOn = t >= mid('nobitrap', 0.35) && t <= end('nobitrap') + 0.2;
    op(biStamp, stOn ? 1 : 0);
    if (stOn) { tr(biStamp, 775, 580, 0.88); biStamp.set(P(t, mid('nobitrap', 0.35), 0.38, linear)); }

    sh1.ar.set(P(t, mid('zhuan', 0.22), 0.45, easeOut));
    sh2.ar.set(P(t, mid('zhuan', 0.52), 0.45, easeOut));
  };
});
