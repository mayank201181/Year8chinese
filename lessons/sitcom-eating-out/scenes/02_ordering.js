/* Scene 2: Ordering food & drinks (ordering).
   Showpiece: Custom SVG Hawker-Centre & Restaurant Menu Board whose dish tiles glow live
   as orders come in using 点 (polite), 我要 (hawker), 来 (native), and 再来 (round two)!
   Plus 点菜 separable verb-object surgery, container classifiers with 两, worked example,
   and closing politely with 够了，谢谢！ */
scene('ordering', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.add('room', zhClassroom(d.bg));
  d.who('brush'); d.who('laoshi'); d.who('bao'); d.who('chloe'); d.who('tone');

  /* 1. Separable Verb-Object Surgery: 点菜 vs 点 + Dish ('diancai') */
  const dcG = G(d.fg);
  E('rect', { x: -358, y: -235, width: 716, height: 470, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.crimson, 'stroke-width': 4 }, dcG);
  T(dcG, 0, -188, '点菜 (diǎncài) — SEPARABLE VERB + OBJECT (离合词)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const dc1 = G(dcG); tr(dc1, 0, -110);
  E('rect', { x: -326, y: -38, width: 652, height: 78, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ZH.good, 'stroke-width': 3 }, dc1);
  T(dc1, -304, -5, 'GENERAL (no dish named):  **现在可以点菜了吗？**', { size: 22, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B' });
  T(dc1, -304, 24, '点 (order) + 菜 (dishes) stays intact when asking generally.', { size: 18, weight: 700, fill: '#CBD5E1', font: FB });

  const dc2 = G(dcG); tr(dc2, 0, 8);
  E('rect', { x: -326, y: -56, width: 652, height: 112, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: ZH.bad, 'stroke-width': 3 }, dc2);
  T(dc2, -304, -20, '✗  我想点菜一只北京烤鸭。  (Double object!)', { size: 22, weight: 800, fill: '#FCA5A5' });
  T(dc2, -304, 18, '✓  **我想点北京烤鸭！**  (DROP 菜 when naming a dish!)', { size: 23, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(dc2, -304, 44, 'Specific dish replaces generic 菜 automatically.', { size: 17, weight: 700, fill: '#E2E8F0', font: FB });

  const dc3 = G(dcG); tr(dc3, 0, 146);
  E('rect', { x: -326, y: -50, width: 652, height: 100, rx: 14, fill: 'rgba(90,180,224,0.14)', stroke: ZH.sky, 'stroke-width': 3 }, dc3);
  T(dc3, -304, -14, 'ALREADY ORDERED? Slip **了** inside **点 + 菜**:', { size: 21, weight: 800, fill: '#FFFFFF', boldFill: '#5AB4E0' });
  T(dc3, -304, 22, '**我们已经点了菜。**  (Wǒmen yǐjīng diǎn le cài.)', { size: 23, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* 2 & 3. Showpiece: Custom SVG Hawker-Centre & Restaurant Menu Board ('trio' + 'zailai') */
  const menuG = G(d.fg);
  // Wooden hawker/restaurant frame
  E('rect', { x: -362, y: -244, width: 724, height: 488, rx: 22, fill: '#2B1512', stroke: ZH.gold, 'stroke-width': 5 }, menuG);
  E('rect', { x: -346, y: -228, width: 692, height: 54, rx: 12, fill: '#991B1B', stroke: '#F5B731', 'stroke-width': 2.5 }, menuG);
  T(menuG, 0, -192, '🏮  美食菜单 · HAWKER & RESTAURANT MENU  🏮', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const dishes = [
    [-168, -110, '西红柿炒鸡蛋', 'xīhóngshì chǎo jīdàn', '一盘 (plate) · 我想点…', ZH.sky],
    [168, -110, '海南鸡饭 · 冰绿茶', 'hǎinán jīfàn · bīng lǜchá', '一份 / 一杯 · 我要…', ZH.gold],
    [-168, 2, '牛肉面', 'niúròumiàn', '一碗 (bowl) · 来…', ZH.good],
    [168, 2, '饺子 · 苹果汁', 'jiǎozi · píngguǒzhī', '一盘 / 两杯 · 来…', ZH.good],
    [-168, 114, '小笼包', 'xiǎolóngbāo', '再来一盘! (round 2!)', ZH.crimson],
    [168, 114, '米饭', 'mǐfàn', '再来两碗! (2 more!)', ZH.crimson],
  ].map(([x, y, hz, py, tag, col]) => {
    const c = G(menuG); tr(c, x, y);
    const box = E('rect', { x: -158, y: -46, width: 316, height: 92, rx: 14, fill: '#1A243D', stroke: '#475569', 'stroke-width': 2.5 }, c);
    T(c, 0, -12, hz, { size: 24, weight: 800, anchor: 'middle', fill: '#FFF7E8' });
    T(c, 0, 14, py, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(c, 0, 36, tag, { size: 16, weight: 800, anchor: 'middle', fill: col, font: FB });
    return { c, box, col };
  });

  // Live order ticker at bottom of menu board
  E('rect', { x: -344, y: 176, width: 688, height: 52, rx: 12, fill: '#0F172A', stroke: ZH.gold, 'stroke-width': 2.5 }, menuG);
  const tickerTxt = T(menuG, 0, 210, '你们想点什么？ → 点 / 要 / 来', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 4. Container Classifiers Grid + 两 ('measures') */
  const mwG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, mwG);
  T(mwG, 0, -190, 'RESTAURANT CLASSIFIERS (USE 两 liǎng FOR 2!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mwCells = [
    [-218, -94, '一道菜', 'yī dào cài', 'course (四道菜)', ZH.crimson],
    [0, -94, '一份', 'yī fèn', 'portion (一份套餐)', ZH.gold],
    [218, -94, '一碗', 'yī wǎn', 'bowl (牛肉面 / 米饭)', ZH.sky],
    [-218, 42, '一盘', 'yī pán', 'plate (饺子 / 青菜)', ZH.good],
    [0, 42, '两杯', 'liǎng bēi', '2 cups (两, NOT 二!)', ZH.lilac],
    [218, 42, '一瓶 / 一条', 'píng / tiáo', 'bottle / whole fish', ZH.jade],
  ].map(([x, y, hz, py, en, col]) => {
    const b = G(mwG); tr(b, x, y);
    E('rect', { x: -98, y: -56, width: 196, height: 112, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, b);
    T(b, 0, -16, hz, { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 14, py, { size: 17, weight: 700, anchor: 'middle', fill: col, font: FB });
    T(b, 0, 40, en, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return b;
  });
  E('rect', { x: -324, y: 126, width: 648, height: 78, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ZH.gold, 'stroke-width': 2.5 }, mwG);
  T(mwG, 0, 158, 'Example: **我们点了四道菜** · **一条清蒸鱼** · **两杯冰水**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(mwG, 0, 188, 'Always pair 2 + classifier with 两 (liǎng), NEVER 二 (èr)!', { size: 18, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* 5. Worked Ordering Formula ('worked') */
  const workG = G(d.fg);
  const pat = zhPattern(workG, 'GOLDEN ORDERING FORMULA', [
    { role: '1. VERB', hanzi: '来', pinyin: 'lái (bring)', col: ZH.crimson, size: 34 },
    { role: '2. BOWL', hanzi: '一碗牛肉面', pinyin: 'niúròumiàn', col: ZH.gold, size: 24 },
    { role: '3. PLATE', hanzi: '一盘饺子', pinyin: 'jiǎozi', col: ZH.sky, size: 24 },
    { role: '4. 2 CUPS', hanzi: '两杯冰水', pinyin: 'liǎng bēi', col: ZH.good, size: 24 },
  ], { w: 720, stroke: ZH.good });
  tr(pat, 0, -82);
  const wFull = zhHanziCard(workG, '来一碗牛肉面、一盘饺子、两杯冰水。', 'Lái yī wǎn niúròumiàn, yī pán jiǎozi, liǎng bēi bīngshuǐ.', 'Join smoothly with the Chinese listing comma 、 (dùnhào)!', { w: 720, h: 190, hanziSize: 32, pinyinSize: 21, enSize: 20, stroke: ZH.gold });
  tr(wFull, 0, 134);

  /* 6. Closing the Order ('enough') */
  const enCard = zhCard(d.fg,
    '**CLOSING THE ORDER SMOOTHLY**\nServer (**服务员**): **还要别的吗？** (Hái yào bié de ma?)\n(“Would you like anything else?”)\n\nYou (**客人**): **够了，谢谢！** (Gòu le, xièxie!)\n(“That’s enough, thank you!”)',
    { w: 690, size: 26, tab: 'POLITE FINISH', tabCol: '#0F766E', stroke: ZH.jade, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { conf: 'brush', cast: { brush: { x: 255, y: 455, s: 1.02, mood: 'annoyed' } } })
    .shot(at('trio') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('zailai') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('measures') - 0.05, { set: 'room', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { conf: 'chloe', cast: { chloe: { x: 255, y: 465, s: 1.02, mood: 'happy' } } })
    .shot(at('enough') - 0.05, { set: 'room', cast: { tone: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(dcG, at('diancai') + 0.06, end('diancai') + 0.2, 775, 385);
  d.pop(mwG, at('measures') + 0.06, end('measures') + 0.2, 775, 385);
  d.pop(workG, at('worked') + 0.06, end('worked') + 0.2, 780, 385);
  d.pop(enCard, at('enough') + 0.06, end('enough') + 0.25, 775, 365);

  return t => {
    d.upd(t);
    op(dc1, P(t, mid('diancai', 0.06), 0.24, pop));
    op(dc2, P(t, mid('diancai', 0.34), 0.26, pop));
    op(dc3, P(t, mid('diancai', 0.72), 0.26, pop));

    // Menu Board stays up across trio + zailai with dynamic tile highlights!
    const mVis = win(t, at('trio') - 0.05, end('zailai') + 0.22, 0.22);
    op(menuG, mVis);
    if (mVis > 0) {
      tr(menuG, 775, 385, 0.96);
      const inZai = t >= at('zailai') - 0.05;
      let active = [];
      if (!inZai) {
        const f = clamp((t - at('trio')) / Math.max(0.1, end('trio') - at('trio')));
        if (f < 0.36) {
          active = [0];
          setText(tickerTxt, '1. Polite: 我想点一盘西红柿炒鸡蛋。');
        } else if (f < 0.68) {
          active = [1];
          setText(tickerTxt, '2. Hawker: 我要一份海南鸡饭和一杯冰绿茶。');
        } else {
          active = [2, 3];
          setText(tickerTxt, '3. Native: 来一碗牛肉面、一盘饺子、两杯苹果汁！');
        }
      } else {
        active = [4, 5];
        setText(tickerTxt, 'Round 2 (再 + 来): 服务员，再来一盘小笼包，再来两碗米饭！');
      }
      dishes.forEach(({ box, col }, idx) => {
        const on = active.includes(idx);
        attr(box, 'stroke', on ? col : '#475569');
        attr(box, 'stroke-width', on ? 4.5 : 2);
        attr(box, 'fill', on ? '#26375E' : '#151E33');
      });
    }

    mwCells.forEach((b, i) => op(b, P(t, mid('measures', 0.06 + i * 0.12), 0.22, pop)));
  };
});
