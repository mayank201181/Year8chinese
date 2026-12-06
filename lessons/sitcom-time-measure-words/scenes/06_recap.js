/* Scene 6: Save yourself some marks (★). Four memory hooks + six IGCSE exam traps with clear ✗ / ✓ contrasts. */
scene('recap', S => {
  const { at, end } = S;
  const d = zhDirector(S);

  d.add('stage', zhStageBg(d.bg));
  d.who('chloe'); d.who('laoshi'); d.who('tone'); d.who('brush'); d.who('bao');

  const cIntro = zhCard(d.fg, '**Save Yourself Some Marks!**\n4 visual memory hooks + 6 classic IGCSE traps\nfor dates, numbers, classifiers & time order.', { w: 700, size: 30, stroke: ZH.gold, tab: 'RECAP ★', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cHooks = zhCard(d.fg, '1. **双** = two hands (**又+又**) → 2 separate items\n2. **本** = tree (**木**) + root bar → bound books\n3. **张** = bow (**弓**) stretched **长** → flat surfaces\n4. **年 · 天 · 分钟** fly solo → **NO 个 allowed!**', { w: 730, size: 27, stroke: ZH.jade, tab: '4 MEMORY HOOKS', tabCol: '#0F766E', boldFill: '#5EEAD4' });
  const cT1 = zhCard(d.fg, '✗ **星期七** · **两月** · **这个年**\n✓ **星期天 / 星期日** · **二月** · **今年**\nCount **昨天 → 今天 → 明天** listening shifts carefully!', { w: 720, size: 28, stroke: ZH.crimson, tab: 'TRAP 1 · CALENDAR', tabCol: '#BE123C', boldFill: '#FFE45C' });
  const cT2 = zhCard(d.fg, '✗ **二十两个人** · **第两课**\n✓ **二十二个人** (22 people) · **第二课** (Lesson 2)\nMulti-digit numbers and **第** ordinals ALWAYS keep **二**!', { w: 720, size: 27, stroke: ZH.lilac, tab: 'TRAP 2 · 二 vs 两', tabCol: '#6D28D9', boldFill: '#FFE45C' });
  const cT3 = zhCard(d.fg, '✗ **一百五** for 105 (casually means **150**!)\n✓ **一百零五** (yìbǎi líng wǔ = 105)\nAlways pronounce **零 (líng)** once across an internal zero gap!', { w: 720, size: 27, stroke: ZH.gold, tab: 'TRAP 3 · ZERO GAP', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cT4 = zhCard(d.fg, '✗ **一双裤子** · **两只鱼** · **一本票**\n✓ **一条裤子** (trousers) · **两条鱼** (fish) · **一张票** (ticket)\nMatch Mandarin **3D visual shape**, never English idioms!', { w: 730, size: 27, stroke: ZH.good, tab: 'TRAP 4 · SHAPES', tabCol: '#15803D', boldFill: '#56D69B' });
  const cT5 = zhCard(d.fg, '✗ **这书** · **那衣服** (dropped classifier!)\n✓ **这本书** · **那件衣服** · **哪双鞋？**\nSpot **哪** (which) by its **口** mouth radical on the left!', { w: 720, size: 27, stroke: ZH.sky, tab: 'TRAP 5 · 这/那/哪', tabCol: '#0284C7', boldFill: '#FFE45C' });
  const cT6 = zhCard(d.fg, '✗ **三个天** · **两个年** · **我学中文在两点**\n✓ **三天** · **两年** · **两点** (2:00) vs **两个小时** (2 hrs)\n**WHEN** before verb (**我两点学中文**) · **HOW LONG** after (**我学一个小时中文**)!', { w: 740, size: 25, stroke: ZH.jade, tab: 'TRAP 6 · TIME SLOTS', tabCol: '#0F766E', boldFill: '#5EEAD4' });

  d.shot(0, { set: 'stage', cast: { laoshi: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { tone: { x: 205, y: 465, s: 0.95, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 460, s: 0.95, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { chloe: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 460, s: 0.95, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 485, s: 0.94, mood: 'happy' } } });

  d.pop(cIntro, at('intro') + 0.08, end('intro') + 0.2, 790, 385);
  d.pop(cHooks, at('hooks') + 0.08, end('hooks') + 0.2, 795, 385);
  d.pop(cT1, at('t1') + 0.08, end('t1') + 0.2, 790, 385);
  d.pop(cT2, at('t2') + 0.08, end('t2') + 0.2, 790, 385);
  d.pop(cT3, at('t3') + 0.08, end('t3') + 0.2, 790, 385);
  d.pop(cT4, at('t4') + 0.08, end('t4') + 0.2, 795, 385);
  d.pop(cT5, at('t5') + 0.08, end('t5') + 0.2, 790, 385);
  d.pop(cT6, at('t6') + 0.08, end('t6') + 0.25, 795, 385);

  return t => d.upd(t);
});
