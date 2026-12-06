/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["都 dōu", "all; must go after 一年四季, not before it", "zh-CN"], ["比 bǐ", "than; comparison word where 很 (hěn) is illegal", "zh-CN"], ["一条牛仔裤 yì tiáo niúzǎikù", "a pair of jeans (uses 条, never 双)", "zh-CN"], ["带一副眼镜 dài yí fù yǎnjìng", "pack a pair of glasses (not 戴一副眼睛, wearing eyeballs)", "zh-CN"], ["虽然…，但是… suīrán…, dànshì…", "although…, but…; 虽然 cannot be left dangling without 但是", "zh-CN"]],
      qs: [
        { q: "In Chloe's cold-open packing script, what mistake did Bao catch in 戴一副眼睛?", o: ["It uses 穿 instead of 戴 for glasses.", "It means wearing eyeballs instead of packing glasses (带一副眼镜).", "It uses the classifier 一双 instead of 一副.", "It puts 眼睛 before 一副 in the wrong word order."], a: 1, e: "Bao caught that 戴一副眼睛 means wearing eyeballs, whereas packing glasses is 带一副眼镜 (dài yí fù yǎnjìng)." },
        { q: "Chloe wrote '虽然新加坡不下雪，我最喜欢冬天！' and '穿一双牛仔裤'. Which corrected version fixes BOTH errors caught in the cold open?", o: ["虽然新加坡不下雪，但是我最喜欢冬天；穿一条牛仔裤。", "虽然新加坡不下雪，很我最喜欢冬天；穿一双牛仔裤。", "新加坡虽然不下雪，我最喜欢冬天；戴一条牛仔裤。", "但是新加坡不下雪，虽然我最喜欢冬天；穿一件牛仔裤。"], a: 0, e: "虽然 must pair with 但是 in the second clause, and jeans take 穿一条牛仔裤 (chuān yì tiáo niúzǎikù), not 一双 or 一件." }
      ]
    },
    fourseasons: {
      title: "The four seasons: 春天, 夏天, 秋天, 冬天",
      words: [["春天、夏天、秋天、冬天 chūntiān, xiàtiān, qiūtiān, dōngtiān", "the four seasons: spring, summer, autumn, winter (idiom form: 春夏秋冬)", "zh-CN"], ["春暖花开 chūn nuǎn huā kāi", "warm spring and blooming flowers (4-character spring idiom)", "zh-CN"], ["秋高气爽 qiū gāo qì shuǎng", "clear autumn skies and crisp air (4-character autumn idiom)", "zh-CN"], ["炎热 / 寒冷 yánrè / hánlěng", "scorching hot (summer) / freezing cold (winter)", "zh-CN"], ["不冷也不热 bù lěng yě bú rè", "neither cold nor hot (balanced 不…也不… weather frame)", "zh-CN"], ["最喜欢 zuì xǐhuan", "like the most (adverb 最 + verb 喜欢; never 我的最喜欢季节)", "zh-CN"]],
      qs: [
        { q: "Which 4-character idiom (成语 chéngyǔ) describes clear autumn skies and crisp, refreshing air?", o: ["春暖花开 (chūn nuǎn huā kāi)", "冰天雪地 (bīng tiān xuě dì)", "秋高气爽 (qiū gāo qì shuǎng)", "烈日炎炎 (liè rì yán yán)"], a: 2, e: "秋高气爽 (qiū gāo qì shuǎng) describes clear autumn skies and crisp air; 春暖花开 is spring, 烈日炎炎 is summer, and 冰天雪地 is winter." },
        { q: "Which sentence correctly translates 'My favourite season is autumn, because autumn is neither cold nor hot'?", o: ["我的最喜欢季节是秋天，因为秋天很冷也不热。", "我的最喜欢是秋天，因为秋天也不冷不热。", "我最喜欢秋天季节，因为秋天没有冷没有热。", "我最喜欢的季节是秋天，因为秋天不冷也不热。"], a: 3, e: "最喜欢 is an adverb+verb phrase, so write 我最喜欢的季节是… (never 我的最喜欢季节) with balanced 不冷也不热." }
      ]
    },
    climates: {
      title: "Comparing climates: 新加坡 vs 北京",
      words: [["四季如夏 sìjì rú xià", "like summer all year round (describes Singapore's tropical climate)", "zh-CN"], ["四季分明 sìjì fēnmíng", "four distinct seasons (describes cities like Beijing)", "zh-CN"], ["一年四季都很热 yìnián sìjì dōu hěn rè", "hot all year round (adverb 都 must follow 一年四季)", "zh-CN"], ["比…冷得多 bǐ… lěng de duō", "much colder than… (no 很 with 比; place 得多 after Adj)", "zh-CN"], ["跟…不一样 gēn… bù yíyàng", "different from… (pair items with 跟/和, then state verdict)", "zh-CN"], ["跟…一样热 gēn… yíyàng rè", "just as hot as… (equality pattern: A 跟 B 一样 + Adj)", "zh-CN"]],
      qs: [
        { q: "Which 4-character phrase describes Beijing's climate of four distinct seasons?", o: ["四季分明 (sìjì fēnmíng)", "四季如夏 (sìjì rú xià)", "四季如春 (sìjì rú chūn)", "一年四季 (yìnián sìjì)"], a: 0, e: "四季分明 (sìjì fēnmíng) means four distinct seasons (Beijing), whereas 四季如夏 describes Singapore and 四季如春 describes Kunming." },
        { q: "How do you correctly write 'Beijing's winter is much colder than Singapore's' in Mandarin?", o: ["北京的冬天比新加坡很冷。", "北京的冬天比新加坡得多冷。", "北京的冬天比新加坡冷得多。", "北京的冬天跟新加坡很冷。"], a: 2, e: "Never use 很 inside a 比 comparison; instead place 得多 ('much more') directly after the adjective 冷: 比新加坡冷得多." }
      ]
    },
    clothing: {
      title: "Clothes & accessories: 穿 vs 戴",
      words: [["穿 / 戴 chuān / dài", "wear core clothes & footwear (穿) vs put on accessories (戴)", "zh-CN"], ["件 jiàn", "classifier for tops, jumpers, jackets, and coats (e.g. 一件毛衣)", "zh-CN"], ["条 tiáo", "classifier for one connected long item: trousers, jeans, skirts, scarves", "zh-CN"], ["双 shuāng", "classifier for two physically separate items: shoes, socks, gloves", "zh-CN"], ["戴一顶帽子 / 戴一副眼镜 dài yì dǐng màozi / dài yí fù yǎnjìng", "wear a hat (顶 = peak) / wear glasses (副; not 眼睛 eyeballs)", "zh-CN"], ["衤 yīzìpáng", "5-stroke clothing radical with two right strokes (not 4-stroke altar radical 礻)", "zh-CN"]],
      qs: [
        { q: "Using Bao's Washing-Line Test, why do trousers (裤子) and jeans (牛仔裤) take the classifier 条 (tiáo) instead of 双 (shuāng)?", o: ["Because they are upper-body garments rather than lower-body garments.", "Because they are one connected long piece, whereas 双 is only for two separate pieces.", "Because they are accessories that take the verb 戴 (dài).", "Because 条 is the classifier used for all shoes and socks."], a: 1, e: "Trousers and jeans lift up as one connected long piece (条 tiáo); 双 (shuāng) is reserved for two physically separate items like shoes, socks, or gloves." },
        { q: "Which Mandarin sentence accurately translates 'He wears a red jumper and a pair of trainers, and puts on a hat and a pair of gloves'?", o: ["他穿一件红色毛衣和一条运动鞋，穿一顶帽子和一双手套。", "他戴一件红色的毛衣和一双运动鞋，戴一条帽子和一副手套。", "他穿一条红色的毛衣和一双运动鞋，戴一副帽子和一双手套。", "他穿一件红色的毛衣和一双运动鞋，戴一顶帽子和一双手套。"], a: 3, e: "Jumper (一件红色的毛衣, keeping 的 after 红色) and trainers (一双运动鞋) take 穿, while accessories hat (一顶帽子) and gloves (一双手套) take 戴." }
      ]
    },
    activities: {
      title: "Seasonal activities & suitcase packing",
      words: [["带 / 穿 / 戴 dài / chuān / dài", "pack or bring (带), wear clothes/shoes (穿), put on accessories (戴)", "zh-CN"], ["收拾行李箱 shōushi xínglǐxiāng", "to pack a suitcase", "zh-CN"], ["爬山 / 看红叶 pá shān / kàn hóngyè", "go hiking / view red autumn leaves (autumn activities)", "zh-CN"], ["滑雪 / 滑冰 / 堆雪人 huá xuě / huá bīng / duī xuěrén", "go skiing / ice-skate / build a snowman (winter activities)", "zh-CN"], ["STPV word order", "Mandarin order: Time/Season + Subject (or S+T) + Place + Action"], ["Serial verbs", "chaining actions in chronological order (dress first, then go, then do activity)"]],
      qs: [
        { q: "带 (dài) and 戴 (dài) are homophones in Mandarin. What is the exact difference between them?", o: ["带 means to wear shirts and coats; 戴 means to wear shoes and socks.", "带 means to wear winter clothes; 戴 means to wear summer clothes.", "带 means to pack or bring in your bag; 戴 means to put on accessories.", "带 means to put on a hat or gloves; 戴 means to pack a suitcase."], a: 2, e: "带 (dài) means to pack or bring along in luggage (带一件羽绒服), while 戴 (dài) means to put on accessories (戴帽子和手套)." },
        { q: "Which sentence follows Mandarin STPV and chronological serial-verb order for 'In winter, wear a puffer jacket to go to Harbin to build a snowman'?", o: ["冬天穿羽绒服去哈尔滨堆雪人。", "冬天去堆雪人，穿羽绒服去哈尔滨。", "冬天去哈尔滨堆雪人，穿一件羽绒服。", "堆雪人冬天去哈尔滨穿羽绒服。"], a: 0, e: "Mandarin chains actions in chronological order after the time word: 冬天 (time) → 穿羽绒服 (dress) → 去哈尔滨 (go to place) → 堆雪人 (activity)." }
      ]
    },
    writing: {
      title: "Writing about seasons, climate & outfits",
      words: [["虽然…，但是… suīrán…, dànshì…", "although…, but…; paired connector where BOTH halves must stay", "zh-CN"], ["可是 kěshì", "but; valid alternative partner for 虽然 in clause 2", "zh-CN"], ["因为…，所以… yīnwèi…, suǒyǐ…", "because…, so…; paired connector linking climate reasons to outfits or plans", "zh-CN"], ["4-Step Blueprint", "Home & Outfit → Climate Contrast → Favourite Season & Outfit → Holiday Plan"], ["Language Range checklist", "contrast 穿 vs 戴, varied classifiers, one 4-character idiom, 虽然…但是…, and 比"]],
      qs: [
        { q: "In Mandarin's paired connector frame, which word MUST introduce the second clause to partner with 虽然 (suīrán, although)?", o: ["因为 (yīnwèi) or 所以 (suǒyǐ)", "非常 (fēicháng) or 最 (zuì)", "一样 (yíyàng) or 得多 (de duō)", "但是 (dànshì) or 可是 (kěshì)"], a: 3, e: "虽然 (although) must never dangle alone; it requires 但是 (dànshì) or 可是 (kěshì, but) to introduce the second clause." },
        { q: "Which sentence best upgrades the two choppy lines '新加坡不下雪。我喜欢冬天。' into top-band IGCSE writing?", o: ["虽然新加坡不下雪，我最喜欢冬天。", "虽然新加坡不下雪，但是我最喜欢冬天，因为冬天可以穿毛衣、戴围巾。", "因为新加坡不下雪，但是我最喜欢冬天，穿一双毛衣和围巾。", "新加坡不下雪，所以我的最喜欢季节是冬天，穿红色的围巾。"], a: 1, e: "It correctly pairs 虽然…但是…, adds a reason with 因为, and accurately contrasts 穿 (jumper) with 戴 (scarf)." }
      ]
    }
  };

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
