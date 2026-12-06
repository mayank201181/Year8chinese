/* Scene 1: Sports verbs: 打, 踢 & 骑 (sports).
   Showpieces: Anti-玩 Shield, Custom SVG 4-Zone Hand-vs-Foot-vs-Straddle-vs-Glide Action-Verb Sorter,
   Animated 乒 & 乓 bouncing ping-pong ball visual, Separable Verb-Object Splitter (游泳/跑步),
   East Coast Park STPV worked example, and Hands-or-Feet Check card. */
scene('sports', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('laoshi'); d.who('tone'); d.who('bao'); d.who('brush'); d.who('chloe');

  /* 1. Anti-玩 Shield ('wanban') */
  const wanCmp = zhCompare(d.fg,
    { title: '✗ NEVER 玩 FOR SPORTS!', body: '**玩篮球** ✗ (play basketball)\n**玩足球** ✗ (play football)\n\nMakes Chinese listeners burst out laughing!' },
    { title: '✓ RESERVE 玩 (wán) FOR:', body: '**玩电脑游戏** ✓ (video games)\n**玩手机** ✓ (play on phone)\n**去圣淘沙玩** ✓ (have fun at Sentosa)' },
    { w: 730 });
  const wanStamp = zhStamp(d.fg, 'NO 玩 FOR SPORTS!', '#EF4444');

  /* 2 & 3. Showpiece: Custom SVG 4-Zone Sports Action-Verb Sorter ('radicals' & 'kickride') */
  const sortG = G(d.fg);
  E('rect', { x: -362, y: -242, width: 724, height: 484, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, sortG);
  T(sortG, 0, -196, 'SPORT ACTION-VERB SORTER (BY BODY PART)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Zone 1 (Left large): 打 dǎ (扌 hand / racket)
  const zHand = G(sortG); tr(zHand, -172, 22);
  E('rect', { x: -168, y: -194, width: 336, height: 394, rx: 16, fill: 'rgba(232,93,117,0.16)', stroke: ZH.crimson, 'stroke-width': 3.5 }, zHand);
  // Custom SVG basketball emblem
  E('circle', { cx: -126, cy: -146, r: 19, fill: '#F97316', stroke: '#7C2D12', 'stroke-width': 3 }, zHand);
  E('path', { d: 'M-145,-146 L-107,-146 M-126,-165 L-126,-127 M-139,-160 Q-126,-146 -139,-132 M-113,-160 Q-126,-146 -113,-132', fill: 'none', stroke: '#7C2D12', 'stroke-width': 2 }, zHand);
  T(zHand, 28, -152, '打 dǎ · 扌 HAND', { size: 22, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(zHand, 28, -124, 'Hit, throw, swing racket', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  [
    ['打篮球', 'basketball'],
    ['打羽毛球', 'badminton (骆建佑!)'],
    ['打网球', 'tennis'],
    ['打乒乓球', 'table tennis (国球)'],
    ['打排球 / 棒球', 'volleyball / baseball'],
    ['打太极拳', 'Tai Chi'],
  ].forEach(([hz, en], i) => {
    const yy = -76 + i * 48;
    E('rect', { x: -152, y: yy - 20, width: 304, height: 38, rx: 9, fill: '#1C2A4A', stroke: 'rgba(253,164,175,0.45)', 'stroke-width': 2 }, zHand);
    T(zHand, -140, yy + 6, hz, { size: 19, weight: 800, fill: '#FFFFFF' });
    T(zHand, 140, yy + 5, en, { size: 14, weight: 700, anchor: 'end', fill: '#FFE45C', font: FB });
  });

  // Zone 2 (Top Right): 踢 tī (足 foot)
  const zFoot = G(sortG); tr(zFoot, 178, -108);
  E('rect', { x: -162, y: -64, width: 324, height: 128, rx: 16, fill: 'rgba(245,183,49,0.16)', stroke: ZH.gold, 'stroke-width': 3.5 }, zFoot);
  // Football icon
  E('circle', { cx: -116, cy: -22, r: 20, fill: '#F8FAFC', stroke: '#1E293B', 'stroke-width': 3 }, zFoot);
  E('polygon', { points: '-116,-32 -107,-24 -110,-13 -122,-13 -125,-24', fill: '#1E293B' }, zFoot);
  T(zFoot, 22, -26, '踢 tī · 足 FOOT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(zFoot, 0, 16, '**踢足球** (tī zúqiú) — football', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(zFoot, 0, 44, 'Kick with foot! NEVER 打足球!', { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Zone 3 (Middle Right): 骑 qí (马 horse / straddle)
  const zRide = G(sortG); tr(zRide, 178, 28);
  E('rect', { x: -162, y: -60, width: 324, height: 120, rx: 16, fill: 'rgba(46,196,182,0.16)', stroke: ZH.jade, 'stroke-width': 3.5 }, zRide);
  // Mini bike wheels icon
  E('circle', { cx: -126, cy: -14, r: 12, fill: 'none', stroke: ZH.jade, 'stroke-width': 3 }, zRide);
  E('circle', { cx: -92, cy: -14, r: 12, fill: 'none', stroke: ZH.jade, 'stroke-width': 3 }, zRide);
  E('path', { d: 'M-126,-14 L-108,-30 L-92,-14 M-108,-30 L-108,-14 L-126,-14', fill: 'none', stroke: '#FFF7E8', 'stroke-width': 2.5 }, zRide);
  T(zRide, 28, -22, '骑 qí · 马 STRADDLE', { size: 21, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(zRide, 0, 16, '**骑自行车** (cycle) · **骑马** (horse)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5EEAD4' });
  T(zRide, 0, 44, 'Straddle a mount (NEVER 开/坐!)', { size: 15, weight: 700, anchor: 'middle', fill: '#CCFBF1', font: FB });

  // Zone 4 (Bottom Right): 滑 huá (氵 glide)
  const zGlide = G(sortG); tr(zGlide, 178, 160);
  E('rect', { x: -162, y: -58, width: 324, height: 116, rx: 16, fill: 'rgba(90,180,224,0.16)', stroke: ZH.sky, 'stroke-width': 3.5 }, zGlide);
  E('path', { d: 'M-136,-22 Q-122,-32 -108,-22 T-80,-22 M-136,-10 Q-122,-20 -108,-10 T-80,-10', fill: 'none', stroke: '#7DD3FC', 'stroke-width': 3, 'stroke-linecap': 'round' }, zGlide);
  T(zGlide, 28, -20, '滑 huá · 氵 GLIDE', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(zGlide, 0, 16, '**滑冰** (ice-skate) · **滑雪** (ski)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC' });
  T(zGlide, 0, 44, 'Winter sports boom (Beijing 2022!)', { size: 15, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* 4. Custom SVG 乒 & 乓 Visual Symmetry ('pingpong') */
  const ppG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, ppG);
  T(ppG, 0, -176, 'CHARACTER DELIGHT: 乒 (pīng) & 乓 (pāng)!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top origin: 兵 (soldier)
  E('rect', { x: -135, y: -146, width: 270, height: 74, rx: 14, fill: '#1C2A4A', stroke: '#94A3B8', 'stroke-width': 3 }, ppG);
  T(ppG, -68, -96, '兵', { size: 44, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ppG, 36, -112, 'bīng (soldier)', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(ppG, 36, -86, '2 bottom strokes', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  // Left & right characters
  E('rect', { x: -310, y: -32, width: 250, height: 158, rx: 16, fill: 'rgba(232,93,117,0.16)', stroke: ZH.crimson, 'stroke-width': 3.5 }, ppG);
  T(ppG, -185, 48, '乒', { size: 78, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ppG, -185, 86, 'pīng (ball left 丿)', { size: 20, weight: 800, anchor: 'middle', fill: '#FDA4AF', font: FB });
  T(ppG, -185, 112, 'Right stroke missing', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 60, y: -32, width: 250, height: 158, rx: 16, fill: 'rgba(46,196,182,0.16)', stroke: ZH.jade, 'stroke-width': 3.5 }, ppG);
  T(ppG, 185, 48, '乓', { size: 78, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ppG, 185, 86, 'pāng (ball right 丶)', { size: 20, weight: 800, anchor: 'middle', fill: '#5EEAD4', font: FB });
  T(ppG, 185, 112, 'Left stroke missing', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Mini ping-pong table + animated bouncing ball between them
  E('rect', { x: -46, y: 58, width: 92, height: 12, rx: 4, fill: '#0D9488', stroke: '#FFFFFF', 'stroke-width': 2 }, ppG);
  E('line', { x1: 0, y1: 42, x2: 0, y2: 58, stroke: '#FFFFFF', 'stroke-width': 3 }, ppG);
  const ppBall = E('circle', { r: 10, fill: '#FFE45C', stroke: '#B45309', 'stroke-width': 2 }, ppG);
  T(ppG, 0, 174, 'Table (**丘**) + bouncing ball → **乒乓球** (pīngpāngqiú, China’s 国球!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* 5. Separable Verb-Object Compounds ('separable') */
  const sepG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.lilac, 'stroke-width': 4 }, sepG);
  T(sepG, 0, -184, 'SEPARABLE VERB-OBJECT COMPOUNDS', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sepG, 0, -148, 'Already pack Verb + Object together — NEVER add 做 or 打!', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const sepChips = [
    [-242, '游泳', 'yóuyǒng (swim)'],
    [-81,  '跑步', 'pǎobù (run/jog)'],
    [81,   '爬山', 'páshān (hike)'],
    [242,  '散步', 'sànbù (stroll)'],
  ].map(([x, hz, sub]) => {
    const g = G(sepG); tr(g, x, -84);
    E('rect', { x: -74, y: -38, width: 148, height: 76, rx: 14, fill: '#1C2A4A', stroke: ZH.good, 'stroke-width': 3 }, g);
    T(g, 0, -4, hz, { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 24, sub, { size: 14, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
    return g;
  });
  E('rect', { x: -324, y: -24, width: 648, height: 54, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, sepG);
  T(sepG, 0, 11, '✗ 做游泳  ·  ✗ 打跑步   →   ✓ **我去游泳** (Wǒ qù yóuyǒng!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FECDD3', boldFill: '#56D69B' });
  // Split open duration box
  const splitBox = G(sepG); tr(splitBox, 0, 126);
  E('rect', { x: -324, y: -74, width: 648, height: 148, rx: 16, fill: 'rgba(168,130,255,0.16)', stroke: ZH.lilac, 'stroke-width': 3 }, splitBox);
  T(splitBox, 0, -42, 'SPLIT OPEN TO INSERT DURATION:', { size: 19, weight: 800, anchor: 'middle', fill: '#DDD6FE', font: FB });
  T(splitBox, 0, 4, '游 + **了一个小时** + 泳   (swam for 1 hour)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(splitBox, 0, 46, '跑 + **了半个小时** + 步   (jogged for half an hour)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });

  /* 6. Worked STPV East Coast Park ('worked') */
  const workG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, workG);
  T(workG, 0, -182, 'WORKED STPV EXAMPLE · EAST COAST PARK', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ecpPat = zhPattern(workG, 'SUNDAY MORNING FAMILY CYCLING', [
    { role: 'TIME + SUBJ', hanzi: '星期天早上我们一家人', pinyin: 'Xīngqītiān zǎoshang', col: ZH.sky, size: 17 },
    { role: 'PLACE', hanzi: '去东海岸公园', pinyin: 'qù Dōnghǎi’àn', col: ZH.gold, size: 20 },
    { role: 'ACTION (骑)', hanzi: '骑自行车', pinyin: 'qí zìxíngchē', col: ZH.good, size: 24 },
  ], { w: 672, stroke: ZH.jade });
  tr(ecpPat, 0, -34);
  E('rect', { x: -330, y: 92, width: 660, height: 112, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ZH.good, 'stroke-width': 2.5 }, workG);
  T(workG, 0, 128, 'STPV After School:  **我放学以后在学校体育馆打篮球。**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(workG, 0, 162, 'Subject (我) + Time (放学以后) + Place (在学校体育馆) + Verb (打篮球)', { size: 17, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  T(workG, 0, 190, 'Remember: NEVER 开 or 坐 for bicycles — ALWAYS 骑 (qí)!', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 7. Quick Check ('check') */
  const chkCard = zhCard(d.fg,
    '**HANDS-OR-FEET QUICK CHECK**\n**1.** Badminton (racket in hand) → **打羽毛球** (dǎ yǔmáoqiú)\n**2.** Football (kick with foot) → **踢足球** (tī zúqiú)\n**3.** Cycling (straddle bike) → **骑自行车** (qí zìxíngchē)',
    { w: 690, size: 25, tab: 'LOCK IT IN!', tabCol: '#15803D', stroke: ZH.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('radicals') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('kickride') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('pingpong') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('separable') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('check') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(wanCmp, at('wanban') + 0.06, end('wanban') + 0.2, 775, 345);
  d.pop(sortG, at('radicals') + 0.06, end('kickride') + 0.2, 775, 385);
  d.pop(ppG, at('pingpong') + 0.06, end('pingpong') + 0.2, 780, 380);
  d.pop(sepG, at('separable') + 0.06, end('separable') + 0.2, 775, 385);
  d.pop(workG, at('worked') + 0.06, end('worked') + 0.2, 775, 385);
  d.pop(chkCard, at('check') + 0.06, end('check') + 0.25, 775, 365);

  return t => {
    d.upd(t);
    const stOn = t >= mid('wanban', 0.40) && t <= end('wanban') + 0.2;
    op(wanStamp, stOn ? 1 : 0);
    if (stOn) { tr(wanStamp, 775, 575, 0.85); wanStamp.set(P(t, mid('wanban', 0.40), 0.38, linear)); }

    op(zHand, P(t, at('radicals') + 0.12, 0.32, pop));
    op(zFoot, P(t, mid('kickride', 0.08), 0.28, pop));
    op(zRide, P(t, mid('kickride', 0.36), 0.28, pop));
    op(zGlide, P(t, mid('kickride', 0.66), 0.28, pop));

    // Ping-pong ball bouncing across net
    const ph = S.reduce ? 0.25 : (t * 1.4) % 1;
    const bx = lerp(-38, 38, ph < 0.5 ? ph * 2 : (1 - ph) * 2);
    const by = 48 - Math.abs(Math.sin(ph * TAU)) * 34;
    tr(ppBall, bx, by);

    sepChips.forEach((c, i) => op(c, P(t, mid('separable', 0.10 + i * 0.10), 0.24, pop)));
    op(splitBox, P(t, mid('separable', 0.52), 0.30, pop));
  };
});
