/* Scene 2: Numbers & the 二 (èr) vs 两 (liǎng) rule. Mystery contrast -> custom animated 二 vs 两 Decision Flowchart
   -> Multi-digit 12/20/22 trap -> Character visual origin -> Counting 0–9,999 -> Zero-gap 105 vs 150 & phone 幺 -> Tricky pairs. */
scene('erliang', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('chloe'); d.who('laoshi'); d.who('tone'); d.who('brush'); d.who('bao');

  const cmpMyst = zhCompare(d.fg,
    { title: '二 (èr) × 4 TIMES!', body: '**二月二十二号星期二**\nÈryuè èrshí èr hào xīngqī èr\nTuesday, 22nd February', col: ZH.crimson },
    { title: '两 (liǎng) × 2 TIMES!', body: '**两个人买了两本书**\nLiǎng gè rén mǎi le liǎng běn shū\nTwo people bought two books', col: ZH.good },
    { w: 740 }
  );
  const flow = tmwErLiangFlow(d.fg);
  const cMulti = zhCard(d.fg, '**Multi-digit numbers ending in 2 ALWAYS keep 二!**\n✓ **十二个人** (12 people)  ·  **二十本书** (20 books)\n✓ **二十二个人** (èrshí èr gè rén — 22 people)\n✗ NEVER **十两** or **二十两个人**!', { w: 720, size: 27, stroke: ZH.bad, tab: 'MULTI-DIGIT RULE', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const stEr = zhStamp(d.fg, 'KEEP 二!', '#F5B731');
  const cmpHist = zhCompare(d.fg,
    { title: '二 (èr) · TWO STROKES', body: 'Two horizontal tally bars.\nPure mathematical & serial numeral:\ncounting, dates, **第二**, floors.', col: ZH.sky },
    { title: '两 (liǎng) · BALANCE PAIR', body: 'Two symmetrical figures inside a frame.\nOriginally a matched pair on scales:\nstandalone **2 + measure word**!', col: ZH.good },
    { w: 740 }
  );
  const cCount = zhCard(d.fg, '**Counting 0 – 9,999:**\n• 11–19: **十 + digit** → **十二** (12, never 一十二), **十九** (19)\n• 20–99: **digit + 十 (+ digit)** → **三十五** (35), **九十九** (99)\n• 100+ & 1,000+: always keep **一** → **一百** (100), **一千** (1,000)', { w: 720, size: 26, stroke: ZH.sky, tab: '0 TO 9,999', tabCol: '#0284C7', boldFill: '#FFE45C' });
  const cZero = zhCard(d.fg, '**Internal Zero Gap → say 零 (líng) once!**\n• 105 = **一百零五**  (205 = **两百零五**)  ·  101 **一百零一** vs 110 **一百一十**\n• Market trap: **一百五** casually means **150** (+$45 mistake!)\n• Phones / rooms: **幺** (yāo) replaces **一** → Room 217 = **èr yāo qī**', { w: 730, size: 25, stroke: ZH.gold, tab: 'ZERO GAP & 幺', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cPairs = zhCard(d.fg, '**Master the Tricky Pairs:**\n• February: **二月** (èryuè)   vs   2 months: **两个月** (liǎng gè yuè)\n• 2nd book: **第二本书** (dì-èr)   vs   2 books: **两本书** (liǎng běn)\n• Clock 2:00: **两点** (liǎng diǎn)   vs   Decimal 2.5: **二点五** (èr diǎn wǔ)', { w: 740, size: 25, stroke: ZH.good, tab: 'TRICKY PAIRS', tabCol: '#15803D', boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { chloe: { x: 205, y: 485, s: 0.94, mood: 'shock' } } })
    .shot(at('rule') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('eruse') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('multidigit') - 0.05, { conf: 'brush', cast: { brush: { x: 225, y: 445, s: 1.0, mood: 'shock' } } })
    .shot(at('history') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 460, s: 0.95, mood: 'smug' } } })
    .shot(at('counting') - 0.05, { set: 'room', cast: { laoshi: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('zerogap') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('pairs') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 485, s: 0.94, mood: 'happy' } } });

  d.pop(cmpMyst, at('mystery') + 0.08, end('mystery') + 0.2, 795, 385);
  d.pop(flow, at('rule') + 0.06, end('eruse') + 0.2, 795, 390);
  d.pop(cMulti, at('multidigit') + 0.08, end('multidigit') + 0.2, 790, 385);
  d.pop(cmpHist, at('history') + 0.08, end('history') + 0.2, 795, 385);
  d.pop(cCount, at('counting') + 0.08, end('counting') + 0.2, 790, 385);
  d.pop(cZero, at('zerogap') + 0.08, end('zerogap') + 0.2, 790, 385);
  d.pop(cPairs, at('pairs') + 0.08, end('pairs') + 0.25, 795, 385);

  return t => {
    d.upd(t);
    const focus = t < at('eruse') ? 'liang' : 'er';
    flow.set({ focus, t });
    const showSt = t >= mid('multidigit', 0.45) && t <= end('multidigit') + 0.2;
    op(stEr, showSt ? 1 : 0);
    if (showSt) { tr(stEr, 995, 195, 0.68); stEr.set(P(t, mid('multidigit', 0.45), 0.35, linear)); }
  };
});
