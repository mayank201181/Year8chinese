/* Scene 7: Quick-fire quiz (?) + callback stinger (Chloe fixes her outfit list, then accidentally writes 一双鱼!). */
scene('quiz', S => {
  const { at } = S;
  const stg = G(S.root);
  const note = tmwShoppingNote(stg, { w: 690, h: 400, nRows: 4, title: 'CHLOE’S “FIXED” WEEKEND LIST', stroke: ZH.gold });

  const base = zhQuizScene(S, {
    accent: ZH.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      zhPop(note, t, at('sting1'), 760, 445, 0.96);
      const fishOn = t >= at('sting2') - 0.05;
      note.set({
        title: fishOn ? 'GOLDFISH SLIPPERS?!' : 'CHLOE’S FIXED WEEKEND LIST',
        hi: fishOn ? 3 : -1,
        fish: fishOn,
        rows: [
          { ok: true, main: '一件衬衫  (yí jiàn chènshān)', sub: 'Top  →  件 ✓' },
          { ok: true, main: '一条裤子  (yì tiáo kùzi)', sub: 'Legs  →  条 ✓' },
          { ok: true, main: '一双运动鞋  (yì shuāng yùndòngxié)', sub: 'Separate pair  →  双 ✓' },
          { show: fishOn, bad: true, main: '✗ 一双鱼  →  ✓ 两条鱼', sub: 'Fish are long & flexible — NEVER shoes!' },
        ],
      });
    },
  });
  return base;
});
