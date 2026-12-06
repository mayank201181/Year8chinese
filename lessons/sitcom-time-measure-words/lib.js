/* Episode-specific SVG visuals for Tone Patrol Ep 2: Two Trousers Too Many (time-measure-words).
   All top-level helpers start with `tmw` so they never collide with engine/lib.js, kit.js, sitcom.js, or zh.js. */

/* ---------- 1. Chloe's Weekend Shopping / Stinger Checklist Card ---------- */
function tmwShoppingNote(parent, o) {
  o = o || {};
  const w = o.w || 690, h = o.h || 395, g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(18,26,48,0.97)', stroke: o.stroke || ZH.gold, 'stroke-width': 4 }, g);
  // gold binder clip at top
  E('rect', { x: -58, y: -h / 2 - 14, width: 116, height: 28, rx: 8, fill: ZH.gold, stroke: SC_INK, 'stroke-width': 3 }, g);
  const titleT = T(g, 0, -h / 2 + 48, o.title || 'CHLOE’S WEEKEND PLAN', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  const rows = [];
  const nRows = o.nRows || 3;
  const rowH = nRows === 4 ? 72 : 94;
  const startY = -h / 2 + 72;
  for (let i = 0; i < nRows; i++) {
    const ry = startY + i * (rowH + 10);
    const rg = G(g);
    const bg = E('rect', { x: -w / 2 + 24, y: ry, width: w - 48, height: rowH, rx: 14, fill: '#182442', stroke: '#334873', 'stroke-width': 2.5 }, rg);
    const badge = T(rg, -w / 2 + 56, ry + rowH / 2 + 10, '✗', { size: 30, weight: 800, anchor: 'middle', fill: ZH.bad });
    const main = T(rg, -w / 2 + 88, ry + (nRows === 4 ? 30 : 38), '', { size: nRows === 4 ? 25 : 30, weight: 800, fill: '#FFF7E8' });
    const sub = T(rg, -w / 2 + 88, ry + (nRows === 4 ? 57 : 72), '', { size: nRows === 4 ? 19 : 21, weight: 700, fill: '#CBD5E1', font: FB });
    rows.push({ rg, bg, badge, main, sub });
  }
  // optional cute goldfish slippers icon for stinger
  const fishG = G(g); op(fishG, 0);
  [-22, 22].forEach(dx => {
    const fg = G(fishG); tr(fg, dx, 0);
    E('ellipse', { cx: 0, cy: 0, rx: 18, ry: 10, fill: '#FB923C', stroke: SC_INK, 'stroke-width': 2.5 }, fg);
    E('path', { d: 'M16,0 L28,-9 L28,9 Z', fill: '#F97316', stroke: SC_INK, 'stroke-width': 2 }, fg);
    E('circle', { cx: -8, cy: -2, r: 2.5, fill: '#1E293B' }, fg);
  });

  g.set = st => {
    if (st.title) setText(titleT, st.title);
    (st.rows || []).forEach((r, i) => {
      if (!rows[i]) return;
      const on = r.show === undefined ? true : r.show;
      op(rows[i].rg, on ? 1 : 0);
      if (!on) return;
      const hi = st.hi === i;
      const col = r.ok ? ZH.good : r.bad ? ZH.bad : ZH.gold;
      attr(rows[i].bg, 'stroke', hi ? '#FFE45C' : col);
      attr(rows[i].bg, 'stroke-width', hi ? 4 : 2.5);
      attr(rows[i].bg, 'fill', hi ? '#24355E' : '#182442');
      setText(rows[i].badge, r.ok ? '✓' : r.bad ? '✗' : '•');
      attr(rows[i].badge, 'fill', col);
      setText(rows[i].main, r.main || '');
      attr(rows[i].main, 'fill', r.ok ? '#A7F3D0' : r.bad ? '#FECACA' : '#FFF7E8');
      setText(rows[i].sub, r.sub || '');
    });
    if (st.fish) { op(fishG, 1); tr(fishG, w / 2 - 84, startY + 3 * (rowH + 10) + rowH / 2); }
    else op(fishG, 0);
  };
  g.w = w; g.h = h;
  return g;
}

/* ---------- 2. Big-to-Small Date Pyramid / Funnel ---------- */
function tmwDatePyramid(parent) {
  const w = 730, h = 468, g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, g);
  const head = T(g, 0, -h / 2 + 40, 'MANDARIN DATES: BIGGEST  →  SMALLEST', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.8 });

  const specs = [
    { topW: 660, botW: 604, y: -168, col: '#E85D75', fill: '#3A1522', label: '1. YEAR · 年 (nián)' },
    { topW: 590, botW: 536, y: -84,  col: '#F5B731', fill: '#3B2B10', label: '2. MONTH · 月 (yuè)' },
    { topW: 522, botW: 470, y: 0,    col: '#2EC4B6', fill: '#0F3331', label: '3. DATE · 号 / 日 (hào / rì)' },
    { topW: 456, botW: 410, y: 84,   col: '#5AB4E0', fill: '#102B40', label: '4. WEEKDAY · 星期 (xīngqī)' },
  ];
  const tiers = specs.map((sp, i) => {
    const tg = G(g);
    const th = 72;
    const d = `M${-sp.topW / 2},${sp.y} L${sp.topW / 2},${sp.y} L${sp.botW / 2},${sp.y + th} L${-sp.botW / 2},${sp.y + th} Z`;
    const box = E('path', { d, fill: sp.fill, stroke: sp.col, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, tg);
    const tag = T(tg, 0, sp.y + 24, sp.label, { size: 17, weight: 800, anchor: 'middle', fill: sp.col, font: FB });
    const val = T(tg, 0, sp.y + 57, '', { size: 24, weight: 800, anchor: 'middle', fill: '#FFF7E8' });
    return { tg, box, tag, val, sp, i };
  });

  const footBg = E('rect', { x: -330, y: 170, width: 660, height: 48, rx: 12, fill: '#1C2A4A', stroke: '#475E8E', 'stroke-width': 2 }, g);
  const footT = T(g, 0, 202, '', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  g.set = st => {
    if (st.head) setText(head, st.head);
    const vals = st.vals || ['XXXX年', '1–12 + 月', '1–31 + 号 / 日', '星期一–六 · 天/日'];
    tiers.forEach((trItem, i) => {
      const show = st.reveal === undefined ? 1 : clamp((st.reveal - i) * 2.2);
      op(trItem.tg, show);
      setText(trItem.val, vals[i] || '');
      const hi = st.active === i;
      attr(trItem.box, 'stroke-width', hi ? 5.5 : 3);
      attr(trItem.box, 'stroke', hi ? '#FFE45C' : trItem.sp.col);
    });
    const hasFoot = !!st.foot;
    op(footBg, hasFoot ? 1 : 0); op(footT, hasFoot ? 1 : 0);
    if (hasFoot) setText(footT, st.foot);
  };
  g.set({});
  g.w = w; g.h = h;
  return g;
}

/* ---------- 3. Five-Day Relative Timeline + Relative Years ---------- */
function tmwFiveDayLine(parent) {
  const w = 740, h = 420, g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.sky, 'stroke-width': 4 }, g);
  T(g, 0, -h / 2 + 42, 'SYMMETRIC 5-DAY TIMELINE AROUND 今天', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const rail = E('line', { x1: -290, y1: -32, x2: 290, y2: -32, stroke: '#526D9E', 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
  const days = [
    { x: -290, hz: '前天', py: 'qiántiān', en: '-2d (2 days ago)', col: '#94A3B8', r: 14 },
    { x: -145, hz: '昨天', py: 'zuótiān',  en: '-1d (yesterday)',  col: ZH.sky,    r: 15 },
    { x: 0,    hz: '今天', py: 'jīntiān',  en: 'TODAY',            col: ZH.crimson, r: 20 },
    { x: 145,  hz: '明天', py: 'míngtiān', en: '+1d (tomorrow)',   col: ZH.good,   r: 15 },
    { x: 290,  hz: '后天', py: 'hòutiān',  en: '+2d (day after)',  col: ZH.gold,   r: 14 },
  ];
  const nodes = days.map(d => {
    const ng = G(g); tr(ng, d.x, -32);
    E('circle', { r: d.r + 7, fill: glow(d.col), opacity: 0.45 }, ng);
    E('circle', { r: d.r, fill: d.col, stroke: '#FFF7E8', 'stroke-width': 3 }, ng);
    T(ng, 0, -34, d.hz, { size: d.x === 0 ? 32 : 27, weight: 800, anchor: 'middle', fill: d.x === 0 ? '#FFE45C' : '#FFFFFF' });
    T(ng, 0, 44, d.py, { size: 19, weight: 700, anchor: 'middle', fill: d.col, font: FB });
    T(ng, 0, 68, d.en, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return ng;
  });

  // Relative years bar
  const yrG = G(g);
  E('rect', { x: -336, y: 74, width: 672, height: 110, rx: 16, fill: '#182442', stroke: ZH.gold, 'stroke-width': 3 }, yrG);
  T(yrG, 0, 102, 'RELATIVE YEARS  ·  NEVER WRITE 这个年!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const yrs = [
    { x: -215, hz: '去年', py: 'qùnián · last year', col: ZH.sky },
    { x: 0,    hz: '今年', py: 'jīnnián · this year', col: ZH.good },
    { x: 215,  hz: '明年', py: 'míngnián · next year', col: ZH.gold },
  ];
  yrs.forEach(y => {
    T(yrG, y.x, 140, y.hz, { size: 30, weight: 800, anchor: 'middle', fill: y.col });
    T(yrG, y.x, 168, y.py, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });

  g.set = st => {
    const p = st.p === undefined ? 1 : clamp(st.p);
    attr(rail, 'x1', -290 * p); attr(rail, 'x2', 290 * p);
    // Reveal center (index 2), then +-1 (1,3), then +-2 (0,4)
    const dist = [2, 1, 0, 1, 2];
    nodes.forEach((ng, i) => op(ng, clamp((p - dist[i] * 0.22) * 3)));
    op(yrG, st.yearP === undefined ? 1 : clamp(st.yearP));
  };
  g.set({ p: 1, yearP: 1 });
  g.w = w; g.h = h;
  return g;
}

/* ---------- 4. 二 (èr) vs 两 (liǎng) Decision Flowchart ---------- */
function tmwErLiangFlow(parent) {
  const w = 744, h = 456, g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, g);

  // Top decision pill
  E('rect', { x: -230, y: -206, width: 460, height: 58, rx: 16, fill: '#223257', stroke: '#FFE45C', 'stroke-width': 3.5 }, g);
  T(g, 0, -169, 'Need to say "2" in Mandarin?', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Branch paths
  const pLeft = E('path', { d: 'M-110,-148 Q-175,-124 -175,-84', fill: 'none', stroke: ZH.good, 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  const pRight = E('path', { d: 'M110,-148 Q175,-124 175,-84', fill: 'none', stroke: ZH.bad, 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  const dotL = E('circle', { r: 7, fill: '#A7F3D0' }, g);
  const dotR = E('circle', { r: 7, fill: '#FECACA' }, g);

  // Left card: 两 (liǎng)
  const leftG = G(g);
  const leftBox = E('rect', { x: -348, y: -82, width: 334, height: 286, rx: 18, fill: '#0E2E24', stroke: ZH.good, 'stroke-width': 4 }, leftG);
  T(leftG, -181, -40, 'Use 两 (liǎng)', { size: 30, weight: 800, anchor: 'middle', fill: ZH.good });
  T(leftG, -181, -10, 'Standalone "2" + MW / 千', { size: 19, weight: 800, anchor: 'middle', fill: '#A7F3D0', font: FB });
  E('line', { x1: -324, y1: 6, x2: -38, y2: 6, stroke: ZH.good, 'stroke-width': 2, opacity: 0.45 }, leftG);
  const lLines = [
    '• 两个人 · 两本书',
    '• 两杯水 · 两只猫',
    '• 两点 (2:00) · 两个小时',
    '• 两千 (2,000) · 两百',
  ];
  lLines.forEach((ln, i) => T(leftG, -326, 44 + i * 40, ln, { size: 22, weight: 700, fill: '#F8FAFC', font: FB }));

  // Right card: 二 (èr)
  const rightG = G(g);
  const rightBox = E('rect', { x: 14, y: -82, width: 334, height: 286, rx: 18, fill: '#34131D', stroke: ZH.bad, 'stroke-width': 4 }, rightG);
  T(rightG, 181, -40, 'Use 二 (èr)', { size: 30, weight: 800, anchor: 'middle', fill: '#FF7B89' });
  T(rightG, 181, -10, 'Digits, Dates, 第 & 12 / 20 / 22', { size: 19, weight: 800, anchor: 'middle', fill: '#FECACA', font: FB });
  E('line', { x1: 38, y1: 6, x2: 324, y2: 6, stroke: ZH.bad, 'stroke-width': 2, opacity: 0.45 }, rightG);
  const rLines = [
    '• 二月 · 二号 · 星期二',
    '• 第二 (2nd) · 二楼',
    '• 二十二路 · 二〇二号',
    '• 十二个人 · 二十二个人',
  ];
  rLines.forEach((ln, i) => T(rightG, 36, 44 + i * 40, ln, { size: 22, weight: 700, fill: '#F8FAFC', font: FB }));

  g.set = st => {
    const focus = st.focus || 'both', t = st.t || 0;
    const onL = focus === 'both' || focus === 'liang';
    const onR = focus === 'both' || focus === 'er';
    op(leftG, onL ? 1 : 0.36); op(pLeft, onL ? 1 : 0.3);
    op(rightG, onR ? 1 : 0.36); op(pRight, onR ? 1 : 0.3);
    attr(leftBox, 'stroke-width', focus === 'liang' ? 5.5 : 3.5);
    attr(rightBox, 'stroke-width', focus === 'er' ? 5.5 : 3.5);
    const f = (t * 0.9) % 1;
    // Animate flow beads down active paths
    op(dotL, onL ? 1 : 0);
    tr(dotL, lerp(-110, -175, easeOut(f)), lerp(-148, -84, f));
    op(dotR, onR ? 1 : 0);
    tr(dotR, lerp(110, 175, easeOut(f)), lerp(-148, -84, f));
  };
  g.set({});
  g.w = w; g.h = h;
  return g;
}

/* ---------- 5. Singapore Hawker Centre Lunch Tray ---------- */
function tmwHawkerTray(parent) {
  const w = 740, h = 440, g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 24, fill: 'rgba(20,28,48,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, g);
  // Inner tray deck
  E('rect', { x: -w / 2 + 20, y: -h / 2 + 64, width: w - 40, height: 274, rx: 18, fill: '#192643', stroke: '#3B5282', 'stroke-width': 2.5 }, g);
  T(g, 0, -h / 2 + 42, 'SINGAPORE HAWKER ORDER  ·  CONTAINERS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Item 1: Plate of chicken rice (一盘鸡饭)
  const it1 = G(g); tr(it1, -222, -24);
  E('ellipse', { cx: 0, cy: 16, rx: 78, ry: 34, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 4 }, it1);
  E('ellipse', { cx: 0, cy: 14, rx: 58, ry: 22, fill: '#FEF3C7' }, it1);
  // rice mound + chicken slices + cucumber
  E('path', { d: 'M-44,14 Q-20,-24 8,14 Z', fill: '#FFFBEB', stroke: '#D97706', 'stroke-width': 2 }, it1);
  E('rect', { x: 4, y: -4, width: 38, height: 18, rx: 6, fill: '#F59E0B', stroke: '#92400E', 'stroke-width': 2 }, it1);
  E('circle', { cx: -32, cy: 20, r: 9, fill: '#22C55E', stroke: '#15803D', 'stroke-width': 2 }, it1);
  E('circle', { cx: -16, cy: 24, r: 9, fill: '#22C55E', stroke: '#15803D', 'stroke-width': 2 }, it1);
  T(it1, 0, 82, '一盘鸡饭', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(it1, 0, 110, 'yì pán jīfàn (plate)', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Item 2: Bowl of soup (一碗汤)
  const it2 = G(g); tr(it2, 0, -24);
  E('path', { d: 'M-64,-6 C-62,48 62,48 64,-6 Z', fill: '#0F766E', stroke: '#99F6E4', 'stroke-width': 3.5 }, it2);
  E('ellipse', { cx: 0, cy: -6, rx: 64, ry: 18, fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 3 }, it2);
  E('circle', { cx: -18, cy: -6, r: 5, fill: '#22C55E' }, it2);
  E('circle', { cx: 14, cy: -2, r: 5, fill: '#22C55E' }, it2);
  const steam = heatWaves(it2, { n: 3, h: 42, spacing: 18, color: '#E2E8F0', width: 3.5 });
  tr(steam, 0, -20);
  T(it2, 0, 82, '一碗汤', { size: 28, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(it2, 0, 110, 'yì wǎn tāng (bowl)', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Item 3: Two cups of iced tea (两杯冰茶)
  const it3 = G(g); tr(it3, 222, -24);
  [-30, 30].forEach(dx => {
    const cg = G(it3); tr(cg, dx, 0);
    E('path', { d: 'M-22,-32 L-17,36 L17,36 L22,-32 Z', fill: '#D97706', stroke: '#FDE68A', 'stroke-width': 3 }, cg);
    E('rect', { x: -11, y: -18, width: 11, height: 11, rx: 2, fill: '#E0F2FE', opacity: 0.85 }, cg);
    E('rect', { x: 2, y: -8, width: 11, height: 11, rx: 2, fill: '#E0F2FE', opacity: 0.85 }, cg);
    E('line', { x1: 6, y1: -50, x2: 2, y2: 18, stroke: '#FF6B8B', 'stroke-width': 4, 'stroke-linecap': 'round' }, cg);
  });
  T(it3, 0, 82, '两杯冰茶', { size: 28, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(it3, 0, 110, 'liǎng bēi bīngchá (2 cups)', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Bottom full sentence bar
  E('rect', { x: -342, y: 146, width: 684, height: 56, rx: 14, fill: '#0E2E2B', stroke: ZH.jade, 'stroke-width': 3 }, g);
  T(g, 0, 183, '我要一盘鸡饭、一碗汤和两杯冰茶。', { size: 25, weight: 800, anchor: 'middle', fill: '#FFF7E8' });

  g.set = st => {
    const t = st.t || 0;
    steam.upd(t);
    const items = [[it1, st.p1 ?? 1, -222], [it2, st.p2 ?? 1, 0], [it3, st.p3 ?? 1, 222]];
    items.forEach(([el, p, x]) => {
      p = clamp(p);
      op(el, p);
      tr(el, x, -24 + (1 - easeOut(p)) * 22, 0.78 + 0.22 * pop(p));
    });
  };
  g.set({});
  g.w = w; g.h = h;
  return g;
}

/* ---------- 6. Shape-Based Classifier Icon Grid (件, 条, 双, 只, 张) ---------- */
function tmwShapeGrid(parent) {
  const w = 760, h = 468, g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, g);
  T(g, 0, -h / 2 + 40, '3D VISUAL SHAPE & PAIR CLASSIFIERS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.8 });

  const specs = [
    {
      hz: '件', py: 'jiàn', tag: 'Tops', col: '#E85D75', fill: '#341320',
      ex: ['衬衫', '毛衣', '外套'],
      icon: ig => {
        // shirt silhouette
        E('path', { d: 'M-16,-24 L-34,-12 L-24,4 L-16,-2 L-16,26 L16,26 L16,-2 L24,4 L34,-12 L16,-24 L8,-16 L-8,-16 Z', fill: '#F43F5E', stroke: '#FFF7E8', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, ig);
      },
    },
    {
      hz: '条', py: 'tiáo', tag: 'Long', col: '#F5B731', fill: '#36270F',
      ex: ['裤子!', '裙子', '鱼 · 路'],
      icon: ig => {
        // trousers silhouette + small wavy ribbon tail
        E('path', { d: 'M-18,-26 L18,-26 L22,26 L6,26 L0,-2 L-6,26 L-22,26 Z', fill: '#F59E0B', stroke: '#FFF7E8', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, ig);
      },
    },
    {
      hz: '双', py: 'shuāng', tag: 'Pairs', col: '#56D69B', fill: '#0F3024',
      ex: ['鞋', '袜子', '筷子'],
      icon: ig => {
        // two separate matching shoes side by side
        [-18, 18].forEach(dx => {
          E('path', { d: `M${dx - 11},-10 L${dx + 2},-10 L${dx + 5},6 L${dx + 14},10 L${dx + 14},18 L${dx - 12},18 Z`, fill: '#10B981', stroke: '#FFF7E8', 'stroke-width': 2.3, 'stroke-linejoin': 'round' }, ig);
        });
      },
    },
    {
      hz: '只', py: 'zhī', tag: 'Critters', col: '#5AB4E0', fill: '#10293E',
      ex: ['狗 · 猫', '小鸟', '一只鞋'],
      icon: ig => {
        // cute cat head silhouette
        E('path', { d: 'M-20,-6 L-22,-26 L-8,-14 Q0,-18 8,-14 L22,-26 L20,-6 C24,14 14,24 0,24 C-14,24 -24,14 -20,-6 Z', fill: '#38BDF8', stroke: '#FFF7E8', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, ig);
        E('circle', { cx: -7, cy: 0, r: 3, fill: '#0F172A' }, ig);
        E('circle', { cx: 7, cy: 0, r: 3, fill: '#0F172A' }, ig);
      },
    },
    {
      hz: '张', py: 'zhāng', tag: 'Flat', col: '#A882FF', fill: '#22173D',
      ex: ['纸 · 票', '桌子', '床'],
      icon: ig => {
        // flat cinema ticket card
        E('rect', { x: -28, y: -18, width: 56, height: 36, rx: 6, fill: '#A855F7', stroke: '#FFF7E8', 'stroke-width': 2.5 }, ig);
        E('line', { x1: -12, y1: -18, x2: -12, y2: 18, stroke: '#FFF7E8', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, ig);
        E('line', { x1: -2, y1: -5, x2: 18, y2: -5, stroke: '#FDE68A', 'stroke-width': 3 }, ig);
        E('line', { x1: -2, y1: 6, x2: 14, y2: 6, stroke: '#FDE68A', 'stroke-width': 3 }, ig);
      },
    },
  ];

  const cw = 136, gap = 10, x0 = -360;
  const cols = specs.map((sp, i) => {
    const cx = x0 + i * (cw + gap) + cw / 2;
    const cg = G(g); tr(cg, cx, 18);
    const box = E('rect', { x: -cw / 2, y: -178, width: cw, height: 364, rx: 16, fill: sp.fill, stroke: sp.col, 'stroke-width': 3 }, cg);
    const ig = G(cg); tr(ig, 0, -124);
    sp.icon(ig);
    T(cg, 0, -48, sp.hz, { size: 44, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(cg, 0, -14, sp.py, { size: 21, weight: 800, anchor: 'middle', fill: sp.col, font: FB });
    T(cg, 0, 14, sp.tag, { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    E('line', { x1: -cw / 2 + 16, y1: 30, x2: cw / 2 - 16, y2: 30, stroke: sp.col, 'stroke-width': 2, opacity: 0.5 }, cg);
    sp.ex.forEach((e, k) => T(cg, 0, 68 + k * 42, e, { size: 21, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    return { cg, box, cx, sp };
  });

  g.set = st => {
    const act = st.active === undefined ? -1 : st.active;
    cols.forEach((c, i) => {
      const hi = act === i;
      op(c.cg, act < 0 || hi ? 1 : 0.36);
      tr(c.cg, c.cx, hi ? 8 : 18, hi ? 1.04 : 1);
      attr(c.box, 'stroke', hi ? '#FFE45C' : c.sp.col);
      attr(c.box, 'stroke-width', hi ? 5 : 3);
    });
  };
  g.set({});
  g.w = w; g.h = h;
  return g;
}

/* ---------- 7. Film-Script Word Order Rail (WHEN before verb vs HOW LONG after verb) ---------- */
function tmwTimeRail(parent) {
  const w = 754, h = 446, g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(16,24,44,0.97)', stroke: ZH.gold, 'stroke-width': 4 }, g);
  T(g, 0, -h / 2 + 40, 'FILM-SCRIPT ORDER: WHEN vs HOW LONG', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.6 });

  const buildTrack = (yCenter, label, accent, blocks, sub) => {
    const tg = G(g); tr(tg, 0, yCenter);
    const frame = E('rect', { x: -352, y: -82, width: 704, height: 168, rx: 16, fill: '#17233E', stroke: accent, 'stroke-width': 3 }, tg);
    T(tg, -332, -52, label, { size: 19, weight: 800, fill: accent, font: FB });
    let x = -332;
    blocks.forEach(b => {
      E('rect', { x, y: -36, width: b.w, height: 76, rx: 12, fill: b.hi ? accent : '#223257', stroke: b.col || accent, 'stroke-width': b.hi ? 3.5 : 2 }, tg);
      T(tg, x + b.w / 2, -12, b.role, { size: 14, weight: 800, anchor: 'middle', fill: b.hi ? '#0F1526' : (b.col || '#CBD5E1'), font: FB });
      T(tg, x + b.w / 2, 24, b.hz, { size: 28, weight: 800, anchor: 'middle', fill: b.hi ? '#0F1526' : '#FFFFFF' });
      x += b.w + 10;
    });
    T(tg, 0, 68, sub, { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { tg, frame, accent };
  };

  const trWhen = buildTrack(
    -74,
    '1. POINT IN TIME (WHEN?)  →  BEFORE THE VERB (NO 在!)',
    ZH.sky,
    [
      { w: 100, role: 'SUBJ', hz: '我', col: '#94A3B8' },
      { w: 224, role: 'WHEN (POINT)', hz: '上午八点', hi: true },
      { w: 124, role: 'VERB', hz: '上', col: ZH.gold },
      { w: 186, role: 'OBJECT', hz: '中文课', col: '#94A3B8' },
    ],
    'Wǒ shàngwǔ bā diǎn shàng Zhōngwén kè. — Chinese class at 8:00 am'
  );

  const trDur = buildTrack(
    114,
    '2. TIME DURATION (HOW LONG?)  →  AFTER THE VERB',
    ZH.good,
    [
      { w: 136, role: 'SUBJ + FREQ', hz: '我每天', col: '#94A3B8' },
      { w: 112, role: 'VERB', hz: '学', col: ZH.gold },
      { w: 236, role: 'HOW LONG (DUR)', hz: '一个小时', hi: true },
      { w: 150, role: 'OBJECT', hz: '中文', col: '#94A3B8' },
    ],
    'Wǒ měitiān xué yí gè xiǎoshí Zhōngwén. — Study Chinese for 1 hr daily'
  );

  g.set = st => {
    const f = st.focus || 'both';
    op(trWhen.tg, f === 'both' || f === 'when' ? 1 : 0.34);
    op(trDur.tg, f === 'both' || f === 'dur' ? 1 : 0.34);
    attr(trWhen.frame, 'stroke-width', f === 'when' ? 5 : 3);
    attr(trDur.frame, 'stroke-width', f === 'dur' ? 5 : 3);
  };
  g.set({});
  g.w = w; g.h = h;
  return g;
}
