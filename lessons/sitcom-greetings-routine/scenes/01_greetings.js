/* Scene 1: Greetings, name, nationality & grade (greetings).
   Showpieces: Polite 您 (你 + 心 Heart) chart, Tone Sandhi pitch contours (你好 / 不客气),
   Animated In-Situ Question Slot Swapper (你 是 哪国人？ ↔ 我 是 新加坡人。),
   Surname-first HanziCard, Nationality/Age/Grade pattern, Chen Ming worked example,
   是-ban comparison, and 吗 vs 呢 particle spotlight. */
scene('greetings', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('laoshi'); d.who('tone'); d.who('bao'); d.who('chloe'); d.who('brush');

  /* 1. Polite & Everyday Greetings + 您 = 你 + 心 ('greet') */
  const greetG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, greetG);
  T(greetG, 0, -188, 'POLITE & EVERYDAY GREETINGS', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const gRows = [
    ['你好', 'nǐ hǎo', 'Hello (classmates & peers)', ZH.sky],
    ['您好', 'nín hǎo', 'Respectful hello (teachers & elders)', ZH.gold],
    ['早上好 / 下午好 / 晚上好', 'zǎoshang / xiàwǔ / wǎnshang hǎo', 'Morning / Afternoon / Evening', ZH.jade],
    ['再见  /  明天见', 'zàijiàn  /  míngtiān jiàn', 'Goodbye  /  See you tomorrow', ZH.lilac],
  ].map(([hz, py, en, col], i) => {
    const r = G(greetG); tr(r, 0, -124 + i * 74);
    E('rect', { x: -322, y: -30, width: 644, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, -2, hz, { size: 23, weight: 800, fill: '#FFFFFF' });
    T(r, -304, 22, py, { size: 17, weight: 700, fill: col, font: FB });
    T(r, 304, 8, en, { size: 18, weight: 700, anchor: 'end', fill: '#E2E8F0', font: FB });
    return r;
  });
  // Mnemonic banner at bottom: 您 = 你 + 心
  const heartBox = G(greetG); tr(heartBox, 0, 178);
  E('rect', { x: -322, y: -34, width: 644, height: 68, rx: 14, fill: 'rgba(232,93,117,0.2)', stroke: ZH.crimson, 'stroke-width': 3 }, heartBox);
  T(heartBox, 0, -4, 'MEMORY HOOK:  **您** = **你** (you) + **心** (heart)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(heartBox, 0, 24, 'Put your teacher on your HEART!  (王老师，您好！)', { size: 19, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });

  /* 2. Tone Sandhi Secret ('sandhi') */
  const sanG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.crimson, 'stroke-width': 4 }, sanG);
  T(sanG, 0, -176, 'TONE SANDHI: NEIGHBOURING TONES GLIDE!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Box A: 你好 (3 + 3 -> 2 + 3)
  E('rect', { x: -315, y: -140, width: 630, height: 145, rx: 16, fill: 'rgba(90,180,224,0.14)', stroke: ZH.sky, 'stroke-width': 3 }, sanG);
  T(sanG, -290, -96, '你好', { size: 42, weight: 800, fill: '#FFFFFF' });
  T(sanG, -155, -104, 'Written:  nǐ (3rd)  +  hǎo (3rd)', { size: 22, weight: 700, fill: '#CBD5E1', font: FB });
  T(sanG, -155, -64, 'Spoken:   **ní (2nd ↗)**  +  hǎo (3rd ∨)', { size: 25, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(sanG, -290, -18, 'Still always write the Pinyin as nǐ hǎo!', { size: 20, weight: 700, fill: '#BAE6FD', font: FB });
  // Box B: 不客气 (bù + kè -> bú kèqi)
  E('rect', { x: -315, y: 26, width: 630, height: 155, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: ZH.gold, 'stroke-width': 3 }, sanG);
  T(sanG, -290, 74, '不客气', { size: 40, weight: 800, fill: '#FFFFFF' });
  T(sanG, -130, 66, 'You’re welcome', { size: 22, weight: 700, fill: '#CBD5E1', font: FB });
  T(sanG, -130, 108, '**bú (2nd ↗)**  +  kè (4th ↘)  +  qi', { size: 25, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(sanG, -290, 152, '不 (bù) rises to bú right before another 4th tone!', { size: 20, weight: 700, fill: '#FDE68A', font: FB });

  /* 3. Showpiece: Animated In-Situ Question Slot Swapper ('insitu') */
  const swG = G(d.fg);
  E('rect', { x: -358, y: -240, width: 716, height: 480, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, swG);
  T(swG, 0, -196, 'IN-SITU QUESTIONS: ZERO WORD-ORDER SCRAMBLING!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const drawSlotRow = (y, boxes) => {
    const r = G(swG); tr(r, 0, y);
    boxes.forEach(([x, w, hz, sub, col]) => {
      E('rect', { x: x - w / 2, y: -40, width: w, height: 80, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, r);
      T(r, x, -4, hz, { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
      T(r, x, 26, sub, { size: 17, weight: 700, anchor: 'middle', fill: col, font: FB });
    });
    return r;
  };
  const qRow = drawSlotRow(-116, [
    [-245, 130, '你', 'Nǐ (Subject)', ZH.sky],
    [-95, 130, '是', 'shì (Verb)', ZH.gold],
    [155, 330, '哪国人？', 'nǎ guó rén? (Question Slot)', ZH.crimson],
  ]);
  const swArrow = arrow(swG, 155, -68, 155, -14, { color: ZH.jade, width: 6, head: 16 });
  T(swG, -95, -36, 'Exact same order!  →', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const aRow = drawSlotRow(32, [
    [-245, 130, '我', 'Wǒ (I)', ZH.sky],
    [-95, 130, '是', 'shì (am)', ZH.gold],
    [155, 330, '新加坡人。', 'Xīnjiāpōrén. (Answer Slot)', ZH.good],
  ]);

  // Extra example + 哪 vs 那 check at bottom
  const naBox = G(swG); tr(naBox, 0, 158);
  E('rect', { x: -326, y: -56, width: 652, height: 112, rx: 14, fill: 'rgba(232,93,117,0.16)', stroke: ZH.crimson, 'stroke-width': 2.5 }, naBox);
  T(naBox, 0, -22, 'Same swap:  **你叫大卫。**  ↔  **你叫什么名字？**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(naBox, 0, 12, 'WATCH THE MOUTH RADICAL **口**:', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(naBox, 0, 40, '**哪** (nǎ = which? — asks with mouth **口**)  ≠  **那** (nà = that)', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 4. Surname First ('surname') */
  const surCard = zhHanziCard(d.fg, '我姓林，叫林美美。', 'Wǒ xìng Lín, jiào Lín Měiměi.', 'Surname FIRST: Lin → Full name: Lin Meimei  ·  陈老师 (never 老师陈!)', { w: 700, h: 250, hanziSize: 44, enSize: 21, tab: 'SURNAME FIRST (姓 xìng)', tabCol: '#B45309', stroke: ZH.gold });

  /* 5. Nationality, Home, Age & Grade ('profile') */
  const profG = G(d.fg);
  const pCard1 = zhHanziCard(profG, '我是英国人，可是我住在新加坡。', 'Wǒ shì Yīngguórén, kěshì wǒ zhù zài Xīnjiāpō.', 'I am British, but I live in Singapore.', { w: 710, h: 190, hanziSize: 34, pinyinSize: 23, enSize: 22, stroke: ZH.sky });
  tr(pCard1, 0, -112);
  const pCard2 = zhHanziCard(profG, '我今年十二岁，上八年级。', 'Wǒ jīnnián shí’èr suì, shàng bā niánjí.', 'I am 12 years old this year, in Year 8 (上 = attend grade).', { w: 710, h: 190, hanziSize: 36, pinyinSize: 24, enSize: 22, stroke: ZH.jade });
  tr(pCard2, 0, 112);

  /* 6. Worked Example: Chen Ming ('worked') */
  const workCard = zhCard(d.fg,
    '**WORKED REPLY — CHEN MING (陈明, 13, Y8)**\n**老师您好！我叫陈明，\n今年十三岁，上八年级。**\nLǎoshī nín hǎo! Wǒ jiào Chén Míng,\njīnnián shísān suì, shàng bā niánjí.',
    { w: 690, size: 26, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ZH.good, boldFill: '#FFE45C' });

  /* 7. 是 Ban ('shiban') */
  const shiCmp = zhCompare(d.fg,
    { title: '✗ NEVER USE 是 HERE', body: '**我是十三岁。** ✗\n(No 是 before age!)\n\n**我是高兴。** ✗\n(No 是 before adjectives!)' },
    { title: '✓ USE 是 FOR NOUNS', body: '**我是学生 / 新加坡人。** ✓\n\n**我今年十三岁。** ✓\n**我很高兴。** ✓' },
    { w: 730 });
  const shiStamp = zhStamp(d.fg, 'NO 是 FOR AGE!', '#EF4444');

  /* 8. Particles 吗 vs 呢 ('particles') */
  const parCmp = zhCompare(d.fg,
    { title: '吗 (ma) — YES / NO ONLY', col: ZH.sky, body: '**你是中国人吗？** ✓\n(Are you Chinese?)\n\n✗ **你叫什么名字吗？**\nNEVER mix **吗** with **什么 / 几 / 谁 / 哪**!' },
    { title: '呢 (ne) — BOUNCE BACK', col: ZH.gold, body: '**我十二岁，你呢？** ✓\n(I’m 12 — what about you?)\n\nBounces the same topic right back to your partner!' },
    { w: 740 });

  /* Shots */
  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('sandhi') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('insitu') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('surname') - 0.05, { set: 'room', cast: { bao: { x: 210, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('profile') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('shiban') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('particles') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'smug' } } });

  d.pop(greetG, at('greet') + 0.06, end('greet') + 0.2, 775, 385);
  d.pop(sanG, at('sandhi') + 0.06, end('sandhi') + 0.2, 780, 380);
  d.pop(swG, at('insitu') + 0.06, end('insitu') + 0.2, 775, 385);
  d.pop(surCard, at('surname') + 0.06, end('surname') + 0.2, 775, 370);
  d.pop(profG, at('profile') + 0.06, end('profile') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.2, 775, 365);
  d.pop(shiCmp, at('shiban') + 0.06, end('shiban') + 0.2, 775, 345);
  d.pop(parCmp, at('particles') + 0.06, end('particles') + 0.25, 780, 375);

  return t => {
    d.upd(t);
    gRows.forEach((r, i) => op(r, P(t, mid('greet', 0.06 + i * 0.14), 0.24, pop)));
    op(heartBox, P(t, mid('greet', 0.34), 0.3, pop));

    op(qRow, P(t, at('insitu') + 0.08, 0.25, pop));
    swArrow.set(P(t, mid('insitu', 0.28), 0.42, easeOut));
    op(aRow, P(t, mid('insitu', 0.35), 0.28, pop));
    op(naBox, P(t, mid('insitu', 0.62), 0.28, pop));

    const stOn = t >= mid('shiban', 0.45) && t <= end('shiban') + 0.2;
    op(shiStamp, stOn ? 1 : 0);
    if (stOn) { tr(shiStamp, 775, 575, 0.9); shiStamp.set(P(t, mid('shiban', 0.45), 0.38, linear)); }
  };
});
