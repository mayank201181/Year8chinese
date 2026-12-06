/* Scene 3: Essential classifiers (个, 口, 本, 杯, 碗, 盘, 瓶). Measure-word formula, homophone rescue,
   个 vs 口, 本 radical spotlight, hawker container radicals, animated Singapore Hawker Tray, and 一 tone sandhi. */
scene('coremw', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('chloe'); d.who('laoshi'); d.who('tone'); d.who('brush'); d.who('bao');

  const patMW = zhPattern(d.fg, 'NEVER GLUE NUMBER TO NOUN (✗ 三书  →  ✓ 三本书)', [
    { role: 'NUMBER', hanzi: '三', pinyin: 'sān (three)', col: ZH.sky },
    { role: 'MEASURE WORD 量词', hanzi: '本', pinyin: 'běn (spine)', col: ZH.gold },
    { role: 'NOUN', hanzi: '书', pinyin: 'shū (book)', col: ZH.jade },
  ], { w: 740, stroke: ZH.gold });
  const cmpHomo = zhCompare(d.fg,
    { title: '一本书 (yì běn shū)', body: '**本 (běn)** = bound book!\nInstantly signals:\n**one book**', col: ZH.good },
    { title: '一棵树 (yì kē shù)', body: '**棵 (kē)** = tree / plant!\nInstantly signals:\n**one tree**', col: ZH.sky },
    { w: 740 }
  );
  const cmpGK = zhCompare(d.fg,
    { title: '个 (gè) · GENERAL', body: 'People, fruit, weeks, hours:\n**一个人** (1 person)\n**两个苹果** (2 apples)\n**三个星期** (3 weeks)', col: ZH.gold },
    { title: '口 (kǒu) · HOUSEHOLD', body: 'Literally a mouth — counts\ntotal family members:\n**我家有四口人。**\n(sì kǒu rén — 4 people)', col: ZH.jade },
    { w: 740 }
  );
  const hBen = zhHanziCard(d.fg, '本  (běn)  ·  一本书 / 两本词典', '木 (tree) + root bar = wood pulp bound into a book!', 'Books · Dictionaries (词典) · Notebooks (练习本) · 三本中文书', { w: 740, h: 250, hanziSize: 36, pinyinSize: 23, enSize: 22, stroke: ZH.lilac, tab: 'BOUND SPINES', tabCol: '#6D28D9' });
  const cCont = zhCard(d.fg, '**Hawker Container Classifiers + Radicals:**\n• **杯** (bēi · 木 wood) = cup: **一杯绿茶**, **两杯冰水**, **一杯咖啡**\n• **碗** (wǎn · 石 stone) = bowl: **一碗米饭**, **两碗牛肉面**, **一碗汤**\n• **盘** (pán · 皿 dish) = plate: **一盘鸡饭**, **两盘饺子**\n• Bonus **瓶** (píng) = bottle: **一瓶水**, **两瓶牛奶**', { w: 740, size: 24, stroke: ZH.gold, tab: 'CONTAINERS', tabCol: '#B45309', boldFill: '#FFE45C' });
  const tray = tmwHawkerTray(d.fg);
  const cSandhi = zhCard(d.fg, '**一 (yī) Tone Sandhi (tone shifts by next tone):**\n• Before 4th tone **个** → rises to 2nd: **一个 (yí gè)**\n• Before 1st/2nd/3rd → drops to 4th: **一杯 (yì bēi)**, **一本 (yì běn)**, **一碗 (yì wǎn)**, **一盘 (yì pán)**\n• Exam tip: **个** works in emergencies, yet IGCSE rewards exact classifiers!', { w: 740, size: 24, stroke: ZH.crimson, tab: 'TONE SANDHI', tabCol: '#BE123C', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { laoshi: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('homophone') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('gekou') - 0.05, { set: 'room', cast: { brush: { x: 205, y: 460, s: 0.95, mood: 'smug' } } })
    .shot(at('ben') - 0.05, { conf: 'brush', cast: { brush: { x: 225, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('containers') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('hawker') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('sandhi') - 0.05, { conf: 'tone', cast: { tone: { x: 225, y: 455, s: 0.98, mood: 'smug' } } });

  d.pop(patMW, at('whatis') + 0.08, end('whatis') + 0.2, 795, 385);
  d.pop(cmpHomo, at('homophone') + 0.08, end('homophone') + 0.2, 795, 385);
  d.pop(cmpGK, at('gekou') + 0.08, end('gekou') + 0.2, 795, 385);
  d.pop(hBen, at('ben') + 0.08, end('ben') + 0.2, 795, 385);
  d.pop(cCont, at('containers') + 0.08, end('containers') + 0.2, 795, 385);
  d.pop(tray, at('hawker') + 0.06, end('hawker') + 0.2, 795, 390);
  d.pop(cSandhi, at('sandhi') + 0.08, end('sandhi') + 0.25, 795, 385);

  return t => {
    d.upd(t);
    tray.set({
      t,
      p1: P(t, mid('hawker', 0.12), 0.45, linear),
      p2: P(t, mid('hawker', 0.28), 0.45, linear),
      p3: P(t, mid('hawker', 0.44), 0.45, linear),
    });
  };
});
