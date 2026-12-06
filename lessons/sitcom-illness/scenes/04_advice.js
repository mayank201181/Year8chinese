/* Scene 4: Health advice: 应该, 得 (děi), 多喝水, 别… (advice).
   Showpieces:
   1. The 3 Faces of 得 (de / dé / děi) spotlight board
   2. 不得 (legal ban) vs 不用 (no need to) comparison + slamming USE 不用! stamp
   3. Positive Modals card (应该 / 不应该 / 要 / 得 děi)
   4. Animated Pre-Verb Magnet sliding 多 & 少 to the LEFT of the verb (crossing out 喝水多 ✗!)
   5. 5 Chinese Health Advice Classics led by steaming 多喝温水
   6. Split Doctor's Advice Toolkit (Green DOs vs Red DON'Ts: 别 / 不要 / 不应该)
   7. 你不用吃药 vs 你别吃药 nuance flip + Worked Advice for Meimei. */
scene('advice', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('tone'); d.who('brush'); d.who('laoshi'); d.who('bao'); d.who('chloe');

  /* 1. The 3 Faces of 得 ('deifaces') */
  const deiG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, deiG);
  T(deiG, 0, -188, 'THE 3 FACES OF 得 — POSITION DECIDES TONE!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const deiRows = [
    ['1. de (neutral)', 'Verb + 得 + Adj', '打得好 (dǎ de hǎo · plays well)', ZH.sky],
    ['2. dé (2nd ↗)', 'obtain / get', '得到 (dédào · obtain an A)', ZH.lilac],
    ['3. děi (3rd ∨) ★', '得 + Verb = MUST!', '今天得在家休息！ / 我得吃药了。', ZH.good],
  ].map(([toneLbl, rule, ex, col], i) => {
    const r = G(deiG); tr(r, 0, -90 + i * 116);
    E('rect', { x: -324, y: -44, width: 648, height: 92, rx: 16, fill: i === 2 ? 'rgba(86,214,155,0.16)' : '#1C2A4A', stroke: col, 'stroke-width': i === 2 ? 4 : 3 }, r);
    E('rect', { x: -308, y: -30, width: 196, height: 60, rx: 11, fill: col }, r);
    T(r, -210, 7, toneLbl, { size: 19, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, -96, -8, rule, { size: 22, weight: 800, fill: '#FFFFFF' });
    T(r, -96, 24, ex, { size: 18, weight: 700, fill: col === ZH.good ? '#A7F3D0' : '#CBD5E1', font: FB });
    return r;
  });

  /* 2. Negating 得 (děi): 不得 vs 不用 ('deineg') */
  const negCmp = zhCompare(d.fg,
    { title: '✗ NEVER NEGATE AS 不得', body: '**你好了，今天不得吃药。** ✗\n\n**不得** (bùdé) is formal legal Chinese meaning “strictly prohibited”!' },
    { title: '✓ USE 不用 / 不必', body: '**你好了，今天不用吃药。** ✓\nNǐ hǎo le, jīntiān búyòng chī yào.\n\n(**不用** búyòng = no need to!)' },
    { w: 740 });
  const buyongStamp = zhStamp(d.fg, 'USE 不用!', '#22C55E');

  /* 3. Positive Modals Card ('modals') */
  const modG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, modG);
  T(modG, 0, -182, 'POSITIVE MODAL VERBS (BEFORE THE ACTION)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const modRows = [
    ['应该 yīnggāi', 'should / ought to (neg: 不应该)', '你应该早点儿睡觉。', ZH.jade],
    ['得 děi (3rd!)', 'must / have to (neg: 不用)', '我得吃药了。', ZH.good],
    ['要 yào', 'need to / must', '去诊所要戴口罩。', ZH.gold],
  ].map(([hd, meaning, ex, col], i) => {
    const r = G(modG); tr(r, 0, -84 + i * 114);
    E('rect', { x: -324, y: -44, width: 648, height: 92, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -300, -10, hd, { size: 25, weight: 800, fill: col });
    T(r, -300, 22, meaning, { size: 17, weight: 700, fill: '#CBD5E1', font: FB });
    T(r, 304, 8, ex, { size: 24, weight: 800, anchor: 'end', fill: '#FFFFFF' });
    return r;
  });

  /* 4. Showpiece: Animated Pre-Verb Magnet for 多 & 少 ('duoshao') */
  const magG = G(d.fg);
  E('rect', { x: -358, y: -238, width: 716, height: 476, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, magG);
  T(magG, 0, -192, 'PRE-VERB MAGNET: 多 / 少 ALWAYS BEFORE THE VERB!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top wrong English-order box with animated strike-through
  E('rect', { x: -324, y: -154, width: 648, height: 90, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, magG);
  T(magG, -300, -112, '✗ ENGLISH ORDER:   喝水多   /   休息多', { size: 26, weight: 800, fill: '#FCA5A5' });
  T(magG, -300, -80, 'NEVER park 多 or 少 at the end after the verb!', { size: 18, weight: 700, fill: '#FECACA', font: FB });
  const magStrike = strike(magG, -54, -120, 178, '#EF4444');

  // Animated Magnet Track (y = 24)
  E('rect', { x: -324, y: -40, width: 648, height: 148, rx: 16, fill: 'rgba(86,214,155,0.12)', stroke: ZH.good, 'stroke-width': 3 }, magG);
  T(magG, 0, -8, 'MANDARIN MAGNET SNAP  (MODIFIER → VERB)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Fixed Verb slot on right
  E('rect', { x: 24, y: 12, width: 258, height: 74, rx: 14, fill: '#1C2A4A', stroke: ZH.sky, 'stroke-width': 3 }, magG);
  T(magG, 153, 56, '喝水 / 休息 / 吃糖', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Moving 多 / 少 magnet block sliding into left slot (-228.. -22)
  const duoBlock = G(magG);
  E('rect', { x: -110, y: -37, width: 220, height: 74, rx: 14, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 3.5 }, duoBlock);
  T(duoBlock, 0, 8, '多 / 少  +', { size: 30, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // Bottom result pill
  const resBar = G(magG); tr(resBar, 0, 168);
  E('rect', { x: -324, y: -38, width: 648, height: 76, rx: 14, fill: '#14532D', stroke: ZH.good, 'stroke-width': 3 }, resBar);
  T(resBar, 0, -4, '✓  **多喝水** (drink more) · **多休息** (rest more) · **少吃糖** (fewer sweets)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(resBar, 0, 24, 'duō hē shuǐ  ·  duō xiūxi  ·  shǎo chī táng', { size: 17, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  /* 5. 5 Chinese Health Advice Classics + Steaming Warm Water ('warmwater') */
  const wwG = G(d.fg);
  E('rect', { x: -355, y: -238, width: 710, height: 476, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, wwG);
  T(wwG, 0, -190, '5 CLASSIC CHINESE HEALTH ADVICE PHRASES', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wwRows = [
    ['多喝温水', 'duō hē wēnshuǐ', '#1 caring advice: Drink more warm water!', ZH.gold],
    ['多休息', 'duō xiūxi', 'Rest more (sleep & recover)', ZH.good],
    ['多吃蔬菜和水果', 'duō chī shūcài hé shuǐguǒ', 'Eat more vegetables and fruit', ZH.jade],
    ['少吃糖 / 少吃快餐', 'shǎo chī táng / kuàicān', 'Eat fewer sweets / less fast food', ZH.crimson],
    ['少玩手机', 'shǎo wán shǒujī', 'Spend less time on your phone', ZH.lilac],
  ].map(([hz, py, en, col], i) => {
    const r = G(wwG); tr(r, 0, -124 + i * 74);
    E('rect', { x: -324, y: -30, width: 648, height: 62, rx: 12, fill: i === 0 ? 'rgba(245,183,49,0.16)' : '#1C2A4A', stroke: col, 'stroke-width': i === 0 ? 3.5 : 2.6 }, r);
    T(r, -304, -3, hz, { size: 22, weight: 800, fill: '#FFFFFF' });
    T(r, -304, 21, py, { size: 15, weight: 700, fill: col, font: FB });
    T(r, 306, 7, en, { size: 17, weight: 700, anchor: 'end', fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6. Showpiece: Split Doctor's Advice Toolkit — DOs vs DON'Ts ('donts') */
  const kitG = G(d.fg);
  E('rect', { x: -362, y: -242, width: 724, height: 484, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, kitG);
  T(kitG, 0, -196, '医嘱工具箱 · DOCTOR’S ADVICE TOOLKIT', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left Column: Green DOs
  E('rect', { x: -340, y: -158, width: 328, height: 374, rx: 16, fill: 'rgba(21,128,61,0.18)', stroke: ZH.good, 'stroke-width': 3 }, kitG);
  T(kitG, -176, -122, '✓ DOs · 应该 / 得 / 多', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const dos = [
    ['你应该多喝温水。', 'Should drink warm water'],
    ['你得在家多休息。', 'děi = must rest at home'],
    ['去诊所要戴口罩。', 'Need to wear a mask'],
  ].map(([hz, en], i) => {
    const b = G(kitG); tr(b, -176, -54 + i * 102);
    E('rect', { x: -146, y: -38, width: 292, height: 80, rx: 12, fill: '#1C2A4A', stroke: ZH.good, 'stroke-width': 2.2 }, b);
    T(b, 0, -4, hz, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 24, en, { size: 16, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
    return b;
  });

  // Right Column: Red DON'Ts
  E('rect', { x: 12, y: -158, width: 328, height: 374, rx: 16, fill: 'rgba(220,38,38,0.18)', stroke: ZH.bad, 'stroke-width': 3 }, kitG);
  T(kitG, 176, -122, '✗ DON’Ts · 别 / 不要 / 不应该', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const donts = [
    ['你嗓子疼，别喝冰水！', 'bié · Don’t drink iced water!'],
    ['发烧的时候不要去踢足球。', 'búyào · Don’t play football'],
    ['生病的时候不应该熬夜。', 'bù yīnggāi · Don’t stay up late'],
  ].map(([hz, en], i) => {
    const b = G(kitG); tr(b, 176, -54 + i * 102);
    E('rect', { x: -146, y: -38, width: 292, height: 80, rx: 12, fill: '#1C2A4A', stroke: ZH.bad, 'stroke-width': 2.2 }, b);
    T(b, 0, -4, hz, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 24, en, { size: 15, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
    return b;
  });

  /* 7. Contrast: 你不用吃药 vs 你别吃药 ('contrast') */
  const conCmp = zhCompare(d.fg,
    { title: '你不用吃药  (RELIEF!)', col: ZH.good, body: '**Nǐ búyòng chī yào.**\n“You don’t NEED to take medicine.”\n\nReassurance — you have recovered!' },
    { title: '你别吃药！ (WARNING!)', col: ZH.bad, body: '**Nǐ bié chī yào!**\n“STOP — DON’T take that medicine!”\n\nUrgent imperative warning!' },
    { w: 740 });

  /* 8. Worked Advice for Meimei ('worked') */
  const workCard = zhCard(d.fg,
    '**WORKED ADVICE — MEIMEI’S SORE THROAT**\n“Drink more water and don’t drink iced cola.”\n**你嗓子疼，还咳嗽，应该多喝水，别喝冰可乐。**\nNǐ sǎngzi téng, hái késou, yīnggāi duō hē shuǐ, bié hē bīng kělè.\n“You should rest more”: **你应该多休息。** (**多** BEFORE **休息**!)',
    { w: 720, size: 23, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ZH.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('deineg') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('modals') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('duoshao') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('warmwater') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('donts') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('contrast') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(deiG, at('deifaces') + 0.06, end('deifaces') + 0.2, 780, 385);
  d.pop(negCmp, at('deineg') + 0.06, end('deineg') + 0.2, 775, 335);
  d.pop(modG, at('modals') + 0.06, end('modals') + 0.2, 775, 385);
  d.pop(magG, at('duoshao') + 0.06, end('duoshao') + 0.2, 778, 385);
  d.pop(wwG, at('warmwater') + 0.06, end('warmwater') + 0.2, 775, 385);
  d.pop(kitG, at('donts') + 0.06, end('donts') + 0.2, 778, 385);
  d.pop(conCmp, at('contrast') + 0.06, end('contrast') + 0.2, 780, 375);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    deiRows.forEach((r, i) => op(r, P(t, mid('deifaces', 0.08 + i * 0.24), 0.26, pop)));

    const stOn = t >= mid('deineg', 0.45) && t <= end('deineg') + 0.2;
    op(buyongStamp, stOn ? 1 : 0);
    if (stOn) { tr(buyongStamp, 775, 575, 0.9); buyongStamp.set(P(t, mid('deineg', 0.45), 0.38, linear)); }

    modRows.forEach((r, i) => op(r, P(t, mid('modals', 0.08 + i * 0.22), 0.26, pop)));

    // Pre-verb magnet animation: 多/少 slides from right (+160) to left (-125) snapping before the verb!
    const mp = P(t, mid('duoshao', 0.28), 0.7, easeOut);
    tr(duoBlock, lerp(120, -126, mp), 49);
    magStrike.set(P(t, mid('duoshao', 0.55), 0.35, easeOut));
    op(resBar, P(t, mid('duoshao', 0.52), 0.28, pop));

    wwRows.forEach((r, i) => op(r, P(t, mid('warmwater', 0.06 + i * 0.14), 0.24, pop)));
    dos.forEach((b, i) => op(b, P(t, mid('donts', 0.04 + i * 0.08), 0.22, pop)));
    donts.forEach((b, i) => op(b, P(t, mid('donts', 0.22 + i * 0.20), 0.24, pop)));
  };
});
