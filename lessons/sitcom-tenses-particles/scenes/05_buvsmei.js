/* Scene 5: The ultimate negation showdown: 不 (bù) vs 没 / 没有 (méi) (buvsmei).
   Showpieces: 4-Sentence Diagnostic Board, Custom 不 vs 没 Negation Showdown Arena
   (Team 没 Jade vs Team 不 Crimson lighting up sequentially across mei & bu),
   从来不 vs 从来没…过 duel, 不 Tone Sandhi Pitch-Glide Chart (bù → bú),
   Worked Showdown Examples, and Past-Story Refusal Nuance. */
scene('buvsmei', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('brush'); d.who('tone'); d.who('bao'); d.who('chloe');

  /* 1. 4-Sentence Diagnostic Board ('four') */
  const fourG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, fourG);
  T(fourG, 0, -192, 'SPOT THE ONLY 100% GRAMMATICAL SENTENCE!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fRows = [
    ['1. 我不有一个哥哥。', 'NEVER 不有! 有 ALWAYS takes 没 → 没有!', false],
    ['2. 我昨天不去图书馆。', 'Objective past action takes 没, not 不!', false],
    ['3. 我昨天没去了图书馆。', 'NEVER 没 + Verb + 了! Drop 了!', false],
    ['4. 我昨天没去图书馆，明天也不去。', 'SPOTLESS! Past fact (没去) + Future plan (不去)!', true],
  ].map(([hz, note, ok], i) => {
    const r = G(fourG); tr(r, 0, -118 + i * 94);
    E('rect', { x: -322, y: -38, width: 644, height: 78, rx: 14, fill: ok ? 'rgba(86,214,155,0.18)' : 'rgba(239,68,68,0.14)', stroke: ok ? ZH.good : '#EF4444', 'stroke-width': 3 }, r);
    T(r, -298, -6, hz, { size: 24, weight: 800, fill: '#FFFFFF' });
    T(r, -298, 24, note, { size: 17, weight: 700, fill: ok ? '#56D69B' : '#FCA5A5', font: FB });
    const mark = ok ? tick(r, 18, '#56D69B') : cross(r, 16, '#EF4444');
    tr(mark, 286, 0);
    return { r, mark };
  });

  /* 2 & 3. Showpiece: 不 vs 没 NEGATION SHOWDOWN ARENA ('mei' + 'bu') */
  const arenaG = G(d.fg);
  E('rect', { x: -362, y: -246, width: 724, height: 492, rx: 22, fill: 'rgba(11,16,32,0.98)', stroke: ZH.gold, 'stroke-width': 4 }, arenaG);
  T(arenaG, 0, -204, 'NEGATION SHOWDOWN ARENA:  不 (bù)  VS  没 (méi)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left Corner: TEAM 没 / 没有 (Jade)
  const teamM = G(arenaG); tr(teamM, -176, 10);
  E('rect', { x: -168, y: -186, width: 336, height: 376, rx: 18, fill: 'rgba(46,196,182,0.14)', stroke: ZH.jade, 'stroke-width': 3.5 }, teamM);
  E('rect', { x: -152, y: -170, width: 304, height: 44, rx: 10, fill: '#0F766E' }, teamM);
  T(teamM, 0, -140, 'TEAM 没 / 没有 (méi)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  [
    ['• Possession 有 (ALWAYS!)', '我没有零花钱 · 明天没有课'],
    ['• Past Action (DROP 了!)', '我昨天没看电视'],
    ['• Life Experience (KEEP 过!)', '我没去过哈尔滨'],
    ['• Ongoing Right Now', '弟弟没在睡觉'],
  ].forEach(([h, ex], i) => {
    T(teamM, -148, -94 + i * 64, h, { size: 17, weight: 800, fill: '#56D69B', font: FB });
    T(teamM, -138, -68 + i * 64, ex, { size: 19, weight: 800, fill: '#FFFFFF' });
  });
  E('rect', { x: -152, y: 136, width: 304, height: 42, rx: 10, fill: 'rgba(239,68,68,0.28)', stroke: '#EF4444', 'stroke-width': 2 }, teamM);
  T(teamM, 0, 163, 'NEVER 不有 · NEVER 没去了!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right Corner: TEAM 不 (Crimson)
  const teamB = G(arenaG); tr(teamB, 176, 10);
  E('rect', { x: -168, y: -186, width: 336, height: 376, rx: 18, fill: 'rgba(232,93,117,0.14)', stroke: ZH.crimson, 'stroke-width': 3.5 }, teamB);
  E('rect', { x: -152, y: -170, width: 304, height: 44, rx: 10, fill: '#BE123C' }, teamB);
  T(teamB, 0, -140, 'TEAM 不 (bù / bú)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  [
    ['• Habits & Routines', '爸爸平时不喝奶茶'],
    ['• Future Plans (NO 没!)', '明天我不去游泳'],
    ['• Adjectives (EVEN PAST!)', '今天不冷 · 昨天不热'],
    ['• 是 / 会 / 想 / 喜欢', '我不是英国人 · 不会下雪'],
  ].forEach(([h, ex], i) => {
    T(teamB, -148, -94 + i * 64, h, { size: 17, weight: 800, fill: '#FCA5A5', font: FB });
    T(teamB, -138, -68 + i * 64, ex, { size: 19, weight: 800, fill: '#FFFFFF' });
  });
  E('rect', { x: -152, y: 136, width: 304, height: 42, rx: 10, fill: 'rgba(245,183,49,0.22)', stroke: ZH.gold, 'stroke-width': 2 }, teamB);
  T(teamB, 0, 163, 'Habits · Future · Adj · 是/会', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Center VS badge (cleanly nestled between headers, zero text contact)
  const vsBadge = G(arenaG); tr(vsBadge, 0, -138);
  E('circle', { r: 22, fill: '#1E293B', stroke: ZH.gold, 'stroke-width': 3.5 }, vsBadge);
  T(vsBadge, 0, 7, 'VS', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 4. 从来不 vs 从来没…过 ('conglai') */
  const clCmp = zhCompare(d.fg,
    { title: '从来不 (NEVER BY HABIT)', col: ZH.crimson,
      body: '**爸爸从来不喝可乐。**\n(Dad never drinks cola — habit/choice)\n\n**从来不抽烟**\n(Never smokes)' },
    { title: '从来没…过 (NEVER IN LIFE)', col: ZH.sky,
      body: '**我从来没看过下雪！**\n(I’ve never once seen snow!)\n\nAlways pairs **从来没** + **Verb + 过**!' },
    { w: 740 });

  /* 5. 不 Tone Sandhi Pitch-Glide Chart ('sandhi') */
  const sanG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.crimson, 'stroke-width': 4 }, sanG);
  T(sanG, 0, -184, 'BONUS: 不 (bù → bú) TONE SANDHI!', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Normal 4th tone bù
  E('rect', { x: -318, y: -146, width: 636, height: 146, rx: 16, fill: 'rgba(90,180,224,0.14)', stroke: ZH.sky, 'stroke-width': 3 }, sanG);
  T(sanG, -290, -104, 'NORMAL: 4th tone  bù ↘', { size: 22, weight: 800, fill: '#7DD3FC' });
  T(sanG, -290, -56, '不吃 (bù chī)  ·  不喝 (bù hē)  ·  不冷 (bù lěng)', { size: 24, weight: 800, fill: '#FFFFFF' });
  T(sanG, -290, -20, 'Before 1st, 2nd, or 3rd tones, 不 stays falling 4th tone!', { size: 18, weight: 700, fill: '#BAE6FD', font: FB });

  // Sandhi rising 2nd tone bú before 4th tone
  E('rect', { x: -318, y: 20, width: 636, height: 178, rx: 16, fill: 'rgba(245,183,49,0.16)', stroke: ZH.gold, 'stroke-width': 3 }, sanG);
  T(sanG, -290, 62, 'BEFORE ANOTHER 4th TONE: GLIDES UP TO  bú ↗', { size: 21, weight: 800, fill: '#FFE45C' });
  T(sanG, -290, 112, '**不是** (bú shì)  ·  **不去** (bú qù)', { size: 27, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B' });
  T(sanG, -290, 152, '**不会** (bú huì)  ·  **不要** (búyào)', { size: 27, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B' });
  T(sanG, -290, 184, 'Two 4th tones in a row feel heavy — so 不 glides up smoothly!', { size: 17, weight: 700, fill: '#FDE68A', font: FB });

  /* 6. Worked Showdown ('worked') */
  const wkG = G(d.fg);
  const w1 = zhHanziCard(wkG, '我昨天没吃早饭，明天我不喝咖啡。', 'Wǒ zuótiān méi chī zǎofàn, míngtiān wǒ bù hē kāfēi.', 'Yesterday didn’t eat breakfast (没, NO 了)\nTomorrow won’t drink coffee (不)!', { w: 720, h: 218, hanziSize: 30, pinyinSize: 20, enSize: 18, tab: 'WORKED SHOWDOWN', tabCol: '#0F766E', stroke: ZH.good });
  tr(w1, 0, -116);
  const w2 = zhHanziCard(wkG, '小明昨天去了学校。 → 小明昨天没去学校。', 'Xiǎomíng zuótiān méi qù xuéxiào.', 'Negate past action with 没(有) and DROP 了!', { w: 720, h: 192, hanziSize: 29, pinyinSize: 22, enSize: 20, tab: 'YOUR TURN SOLVED', tabCol: '#B45309', stroke: ZH.gold });
  tr(w2, 0, 120);

  /* 7. Past-Story Refusal Nuance ('story') */
  const stCmp = zhCompare(d.fg,
    { title: '没去 (OBJECTIVE FACT)', col: ZH.jade,
      body: '**我昨天没去派对。**\n(Wǒ zuótiān méi qù pàiduì.)\n\nSimply reports the fact: **I didn’t go**.' },
    { title: '不去 (PAST REFUSAL)', col: ZH.gold,
      body: '**妈妈让我去，可是我不去。**\n(Inside a past story!)\n\nShows subjective willpower: **I refused to go!**' },
    { w: 740 });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('mei') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('bu') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('conglai') - 0.05, { set: 'room', cast: { bao: { x: 210, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('sandhi') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('story') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'smug' } } });

  d.pop(fourG, at('four') + 0.06, end('four') + 0.2, 775, 385);
  d.pop(arenaG, at('mei') + 0.06, end('bu') + 0.2, 775, 390);
  d.pop(clCmp, at('conglai') + 0.06, end('conglai') + 0.2, 775, 375);
  d.pop(sanG, at('sandhi') + 0.06, end('sandhi') + 0.2, 780, 385);
  d.pop(wkG, at('worked') + 0.06, end('worked') + 0.2, 775, 385);
  d.pop(stCmp, at('story') + 0.06, end('story') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    fRows.forEach(({ r, mark }, i) => {
      op(r, P(t, mid('four', 0.08 + i * 0.16), 0.24, pop));
      op(mark, P(t, mid('four', 0.18 + i * 0.16), 0.22, pop));
    });

    // Spotlight Team 没 during mei, then Team 不 joins full brightness on bu
    const inBu = t >= at('bu') - 0.05;
    op(teamM, inBu ? 0.85 : P(t, at('mei') + 0.08, 0.30, pop));
    op(teamB, inBu ? P(t, at('bu') + 0.06, 0.30, pop) : 0.28);
    tr(vsBadge, 0, -138, 1 + 0.06 * Math.sin(t * 5));
  };
});
