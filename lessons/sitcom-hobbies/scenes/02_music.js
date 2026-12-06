/* Scene 2: Music, arts & quiet hobbies (music).
   Showpieces: Custom SVG 4-Instrument Action-Verb Sorter (piano keys 弹, violin bow 拉, flute 口 吹, drum 打鼓),
   Polyphone Alert Spotlight (音乐 yīnyuè vs 快乐 kuàilè + 爱好 àihào), 8-Tile Creative Hobbies Grid,
   Chess (下棋) vs Computer Games (玩电脑游戏), 一边…一边… pattern, and Sister/Brother Worked Contrast. */
scene('music', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('laoshi'); d.who('tone'); d.who('bao'); d.who('brush'); d.who('chloe');

  /* 1. Musical Mime Discovery ('mime') */
  const mimeCard = zhCard(d.fg,
    '**MIME THE INSTRUMENT FOR HALF A SECOND!**\nEnglish says “play” for everything — Mandarin watches your **hands, bow & mouth**:\n**弹钢琴** (piano)  ·  **拉小提琴** (violin)  ·  **吹笛子** (flute)\nNEVER **玩** for musical instruments!',
    { w: 690, size: 25, tab: 'NO 玩 FOR INSTRUMENTS!', tabCol: '#B91C1C', stroke: ZH.gold, boldFill: '#FFE45C' });

  /* 2. Showpiece: Custom SVG Instrument Action-Verb Sorter ('instmap') */
  const instG = G(d.fg);
  E('rect', { x: -362, y: -242, width: 724, height: 484, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, instG);
  T(instG, 0, -198, 'INSTRUMENT ACTION-VERB MAP (弹 · 拉 · 吹 · 打)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Card 1: 弹 tán (keys / pluck) with custom mini piano keyboard
  const cTan = G(instG); tr(cTan, -172, -72);
  E('rect', { x: -166, y: -96, width: 332, height: 192, rx: 16, fill: 'rgba(46,196,182,0.15)', stroke: ZH.jade, 'stroke-width': 3.5 }, cTan);
  // Mini piano keys SVG
  E('rect', { x: -146, y: -76, width: 76, height: 42, rx: 4, fill: '#FFFFFF', stroke: '#0F172A', 'stroke-width': 2.5 }, cTan);
  for (let k = 1; k < 5; k++) E('line', { x1: -146 + k * 15.2, y1: -76, x2: -146 + k * 15.2, y2: -34, stroke: '#0F172A', 'stroke-width': 2 }, cTan);
  [-136, -121, -91].forEach(bx => E('rect', { x: bx, y: -76, width: 9, height: 24, fill: '#0F172A' }, cTan));
  T(cTan, 42, -56, '弹 tán (2nd tone!)', { size: 21, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(cTan, 42, -32, 'Press keys / pluck', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(cTan, 0, 10, '**弹钢琴** (piano) · **弹吉他** (guitar)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(cTan, 0, 42, '**弹古筝** (tán gǔzhēng, guzheng)', { size: 17, weight: 700, anchor: 'middle', fill: '#CCFBF1', boldFill: '#5EEAD4', font: FB });
  T(cTan, 0, 74, 'Fingers tap keys or pluck strings!', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Card 2: 拉 lā (pull bow) with custom violin & moving bow
  const cLa = G(instG); tr(cLa, 174, -72);
  E('rect', { x: -166, y: -96, width: 332, height: 192, rx: 16, fill: 'rgba(245,183,49,0.16)', stroke: ZH.gold, 'stroke-width': 3.5 }, cLa);
  // Mini violin & bow SVG
  E('ellipse', { cx: -118, cy: -50, rx: 16, ry: 22, fill: '#D97706', stroke: '#78350F', 'stroke-width': 2.5 }, cLa);
  E('line', { x1: -118, y1: -84, x2: -118, y2: -30, stroke: '#451A03', 'stroke-width': 4 }, cLa);
  const bow = E('line', { x1: -146, y1: -56, x2: -84, y2: -46, stroke: '#FFF7E8', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, cLa);
  T(cLa, 44, -56, '拉 lā (pull bow)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cLa, 44, -32, 'Draw horsehair bow', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(cLa, 0, 10, '**拉小提琴** (violin) · **拉大提琴** (cello)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(cLa, 0, 42, '**拉二胡** (lā èrhú, erhu)', { size: 17, weight: 700, anchor: 'middle', fill: '#FEF3C7', boldFill: '#FFE45C', font: FB });
  T(cLa, 0, 74, 'NEVER 弹小提琴! Violin = 拉!', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Card 3: 吹 chuī (blow air, mouth 口)
  const cChui = G(instG); tr(cChui, -172, 104);
  E('rect', { x: -166, y: -62, width: 332, height: 124, rx: 16, fill: 'rgba(232,93,117,0.16)', stroke: ZH.crimson, 'stroke-width': 3.5 }, cChui);
  // Mini bamboo flute SVG
  E('rect', { x: -146, y: -38, width: 72, height: 12, rx: 6, fill: '#FDE68A', stroke: '#92400E', 'stroke-width': 2 }, cChui);
  [-128, -114, -100, -88].forEach(fx => E('circle', { cx: fx, cy: -32, r: 2.5, fill: '#78350F' }, cChui));
  T(cChui, 44, -26, '吹 chuī (口 blow)', { size: 21, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(cChui, 0, 12, '**吹笛子** (chuī dízi — bamboo flute)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(cChui, 0, 42, 'Left radical 口 (mouth) blows wind!', { size: 15, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });

  // Card 4: 打鼓 + shared 琴 note
  const cDrum = G(instG); tr(cDrum, 174, 104);
  E('rect', { x: -166, y: -62, width: 332, height: 124, rx: 16, fill: 'rgba(168,130,255,0.16)', stroke: ZH.lilac, 'stroke-width': 3.5 }, cDrum);
  T(cDrum, 0, -26, '打鼓 (dǎgǔ) — strike drums!', { size: 20, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(cDrum, 0, 12, 'Shared **琴** (qín) = stringed zithers:', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(cDrum, 0, 42, '**钢琴** (steel-qín) · **小提琴** (hand-qín)', { size: 17, weight: 800, anchor: 'middle', fill: '#E9D5FF', boldFill: '#56D69B', font: FB });

  T(instG, 0, 204, 'Finger-vs-Bow Test: keys/pluck → **弹** · bow → **拉** · wind → **吹**!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. Polyphone Alert ('polyphone') */
  const polyG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.crimson, 'stroke-width': 4 }, polyG);
  T(polyG, 0, -180, 'ORAL EXAM POLYPHONE ALERT!', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(polyG, 0, -146, 'Polyphone = ONE character with TWO different pronunciations!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 乐 split
  E('rect', { x: -322, y: -116, width: 308, height: 184, rx: 16, fill: 'rgba(46,196,182,0.16)', stroke: ZH.jade, 'stroke-width': 3.5 }, polyG);
  T(polyG, -168, -76, '乐 = yuè (MUSIC)', { size: 24, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(polyG, -168, -34, '**音乐** (yīnyuè) — music', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(polyG, -168, 4, '**乐器** (yuèqì) — instrument', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(polyG, -168, 42, '**华乐团** (Huáyuètuán)', { size: 19, weight: 800, anchor: 'middle', fill: '#CCFBF1', boldFill: '#5EEAD4' });

  E('rect', { x: 14, y: -116, width: 308, height: 184, rx: 16, fill: 'rgba(245,183,49,0.16)', stroke: ZH.gold, 'stroke-width': 3.5 }, polyG);
  T(polyG, 168, -76, '乐 = lè (HAPPY / COLA)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(polyG, 168, -24, '**快乐** (kuàilè) — happy', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(polyG, 168, 22, '**可乐** (kělè) — cola', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  // 爱好 banner
  E('rect', { x: -322, y: 92, width: 644, height: 108, rx: 16, fill: 'rgba(232,93,117,0.18)', stroke: ZH.crimson, 'stroke-width': 3 }, polyG);
  T(polyG, 0, 132, 'TONE TRAP ON HOBBY:  **爱好** = **àihào** (4th tone hào!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(polyG, 0, 170, 'NEVER say àihǎo (3rd tone) in your oral exam!', { size: 20, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });

  /* 4. Creative & Quiet Hobbies 8-Tile Grid ('quiet') */
  const quiG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, quiG);
  T(quiG, 0, -184, 'CREATIVE, CULTURAL & QUIET HOBBIES', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const qTiles = [
    ['唱歌', 'chànggē', 'sing songs', ZH.crimson],
    ['跳舞', 'tiàowǔ', 'dance', ZH.gold],
    ['听音乐', 'tīng yīnyuè', 'listen to music', ZH.jade],
    ['画画', 'huàhuà', 'draw / paint', ZH.sky],
    ['写书法', 'xiě shūfǎ', 'calligraphy', ZH.lilac],
    ['看书 / 阅读', 'kànshū / yuèdú', 'read books', ZH.good],
    ['拍照', 'pāizhào', 'take photos', ZH.gold],
    ['做饭', 'zuòfàn', 'cook', ZH.crimson],
  ].map(([hz, py, en, col], i) => {
    const colI = i % 2, rowI = Math.floor(i / 2);
    const tx = colI === 0 ? -168 : 168, ty = -114 + rowI * 86;
    const g = G(quiG); tr(g, tx, ty);
    E('rect', { x: -158, y: -34, width: 316, height: 68, rx: 12, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.8 }, g);
    T(g, -142, -4, hz, { size: 23, weight: 800, fill: '#FFFFFF' });
    T(g, -142, 22, py, { size: 15, weight: 700, fill: col, font: FB });
    T(g, 142, 8, en, { size: 17, weight: 700, anchor: 'end', fill: '#E2E8F0', font: FB });
    return g;
  });

  /* 5. Chess 下棋 vs Computer Games 玩电脑游戏 ('chessgame') */
  const chCmp = zhCompare(d.fg,
    { title: '下棋 (xiàqí) — BOARD GAMES', col: ZH.gold, body: '**下** = place pieces down!\n\n**下棋** (play chess)\n**下中国象棋** (HDB void-deck Chinese chess!)' },
    { title: '玩电脑游戏 — VIDEO GAMES', col: ZH.good, body: 'HERE **玩** (wán) IS RIGHT!\n\n**玩电脑游戏** (computer games)\n**玩手机** (play on phone)' },
    { w: 740 });

  /* 6. Simultaneous Hobbies 一边…一边… ('yibian') */
  const ybG = G(d.fg);
  const ybPat = zhPattern(ybG, 'DOING TWO HOBBIES AT ONCE: 一边…一边…', [
    { role: 'SUBJECT', hanzi: '我喜欢', pinyin: 'Wǒ xǐhuan', col: ZH.sky, size: 24 },
    { role: 'WHILE 1', hanzi: '一边听音乐', pinyin: 'yìbiān tīng yīnyuè', col: ZH.gold, size: 20 },
    { role: 'WHILE 2', hanzi: '一边画画', pinyin: 'yìbiān huàhuà', col: ZH.good, size: 22 },
  ], { w: 710, stroke: ZH.jade });
  tr(ybPat, 0, -54);
  const ybSub = zhHanziCard(ybG, '一边听音乐，一边看书。', 'yìbiān tīng yīnyuè, yìbiān kànshū.', 'Read books while listening to music!', { w: 710, h: 168, hanziSize: 36, pinyinSize: 23, enSize: 21, stroke: ZH.sky });
  tr(ybSub, 0, 146);

  /* 7. Worked Example + No-Clause-和 Rule ('worked') */
  const workCard = zhCard(d.fg,
    '**WORKED CONTRAST — TWO INSTRUMENTS**\n**姐姐喜欢弹钢琴，弟弟喜欢拉小提琴。**\nJiějie xǐhuan tán gāngqín, dìdi xǐhuan lā xiǎotíqín.\nPiano = **弹** (tán)  ·  Violin = **拉** (lā)\n**NO-CLAUSE-和 RULE:** Use a comma between full clauses — NEVER **和**!',
    { w: 710, size: 24, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ZH.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('instmap') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('polyphone') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'shock', sweat: 1 } } })
    .shot(at('quiet') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('chessgame') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('yibian') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(mimeCard, at('mime') + 0.06, end('mime') + 0.2, 775, 365);
  d.pop(instG, at('instmap') + 0.06, end('instmap') + 0.2, 775, 385);
  d.pop(polyG, at('polyphone') + 0.06, end('polyphone') + 0.2, 780, 380);
  d.pop(quiG, at('quiet') + 0.06, end('quiet') + 0.2, 775, 385);
  d.pop(chCmp, at('chessgame') + 0.06, end('chessgame') + 0.2, 775, 370);
  d.pop(ybG, at('yibian') + 0.06, end('yibian') + 0.2, 775, 365);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 365);

  return t => {
    d.upd(t);
    op(cTan, P(t, at('instmap') + 0.08, 0.28, pop));
    op(cLa, P(t, mid('instmap', 0.28), 0.28, pop));
    op(cChui, P(t, mid('instmap', 0.56), 0.28, pop));
    op(cDrum, P(t, mid('instmap', 0.74), 0.28, pop));

    // Gently slide violin bow back and forth
    const bx = S.reduce ? 0 : Math.sin(t * 4.5) * 10;
    tr(bow, bx, 0);

    qTiles.forEach((tile, i) => op(tile, P(t, mid('quiet', 0.06 + i * 0.09), 0.22, pop)));
  };
});
