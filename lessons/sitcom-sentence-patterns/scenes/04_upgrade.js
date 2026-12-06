/* Scene 4: Upgrading: 不但…而且, 一边 & 先…再 (upgrade).
   Showpieces: Subject-Counter Switch for 不但…而且… (1 vs 2 subjects), 和 Nouns-Only Ban,
   Dual-Track Parallel Deck for 一边…一边… with animated sound bars, Step-1 → Step-2 Sequence
   Track for 先…再/然后…, and an animated Singapore MRT Green-Line → Red-Line Transfer Map! */
scene('upgrade', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('laoshi'); d.who('bao'); d.who('brush'); d.who('tone'); d.who('chloe');

  /* 1. Subject-Counter Switch for 不但…而且… ('budan') */
  const budG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.crimson, 'stroke-width': 4 }, budG);
  T(budG, 0, -184, 'COUNT YOUR SUBJECTS: 不但…，而且…', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(budG, 0, -148, 'búdàn… érqiě… (not only…, but also…) — where does the Subject sit?', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Case 1: 1 shared subject (Subject leads!)
  const b1 = G(budG); tr(b1, 0, -56);
  E('rect', { x: -324, y: -64, width: 648, height: 132, rx: 16, fill: 'rgba(90,180,224,0.14)', stroke: ZH.sky, 'stroke-width': 3 }, b1);
  T(b1, -300, -32, '1 SHARED SUBJECT (90% of Year 8):  Subject + 不但…，而且…', { size: 17, weight: 800, fill: ZH.sky, font: FB });
  T(b1, 0, 14, '**姐姐**不但会说中文，而且会说法文。', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(b1, 0, 48, 'Older sister speaks not only Chinese, but also French. (姐姐 leads!)', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Case 2: 2 different subjects (不但 leads!)
  const b2 = G(budG); tr(b2, 0, 114);
  E('rect', { x: -324, y: -64, width: 648, height: 136, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: ZH.gold, 'stroke-width': 3 }, b2);
  T(b2, -300, -32, '2 DIFFERENT SUBJECTS:  不但 + Subj 1…，而且 + Subj 2 + 也…', { size: 17, weight: 800, fill: ZH.gold, font: FB });
  T(b2, 0, 14, '**不但**姐姐会说中文，**而且**弟弟**也**会说中文。', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(b2, 0, 48, 'Not only can older sister speak Chinese, younger brother can too!', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* 2. Worked 不但…而且 Examples ('budanex') */
  const bexG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, bexG);
  T(bexG, 0, -184, 'UPGRADE FLAT DRAFTS WITH 不但…，而且…', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const exRows = [
    ['HAWKER PRAISE (1 Subject)', '新加坡的小贩中心**不但**便宜，**而且**很好吃。', 'Singapore’s hawker centres are not only cheap, but also delicious.', ZH.good],
    ['WORKED MRT MERGE (1 Subject)', '**坐地铁**不但很快，而且很方便。', 'From flat: 坐地铁很快。坐地铁很方便。 → shared subject leads!', ZH.sky],
    ['DURIAN LOVERS (2 Subjects!)', '**不但**我喜欢吃榴莲，**而且**爸爸**也**喜欢吃。', 'Two subjects (我 & 爸爸) → 不但 jumps straight to the front!', ZH.gold],
  ].map(([hd, hz, en, col], i) => {
    const r = G(bexG); tr(r, 0, -96 + i * 114);
    E('rect', { x: -326, y: -46, width: 652, height: 96, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -304, -18, hd, { size: 15.5, weight: 800, fill: col, font: FB });
    T(r, -304, 14, hz, { size: 23, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, -304, 39, en, { size: 16, weight: 700, fill: '#CBD5E1', font: FB });
    return r;
  });

  /* 3. #1 和 (hé) Nouns-Only Trap ('hetrap') */
  const heCmp = zhCompare(d.fg,
    { title: '✗ NEVER 和 BETWEEN CLAUSES!', body: '**我去乌节路和买衣服。** ✗\n**妈妈做晚饭和爸爸洗碗。** ✗\n\nSwap in a comma, **而且**, **也**, **一边**, or **先…再…**!' },
    { title: '✓ 和 JOINS NOUNS ONLY!', body: '**苹果和香蕉** (apples & bananas) ✓\n**我和弟弟** (me & younger bro) ✓\n\nNever use **和** to glue verbs or whole sentences!' },
    { w: 734 });
  const heStamp = zhStamp(d.fg, 'NOUNS ONLY!', '#EF4444');

  /* 4. Dual-Track Parallel Deck: 一边…一边… ('yibian') */
  const yibG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, yibG);
  T(yibG, 0, -184, 'SIMULTANEOUS ACTIONS: 一边 + V1，一边 + V2', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(yibG, 0, -148, '一边 (yìbiān) = “one side” — two active actions at the EXACT same moment!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Dual-track stereo console
  const barsA = [], barsB = [];
  // Track A
  E('rect', { x: -326, y: -116, width: 652, height: 84, rx: 14, fill: 'rgba(90,180,224,0.18)', stroke: ZH.sky, 'stroke-width': 3 }, yibG);
  T(yibG, -304, -84, 'TRACK A (LEFT SIDE)', { size: 15, weight: 800, fill: ZH.sky, font: FB });
  T(yibG, -304, -48, '**一边**听音乐  (listen to music)', { size: 22, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
  // Track B
  E('rect', { x: -326, y: -16, width: 652, height: 84, rx: 14, fill: 'rgba(46,196,182,0.18)', stroke: ZH.jade, 'stroke-width': 3 }, yibG);
  T(yibG, -304, 16, 'TRACK B (RIGHT SIDE)', { size: 15, weight: 800, fill: ZH.jade, font: FB });
  T(yibG, -304, 52, '**一边**做作业  (do homework)', { size: 22, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B' });
  // Animated equaliser bars on right end of both tracks
  for (let i = 0; i < 6; i++) {
    barsA.push(E('rect', { x: 205 + i * 18, y: -88, width: 10, height: 34, rx: 4, fill: ZH.sky }, yibG));
    barsB.push(E('rect', { x: 205 + i * 18, y: 12, width: 10, height: 34, rx: 4, fill: ZH.jade }, yibG));
  }
  // Full examples footer
  E('rect', { x: -326, y: 90, width: 652, height: 112, rx: 14, fill: '#1C2A4A', stroke: ZH.gold, 'stroke-width': 2.5 }, yibG);
  T(yibG, 0, 128, '**哥哥喜欢一边听音乐，一边做作业。**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(yibG, 0, 166, '**奶奶常常一边喝茶，一边跟朋友聊天。** (Tea + chatting!)', { size: 21, weight: 800, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B' });

  /* 5. Worked Dinner Line & Active-Verbs-Only Rule ('yibianrule') */
  const ybrG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, ybrG);
  T(ybrG, 0, -182, '一边…一边… ACTIVE ACTIONS ONLY!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -140, width: 644, height: 100, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: ZH.good, 'stroke-width': 3 }, ybrG);
  T(ybrG, -298, -104, '✓ WORKED DINNER LINE:', { size: 17, weight: 800, fill: '#56D69B', font: FB });
  T(ybrG, 0, -60, '**我们一边吃晚饭，一边聊天。**  (Eat dinner while chatting!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  E('rect', { x: -322, y: -22, width: 644, height: 96, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: ZH.gold, 'stroke-width': 2.5 }, ybrG);
  T(ybrG, -298, 12, 'EVERY PARENT’S EVENING WARNING:', { size: 17, weight: 800, fill: ZH.gold, font: FB });
  T(ybrG, 0, 52, '**别一边看手机，一边吃饭！** (No phone while eating!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  E('rect', { x: -322, y: 92, width: 644, height: 106, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, ybrG);
  T(ybrG, 0, 130, '✗ 我一边是学生，一边喜欢运动。', { size: 25, weight: 800, anchor: 'middle', fill: '#FECDD3' });
  T(ybrG, 0, 168, 'Static states (“being a student”) CANNOT use 一边…一边…!', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 6. Step-by-Step Sequence Track: 先…再/然后… ('xianzai') */
  const xianG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.good, 'stroke-width': 4 }, xianG);
  T(xianG, 0, -182, 'SEQUENTIAL STEPS: Subject + 先 + V1，再 / 然后 + V2', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(xianG, 0, -146, 'xiān… zài / ránhòu… (first…, then…) — Subject MUST come BEFORE 先!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  // Step 1 box
  const st1 = G(xianG); tr(st1, -172, -52);
  E('rect', { x: -136, y: -58, width: 272, height: 116, rx: 16, fill: '#1C2A4A', stroke: ZH.gold, 'stroke-width': 3.5 }, st1);
  T(st1, 0, -24, 'STEP 1 (FIRST)', { size: 16, weight: 800, anchor: 'middle', fill: ZH.gold, font: FB });
  T(st1, 0, 16, '**先**洗手', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(st1, 0, 44, 'wash hands first', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const seqArr = arrow(xianG, -26, -52, 26, -52, { color: ZH.good, width: 6, head: 16 });
  // Step 2 box
  const st2 = G(xianG); tr(st2, 172, -52);
  E('rect', { x: -136, y: -58, width: 272, height: 116, rx: 16, fill: '#1C2A4A', stroke: ZH.good, 'stroke-width': 3.5 }, st2);
  T(st2, 0, -24, 'STEP 2 (THEN)', { size: 16, weight: 800, anchor: 'middle', fill: ZH.good, font: FB });
  T(st2, 0, 16, '**再**吃晚饭', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(st2, 0, 44, 'then eat dinner', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Homework sentence + trap
  E('rect', { x: -324, y: 40, width: 648, height: 158, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: ZH.sky, 'stroke-width': 2.5 }, xianG);
  T(xianG, 0, 82, '✓ **放学以后，我先做作业，再玩电脑游戏。**', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(xianG, 0, 118, 'After school, I first do homework, then play computer games.', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(xianG, 0, 162, '✗ NEVER 先我做作业！  (Adverbs 先 & 再 follow Subject: **我先…** ✓)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#56D69B', font: FB });

  /* 7. Showpiece: Singapore MRT Green → Red Interchange Map ('mrt') */
  const mrtG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, mrtG);
  T(mrtG, 0, -182, 'SINGAPORE MRT INTERCHANGE: 先…再… IN ACTION!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Green Line (EW) horizontal segment left -> centre
  E('line', { x1: -270, y1: -34, x2: 0, y2: -34, stroke: '#22C55E', 'stroke-width': 12, 'stroke-linecap': 'round' }, mrtG);
  // Red Line (NS) horizontal segment centre -> right
  E('line', { x1: 0, y1: -34, x2: 270, y2: -34, stroke: '#EF4444', 'stroke-width': 12, 'stroke-linecap': 'round' }, mrtG);
  // Stations
  const drawStn = (x, zh, en, col, big) => {
    E('circle', { cx: x, cy: -34, r: big ? 20 : 14, fill: '#FFF7E8', stroke: col, 'stroke-width': 5 }, mrtG);
    T(mrtG, x, -74, zh, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(mrtG, x, 8, en, { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  };
  drawStn(-250, '起点', 'Start (Green Line)', '#22C55E', false);
  drawStn(0, '政府大厦站', 'City Hall (Transfer!)', '#F5B731', true);
  drawStn(250, '乌节路', 'Orchard (Red Line)', '#EF4444', false);
  // Line badges
  T(mrtG, -125, -112, '1. 先坐绿线', { size: 20, weight: 800, anchor: 'middle', fill: '#4ADE80' });
  T(mrtG, 125, -112, '2. 再换红线', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Moving commuter dot
  const rider = E('circle', { cx: -250, cy: -34, r: 10, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 3 }, mrtG);
  // Sentence bar
  E('rect', { x: -324, y: 58, width: 648, height: 136, rx: 16, fill: '#1C2A4A', stroke: ZH.gold, 'stroke-width': 3 }, mrtG);
  T(mrtG, 0, 102, '**你先坐绿线到政府大厦站，**', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#4ADE80' });
  T(mrtG, 0, 140, '**再换红线去乌节路。**', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5' });
  T(mrtG, 0, 174, 'First take Green Line to City Hall, then transfer to Red Line to Orchard!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('budanex') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('hetrap') - 0.05, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'annoyed' } } })
    .shot(at('yibian') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('yibianrule') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('xianzai') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('mrt') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(budG, at('budan') + 0.06, end('budan') + 0.2, 775, 385);
  d.pop(bexG, at('budanex') + 0.06, end('budanex') + 0.2, 775, 385);
  d.pop(heCmp, at('hetrap') + 0.06, end('hetrap') + 0.2, 780, 340);
  d.pop(yibG, at('yibian') + 0.06, end('yibian') + 0.2, 775, 385);
  d.pop(ybrG, at('yibianrule') + 0.06, end('yibianrule') + 0.2, 775, 385);
  d.pop(xianG, at('xianzai') + 0.06, end('xianzai') + 0.2, 775, 385);
  d.pop(mrtG, at('mrt') + 0.06, end('mrt') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    op(b1, P(t, mid('budan', 0.14), 0.25, pop));
    op(b2, P(t, mid('budan', 0.52), 0.25, pop));
    exRows.forEach((r, i) => op(r, P(t, mid('budanex', 0.10 + i * 0.24), 0.25, pop)));

    const stOn = t >= mid('hetrap', 0.45) && t <= end('hetrap') + 0.2;
    op(heStamp, stOn ? 1 : 0);
    if (stOn) { tr(heStamp, 780, 565, 0.88); heStamp.set(P(t, mid('hetrap', 0.45), 0.36, linear)); }

    // Animated parallel stereo bars for 一边…一边…
    for (let i = 0; i < 6; i++) {
      const hA = S.reduce ? 28 : 14 + 34 * wave(t, 0.7 + i * 0.11, i * 0.17);
      const hB = S.reduce ? 28 : 14 + 34 * wave(t, 0.65 + i * 0.13, i * 0.23 + 0.4);
      attr(barsA[i], 'height', hA); attr(barsA[i], 'y', -54 - hA);
      attr(barsB[i], 'height', hB); attr(barsB[i], 'y', 46 - hB);
    }

    op(st1, P(t, mid('xianzai', 0.16), 0.25, pop));
    seqArr.set(P(t, mid('xianzai', 0.34), 0.28, easeOut));
    op(st2, P(t, mid('xianzai', 0.42), 0.25, pop));

    // Animate MRT rider dot from Start (-250) -> City Hall (0) -> Orchard (+250)
    const pMrt = P(t, at('mrt') + 0.3, Math.max(2.0, (end('mrt') - at('mrt')) * 0.8), ease);
    attr(rider, 'cx', lerp(-250, 250, pMrt));
  };
});
