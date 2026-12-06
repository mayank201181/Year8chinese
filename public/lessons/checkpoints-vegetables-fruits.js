/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["巴刹 bāshā", "Singapore wet market", "zh-CN"], ["便宜 piányi", "cheap (pronounced piányi, never biànyí)", "zh-CN"], ["两斤 liǎng jīn", "two jin (use 两 before a measure word, never 二斤)", "zh-CN"], ["三块五 sān kuài wǔ", "$3.50 in spoken Mandarin, never $3.05", "zh-CN"], ["便宜一点儿吧 piányi yìdiǎnr ba", "make it a bit cheaper (never 有点儿便宜)", "zh-CN"], ["打八折 dǎ bā zhé", "20% off (you pay 80% of the price)", "zh-CN"]],
      qs: [
        { q: "How is 便宜 ('cheap') pronounced in Mandarin?", o: ["biànyí", "piànyì", "piányi", "biányi"], a: 2, e: "便宜 is pronounced piányi (2nd tone + neutral tone), never biànyí." },
        { q: "Chloe wrongly said 这些草莓是很甜 and 我要二斤番茄. Which corrected version fixes BOTH errors caught in the cold open?", o: ["这些草莓很甜，我要两斤番茄。", "这些草莓是很甜，我要两斤番茄。", "这些草莓很甜，我要二斤番茄。", "这些草莓是很甜，我要二斤番茄。"], a: 0, e: "Drop the forbidden 是 (shì) before the adjective 甜 (tián), and use 两斤 (liǎng jīn) instead of 二斤 before a measure word." }
      ]
    },
    fruits: {
      title: "Fruits, radicals & taste",
      words: [["水果 shuǐguǒ", "fruit ('water-fruit'); 艹 marks plants/berries, 木 marks fruit trees", "zh-CN"], ["新鲜 xīnxiān", "fresh (鲜 combines 鱼 fish + 羊 lamb)", "zh-CN"], ["甜 tián", "sweet (舌 tongue + 甘 sweet)", "zh-CN"], ["多汁 duōzhī", "juicy (e.g. 这个西瓜又大又多汁)", "zh-CN"], ["西瓜很甜 xīguā hěn tián", "watermelon is sweet (soft 很 neutralises comparison; never use 是)", "zh-CN"], ["又新鲜又甜 yòu xīnxiān yòu tián", "both fresh and sweet (又…又… pairs two adjectives without 是)", "zh-CN"]],
      qs: [
        { q: "Why does 西瓜很甜 (xīguā hěn tián, 'Watermelon is sweet') include 很 (hěn) instead of bare 西瓜甜?", o: ["Because 很 replaces the verb 'is' only when talking about fruit", "Because bare 西瓜甜 sounds comparative ('sweeter than other fruit'), and soft 很 makes it a neutral statement", "Because 西瓜甜 is incomplete unless you also add 是 before 很", "Because 很 changes the meaning of 甜 from 'sweet' to 'fragrant'"], a: 1, e: "A bare adjective like 西瓜甜 sounds comparative ('sweeter than other fruit'), so soft 很 (hěn) neutralises it into a calm statement." },
        { q: "How do you say 'This punnet of strawberries is both fresh and sweet' using the right classifier and 又…又…?", o: ["这根草莓又新鲜又甜。", "这盒草莓是又新鲜又甜。", "这盒草莓又新鲜很甜。", "这盒草莓又新鲜又甜。"], a: 3, e: "Use the punnet classifier 盒 (hé) for strawberries and pair both adjectives with 又…又… (yòu… yòu…) with zero 是." }
      ]
    },
    veggies: {
      title: "Vegetables & healthy eating",
      words: [["蔬菜 shūcài", "vegetables (both characters wear the 艹 plant radical)", "zh-CN"], ["西红柿 xīhóngshì", "tomato in Northern Mandarin (same as Singapore 番茄 fānqié)", "zh-CN"], ["土豆 tǔdòu", "potato ('earth-bean'; same as Singapore 马铃薯 mǎlíngshǔ)", "zh-CN"], ["胡萝卜 húluóbo", "carrot (neutral bo; plain 萝卜 luóbo means white radish)", "zh-CN"], ["多吃 duō chī", "eat more (put 多/少 before the verb, never 吃多)", "zh-CN"], ["对身体好 duì shēntǐ hǎo", "good for your health (pairs with 很有营养, very nutritious)", "zh-CN"]],
      qs: [
        { q: "Why must you NEVER drop 胡 (hú) from 胡萝卜 (húluóbo) when you mean 'carrot'?", o: ["Because plain 萝卜 (luóbo) means white radish, not carrot", "Because plain 萝卜 (luóbo) means potato", "Because plain 萝卜 (luóbo) means cucumber", "Because 萝卜 is only used for fruit"], a: 0, e: "胡萝卜 (húluóbo) means carrot, whereas dropping 胡 leaves 萝卜 (luóbo), which means white radish." },
        { q: "Which sentence correctly advises someone to 'eat more leafy greens and drink less cola'?", o: ["我们应该吃多青菜，喝少可乐。", "我们应该多吃青菜，喝少可乐。", "我们应该多吃青菜，少喝可乐。", "我们应该吃多了青菜，少喝可乐。"], a: 2, e: "Adverbial 多 (more) and 少 (less) stand BEFORE the verb (多吃青菜, 少喝可乐); 吃多了 means you overate." }
      ]
    },
    weights: {
      title: "Weights (斤/公斤) & money",
      words: [["一斤 yì jīn", "500 grams (half a kilogram)", "zh-CN"], ["一公斤 yì gōngjīn", "1 kilogram, equal to 两斤 (2 jin / 1,000 g)", "zh-CN"], ["一斤半 yì jīn bàn", "750 grams (1.5 jin; 半斤 bàn jīn is 250 g)", "zh-CN"], ["三元五角 sān yuán wǔ jiǎo", "written 3.50 (spoken 三块五 or 三块五毛钱, never 三块五钱)", "zh-CN"], ["两块二 liǎng kuài èr", "$2.20 (两 before 块; trailing bare 2 reverts to 二)", "zh-CN"], ["怎么卖 zěnme mài", "how is it sold (卖 mài = sell; 买 mǎi = buy)", "zh-CN"]],
      qs: [
        { q: "How many grams are in 半斤 (bàn jīn) and 一斤半 (yì jīn bàn)?", o: ["半斤 = 500 g and 一斤半 = 1,000 g", "半斤 = 250 g and 一斤半 = 750 g", "半斤 = 250 g and 一斤半 = 500 g", "半斤 = 750 g and 一斤半 = 1,500 g"], a: 1, e: "Because 一斤 (yì jīn) is 500 g, 半斤 (0.5 jin) is 250 g and 一斤半 (1.5 jin) is 750 g." },
        { q: "A fruit stall sells apples at 六块五一斤 (liù kuài wǔ yì jīn). If you buy 一公斤 (yì gōngjīn) of apples, how much do you pay?", o: ["6.05 yuan", "6.50 yuan", "12.10 yuan", "13 yuan"], a: 3, e: "六块五 means 6.50 yuan (never 6.05), and 一公斤 equals 两斤 (2 jin), so 2 × 6.50 = 13 yuan (十三块钱)." }
      ]
    },
    bargain: {
      title: "Bargaining, 有点儿 vs 一点儿 & 打折",
      words: [["贵 guì", "expensive (contains the cowrie-shell money radical 贝 underneath)", "zh-CN"], ["太贵了 tài guì le", "too expensive (太 + Adjective + 了 means 'too' or 'so')", "zh-CN"], ["有点儿 yǒudiǎnr", "a bit (placed BEFORE an adjective for a mild complaint)", "zh-CN"], ["一点儿 yìdiǎnr", "a little (placed AFTER an adjective for polite requests or comparisons)", "zh-CN"], ["打折 dǎ zhé", "discount (打N折 means pay N/10: 打八折 = pay 80%, 20% off)", "zh-CN"], ["找钱 zhǎo qián", "give change (找 means 'balance the difference'; e.g. 找您两块)", "zh-CN"]],
      qs: [
        { q: "How do 有点儿 (yǒudiǎnr) and 一点儿 (yìdiǎnr) differ in position and meaning?", o: ["有点儿 goes BEFORE an adjective for a mild complaint; 一点儿 goes AFTER an adjective for a polite request or comparison", "有点儿 goes AFTER an adjective for a polite request; 一点儿 goes BEFORE an adjective for a mild complaint", "Both go BEFORE an adjective and can be swapped freely when bargaining", "有点儿 is used only with prices, while 一点儿 is used only with taste"], a: 0, e: "Put 有点儿 before an adjective for a mild complaint (有点儿贵) and 一点儿 after an adjective for a polite request (便宜一点儿吧)." },
        { q: "A fruit box originally costs ¥50 and is on sale at 打七折 (dǎ qī zhé). How much do you pay?", o: ["¥15", "¥35", "¥40", "¥43"], a: 1, e: "打七折 (dǎ qī zhé) means paying 70% of the original price (30% off), so ¥50 × 0.7 = ¥35." }
      ]
    },
    market: {
      title: "At a wet market or supermarket",
      words: [["超市 chāoshì", "supermarket (air-conditioned, metric 公斤 tags and 打折 promos, unlike 巴刹)", "zh-CN"], ["老板 lǎobǎn", "boss or stallholder (polite way to address a vendor with 您 nín)", "zh-CN"], ["来 lái", "brisk ordering/buying verb at stalls (e.g. 再来一串香蕉吧)", "zh-CN"], ["一共 yígòng", "altogether / total bill (always check 一共 vs 找多少钱, change)", "zh-CN"], ["虽然…但是… suīrán… dànshì…", "although … however … (connective for comparing 巴刹 and 超市)", "zh-CN"], ["茄子 qiézi", "aubergine (shouted instead of 'Cheese!' for photos so qié makes you smile)", "zh-CN"]],
      qs: [
        { q: "In a wet-market dialogue, how is the verb 来 (lái) used in 再来一串香蕉吧?", o: ["To invite the stallholder to come to your home", "To ask where the bananas came from", "To ask how much change the stallholder will give you", "As a brisk, natural ordering or buying verb ('let me also have another bunch of bananas')"], a: 3, e: "At stalls and restaurants, 来 (lái) acts as a brisk, idiomatic ordering or buying verb instead of repeating 我要买." },
        { q: "Grandma buys 两斤 (liǎng jīn) of 青菜 at 两块五 per jin and 一斤半 (yì jīn bàn) of 西红柿 at 四块 per jin, then pays 二十块钱 (20 yuan). How much change (找多少钱) should she receive?", o: ["5 yuan", "7 yuan", "9 yuan", "11 yuan"], a: 2, e: "Greens cost 2 × 2.50 = 5 yuan and tomatoes cost 1.5 × 4 = 6 yuan (一共 11 yuan), so change from 20 yuan is 9 yuan." }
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
