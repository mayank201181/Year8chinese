/* Scene 4: 会 vs 能 vs 可以 & Verb + 得 (modals).
   Showpieces: Custom SVG 3-Door Modal Diagram (Brain 会 / Body-Today 能 / Boss-Rules 可以),
   Joseph Schooling Fever Test Card, Degree Complement intro (弟弟跑得很快),
   Verb-Hugger 得 Rule Card (Verb-Echo vs Front Object), Xiaoming Worked Combo,
   and playful 得 polyphone (de vs děi) spotlight. */
scene('modals', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('laoshi'); d.who('tone'); d.who('bao'); d.who('brush');

  /* 1. Three English "Cans" Discovery ('threecans') */
  const canG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, canG);
  T(canG, 0, -180, 'WHY DOES ENGLISH “CAN” SPLIT INTO 3 VERBS?', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(canG, 0, -146, 'Modal verbs = helper verbs placed before an action!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const cRows = [
    ['1. “I CAN swim.”', 'Learned skill (know how)', '→  会 (huì)', ZH.good],
    ['2. “My leg hurts, I CAN’T swim.”', 'Circumstance today', '→  能 (néng)', ZH.gold],
    ['3. “CAN I take photos here?”', 'Asking permission / rules', '→  可以 (kěyǐ)', ZH.sky],
  ].map(([en, why, zh, col], i) => {
    const r = G(canG); tr(r, 0, -76 + i * 102);
    E('rect', { x: -322, y: -38, width: 644, height: 80, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -300, -6, en, { size: 22, weight: 800, fill: '#FFFFFF' });
    T(r, -300, 24, why, { size: 17, weight: 700, fill: '#CBD5E1', font: FB });
    T(r, 300, 10, zh, { size: 26, weight: 800, anchor: 'end', fill: col });
    return r;
  });

  /* 2. Showpiece: Custom SVG 3-Door Modal Diagram (会 vs 能 vs 可以) ('doors') */
  const doorG = G(d.fg);
  E('rect', { x: -362, y: -242, width: 724, height: 484, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, doorG);
  T(doorG, 0, -196, 'THE 3-B MODAL DOORS: 会 · 能 · 可以', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const doorsData = [
    { x: -228, col: ZH.good, fill: 'rgba(34,197,94,0.16)', badge: 'DOOR 1 · BRAIN', hz: '会', py: 'huì',
      sub: 'Learned skill', ex1: '我会游泳', ex2: '会弹钢琴，不会拉小提琴', neg: 'Neg: 不会 (bú huì)' },
    { x: 0,    col: ZH.gold, fill: 'rgba(245,183,49,0.16)', badge: 'DOOR 2 · BODY', hz: '能', py: 'néng',
      sub: 'Health / schedule', ex1: '下雨了，', ex2: '不能去踢足球', neg: 'Neg: 不能 (bù néng)' },
    { x: 228,  col: ZH.sky,  fill: 'rgba(90,180,224,0.16)', badge: 'DOOR 3 · BOSS', hz: '可以', py: 'kěyǐ',
      sub: 'Rules / permission', ex1: '老师，这里', ex2: '可以拍照吗？', neg: 'Neg: 不可以' },
  ];
  const doorPanels = doorsData.map(dd => {
    const g = G(doorG); tr(g, dd.x, 22);
    // Arch-top door frame
    E('path', { d: 'M-104,190 L-104,-108 A104,76 0 0,1 104,-108 L104,190 Z', fill: dd.fill, stroke: dd.col, 'stroke-width': 4 }, g);
    // Inner glowing doorway border
    E('path', { d: 'M-90,178 L-90,-102 A90,62 0 0,1 90,-102 L90,178 Z', fill: '#141E36', stroke: dd.col, 'stroke-width': 2, opacity: 0.9 }, g);
    // Doorknob
    E('circle', { cx: 74, cy: 36, r: 7, fill: dd.col }, g);
    // Top badge
    T(g, 0, -124, dd.badge, { size: 16, weight: 800, anchor: 'middle', fill: dd.col, font: FB });
    // Giant Hanzi
    T(g, 0, -48, dd.hz, { size: dd.hz.length > 1 ? 46 : 60, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, -10, dd.py, { size: 22, weight: 800, anchor: 'middle', fill: dd.col, font: FB });
    T(g, 0, 22, dd.sub, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    E('line', { x1: -72, y1: 42, x2: 72, y2: 42, stroke: dd.col, 'stroke-width': 2, opacity: 0.5 }, g);
    T(g, 0, 74, dd.ex1, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 102, dd.ex2, { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 0, 152, dd.neg, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  });

  /* 3. Joseph Schooling Fever Test ('schooling') */
  const schG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, schG);
  T(schG, 0, -176, 'THE JOSEPH SCHOOLING FEVER TEST', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(schG, 0, -140, 'Olympic swimmer Joseph Schooling catches a fever today!', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Wrong box
  E('rect', { x: -322, y: -104, width: 644, height: 102, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, schG);
  T(schG, -296, -64, '✗ 我今天发烧了，所以不会去游泳。', { size: 26, weight: 800, fill: '#FECDD3' });
  T(schG, -296, -24, 'Wrong! 不会 means he FORGOT how to swim!', { size: 19, weight: 700, fill: '#FCA5A5', font: FB });
  tr(cross(schG, 20, '#EF4444'), 284, -52);
  // Right box
  const schRight = G(schG); tr(schRight, 0, 92);
  E('rect', { x: -322, y: -64, width: 644, height: 136, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: ZH.good, 'stroke-width': 3.5 }, schRight);
  T(schRight, -296, -24, '✓ 他会游泳，但是今天发烧不能去游泳！', { size: 24, weight: 800, fill: '#FFFFFF' });
  T(schRight, -296, 14, 'Brain skill stays (会游泳) · Fever blocks today (不能去)!', { size: 18, weight: 700, fill: '#BBF7D0', font: FB });
  T(schRight, -296, 46, 'Ask: Did they forget the skill (会) or is today blocked (能)?', { size: 17, weight: 700, fill: '#FFE45C', font: FB });
  tr(tick(schRight, 16, '#22C55E'), 288, -26);

  /* 4. Degree Complement Intro ('deintro') */
  const deCard = zhHanziCard(d.fg, '弟弟跑得很快。', 'Dìdi pǎo de hěn kuài.', 'Verb + 得 (neutral de) + Adjective  →  Little brother runs very fast!', { w: 700, h: 255, hanziSize: 48, pinyinSize: 28, enSize: 21, tab: 'COMPLEMENT OF DEGREE (得 de)', tabCol: '#7C3AED', stroke: ZH.lilac });

  /* 5. Showpiece 2: Verb-Hugger 得 Rule Card ('detrap') */
  const dtG = G(d.fg);
  E('rect', { x: -358, y: -235, width: 716, height: 470, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.crimson, 'stroke-width': 4 }, dtG);
  T(dtG, 0, -188, 'VERB-HUGGER RULE: 得 (de) MUST TOUCH A VERB!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dtG, 0, -154, 'A Mandarin verb holds ONE right-hand attachment: object OR 得, NEVER both!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Illegal examples with animated strikethrough
  E('rect', { x: -324, y: -124, width: 648, height: 96, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, dtG);
  T(dtG, 0, -84, '✗ 他打篮球得很好     ·     ✗ 姐姐弹钢琴得非常好', { size: 24, weight: 800, anchor: 'middle', fill: '#FECDD3' });
  T(dtG, 0, -46, 'NEVER stick 得 directly after a noun (篮球 / 钢琴)!', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const badStrike = strike(dtG, -295, -92, 295, '#EF4444');

  // Fix 1: Verb-Echo
  const f1 = G(dtG); tr(f1, 0, 36);
  E('rect', { x: -324, y: -44, width: 648, height: 90, rx: 14, fill: 'rgba(86,214,155,0.15)', stroke: ZH.good, 'stroke-width': 3 }, f1);
  T(f1, -300, -10, '✓ FIX 1 · VERB-ECHO (Repeat the verb!):', { size: 18, weight: 800, fill: '#56D69B', font: FB });
  T(f1, -300, 26, '**姐姐弹钢琴弹得非常好。**   ·   **他打篮球打得很好。**', { size: 23, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });

  // Fix 2: Front Object
  const f2 = G(dtG); tr(f2, 0, 152);
  E('rect', { x: -324, y: -44, width: 648, height: 90, rx: 14, fill: 'rgba(90,180,224,0.15)', stroke: ZH.sky, 'stroke-width': 3 }, f2);
  T(f2, -300, -10, '✓ FIX 2 · FRONT THE OBJECT (Object before verb!):', { size: 18, weight: 800, fill: '#7DD3FC', font: FB });
  T(f2, -300, 26, '**姐姐钢琴弹得非常好。**   ·   **他篮球打得很好。**', { size: 23, weight: 800, fill: '#FFFFFF', boldFill: '#7DD3FC' });

  /* 6. Worked Combo: Xiaoming ('worked') */
  const wkCard = zhCard(d.fg,
    '**WORKED COMBO — ALL THREE RULES IN ONE!**\n**小明会打篮球，而且打得很好，\n但是今天他发烧了，不能去。**\nXiǎomíng huì dǎ lánqiú, érqiě dǎ de hěn hǎo,\ndànshì jīntiān tā fāshāo le, bù néng qù.\n**会** (skill)  ·  **打得很好** (degree)  ·  **不能去** (fever!)',
    { w: 710, size: 23, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ZH.good, boldFill: '#FFE45C' });

  /* 7. Bonus 得 Polyphone ('bonus') */
  const bonG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, bonG);
  T(bonG, 0, -166, 'BONUS POLYPHONE SPOTLIGHT: 得 (de vs děi)!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -124, width: 644, height: 96, rx: 14, fill: '#1C2A4A', stroke: ZH.gold, 'stroke-width': 3 }, bonG);
  T(bonG, 0, -76, '要想篮球打**得**好，你**得**每天练习！', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(bonG, 0, -40, '“To play basketball well, you must practise every day!”', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -322, y: -4, width: 306, height: 180, rx: 16, fill: 'rgba(46,196,182,0.16)', stroke: ZH.jade, 'stroke-width': 3 }, bonG);
  T(bonG, -169, 44, '1st 得 = de (neutral)', { size: 22, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(bonG, -169, 92, '**打得好** (dǎ de hǎo)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(bonG, -169, 134, 'Degree complement (“play well”)', { size: 17, weight: 700, anchor: 'middle', fill: '#CCFBF1', font: FB });

  E('rect', { x: 16, y: -4, width: 306, height: 180, rx: 16, fill: 'rgba(232,93,117,0.16)', stroke: ZH.crimson, 'stroke-width': 3 }, bonG);
  T(bonG, 169, 44, '2nd 得 = děi (3rd tone)', { size: 22, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(bonG, 169, 92, '**你得练习** (nǐ děi liànxí)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(bonG, 169, 134, 'Modal “must / have to”!', { size: 17, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });

  /* Shots */
  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('doors') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('schooling') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('deintro') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('detrap') - 0.05, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'annoyed' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('bonus') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'smug' } } });

  d.pop(canG, at('threecans') + 0.06, end('threecans') + 0.2, 775, 385);
  d.pop(doorG, at('doors') + 0.06, end('doors') + 0.2, 775, 385);
  d.pop(schG, at('schooling') + 0.06, end('schooling') + 0.2, 775, 385);
  d.pop(deCard, at('deintro') + 0.06, end('deintro') + 0.2, 775, 365);
  d.pop(dtG, at('detrap') + 0.06, end('detrap') + 0.2, 780, 385);
  d.pop(wkCard, at('worked') + 0.06, end('worked') + 0.2, 775, 365);
  d.pop(bonG, at('bonus') + 0.06, end('bonus') + 0.25, 780, 380);

  return t => {
    d.upd(t);
    cRows.forEach((r, i) => op(r, P(t, mid('threecans', 0.08 + i * 0.22), 0.26, pop)));
    doorPanels.forEach((p, i) => op(p, P(t, mid('doors', 0.06 + i * 0.28), 0.30, pop)));
    op(schRight, P(t, mid('schooling', 0.45), 0.30, pop));

    badStrike.set(P(t, mid('detrap', 0.26), 0.35, easeOut));
    op(f1, P(t, mid('detrap', 0.50), 0.28, pop));
    op(f2, P(t, mid('detrap', 0.72), 0.28, pop));
  };
});
