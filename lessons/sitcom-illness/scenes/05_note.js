/* Scene 5: Writing a sick-leave note: 请假条 (note).
   Showpieces:
   1. Interactive 4-Box IGCSE 0547 Sick-Leave Note (请假条) Builder lighting up across 'nin',
      'part2', 'part3', and 'part4' (Salutation with 您 + 心 → Symptoms 因为…所以… → Clinic & Advice
      → Leave Request 向您请两天病假 & Polite Sign-off)
   2. Past Negation Guard: 没 NEVER + 了 (我昨天没去学校 ✓ vs 我昨天没去了学校 ✗)
   3. Warm Get-Well-Soon Greeting Card (祝你早日康复！)
   4. Worked Top-Grade Email Upgrade to Teacher Li (李老师，您好！). */
scene('note', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('laoshi'); d.who('chloe'); d.who('bao'); d.who('brush');

  /* 1. Showpiece: 4-Box IGCSE 请假条 (Sick-Leave Note) Builder ('nin' .. 'part4') */
  const noteG = G(d.fg);
  E('rect', { x: -362, y: -248, width: 724, height: 496, rx: 22, fill: '#FFFDF7', stroke: '#92400E', 'stroke-width': 5 }, noteG);
  E('rect', { x: -342, y: -230, width: 684, height: 50, rx: 12, fill: '#0F766E' }, noteG);
  T(noteG, 0, -197, 'IGCSE 0547 · 4-PART SICK-LEAVE NOTE (请假条)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const boxSpecs = [
    {
      y: -130, col: '#B45309', bg: '#FEF3C7',
      tag: '1. SALUTATION (称呼 · 您 = 你 + 心!)',
      hz: '尊敬的王老师，您好！',
      sub: 'Zūnjìng de Wáng lǎoshī, nín hǎo!  (Surname first · polite 您!)',
    },
    {
      y: -30, col: '#BE123C', bg: '#FFE4E6',
      tag: '2. SYMPTOMS & CAUSE (因为…而且…所以…)',
      hz: '因为昨天晚上我突然发烧三十八度五，而且一直咳嗽、嗓子疼，',
      sub: '所以我今天不能来学校上课。  (Paired connectors boost marks!)',
    },
    {
      y: 70, col: '#0369A1', bg: '#E0F2FE',
      tag: '3. CLINIC VISIT & DOCTOR’S ADVICE (看医生与医嘱)',
      hz: '今天早上妈妈带我去家附近的诊所看医生。医生给我开了感冒药，',
      sub: '说我得在家多喝温水、好好休息两天。  (得 děi + 多喝温水)',
    },
    {
      y: 170, col: '#15803D', bg: '#DCFCE7',
      tag: '4. LEAVE REQUEST & SIGN-OFF (向 + Person + 请假)',
      hz: '我想向您请两天病假。谢谢您的理解！',
      sub: '祝好！ · 您的学生：小明 · 十一月十七日  (ALWAYS 两天, NEVER 二天!)',
    },
  ];

  const boxes = boxSpecs.map(sp => {
    const b = G(noteG); tr(b, 0, sp.y);
    const frame = E('rect', { x: -336, y: -42, width: 672, height: 88, rx: 14, fill: sp.bg, stroke: sp.col, 'stroke-width': 3 }, b);
    T(b, -318, -18, sp.tag, { size: 15, weight: 800, fill: sp.col, font: FB });
    T(b, -318, 9, sp.hz, { size: sp.hz.length > 22 ? 19 : 23, weight: 800, fill: '#0F172A' });
    T(b, -318, 34, sp.sub, { size: 15, weight: 700, fill: '#334155', font: FB });
    b.frame = frame; b.col = sp.col;
    return b;
  });

  /* 2. Past Negation Guard: 没 NEVER + 了 ('pasttrap') */
  const pastCmp = zhCompare(d.fg,
    { title: '✗ NEVER 没 + 了 TOGETHER', body: '**我昨天没去了学校。** ✗\n\nCompleted-action **了** clashes with past negative **没**!' },
    { title: '✓ CLEAN PAST NEGATION', body: '**我昨天没去学校。** ✓\nWǒ zuótiān méi qù xuéxiào.\n\nDrop **了** whenever **没(有)** negates a past event!' },
    { w: 740 });
  const pastStamp = zhStamp(d.fg, 'NO 没 + 了!', '#EF4444');

  /* 3. Warm Get-Well-Soon Card ('reply') */
  const cardG = G(d.fg);
  E('rect', { x: -350, y: -222, width: 700, height: 444, rx: 24, fill: '#FFF7ED', stroke: '#EA580C', 'stroke-width': 5 }, cardG);
  E('rect', { x: -330, y: -202, width: 660, height: 54, rx: 12, fill: '#C2410C' }, cardG);
  T(cardG, 0, -166, 'REPLYING TO A SICK FRIEND · GET WELL SOON!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(cardG, 0, -96, '听到你生病了，我很难过。', { size: 32, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(cardG, 0, -58, 'Tīngdào nǐ shēngbìng le, wǒ hěn nánguò. (Sorry to hear you’re ill.)', { size: 18, weight: 700, anchor: 'middle', fill: '#475569', font: FB });

  T(cardG, 0, -4, '你要按时吃药，好好休息！', { size: 30, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(cardG, 0, 32, 'Take your medicine on time and rest well!', { size: 18, weight: 700, anchor: 'middle', fill: '#475569', font: FB });

  const wishBox = G(cardG); tr(wishBox, 0, 126);
  E('rect', { x: -306, y: -56, width: 612, height: 112, rx: 18, fill: '#14532D', stroke: ZH.gold, 'stroke-width': 4 }, wishBox);
  T(wishBox, 0, -6, '祝你早日康复！', { size: 46, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(wishBox, 0, 36, 'Zhù nǐ zǎorì kāngfù!  —  Wishing you a speedy recovery!', { size: 20, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  /* 4. Worked Top-Grade Email Upgrade ('upgrade') */
  const upCard = zhCard(d.fg,
    '**WORKED TOP-GRADE UPGRADE — TEACHER LI**\n**李老师，您好！因为我今天感冒了，头很疼，**\n**所以我不能去学校上课，想向您请一天病假。**\nLǐ lǎoshī, nín hǎo! Yīnwèi wǒ jīntiān gǎnmào le, tóu hěn téng,\nsuǒyǐ wǒ bù néng qù xuéxiào shàngkè, xiǎng xiàng nín qǐng yì tiān bìngjià.',
    { w: 725, size: 22, tab: 'IGCSE TOP-GRADE UPGRADE', tabCol: '#0F766E', stroke: ZH.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('part2') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('part3') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('part4') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('pasttrap') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('reply') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('upgrade') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(noteG, at('nin') + 0.06, end('part4') + 0.2, 778, 385);
  d.pop(pastCmp, at('pasttrap') + 0.06, end('pasttrap') + 0.2, 775, 335);
  d.pop(cardG, at('reply') + 0.06, end('reply') + 0.2, 775, 385);
  d.pop(upCard, at('upgrade') + 0.06, end('upgrade') + 0.25, 778, 370);

  const ids = ['nin', 'part2', 'part3', 'part4'];
  return t => {
    d.upd(t);
    boxes.forEach((b, i) => {
      const shown = P(t, at(ids[i]) + 0.08, 0.28, pop);
      const isCur = t >= at(ids[i]) - 0.05 && (i === 3 ? t <= end('part4') + 0.2 : t < at(ids[i + 1]) - 0.05);
      op(b, shown * (isCur ? 1 : 0.72));
      attr(b.frame, 'stroke-width', isCur ? 5 : 2.5);
    });

    const stOn = t >= mid('pasttrap', 0.42) && t <= end('pasttrap') + 0.2;
    op(pastStamp, stOn ? 1 : 0);
    if (stOn) { tr(pastStamp, 775, 575, 0.9); pastStamp.set(P(t, mid('pasttrap', 0.42), 0.38, linear)); }

    op(wishBox, P(t, mid('reply', 0.48), 0.32, pop));
  };
});
