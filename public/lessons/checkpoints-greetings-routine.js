/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["你好 nǐ hǎo", "casual hello; too informal when greeting a teacher", "zh-CN"], ["是 shì", "verb forbidden directly before your age (never 我是十三岁)", "zh-CN"], ["只 zhī", "counting word used for dogs instead of 个 (gè)", "zh-CN"], ["在 zài", "do not use before clock times at a sentence end", "zh-CN"]],
      qs: [
        { q: "According to the cold open, which word should be used to count dogs instead of 个 (gè)?", o: ["是 (shì)", "只 (zhī)", "在 (zài)", "你好 (nǐ hǎo)"], a: 1, e: "Dogs are counted with 只 (zhī), not 个 (gè)." },
        { q: "A classmate drafts a sentence ending with '...在 (zài) + clock time' and puts 是 (shì) before their age. Which two cold-open rules did they break?", o: ["Do not park clock time at the end with 在 (zài), and never put 是 (shì) before an age", "Always put 在 (zài) at the end before clock time, and always put 是 (shì) before an age", "Count dogs with 个 (gè) instead of 只 (zhī), and greet teachers with casual 你好 (nǐ hǎo)", "Put clock time at the end without 在 (zài), and replace 是 (shì) with 不有 before an age"], a: 0, e: "Mandarin forbids 是 (shì) before your age and does not park clock times at the end with 在 (zài)." }
      ]
    },
    greetings: {
      title: "Greetings, name, nationality & grade",
      words: [["您好 nín hǎo", "respectful hello for teachers and elders (heart 心 under 你)", "zh-CN"], ["不客气 bú kèqi", "you're welcome; tone sandhi raises 不 to bú before 4th-tone 客", "zh-CN"], ["姓 xìng", "family surname, always placed first before the given name", "zh-CN"], ["哪国人 nǎ guó rén", "which nationality; keep mouth 口 on 哪 (which), never 那 (that)", "zh-CN"], ["吗 ma", "yes/no question particle; never mix with 什么, 几, 谁 or 哪", "zh-CN"], ["呢 ne", "sentence-end particle bouncing a question back ('And what about…?')", "zh-CN"]],
      qs: [
        { q: "Which sentence-end particle forms a yes/no question and must NEVER be mixed with 什么, 几, 谁 or 哪?", o: ["呢 (ne)", "姓 (xìng)", "吗 (ma)", "是 (shì)"], a: 2, e: "吗 (ma) turns statements into yes/no questions and is never mixed with 什么, 几, 谁 or 哪." },
        { q: "How should Chen Ming (陈明, age 13, Year 8) politely greet his teacher and introduce himself in Mandarin?", o: ["老师陈你好！我叫陈明，今年我是十三岁，上八年级。", "老师您好！我叫陈明，今年十三岁，上八年级。", "老师您好！我叫明陈，今年是十三岁，上八年级。", "老师你好！我姓明，叫陈明，今年十三岁，上八年级吗？"], a: 1, e: "Use respectful 您好 (nín hǎo) for a teacher, surname-first 陈明, and age 今年十三岁 without 是 (shì)." }
      ]
    },
    family: {
      title: "Family members & pets",
      words: [["口 kǒu", "classifier for total family size (e.g. 我家有四口人)", "zh-CN"], ["养 yǎng", "to keep or raise pets, used with classifier 只 (zhī)", "zh-CN"], ["没有 méiyǒu", "do not have; 有 is always negated with 没, never 不有", "zh-CN"], ["和 hé", "and; joins nouns or pronouns only, never full verb clauses", "zh-CN"], ["妹妹 mèimei", "younger sister (女 girl with 未 not yet grown; second syllable neutral tone)", "zh-CN"], ["她 tā", "she (female radical 女), pronounced identically to 他 (he, radical 亻)", "zh-CN"]],
      qs: [
        { q: "Which combination of classifiers correctly matches (1) total family size, (2) an individual sibling, and (3) a pet dog?", o: ["个 (gè) for family size, 口 (kǒu) for siblings, 只 (zhī) for dogs", "只 (zhī) for family size, 个 (gè) for siblings, 口 (kǒu) for dogs", "口 (kǒu) for family size, 只 (zhī) for siblings, 个 (gè) for dogs", "口 (kǒu) for family size, 个 (gè) for siblings, 只 (zhī) for dogs"], a: 3, e: "Use 口 (kǒu) for total family headcount (五口人), 个 (gè) for individual people (一个哥哥), and 只 (zhī) for pets (一只狗)." },
        { q: "Which sentence accurately says 'I do not have a younger brother. I have one older sister, and she is fourteen' without any grammar traps?", o: ["我不有弟弟。我有一个姐姐，和她十四岁。", "我没有弟弟。我有一个姐姐，她十四岁。", "我没有弟弟。我有一个姐姐，和他十四岁。", "我不有弟弟。我有一口姐姐，她十四岁。"], a: 1, e: "Negate 有 with 没有 (never 不有), use 个 for one sibling, never join clauses with 和 (hé), and use 她 (tā) for she." }
      ]
    },
    clock: {
      title: "Telling the clock time",
      words: [["Big-to-small time order", "Day, Part of day (早上/上午/中午/下午/晚上), Hour (点), then Minutes (分/半/刻)"], ["两点 liǎng diǎn", "2 o'clock (always 两, never 二点; 12:00 stays 十二点)", "zh-CN"], ["一刻 yí kè", "quarter past (:15); water-clock notch with knife radical 刂", "zh-CN"], ["半 bàn", "half past (:30), placed after 点 (e.g. 早上七点半)", "zh-CN"], ["三刻 sān kè", "three quarters past (:45), alternative to 差一刻 to the next hour", "zh-CN"], ["差 chà", "short of; minutes TO the next hour (e.g. 差五分八点 means 7:55)", "zh-CN"]],
      qs: [
        { q: "How do you say '2 o'clock' in Mandarin, and why?", o: ["两点 (liǎng diǎn), because 点 acts like a measure word", "二点 (èr diǎn), matching 十二点 (shí'èr diǎn) and 二十分 (èrshí fēn)", "两刻 (liǎng kè), because 刻 always counts hours", "差两点 (chà liǎng diǎn), because 差 starts every clock time"], a: 0, e: "2:00 is always 两点 (liǎng diǎn) because 点 acts like a measure word, while 12:00 stays 十二点 and :20 stays 二十分." },
        { q: "In a listening clip you hear 早上差十分八点 (zǎoshang chà shí fēn bā diǎn). What time is it?", o: ["8:10 am", "7:10 am", "7:50 am", "8:50 pm"], a: 2, e: "早上 means early morning, and 差十分八点 subtracts 10 minutes from 8:00 to give 7:50 am (not 8:10 am)." }
      ]
    },
    routine: {
      title: "School-day routine & STPV order",
      words: [["STPV word order", "Subject, Time (big-to-small, no 在), Place (在), then Action Verb"], ["起床 qǐchuáng", "to get up (rise and bed); separable verb-object pair", "zh-CN"], ["刷牙洗脸 shuā yá xǐ liǎn", "brush teeth and wash face; drop 'my' before body parts", "zh-CN"], ["吃早饭 chī zǎofàn", "to eat breakfast; never drop the verb 吃 (chī)", "zh-CN"], ["回家 huí jiā", "to go home; never write 回家家 or 回在家", "zh-CN"], ["离合词 líhécí", "separable verb-object pair that splits to insert details (e.g. 上中文课, 睡午觉)", "zh-CN"]],
      qs: [
        { q: "In the STPV Routine Train, how should 在 (zài) be used in a daily-routine sentence?", o: ["Place 在 (zài) directly before every clock time, like English 'at'", "Put 在 (zài) after 回家 (huí jiā) to mean 'go home'", "Put 在 (zài) at the very end of the sentence after the verb", "Use 在 (zài) for places (like 在家), never before a clock time"], a: 3, e: "Save 在 (zài) for places such as 在家 or 在学校, and place clock times before the verb without 在." },
        { q: "Which Mandarin sentence correctly translates 'I do homework at home at 5:00 pm' using STPV word order?", o: ["我在下午五点在家做作业。", "我下午五点在家做作业。", "我做作业在家下午五点。", "我下午五点做作业在家。"], a: 1, e: "Follow Subject (我) + Time without 在 (下午五点) + Place with 在 (在家) + Action Verb (做作业)." }
      ]
    },
    selfintro: {
      title: "Putting a full self-introduction together",
      words: [["Pronoun Diet", "drop repeated 我 across comma-linked clauses once the topic is set"], ["大家好 dàjiā hǎo", "hello everyone; warm opening greeting for a full self-introduction", "zh-CN"], ["可是 kěshì", "however or but (also 但是 dànshì), used to contrast two facts", "zh-CN"], ["还 hái", "also or in addition; placed directly before a verb", "zh-CN"], ["先…然后… xiān… ránhòu…", "first… then…; links consecutive routine actions smoothly", "zh-CN"], ["放学以后 fàngxué yǐhòu", "after finishing school; 以后 always follows the action, never 以后放学", "zh-CN"]],
      qs: [
        { q: "Where must 以后 (yǐhòu, after) be placed in a Mandarin sentence?", o: ["AFTER the action or event, such as 放学以后 (fàngxué yǐhòu)", "BEFORE the action or event, such as 以后放学", "Between the subject and surname, such as 我以后姓陈", "At the very end of the whole paragraph as a sign-off"], a: 0, e: "In Mandarin, …以后 (…yǐhòu) always follows the action (放学以后 = after finishing school, never 以后放学)." },
        { q: "How can you best upgrade '我下午三点半放学。我下午四点一刻回家做作业。' using the Pronoun Diet and a connector from this scene?", o: ["以后放学下午三点半，我四点一刻回家做作业。", "我下午三点半放学，和我下午四点一刻回家做作业。", "我下午三点半放学，可是我下午四点一刻回家做作业。", "下午三点半放学以后，我四点一刻回家做作业。"], a: 3, e: "Put 以后 after 放学 (放学以后) and drop the repeated 我 and 下午 for smooth, natural Mandarin." }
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
