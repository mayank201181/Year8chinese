/* Chinese kit: recurring cast, sets and visual props of TONE PATROL, the Claude-inspired
   Sitcom for Year 8 Chinese. Bundled after lib.js, kit.js and sitcom.js when META has "kit": ["sitcom", "zh"].
   Every top-level name here starts with `zh` or `ZH`. */

const ZH = {
  ink: '#1E293B', navy: '#0F1526',
  gold: '#F5B731', crimson: '#E85D75', jade: '#2EC4B6', sky: '#5AB4E0',
  lilac: '#A882FF', cream: '#FFF7E8', good: '#56D69B', bad: '#FF6B6B',
};

const ZH_CAST = {
  chloe:  { name: 'CHLOE LIM, 13', role: 'Year 8 · Marina Cove School · Smuggles English word order.' },
  laoshi: { name: 'LǍOSHĪ LIN', role: 'Mandarin Teacher · Turns every grammar trap into one crisp rule.' },
  tone:   { name: 'TONE', role: 'Pitch-contour sprite · Headphones always on · Guarding all 4 tones.' },
  brush:  { name: 'BRUSH', role: 'Calligraphy brush · Defender of measure words, 了, 过 & STPV.' },
  bao:    { name: 'BAO', role: 'Steamed bun · Connects every lesson to hawker centres & daily life.' },
};

const ZH_TINT = {
  chloe:  ['#2B1912', '#523020'], laoshi: ['#0E2E2B', '#1B5751'],
  tone:   ['#331122', '#612141'], brush:  ['#1E1636', '#3A2B66'],
  bao:    ['#33270F', '#5E471B'], narr:   ['#10192E', '#1D2F52'],
};

function zhConf(parent, who) { const c = ZH_TINT[who] || ZH_TINT.narr; return scConfessional(parent, c[0], c[1]); }
function zhLower(parent, kind) { const c = ZH_CAST[kind]; return scLowerThird(parent, c.name, c.role); }

function zhPop(el, t, t0, x, y, s, r) {
  const p = P(t, t0, 0.45, pop);
  op(el, clamp(p * 2.5)); tr(el, x, y, Math.max(0.01, (s || 1) * (0.6 + 0.4 * p)), r);
  return p;
}
function zhOut(el, t, t0, t1, x, y, s, r) {
  const p = P(t, t0, 0.45, pop), v = clamp(p * 2.5) * (1 - P(t, t1, 0.25, linear));
  op(el, v); if (v > 0) tr(el, x, y, Math.max(0.01, (s || 1) * (0.6 + 0.4 * p)), r);
  return v;
}
function zhView(el, k, fx, fy, sx, sy) {
  el.setAttribute('transform', `translate(${sx.toFixed(1)} ${sy.toFixed(1)}) scale(${k.toFixed(4)}) translate(${(-fx).toFixed(1)} ${(-fy).toFixed(1)})`);
}
function zhOutline(t, col, w) {
  t.setAttribute('stroke', col); t.setAttribute('stroke-width', w); t.setAttribute('paint-order', 'stroke'); t.setAttribute('stroke-linejoin', 'round');
  return t;
}
function zhShake(t, t0, amp) {
  const k = t < t0 ? 0 : Math.max(0, 1 - (t - t0) / 0.5) * (amp || 10);
  return [Math.sin(t * 90) * k, Math.cos(t * 77) * k * 0.7];
}

