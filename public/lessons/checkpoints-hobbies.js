/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Physical-motion verbs", "Mandarin matches each hobby verb to its physical action, unlike English 'play'"], ["课外活动 kèwài huódòng", "co-curricular activities (CCAs) at school", "zh-CN"], ["东海岸公园 Dōnghǎi'àn Gōngyuán", "East Coast Park, a Singapore park for weekend cycling", "zh-CN"]],
      qs: [
        { q: "What does 课外活动 (kèwài huódòng) mean in Singapore school life?", o: ["Co-curricular activities (CCAs)", "Weekend homework assignments", "Physical education exams", "Outdoor cycling parks"], a: 0, e: "课外活动 (kèwài huódòng) is the Mandarin term for school co-curricular activities (CCAs)." },
        { q: "A student translates 'play basketball', 'play the violin', and 'play chess' using the single verb 玩 (wán). Based on the cold open, why does this fail in Mandarin?", o: ["Mandarin uses one single umbrella verb for all hobbies, which is never 玩 (wán).", "Mandarin matches each hobby to a specific verb for its physical motion instead of one umbrella verb 'play'.", "玩 (wán) can only be placed after the noun, never before it.", "Sports and musical instruments do not take any verb in Mandarin."], a: 1, e: "Unlike English 'play', Mandarin acts like a physicist and picks a specific verb matching what your body physically does." }
      ]
    },
    sports: {
      title: "Sports verbs: 打, 踢 & 骑",
      words: [["打 dǎ", "hand-radical (扌) verb for hand and racket sports like basketball and badminton", "zh-CN"], ["踢足球 tī zúqiú", "play football; uses foot-radical verb 踢 (kick), never 打 or 玩", "zh-CN"], ["骑自行车 qí zìxíngchē", "ride a bicycle; uses horse-radical verb 骑 (straddle)", "zh-CN"], ["滑冰 huábīng", "ice-skate; uses water-radical verb 滑 (glide), like 滑雪 (ski)", "zh-CN"], ["玩 wán", "mess around or play games and toys; never used for sports", "zh-CN"], ["游泳 yóuyǒng", "swim; separable verb-object compound (split for duration: 游了一个小时泳, never add 做/打)", "zh-CN"]],
      qs: [
        { q: "Which radical clue shows that 打 (dǎ) is used for sports like basketball, badminton, and tennis?", o: ["The foot radical 足 on the left", "The horse radical 马 on the left", "The hand radical 扌 on the left", "The water radical 氵 on the left"], a: 2, e: "打 (dǎ) begins with the left-hand radical 扌 (hand), marking ball and racket sports played with your hands." },
        { q: "How do you correctly say 'ran for half an hour' in Mandarin using the separable verb-object compound 跑步 (pǎobù)?", o: ["做了半个小时跑步", "打了半个小时跑步", "半个小时跑步了", "跑了半个小时步"], a: 3, e: "跑步 is a separable verb-object compound (never add 做 or 打), so duration slips between 跑 and 步: 跑了半个小时步." }
      ]
    },
    music: {
      title: "Music, arts & quiet hobbies",
      words: [["弹钢琴 tán gāngqín", "play the piano; 弹 (2nd tone) is for pressing keys or plucking strings", "zh-CN"], ["拉小提琴 lā xiǎotíqín", "play the violin; 拉 (pull) is for bowed strings like violin, cello, erhu", "zh-CN"], ["吹笛子 chuī dízi", "play the flute; 吹 (mouth radical 口) is for blowing wind instruments", "zh-CN"], ["音乐 yīnyuè", "music; polyphone 乐 is pronounced yuè here, not lè as in 快乐", "zh-CN"], ["下棋 xiàqí", "play chess; board games take 下 (place pieces), while computer games take 玩", "zh-CN"], ["一边…一边… yìbiān…yìbiān…", "links two simultaneous ongoing hobbies: 一边 + V1，一边 + V2", "zh-CN"]],
      qs: [
        { q: "In 音乐 (music), 乐器 (musical instrument), and 华乐团 (Chinese Orchestra), how is the polyphone 乐 pronounced?", o: ["lè, the same reading as in 快乐 (happy) and 可乐 (cola)", "yuè, NOT lè (which is used in 快乐 and 可乐)", "yào, with a falling fourth tone", "yuě, with a dipping third tone"], a: 1, e: "乐 is a polyphone read yuè in music words (音乐 yīnyuè, 乐器, 华乐团) and lè in 快乐 and 可乐." },
        { q: "Which Mandarin sentence accurately translates 'My older sister likes playing the piano, and my younger brother likes playing the violin'?", o: ["姐姐喜欢弹钢琴，弟弟喜欢拉小提琴。", "姐姐喜欢玩钢琴，弟弟喜欢弹小提琴。", "姐姐喜欢弹钢琴和弟弟喜欢拉小提琴。", "姐姐喜欢拉钢琴，弟弟喜欢吹小提琴。"], a: 0, e: "Piano takes 弹 (tán), bowed violin takes 拉 (lā), and two full clauses are separated by a comma rather than 和 (hé)." }
      ]
    },
    prefs: {
      title: "Preferences, interest & reasons",
      words: [["爱好 àihào", "hobby (4th-tone hào); e.g. 你的爱好是什么？", "zh-CN"], ["最喜欢 zuì xǐhuan", "like best / favourite; superlative 最 never stacks with 很", "zh-CN"], ["不太喜欢 bú tài xǐhuan", "don't really like; polite softened negative on the Preference Thermometer", "zh-CN"], ["讨厌 tǎoyàn", "dislike or hate; strongest negative on the Preference Thermometer", "zh-CN"], ["对…感兴趣 duì … gǎn xìngqù", "be interested in; 对 + Topic comes before 感兴趣 (negated 不感兴趣)", "zh-CN"], ["没意思 méi yìsi", "boring; negative of 有意思 (interesting), always uses 没 and never 不意思", "zh-CN"]],
      qs: [
        { q: "How do you correctly form the negative of 有意思 (yǒu yìsi, interesting) to mean 'boring'?", o: ["不意思 (bù yìsi)", "不有意思 (bù yǒu yìsi)", "没意思 (méi yìsi)", "不太意思 (bú tài yìsi)"], a: 2, e: "The negative of 有意思 (interesting) is always 没意思 (méi yìsi, boring), never 不意思 or 不有意思." },
        { q: "Which sentence accurately says 'I am very interested in Chinese music, and I like swimming best' without grammar errors?", o: ["我感兴趣对中国音乐，我很最喜欢游泳。", "我对中国音乐很感兴趣，我很最喜欢游泳。", "我感兴趣对中国音乐，我最喜欢游泳。", "我对中国音乐很感兴趣，我最喜欢游泳。"], a: 3, e: "Coverb 对 + Topic must come before 很感兴趣 (我对中国音乐很感兴趣), and superlative 最 never stacks with 很 (我最喜欢游泳)." }
      ]
    },
    modals: {
      title: "会 vs 能 vs 可以 & Verb + 得",
      words: [["会 huì", "can (learned skill / Brain); negative 不会 means not knowing how", "zh-CN"], ["能 néng", "can (physical capability or circumstance today / Body); negative 不能", "zh-CN"], ["可以 kěyǐ", "may / can (rules and permission / Boss); e.g. 这里可以拍照吗？", "zh-CN"], ["得 de", "neutral-tone complement of degree particle placed directly after a verb, never a noun", "zh-CN"], ["得 děi", "third-tone polyphone reading of 得 meaning must or have to", "zh-CN"], ["Verb-Echo / Front Object", "fixes for 得 with an object: repeat the verb or front the object"]],
      qs: [
        { q: "In Tone's '3-B Doors' rule, what does each Mandarin modal verb express?", o: ["会 (huì) = permission, 能 (néng) = learned skill, 可以 (kěyǐ) = circumstance", "会 (huì) = learned skill, 能 (néng) = circumstance/body, 可以 (kěyǐ) = permission", "会 (huì) = circumstance/body, 能 (néng) = permission, 可以 (kěyǐ) = learned skill", "会 (huì) = must/obligation, 能 (néng) = learned skill, 可以 (kěyǐ) = future plan"], a: 1, e: "Use the 3-B Doors: Brain (learned skill) = 会, Body/today (circumstance) = 能, Boss/rules (permission) = 可以." },
        { q: "Olympic swimmer Joseph Schooling has a fever today, and his sister plays the piano very well. Which pair of Mandarin sentences is completely correct?", o: ["他今天发烧，不会去游泳。 / 姐姐弹钢琴得非常好。", "他今天发烧，不可以去游泳。 / 姐姐弹钢琴得非常好。", "他今天发烧，不能去游泳。 / 姐姐钢琴弹得非常好。", "他今天发烧，不能去游泳。 / 姐姐弹钢琴得非常好。"], a: 2, e: "A fever blocking you today takes 不能 (never 不会), and 得 must directly follow the verb (姐姐钢琴弹得非常好 or 姐姐弹钢琴弹得非常好)." }
      ]
    },
    cca: {
      title: "Singapore CCAs & club life",
      words: [["校队 xiàoduì", "school varsity team, such as 羽毛球队 (badminton) or 游泳队 (swimming)", "zh-CN"], ["华乐团 Huáyuètuán", "Chinese Orchestra, featuring erhu (拉二胡), guzheng (弹古筝), and flute (吹笛子)", "zh-CN"], ["参加 cānjiā", "join or take part in a CCA, club, or match", "zh-CN"], ["场 chǎng", "classifier for sports matches and competitions (一场校际比赛, never 个)", "zh-CN"], ["学了三年钢琴了 xué le sān nián gāngqín le", "learned piano for three years and still play (double 了 shows ongoing action)", "zh-CN"], ["Point-in-time vs duration", "when goes before the verb (四点练习); how long goes after the verb"]],
      qs: [
        { q: "What is the difference between 我学了三年钢琴 (one 了) and 我学了三年钢琴了 (double 了)?", o: ["One 了 means you still play today, whereas double 了 means you quit.", "One 了 is only for sports, whereas double 了 is only for musical instruments.", "There is no difference in meaning; the second 了 is purely optional decoration.", "One 了 may mean you already quit, whereas double 了 guarantees you still play today."], a: 3, e: "Double 了 (Verb + 了 + Duration + Object + 了) guarantees the activity is still continuing today, whereas one 了 may mean you stopped." },
        { q: "Which sentence correctly orders 'Every Wednesday afternoon after school, I practise basketball with friends in the sports hall for one hour'?", o: ["每个星期三下午放学以后，我跟朋友一起在体育馆练习一个小时篮球。", "每个星期三下午放学以后，我跟朋友一起在体育馆练习篮球一个小时。", "我练习一个小时篮球在体育馆跟朋友一起每个星期三下午放学以后。", "每个星期三下午放学以后，我一个小时在体育馆跟朋友一起练习篮球。"], a: 0, e: "Follow Time → With → Place → Verb + Duration + Object: duration (一个小时) sits right after 练习 and before 篮球." }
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
