/* Scene 5: Singapore CCAs & club life (cca).
   Showpieces: Singapore CCA Club Board (课外活动), Time-Point vs Duration Split,
   Custom SVG One-了 vs Double-了 Timeline Diagram ("Quit" vs "Still Playing Today!"),
   Marina Cove 5-W CCA Profile Card (Slots 1-4 + 一场比赛 classifier badge),
   and Wednesday Basketball STPV + Duration Worked Pattern. */
scene('cca', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('bao'); d.who('laoshi'); d.who('brush'); d.who('chloe');

  /* 1. Singapore CCA Club Board ('clubs') */
  const clG = G(d.fg);
  E('rect', { x: -358, y: -234, width: 716, height: 468, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, clG);
  T(clG, 0, -186, 'SINGAPORE SCHOOL CCAs: 课外活动 (kèwài huódòng)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(clG, 0, -152, 'Literally “outside-lessons activities” — Tanglin & Singapore schools!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const cBoxes = [
    [-168, -76, '校队 · Varsity Squads', '**羽毛球队** (badminton) · **游泳队** (swim)', ZH.crimson],
    [168,  -76, '管弦乐队 · Orchestra', 'Western symphonic orchestra', ZH.sky],
    [-168,  34, '华乐团 · Chinese Orchestra', '**拉二胡** · **弹古筝** · **吹笛子**!', ZH.gold],
    [168,   34, '戏剧社 & 摄影俱乐部', 'Drama club & Photography club', ZH.jade],
  ].map(([x, y, hd, bd, col]) => {
    const g = G(clG); tr(g, x, y);
    E('rect', { x: -158, y: -44, width: 316, height: 88, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -10, hd, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 22, bd, { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return g;
  });
  E('rect', { x: -326, y: 112, width: 652, height: 84, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ZH.good, 'stroke-width': 2.5 }, clG);
  T(clG, 0, 146, 'Join a CCA with **参加** (cānjiā): **参加课外活动**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(clG, 0, 178, 'Enter a match: **参加一场比赛** (classifier **场** chǎng!)', { size: 19, weight: 700, anchor: 'middle', fill: '#BBF7D0', boldFill: '#FFE45C', font: FB });

  /* 2. Time-Point (Before) vs Duration (After) ('duration') */
  const durG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, durG);
  T(durG, 0, -182, 'WHEN (BEFORE VERB)  vs  HOW LONG (AFTER VERB)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Slot diagram
  E('rect', { x: -324, y: -136, width: 204, height: 116, rx: 14, fill: 'rgba(90,180,224,0.18)', stroke: ZH.sky, 'stroke-width': 3 }, durG);
  T(durG, -222, -98, 'WHEN (POINT)', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(durG, -222, -58, '四点', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(durG, -222, -30, 'BEFORE the verb!', { size: 15, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  E('rect', { x: -96, y: -136, width: 184, height: 116, rx: 14, fill: '#1C2A4A', stroke: ZH.gold, 'stroke-width': 3.5 }, durG);
  T(durG, -4, -98, 'VERB (+ 了)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(durG, -4, -58, '学了 / 练习', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(durG, -4, -30, 'Centre anchor', { size: 15, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  E('rect', { x: 112, y: -136, width: 212, height: 116, rx: 14, fill: 'rgba(86,214,155,0.18)', stroke: ZH.good, 'stroke-width': 3 }, durG);
  T(durG, 218, -98, 'HOW LONG + OBJ', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(durG, 218, -58, '五年钢琴', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(durG, 218, -30, 'Duration BEFORE noun!', { size: 15, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  // Comparison below
  E('rect', { x: -324, y: 12, width: 648, height: 86, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ZH.good, 'stroke-width': 3 }, durG);
  T(durG, 0, 48, '✓ **我学了五年钢琴。**   ·   ✓ **我跑了一个小时步。**', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(durG, 0, 82, 'Duration sits right after Verb (+ 了) and BEFORE the noun object!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -324, y: 118, width: 648, height: 76, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, durG);
  T(durG, 0, 154, '✗ 我学钢琴五年     ·     ✗ 我一个小时跑步', { size: 23, weight: 800, anchor: 'middle', fill: '#FECDD3' });
  T(durG, 0, 182, 'Never park duration after the noun or before the verb!', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 3. Showpiece: One 了 vs Double 了 Timeline Diagram ('doublele') */
  const dlG = G(d.fg);
  E('rect', { x: -358, y: -234, width: 716, height: 468, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.lilac, 'stroke-width': 4 }, dlG);
  T(dlG, 0, -186, 'DOUBLE 了 MAGIC: COMPLETED vs STILL GOING!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Row 1: One 了 (maybe quit!)
  E('rect', { x: -324, y: -146, width: 648, height: 132, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: ZH.gold, 'stroke-width': 3 }, dlG);
  T(dlG, -300, -108, 'ONE 了:  **我学了三年钢琴。**  (Maybe you QUIT!)', { size: 22, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
  // Timeline bar stopping before TODAY
  E('line', { x1: -280, y1: -56, x2: 40, y2: -56, stroke: ZH.gold, 'stroke-width': 8, 'stroke-linecap': 'round' }, dlG);
  E('line', { x1: 40, y1: -72, x2: 40, y2: -40, stroke: '#EF4444', 'stroke-width': 5 }, dlG);
  E('line', { x1: 52, y1: -56, x2: 260, y2: -56, stroke: '#475569', 'stroke-width': 4, 'stroke-dasharray': '8 8' }, dlG);
  T(dlG, -120, -28, '3 years in primary school (STOPPED)', { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(dlG, 260, -28, 'TODAY', { size: 16, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Row 2: Double 了 (STILL PLAYING!)
  const dlRow2 = G(dlG); tr(dlRow2, 0, 72);
  E('rect', { x: -324, y: -68, width: 648, height: 136, rx: 16, fill: 'rgba(86,214,155,0.16)', stroke: ZH.good, 'stroke-width': 3.5 }, dlRow2);
  T(dlRow2, -300, -32, 'DOUBLE 了:  **我学了三年钢琴了！**  (STILL PLAYING!)', { size: 22, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B' });
  const liveArr = arrow(dlRow2, -280, 18, 286, 18, { color: ZH.good, width: 8, head: 20 });
  T(dlRow2, -20, 48, '3 years AND STILL CONTINUING RIGHT NOW!', { size: 16, weight: 800, anchor: 'middle', fill: '#BBF7D0', font: FB });

  // Gold formula bottom
  E('rect', { x: -324, y: 152, width: 648, height: 62, rx: 12, fill: 'rgba(168,130,255,0.2)', stroke: ZH.lilac, 'stroke-width': 2.5 }, dlG);
  T(dlG, 0, 179, '**我从八岁开始学打网球，已经学了五年了。**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(dlG, 0, 204, 'Started at age 8 — already 5 years & STILL playing today!', { size: 16, weight: 700, anchor: 'middle', fill: '#DDD6FE', font: FB });

  /* 4 & 5. Showpiece 2: Marina Cove 5-W CCA Profile Card ('blueprint1' & 'blueprint2') */
  const profG = G(d.fg);
  E('rect', { x: -362, y: -242, width: 724, height: 484, rx: 22, fill: '#FFFDF5', stroke: '#0F766E', 'stroke-width': 5 }, profG);
  E('rect', { x: -342, y: -224, width: 684, height: 48, rx: 12, fill: '#0F766E' }, profG);
  T(profG, 0, -191, 'MARINA COVE · 5-W CCA PROFILE BLUEPRINT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const slots = [
    ['1. WHAT CLUB (参加)', '今年我参加了学校的羽毛球队和音乐俱乐部。', 'Joined school badminton team & music club', '#DCFCE7', '#15803D'],
    ['2. WHEN · WHO · WHERE (STPV)', '每个星期二和星期四放学以后，我跟队友一起在体育馆练习两个小时。', 'Tue & Thu after school · with teammates · sports hall · 2 hrs', '#E0F2FE', '#0369A1'],
    ['3. HOW LONG (DOUBLE 了)', '我从八岁开始学打网球，已经学了五年了！', 'Started at age 8 · already learned for 5 years (still going!)', '#FEF3C7', '#B45309'],
    ['4. MATCHES (场) & BENEFITS', '参加了一场校际比赛，得了第一名！不但锻炼身体，而且交好朋友！', 'Classifier 场 (chǎng) · Not only keeps fit, also makes friends!', '#EDE9FE', '#6D28D9'],
  ].map(([hd, hz, en, bg, bd], i) => {
    const r = G(profG); tr(r, 0, -124 + i * 86);
    E('rect', { x: -332, y: -38, width: 664, height: 76, rx: 12, fill: bg, stroke: bd, 'stroke-width': 3 }, r);
    T(r, -312, -16, hd, { size: 14, weight: 800, fill: bd, font: FB });
    T(r, -312, 8, hz, { size: hz.length > 26 ? 16.5 : 19, weight: 800, fill: '#0F172A' });
    T(r, -312, 29, en, { size: 13.5, weight: 700, fill: '#475569', font: FB });
    return r;
  });

  const changBadge = chip(profG, 'MATCH CLASSIFIER: 一场比赛 (chǎng — NOT 个!)', { size: 18, fill: '#B91C1C', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });
  tr(changBadge, 0, 206);

  /* 6. Worked STPV + Duration ('worked') */
  const wkG = G(d.fg);
  E('rect', { x: -358, y: -225, width: 716, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, wkG);
  T(wkG, 0, -176, 'WORKED CCA SENTENCE: STPV + DURATION', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wkPat = zhPattern(wkG, 'EVERY WEDNESDAY AFTERNOON BASKETBALL', [
    { role: 'TIME', hanzi: '每个星期三下午放学以后', pinyin: 'Měi gè xīngqīsān', col: ZH.sky, size: 15 },
    { role: 'SUBJ + WITH + PLACE', hanzi: '我跟朋友一起在体育馆', pinyin: 'wǒ gēn péngyou…', col: ZH.gold, size: 16 },
    { role: 'VERB + DUR + OBJ', hanzi: '练习一个小时篮球', pinyin: 'liànxí 1h lánqiú', col: ZH.good, size: 17 },
  ], { w: 676, stroke: ZH.good });
  tr(wkPat, 0, -24);
  E('rect', { x: -326, y: 100, width: 652, height: 96, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ZH.good, 'stroke-width': 2.5 }, wkG);
  T(wkG, 0, 138, '**每个星期三下午放学以后，我跟朋友一起在体育馆练习一个小时篮球。**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(wkG, 0, 174, 'Time → 跟…一起 → 在 + Place (ALL BEFORE VERB) → Verb + Duration + Object!', { size: 16, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  /* Shots */
  d.shot(0, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('duration') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('doublele') - 0.05, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'smug' } } })
    .shot(at('blueprint1') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('blueprint2') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(clG, at('clubs') + 0.06, end('clubs') + 0.2, 775, 385);
  d.pop(durG, at('duration') + 0.06, end('duration') + 0.2, 775, 385);
  d.pop(dlG, at('doublele') + 0.06, end('doublele') + 0.2, 780, 385);
  d.pop(profG, at('blueprint1') + 0.06, end('blueprint2') + 0.2, 775, 382);
  d.pop(wkG, at('worked') + 0.06, end('worked') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    cBoxes.forEach((b, i) => op(b, P(t, mid('clubs', 0.08 + i * 0.16), 0.24, pop)));

    op(dlRow2, P(t, mid('doublele', 0.34), 0.28, pop));
    liveArr.set(P(t, mid('doublele', 0.42), 0.55, easeOut));

    op(slots[0], P(t, mid('blueprint1', 0.10), 0.26, pop));
    op(slots[1], P(t, mid('blueprint1', 0.48), 0.26, pop));
    op(slots[2], P(t, mid('blueprint2', 0.06), 0.26, pop));
    op(slots[3], P(t, mid('blueprint2', 0.36), 0.26, pop));
    op(changBadge, P(t, mid('blueprint2', 0.46), 0.28, pop));
  };
});
