/* Scene 4: Inviting friends & arranging to meet — 跟…一起, 怎么样？ (invitations).
   Showpiece 1: Custom Animated `Subject + (Time) + 打算 + 跟 + Person + 一起 + Verb` Sentence Strip.
   Showpiece 2: Custom Animated Singapore Weekend Invite Chat-Bubbles (3-step WhatsApp/WeChat thread),
   NO 怎么样吗! stamp, Separable 见面 location lock, Green Accept-Warmly bubbles,
   and Coral Decline-Politely (面子 face-saving) bubbles! */
scene('invitations', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('chloe'); d.who('bao'); d.who('tone'); d.who('brush');

  /* 1. SHOWPIECE 1: Subject + Time/打算 + 跟…一起 + Verb Sentence Strip ('strip') */
  const stripG = G(d.fg);
  E('rect', { x: -362, y: -236, width: 724, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, stripG);
  T(stripG, 0, -190, 'COMPANION SENTENCE STRIP:  跟 + PERSON + 一起 + VERB', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Broken English-order bar at top
  E('rect', { x: -332, y: -158, width: 664, height: 68, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, stripG);
  T(stripG, 0, -124, '✗ 我打算去乌节路跟我的朋友。', { size: 25, weight: 800, anchor: 'middle', fill: '#FECDD3' });
  T(stripG, 0, -98, '(English order crashes — move 跟我的朋友一起 BEFORE 去乌节路!)', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Glowing 5-slot strip
  const sBoxes = [
    [-276, 86,  'SUBJ', '我', 'Wǒ', ZH.sky],
    [-174, 102, 'PLAN', '打算', 'dǎsuàn', ZH.gold],
    [-36,  156, 'WITH + PERSON', '跟我的朋友', 'gēn wǒ de péngyou', ZH.crimson],
    [108,  112, 'TOGETHER', '一起', 'yìqǐ', ZH.jade],
    [252,  154, 'VERB PHRASE', '去乌节路', 'qù Wūjiélù', ZH.good],
  ].map(([cx, w, role, hz, py, col]) => {
    const cg = G(stripG); tr(cg, cx, 12);
    E('rect', { x: -w / 2, y: -68, width: w, height: 138, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3.5 }, cg);
    T(cg, 0, -40, role, { size: 13, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(cg, 0, 8, hz, { size: hz.length > 4 ? 22 : (hz.length > 3 ? 25 : 30), weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(cg, 0, 46, py, { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return cg;
  });

  E('rect', { x: -332, y: 106, width: 664, height: 100, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ZH.good, 'stroke-width': 2.5 }, stripG);
  T(stripG, 0, 144, '✓ **我打算跟我的朋友一起去乌节路。**', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(stripG, 0, 180, 'Notice: **打算** stands BEFORE **跟…一起** (这个星期六我打算跟美美一起去看电影)', { size: 15, weight: 700, anchor: 'middle', fill: '#BBF7D0', boldFill: '#56D69B', font: FB });

  /* 2. Practising the Companion Strip ('worked') */
  const wkG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, wkG);
  T(wkG, 0, -184, 'PRACTISING  跟 / 和 … 一起 + VERB', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wEx = [
    ['我常常**跟朋友一起**打篮球。', 'Wǒ chángcháng gēn péngyou yìqǐ dǎ lánqiú. (play basketball with friends)', ZH.sky],
    ['星期天妈妈**和爸爸一起**去超市买东西。', 'Xīngqītiān māma hé bàba yìqǐ qù chāoshì mǎi dōngxi. (Mum & Dad shop)', ZH.gold],
    ['这个星期天我打算**跟家人一起**去海边。', 'Zhège xīngqītiān wǒ dǎsuàn gēn jiārén yìqǐ qù hǎibiān. (beach with family!)', ZH.good],
  ].map(([hz, note, col], i) => {
    const r = G(wkG); tr(r, 0, -92 + i * 116);
    E('rect', { x: -326, y: -46, width: 652, height: 94, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, r);
    T(r, 0, -6, hz, { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 0, 28, note, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return r;
  });

  /* Helper: Chat Bubble Phone Frame */
  const mkPhone = (title, sub, borderCol) => {
    const g = G(d.fg);
    E('rect', { x: -350, y: -242, width: 700, height: 484, rx: 28, fill: '#0F172A', stroke: borderCol || ZH.jade, 'stroke-width': 5 }, g);
    E('rect', { x: -336, y: -228, width: 672, height: 54, rx: 16, fill: '#0F766E' }, g);
    T(g, -310, -193, title, { size: 22, weight: 800, fill: '#FFFFFF' });
    T(g, 310, -193, sub, { size: 17, weight: 700, anchor: 'end', fill: '#A7F3D0', font: FB });
    E('rect', { x: -336, y: -166, width: 672, height: 394, rx: 14, fill: '#1E293B' }, g);
    return g;
  };

  /* 3. SHOWPIECE 2: Weekend Invite Chat-Bubbles Steps 1 & 2 ('step12') */
  const chat12 = mkPhone('3-STEP POLITE INVITATION CHAT', 'WeChat / WhatsApp', ZH.gold);
  // Outgoing bubble 1 (right aligned)
  const cb1 = G(chat12); tr(cb1, 30, -96);
  E('rect', { x: -290, y: -52, width: 580, height: 108, rx: 18, fill: '#065F46', stroke: '#34D399', 'stroke-width': 3 }, cb1);
  T(cb1, -268, -22, 'STEP 1 · CHECK AVAILABILITY (4th-tone kòng!)', { size: 15, weight: 800, fill: '#FFE45C', font: FB });
  T(cb1, -268, 12, '你这个星期六下午**有空吗**？', { size: 28, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(cb1, -268, 42, 'Nǐ zhège xīngqīliù xiàwǔ yǒu kòng ma?  (Are you free Sat afternoon?)', { size: 16, weight: 700, fill: '#D1FAE5', font: FB });

  // Outgoing bubble 2 (right aligned)
  const cb2 = G(chat12); tr(cb2, 30, 52);
  E('rect', { x: -290, y: -62, width: 580, height: 126, rx: 18, fill: '#1E3A8A', stroke: '#60A5FA', 'stroke-width': 3 }, cb2);
  T(cb2, -268, -32, 'STEP 2 · SUGGEST + POLITE TAG QUESTION (好吗 / 怎么样)', { size: 15, weight: 800, fill: '#FFE45C', font: FB });
  T(cb2, -268, 4, '我们一起去乌节路逛街，**好吗**？', { size: 25, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(cb2, -268, 38, '我们一起去看电影，**怎么样**？  (zěnmeyàng?)', { size: 24, weight: 800, fill: '#E0F2FE', boldFill: '#56D69B' });

  // Tag question tip pill at bottom
  E('rect', { x: -316, y: 146, width: 632, height: 58, rx: 12, fill: '#0F172A', stroke: ZH.gold, 'stroke-width': 2 }, chat12);
  T(chat12, 0, 182, 'Tag question = polite ending handing the choice to your friend!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 4. NO 怎么样吗! Guard ('maerror') */
  const maCmp = zhCompare(d.fg,
    { title: '✗ DOUBLE QUESTION TRAP', body: '**我们一起去圣淘沙，怎么样吗？** ✗\n\n**怎么样** is ALREADY a question!\nNEVER attach **吗** after it!' },
    { title: '✓ PICK ONE CLEAN TAG', body: '**我们一起去圣淘沙，怎么样？** ✓\n(How about it?)\n\nOR  **我们一起去圣淘沙，好吗？** ✓\n(OK?)' },
    { w: 730 });
  const maStamp = zhStamp(d.fg, 'NO 怎么样吗!', '#EF4444');

  /* 5. Step 3: Meeting Time & Spot + Separable 见面 ('meet') */
  const chat3 = mkPhone('STEP 3 · FIX TIME & MEETING SPOT', 'Separable 见面', ZH.sky);
  const cb3 = G(chat3); tr(cb3, 24, -76);
  E('rect', { x: -304, y: -62, width: 608, height: 126, rx: 18, fill: '#065F46', stroke: '#34D399', 'stroke-width': 3 }, cb3);
  T(cb3, -280, -30, 'TIME + PLACE STRICTLY BEFORE 见面 (jiànmiàn)!', { size: 16, weight: 800, fill: '#FFE45C', font: FB });
  T(cb3, -280, 10, '我们下午两点**在地铁站门口见面**吧！', { size: 26, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(cb3, -280, 44, 'Let’s meet at the MRT station entrance at 2:00 pm!', { size: 18, weight: 700, fill: '#D1FAE5', font: FB });

  // Separable 见面 guard box
  E('rect', { x: -316, y: 18, width: 632, height: 184, rx: 16, fill: '#0F172A', stroke: ZH.gold, 'stroke-width': 3 }, chat3);
  T(chat3, 0, 56, 'THE  **见面**  LOCATION LOCK (SEPARABLE VERB!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(chat3, 0, 100, '✗ NEVER  **见面朋友**  or  **见面你**!', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#EF4444' });
  T(chat3, 0, 142, '✓ **跟朋友见面**  (meet with friends)', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFFFFF' });
  T(chat3, 0, 180, '✓ **两点在电影院门口见面吧！**  (at the cinema entrance!)', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC', boldFill: '#FFE45C' });

  /* 6. Accepting Warmly Chat-Bubbles ('accept') */
  const accChat = mkPhone('ACCEPTING WARMLY!', 'Friendly Replies', ZH.good);
  const accBubbles = [
    ['太好了！', 'Tài hǎo le! — Brilliant!', -106],
    ['好主意！', 'Hǎo zhǔyi! — Good idea!', -14],
    ['没问题！几点见面？', 'Méi wèntí! Jǐ diǎn jiànmiàn? — No problem! What time?', 78],
    ['不见不散！', 'Bú jiàn bú sàn! — Be there or be square!', 164],
  ].map(([hz, en, y]) => {
    const b = G(accChat); tr(b, -20, y);
    E('rect', { x: -296, y: -36, width: 592, height: 74, rx: 16, fill: '#14532D', stroke: '#4ADE80', 'stroke-width': 3 }, b);
    T(b, -274, -4, hz, { size: 26, weight: 800, fill: '#FFE45C' });
    T(b, -274, 24, en, { size: 17, weight: 700, fill: '#DCFCE7', font: FB });
    return b;
  });

  /* 7. Declining Politely & Saving Face 面子 ('decline') */
  const decChat = mkPhone('DECLINING POLITELY (面子)', 'IGCSE Roleplay Gold', ZH.crimson);
  const decBubbles = [
    ['不好意思，我有事。', 'Bù hǎoyìsi, wǒ yǒu shì. — Sorry, I have something on.', -108, '#7F1D1D', '#FCA5A5'],
    ['真不巧，那天我没有空。', 'Zhēn bù qiǎo, nà tiān wǒ méiyǒu kòng. — Bad timing, not free!', -12, '#78350F', '#FDE68A'],
    ['我们改天再去吧！', 'Wǒmen gǎitiān zài qù ba! — Let’s go another day! (Rain check)', 84, '#1E3A8A', '#93C5FD'],
  ].map(([hz, en, y, bg, bd]) => {
    const b = G(decChat); tr(b, -20, y);
    E('rect', { x: -296, y: -38, width: 592, height: 78, rx: 16, fill: bg, stroke: bd, 'stroke-width': 3 }, b);
    T(b, -274, -4, hz, { size: 25, weight: 800, fill: '#FFFFFF' });
    T(b, -274, 26, en, { size: 17, weight: 700, fill: bd, font: FB });
    return b;
  });
  E('rect', { x: -316, y: 150, width: 632, height: 56, rx: 12, fill: 'rgba(239,68,68,0.2)', stroke: '#EF4444', 'stroke-width': 2.5 }, decChat);
  T(decChat, 0, 185, '✗ NEVER blurt blunt “不去!” — protect 面子 (miànzi, face)!', { size: 19, weight: 800, anchor: 'middle', fill: '#FECDD3', font: FB });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('step12') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('maerror') - 0.05, { conf: 'tone', cast: { tone: { x: 250, y: 445, s: 1.04, mood: 'shock', sweat: 1 } } })
    .shot(at('meet') - 0.05, { set: 'room', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('accept') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('decline') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(stripG, at('strip') + 0.06, end('strip') + 0.2, 775, 385);
  d.pop(wkG, at('worked') + 0.06, end('worked') + 0.2, 775, 385);
  d.pop(chat12, at('step12') + 0.06, end('step12') + 0.2, 775, 390);
  d.pop(maCmp, at('maerror') + 0.06, end('maerror') + 0.2, 780, 340);
  d.pop(chat3, at('meet') + 0.06, end('meet') + 0.2, 775, 390);
  d.pop(accChat, at('accept') + 0.06, end('accept') + 0.2, 775, 390);
  d.pop(decChat, at('decline') + 0.06, end('decline') + 0.25, 775, 390);

  return t => {
    d.upd(t);
    sBoxes.forEach((b, i) => op(b, P(t, mid('strip', 0.14 + i * 0.11), 0.24, pop)));
    wEx.forEach((r, i) => op(r, P(t, mid('worked', 0.06 + i * 0.26), 0.26, pop)));
    op(cb1, P(t, mid('step12', 0.10), 0.28, pop));
    op(cb2, P(t, mid('step12', 0.44), 0.28, pop));
    const stOn = t >= mid('maerror', 0.40) && t <= end('maerror') + 0.2;
    op(maStamp, stOn ? 1 : 0);
    if (stOn) { tr(maStamp, 780, 565, 0.88); maStamp.set(P(t, mid('maerror', 0.40), 0.38, linear)); }
    op(cb3, P(t, mid('meet', 0.12), 0.28, pop));
    accBubbles.forEach((b, i) => op(b, P(t, mid('accept', 0.08 + i * 0.20), 0.24, pop)));
    decBubbles.forEach((b, i) => op(b, P(t, mid('decline', 0.10 + i * 0.24), 0.25, pop)));
  };
});
