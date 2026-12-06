/* Scene 5: Writing a restaurant & hawker review (review).
   Showpiece: Custom SVG 5-Step IGCSE Restaurant Review Blueprint (5 glowing columns
   ticking off Scene -> Vibe/Service -> Dishes/Taste -> Price/Pay -> Verdict + ★★★★★)!
   Plus Student 1 vs Student 2 comparison, 又…又… twin-adjective booster, and
   worked hawker review upgrade with Three-Pillar Audit. */
scene('review', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('bao'); d.who('chloe'); d.who('brush');

  /* 1. Student 1 vs Student 2 Comparison ('compare') */
  const cmp = zhCompare(d.fg,
    { title: 'STUDENT 1 (BASIC BAND)', body: '星期六我去饭馆。\n我吃鸡饭。鸡饭好吃。\n我喝绿茶。绿茶好喝。\n\nChoppy list — no vibe, no connectors!' },
    { title: 'STUDENT 2 (TOP IGCSE!)', body: '**上个星期六晚上**，我跟家人去**乌节路**的一家中餐馆。**虽然**要排队，**但是环境很干净，服务员很热情**。北京烤鸭、清蒸鱼、酸辣汤**味道好极了！**' },
    { w: 740 });

  /* 2 & 3. Showpiece: 5-Step IGCSE Review Blueprint ('blueprint1' + 'blueprint2') */
  const bpG = G(d.fg);
  E('rect', { x: -362, y: -244, width: 724, height: 488, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, bpG);
  T(bpG, 0, -198, 'IGCSE 餐厅评价五步法 — 5-STAR REVIEW BLUEPRINT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cols = [
    ['1. 场景', 'STPV Scene', ['上个星期天', '东海岸公园', '海鲜餐厅', '庆祝生日'], ZH.crimson],
    ['2. 环境服务', 'Vibe & Staff', ['虽然人很多', '排二十分钟', '又大又干净', '服务员热情'], ZH.gold],
    ['3. 菜肴味道', 'Dishes & Taste', ['清蒸鱼清淡', '炒虾很新鲜', '鸡蛋汤酸甜', '好喝极了!'], ZH.sky],
    ['4. 价格买单', 'Price & Pay', ['一共八十', '新币手机付', '不但美味', '而且不贵'], ZH.lilac],
    ['5. 总结推荐', 'Verdict', ['全家人', '非常满意', '推荐大家', '去试试!'], ZH.good],
  ].map(([hd, sub, lines, col], i) => {
    const cx = -272 + i * 136;
    const g = G(bpG); tr(g, cx, -12);
    const box = E('rect', { x: -62, y: -156, width: 124, height: 282, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -124, hd, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, -98, sub, { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    lines.forEach((ln, k) => T(g, 0, -54 + k * 38, ln, { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF' }));
    const ck = tick(g, 12, col); tr(ck, 0, 102);
    return { g, box, ck };
  });

  // Live bottom banner + 5 golden stars
  E('rect', { x: -340, y: 134, width: 680, height: 92, rx: 14, fill: '#0F172A', stroke: ZH.gold, 'stroke-width': 2.5 }, bpG);
  const bpLine1 = T(bpG, 0, 168, 'Steps 1–3: STPV Scene + 虽然…但是… + Flavours!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bpStars = T(bpG, 0, 208, '★  ★  ★  ★  ★   5-STAR IGCSE MODEL!', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* 4. Twin-Adjective Booster: 又…又… ('youyou') */
  const yyCmp = zhCompare(d.fg,
    { title: '✗ NEVER 是 + 和!', body: '**这里的菜是便宜和好吃。** ✗\n\nNever put **是** before adjectives!\nNever join two adjectives with **和** (nouns only)!' },
    { title: '✓ 又 + Adj1 + 又 + Adj2', body: '**又便宜又好吃** (cheap & tasty) ✓\n**又大又干净** (big & clean) ✓\n**又酸又甜** (sour & sweet) ✓\n**又麻又辣** (numbing & spicy) ✓' },
    { w: 740 });

  /* 5. Worked Upgrade + Three-Pillar Audit ('upgrade') */
  const upG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, upG);
  T(upG, 0, -190, 'WORKED UPGRADE & IGCSE AUDIT', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -152, width: 652, height: 148, rx: 16, fill: '#1C2A4A', stroke: ZH.gold, 'stroke-width': 3 }, upG);
  T(upG, 0, -112, 'Link with 不但…而且… (not only… but also…):', { size: 19, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(upG, 0, -68, '**这个小贩中心非常热闹，**', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5AB4E0' });
  T(upG, 0, -28, '**这里的鸡饭不但好吃，而且很便宜！**', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  E('rect', { x: -326, y: 16, width: 652, height: 64, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ZH.good, 'stroke-width': 2.5 }, upG);
  T(upG, 0, 56, 'Cleanliness: **这家餐厅很干净。** (Zhè jiā cāntīng hěn gānjìng.)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });

  // Four IGCSE Audit pills at bottom
  const auditPills = [
    [-242, '味道 Taste', ZH.crimson],
    [-82, '环境 Vibe', ZH.gold],
    [82, '服务 Service', ZH.sky],
    [242, '推荐 Verdict', ZH.good],
  ].map(([x, txt, col]) => {
    const p = G(upG); tr(p, x, 152);
    E('rect', { x: -74, y: -34, width: 148, height: 68, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, p);
    T(p, 0, 8, txt, { size: 19, weight: 800, anchor: 'middle', fill: col });
    return p;
  });

  /* Shots */
  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('blueprint1') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('blueprint2') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('youyou') - 0.05, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'smug' } } })
    .shot(at('upgrade') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(cmp, at('compare') + 0.06, end('compare') + 0.2, 775, 365);
  d.pop(yyCmp, at('youyou') + 0.06, end('youyou') + 0.2, 780, 365);
  d.pop(upG, at('upgrade') + 0.06, end('upgrade') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    // Blueprint stays up across blueprint1 + blueprint2
    const bpVis = win(t, at('blueprint1') - 0.05, end('blueprint2') + 0.22, 0.22);
    op(bpG, bpVis);
    if (bpVis > 0) {
      tr(bpG, 775, 385, 0.96);
      const in2 = t >= at('blueprint2') - 0.05;
      op(cols[0].g, P(t, mid('blueprint1', 0.08), 0.25, pop));
      op(cols[1].g, P(t, mid('blueprint1', 0.40), 0.25, pop));
      op(cols[2].g, P(t, mid('blueprint1', 0.72), 0.25, pop));
      op(cols[3].g, P(t, mid('blueprint2', 0.08), 0.25, pop));
      op(cols[4].g, P(t, mid('blueprint2', 0.45), 0.25, pop));
      setText(bpLine1, in2
        ? 'Steps 4–5: 不但美味，而且不太贵 + 非常满意 & 推荐!'
        : 'Steps 1–3: STPV Scene + 虽然…但是… + Flavours!');
      op(bpStars, in2 ? P(t, mid('blueprint2', 0.72), 0.30, pop) : 0);
    }

    auditPills.forEach((p, i) => op(p, P(t, mid('upgrade', 0.48 + i * 0.10), 0.22, pop)));
  };
});
