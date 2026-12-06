/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["双 shuāng", "Measure word for two separate items, never connected trousers", "zh-CN"], ["裤子 kùzi", "Trousers — one connected garment, so never counted with 双", "zh-CN"], ["No Day 7 for Sunday", "Mandarin never uses 星期七 (Day 7) to say Sunday"], ["Time phrase placement", "Do not place time phrases at the end of a sentence like English"]],
      qs: [
        { q: "According to Brush in the cold open, what is the measure word 双 (shuāng) used for?", o: ["Any clothing item that English calls a pair", "Single connected garments like trousers", "Two separate items, never connected trousers", "Days of the week from Monday to Sunday"], a: 2, e: "Brush warns that 双 (shuāng) is only for two separate items and never for connected trousers." },
        { q: "A classmate writes a Mandarin sentence using 星期七 for Sunday, 两双裤子 for trousers, and places 在两点 at the very end like English. Which correction matches the cold open's rules?", o: ["Keep 星期七, replace 两 with 二, and leave 在两点 at the end", "Remove 星期七 (it does not exist), stop using 双 for connected trousers, and move the time phrase off the end", "Keep 两双裤子 because trousers are a pair in English, and only change 星期七", "Keep the time phrase at the end with 在, and use 双 because there are two trousers"], a: 1, e: "In the cold open, Brush rejects 星期七 and 双 for connected trousers, while Tone warns against putting time at the end like English." }
      ]
    },
    dates: {
      title: "Big-to-small dates & days",
      words: [["Big-to-small date order", "Always order Year (年), Month (月), Date (号/日), then Weekday (星期)"], ["今天几月几号？ Jīntiān jǐ yuè jǐ hào?", "What is today's date? (号 is spoken; 日 rì is formal written)", "zh-CN"], ["星期天 / 星期日 xīngqītiān / xīngqīrì", "Sunday — never 星期七 (also colloquial 礼拜天 or short 周日)", "zh-CN"], ["二月 èryuè", "February — always 二, never 两月 (unlike duration 八个月 = 8 months)", "zh-CN"], ["前天 / 昨天 / 今天 / 明天 / 后天 qiántiān / zuótiān / jīntiān / míngtiān / hòutiān", "Relative days: day before yesterday, yesterday, today, tomorrow, day after tomorrow", "zh-CN"], ["去年 / 今年 / 明年 qùnián / jīnnián / míngnián", "Last year, this year (never 这个年), and next year", "zh-CN"]],
      qs: [
        { q: "Which pair correctly gives Mandarin for 'Sunday' and 'this year'?", o: ["星期七 for Sunday and 这个年 for this year", "星期七 for Sunday and 今年 (jīnnián) for this year", "星期天 / 星期日 (xīngqītiān / xīngqīrì) for Sunday and 这个年 for this year", "星期天 / 星期日 (xīngqītiān / xīngqīrì) for Sunday and 今年 (jīnnián) for this year"], a: 3, e: "Sunday is 星期天 or 星期日 (never 星期七), and 'this year' is 今年 (never 这个年)." },
        { q: "If 昨天 (zuótiān) was 八月七号星期五 (Friday, 7th August), how do you write 明天 (míngtiān) in Mandarin's big-to-small order?", o: ["八月八号星期六", "八月九号星期天", "八月九号星期七", "星期天九号八月"], a: 1, e: "If yesterday was Friday 7th August, today is Saturday 8th and tomorrow is Sunday 9th August: 八月九号星期天 (Month → Date → Weekday, never 星期七)." }
      ]
    },
    erliang: {
      title: "Numbers & the 二 vs 两 rule",
      words: [["两 liǎng", "Standalone 2 directly before a measure word (两个人, 两点) or 千 (两千)", "zh-CN"], ["二 èr", "Number 2 for counting, dates, floors, digits, ordinals, and multi-digit numbers (12, 20, 22)", "zh-CN"], ["第二 dì-èr", "Second (2nd) — ordinals with 第 (dì) always use 二, never 两", "zh-CN"], ["百 bǎi / 千 qiān", "Hundred and thousand — keep 一 in 一百/一千; use 两千 for 2,000", "zh-CN"], ["零 líng", "Zero — kept over internal zero gaps (一百零五 = 105, not 一百五 = 150)", "zh-CN"], ["幺 yāo", "Replaces 一 (1) when reading phone, bus, or room digits aloud", "zh-CN"]],
      qs: [
        { q: "According to the 二 (èr) vs 两 (liǎng) rule, when should you use 两 (liǎng)?", o: ["When standalone 2 sits directly before a measure word, or before 千", "Whenever any multi-digit number ends in 2 before a measure word, such as 12 or 22", "In calendar dates, months, weekdays, and after the ordinal prefix 第 (dì)", "When reading bus routes, room numbers, or decimals like 2.5"], a: 0, e: "Use 两 (liǎng) for standalone 2 before a measure word or 千; dates, ordinals with 第, digits, and multi-digit numbers (12, 20, 22) keep 二 (èr)." },
        { q: "Which option correctly writes '22 people', 'the 2nd book', and '205' in Mandarin?", o: ["二十两个人, 第两本书, 两百五", "二十二个人, 第两本书, 两百零五", "二十二个人, 第二本书, 两百零五", "二十两个人, 第二本书, 二百五"], a: 2, e: "Multi-digit 22 keeps 二 (二十二个人), ordinals with 第 always take 二 (第二本书), and 205 requires 零 across the zero gap (两百零五)." }
      ]
    },
    coremw: {
      title: "Essential classifiers: 个, 口, 本, 杯, 碗, 盘",
      words: [["量词 liàngcí", "Measure word (classifier) placed between a number and noun", "zh-CN"], ["个 gè", "General classifier for people, fruit, weeks, and hours (一个 = yí gè)", "zh-CN"], ["口 kǒu", "Classifier for counting family members in a household (我家有四口人)", "zh-CN"], ["本 běn", "Classifier for bound volumes with spines: books, dictionaries (词典), and notebooks", "zh-CN"], ["杯 bēi / 瓶 píng", "Drink container classifiers: cup or glass (杯) and bottle (瓶)", "zh-CN"], ["碗 wǎn / 盘 pán", "Food container classifiers: bowl for rice/noodles/soup (碗) and plate for flat dishes (盘)", "zh-CN"]],
      qs: [
        { q: "Which core classifier counts bound volumes with spines such as books, dictionaries (词典), and notebooks (练习本)?", o: ["口 (kǒu)", "本 (běn)", "盘 (pán)", "杯 (bēi)"], a: 1, e: "本 (běn) — formed from the wood radical 木 plus a root bar — classifies bound volumes with spines like books, dictionaries, and notebooks." },
        { q: "At a hawker centre, you want to order 'one plate of chicken rice, two bowls of beef noodles, and one cup of green tea'. Which Mandarin order uses the exact container classifiers?", o: ["一碗鸡饭、两盘牛肉面、一瓶绿茶", "一本鸡饭、两口牛肉面、一个绿茶", "一瓶鸡饭、两杯牛肉面、一碗绿茶", "一盘鸡饭、两碗牛肉面、一杯绿茶"], a: 3, e: "Plates take 盘 (一盘鸡饭), bowls take 碗 (两碗牛肉面), and cups take 杯 (一杯绿茶)." }
      ]
    },
    shapemw: {
      title: "Shape & pair classifiers: 件, 条, 双, 只, 张",
      words: [["件 jiàn", "Classifier for upper-body tops, coats, and jumpers (一件衬衫, 一件外套)", "zh-CN"], ["条 tiáo", "Classifier for long, narrow, flexible, or winding things: trousers, skirts, fish, roads, rivers", "zh-CN"], ["双 shuāng", "Classifier for matched pairs of two separate items: shoes, socks, chopsticks (never trousers)", "zh-CN"], ["只 zhī", "Classifier for small animals, birds (not fish), or one single item from a pair", "zh-CN"], ["张 zhāng", "Classifier for flat surfaces, sheets, tickets, and furniture tops (纸, 电影票, 桌子, 床)", "zh-CN"]],
      qs: [
        { q: "Why do trousers (裤子), fish (鱼), rivers (河), and roads (路) all take the same Mandarin classifier 条 (tiáo)?", o: ["They are all matched pairs made of two separate items", "They are all thin flat sheets or rectangular furniture tops", "They all share a long, narrow, flexible, or winding 3D shape", "They are all small animals or upper-body garments"], a: 2, e: "Mandarin groups nouns by 3D visual shape, so long, narrow, flexible, or winding things all take 条 (tiáo)." },
        { q: "How do you accurately say 'two pairs of trousers (裤子)', 'two cinema tickets (电影票)', 'one single sock (袜子)', and 'two fish (鱼)'?", o: ["两条裤子, 两张电影票, 一只袜子, 两条鱼", "两双裤子, 两本电影票, 一双袜子, 两只鱼", "两条裤子, 两本电影票, 一条袜子, 两只鱼", "两件裤子, 两张电影票, 一只袜子, 两条鱼"], a: 0, e: "Trousers and fish take 条 (两条裤子, 两条鱼), flat tickets take 张 (两张电影票), and one odd sock from a pair takes 只 (一只袜子)." }
      ]
    },
    timedur: {
      title: "这/那/哪 + measure words & durations",
      words: [["这 zhè / 那 nà / 哪 nǎ", "This, that, and which (with 口 radical) — must keep the noun's classifier", "zh-CN"], ["几 jǐ / 多少 duōshao", "How many: 几 (1–10) needs a classifier; 多少 (>10 or any) makes it optional", "zh-CN"], ["小时 xiǎoshí", "Hour duration — needs 个 (两个小时 = 2 hours, unlike 两点 = 2:00)", "zh-CN"], ["年 nián / 天 tiān / 分钟 fēnzhōng", "Self-measuring duration units (year, day, minute) that never take 个 (两年, 三天, 二十分钟)", "zh-CN"], ["Point in time (WHEN?)", "Sits before the verb with no 在 (我上午八点上中文课; 我两点学中文)"], ["Time duration (HOW LONG?)", "Sits after the verb between verb and object (or before 没 in negatives)"]],
      qs: [
        { q: "Which three time-duration units are self-measuring and therefore NEVER take 个 (gè)?", o: ["年 (year), 天 (day), and 分钟 (minute)", "小时 (hour), 月 (month), and 星期 (week)", "点 (o'clock), 小时 (hour), and 天 (day)", "年 (year), 月 (month), and 星期 (week)"], a: 0, e: "年, 天, and 分钟 are self-measuring and take no 个 (两年, 三天, 二十分钟), whereas 小时, 月, and 星期 durations must keep 个." },
        { q: "Which pair correctly translates 'which dictionary?' (词典) and 'Yesterday I read a book for two hours'?", o: ["那本词典？ and 我昨天两个小时看了书。", "哪词典？ and 我看了书在昨天两个小时。", "哪本词典？ and 我两个小时昨天看了书。", "哪本词典？ and 我昨天看了两个小时书。"], a: 3, e: "哪 (which, with 口 radical) keeps the classifier 本 (哪本词典？), while point-in-time 昨天 sits before the verb and duration 两个小时 sits after the verb (我昨天看了两个小时书。)." }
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
