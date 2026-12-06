/* Scene 3: Seeing the doctor: 看医生, 吃药, 打针 (clinic).
   Showpieces:
   1. 拿药 vs 吃药 / 喝中药 Trap Comparison
   2. Singapore GP Clinic (诊所 + MC 病假单) vs Hospital (医院) & Chinatown TCM (中药行)
   3. 5-Step Clinic Visit Flowchart (先…然后…最后…) + Surname-First 王医生 / 陈护士
   4. Custom Doctor-Patient Clinic Roleplay Cards (Dr Wang & Chloe) + STPV + 戴口罩 (NEVER 穿口罩!)
   5. Character Hooks: 休 (亻 + 木) & 药 (艹 + 约)
   6. Glowing Chinese Prescription Card (饭后吃药，一天三次，一次两片) + Exam Maths Trap (3 × 2 = 6 片药!)
   7. Worked Prescription Translation Card. */
scene('clinic', S => {
  const { at, end, mid } = S;
  const d = zhDirector(S);

  d.add('room', zhClassroom(d.bg));
  d.add('stage', zhStageBg(d.bg));
  d.who('chloe'); d.who('bao'); d.who('laoshi'); d.who('brush'); d.who('tone');

  /* 1. 拿药 vs 吃药 Trap ('chiyao') */
  const yaoCmp = zhCompare(d.fg,
    { title: '✗ 拿药 (ná yào) = COLLECT', body: '**拿药** = pick up your prescription bag at the pharmacy counter!\n\nNEVER use **拿药** to mean swallowing pills!' },
    { title: '✓ 吃药 (chī yào) = SWALLOW', body: '**吃药** = literally “eat medicine” (pills, tablets, syrup)!\n\n**喝中药** (hē zhōngyào) = drink liquid herbal medicine!' },
    { w: 740 });

  /* 2. Singapore GP Clinic vs China Hospital & Chinatown TCM ('singapore') */
  const sgG = G(d.fg);
  E('rect', { x: -355, y: -234, width: 710, height: 468, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.jade, 'stroke-width': 4 }, sgG);
  T(sgG, 0, -186, 'WHERE TO SEE A DOCTOR · SINGAPORE & CHINA', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sgRows = [
    ['诊所 zhěnsuǒ · SINGAPORE', 'Neighbourhood GP clinic (家庭诊所) → issues official **MC (病假单)**!', ZH.jade],
    ['医院 yīyuàn · CHINA', 'Hospital outpatient department — families go directly here!', ZH.sky],
    ['中药行 · CHINATOWN 牛车水', 'TCM halls: check pulse **把脉**, tongue **看舌头**, & heatiness **上火**!', ZH.gold],
  ].map(([hd, bd, col], i) => {
    const r = G(sgG); tr(r, 0, -90 + i * 116);
    E('rect', { x: -324, y: -44, width: 648, height: 92, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -300, -10, hd, { size: 22, weight: 800, fill: col });
    T(r, -300, 24, bd, { size: 18, weight: 700, fill: '#F1F5F9', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* 3. 5-Step Clinic Visit Flowchart ('chain') */
  const chG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, chG);
  T(chG, 0, -196, 'CLINIC VISIT CHAIN · 先…然后…最后…', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cSteps = [
    ['1. 先 · 去看医生 / 去看病', 'qù kàn yīshēng · Surname first: 王医生 (Dr Wang), 陈护士!', ZH.sky],
    ['2. 护士量体温', 'hùshi liáng tǐwēn · Nurse takes temperature (2nd tone liáng!)', ZH.gold],
    ['3. 然后 · 医生检查身体 / 嗓子', 'yīshēng jiǎnchá sǎngzi · Doctor examines you', ZH.jade],
    ['4. 打针 或者 开药', 'dǎzhēn (injection) huòzhě kāi yào (prescribe medicine)', ZH.crimson],
    ['5. 最后 · 吃药 & 在家休息', 'chī yào & zài jiā xiūxi · Take medicine & rest at home', ZH.good],
  ].map(([hd, sub, col], i) => {
    const r = G(chG); tr(r, 0, -130 + i * 74);
    E('rect', { x: -326, y: -30, width: 652, height: 60, rx: 12, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.6 }, r);
    T(r, -306, -3, hd, { size: 21, weight: 800, fill: '#FFFFFF' });
    T(r, -306, 20, sub, { size: 16, weight: 700, fill: col, font: FB });
    return r;
  });

  /* 4. Showpiece: Doctor-Patient Clinic Roleplay Cards ('roleplay') */
  const rpG = G(d.fg);
  E('rect', { x: -358, y: -244, width: 716, height: 488, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, rpG);
  T(rpG, 0, -200, 'GP CLINIC ROLEPLAY · 王医生 & CHLOE', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bubble 1: Dr Wang
  const b1 = G(rpG); tr(b1, 0, -126);
  E('rect', { x: -326, y: -42, width: 540, height: 84, rx: 16, fill: 'rgba(46,196,182,0.18)', stroke: ZH.jade, 'stroke-width': 3 }, b1);
  T(b1, -306, -12, '王医生 (Dr Wang):  你哪里不舒服？先量体温。', { size: 21, weight: 800, fill: '#FFFFFF' });
  T(b1, -306, 20, 'Nǐ nǎlǐ bù shūfu? Xiān liáng tǐwēn.  (Where unwell? Check temp!)', { size: 16, weight: 700, fill: '#99F6E4', font: FB });

  // Bubble 2: Patient Chloe
  const b2 = G(rpG); tr(b2, 0, -24);
  E('rect', { x: -214, y: -42, width: 540, height: 84, rx: 16, fill: 'rgba(245,183,49,0.18)', stroke: ZH.gold, 'stroke-width': 3 }, b2);
  T(b2, -194, -12, 'Chloe:  我今天早上在诊所看病，发烧，嗓子疼。', { size: 20, weight: 800, fill: '#FFFFFF' });
  T(b2, -194, 20, 'Golden STPV: Subject + Time (今天早上) + Place (在诊所) + Verb!', { size: 16, weight: 700, fill: '#FDE68A', font: FB });

  // Bubble 3: Dr Wang prescribes
  const b3 = G(rpG); tr(b3, 0, 78);
  E('rect', { x: -326, y: -40, width: 540, height: 80, rx: 16, fill: 'rgba(46,196,182,0.18)', stroke: ZH.jade, 'stroke-width': 3 }, b3);
  T(b3, -306, -10, '王医生:  检查好了，给你开药。妈妈带去医院也行。', { size: 20, weight: 800, fill: '#FFFFFF' });
  T(b3, -306, 20, 'Examined! Prescribing medicine (开药) — rest well at home.', { size: 16, weight: 700, fill: '#99F6E4', font: FB });

  // Mask etiquette strip at bottom
  const maskBar = G(rpG); tr(maskBar, 0, 174);
  E('rect', { x: -326, y: -38, width: 652, height: 76, rx: 14, fill: 'rgba(232,93,117,0.2)', stroke: ZH.crimson, 'stroke-width': 3 }, maskBar);
  T(maskBar, 0, -6, 'MASK RULE:  **戴口罩** (dài kǒuzhào) ✓   vs   **穿口罩** ✗', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(maskBar, 0, 24, 'Masks, glasses, hats & scarves are accessories → ALWAYS **戴**!', { size: 17, weight: 700, anchor: 'middle', fill: '#FECDD3', boldFill: '#56D69B', font: FB });

  /* 5. Visual Character Hooks: 休 & 药 ('hooks') */
  const hkG = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.lilac, 'stroke-width': 4 }, hkG);
  T(hkG, 0, -178, '2 UNFORGETTABLE CHARACTER HOOKS', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const hk1 = G(hkG); tr(hk1, -166, 20);
  E('rect', { x: -154, y: -158, width: 308, height: 326, rx: 18, fill: '#1C2A4A', stroke: ZH.good, 'stroke-width': 3.5 }, hk1);
  T(hk1, 0, -76, '休', { size: 78, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hk1, 0, -24, 'xiū  (in 休息 · rest)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(hk1, 0, 22, '**亻** (person) + **木** (tree)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(hk1, 0, 66, 'A person leaning against\na shady tree = REST!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const hk2 = G(hkG); tr(hk2, 166, 20);
  E('rect', { x: -154, y: -158, width: 308, height: 326, rx: 18, fill: '#1C2A4A', stroke: ZH.gold, 'stroke-width': 3.5 }, hk2);
  T(hk2, 0, -76, '药', { size: 78, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hk2, 0, -24, 'yào  (in 吃药 · medicine)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(hk2, 0, 22, '**艹** (herbs) + **约**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(hk2, 0, 66, 'Grass & herbs crown on top\n= herbal medicine (中药)!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 6. Showpiece: Prescription Card (一天三次，一次两片) + Maths Trap ('label' & 'mathstrap') */
  const rxG = G(d.fg);
  // Crisp white medical bottle label card!
  E('rect', { x: -355, y: -244, width: 710, height: 488, rx: 22, fill: '#FFFDF7', stroke: '#0F766E', 'stroke-width': 6 }, rxG);
  E('rect', { x: -335, y: -224, width: 670, height: 58, rx: 12, fill: '#0F766E' }, rxG);
  // Medical cross icon on header
  E('rect', { x: -312, y: -205, width: 22, height: 8, rx: 2, fill: '#FFFFFF' }, rxG);
  E('rect', { x: -305, y: -212, width: 8, height: 22, rx: 2, fill: '#FFFFFF' }, rxG);
  T(rxG, 12, -186, 'PRESCRIPTION CARD · 医嘱吃药说明', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Main Mandarin Prescription Line
  E('rect', { x: -324, y: -148, width: 648, height: 112, rx: 14, fill: '#F0FDFA', stroke: '#0D9488', 'stroke-width': 3 }, rxG);
  T(rxG, 0, -96, '饭后吃药，一天三次，一次两片。', { size: 34, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(rxG, 0, -56, 'Fànhòu chī yào, yì tiān sān cì, yí cì liǎng piàn.', { size: 21, weight: 700, anchor: 'middle', fill: '#0F766E', font: FB });

  // 3 Breakdown chips (Big -> Small!)
  const rxParts = [
    ['饭后吃药', 'After meals (饭前 = before)', '#0369A1', '#E0F2FE'],
    ['一天三次', '3 times a day (Big→Small)', '#B45309', '#FEF3C7'],
    ['一次两片', '2 tablets/dose (两, NOT 二!)', '#BE123C', '#FFE4E6'],
  ].map(([hz, en, bd, bg], i) => {
    const p = G(rxG); tr(p, -218 + i * 218, 22);
    E('rect', { x: -102, y: -42, width: 204, height: 84, rx: 12, fill: bg, stroke: bd, 'stroke-width': 2.8 }, p);
    T(p, 0, -6, hz, { size: 24, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(p, 0, 24, en, { size: 14, weight: 700, anchor: 'middle', fill: bd, font: FB });
    return p;
  });

  // Extra note line (warm water)
  T(rxG, 0, 88, '用温水吃药 (yòng wēnshuǐ chī yào) — Take with warm water', { size: 18, weight: 700, anchor: 'middle', fill: '#475569', font: FB });

  // Maths Trap Box (reveals on 'mathstrap'!)
  const mathBox = G(rxG); tr(mathBox, 0, 166);
  E('rect', { x: -324, y: -56, width: 648, height: 112, rx: 16, fill: '#991B1B', stroke: '#F5B731', 'stroke-width': 4 }, mathBox);
  T(mathBox, 0, -18, 'EXAM MATHS TRAP: HOW MANY IN ONE FULL DAY?', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mathBox, 0, 18, '3 次 × 2 片 = 6 片药 (六片药)  —  NOT 2, NOT 3!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mathBox, 0, 44, 'Check: per dose (一次几片) vs per day (一天一共几片)!', { size: 16, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });

  /* 7. Worked Prescription Translation ('worked') */
  const workCard = zhHanziCard(d.fg, '这种药饭后吃，一天两次，一次一片。', 'Zhè zhǒng yào fànhòu chī, yì tiān liǎng cì, yí cì yí piàn.', 'After meals first · twice/day (两次, 两!) · 1 tablet/dose (片 for flat pills)', { w: 720, h: 250, hanziSize: 33, pinyinSize: 21, enSize: 20, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ZH.good });

  /* Shots */
  d.shot(0, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('singapore') - 0.05, { set: 'stage', cast: { bao: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('chain') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('roleplay') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { brush: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('label') - 0.05, { conf: 'tone', cast: { tone: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('mathstrap') - 0.05, { set: 'stage', cast: { laoshi: { x: 205, y: 495, s: 0.94, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { chloe: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(yaoCmp, at('chiyao') + 0.06, end('chiyao') + 0.2, 775, 375);
  d.pop(sgG, at('singapore') + 0.06, end('singapore') + 0.2, 775, 385);
  d.pop(chG, at('chain') + 0.06, end('chain') + 0.2, 778, 385);
  d.pop(rpG, at('roleplay') + 0.06, end('roleplay') + 0.2, 778, 385);
  d.pop(hkG, at('hooks') + 0.06, end('hooks') + 0.2, 775, 385);
  d.pop(rxG, at('label') + 0.06, end('mathstrap') + 0.2, 778, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 370);

  return t => {
    d.upd(t);
    sgRows.forEach((r, i) => op(r, P(t, mid('singapore', 0.06 + i * 0.22), 0.26, pop)));
    cSteps.forEach((r, i) => op(r, P(t, mid('chain', 0.05 + i * 0.16), 0.24, pop)));

    op(b1, P(t, mid('roleplay', 0.06), 0.24, pop));
    op(b2, P(t, mid('roleplay', 0.26), 0.24, pop));
    op(b3, P(t, mid('roleplay', 0.48), 0.24, pop));
    op(maskBar, P(t, mid('roleplay', 0.66), 0.26, pop));

    op(hk1, P(t, mid('hooks', 0.10), 0.28, pop));
    op(hk2, P(t, mid('hooks', 0.48), 0.28, pop));

    rxParts.forEach((p, i) => op(p, P(t, mid('label', 0.14 + i * 0.22), 0.24, pop)));
    op(mathBox, P(t, at('mathstrap') + 0.12, 0.32, pop));
  };
});