function zhWrap(text, size, maxW, font, weight) {
  const out = [];
  String(text).split('\n').forEach(para => {
    const words = [];
    para.split(/(\*\*[^*]+\*\*)/).forEach(seg => {
      if (!seg) return;
      const bold = seg.startsWith('**');
      (bold ? seg.slice(2, -2) : seg).split(/\s+/).forEach((w, i) => {
        if (w) words.push({ w, bold, glue: !bold && i === 0 && !/^\s/.test(seg) && words.length > 0 });
      });
    });
    const str = ws => {
      let s = '', inB = false;
      ws.forEach((x, i) => {
        const sp = i === 0 || x.glue ? '' : ' ';
        if (x.bold && !inB) { s += sp + '**'; inB = true; s += x.w; }
        else if (!x.bold && inB) { s += '**' + sp + x.w; inB = false; }
        else s += sp + x.w;
      });
      return inB ? s + '**' : s;
    };
    let cur = [];
    words.forEach(x => {
      const tryL = cur.concat([x]);
      if (cur.length && textWidth(str(tryL), size, font || FD, weight || 700) > maxW && !x.glue) { out.push(str(cur)); cur = [x]; }
      else cur = tryL;
    });
    if (cur.length) out.push(str(cur));
  });
  return out;
}

/* ---------- recurring cast ---------- */
function zhCast(parent, kind, o) {
  o = o || {};
  const S = { s: o.s, mood: o.mood };
  let c;
  if (kind === 'chloe') {
    c = scMake(parent, Object.assign(S, { seed: 14, bob: 2.2,
      draw: g => {
        const skin = '#F4C9A5', hair = '#1B1722';
        E('path', { d: 'M-82,-22 Q-92,46 -72,72 L72,72 Q92,46 82,-22 Z', fill: hair, stroke: SC_INK, 'stroke-width': 3.5 }, g);
        E('path', { d: 'M-100,140 Q-96,60 -40,50 L40,50 Q96,60 100,140 Z', fill: '#E85D75', stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-26,50 L0,112 L26,50 Z', fill: '#FFF7E8', stroke: SC_INK, 'stroke-width': 3 }, g);
        E('rect', { x: -18, y: 26, width: 36, height: 28, fill: skin }, g);
        E('ellipse', { cx: 0, cy: -30, rx: 72, ry: 78, fill: skin, stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-74,-34 Q-76,-112 0,-116 Q76,-112 74,-34 Q46,-76 0,-74 Q-46,-76 -74,-34 Z', fill: hair, stroke: SC_INK, 'stroke-width': 3.5 }, g);
        E('circle', { cx: -68, cy: -86, r: 16, fill: '#F5B731', stroke: SC_INK, 'stroke-width': 3 }, g);
      },
      face: { x: 0, y: -22, eye: 14, gap: 50, mouthW: 34, mouthY: 32, lidCol: '#E0B28D' },
      sweat: [[-70, -70], [72, -62]],
    }));
  } else if (kind === 'laoshi') {
    c = scMake(parent, Object.assign(S, { seed: 22, bob: 1.5, mood: o.mood || 'neutral',
      draw: g => {
        const skin = '#F2C6A0', hair = '#1C1A20';
        E('circle', { cx: 0, cy: -116, r: 28, fill: hair, stroke: SC_INK, 'stroke-width': 3.5 }, g);
        E('line', { x1: -44, y1: -124, x2: 44, y2: -108, stroke: '#F5B731', 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
        E('path', { d: 'M-104,140 Q-100,58 -42,48 L42,48 Q100,58 104,140 Z', fill: '#0F766E', stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-30,48 L0,118 L30,48 Z', fill: '#FEF3C7', stroke: SC_INK, 'stroke-width': 3 }, g);
        E('rect', { x: -18, y: 26, width: 36, height: 28, fill: skin }, g);
        E('ellipse', { cx: 0, cy: -32, rx: 72, ry: 80, fill: skin, stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-74,-34 Q-76,-110 0,-114 Q76,-110 74,-34 Q50,-78 0,-76 Q-50,-78 -74,-34 Z', fill: hair, stroke: SC_INK, 'stroke-width': 3.5 }, g);
      },
      face: { x: 0, y: -24, eye: 13.5, gap: 50, mouthW: 34, mouthY: 36, lidCol: '#DBA982' },
      sweat: [[-68, -76], [70, -70]],
    }));
    const gl = G(c.firstChild); tr(gl, 0, -22);
    [-25, 25].forEach(x => E('rect', { x: x - 20, y: -15, width: 40, height: 30, rx: 10, fill: 'rgba(255,255,255,0.12)', stroke: '#F5B731', 'stroke-width': 3.5 }, gl));
    E('line', { x1: -5, y1: 0, x2: 5, y2: 0, stroke: '#F5B731', 'stroke-width': 3.5 }, gl);
  } else if (kind === 'tone') {
    c = scMake(parent, Object.assign(S, { seed: 33, bob: 7, mood: o.mood || 'happy',
      draw: g => {
        // headphones band
        E('path', { d: 'M-92,-16 A92,92 0 0,1 92,-16', fill: 'none', stroke: '#F5B731', 'stroke-width': 12, 'stroke-linecap': 'round' }, g);
        E('rect', { x: -108, y: -32, width: 28, height: 56, rx: 12, fill: '#F5B731', stroke: SC_INK, 'stroke-width': 4 }, g);
        E('rect', { x: 80, y: -32, width: 28, height: 56, rx: 12, fill: '#F5B731', stroke: SC_INK, 'stroke-width': 4 }, g);
        // glowing pink music-orb body
        E('circle', { cx: 0, cy: 0, r: 88, fill: ball('#FF6B8B', '#B81D46'), stroke: SC_INK, 'stroke-width': 5 }, g);
        // 4 tone marks crown
        T(g, 0, -54, '¯  ˊ  ˇ  ˋ', { size: 22, weight: 800, anchor: 'middle', fill: '#FFF7E8' });
      },
      face: { x: 0, y: -4, eye: 15.5, gap: 54, mouthW: 36, mouthY: 40, lidCol: '#D43B5E' },
      sweat: [[-78, -58], [78, -58]],
    }));
  } else if (kind === 'brush') {
    c = scMake(parent, Object.assign(S, { seed: 44, bob: 5, mood: o.mood || 'smug',
      draw: g => {
        // calligraphy bamboo handle + ink tip at bottom
        E('rect', { x: -42, y: -124, width: 84, height: 184, rx: 22, fill: linGrad('#A882FF', '#5B21B6', true), stroke: SC_INK, 'stroke-width': 5 }, g);
        E('rect', { x: -46, y: 40, width: 92, height: 22, rx: 8, fill: '#F5B731', stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-34,62 Q-38,112 0,136 Q38,112 34,62 Z', fill: '#1E293B', stroke: SC_INK, 'stroke-width': 4 }, g);
      },
      face: { x: 0, y: -34, eye: 14, gap: 42, mouthW: 30, mouthY: 36, lidCol: '#7C3AED' },
      sweat: [[-54, -84], [54, -84]],
    }));
  } else if (kind === 'bao') {
    c = scMake(parent, Object.assign(S, { seed: 55, bob: 6, mood: o.mood || 'happy',
      draw: g => {
        // cheerful steamed bun with top pleats
        E('path', { d: 'M-96,46 C-102,-42 -58,-96 0,-102 C58,-96 102,-42 96,46 C92,86 58,96 0,96 C-58,96 -92,86 -96,46 Z', fill: ball('#FFF7E8', '#E9D8B8'), stroke: SC_INK, 'stroke-width': 5 }, g);
        E('path', { d: 'M-24,-96 Q0,-76 24,-96 M-4,-102 L0,-82 M12,-99 L4,-82', fill: 'none', stroke: '#C8B08A', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
        E('circle', { cx: -56, cy: 26, r: 12, fill: '#FF8FA3', opacity: 0.55 }, g);
        E('circle', { cx: 56, cy: 26, r: 12, fill: '#FF8FA3', opacity: 0.55 }, g);
      },
      face: { x: 0, y: 0, eye: 15, gap: 54, mouthW: 34, mouthY: 36, lidCol: '#E5D3B3' },
      sweat: [[-80, -48], [80, -48]],
    }));
  } else throw new Error('zhCast: unknown kind ' + kind);
  return c;
}

/* ---------- title card ---------- */
function zhTitle(parent, epLine) {
  const g = G(parent);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#18132B', '#0B0F1F', true) }, g);
  const logo = G(g); tr(logo, 600, 290);
  const kTag = chip(logo, 'CLAUDE-INSPIRED SITCOM · YEAR 8 CHINESE', { size: 24, fill: '#3B1422', stroke: '#F5B731', sw: 3, color: '#F5B731' });
  tr(kTag, 0, -112);
  const t1 = T(logo, 0, -10, 'TONE PATROL', { size: 96, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 2 });
  zhOutline(t1, '#18132B', 14);
  const ep = T(logo, 0, 74, epLine || 'Episode 1', { size: 38, weight: 700, anchor: 'middle', fill: '#FFF7E8' });
  g.logo = logo; g.ep = ep;
  g.set = p => { const q = pop(clamp(p)); op(logo, clamp(p * 2.5)); tr(logo, 600, 280, Math.max(0.01, 0.72 + 0.28 * q)); };
  g.set(1);
  return g;
}

/* ---------- sets ---------- */
function zhClassroom(parent) {
  const g = G(parent);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#F7EEE0', '#E8D9C3', true) }, g);
  E('rect', { x: 0, y: 590, width: 1200, height: 160, fill: '#946F4B' }, g);
  E('rect', { x: 0, y: 582, width: 1200, height: 10, fill: '#6B4E33' }, g);
  // red lanterns top corners
  [120, 1080].forEach(lx => {
    E('line', { x1: lx, y1: 0, x2: lx, y2: 52, stroke: '#991B1B', 'stroke-width': 4 }, g);
    E('ellipse', { cx: lx, cy: 84, rx: 34, ry: 28, fill: '#DC2626', stroke: '#7F1D1D', 'stroke-width': 3.5 }, g);
    E('rect', { x: lx - 14, y: 52, width: 28, height: 10, rx: 3, fill: '#F5B731' }, g);
    E('rect', { x: lx - 14, y: 108, width: 28, height: 10, rx: 3, fill: '#F5B731' }, g);
  });
  // Mandarin green chalkboard
  E('rect', { x: 320, y: 96, width: 660, height: 356, rx: 10, fill: '#78350F', stroke: '#451A03', 'stroke-width': 4 }, g);
  E('rect', { x: 334, y: 110, width: 632, height: 328, rx: 4, fill: '#153B34' }, g);
  T(g, 945, 144, 'M4 · 中文', { size: 24, weight: 800, anchor: 'end', fill: '#FDE68A' });
  const post = (x, y, w, h, col, lines) => {
    const p = G(g); tr(p, x, y, 1, -2);
    E('rect', { x: 0, y: 0, width: w, height: h, rx: 8, fill: col, stroke: SC_INK, 'stroke-width': 3 }, p);
    lines.forEach((l, k) => T(p, w / 2, 38 + k * 30, l, { size: 21, weight: 800, anchor: 'middle', fill: SC_INK }));
  };
  post(56, 160, 210, 112, '#FDE68A', ['S · T · P · V', '时间 + 地点 + 动词']);
  post(68, 305, 194, 118, '#FECDD3', ['四声 TONES', 'mā má mǎ mà']);
  const desk = G(g); tr(desk, 180, 560);
  E('rect', { x: -145, y: -20, width: 290, height: 26, rx: 4, fill: '#8B5A2B', stroke: '#451A03', 'stroke-width': 4 }, desk);
  E('rect', { x: -135, y: 6, width: 270, height: 110, fill: '#6E4520', stroke: '#451A03', 'stroke-width': 4 }, desk);
  g.upd = () => {};
  return g;
}

function zhStageBg(parent) {
  const g = G(parent);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#151B33', '#0B0F1E', true) }, g);
  E('rect', { x: 0, y: 615, width: 1200, height: 135, fill: '#101529' }, g);
  E('line', { x1: 0, y1: 615, x2: 1200, y2: 615, stroke: '#35487A', 'stroke-width': 3 }, g);
  g.upd = () => {};
  return g;
}

/* ---------- Mandarin-on-screen props ---------- */
function zhCard(parent, text, o) {
  o = o || {};
  const w = o.w || 660, size = o.size || 30, padL = o.icon ? 86 : 38, padTop = o.tab ? 42 : 24;
  const lines = zhWrap(text, size, w - padL - 36, FD, 700);
  const h = Math.max(o.minH || 0, lines.length * size * 1.28 + padTop + 26);
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: o.fill || 'rgba(18,26,48,0.96)', stroke: o.stroke || ZH.gold, 'stroke-width': 4 }, g);
  lines.forEach((l, k) => T(g, -w / 2 + padL, -h / 2 + padTop + size * 0.92 + k * size * 1.28, l, { size, weight: 700, fill: o.color || '#FFFFFF', boldFill: o.boldFill || '#FFE45C' }));
  if (o.icon) tr(o.icon === 'tick' ? tick(g, 18) : cross(g, 15), -w / 2 + 46, 0);
  if (o.tab) { const tb = chip(g, o.tab, { size: 24, fill: o.tabCol || '#B91C1C', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 }); tr(tb, -w / 2 + 26 + tb.w / 2, -h / 2, 1, -2); }
  g.w = w; g.h = h;
  return g;
}

function zhHanziCard(parent, hanzi, pinyin, english, o) {
  o = o || {};
  const w = o.w || 680, h = o.h || 220, accent = o.stroke || ZH.gold, g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(18,26,48,0.97)', stroke: accent, 'stroke-width': 4 }, g);
  if (o.tab) { const tb = chip(g, o.tab, { size: 22, fill: o.tabCol || '#0F766E', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 }); tr(tb, -w / 2 + 24 + tb.w / 2, -h / 2, 1, -2); }
  T(g, 0, -24, hanzi, { size: o.hanziSize || (hanzi.length > 10 ? 36 : 48), weight: 800, anchor: 'middle', fill: '#FFF7E8' });
  T(g, 0, 26, pinyin, { size: o.pinyinSize || 27, weight: 700, anchor: 'middle', fill: accent, font: FB });
  if (english) T(g, 0, 68, english, { size: o.enSize || 24, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  g.w = w; g.h = h;
  return g;
}

function zhPattern(parent, title, blocks, o) {
  o = o || {};
  const w = o.w || 760, h = 205, gap = 14, n = blocks.length, bw = (w - 40 - gap * (n - 1)) / n, g = G(parent);
  const cols = [ZH.sky, ZH.gold, ZH.jade, ZH.crimson, ZH.lilac];
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(16,24,44,0.96)', stroke: o.stroke || ZH.gold, 'stroke-width': 4 }, g);
  T(g, 0, -h / 2 + 38, title, { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  blocks.forEach((b, i) => {
    const bx = -w / 2 + 20 + i * (bw + gap), col = b.col || cols[i % cols.length];
    E('rect', { x: bx, y: -h / 2 + 56, width: bw, height: 126, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, g);
    T(g, bx + bw / 2, -h / 2 + 84, b.role || '', { size: 17, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(g, bx + bw / 2, -h / 2 + 128, b.hanzi || '', { size: b.size || 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, bx + bw / 2, -h / 2 + 162, b.pinyin || '', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  g.w = w; g.h = h;
  return g;
}

function zhCompare(parent, left, right, o) {
  o = o || {};
  const w = o.w || 740, half = w / 2 - 10, g = G(parent);
  const drawCol = (cx, colData, stroke, defaultCol) => {
    const lines = zhWrap(colData.body, 24, half - 40, FB, 700);
    const h = Math.max(225, 76 + lines.length * 34 + 22);
    E('rect', { x: cx - half / 2, y: -h / 2, width: half, height: h, rx: 18, fill: 'rgba(18,26,48,0.96)', stroke, 'stroke-width': 3.5 }, g);
    T(g, cx, -h / 2 + 40, colData.title, { size: 24, weight: 800, anchor: 'middle', fill: stroke });
    lines.forEach((l, i) => T(g, cx - half / 2 + 20, -h / 2 + 80 + i * 34, l, { size: 23, weight: 700, fill: '#F8FAFC', boldFill: defaultCol, font: FB }));
  };
  drawCol(-w / 4 - 4, left, left.col || ZH.bad, '#FCA5A5');
  drawCol(w / 4 + 4, right, right.col || ZH.good, '#56D69B');
  return g;
}

function zhStamp(parent, text, col) {
  col = col || '#EF4444';
  const g = G(parent), inner = G(g);
  const w = textWidth(text, 48, FD, 800) + 60;
  E('rect', { x: -w / 2, y: -42, width: w, height: 84, rx: 12, fill: 'rgba(15,21,38,0.78)', stroke: col, 'stroke-width': 7 }, inner);
  T(inner, 0, 16, text, { size: 48, weight: 800, anchor: 'middle', fill: col, ls: 2 });
  g.set = p => { p = clamp(p); op(g, p > 0 ? 1 : 0); const k = p < 0.6 ? lerp(2.0, 0.94, p / 0.6) : lerp(0.94, 1, (p - 0.6) / 0.4); tr(inner, 0, 0, k, -7); inner.style.opacity = clamp(p * 3).toFixed(3); };
  g.set(1);
  return g;
}

/* ---------- quick-fire quiz chapter ---------- */
function zhQuizScene(S, o) {
  o = o || {};
  const { at, end, mid } = S, root = S.root, lines = S.ch.lines;
  const strip = c => c.replace(/^\*\*[^*]+:\*\*\s*/, '');
  const has = id => lines.some(l => l.id === id);
  const Lbg = G(root), Lcast = G(root), Lfg = G(root);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#181B36', '#0A0D1C', true) }, Lbg);
  let rays = '';
  for (let i = 0; i < 18; i++) { const a0 = i / 18 * TAU, a1 = a0 + TAU / 44; rays += `M0,0 L${(Math.cos(a0) * 1300).toFixed(0)},${(Math.sin(a0) * 1300).toFixed(0)} L${(Math.cos(a1) * 1300).toFixed(0)},${(Math.sin(a1) * 1300).toFixed(0)} Z `; }
  const rayP = E('path', { d: rays, fill: o.accent || ZH.gold, opacity: 0.1 }, Lbg);
  E('ellipse', { cx: 260, cy: 640, rx: 260, ry: 70, fill: glow('#FFE6A8'), opacity: 0.3 }, Lbg);
  E('rect', { x: 120, y: 600, width: 280, height: 40, rx: 10, fill: '#1D2547', stroke: ZH.gold, 'stroke-width': 4 }, Lbg);
  const headG = G(Lfg), head = T(headG, 0, 0, o.title || 'QUICK-FIRE QUIZ', { size: 70, weight: 800, anchor: 'middle', fill: ZH.gold });
  zhOutline(head, '#14182E', 12);
  const sub = T(Lfg, 720, 410, 'Say each Mandarin answer out loud before it appears.', { size: 28, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const counter = T(Lfg, 1150, 70, '', { size: 30, weight: 800, anchor: 'end', fill: ZH.gold });
  const people = {};
  lines.forEach(l => { if (l.who && l.who !== 'narr' && !people[l.who]) { try { people[l.who] = zhCast(Lcast, l.who); } catch (e) {} } });
  const Q = [];
  for (let k = 1; k <= 9; k++) {
    if (!has('q' + k)) break;
    const ql = lines.find(l => l.id === 'q' + k), al = lines.find(l => l.id === 'a' + k);
    const qc = zhCard(Lfg, strip(ql.cap), { w: 690, size: 31, tab: 'QUESTION ' + k, tabCol: '#B91C1C', stroke: ZH.gold });
    const ac = al ? zhCard(Lfg, strip(al.cap), { w: 690, size: 29, icon: 'tick', stroke: C.good, boldFill: C.good }) : null;
    const rg = ring(Lfg, 46, ZH.gold);
    Q.push({ k, qc, ac, rg });
  }
  const outroC = has('outro') ? zhCard(Lfg, strip(lines.find(l => l.id === 'outro').cap), { w: 700, size: 32, stroke: ZH.gold }) : null;
  return t => {
    tr(rayP, 600, 400, 1, (t * 4) % 360);
    const pIntro = P(t, at(lines[0].id), 0.5, pop);
    const qStart = Q.length ? at('q1') : 1e9;
    const small = t >= qStart - 0.05;
    op(headG, clamp(pIntro * 2)); tr(headG, small ? 760 : 720, small ? 140 : 325, small ? 0.6 : 0.9);
    op(sub, t < qStart ? P(t, mid(lines[0].id, 0.4), 0.4, linear) : 0);
    let who = '';
    for (const l of lines) if (t >= l.start - S.ch.start - 0.05) who = l.who || who;
    for (const k in people) {
      const on = k === who && k !== 'narr';
      op(people[k], on ? 1 : 0);
      if (on) { tr(people[k], 255, 465, 1.02); people[k].set({ t, talk: scTalk(S, t, k), mood: 'happy', look: 0.5 }); }
    }
    let shown = '';
    Q.forEach(({ k, qc, ac, rg }) => {
      const qid = 'q' + k, aid = 'a' + k;
      const nextQ = has('q' + (k + 1)) ? at('q' + (k + 1)) : (has('outro') ? at('outro') : S.D + 5);
      const vis = t >= at(qid) - 0.05 && t < nextQ - 0.05;
      op(qc, 0); if (ac) op(ac, 0); op(rg, 0);
      if (!vis) return;
      shown = `${k} / ${Q.length}`;
      zhPop(qc, t, at(qid), 760, 315);
      const think0 = end(qid), think1 = ac ? at(aid) : think0 + 4;
      if (t >= think0 && t < think1 + 0.3) { op(rg, 1 - P(t, think1, 0.3, linear)); tr(rg, 760, 560); rg.set(clamp((t - think0) / Math.max(0.1, think1 - think0))); }
      if (ac && t >= at(aid) - 0.02) zhPop(ac, t, at(aid), 760, 535);
    });
    setText(counter, shown);
    if (outroC) {
      const outroEnd = has('sting1') ? at('sting1') - 0.05 : S.D + 5;
      if (t >= at('outro') - 0.05 && t < outroEnd) zhPop(outroC, t, at('outro'), 750, 395); else op(outroC, 0);
    }
    if (o.extra) o.extra(t);
  };
}

/* ---------- director ---------- */
function zhDirector(S) {
  const root = S.root;
  const world = G(root), bg = G(world), castL = G(world), fg = G(root), hud = G(root);
  const sets = {}, people = {}, shots = [], cues = [], lowers = [], pops = [], shakes = [], confs = {};
  const d = { world, bg, cast: castL, fg, hud, people };
  d.add = (name, g, upd) => { sets[name] = { g, upd }; op(g, 0); return g; };
  d.who = (kind, o) => { const g = zhCast(castL, kind, o || {}); people[kind] = g; op(g, 0); return g; };
  d.shot = (t0, spec) => { shots.push({ t0, spec }); shots.sort((a, b) => a.t0 - b.t0); return d; };
  d.mood = (who, t0, mood) => { cues.push({ who, t0, k: 'mood', v: mood }); return d; };
  d.look = (who, t0, look) => { cues.push({ who, t0, k: 'look', v: look }); return d; };
  d.x = (who, t0, extras) => { cues.push({ who, t0, k: 'x', v: extras }); return d; };
  d.lower = (who, t0, dur) => {
    const g = Array.isArray(who) ? scLowerThird(hud, who[0], who[1]) : zhLower(hud, who);
    lowers.push({ g, t0, dur: dur || 3.2 }); g.set(0); return g;
  };
  d.pop = (el, t0, t1, x, y, s, r) => { pops.push({ el, t0, t1: t1 === undefined ? Infinity : t1, x, y, s, r }); op(el, 0); return el; };
  d.shake = (t0, amp) => { shakes.push({ t0, amp }); return d; };
  const conf = who => { if (!confs[who]) { confs[who] = zhConf(bg, who); bg.insertBefore(confs[who], bg.firstChild); } return confs[who]; };
  d.upd = t => {
    let i = 0; shots.forEach((s, k) => { if (t >= s.t0) i = k; });
    const sh = shots[i] || { t0: 0, spec: {} }, spec = sh.spec, t1 = shots[i + 1] ? shots[i + 1].t0 : S.D + 2;
    for (const n in sets) { const on = n === spec.set; op(sets[n].g, on ? 1 : 0); if (on) { if (sets[n].upd) sets[n].upd(t, sets[n].g); else if (sets[n].g.upd) sets[n].g.upd(t); } }
    if (spec.conf) conf(spec.conf);
    for (const w in confs) confs[w].set(w === spec.conf ? 1 : 0, t);
    let k = 1, fx = 600, fy = 375;
    if (spec.cam) { const p = clamp((t - sh.t0) / Math.max(0.1, t1 - sh.t0)); k = lerp(spec.cam[0], spec.cam[1], ease(p)); fx = spec.cam[2] || 600; fy = spec.cam[3] || 375; }
    let sx = 0, sy = 0;
    shakes.forEach(({ t0, amp }) => { const v = zhShake(t, t0, amp); sx += v[0]; sy += v[1]; });
    zhView(world, k, fx, fy, fx + sx, fy + sy);
    const placed = spec.cast || (spec.conf ? { [spec.conf]: [320, 415, 1.35] } : {});
    const speaker = scWho(S, t), pos = {};
    for (const w in placed) { const v = placed[w]; pos[w] = Array.isArray(v) ? v[0] : v.x; }
    for (const w in people) {
      const g = people[w], v = placed[w];
      if (!v) { op(g, 0); continue; }
      op(g, 1);
      const o = Array.isArray(v) ? { x: v[0], y: v[1], s: v[2] } : v;
      tr(g, o.x, o.y, o.s || 1);
      const st = Object.assign({}, o, { t, talk: scTalk(S, t, w) });
      delete st.x; delete st.y; delete st.s;
      let look = null, mood = o.mood;
      cues.forEach(c => { if (c.who === w && t >= c.t0) { if (c.k === 'mood') mood = c.v === null ? o.mood : c.v; else if (c.k === 'look') look = c.v; else Object.assign(st, c.v); } });
      if (mood) st.mood = mood; else delete st.mood;
      if (look !== null) st.look = look;
      else if (o.look === undefined) st.look = speaker && speaker !== w && pos[speaker] !== undefined ? clamp((pos[speaker] - o.x) / 260, -1, 1) * 0.9 : 0;
      g.set(st);
    }
    lowers.forEach(({ g, t0, dur }) => g.set(win(t, t0, t0 + dur, 0.3)));
    pops.forEach(({ el, t0, t1, x, y, s, r }) => { if (t < t0 - 0.02 || t > t1 + 0.3) op(el, 0); else zhOut(el, t, t0, t1, x, y, s, r); });
    return { i, spec, t0: sh.t0, t1 };
  };
  return d;
}
