/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["STPV word order", "Mandarin stage-first order: Who, When, With Whom, Where before the action."], ["比 bǐ", "Comparison word ('compared with'); do not trap 很 (hěn) inside it.", "zh-CN"], ["虽然…但是… suīrán… dànshì…", "Paired 'although…, but…' connector; never leave 虽然 without 但是.", "zh-CN"], ["就 jiù", "Must come after the subject, never parked before it (not 就我们).", "zh-CN"], ["和 hé", "'And' — cannot be used to glue two whole clauses together.", "zh-CN"]],
      qs: [
        { q: "Which error did Brush flag in Chloe's sentence 「新加坡比北京很热！」?", o: ["Joining two whole clauses with 和 (hé)", "Trapping 很 (hěn) inside a 比 (bǐ) comparison", "Parking 就 (jiù) before the subject", "Leaving 虽然 (suīrán) without 但是 (dànshì)"], a: 1, e: "Brush spotted that Chloe trapped 很 (hěn) inside a 比 (bǐ) comparison, which clashes with 比." },
        { q: "Following Lǎoshī Lin's film-director rule (Who → When → With Whom → Where → Action), which part of \"I play football with classmates at the park on Saturday\" belongs LAST in Mandarin?", o: ["Play football (action)", "On Saturday (when)", "With classmates (with whom)", "At the park (where)"], a: 0, e: "Mandarin sets Who, When, With Whom, and Where first, placing the action ('play football') last." }
      ]
    },
    stpv: {
      title: "Golden STPV word order",
      words: [["Adverbials", "Details telling when, with whom, or where; always placed before the verb."], ["星期天中午 xīngqītiān zhōngwǔ", "Sunday noon; time zooms big to small, before or after Subject, never last.", "zh-CN"], ["跟…一起 gēn… yìqǐ", "Together with (someone); companion phrase placed before the verb.", "zh-CN"], ["在 zài", "At/in a place; 在 + Place must stand before the main action verb.", "zh-CN"], ["坐地铁去 zuò dìtiě qù", "Take the MRT to go; always put transport before 去 (qù, go).", "zh-CN"], ["Topic-prominent", "Background-before-foreground structure setting stage before action (Some Tigers Practise Violin)."]],
      qs: [
        { q: "Where can a Time phrase like 星期天 (xīngqītiān, Sunday) be placed in a Mandarin sentence?", o: ["Only at the very end, after the verb and object", "After the Subject or fronted before the Subject, never at the end", "Between the main verb and its object", "Directly after the Place phrase and after the verb"], a: 1, e: "Time goes right after the Subject (我星期天…) or fronted before it (星期天我…), never at the end." },
        { q: "Which sentence correctly uses STPV word order and puts transport before 去 (qù, go) to mean \"I take the MRT to Orchard Road on Sunday\"?", o: ["我去乌节路坐地铁星期天。", "我星期天去乌节路坐地铁。", "我星期天坐地铁去乌节路。", "我坐地铁去乌节路星期天。"], a: 2, e: "Time (星期天) follows the Subject, and transport (坐地铁) must precede 去 + destination (去乌节路)." }
      ]
    },
    compare: {
      title: "Comparisons with 比, 没有 & 一样",
      words: [["比 bǐ", "Compared with (A 比 B + Adj); drop 很, 非常, and 真.", "zh-CN"], ["得多 de duō", "Much more; placed AFTER the adjective in a 比 comparison.", "zh-CN"], ["一点儿 yìdiǎnr", "A bit more; placed AFTER the adjective in a 比 sentence.", "zh-CN"], ["更 gèng", "Even more; welcome BEFORE the adjective with 比 when B already has it.", "zh-CN"], ["没有 méiyǒu", "Not as … as (A 没有 B 那么 Adj); means strictly less.", "zh-CN"], ["跟…一样 gēn… yíyàng", "As … as / the same as (A 跟 B 一样 Adj).", "zh-CN"]],
      qs: [
        { q: "Which modifier IS allowed directly BEFORE the adjective inside a 比 (bǐ) comparison?", o: ["很 (hěn)", "非常 (fēicháng)", "一点儿 (yìdiǎnr)", "更 (gèng)"], a: 3, e: "更 (gèng, even more) is welcome before the adjective with 比, whereas 很/非常 are banned and 一点儿 goes after." },
        { q: "Which sentence correctly translates \"Today is much colder than yesterday\" without breaking any 比 (bǐ) rule?", o: ["今天比昨天冷得多。", "今天比昨天很冷。", "今天比昨天得多冷。", "今天比昨天非常冷。"], a: 0, e: "Drop 很 and 非常 with 比, and place 得多 (de duō, much more) AFTER the adjective: 今天比昨天冷得多。" }
      ]
    },
    pairs: {
      title: "Cause, contrast & condition pairs",
      words: [["Paired connectors", "Two-part conjunction bookends creating clear acoustic symmetry between Mandarin clauses."], ["因为…，所以… yīnwèi…, suǒyǐ…", "Because…, therefore… (cause → result); keep both halves together.", "zh-CN"], ["虽然…，但是/可是… suīrán…, dànshì/kěshì…", "Although…, yet/but… (concession → contrast); never drop 但是 or 可是.", "zh-CN"], ["如果/要是…，就… rúguǒ/yàoshi…, jiù…", "If…, then… (condition → consequence); 就 follows the second subject.", "zh-CN"], ["就 jiù", "Adverb meaning 'then'; pin AFTER the subject and BEFORE the verb.", "zh-CN"]],
      qs: [
        { q: "Why does 就 (jiù) sit AFTER the subject in 「如果明天下雨，我们就不去公园」, while 所以 (suǒyǐ) and 但是 (dànshì) come BEFORE the subject?", o: ["Because 就 is a noun, whereas 所以 and 但是 are verbs", "Because 就 is only used in negative sentences", "Because 就 is an adverb (modifying the verb), whereas 所以 and 但是 are conjunctions", "Because 就 always goes at the very end of the sentence"], a: 2, e: "Unlike conjunctions 所以 and 但是, 就 (jiù) is an adverb and must be pinned after the subject and before the verb." },
        { q: "How do you correctly translate \"If it is sunny tomorrow, we will go to the park\" using 如果…就… (rúguǒ… jiù…)?", o: ["如果明天晴天，就我们去公园。", "虽然明天晴天，我们就去公园。", "因为明天晴天，就我们去公园。", "如果明天晴天，我们就去公园。"], a: 3, e: "Pair 如果 (if) with 就 (then), and pin the adverb 就 after the subject 我们 and before the verb 去." }
      ]
    },
    upgrade: {
      title: "Upgrading: 不但…而且, 一边 & 先…再",
      words: [["不但…，而且… búdàn…, érqiě…", "Not only…, but also…; shared subject precedes 不但; with two subjects, 不但 leads.", "zh-CN"], ["和 hé", "'And'; ONLY joins nouns or pronouns, never verbs or clauses.", "zh-CN"], ["一边…，一边… yìbiān…, yìbiān…", "Two simultaneous active actions at the same moment; never static states.", "zh-CN"], ["先…，再/然后… xiān…, zài/ránhòu…", "First…, then… (sequential actions); always keep Subject BEFORE 先.", "zh-CN"]],
      qs: [
        { q: "What is the key restriction on using 一边…，一边… (yìbiān…, yìbiān…) in Mandarin?", o: ["It is only for two simultaneous active actions, never static states", "It is only for sequential actions happening one after another", "It only joins nouns or pronouns, never verbs", "It requires two different subjects in the two clauses"], a: 0, e: "一边…，一边… ('one side…, one side…') only links two simultaneous active actions, never static states like 是学生." },
        { q: "Which sentence correctly translates \"Not only does Mum like drinking tea, Dad also likes drinking tea\" (two different subjects)?", o: ["妈妈不但喜欢喝茶，而且爸爸也喜欢喝茶。", "妈妈喜欢不但喝茶，而且爸爸也喜欢喝茶。", "不但妈妈喜欢喝茶，而且爸爸也喜欢喝茶。", "不但妈妈喜欢喝茶，和爸爸也喜欢喝茶。"], a: 2, e: "When two different subjects are linked (妈妈 and 爸爸), 不但 must lead before Subject 1, paired with 而且." }
      ]
    },
    igcse: {
      title: "Building IGCSE complex sentences",
      words: [["或者 huòzhě", "'Or' used in statements only, never in choice questions.", "zh-CN"], ["还是 háishi", "'Or' used in choice questions only; never add 吗 at the end.", "zh-CN"], ["S-A-V Glue", "Place short adverbs (也, 都, 常常, 先, 再, 就) between Subject and Verb."], ["对偶 duì'ǒu", "Classical paired symmetry giving Chinese prose rhythm through balanced connector clauses.", "zh-CN"], ["3-Connector Quota", "IGCSE check: include at least 1 comparison and 2 paired connectors."], ["Clause-End Audit", "Scan before every comma/full stop and move dangling place/time before the verb."]],
      qs: [
        { q: "According to Chloe's 3-Connector Quota for an IGCSE writing task, what minimum mix should you include before submitting?", o: ["Three 比 (bǐ) comparisons and no paired connectors", "Three clauses joined together with 和 (hé)", "Six short one-clause sentences with no connectors", "At least 1 comparison (比 / 没有 / 一样) and 2 paired connectors"], a: 3, e: "The 3-Connector Quota ensures every IGCSE draft includes at least 1 comparison (比 / 没有 / 一样) and 2 paired connectors." },
        { q: "Which sentence correctly asks the choice question \"Do you drink tea or coffee?\" in Mandarin?", o: ["你喝茶或者咖啡？", "你喝茶还是咖啡？", "你喝茶还是咖啡吗？", "你喝茶还是或者咖啡？"], a: 1, e: "Use 还是 (háishi) for choice questions (not 或者), and never add 吗 at the end of a 还是 question." }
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
