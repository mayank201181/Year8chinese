/* Scene 1: Weekend activities & STPV order (activities).
   Showpieces: Free-Time Anchors + 4th-tone 有空 (kòng) Pitch Drop, Animated STPV Stage-Before-Action
   4-Slot Strip (我 -> 周末 -> 去乌节路 -> 逛街), Indoor & Going-Out Leisure Cards, 在 vs 去 Comparison,
   Character Clues (休 = 亻+木, 馆) + Singapore Weekend Spots, and Worked STPV Translations. */
scene('activities', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('laoshi'); d.who('tone'); d.who('bao'); d.who('brush'); d.who('chloe');

  /* 1. Free-Time Anchors + 4th-tone kòng badge ('time') */
  const timeG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, timeG);
  T(timeG, 0, -184, 'FREE-TIME ANCHORS & 4TH-TONE 有空', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tCards = [
    [-218, '周末', 'zhōumò', 'weekend', ZH.sky],
    [0,    '空闲时间', 'kòngxián shíjiān', 'free time', ZH.jade],
    [218,  '有空的时候', 'yǒu kòng de shíhou', 'when I’m free', ZH.gold],
  ].map(([x, hz, py, en, col]) => {
    const c = G(timeG); tr(c, x, -64);
    E('rect', { x: -102, y: -76, width: 204, height: 152, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, c);
    T(c, 0, -24, hz, { size: hz.length > 4 ? 25 : 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(c, 0, 14, py, { size: 16, weight: 700, anchor: 'middle', fill: col, font: FB });
    T(c, 0, 48, en, { size: 19, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return c;
  });
  // Tone drop box
  E('rect', { x: -324, y: 46, width: 648, height: 154, rx: 16, fill: 'rgba(245,183,49,0.13)', stroke: ZH.gold, 'stroke-width': 3 }, timeG);
  T(timeG, 0, 82, 'TONE WATCH: 1st-tone kōng vs 4th-tone kòng!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left wrong tone
  E('rect', { x: -302, y: 98, width: 280, height: 82, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, timeG);
  T(timeG, -162, 132, '✗ yǒu kōng  (1st tone ¯)', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(timeG, -162, 162, '天空 tiānkōng = empty sky!', { size: 17, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  // Right correct tone
  E('rect', { x: 22, y: 98, width: 280, height: 82, rx: 12, fill: 'rgba(86,214,155,0.16)', stroke: ZH.good, 'stroke-width': 2.5 }, timeG);
  T(timeG, 162, 132, '✓ yǒu kòng  (4th tone ˋ)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(timeG, 162, 162, 'Drop into a free calendar slot!', { size: 17, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  /* 2. Showpiece: Stage-Before-Action STPV Strip ('stpv') */
  const stpvG = G(d.fg);
  E('rect', { x: -362, y: -234, width: 724, height: 468, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, stpvG);
  T(stpvG, 0, -186, 'STAGE-BEFORE-ACTION: MANDARIN WORD ORDER (STPV)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(stpvG, 0, -150, 'Set the stage (WHO → WHEN → WHERE) before delivering the ACTION!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const sSlots = [
    [-264, 118, '1. SUBJECT', '我', 'Wǒ (I)', ZH.crimson],
    [-108, 146, '2. TIME', '周末', 'zhōumò', ZH.gold],
    [76,   174, '3. PLACE (在/去)', '去乌节路', 'qù Wūjiélù', ZH.jade],
    [256,  136, '4. ACTION', '逛街', 'guàngjiē', ZH.good],
  ].map(([cx, w, role, hz, py, col], idx) => {
    const cg = G(stpvG); tr(cg, cx, -30);
    E('rect', { x: -w / 2, y: -74, width: w, height: 148, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3.5 }, cg);
    E('rect', { x: -w / 2 + 8, y: -66, width: w - 16, height: 30, rx: 8, fill: col, opacity: 0.22 }, cg);
    T(cg, 0, -45, role, { size: 14, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(cg, 0, 8, hz, { size: hz.length > 3 ? 27 : 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(cg, 0, 46, py, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    if (idx < 3) T(cg, w / 2 + 12, 8, '→', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return cg;
  });

  E('rect', { x: -332, y: 74, width: 664, height: 132, rx: 16, fill: 'rgba(86,214,155,0.12)', stroke: ZH.good, 'stroke-width': 2.5 }, stpvG);
  T(stpvG, 0, 112, '✓ **我周末去乌节路逛街。**  (I window-shop on Orchard Road at weekends)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(stpvG, 0, 148, '✓ **我周末在图书馆看书。**  (I read books in the library at weekends)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(stpvG, 0, 184, '✗ Trap: Never put place or time last (我逛街在乌节路周末 ✗)', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 3. Indoor & Screen Activities ('media') */
  const mediaG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, mediaG);
  T(mediaG, 0, -184, 'INDOOR & SCREEN LEISURE VERBS', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mItems = [
    [-165, -72, '看电影', 'kàn diànyǐng', 'watch a film (一部电影)', '电 electric + 影 shadow (1896!)', ZH.gold],
    [165,  -72, '看电视', 'kàn diànshì', 'watch television', '电 electric + 视 vision', ZH.sky],
    [-165, 102, '上网', 'shàngwǎng', 'go online / surf the net', 'Literally “get onto the net” 网', ZH.jade],
    [165,  102, '跟朋友聊天', 'gēn péngyou liáotiān', 'chat with friends', 'Separable! NEVER 聊天朋友!', ZH.crimson],
  ].map(([x, y, hz, py, en, tip, col]) => {
    const c = G(mediaG); tr(c, x, y);
    E('rect', { x: -156, y: -74, width: 312, height: 150, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, c);
    T(c, 0, -28, hz, { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(c, 0, 4, py, { size: 17, weight: 700, anchor: 'middle', fill: col, font: FB });
    T(c, 0, 34, en, { size: 18, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
    T(c, 0, 60, tip, { size: 15, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
    return c;
  });

  /* 4. Going Out & Resting Activities ('out') */
  const outG = G(d.fg);
  E('rect', { x: -358, y: -234, width: 716, height: 468, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, outG);
  T(outG, 0, -186, 'OUT, ABOUT & SUNDAY REST', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const oRows = [
    ['逛街  guàngjiē', 'window-shopping / strolling malls', '买东西  mǎi dōngxi', 'buy things (East 东市 / West 西市!)', ZH.gold],
    ['去公园散步', 'qù gōngyuán sànbù · park walk', '去图书馆看书', 'qù túshūguǎn kàn shū · read', ZH.jade],
    ['在家休息', 'zài jiā xiūxi · rest at home', '睡懒觉', 'shuì lǎnjiào · Sunday lie-in!', ZH.lilac],
  ].map(([l1, l2, r1, r2, col], i) => {
    const r = G(outG); tr(r, 0, -96 + i * 116);
    E('rect', { x: -330, y: -48, width: 318, height: 96, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -171, -8, l1, { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(r, -171, 26, l2, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    E('rect', { x: 12, y: -48, width: 318, height: 96, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, r);
    T(r, 171, -8, r1, { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(r, 171, 26, r2, { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
    return r;
  });

  /* 5. 在 vs 去 Comparison + 聊天 guard ('zaivsqu') */
  const zqCmp = zhCompare(d.fg,
    { title: '在 + PLACE + ACTION', col: ZH.sky, body: 'Doing an activity **AT** a spot:\n\n**周末我在家上网。**\n(At the weekend I go online at home.)\n\n**我在图书馆看书。**' },
    { title: '去 + PLACE + ACTION', col: ZH.good, body: '**Serial-verb chain** (go → act):\n\n**我去商场买东西。**\n(I go to the mall to buy things.)\n\nSeparable: **跟朋友聊天** ✓ (NOT 聊天朋友!)' },
    { w: 730 });

  /* 6. Character Clues + Singapore Spots ('clues') */
  const clueG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, clueG);
  T(clueG, 0, -184, 'CHARACTER CLUES & SINGAPORE SPOTS', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top two character clue boxes
  E('rect', { x: -330, y: -146, width: 318, height: 152, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: ZH.good, 'stroke-width': 3 }, clueG);
  T(clueG, -171, -92, '亻 + 木 = **休**', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(clueG, -171, -50, 'xiū (rest · 休息)', { size: 20, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(clueG, -171, -16, 'Person leaning against a tree!', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  E('rect', { x: 12, y: -146, width: 318, height: 152, rx: 16, fill: 'rgba(90,180,224,0.14)', stroke: ZH.sky, 'stroke-width': 3 }, clueG);
  T(clueG, 171, -92, '**馆**  guǎn', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(clueG, 171, -50, 'Public buildings / halls', { size: 20, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(clueG, 171, -16, '图书馆 (library) · 博物馆 (museum)', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Bottom Singapore spots strip
  E('rect', { x: -330, y: 28, width: 660, height: 172, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: ZH.gold, 'stroke-width': 3 }, clueG);
  T(clueG, 0, 62, 'AUTHENTIC SINGAPORE WEEKEND SPOTS (32°C!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sgPins = [
    [-212, '乌节路', 'Wūjiélù', 'Orchard Road malls', ZH.crimson],
    [0,    '东海岸公园', 'Dōnghǎi’àn Gōngyuán', 'East Coast Park', ZH.jade],
    [212,  '圣淘沙', 'Shèngtáoshā', 'Sentosa beach', ZH.sky],
  ].map(([x, hz, py, en, col]) => {
    const p = G(clueG); tr(p, x, 136);
    E('rect', { x: -98, y: -50, width: 196, height: 98, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.5 }, p);
    T(p, 0, -14, hz, { size: hz.length > 3 ? 23 : 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(p, 0, 14, py, { size: 13, weight: 700, anchor: 'middle', fill: col, font: FB });
    T(p, 0, 38, en, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return p;
  });

  /* 7. Worked STPV Translations ('worked') */
  const workG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, workG);
  T(workG, 0, -184, 'WORKED STPV TRANSLATIONS', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pat1 = zhPattern(workG, '1. My older brother rests at home on Sundays', [
    { role: 'SUBJECT', hanzi: '哥哥', pinyin: 'Gēge', col: ZH.sky },
    { role: 'TIME', hanzi: '星期天', pinyin: 'xīngqītiān', col: ZH.gold, size: 24 },
    { role: 'PLACE', hanzi: '在家', pinyin: 'zài jiā', col: ZH.jade },
    { role: 'ACTION', hanzi: '休息', pinyin: 'xiūxi', col: ZH.good },
  ], { w: 668, stroke: ZH.gold });
  tr(pat1, 0, -68, 0.90);

  const pat2 = zhPattern(workG, '2. I go for a walk in the park at the weekend', [
    { role: 'SUBJECT', hanzi: '我', pinyin: 'Wǒ', col: ZH.sky },
    { role: 'TIME', hanzi: '周末', pinyin: 'zhōumò', col: ZH.gold },
    { role: 'DEST.', hanzi: '去公园', pinyin: 'qù gōngyuán', col: ZH.jade, size: 24 },
    { role: 'ACTION', hanzi: '散步', pinyin: 'sànbù', col: ZH.good },
  ], { w: 668, stroke: ZH.good });
  tr(pat2, 0, 118, 0.90);

  /* Shots */
  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('stpv') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('media') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('out') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('zaivsqu') - 0.05, { conf: 'brush', cast: { brush: { x: 250, y: 455, s: 1.02, mood: 'smug' } } })
    .shot(at('clues') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(timeG, at('time') + 0.06, end('time') + 0.2, 775, 385);
  d.pop(stpvG, at('stpv') + 0.06, end('stpv') + 0.2, 775, 385);
  d.pop(mediaG, at('media') + 0.06, end('media') + 0.2, 775, 385);
  d.pop(outG, at('out') + 0.06, end('out') + 0.2, 775, 385);
  d.pop(zqCmp, at('zaivsqu') + 0.06, end('zaivsqu') + 0.2, 780, 385);
  d.pop(clueG, at('clues') + 0.06, end('clues') + 0.2, 775, 385);
  d.pop(workG, at('worked') + 0.06, end('worked') + 0.25, 775, 390);

  return t => {
    d.upd(t);
    tCards.forEach((c, i) => op(c, P(t, mid('time', 0.08 + i * 0.14), 0.24, pop)));
    sSlots.forEach((s, i) => op(s, P(t, mid('stpv', 0.08 + i * 0.14), 0.25, pop)));
    mItems.forEach((m, i) => op(m, P(t, mid('media', 0.06 + i * 0.18), 0.24, pop)));
    oRows.forEach((r, i) => op(r, P(t, mid('out', 0.08 + i * 0.22), 0.25, pop)));
    sgPins.forEach((p, i) => op(p, P(t, mid('clues', 0.45 + i * 0.14), 0.24, pop)));
    op(pat1, P(t, mid('worked', 0.08), 0.28, pop));
    op(pat2, P(t, mid('worked', 0.48), 0.28, pop));
  };
});
