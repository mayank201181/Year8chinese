/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["出去吃饭 chūqù chīfàn", "to go out to eat / eating out", "zh-CN"], ["小贩中心 xiǎofàn zhōngxīn", "Singapore hawker centre", "zh-CN"], ["餐厅 cāntīng", "restaurant or dining hall", "zh-CN"], ["好喝 hǎohē", "tasty to drink (used for drinks and soups, not 好吃)", "zh-CN"], ["菜单 càidān", "menu (for picking dishes, not paying the bill)", "zh-CN"], ["买单 mǎidān", "to pay the bill (do not confuse with 菜单 càidān)", "zh-CN"]],
      qs: [
        { q: "In the cold open, what does 小贩中心 (xiǎofàn zhōngxīn) refer to in Singapore?", o: ["A hawker centre", "A hotel dining hall", "A traditional teahouse", "A restaurant kitchen"], a: 0, e: "Lǎoshī Lin defines 小贩中心 (xiǎofàn zhōngxīn) as a Singapore hawker centre, contrasting it with a restaurant (餐厅 cāntīng)." },
        { q: "Chloe wants to praise hot-and-sour soup (酸辣汤) and ask for the bill at the end of a meal. Which pair fixes both of her cold-open mistakes?", o: ["酸辣汤很好吃 (hǎochī) and 菜单 (càidān)", "酸辣汤很好吃 (hǎochī) and 买单 (mǎidān)", "酸辣汤很好喝 (hǎohē) and 菜单 (càidān)", "酸辣汤很好喝 (hǎohē) and 买单 (mǎidān)"], a: 3, e: "In Mandarin you drink soup, so soup takes 好喝 (hǎohē), and asking for the bill uses 买单 (mǎidān) rather than 菜单 (càidān, menu)." }
      ]
    },
    arriving: {
      title: "Arriving & Seating",
      words: [["家 jiā", "classifier for restaurants, cafés, and shops (e.g. 一家饭馆)", "zh-CN"], ["食阁 shígé", "air-conditioned indoor mall food court", "zh-CN"], ["服务员 fúwùyuán", "waiter or restaurant server", "zh-CN"], ["位 wèi", "polite classifier for guests and customers (e.g. 请问几位？)", "zh-CN"], ["请坐 qǐng zuò", "please sit (坐 is the verb to sit: two people on ground)", "zh-CN"], ["座位 zuòwèi", "seat (座 adds roof radical 广 to form the noun)", "zh-CN"]],
      qs: [
        { q: "How do the twin characters 坐 (zuò) and 座 (zuò) differ in Mandarin?", o: ["坐 is the noun 'seat' (with roof radical 广), while 座 is the verb 'to sit'.", "坐 is the verb 'to sit', while 座 adds the roof radical 广 to form the noun 'seat'.", "坐 is used only at hawker centres, while 座 is used only in indoor food courts.", "坐 is the polite classifier for guests, while 座 is the classifier for tables."], a: 1, e: "坐 shows two people (人人) on the ground (土) as the verb 'to sit' (请坐), while adding roof radical 广 makes the noun 座 ('seat', 座位)." },
        { q: "A server asks 欢迎光临！请问你们有几位？ ('Welcome! How many in your party?'). Which reply uses the polite guest classifier and the right character for 'seat'?", o: ["我们有四位。靠窗户有坐位吗？", "我们有四家。靠窗户有座位吗？", "我们有四位。靠窗户有座位吗？", "我们有四张。靠窗户有座位吗？"], a: 2, e: "Echo polite 位 (wèi) for guests (家 is for restaurants and 张 is for tables), and use 座 with roof radical 广 in 座位 (zuòwèi, seat)." }
      ]
    },
    ordering: {
      title: "Ordering Dishes",
      words: [["点菜 diǎncài", "to order food in general (drop 菜 when naming a dish)", "zh-CN"], ["来 lái", "idiomatic ordering verb meaning bring us / let us have", "zh-CN"], ["再来 zài lái", "bring another / one more (put 再 before 来)", "zh-CN"], ["一道菜 yī dào cài", "one course or cooked dish (classifier 道 dào)", "zh-CN"], ["一份 yī fèn", "one portion or set meal (e.g. 一份午餐套餐)", "zh-CN"], ["够了，谢谢 gòu le, xièxie", "that is enough, thank you (reply to 还要别的吗？)", "zh-CN"]],
      qs: [
        { q: "What is the correct rule for using the separable verb-object compound 点菜 (diǎncài) when you name a specific dish?", o: ["Drop 菜 because 点菜 already contains the generic object 'dishes', and use 点 alone before the dish.", "Keep 菜 after 点 and insert 了 between 菜 and the specific dish name.", "Drop 点 and place 菜 directly before the measure word and dish name.", "Place 再 directly between 点 and 菜 whenever you name a specific dish."], a: 0, e: "点菜 (diǎncài) is 点 + generic 菜, so when a specific dish follows you drop 菜 (e.g. 我想点北京烤鸭, never 我想点菜北京烤鸭)." },
        { q: "You want round two: another plate of dumplings (饺子) and two more bowls of rice (米饭). Which Mandarin order is completely correct?", o: ["服务员，再来一碗饺子，再来二盘米饭！", "服务员，再来一盘饺子，再来两碗米饭！", "服务员，来再一盘饺子，来再两碗米饭！", "服务员，点菜一盘饺子，点菜两碗米饭！"], a: 1, e: "Put 再 (zài) before 来 (lái) for 'another', match dumplings with 一盘 (plate) and rice with 碗 (bowl), and use 两 (liǎng) for two." }
      ]
    },
    flavours: {
      title: "Five Flavours",
      words: [["酸甜苦辣咸 suān tián kǔ là xián", "five flavours in order: sour, sweet, bitter, spicy, salty", "zh-CN"], ["清淡 qīngdàn", "light and mild in flavour (not greasy)", "zh-CN"], ["香 xiāng", "fragrant and savoury in smell and taste", "zh-CN"], ["少放盐 shǎo fàng yán", "put less salt (keep 放 for seasoning adjustments)", "zh-CN"], ["不要放香菜 bù yào fàng xiāngcài", "please do not put coriander / cilantro in", "zh-CN"], ["我对花生过敏 wǒ duì huāshēng guòmǐn", "I am allergic to peanuts (Subject + 对 + Allergen + 过敏)", "zh-CN"]],
      qs: [
        { q: "What is the classic Mandarin order of the Five Flavours (酸甜苦辣咸 suān tián kǔ là xián), and how is 'sweet-and-sour fish' ordered?", o: ["Sweet, sour, bitter, spicy, salty — and 甜酸鱼 (sweet before sour)", "Spicy, sour, sweet, salty, bitter — and 酸辣鱼 (sour before spicy)", "Sour, salty, bitter, sweet, spicy — and 咸甜鱼 (salty before sweet)", "Sour, sweet, bitter, spicy, salty — and 酸甜鱼 (sour before sweet)"], a: 3, e: "Mandarin lists 酸 (sour), 甜 (sweet), 苦 (bitter), 辣 (spicy), 咸 (salty) and puts sour before sweet in 酸甜鱼." },
        { q: "How do you tell the waiter you are allergic to seafood (海鲜) and ask for the beef noodles not to be too spicy?", o: ["我过敏海鲜，牛肉面请不要太辣。", "我对过敏海鲜，牛肉面请不要太辣。", "我对海鲜过敏，牛肉面请不要太辣。", "我对海鲜过敏，牛肉面请太不要辣。"], a: 2, e: "Anchor 对 (duì) right before the allergen in Subject + 对 + Allergen + 过敏 (我对海鲜过敏), and say 不要太辣 (not too spicy)." }
      ]
    },
    paying: {
      title: "Paying the Bill",
      words: [["结账 jiézhàng", "to settle or pay the bill (like 买单 mǎidān)", "zh-CN"], ["刷卡 shuākǎ", "to pay by card (e.g. 这里可以刷卡吗？)", "zh-CN"], ["找 zhǎo", "to give change in money contexts (e.g. 找您十六块)", "zh-CN"], ["打包 dǎbāo", "to pack leftovers or order takeaway in person", "zh-CN"], ["点外卖 diǎn wàimài", "to order food delivery to your home via an app", "zh-CN"], ["便宜 piányi", "cheap or inexpensive (multi-reading character; never biànyi)", "zh-CN"]],
      qs: [
        { q: "What is the difference between 打包 (dǎbāo) and 点外卖 (diǎn wàimài)?", o: ["打包 means ordering food delivery to your home via an app, while 点外卖 means packing leftovers at the table.", "打包 means paying for your restaurant bill in cash, while 点外卖 means scanning a QR code to pay.", "打包 means packing leftovers or getting takeaway in person, while 点外卖 means ordering food delivery to your home via an app.", "打包 means asking the server for extra bowls, while 点外卖 means asking the server for the bill."], a: 2, e: "打包 (dǎbāo, origin of Singlish 'dabao') is packing leftovers or takeaway in person, whereas 点外卖 (diǎn wàimài) is app delivery to your home." },
        { q: "Your meal costs 52元 for dishes, 6元 for rice, and 12元 for tea, and you pay with 100元 cash. How should the waiter state the total and your change?", o: ["一共七十块，找您三十块。", "一共三十块，找您七十块。", "一共七十块，买单三十块。", "一共一百块，找您七十块。"], a: 0, e: "52 + 6 + 12 = 70元 (七十块) total and 100 − 70 = 30元 (三十块) change, using 一共 (altogether) and 找您 (here is your change)." }
      ]
    },
    review: {
      title: "5-Star Review",
      words: [["虽然…但是… suīrán… dànshì…", "although… yet… (balances a drawback with praise)", "zh-CN"], ["不但…而且… bùdàn… érqiě…", "not only… but also… (links two positive strengths)", "zh-CN"], ["又…又… yòu… yòu…", "both… and… (joins two adjectives; never use 是 or 和)", "zh-CN"], ["环境 huánjìng", "environment or ambience of a restaurant", "zh-CN"], ["干净 gānjìng", "clean (e.g. 这家餐厅很干净)", "zh-CN"], ["推荐 tuījiàn", "to recommend (key verdict word for closing a review)", "zh-CN"]],
      qs: [
        { q: "In a top-band IGCSE restaurant review, besides describing the food's taste (味道), which other aspects should you include?", o: ["Only the exact street address, table number, and opening hours of the venue", "The ambience (环境 huánjìng), service (服务), price, and recommendation (推荐 tuījiàn)", "A complete list of every dish name printed on the restaurant's menu", "A list of all five Mandarin flavours repeated after every single dish"], a: 1, e: "Top-band reviews go beyond food nouns to cover 环境 (ambience), 服务 (service), 味道 (taste), price, and a verdict with 推荐 (recommend)." },
        { q: "You want to write in your review that a hawker stall's food is both cheap (便宜 piányi) and delicious (好吃 hǎochī). Which Mandarin sentence is grammatically correct?", o: ["这里的菜是便宜和好吃。", "这里的菜很便宜和好吃。", "这里的菜是又便宜和又好吃！", "这里的菜又便宜又好吃！"], a: 3, e: "Join two adjectives with 又 + Adj1 + 又 + Adj2 (又便宜又好吃); never put 是 before adjectives or use 和 to join adjectives." }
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
