/* Scene 5: Building IGCSE complex sentences (igcse).
   Showpieces: Candidate A vs Candidate B Live Makeover (5 glowing patterns!),
   4-Step IGCSE Upgrade Checklist, Worked Orchard Road 2-sentence makeover,
   或者 (Statements) vs 还是 (Choice Questions — NO 吗!) split screen,
   S-A-V Adverb Glue Bar, Golden Pacing Gauge (2-3 clauses + 对偶), and Pre-Submit Audit Dashboard. */
scene('igcse', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('chloe'); d.who('bao'); d.who('tone'); d.who('brush');

  /* 1. Candidate A vs Candidate B ('compare') */
  const candCmp = zhCompare(d.fg,
    { title: 'CANDIDATE A (6 CHOPPY LINES)', body: '我星期天去小贩中心。我跟家人去。鸡饭很好吃。鸡饭很便宜。天气很热。我很开心。\n\nRepetitive & choppy!' },
    { title: 'CANDIDATE B (5 PATTERNS!)', body: '星期天中午，我跟家人一起**坐地铁去**小贩中心吃午饭。**虽然**天气**比**昨天热**一点儿**，**但是**我们都很开心，**因为**鸡饭**不但**便宜，**而且**非常好吃！' },
    { w: 744 });

  /* 2. 4-Step IGCSE Upgrade Checklist ('checklist') */
  const chkG = G(d.fg);
  E('rect', { x: -362, y: -236, width: 724, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, chkG);
  T(chkG, 0, -190, '4-STEP IGCSE SENTENCE-UPGRADING CHECKLIST', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cRows = [
    ['1. MERGE WITH STPV', '星期六下午，我跟朋友一起在东海岸公园骑自行车。', 'Combine Time + Companion + Place before Verb!', ZH.sky],
    ['2. ADD 比 / 没有', '北京的冬天比新加坡冷得多，新加坡没有北京那么冷。', 'Show relative comparison with ZERO 很!', ZH.crimson],
    ['3. BALANCE 虽然…但是', '虽然打羽毛球有一点儿累，但是非常有意思。', 'Weigh two sides with both chopsticks!', ZH.gold],
    ['4. STACK 不但…而且', '多吃蔬菜不但好吃，而且对身体很好。', 'Build two strong points into one fluid line!', ZH.good],
  ].map(([hd, hz, tip, col], i) => {
    const r = G(chkG); tr(r, 0, -120 + i * 96);
    E('rect', { x: -332, y: -39, width: 664, height: 80, rx: 13, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -312, -13, hd, { size: 15, weight: 800, fill: col, font: FB });
    T(r, -312, 13, hz, { size: 20, weight: 800, fill: '#FFFFFF' });
    T(r, -312, 33, tip, { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });
    return r;
  });

  /* 3. Worked Orchard Road 4-Idea Makeover ('worked') */
  const wrkG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, wrkG);
  T(wrkG, 0, -184, 'WORKED MAKEOVER: 4 IDEAS → 2 BAND-1 SENTENCES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Sentence 1
  const s1 = G(wrkG); tr(s1, 0, -68);
  E('rect', { x: -326, y: -72, width: 652, height: 144, rx: 16, fill: 'rgba(46,196,182,0.14)', stroke: ZH.jade, 'stroke-width': 3 }, s1);
  T(s1, -302, -38, 'SENTENCE 1  (如果…就…  +  STPV 跟妈妈一起去…):', { size: 16.5, weight: 800, fill: ZH.jade, font: FB });
  T(s1, 0, 8, '明天是星期天，**如果**不下雨，我**就**跟妈妈一起去乌节路逛街。', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(s1, 0, 44, 'Tomorrow is Sunday; if it doesn’t rain, I’ll go shopping on Orchard Road with Mum.', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CCFBF1', font: FB });
  // Sentence 2
  const s2 = G(wrkG); tr(s2, 0, 108);
  E('rect', { x: -326, y: -74, width: 652, height: 150, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: ZH.gold, 'stroke-width': 3 }, s2);
  T(s2, -302, -40, 'SENTENCE 2  (不但…而且…  +  比…得多):', { size: 16.5, weight: 800, fill: ZH.gold, font: FB });
  T(s2, 0, 8, '那里的商场**不但比**外面凉快**得多**，**而且**买东西非常方便。', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(s2, 0, 46, 'The malls there are not only much cooler than outside, but also very convenient!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* 4. 或者 vs 还是 Split Screen ('orpair') */
  const orCmp = zhCompare(d.fg,
    { title: '或者 · STATEMENTS', col: ZH.sky, body: 'Use **或者** (huòzhě) in **statements**!\n\n✓ **周末我看书或者听音乐。**\n(On weekends I read or listen to music.)\n\nNever use **或者** in a question!' },
    { title: '还是 · QUESTIONS', col: ZH.gold, body: 'Use **还是** (háishi) in **choice questions**!\n\n✓ **你看书还是听音乐？**\n(Do you read or listen to music?)\n\n✗ NEVER add **吗** at the end!' },
    { w: 740 });

  /* 5. S-A-V Adverb Glue Bar ('adverbs') */
  const advG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.lilac, 'stroke-width': 4 }, advG);
  T(advG, 0, -182, 'S-A-V GLUE: SUBJECT → ADVERB → VERB', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // 3 glued blocks
  const sBlk = chip(advG, 'SUBJECT (我)', { size: 20, fill: '#1C2A4A', stroke: ZH.sky, sw: 3 }); tr(sBlk, -225, -86);
  const aBlk = chip(advG, '也·都·常常·先·再·就', { size: 20, fill: '#5B21B6', stroke: '#FFE45C', sw: 3.5, color: '#FFE45C' }); tr(aBlk, 0, -86);
  const vBlk = chip(advG, 'VERB (动词)', { size: 20, fill: '#1C2A4A', stroke: ZH.good, sw: 3 }); tr(vBlk, 225, -86);
  // Wrong vs right for 也
  E('rect', { x: -322, y: -12, width: 644, height: 92, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, advG);
  T(advG, 0, 26, '✗ 我喜欢吃鸡饭**也**。', { size: 28, weight: 800, anchor: 'middle', fill: '#FECDD3', boldFill: '#EF4444' });
  T(advG, 0, 58, 'English “too” at the end — adverbs NEVER sit at the tail!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const yeStrike = strike(advG, 44, 17, 78, '#EF4444');
  E('rect', { x: -322, y: 102, width: 644, height: 96, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: ZH.good, 'stroke-width': 3.5 }, advG);
  T(advG, 0, 142, '✓ **我也喜欢吃鸡饭。**  (Wǒ yě xǐhuan chī jīfàn.)', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(advG, 0, 176, 'Glue 也, 都, 常常, 先, 再, and 就 right before the verb!', { size: 18, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  /* 6. Golden Pacing Rule & Classical Paired Symmetry ('pacing') */
  const pacG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, pacG);
  T(pacG, 0, -182, 'GOLDEN PACING RULE & PAIRED SYMMETRY (对偶)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Pacing bar gauge (3 zones)
  E('rect', { x: -310, y: -124, width: 170, height: 74, rx: 12, fill: 'rgba(239,68,68,0.2)', stroke: '#F87171', 'stroke-width': 2.5 }, pacG);
  T(pacG, -225, -92, '1 CLAUSE', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(pacG, -225, -66, 'Too choppy!', { size: 16, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  E('rect', { x: -126, y: -132, width: 252, height: 90, rx: 14, fill: 'rgba(86,214,155,0.22)', stroke: ZH.good, 'stroke-width': 4 }, pacG);
  T(pacG, 0, -94, '✓ 2–3 CLAUSES', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pacG, 0, -62, 'IGCSE SWEET SPOT!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 140, y: -124, width: 170, height: 74, rx: 12, fill: 'rgba(239,68,68,0.2)', stroke: '#F87171', 'stroke-width': 2.5 }, pacG);
  T(pacG, 225, -92, '60 CHARS', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(pacG, 225, -66, 'Run-on monster!', { size: 16, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  // Rotation recipe
  E('rect', { x: -322, y: -10, width: 644, height: 204, rx: 16, fill: '#1C2A4A', stroke: ZH.sky, 'stroke-width': 2.5 }, pacG);
  T(pacG, 0, 26, 'ALTERNATE YOUR SENTENCE RHYTHMS (对偶 duì’ǒu):', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(pacG, 0, 70, '• Sentence 1:  **STPV + Sequence**  (我们先…，然后…)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(pacG, 0, 114, '• Sentence 2:  **Comparison + Reason**  (因为…比…，所以…)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5AB4E0' });
  T(pacG, 0, 158, '• Sentence 3:  **Concession or Addition**  (虽然…但是 / 不但…而且)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* 7. Final Pre-Submit Audits ('audit') */
  const audG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, audG);
  T(audG, 0, -182, 'PRE-SUBMIT IGCSE AUDIT DASHBOARD', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Card 1: 3-Connector Quota
  const a1 = G(audG); tr(a1, 0, -76);
  E('rect', { x: -324, y: -64, width: 648, height: 132, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: ZH.gold, 'stroke-width': 3 }, a1);
  T(a1, -300, -30, 'CHECK 1 · THE 3-CONNECTOR QUOTA (80–130 chars):', { size: 18, weight: 800, fill: '#FFE45C', font: FB });
  T(a1, 0, 14, '✓ At least **1 Comparison** (**比 / 没有 / 一样**)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(a1, 0, 48, '✓ At least **2 Paired Connectors** (**因为…所以 / 虽然…但是 / 不但…而且**)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  // Card 2: Clause-End Audit
  const a2 = G(audG); tr(a2, 0, 102);
  E('rect', { x: -324, y: -68, width: 648, height: 140, rx: 16, fill: 'rgba(86,214,155,0.15)', stroke: ZH.good, 'stroke-width': 3.5 }, a2);
  T(a2, -300, -34, 'CHECK 2 · THE CLAUSE-END AUDIT:', { size: 18, weight: 800, fill: '#56D69B', font: FB });
  T(a2, 0, 8, 'Scan right before every comma **，** and full stop **。**', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(a2, 0, 46, 'Spot **在学校** or **星期六** dangling at the end? Move it BEFORE the verb!', { size: 19, weight: 700, anchor: 'middle', fill: '#BBF7D0', boldFill: '#FCA5A5', font: FB });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('checklist') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('orpair') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('adverbs') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('pacing') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('audit') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(candCmp, at('compare') + 0.06, end('compare') + 0.2, 775, 375);
  d.pop(chkG, at('checklist') + 0.06, end('checklist') + 0.2, 775, 385);
  d.pop(wrkG, at('worked') + 0.06, end('worked') + 0.2, 775, 385);
  d.pop(orCmp, at('orpair') + 0.06, end('orpair') + 0.2, 780, 375);
  d.pop(advG, at('adverbs') + 0.06, end('adverbs') + 0.2, 775, 385);
  d.pop(pacG, at('pacing') + 0.06, end('pacing') + 0.2, 775, 385);
  d.pop(audG, at('audit') + 0.06, end('audit') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    cRows.forEach((r, i) => op(r, P(t, mid('checklist', 0.08 + i * 0.20), 0.24, pop)));
    op(s1, P(t, mid('worked', 0.14), 0.28, pop));
    op(s2, P(t, mid('worked', 0.50), 0.28, pop));
    yeStrike.set(P(t, mid('adverbs', 0.45), 0.30, easeOut));
    op(a1, P(t, mid('audit', 0.14), 0.26, pop));
    op(a2, P(t, mid('audit', 0.50), 0.26, pop));
  };
});
