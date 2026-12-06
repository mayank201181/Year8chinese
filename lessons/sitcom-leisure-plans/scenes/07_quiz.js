/* Scene 7: Quick-fire quiz + callback stinger (quiz).
   Uses zhQuizScene (which automatically hides outroC before sting1), then unveils
   Chloe & Bao's SPOTLESS Version 2.0 Singapore Weekend Chat-Bubbles!
   Chloe sends her rescued WhatsApp invite -> Bao replies 太好了！好主意！不见不散！ + Orchard Road 奶茶! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Version 2.0 Chat Phone Card (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -348, y: -200, width: 696, height: 400, rx: 26, fill: '#0F172A', stroke: ZH.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -334, y: -186, width: 668, height: 48, rx: 14, fill: '#075E54' }, panel);
  T(panel, 0, -154, 'Y8 WEEKEND CHAT · VERSION 2.0 (RESCUED!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bubble 1: Chloe's spotless Version 2.0 invite
  const bChloe = G(panel); tr(bChloe, 16, -74);
  E('rect', { x: -312, y: -52, width: 624, height: 108, rx: 16, fill: '#14532D', stroke: '#4ADE80', 'stroke-width': 3 }, bChloe);
  T(bChloe, -290, -24, 'CHLOE · 4th-tone 有空 + 打算先…再… + 跟朋友一起 + 怎么样', { size: 15, weight: 800, fill: '#FFE45C', font: FB });
  T(bChloe, -290, 8, '你明天下午有空吗？我打算先做作业，', { size: 23, weight: 800, fill: '#FFFFFF' });
  T(bChloe, -290, 40, '再跟朋友一起去乌节路看电影，怎么样？', { size: 23, weight: 800, fill: '#BBF7D0' });
  tr(tick(bChloe, 15, '#4ADE80'), 284, 4);

  // Bubble 2: Bao's instant enthusiastic acceptance
  const bBao = G(panel); tr(bBao, -16, 48);
  E('rect', { x: -312, y: -48, width: 624, height: 100, rx: 16, fill: '#1E3A8A', stroke: '#60A5FA', 'stroke-width': 3 }, bBao);
  T(bBao, -290, -20, 'BAO · INSTANT REPLY!', { size: 15, weight: 800, fill: '#FFE45C', font: FB });
  T(bBao, -290, 12, '太好了！好主意！下午两点在地铁站门口见面吧', { size: 22, weight: 800, fill: '#FFFFFF' });
  T(bBao, -290, 40, '— 不见不散！ (Bú jiàn bú sàn — Be there or be square!)', { size: 17, weight: 700, fill: '#BAE6FD', font: FB });

  // Orchard Road bubble tea banner at bottom
  const bobaBar = G(panel); tr(bobaBar, 0, 150);
  E('rect', { x: -320, y: -26, width: 640, height: 50, rx: 12, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 2.5 }, bobaBar);
  T(bobaBar, 0, 7, 'First stop on 乌节路 (Orchard Road): 奶茶 (bubble tea)!', { size: 21, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

  // Giant PERFECT stamp!
  const perfStamp = zhStamp(stg, '完美! PERFECT!', '#22C55E');

  const base = zhQuizScene(S, {
    accent: ZH.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      zhPop(panel, t, at('sting1'), 760, 445);
      op(bChloe, P(t, mid('sting1', 0.08), 0.28, pop));
      op(bBao, P(t, mid('sting2', 0.08), 0.28, pop));
      op(bobaBar, P(t, mid('sting2', 0.56), 0.28, pop));
      const st2 = t >= mid('sting2', 0.22);
      op(perfStamp, st2 ? 1 : 0);
      if (st2) { tr(perfStamp, 975, 222, 0.62); perfStamp.set(P(t, mid('sting2', 0.22), 0.38, linear)); }
    },
  });
  return base;
});
