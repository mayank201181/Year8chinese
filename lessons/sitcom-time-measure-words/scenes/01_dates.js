/* Scene 1: Big-to-small dates & days. Custom Big-to-Small Date Pyramid (年→月→号/日→星期),
   Singapore National Day (二〇二六年八月九日星期日), Months 1–12 & 今天几月几号, Weekdays + Sunday trap (星期天/星期日),
   5-Day Timeline + Relative Years, Calendar-Shift Puzzle (31 May → 1 June), and Listening Trap. */
scene('dates', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('chloe'); d.who('laoshi'); d.who('tone'); d.who('brush'); d.who('bao');

  const pyr = tmwDatePyramid(d.fg);
  const cMonths = zhCard(d.fg, '**Months (1–12 + 月 yuè):**\n一月 (Jan) · **二月** (Feb — NEVER 两月!) … 十二月 (Dec)\n**今天几月几号？** (spoken **号** hào / written **日** rì)\n→ **今天是十一月十七号。** (17th November)', { w: 720, size: 27, stroke: ZH.gold, tab: 'MONTHS & DATES', tabCol: '#B45309', boldFill: '#FFE45C' });
  const patWeek = zhPattern(d.fg, 'WEEKDAYS START ON MONDAY (DAY 1)', [
    { role: 'MON (1)', hanzi: '星期一', pinyin: 'xīngqīyī', col: ZH.sky },
    { role: 'TUE (2)', hanzi: '星期二', pinyin: 'xīngqī èr', col: ZH.jade },
    { role: 'SAT (6)', hanzi: '星期六', pinyin: 'xīngqīliù', col: ZH.gold },
    { role: 'SUN (?)', hanzi: '星期 ?', pinyin: 'NOT 七!', col: ZH.crimson },
  ], { w: 740, stroke: ZH.sky });
  const cmpSun = zhCompare(d.fg,
    { title: '✗ NEVER WRITE', body: '**星期七**\n(xīngqī qī — WRONG!)\nMandarin never uses 7 for Sunday!', col: ZH.bad },
    { title: '✓ SUNDAY FORMS', body: '**星期天** (sky day)\n**星期日** (sun day)\nSG: **礼拜天** (lǐbài) · Short: **周日**', col: ZH.good },
    { w: 740 }
  );
  const stSun = zhStamp(d.fg, 'NO 星期七!', '#EF4444');
  const tline = tmwFiveDayLine(d.fg);
  const cPuzzle = zhCard(d.fg, '**Given:** 昨天是 **五月三十一日星期六** (Sat, 31st May)\n1. May (**五月**) has 31 days → rolls into **六月一号** (1st June)\n2. Day after Saturday (**星期六**) → **星期天 / 星期日**\n✓ **今天是六月一号星期天。** (Jīntiān shì liù yuè yī hào xīngqītiān.)', { w: 730, size: 26, stroke: ZH.good, tab: 'CALENDAR SHIFT', tabCol: '#15803D', boldFill: '#56D69B' });
  const cTrap = zhCard(d.fg, '**Listening Trap:** 昨天是 **十月十号**，明天是我生日。\nYesterday = 10th → Today = **11th** → Birthday = **十月十二号**!\n\n**Bonus Contrast:** **八月** (August)  vs  **八个月** (8 months)', { w: 730, size: 27, stroke: ZH.crimson, tab: 'EXAM TRAP', tabCol: '#BE123C', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('natday') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('months') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('weekdays') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 485, s: 0.94, mood: 'neutral' } } })
    .shot(at('sunday') - 0.05, { conf: 'brush', cast: { brush: { x: 225, y: 445, s: 1.0, mood: 'annoyed' } } })
    .shot(at('timeline') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('puzzle') - 0.05, { set: 'room', cast: { bao: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('trap') - 0.05, { conf: 'tone', cast: { tone: { x: 225, y: 455, s: 0.98, mood: 'shock' } } });

  d.pop(pyr, at('bigsmall') + 0.06, end('natday') + 0.2, 795, 390);
  d.pop(cMonths, at('months') + 0.08, end('months') + 0.2, 790, 380);
  d.pop(patWeek, at('weekdays') + 0.08, end('weekdays') + 0.2, 790, 380);
  d.pop(cmpSun, at('sunday') + 0.08, end('sunday') + 0.2, 795, 390);
  d.pop(tline, at('timeline') + 0.06, end('timeline') + 0.2, 795, 390);
  d.pop(cPuzzle, at('puzzle') + 0.08, end('puzzle') + 0.2, 790, 385);
  d.pop(cTrap, at('trap') + 0.08, end('trap') + 0.25, 790, 385);

  return t => {
    d.upd(t);
    if (t < at('natday')) {
      const rev = P(t, mid('bigsmall', 0.25), 2.2, linear) * 4.2;
      pyr.set({
        head: 'MANDARIN DATES: BIGGEST  →  SMALLEST',
        reveal: rev,
        active: Math.min(3, Math.floor(rev)),
        vals: ['XXXX年  (Year)', '1–12 + 月  (Month)', '1–31 + 号 / 日  (Date)', '星期一–六 · 天/日'],
        foot: 'Just like ISO YYYY-MM-DD — always zoom in!',
      });
    } else {
      const pN = P(t, at('natday') + 0.2, 2.8, linear);
      pyr.set({
        head: 'SINGAPORE NATIONAL DAY  ·  9 AUG 2026',
        reveal: 4.5,
        active: Math.min(3, Math.floor(pN * 4)),
        vals: ['二〇二六年  (èr líng èr liù nián)', '八月  (bā yuè · August)', '九日  (jiǔ rì · 9th)', '星期日  (xīngqīrì · Sunday)'],
        foot: 'Digit by digit with 〇/零:  2008 = 二〇〇八年 (èr líng líng bā nián)',
      });
    }
    const showSt = t >= at('sunday') + 0.25 && t <= end('sunday') + 0.2;
    op(stSun, showSt ? 1 : 0);
    if (showSt) { tr(stSun, 610, 175, 0.65); stSun.set(P(t, at('sunday') + 0.25, 0.35, linear)); }
    tline.set({
      p: P(t, at('timeline') + 0.2, 2.0, easeOut),
      yearP: P(t, mid('timeline', 0.62), 0.5, easeOut),
    });
  };
});
