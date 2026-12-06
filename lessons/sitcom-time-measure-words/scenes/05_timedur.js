/* Scene 5: 这/那/哪 + Measure Word & time durations. Demonstrative pattern, 那 vs 哪 (口 radical),
   几 vs 多少, calendar point vs duration (个), self-measuring trio (年·天·分钟 NO 个), custom Film-Script Time Rail
   (WHEN before verb vs HOW LONG after verb), and combined translation example. */
scene('timedur', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('chloe'); d.who('laoshi'); d.who('tone'); d.who('brush'); d.who('bao');

  const patDem = zhPattern(d.fg, 'DEMONSTRATIVES KEEP THE EXACT MEASURE WORD', [
    { role: 'POINTING WORD', hanzi: '这 / 那 / 哪', pinyin: 'zhè / nà / nǎ', col: ZH.sky, size: 24 },
    { role: 'MEASURE WORD', hanzi: '本 / 件 / 双', pinyin: 'běn / jiàn / shuāng', col: ZH.gold, size: 24 },
    { role: 'NOUN', hanzi: '书 / 衬衫 / 鞋', pinyin: 'book / shirt / shoes', col: ZH.jade, size: 23 },
  ], { w: 750, stroke: ZH.sky });
  const cmpDem = zhCompare(d.fg,
    { title: '✗ DROPPED CLASSIFIER', body: '**这书**  (missing 本!)\n**那衣服**  (missing 件!)\nWatch **那** (that) vs **哪** (which — **口** mouth radical!)', col: ZH.bad },
    { title: '✓ ALWAYS INCLUDE MW', body: '**这本书** (this book)\n**这本词典** (this dictionary)\n**那件衬衫** (that shirt)\n**哪双鞋？** (which shoes?)', col: ZH.good },
    { w: 744 }
  );
  const cmpJD = zhCompare(d.fg,
    { title: '几 (jǐ) · 1 TO 10', body: 'Classifier is **MANDATORY**!\n**几口人？**\n(jǐ kǒu rén?)\nHow many family members?', col: ZH.gold },
    { title: '多少 (duōshao) · >10 / ANY', body: 'Classifier is **OPTIONAL**!\n**多少(个)学生？**\n(duōshao [gè] xuésheng?)\nHow many students?', col: ZH.sky },
    { w: 744 }
  );
  const cUnits = zhCard(d.fg, '**Calendar Point (NO 个)  vs  Duration (KEEP 个):**\n• Clock 2:00: **两点**   vs   2 hours: **两个小时**\n• February: **二月**   vs   2 months: **两个月**\n• Tuesday: **星期二**   vs   2 weeks: **两个星期**', { w: 730, size: 27, stroke: ZH.gold, tab: 'POINT vs DURATION', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cmpSelf = zhCompare(d.fg,
    { title: 'KEEP 个 (3 UNITS)', body: '**两个小时** (2 hours)\n**两个月** (2 months)\n**两个星期** (2 weeks)', col: ZH.sky },
    { title: 'SELF-MEASURING · NO 个!', body: '**两年** (2 years · NOT 两个年)\n**三天 / 五天** (NOT 三个天!)\n**二十分钟** (20 minutes)', col: ZH.good },
    { w: 744 }
  );
  const stDay = zhStamp(d.fg, 'NO 三个天!', '#EF4444');
  const rail = tmwTimeRail(d.fg);
  const cCombo = zhCard(d.fg, '**1. Demonstrative + MW:**\nHow much is that pair of shoes? → **那双鞋多少钱？**\n**2. Point (BEFORE) + Duration (AFTER):**\nYesterday I read for 2 hrs → **我昨天看了两个小时书。**\n(Negative duration jumps before 没: **他三天没去上学**)', { w: 740, size: 25, stroke: ZH.good, tab: 'PUT IT TOGETHER', tabCol: '#15803D', boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('demexamples') - 0.05, { conf: 'brush', cast: { brush: { x: 225, y: 445, s: 1.0, mood: 'smug' } } })
    .shot(at('jiduo') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('geunits') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('selfmeas') - 0.05, { conf: 'brush', cast: { brush: { x: 225, y: 445, s: 1.0, mood: 'shock' } } })
    .shot(at('filmscript') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('duration') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('combo') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(patDem, at('demons') + 0.08, end('demons') + 0.2, 795, 385);
  d.pop(cmpDem, at('demexamples') + 0.08, end('demexamples') + 0.2, 795, 390);
  d.pop(cmpJD, at('jiduo') + 0.08, end('jiduo') + 0.2, 795, 385);
  d.pop(cUnits, at('geunits') + 0.08, end('geunits') + 0.2, 795, 385);
  d.pop(cmpSelf, at('selfmeas') + 0.08, end('selfmeas') + 0.2, 795, 390);
  d.pop(rail, at('filmscript') + 0.06, end('duration') + 0.2, 795, 390);
  d.pop(cCombo, at('combo') + 0.08, end('combo') + 0.25, 795, 385);

  return t => {
    d.upd(t);
    const showSt = t >= mid('selfmeas', 0.5) && t <= end('selfmeas') + 0.2;
    op(stDay, showSt ? 1 : 0);
    if (showSt) { tr(stDay, 985, 175, 0.64); stDay.set(P(t, mid('selfmeas', 0.5), 0.35, linear)); }
    rail.set({ focus: t < at('duration') ? 'when' : 'dur' });
  };
});
