/* Scene 5: Putting a full self-introduction together (selfintro).
   Showpieces: Choppy Version 1 vs Fluent Version 2 comparison, Pronoun Diet (topic-prominent),
   5-Part 80-Character Blueprint Flow across pillars1 + pillars2,
   4 Connector Upgrade tiles (可是/但是, 还, 先…然后…, …以后 AFTER the action!),
   and Worked Sentence Upgrade + IGCSE Bullet Checklist. */
scene('selfintro', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('tone'); d.who('bao'); d.who('chloe'); d.who('brush');

  /* 1. Version 1 vs Version 2 Comparison ('compare') */
  const cmp = zhCompare(d.fg,
    { title: 'VERSION 1: CHOPPY (我 ×7!)', body: '**我**叫大卫。**我**十二岁。\n**我**是英国人。**我**住新加坡。\n**我**家有四口人。**我**六点半起床。\n\nAccurate — but robotic!' },
    { title: 'VERSION 2: TOP IGCSE STYLE', body: '**大家好！**我叫大卫，今年十二岁。\n我是英国人，**可是**现在**跟家人一起**住在新加坡…\n我们还养了一只可爱的小狗。\n**认识大家我很高兴！**' },
    { w: 740 });

  /* 2. Pronoun Diet ('diet') */
  const dietCard = zhCard(d.fg,
    '**THE PRONOUN DIET (TOPIC-PROMINENT)**\nOnce you establish **我** (I) as the topic,\nlisteners carry it across commas until\na new subject (**我家 / 哥哥**) enters!\n\nRule: If **3 clauses** in a row start with **我**,\nmerge two with a comma or **先…然后…**!',
    { w: 680, size: 26, tab: 'SOUND NATURALLY FLUENT', tabCol: '#0F766E', stroke: ZH.jade, boldFill: '#FFE45C' });

  /* 3 & 4. Showpiece: 5-Part 80-Character Blueprint Flow ('pillars1' + 'pillars2') */
  const flowG = G(d.fg);
  E('rect', { x: -362, y: -240, width: 724, height: 480, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, flowG);
  T(flowG, 0, -194, '5-PART 80-CHARACTER SELF-INTRO BLUEPRINT (自我介绍)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const pilData = [
    ['1. GREETING & NAME', '大家好！我姓陈，叫陈明。', 'Hello everyone! Surname Chen, called Chen Ming.', ZH.crimson],
    ['2. PROFILE', '我今年十三岁，是英国人，现在住在新加坡，上八年级。', '13 this year, British, living in Singapore, Year 8.', ZH.gold],
    ['3. FAMILY & PETS', '我家有四口人：爸爸、妈妈、姐姐和我。还养了一只小猫。', '4 people (口 + 、 + 和我) + 1 kitten (养 + 只).', ZH.good],
    ['4. DAILY ROUTINE', '每天早上六点半起床，七点吃早饭，七点半上学，三点半放学。', 'Timed STPV routine across the day (no repeated 我!).', ZH.sky],
    ['5. POLITE SIGN-OFF', '认识你们我很高兴！你呢？', 'Pleased to meet you all! What about you?', ZH.lilac],
  ];
  const pilRows = pilData.map(([hd, hz, en, col], i) => {
    const r = G(flowG); tr(r, 0, -132 + i * 82);
    E('rect', { x: -332, y: -34, width: 664, height: 70, rx: 12, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -314, -10, hd, { size: 15, weight: 800, fill: col, font: FB });
    T(r, -148, -8, hz, { size: hz.length > 24 ? 17 : 18.5, weight: 800, fill: '#FFFFFF' });
    T(r, -314, 21, en, { size: 16, weight: 600, fill: '#CBD5E1', font: FB });
    return r;
  });

  /* 5. Four Connector Upgrades ('connectors') */
  const conG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.lilac, 'stroke-width': 4 }, conG);
  T(conG, 0, -184, '4 EASY CONNECTOR UPGRADES', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cTiles = [
    [-165, -72, '可是 / 但是', 'kěshì / dànshì (but)', '我是英国人，可是我住在新加坡。', ZH.sky],
    [165,  -72, '还', 'hái (also — before verb)', '我家还养了一只小狗。', ZH.gold],
    [-165,  88, '先…然后…', 'xiān… ránhòu… (first… then)', '先刷牙洗脸，然后吃早饭。', ZH.good],
    [165,   88, '…以后', '…yǐhòu (AFTER the action!)', '放学以后 ✓  (NEVER 以后放学 ✗!)', ZH.crimson],
  ].map(([x, y, hz, py, ex, col]) => {
    const g = G(conG); tr(g, x, y);
    E('rect', { x: -156, y: -66, width: 312, height: 138, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -24, hz, { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 8, py, { size: 17, weight: 700, anchor: 'middle', fill: col, font: FB });
    T(g, 0, 44, ex, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return g;
  });

  /* 6. Worked Upgrade + IGCSE Bullet Check ('upgrade') */
  const upgG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, upgG);
  T(upgG, 0, -182, 'WORKED UPGRADE & IGCSE BULLET CHECK', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -324, y: -146, width: 648, height: 96, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#F87171', 'stroke-width': 2.5 }, upgG);
  T(upgG, -300, -112, 'BEFORE (repeats 我 & 下午):', { size: 18, weight: 800, fill: '#FCA5A5', font: FB });
  T(upgG, 0, -74, '我下午三点半放学。我下午四点一刻回家做作业。', { size: 23, weight: 700, anchor: 'middle', fill: '#FECDD3' });
  E('rect', { x: -324, y: -30, width: 648, height: 120, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: ZH.good, 'stroke-width': 3.5 }, upgG);
  T(upgG, -300, 4, 'AFTER (smooth 放学以后 bridge):', { size: 18, weight: 800, fill: '#56D69B', font: FB });
  T(upgG, 0, 44, '下午三点半**放学以后**，我四点一刻回家做作业。', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(upgG, 0, 74, '(Or: 我下午三点半放学，四点一刻回家做作业。)', { size: 19, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  // Bullet check bar
  E('rect', { x: -324, y: 112, width: 648, height: 84, rx: 14, fill: 'rgba(245,183,49,0.15)', stroke: ZH.gold, 'stroke-width': 2.5 }, upgG);
  T(upgG, 0, 146, 'IGCSE BULLET TICK-OFF FOR FULL COMMUNICATION MARKS:', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(upgG, 0, 178, '✓ Name   ✓ Age & Grade   ✓ Home   ✓ Family & Pets   ✓ Routine', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('diet') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('pillars1') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('pillars2') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('connectors') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('upgrade') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(cmp, at('compare') + 0.06, end('compare') + 0.2, 775, 375);
  d.pop(dietCard, at('diet') + 0.06, end('diet') + 0.2, 780, 365);
  d.pop(conG, at('connectors') + 0.06, end('connectors') + 0.2, 775, 385);
  d.pop(upgG, at('upgrade') + 0.06, end('upgrade') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    const flVis = win(t, at('pillars1') - 0.05, end('pillars2') + 0.22, 0.22);
    op(flowG, flVis);
    if (flVis > 0) {
      tr(flowG, 775, 385, 0.97);
      op(pilRows[0], P(t, mid('pillars1', 0.08), 0.25, pop));
      op(pilRows[1], P(t, mid('pillars1', 0.34), 0.25, pop));
      op(pilRows[2], P(t, mid('pillars1', 0.62), 0.25, pop));
      op(pilRows[3], P(t, mid('pillars2', 0.08), 0.25, pop));
      op(pilRows[4], P(t, mid('pillars2', 0.56), 0.25, pop));
    }
    cTiles.forEach((c, i) => op(c, P(t, mid('connectors', 0.08 + i * 0.18), 0.24, pop)));
  };
});
