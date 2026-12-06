/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Conjugate", "Change verb endings for tense; Mandarin verbs never conjugate"], ["吃 chī", "to eat; stays unchanged for eat, ate, eaten, and eating", "zh-CN"], ["Time words", "Words snapped around unchanged verbs to show when an action happens"], ["Aspect particles", "Markers snapped around verbs for completion, life experience, or ongoing action"]],
      qs: [
        { q: "What does it mean that Mandarin verbs like 吃 (chī) never conjugate?", o: ["They cannot be used to talk about the past or the future", "Their form never changes endings for eat, ate, eaten, or eating", "They always require 了 (le) whenever a past time word appears", "They must always be preceded by 是 (shì) in a sentence"], a: 1, e: "Conjugating means changing verb endings for tense, and Mandarin verbs like 吃 (chī) never change form." },
        { q: "A student wants to express 'ate' and 'eating' using the verb 吃 (chī). Which approach follows Mandarin grammar?", o: ["Change the verb ending of 吃 (chī) to mark past or ongoing tense", "Place 是 (shì) and 了 (le) together around 吃 (chī) for ongoing actions", "Keep 吃 (chī) unchanged and snap time words and aspect particles around it", "Mix 没 (méi) with 了 (le) whenever describing a negative past action"], a: 2, e: "Because Mandarin verbs never conjugate, 吃 (chī) stays unchanged while time words and aspect particles show time and aspect." }
      ]
    },
    le: {
      title: "Completed action & new state: 了",
      words: [["了 le", "Aspect particle marking a completed bounded action or a new state", "zh-CN"], ["已经…了 yǐjīng…le", "already; pairs with sentence-final 了 to show an action is done", "zh-CN"], ["还没 hái méi", "not yet; answers …了吗？ or …了没有？ and takes zero 了", "zh-CN"], ["常常 chángcháng", "often; habitual word in a NO-了 Zone, even in the past", "zh-CN"], ["Quantity Magnet", "Slot 了 directly after the verb and before number + classifier + noun"], ["Aspect vs tense", "Tense asks when on the calendar; aspect shows completion or a new state"]],
      qs: [
        { q: "Which of these is one of the 4 NO-了 Zones where 了 (le) must NOT be added?", o: ["A specific completed purchase with a number and classifier, like 买了三斤苹果", "A fresh change of state, like 外面下雨了 (it has started raining)", "A sentence with 已经 (yǐjīng, already), like 我已经吃晚饭了", "A past habit with 常常 (chángcháng, often) or a static description with 很 + adjective"], a: 3, e: "Habits (常常/每天), 很/非常 + adjectives, state verbs (是/有/喜欢), and negative past with 没 are the 4 NO-了 Zones." },
        { q: "Which Mandarin sentence accurately translates 'Yesterday I drank two cups of milk, and I was very happy'?", o: ["我昨天喝了两杯牛奶，我很开心。", "我昨天喝两杯了牛奶，我很开心。", "我昨天喝了两杯牛奶，我很开心了。", "我昨天喝两杯牛奶，我非常开心了。"], a: 0, e: "Slot 了 directly after 喝 before 两杯牛奶 (Quantity Magnet), and leave 了 off static 很开心 (NO-了 Zone)." }
      ]
    },
    guo: {
      title: "Life experience: Verb + 过",
      words: [["过 guo", "Aspect particle after a verb marking a closed past life experience", "zh-CN"], ["以前 yǐqián", "before or previously; often pairs with Verb + 过", "zh-CN"], ["两次 liǎng cì", "twice; placed after the place or object, never written as 二次", "zh-CN"], ["没…过 méi…guo", "have never experienced; always keep 过 when negating with 没", "zh-CN"], ["从来没…过 cónglái méi…guo", "never once experienced in one's life", "zh-CN"]],
      qs: [
        { q: "In '陈叔叔去了北京' vs '陈叔叔去过北京', what does 去过 (qù guo) tell you that 去了 (qù le) does not?", o: ["Uncle Chen is definitely still staying in a Beijing hotel right now", "Uncle Chen plans to visit Beijing for the first time soon", "Uncle Chen has been to Beijing before and has already returned", "Uncle Chen travels to Beijing every week as a regular habit"], a: 2, e: "去过 (qù guo) is a closed life-experience stamp meaning he went and came back, whereas 去了 only ticks off his trip so he may still be there." },
        { q: "How do you accurately say 'I have never been to Shanghai, but I have been to Beijing twice' in Mandarin?", o: ["我没去上海，但是我去过两次北京。", "我没去过上海，但是我去过北京二次。", "我没去了上海，但是我去了北京两次。", "我没去过上海，但是我去过北京两次。"], a: 3, e: "Negating life experience keeps 过 (没去过上海), 'twice' is always 两次 (never 二次), and frequency goes after the place (去过北京两次)." }
      ]
    },
    ongoing: {
      title: "Right now: 正在 / 在 … (呢)",
      words: [["正在 zhèngzài", "in the middle of (-ing now); merges with a place, no second 在", "zh-CN"], ["在 zài", "location preposition ('at/in') before a place; ongoing '-ing' directly before a verb", "zh-CN"], ["呢 ne", "sentence-final particle for a vivid 'right now' tone; dropped in negatives", "zh-CN"], ["没在 méi zài", "not currently -ing; negates ongoing actions and drops 呢 (never 不正在)", "zh-CN"], ["着 zhe", "particle for a steady ongoing state, such as wearing a shirt", "zh-CN"]],
      qs: [
        { q: "How does the meaning of 在 (zài) change depending on what comes right after it?", o: ["Before a place it means 'at/in'; directly before a verb it marks ongoing '-ing' action", "Before a place it marks past tense; before a verb it marks a future plan", "Before a verb it means 'to be' (like 是); before a place it means 'already'", "Before a verb it marks completed action (like 了); before a place it marks a steady state"], a: 0, e: "Before a place (在图书馆看书), 在 is the location preposition 'at/in'; directly before a verb (在看书呢), it marks ongoing action." },
        { q: "Which sentence accurately says 'Grandpa is drinking tea in the living room right now'?", o: ["爷爷正在在客厅喝茶呢。", "爷爷正在客厅喝茶呢。", "爷爷是在客厅喝茶呢。", "爷爷正在客厅喝茶了。"], a: 1, e: "Fuse 正在 + 在 into one 正在 before the place (客厅), never insert 是 for 'is', and never mix 正在 with completed 了." }
      ]
    },
    future: {
      title: "Future markers: 要, 会, 打算, 快要…了",
      words: [["会 huì", "will (prediction, weather forecast, or promise); negated with 不会", "zh-CN"], ["打算 dǎsuàn", "to plan to; conscious human plan (similar to 准备 zhǔnbèi)", "zh-CN"], ["要 yào", "going to; scheduled event or firm intention (stronger than 想)", "zh-CN"], ["快要…了 kuàiyào…le", "about to happen soon; used with no specific time word in front", "zh-CN"], ["就要…了 jiùyào…le", "about to happen on schedule; required after a specific time word", "zh-CN"], ["明年 míngnián", "next year; years never take 个 (pair with 去年 qùnián, last year)", "zh-CN"]],
      qs: [
        { q: "When must you use 就要…了 (jiùyào…le) instead of 快要…了 (kuàiyào…le) to say something is 'about to happen'?", o: ["Whenever a specific time expression (like 下个星期 or 八点) stands in front", "Whenever the sentence is a weather forecast rather than a human plan", "Whenever you want to negate a scheduled future action", "Whenever the sentence talks about an action from last year"], a: 0, e: "Use 快要…了 with no specific time word (快要放假了), and switch to 就要…了 whenever a specific time stands in front (下个星期就要考试了)." },
        { q: "Which sentence accurately says 'Tomorrow afternoon it will rain, and next week exams are about to start'?", o: ["明天下午打算下雨，下个星期快要考试了。", "明天下午会下雨，下个星期快要考试了。", "明天下午打算下雨，下个年就要考试了。", "明天下午会下雨，下个星期就要考试了。"], a: 3, e: "Weather forecasts use 会 (clouds cannot 打算/plan), and a specific time word (下个星期) requires 就要…了 instead of 快要…了." }
      ]
    },
    buvsmei: {
      title: "Negation showdown: 不 vs 没 / 没有",
      words: [["不 bù", "negates habits, future plans, adjectives (even past), and 是/会/想/喜欢", "zh-CN"], ["没 méi", "negates 有, past actions (drop 了), 过 experience (keep 过), and ongoing 没在", "zh-CN"], ["没有 méiyǒu", "do not have; 有 always takes 没, even for tomorrow (never 不有)", "zh-CN"], ["从来不 cónglái bù", "never by habit or choice; contrasts with 从来没…过 (never once experienced)", "zh-CN"], ["Tone sandhi", "不 (bù) automatically rises to 2nd tone (bú) before another 4th tone"]],
      qs: [
        { q: "According to the 不 (bù) vs 没 (méi) master split, which group ALWAYS negates with 不 (bù)?", o: ["The verb 有 (yǒu, to have), past completed actions, and ongoing actions", "Present habits, future plans, adjectives (even in the past), and 是/会/想/喜欢", "Past life experiences with 过 (guo) and tomorrow's possession with 有", "Yesterday's objective actions that did not happen, while keeping 了 (le)"], a: 1, e: "Team 不 negates habits, future plans, adjectives (like 昨天不冷), and 是/会/想/喜欢, whereas Team 没 handles 有, past actions, 过, and 没在." },
        { q: "Which sentence accurately translates 'Yesterday I didn't eat breakfast, and tomorrow I won't drink coffee'?", o: ["我昨天不吃早饭，明天我没喝咖啡。", "我昨天没吃了早饭，明天我不喝咖啡。", "我昨天没吃早饭，明天我不喝咖啡。", "我昨天没吃早饭，明天我没喝咖啡。"], a: 2, e: "Past actions negate with 没 and drop 了 (昨天没吃早饭), while future plans negate with 不 (明天我不喝咖啡)." }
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
