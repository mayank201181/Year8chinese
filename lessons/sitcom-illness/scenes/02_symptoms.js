/* Scene 2: Symptoms & illnesses: 头疼, 发烧, 感冒 (symptoms).
   Showpieces:
   1. Asking What's Wrong card (你怎么了？ / 你哪里不舒服？)
   2. Drop-the-有 Comparison + giant slamming DROP 有! Stamp
   3. Body-Part Ache Builder (zhPattern) + 4 ache examples + 有点儿 placement trap
   4. Animated Fever Thermometer (rising to 38.5°C / 三十八度五!) alongside 6 direct illness verbs
   5. Allergy Frame (A + 对 + B + 过敏), Sickness Radical 疒 X-Ray (vs 冬/冷), and Xiaoming Worked Example. */
scene('symptoms', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('laoshi'); d.who('tone'); d.who('brush'); d.who('bao'); d.who('chloe');

  /* 1. Asking What Is Wrong ('ask') */
  const askG = G(d.fg);
  const a1 = zhHanziCard(askG, '你怎么了？', 'Nǐ zěnme le?', 'What’s the matter with you?  (Everyday question)', { w: 700, h: 190, hanziSize: 46, pinyinSize: 25, enSize: 22, tab: 'ASKING WHAT IS WRONG', tabCol: '#0F766E', stroke: ZH.sky });
  tr(a1, 0, -112);
  const a2 = zhHanziCard(askG, '你哪里不舒服？', 'Nǐ nǎlǐ bù shūfu?', 'Where do you feel unwell?  (Polite doctor’s question · 脸色不好 = pale)', { w: 700, h: 195, hanziSize: 44, pinyinSize: 25, enSize: 20, stroke: ZH.gold });
  tr(a2, 0, 114);

  /* 2. Drop the 有! Comparison + Stamp ('noyou') */
  const youCmp = zhCompare(d.fg,
    { title: '✗ ENGLISH "HAVE A..." TRAP', body: '**我有头疼。** ✗\n**我有感冒，也有发烧。** ✗\n\nMandarin does NOT "own" illnesses with **有**!' },
    { title: '✓ SYMPTOMS ARE VERBS!', body: '**我头疼，也发烧了。** ✓\nWǒ tóuténg, yě fāshāo le.\n\n**我感冒了。** ✓\n(Direct verb + **了**, ZERO **有**!)' },
    { w: 740 });
  const dropStamp = zhStamp(d.fg, 'DROP 有!', '#EF4444');

  /* 3. Pattern 1: Body-Part Ache Builder ('ache') */
  const acheG = G(d.fg);
  const achePat = zhPattern(acheG, 'PATTERN 1 · BODY-PART ACHE FORMULA', [
    { role: 'SUBJECT', hanzi: '我', pinyin: 'Wǒ', col: ZH.sky },
    { role: 'BODY PART', hanzi: '嗓子', pinyin: 'sǎngzi', col: ZH.gold },
    { role: 'DEGREE', hanzi: '有点儿', pinyin: 'yǒudiǎnr', size: 24, col: ZH.lilac },
    { role: 'ACHE VERB', hanzi: '疼 / 痛', pinyin: 'téng / tòng', size: 24, col: ZH.crimson },
  ], { w: 720 });
  tr(achePat, 0, -124);

  const acheEx = [
    ['我头疼。', 'Wǒ tóuténg · headache'],
    ['我肚子很疼。', 'Wǒ dùzi hěn téng · bad tummy ache'],
    ['我嗓子有点儿疼 / 喉咙痛', 'sore throat (喉咙痛 = Singapore!)'],
    ['弟弟牙疼。', 'Dìdi yáténg · toothache'],
  ].map(([hz, en], i) => {
    const cx = i % 2 === 0 ? -176 : 176, cy = 44 + Math.floor(i / 2) * 84;
    const bx = G(acheG); tr(bx, cx, cy);
    E('rect', { x: -168, y: -32, width: 336, height: 68, rx: 14, fill: '#1C2A4A', stroke: ZH.gold, 'stroke-width': 2.6 }, bx);
    T(bx, 0, -2, hz, { size: hz.length > 10 ? 20 : 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(bx, 0, 24, en, { size: 15, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
    return bx;
  });

  /* 4. 有点儿 Placement Trap ('youdianr') */
  const ydCmp = zhCompare(d.fg,
    { title: '✗ ENGLISH END ORDER', body: '**我头疼有点儿。** ✗\n**我累有点儿。** ✗\n\nNEVER stick **有点儿** after the verb or adjective!' },
    { title: '✓ BEFORE VERB / ADJ', body: '**我有点儿头疼。** ✓\n**我有点儿累。** ✓\n**我有点儿不舒服。** ✓\n(**有点儿** = a little, unwelcome!)' },
    { w: 740 });

  /* 5. Showpiece: Animated 38.5°C Fever Thermometer + 6 Illness Verbs ('verbs') */
  const verbG = G(d.fg);
  E('rect', { x: -360, y: -242, width: 720, height: 484, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.crimson, 'stroke-width': 4 }, verbG);
  T(verbG, 0, -196, 'PATTERN 2 · DIRECT ILLNESS VERBS (+ 了, NO 有!)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated fever thermometer on left side of card
  const thBox = G(verbG); tr(thBox, -262, 118);
  const fevTherm = thermometer(thBox, 240, '#EF4444');
  const fevRead = T(verbG, -262, 184, '36.5°C', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(verbG, -262, 212, '三十八度五', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const vTiles = [
    ['生病 shēngbìng', 'fall ill · 我生病了，不能上学', ZH.sky],
    ['感冒 gǎnmào', 'catch a cold · 空调太冷，我感冒了', ZH.jade],
    ['发烧 fāshāo', 'have a fever · 发烧三十八度五 (38.5°C)', '#EF4444'],
    ['咳嗽 késou', 'cough · 爷爷昨天晚上一直咳嗽', ZH.gold],
    ['流鼻涕 liú bítì', 'runny nose · 妹妹一直流鼻涕', ZH.lilac],
    ['打喷嚏 dǎ pēntì', 'sneeze · 早上打了三个喷嚏', '#38BDF8'],
  ].map(([hd, sub, col], i) => {
    const r = G(verbG); tr(r, 82, -138 + i * 62);
    E('rect', { x: -248, y: -25, width: 496, height: 52, rx: 11, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -230, -2, hd, { size: 20, weight: 800, fill: col });
    T(r, -230, 19, sub, { size: 15, weight: 700, fill: '#E2E8F0', font: FB });
    return r;
  });

  /* 6. Allergy Frame ('allergy') */
  const alG = G(d.fg);
  const alPat = zhPattern(alG, 'ALLERGY FRAME · A + 对 + B + 过敏', [
    { role: 'PERSON (A)', hanzi: '我', pinyin: 'Wǒ', col: ZH.sky },
    { role: 'TOWARDS', hanzi: '对', pinyin: 'duì', col: ZH.gold },
    { role: 'ALLERGEN (B)', hanzi: '海鲜 / 花生', pinyin: 'hǎixiān / huāshēng', size: 21, col: ZH.crimson },
    { role: 'ALLERGIC', hanzi: '过敏', pinyin: 'guòmǐn', col: ZH.lilac },
  ], { w: 720 });
  tr(alPat, 0, -76);
  const alSub = zhCard(alG, '**我对海鲜过敏。** (I’m allergic to seafood.)\n**我对花生过敏。** (I’m allergic to peanuts.)', { w: 720, size: 25, stroke: ZH.crimson, boldFill: '#FFE45C' });
  tr(alSub, 0, 118);

  /* 7. Sickness Radical 疒 X-Ray ('radical') */
  const radG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, radG);
  T(radG, 0, -184, 'SICKNESS RADICAL 疒 (bìngzìtóu)', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(radG, 0, -148, 'Picture a sick person resting on a sideways bed with sweat drops!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const radChars = [
    ['病', 'bìng', 'illness / sick'],
    ['疼', 'téng', 'ache (NEVER 冬!)'],
    ['痛', 'tòng', 'pain (喉咙痛)'],
  ].map(([hz, py, en], i) => {
    const c = G(radG); tr(c, -210 + i * 210, -24);
    E('rect', { x: -92, y: -80, width: 184, height: 160, rx: 18, fill: '#1C2A4A', stroke: ZH.crimson, 'stroke-width': 3.5 }, c);
    T(c, 0, -4, hz, { size: 68, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(c, 0, 36, py, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    T(c, 0, 62, en, { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
    return c;
  });

  E('rect', { x: -322, y: 88, width: 644, height: 108, rx: 14, fill: 'rgba(232,93,117,0.16)', stroke: ZH.crimson, 'stroke-width': 2.5 }, radG);
  T(radG, 0, 128, 'SPOT THE ROOF **疒** SO YOU NEVER CONFUSE:', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(radG, 0, 166, '**疼** (téng, ache)  ≠  **冬** (dōng, winter)  ≠  **冷** (lěng, cold)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });

  /* 8. Worked Example: Xiaoming ('worked') */
  const workCard = zhCard(d.fg,
    '**WORKED EXAMPLE — MULTI-SYMPTOM**\n“Xiaoming caught a cold; he has a fever and a sore throat.”\n**小明感冒了，他发烧，还嗓子疼。**\nXiǎomíng gǎnmào le, tā fāshāo, hái sǎngzi téng.\nTummy ache: **我肚子疼。** (Wǒ dùzi téng — ZERO **有**!)',
    { w: 710, size: 24, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ZH.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('noyou') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('ache') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('youdianr') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'annoyed' } } })
    .shot(at('verbs') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('allergy') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('radical') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(askG, at('ask') + 0.06, end('ask') + 0.2, 775, 385);
  d.pop(youCmp, at('noyou') + 0.06, end('noyou') + 0.2, 780, 335);
  d.pop(acheG, at('ache') + 0.06, end('ache') + 0.2, 775, 390);
  d.pop(ydCmp, at('youdianr') + 0.06, end('youdianr') + 0.2, 775, 375);
  d.pop(verbG, at('verbs') + 0.06, end('verbs') + 0.2, 778, 385);
  d.pop(alG, at('allergy') + 0.06, end('allergy') + 0.2, 775, 375);
  d.pop(radG, at('radical') + 0.06, end('radical') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 370);

  return t => {
    d.upd(t);
    const stOn = t >= mid('noyou', 0.42) && t <= end('noyou') + 0.2;
    op(dropStamp, stOn ? 1 : 0);
    if (stOn) { tr(dropStamp, 780, 575, 0.92); dropStamp.set(P(t, mid('noyou', 0.42), 0.38, linear)); }

    acheEx.forEach((bx, i) => op(bx, P(t, mid('ache', 0.14 + i * 0.17), 0.24, pop)));

    // Fever thermometer surging from 36.5°C to 38.5°C during 'verbs'!
    const fp = P(t, at('verbs') + 0.2, Math.max(1.8, end('verbs') - at('verbs') - 1.2), easeOut);
    fevTherm.set(lerp(0.22, 0.86, fp));
    setText(fevRead, lerp(36.5, 38.5, fp).toFixed(1) + '°C');
    vTiles.forEach((r, i) => op(r, P(t, mid('verbs', 0.06 + i * 0.13), 0.22, pop)));

    radChars.forEach((c, i) => op(c, P(t, mid('radical', 0.10 + i * 0.18), 0.26, pop)));
  };
});
