/* Scene 5: Writing about seasons, climate & outfits (writing).
   Showpieces:
   1. Band 3 Choppy vs Band 1 Top-Band Upgrade Makeover + 6-upgrade spotlight
   2. 虽然…但是/可是… Paired Connector Lock + BOTH HALVES REQUIRED! stamp + Worked sentence
   3. 4-Step Top-Band IGCSE 0547 Paragraph Blueprint (Steps 1–2 & Steps 3–4) + Examiner Grid. */
scene('writing', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('laoshi'); d.who('tone'); d.who('brush'); d.who('chloe'); d.who('bao');

  /* 1. Band 3 vs Band 1 Preview ('compare') */
  const cmpBand = zhCompare(d.fg,
    { title: 'BAND 3 · CHOPPY BURSTS', col: ZH.bad, body: '**我住在新加坡。新加坡很热。**\n**我穿T恤衫。我喜欢冬天。**\n**冬天冷。**\n\n5 short choppy sentences — no idioms, comparisons, or connectors!' },
    { title: 'BAND 1 · TOP-BAND FLOW', col: ZH.good, body: 'Weave **虽然…但是…**, **四季如夏**, **因为…所以…**, **比…得多**, accurate **带/穿/戴**, and future plans into smooth, cohesive Mandarin!' },
    { w: 744 });

  /* 2. Band 1 Upgrade Spotlight ('upgrades') */
  const upG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, upG);
  T(upG, 0, -190, 'BAND 1 MODEL — SPOT ALL 6 STRUCTURAL UPGRADES!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const modBox = zhCard(upG,
    '**虽然**我住在**一年四季如夏**的新加坡，每天都穿T恤衫和短裤，\n**但是**我**最喜欢的季节**是冬天！**因为**北京的冬天常常下大雪，\n**比**新加坡凉快**得多**，**所以**我十二月打算**带**羽绒服和围巾\n去北京滑雪、堆雪人。',
    { w: 676, size: 21, stroke: ZH.sky, boldFill: '#FFE45C' });
  tr(modBox, 0, -48);
  const upBadges = [
    [-212, 118, '1. 虽然…但是…', ZH.crimson],
    [   0, 118, '2. 一年四季如夏', ZH.gold],
    [ 212, 118, '3. 最喜欢的季节', ZH.sky],
    [-212, 178, '4. 因为…所以…', ZH.jade],
    [   0, 178, '5. 比…凉快得多', ZH.good],
    [ 212, 178, '6. 带/穿 + 滑雪/堆雪人', ZH.lilac],
  ].map(([bx, by, txt, col]) => {
    const ch = chip(upG, txt, { size: 17, fill: '#1C2A4A', stroke: col, sw: 2.5, color: '#FFFFFF', padX: 14 });
    tr(ch, bx, by);
    return ch;
  });

  /* 3. Paired Connector Lock: 虽然…但是/可是 ('suiran') */
  const suiG = G(d.fg);
  const suiPat = zhPattern(suiG, 'CONCESSION PAIR: MANDARIN REQUIRES BOTH HALVES!', [
    { role: 'ALTHOUGH', hanzi: '虽然', pinyin: 'suīrán', size: 30, col: ZH.crimson },
    { role: 'CLAUSE 1', hanzi: '新加坡不下雪', pinyin: 'Xīnjiāpō bú xià xuě', size: 20, col: ZH.sky },
    { role: 'BUT (MUST!)', hanzi: '但是 / 可是', pinyin: 'dànshì / kěshì', size: 22, col: ZH.gold },
    { role: 'CLAUSE 2', hanzi: '我最喜欢冬天', pinyin: 'wǒ zuì xǐhuan dōngtiān', size: 20, col: ZH.good },
  ], { w: 734, stroke: ZH.gold });
  tr(suiPat, 0, -56);
  const suiStamp = zhStamp(d.fg, 'BOTH HALVES REQUIRED!', '#EF4444');

  /* 4. Worked 虽然…但是… Sentence ('worked') */
  const workCard = zhHanziCard(d.fg, '虽然新加坡不下雪，但是我最喜欢冬天。', 'Suīrán Xīnjiāpō bú xià xuě, dànshì wǒ zuì xǐhuan dōngtiān.', 'Although Singapore does not snow, I like winter best.  (NEVER drop 但是/可是!)', { w: 720, h: 250, hanziSize: 34, pinyinSize: 21, enSize: 20, tab: 'WORKED UPGRADE', tabCol: '#0F766E', stroke: ZH.good });

  /* 5. Showpiece: 4-Step Blueprint Steps 1 & 2 ('blueprint1') */
  const bp1G = G(d.fg);
  E('rect', { x: -358, y: -238, width: 716, height: 476, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, bp1G);
  T(bp1G, 0, -194, 'IGCSE 0547 4-STEP BLUEPRINT (80–130 CHARACTERS)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const s1 = zhCard(bp1G,
    '**STEP 1 · HOME CLIMATE & DAILY OUTFIT**\n**我住在新加坡。新加坡没有冬天，一年四季如夏，**\n**每天都很热、很潮湿，所以我平常穿一件T恤衫、**\n**一条短裤和一双运动鞋。**',
    { w: 670, size: 21, stroke: ZH.crimson, boldFill: '#FFE45C' });
  tr(s1, 0, -64);
  const s2 = zhCard(bp1G,
    '**STEP 2 · CONTRAST WITH FOUR-SEASON CITY**\n**中国的气候跟新加坡很不一样，北京四季分明：**\n**春天春暖花开，秋天秋高气爽。**',
    { w: 670, size: 21, stroke: ZH.sky, boldFill: '#56D69B' });
  tr(s2, 0, 122);

  /* 6. 4-Step Blueprint Steps 3 & 4 ('blueprint2') */
  const bp2G = G(d.fg);
  E('rect', { x: -358, y: -238, width: 716, height: 476, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, bp2G);
  T(bp2G, 0, -194, 'IGCSE 0547 4-STEP BLUEPRINT — STEPS 3 & 4', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const s3 = zhCard(bp2G,
    '**STEP 3 · FAVOURITE SEASON & OUTFITS (穿 + 戴)**\n**虽然新加坡不下雪，但是我最喜欢冬天，因为冬天**\n**可以穿漂亮的毛衣和大衣，戴红色的围巾和手套。**',
    { w: 670, size: 21, stroke: ZH.gold, boldFill: '#FFE45C' });
  tr(s3, 0, -64);
  const s4 = zhCard(bp2G,
    '**STEP 4 · MEMORABLE TRIP OR HOLIDAY PLAN**\n**今年十二月放假的时候，我们全家打算去哈尔滨**\n**看冰灯、滑雪和堆雪人！**',
    { w: 670, size: 21, stroke: ZH.good, boldFill: '#56D69B' });
  tr(s4, 0, 118);

  /* 7. Examiner Secret Checklist ('marks') */
  const mkG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, mkG);
  T(mkG, 0, -184, 'IGCSE 0547 TOP-BAND MARK SCHEME CHECKLIST', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mkRows = [
    ['Contrast 穿 vs 戴 cleanly', '穿毛衣 / 牛仔裤 / 运动鞋  +  戴帽子 / 围巾 / 手套', ZH.sky],
    ['Show 2+ clothing classifiers', '一件 · 一条 · 一双 · 一顶 · 一副', ZH.gold],
    ['Drop a 4-character 成语', '四季如夏 · 四季分明 · 春暖花开 · 秋高气爽', ZH.jade],
    ['Use complex grammar frames', '虽然…但是… · A比B+Adj+得多 · A跟B不一样', ZH.good],
  ].map(([hd, sub, col], i) => {
    const r = G(mkG); tr(r, 0, -104 + i * 92);
    E('rect', { x: -322, y: -36, width: 644, height: 76, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    tr(tick(r, 15, col), -286, 0);
    T(r, -252, -6, hd, { size: 22, weight: 800, fill: col });
    T(r, -252, 22, sub, { size: 18, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* Shots */
  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('upgrades') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('suiran') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('blueprint1') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('blueprint2') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('marks') - 0.05, { set: 'room', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } });

  d.pop(cmpBand, at('compare') + 0.06, end('compare') + 0.2, 775, 375);
  d.pop(upG, at('upgrades') + 0.06, end('upgrades') + 0.2, 775, 385);
  d.pop(suiG, at('suiran') + 0.06, end('suiran') + 0.2, 775, 360);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.2, 775, 370);
  d.pop(bp1G, at('blueprint1') + 0.06, end('blueprint1') + 0.2, 775, 385);
  d.pop(bp2G, at('blueprint2') + 0.06, end('blueprint2') + 0.2, 775, 385);
  d.pop(mkG, at('marks') + 0.06, end('marks') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    upBadges.forEach((b, i) => op(b, P(t, mid('upgrades', 0.12 + i * 0.13), 0.24, pop)));
    const stOn = t >= mid('suiran', 0.45) && t <= end('suiran') + 0.2;
    op(suiStamp, stOn ? 1 : 0);
    if (stOn) { tr(suiStamp, 775, 535, 0.88); suiStamp.set(P(t, mid('suiran', 0.45), 0.38, linear)); }
    mkRows.forEach((r, i) => op(r, P(t, mid('marks', 0.08 + i * 0.18), 0.24, pop)));
  };
});
