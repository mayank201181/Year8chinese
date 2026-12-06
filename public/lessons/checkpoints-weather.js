/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["热 rè", "hot; never put 是 (shì) before it", "zh-CN"], ["下雨 xià yǔ", "to rain; never put 是 (shì) before it", "zh-CN"], ["刮风 guā fēng", "to be windy; do not put 大 (dà) outside before it", "zh-CN"], ["比 bǐ", "than; never put 很 (hěn) inside a comparison", "zh-CN"], ["就 jiù", "then; must follow the subject, never placed before 我 (wǒ)", "zh-CN"], ["一把雨伞 yì bǎ yǔsǎn", "one umbrella; uses 把 instead of 个", "zh-CN"]],
      qs: [
        { q: "In the cold open, Bao corrects Chloe's phrase 一个雨伞. Which is the correct Mandarin for \"one umbrella\"?", o: ["一个雨伞 (yí gè yǔsǎn)", "大把雨伞 (dà bǎ yǔsǎn)", "一把雨伞 (yì bǎ yǔsǎn)", "雨伞一把 (yǔsǎn yì bǎ)"], a: 2, e: "Bao corrects 一个雨伞 to 一把雨伞 (yì bǎ yǔsǎn), replacing 个 with 把 before 雨伞." },
        { q: "Chloe's faulty script says \"如果明天下雨，就我带一个雨伞\". Which rewrite fixes all the errors flagged in the cold open?", o: ["如果明天下雨，我就带一把雨伞。", "如果明天下雨，就我带一把雨伞。", "如果明天下雨，我就带一个雨伞。", "如果明天是下雨，我就带一把雨伞。"], a: 0, e: "Put 就 (jiù) after the subject 我 (wǒ), replace 一个雨伞 with 一把雨伞 (yì bǎ yǔsǎn), and never put 是 (shì) before 下雨 (xià yǔ)." }
      ]
    },
    conditions: {
      title: "Weather types & verb-object splits",
      words: [["天气怎么样？ tiānqì zěnmeyàng?", "How is the weather? (placed after time and place)", "zh-CN"], ["晴天 qíngtiān", "sunny day (sky noun with sun radical 日; takes 是)", "zh-CN"], ["阴天 yīntiān", "overcast day (sky noun ending in 天; takes 是)", "zh-CN"], ["多云 duōyún", "cloudy (cloud state; drops 是)", "zh-CN"], ["下大雨 xià dà yǔ", "heavy rain (verb-object 下雨 split by 大; never takes 是)", "zh-CN"], ["刮大风 guā dà fēng", "strong wind (verb-object 刮风 split by 大; never takes 是)", "zh-CN"]],
      qs: [
        { q: "Which weather word belongs to the Sky Noun family that takes 是 (shì), as in \"今天是___\"?", o: ["多云 (duōyún)", "晴天 (qíngtiān)", "下雨 (xià yǔ)", "刮风 (guā fēng)"], a: 1, e: "Sky nouns ending in 天 (晴天 sunny, 阴天 overcast) take 是, while 多云 drops 是 and 下雨/刮风 are verb-object pairs that never take 是." },
        { q: "Applying the verb-object split rule, how do you say \"Today Singapore has light rain and strong winds\" in Mandarin?", o: ["今天新加坡小下雨，也大刮风。", "今天新加坡是下小雨，也是刮大风。", "今天新加坡下雨小，也刮风大。", "今天新加坡下小雨，也刮大风。"], a: 3, e: "Insert 小 (light) and 大 (strong) inside verb-object pairs right before the noun (下小雨, 刮大风), linking them with ，也 and no 是." }
      ]
    },
    temperature: {
      title: "Temperatures, feelings & no 是",
      words: [["气温 qìwēn", "air temperature (measured in 度 dù, degrees Celsius)", "zh-CN"], ["零下 língxià", "below zero (零下 + number + 度 for minus °C)", "zh-CN"], ["暖和 nuǎnhuo", "warm (neutral-tone second syllable, not hé)", "zh-CN"], ["凉快 liángkuai", "cool (2-dot ice radical 冫; neutral-tone second syllable)", "zh-CN"], ["潮湿 cháoshī", "humid (both characters have 3-dot water radical 氵)", "zh-CN"], ["太热了 tài rè le", "way too hot! (no 是 before adjectives; negative 不太热 drops 了)", "zh-CN"]],
      qs: [
        { q: "In Brush's \"2, 3, 4 Radical Dots\" rule, what do 2-dot (冫), 3-dot (氵), and 4-dot (灬) radicals indicate in 冷, 潮湿, and 热?", o: ["2 dots = water, 3 dots = fire, 4 dots = ice", "2 dots = warm, 3 dots = cool, 4 dots = humid", "2 dots = sun, 3 dots = rain, 4 dots = snow", "2 dots = ice/cold, 3 dots = water/moisture, 4 dots = fire/heat"], a: 3, e: "Two dots (冫) mean ice/freezing (冷, 凉), three dots (氵) mean liquid moisture (温, 潮湿), and four dots (灬) mean blazing fire/heat (热)." },
        { q: "How do you correctly say \"Today's air temperature is −8°C, and it is very cold\" in Mandarin?", o: ["今天的气温是零下八度，是冷。", "今天的气温是零下八度，很冷。", "今天的气温是八度零下，很冷。", "今天的气温是零八度，很冷。"], a: 1, e: "Write −8°C as 零下 + number + 度 (零下八度), link the number with 是, and pair the adjective 冷 with degree adverb 很 (never 是)." }
      ]
    },
    forecasts: {
      title: "Past, today & tomorrow's forecast",
      words: [["天气预报 tiānqì yùbào", "weather forecast", "zh-CN"], ["昨天 zuótiān", "yesterday (past completed events take 了; 没 drops 了)", "zh-CN"], ["明天下午 míngtiān xiàwǔ", "tomorrow afternoon (big-to-small time order, placed near front)", "zh-CN"], ["会 huì", "will (modal verb for future weather prediction; negative 不会 bú huì)", "zh-CN"], ["比 bǐ", "than (A 比 B + adjective; never add 很 or 非常)", "zh-CN"], ["转 zhuǎn", "turning into (mid-day forecast shorthand, e.g. 多云转晴)", "zh-CN"]],
      qs: [
        { q: "In Chinese TV and phone-app forecasts using 转 (zhuǎn), what does 多云转晴 (duōyún zhuǎn qíng) mean?", o: ["Cloudy turning sunny", "Overcast turning to light rain", "Sunny turning to heavy snow", "Cloudier than yesterday"], a: 0, e: "转 (zhuǎn) means 'turning into' mid-day, so 多云 (cloudy) + 转 + 晴 (sunny) means cloudy turning sunny." },
        { q: "Applying the 比 (bǐ) comparison rule, how do you say \"Tomorrow will be a little cooler than today\" in Mandarin?", o: ["明天比今天很凉快。", "明天比今天一点儿凉快。", "明天比今天凉快一点儿。", "明天比今天非常凉快一点儿。"], a: 2, e: "Use A + 比 + B + adjective + 一点儿 (明天比今天凉快一点儿), putting 一点儿 after the adjective and never inserting 很 or 非常." }
      ]
    },
    plans: {
      title: "Weather & knock-on plans",
      words: [["因为…，所以… yīnwèi…, suǒyǐ…", "because…, therefore… (paired connectors; 所以 precedes the subject)", "zh-CN"], ["如果…，就… rúguǒ…, jiù…", "if…, then… (adverb 就 must follow the subject)", "zh-CN"], ["带一把雨伞 dài yì bǎ yǔsǎn", "bring an umbrella (measure word 把 for handles)", "zh-CN"], ["穿一件雨衣 chuān yí jiàn yǔyī", "wear a raincoat", "zh-CN"], ["待在家 dāi zài jiā", "stay at home (待 dāi = stay, not 带 dài = bring)", "zh-CN"], ["比赛取消了 bǐsài qǔxiāo le", "the match was cancelled", "zh-CN"]],
      qs: [
        { q: "Brush untangles three sound-alike verbs: 带 (dài), 戴 (dài), and 待 (dāi). Which set of meanings is correct?", o: ["带 = stay, 戴 = bring, 待 = wear accessories", "带 = wear accessories, 戴 = stay, 待 = bring", "带 = bring, 戴 = wear accessories, 待 = stay", "带 = bring, 戴 = stay, 待 = wear accessories"], a: 2, e: "带 (dài) means bring/carry (带一把雨伞), 戴 (dài) means wear accessories, and 待 (dāi) means stay (待在家)." },
        { q: "How do you correctly say \"If it rains tomorrow afternoon, we will stay at home and read\" in Mandarin?", o: ["如果明天下午下雨，我们就待在家看书。", "如果明天下午下雨，就我们待在家看书。", "如果明天下午下雨，我们就带在家看书。", "如果明天下午下雨，所以我们待在家看书。"], a: 0, e: "Pair 如果 (if) with adverb 就 placed after the subject 我们 (我们就…), and use 待 (dāi, stay) in 待在家." }
      ]
    },
    world: {
      title: "Multi-city weather bulletins",
      words: [["雷阵雨 léizhènyǔ", "thundery showers (classic Singapore afternoon forecast)", "zh-CN"], ["悉尼 Xīní", "Sydney (Southern Hemisphere city where December 十二月 is summer)", "zh-CN"], ["到 dào", "to (links low and high values in temperature ranges)", "zh-CN"], ["低 dī", "low (temperatures 气温 use 高 high or 低 low, never 大/小)", "zh-CN"], ["应该 yīnggāi", "should (used for practical weather forecast advice)", "zh-CN"], ["别忘了 bié wàng le", "don't forget (used for practical going-out advice)", "zh-CN"]],
      qs: [
        { q: "On the December (十二月) four-city forecast board, why is 悉尼 (Xīní, Sydney) 21–28度，暖和舒服 while 北京 and 伦敦 are cold?", o: ["Sydney sits on the equator, so it stays hot and humid all year", "十二月 means June in Mandarin, when Sydney is hottest", "暖和舒服 means freezing cold with strong dry winds", "Sydney is in the Southern Hemisphere, so December is summer there"], a: 3, e: "Sydney (悉尼) is in the Southern Hemisphere, so December (十二月) is warm summer there while Beijing and London are in winter." },
        { q: "On the forecast board, London's minimum is 4°C and Singapore's minimum is 26°C (a 22°C gap). Which sentence compares them correctly?", o: ["伦敦的最低气温比新加坡小二十二度。", "伦敦的最低气温比新加坡低二十二度。", "伦敦的最低气温比新加坡很低二十二度。", "伦敦的最低气温比新加坡高二十二度。"], a: 1, e: "Temperatures (气温) use 高 (high) or 低 (low) — never 大/小 — and drop 很 inside 比, with 26°C − 4°C = 22°C (二十二度)." }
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
