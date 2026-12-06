/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["吃药 chī yào", "to take (swallow) medicine", "zh-CN"], ["拿药 ná yào", "to collect pills (not swallow medicine)", "zh-CN"], ["温水 wēnshuǐ", "warm water", "zh-CN"], ["诊所 zhěnsuǒ", "GP clinic", "zh-CN"], ["请假条 qǐngjiàtiáo", "sick-leave note", "zh-CN"]],
      qs: [
        { q: "In the cold open, what does 拿药 (ná yào) mean compared with 吃药 (chī yào)?", o: ["Taking medicine with warm water", "Collecting pills rather than swallowing them", "Visiting a local GP clinic", "Writing a polite sick-leave note"], a: 1, e: "Brush points out that 拿药 (ná yào) means collecting pills, whereas swallowing medicine is 吃药 (chī yào)." },
        { q: "A classmate writes '我有感冒，一天拿药三次' to mean 'I have a cold and take medicine three times a day.' Based on the cold open, which two mistakes did they make?", o: ["Using 有 (yǒu) before a symptom and using 拿药 (ná yào) instead of 吃药 (chī yào)", "Putting 一天三次 at the end and forgetting to mention 温水 (wēnshuǐ)", "Using 感冒 instead of 诊所 (zhěnsuǒ) and leaving out 应该", "Omitting 请假条 (qǐngjiàtiáo) and writing 拿药 after 一天"], a: 0, e: "Mandarin symptoms do not take 有 (yǒu), and swallowing medicine is 吃药 (chī yào) rather than 拿药 (ná yào)." }
      ]
    },
    body: {
      title: "Parts of the body: 身体部位",
      words: [["身体 shēntǐ", "body; overall health", "zh-CN"], ["肉 ròu", "flesh; compressed as left radical 月 in body-part characters", "zh-CN"], ["眼睛 yǎnjing", "eyes (目 radical; neutral-tone second syllable; pair takes 双)", "zh-CN"], ["嗓子 / 喉咙 sǎngzi / hóulóng", "throat (喉咙 is especially common in Singapore)", "zh-CN"], ["肚子 dùzi", "tummy / belly (月 flesh radical; neutral-tone second syllable)", "zh-CN"], ["两条腿 liǎng tiáo tuǐ", "two legs (use 两 before measure word 条 for long limbs)", "zh-CN"]],
      qs: [
        { q: "Why do body-part characters like 脸 (liǎn), 脖子 (bózi), 肚子 (dùzi), 腿 (tuǐ), and 脚 (jiǎo) all have 月 on the left?", o: ["It represents the moon because the body rests at night", "It shows that the noun must take the measure word 双 (shuāng)", "It is compressed 肉 (ròu, flesh), a meaning radical for body parts", "It marks that the word ends in a neutral tone"], a: 2, e: "On the left of body-part characters, 月 is compressed 肉 (ròu, flesh), a meaning radical rather than the moon." },
        { q: "Which Mandarin phrase correctly says 'one hand and two legs'?", o: ["一张手和二条腿 (yì zhāng shǒu hé èr tiáo tuǐ)", "一只手和二条腿 (yì zhī shǒu hé èr tiáo tuǐ)", "一双手和两条腿 (yì shuāng shǒu hé liǎng tiáo tuǐ)", "一只手和两条腿 (yì zhī shǒu hé liǎng tiáo tuǐ)"], a: 3, e: "Use 只 (zhī) for one of a pair (一只手), and always use 两 (liǎng) + 条 (tiáo) for two legs (两条腿), never 二." }
      ]
    },
    symptoms: {
      title: "Symptoms & illnesses: 头疼, 发烧, 感冒",
      words: [["你哪里不舒服？ Nǐ nǎlǐ bù shūfu?", "Where do you feel unwell? (polite doctor's question)", "zh-CN"], ["头疼 tóuténg", "headache (Body Part + 疼/痛, with no 有)", "zh-CN"], ["有点儿 yǒudiǎnr", "a little (slightly unwelcome); always placed before the verb or adjective", "zh-CN"], ["感冒 gǎnmào", "to catch a cold (verb used with 了, no 有)", "zh-CN"], ["发烧 fāshāo", "to have a fever (verb, no 有)", "zh-CN"], ["对…过敏 duì … guòmǐn", "to be allergic to… (frame: A + 对 + B + 过敏)", "zh-CN"]],
      qs: [
        { q: "What does a doctor politely ask when they say 你哪里不舒服？ (Nǐ nǎlǐ bù shūfu?)?", o: ["When did you catch a cold?", "Where do you feel unwell?", "How high is your fever today?", "Are you allergic to seafood?"], a: 1, e: "你哪里不舒服？ (Nǐ nǎlǐ bù shūfu?) is the polite doctor's question meaning 'Where do you feel unwell?'." },
        { q: "Which Mandarin sentence correctly says 'I have a slight headache and a fever'?", o: ["我头疼有点儿，也发烧了。 (Wǒ tóuténg yǒudiǎnr, yě fāshāo le.)", "我有点儿头疼，也有发烧。 (Wǒ yǒudiǎnr tóuténg, yě yǒu fāshāo.)", "我有点儿头疼，也发烧了。 (Wǒ yǒudiǎnr tóuténg, yě fāshāo le.)", "我有点儿疼头，也发烧了。 (Wǒ yǒudiǎnr téng tóu, yě fāshāo le.)"], a: 2, e: "Put 有点儿 (yǒudiǎnr) before 头疼 (body part + 疼), and drop 有 because 发烧 (fāshāo) acts directly as a verb." }
      ]
    },
    clinic: {
      title: "Seeing the doctor: 看医生, 吃药, 打针",
      words: [["量体温 liáng tǐwēn", "to take one's temperature (2nd tone liáng)", "zh-CN"], ["打针 dǎzhēn", "to have or give an injection", "zh-CN"], ["开药 kāi yào", "to prescribe medicine (done by a doctor)", "zh-CN"], ["戴口罩 dài kǒuzhào", "to wear a face mask (always 戴, never 穿)", "zh-CN"], ["饭后吃药 fànhòu chī yào", "to take medicine after meals (time before verb)", "zh-CN"], ["一天三次，一次两片 yì tiān sān cì, yí cì liǎng piàn", "three times a day, two tablets each time (always 两片)", "zh-CN"]],
      qs: [
        { q: "At a clinic, which verb pair is correct for wearing a face mask and having the doctor prescribe medicine?", o: ["戴口罩 (dài kǒuzhào) and 开药 (kāi yào)", "穿口罩 (chuān kǒuzhào) and 开药 (kāi yào)", "戴口罩 (dài kǒuzhào) and 拿药 (ná yào)", "穿口罩 (chuān kǒuzhào) and 吃药 (chī yào)"], a: 0, e: "Masks always take 戴 (dài), never 穿 (chuān), and a doctor prescribing medicine is 开药 (kāi yào)." },
        { q: "A medicine label reads: 饭后吃药，一天两次，一次两片 (fànhòu chī yào, yì tiān liǎng cì, yí cì liǎng piàn). When should you take it, and how many tablets is that in ONE full day?", o: ["Before meals; 2 tablets in total", "After meals; 2 tablets in total", "Before meals; 4 tablets in total", "After meals; 4 tablets in total"], a: 3, e: "饭后 (fànhòu) means after meals, and twice a day with two tablets each time totals 2 × 2 = 4 tablets per day." }
      ]
    },
    advice: {
      title: "Health advice: 应该, 得 (děi), 多喝水, 别…",
      words: [["得 děi", "must / have to (3rd tone right before a verb)", "zh-CN"], ["不用 búyòng", "don't have to (negative of 得 děi; never use 不得)", "zh-CN"], ["应该 yīnggāi", "should; ought to (modal verb before action; negative 不应该)", "zh-CN"], ["多喝温水 duō hē wēnshuǐ", "drink more warm water (多 sits right before the verb)", "zh-CN"], ["少吃糖 shǎo chī táng", "eat fewer sweets (少 sits right before the verb)", "zh-CN"], ["别 / 不要 bié / búyào", "don't! (negative warning placed directly before a verb)", "zh-CN"]],
      qs: [
        { q: "Before a verb meaning 'must / have to', how is 得 pronounced, and how do you negate it to mean 'don't have to'?", o: ["Pronounced děi; negate with 不得 (bùdé)", "Pronounced dé; negate with 没得 (méi dé)", "Pronounced děi; negate with 不用 (búyòng)", "Pronounced de; negate with 不应该 (bù yīnggāi)"], a: 2, e: "Before a verb, 得 is 3rd tone děi ('must / have to'), and its negative is 不用 (búyòng, don't have to), never 不得." },
        { q: "Your recovered friend is about to take cold medicine they no longer need. Which Mandarin sentence correctly says 'You don't need to take medicine; you should rest more'?", o: ["你不用吃药，应该多休息。 (Nǐ búyòng chī yào, yīnggāi duō xiūxi.)", "你不用吃药，应该休息多。 (Nǐ búyòng chī yào, yīnggāi xiūxi duō.)", "你不得吃药，应该多休息。 (Nǐ bùdé chī yào, yīnggāi duō xiūxi.)", "你别吃药，应该休息多。 (Nǐ bié chī yào, yīnggāi xiūxi duō.)"], a: 0, e: "Use 不用 (búyòng) for 'don't need to' (not 不得 or urgent warning 别), and put 多 (duō) directly before 休息 (xiūxi)." }
      ]
    },
    note: {
      title: "Writing a sick-leave note: 请假条",
      words: [["您 nín", "respectful 'you' for teachers (你 over 心 heart)", "zh-CN"], ["王老师，您好！ Wáng lǎoshī, nín hǎo!", "Hello, Teacher Wang! (surname before title, polite 您)", "zh-CN"], ["因为…所以… yīnwèi … suǒyǐ …", "because… so… (paired connector for cause and effect)", "zh-CN"], ["向…请假 xiàng … qǐngjià", "to ask someone for leave (e.g. 向您请两天病假)", "zh-CN"], ["没 méi", "did not (past negation; never combines with completed-action 了)", "zh-CN"], ["祝你早日康复！ Zhù nǐ zǎorì kāngfù!", "Wishing you a speedy recovery! / Get well soon!", "zh-CN"]],
      qs: [
        { q: "What is the warm idiomatic Mandarin phrase used to wish a sick friend 'Get well soon!'?", o: ["尊敬的王老师，您好！ (Zūnjìng de Wáng lǎoshī, nín hǎo!)", "我想向您请两天病假。 (Wǒ xiǎng xiàng nín qǐng liǎng tiān bìngjià.)", "谢谢您的理解！ (Xièxie nín de lǐjiě!)", "祝你早日康复！ (Zhù nǐ zǎorì kāngfù!)"], a: 3, e: "祝你早日康复！ (Zhù nǐ zǎorì kāngfù!) literally wishes someone a speedy recovery — 'Get well soon!'." },
        { q: "You are writing a sick-leave note to Teacher Li explaining you did not go to school yesterday and asking for two days' sick leave. Which Mandarin sentence is completely accurate?", o: ["老师李，你好！我昨天没去学校，想向你请两天病假。 (Lǎoshī Lǐ, nǐ hǎo! Wǒ zuótiān méi qù xuéxiào, xiǎng xiàng nǐ qǐng liǎng tiān bìngjià.)", "李老师，您好！我昨天没去学校，想向您请两天病假。 (Lǐ lǎoshī, nín hǎo! Wǒ zuótiān méi qù xuéxiào, xiǎng xiàng nín qǐng liǎng tiān bìngjià.)", "李老师，您好！我昨天没去了学校，想向您请两天病假。 (Lǐ lǎoshī, nín hǎo! Wǒ zuótiān méi qù le xuéxiào, xiǎng xiàng nín qǐng liǎng tiān bìngjià.)", "李老师，您好！我昨天没去学校，想向您请二天病假。 (Lǐ lǎoshī, nín hǎo! Wǒ zuótiān méi qù xuéxiào, xiǎng xiàng nín qǐng èr tiān bìngjià.)"], a: 1, e: "Put surname before title (李老师) with respectful 您 (nín), drop 了 after 没 (没去学校), and always use 两 (never 二) before measure words like 天, writing 两天 (never 二天)." }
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
