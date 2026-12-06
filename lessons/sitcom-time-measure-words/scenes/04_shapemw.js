/* Scene 4: Shape & pair classifiers (件, 条, 双, 只, 张). Trousers/fish/road mystery -> custom 5-column
   Shape-Based Classifier Icon Grid lighting up column-by-column -> 双 (又+又) no-trousers stamp -> Suitcase packing! */
scene('shapemw', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('chloe'); d.who('laoshi'); d.who('tone'); d.who('brush'); d.who('bao');

  const cPuz = zhCard(d.fg, '**Why do ALL FOUR share the same measure word 条 (tiáo)?**\n• **裤子** (trousers)   ·   **鱼** (fish)\n• **河** (river)   ·   **路** (Orchard Road)\nHint: Forget English idioms — think **3D visual shape**!', { w: 720, size: 27, stroke: ZH.gold, tab: 'SHAPE PUZZLE', tabCol: '#B45309', boldFill: '#FFE45C' });
  const grid = tmwShapeGrid(d.fg);
  const stShuang = zhStamp(d.fg, 'NO 一双裤子!', '#EF4444');
  const noteBar = zhCard(d.fg, '**双 = 又 + 又 (two hands!)** — strictly 2 separate items.\nTrousers are sewn into ONE piece → **一条裤子**!', { w: 720, size: 23, stroke: ZH.good, boldFill: '#56D69B' });
  const noteZhi = zhCard(d.fg, '**只 (zhī):** cats, dogs, birds (NEVER fish: **两条鱼**!)\n+ ONE single odd item from a pair: **一只袜子 / 一只鞋**!', { w: 720, size: 23, stroke: ZH.sky, boldFill: '#FFE45C' });
  const noteZhang = zhCard(d.fg, '**张 (zhāng) = 弓 (bow) stretched 长 (long) & FLAT!**\nSheets (**一张纸, 两张电影票**) + flat furniture (**一张桌子, 一张床**)', { w: 720, size: 23, stroke: ZH.lilac, boldFill: '#FFE45C' });
  const cSuit = zhCard(d.fg, '**Suitcase Checklist (Head-to-Toe: 件 → 条 → 双):**\n• 1 shirt: **一件衬衫** (yí jiàn chènshān)\n• 2 pairs of trousers: **两条裤子** (liǎng tiáo kùzi — NOT 双!)\n• 1 pair of trainers: **一双运动鞋** (yì shuāng yùndòngxié)\n• 2 cinema tickets: **两张电影票** (liǎng zhāng diànyǐngpiào)', { w: 740, size: 25, stroke: ZH.good, tab: 'PACKED!', tabCol: '#15803D', boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { chloe: { x: 205, y: 485, s: 0.94, mood: 'shock' } } })
    .shot(at('visual') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('jian') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 460, s: 0.95, mood: 'smug' } } })
    .shot(at('tiao') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('shuang') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 460, s: 0.95, mood: 'annoyed' } } })
    .shot(at('zhi') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('zhang') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('suitcase') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 485, s: 0.94, mood: 'happy' } } });

  d.pop(cPuz, at('puzzle') + 0.08, end('puzzle') + 0.2, 790, 385);
  d.pop(grid, at('visual') + 0.06, end('zhang') + 0.2, 795, 336, 0.92);
  d.pop(noteBar, at('shuang') + 0.12, end('shuang') + 0.18, 795, 636);
  d.pop(noteZhi, at('zhi') + 0.12, end('zhi') + 0.18, 795, 636);
  d.pop(noteZhang, at('zhang') + 0.12, end('zhang') + 0.18, 795, 636);
  d.pop(cSuit, at('suitcase') + 0.08, end('suitcase') + 0.25, 795, 385);

  return t => {
    d.upd(t);
    let act = -1;
    if (t >= at('jian') && t < at('tiao')) act = 0;
    else if (t >= at('tiao') && t < at('shuang')) act = 1;
    else if (t >= at('shuang') && t < at('zhi')) act = 2;
    else if (t >= at('zhi') && t < at('zhang')) act = 3;
    else if (t >= at('zhang')) act = 4;
    grid.set({ active: act, t });

    const showSt = t >= mid('shuang', 0.55) && t <= end('shuang') + 0.18;
    op(stShuang, showSt ? 1 : 0);
    if (showSt) { tr(stShuang, 1005, 72, 0.56); stShuang.set(P(t, mid('shuang', 0.55), 0.35, linear)); }
  };
});
