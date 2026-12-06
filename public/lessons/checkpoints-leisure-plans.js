/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["有空 yǒu kòng", "to have free time (4th tone kòng, not 1st tone kōng)", "zh-CN"], ["这个周末你打算做什么？ Zhège zhōumò nǐ dǎsuàn zuò shénme?", "What do you plan to do this weekend?", "zh-CN"], ["了 le", "completed-action particle; never pair with habitual 常常, past negative 没, or future 打算", "zh-CN"], ["Stage-Before-Action", "Mandarin rule: set time, place and companions first, then deliver the action"]],
      qs: [
        { q: "In the cold open, why does Tone correct Chloe's pronunciation of 有空 (yǒu kōng)?", o: ["Second-tone kóng means 'free time', whereas first-tone kōng means 'weekend'", "First-tone kōng means 'empty sky'; 'free time' needs fourth-tone 有空 (yǒu kòng)", "空 must be pronounced with a neutral tone whenever it follows 有 (yǒu)", "Third-tone kǒng means 'free time', while fourth-tone kòng means 'empty sky'"], a: 1, e: "First-tone kōng means empty sky, whereas fourth-tone 有空 (yǒu kòng) means having free time." },
        { q: "A student writes: 我周末常常看了电影，上个周末我没去了公园。 Applying Brush's rule for 了 (le), what must be fixed?", o: ["Add a second 了 (le) at the end of both clauses", "Replace 常常 (often) with 打算 (plan to) and keep both 了 (le)", "Remove 了 (le) from both 常常看了 and 没去了", "Keep 了 (le) in 常常看了, and only remove it from 没去了"], a: 2, e: "Completed-action 了 (le) never pairs with habitual 常常 (often) or past negative 没 (méi), so both 了 must be removed." }
      ]
    },
    activities: {
      title: "Weekend activities & STPV order",
      words: [["Stage-Before-Action (STPV)", "Subject, Time, Place, then Action; never put time or place at the end"], ["看电影 kàn diànyǐng", "to watch a film (classifier 一部电影; 电 electric plus 影 shadow)", "zh-CN"], ["逛街 guàngjiē", "to go window-shopping or stroll round malls without necessarily buying", "zh-CN"], ["买东西 mǎi dōngxi", "to buy things or go shopping (neutral tone on xi)", "zh-CN"], ["跟朋友聊天 gēn péngyou liáotiān", "to chat with friends (separable 聊天; never say 聊天朋友)", "zh-CN"], ["在家休息 zài jiā xiūxi", "to rest at home (在 marks acting at a spot)", "zh-CN"]],
      qs: [
        { q: "What is the difference between 逛街 (guàngjiē) and 买东西 (mǎi dōngxi)?", o: ["逛街 means buying groceries at a market, whereas 买东西 means going online", "逛街 means walking in a park, whereas 买东西 means strolling round malls", "逛街 means buying things, whereas 买东西 means window-shopping without buying", "逛街 means window-shopping or strolling round shops, whereas 买东西 means buying things"], a: 3, e: "逛街 (guàngjiē) is window-shopping or strolling round shops and malls, while 买东西 (mǎi dōngxi, neutral xi) specifically means buying things." },
        { q: "Using Stage-Before-Action (STPV) order, how do you correctly say 'At the weekend I read books in the library'?", o: ["我周末在图书馆看书。 (Wǒ zhōumò zài túshūguǎn kàn shū.)", "我看书在图书馆周末。 (Wǒ kàn shū zài túshūguǎn zhōumò.)", "我周末看书在图书馆。 (Wǒ zhōumò kàn shū zài túshūguǎn.)", "在图书馆我看书周末。 (Zài túshūguǎn wǒ kàn shū zhōumò.)"], a: 0, e: "STPV order places Subject (我) → Time (周末) → Place (在图书馆) → Action (看书), never putting time or place at the end." }
      ]
    },
    frequency: {
      title: "Frequency: 总是 to 从不 & 次",
      words: [["总是 zǒngshì", "always (100% on the frequency scale; stands before the verb)", "zh-CN"], ["常常 chángcháng", "often or frequently (~75%; stands before verbs and 在/跟/去, no 了)", "zh-CN"], ["有时候 yǒushíhou", "sometimes (~50%; flexible, can pair as 有时候…，有时候…)", "zh-CN"], ["很少 hěn shǎo", "rarely or seldom (~10%; stands before the verb phrase)", "zh-CN"], ["从不 cóng bù", "never (0% habitual rule; contrast with 从来没…过 for past experience)", "zh-CN"], ["次 cì", "counted times; placed after the verb, splitting verb-object pairs (看两次电影)", "zh-CN"]],
      qs: [
        { q: "Which list correctly orders the frequency adverbs from 100% (always) down to 0% (never)?", o: ["总是 (zǒngshì) → 有时候 (yǒushíhou) → 常常 (chángcháng) → 很少 (hěn shǎo) → 从不 (cóng bù)", "常常 (chángcháng) → 总是 (zǒngshì) → 有时候 (yǒushíhou) → 从不 (cóng bù) → 很少 (hěn shǎo)", "总是 (zǒngshì) → 常常 (chángcháng) → 有时候 (yǒushíhou) → 很少 (hěn shǎo) → 从不 (cóng bù)", "总是 (zǒngshì) → 常常 (chángcháng) → 很少 (hěn shǎo) → 有时候 (yǒushíhou) → 从不 (cóng bù)"], a: 2, e: "The frequency thermometer runs 总是 (100% always) → 常常 (~75% often) → 有时候 (~50% sometimes) → 很少 (~10% rarely) → 从不 (0% never)." },
        { q: "Applying the post-verbal rule for 次 (cì), how do you correctly say 'I watch a film twice a week'?", o: ["我一个星期两次看电影。 (Wǒ yí gè xīngqī liǎng cì kàn diànyǐng.)", "我一个星期看二次电影。 (Wǒ yí gè xīngqī kàn èr cì diànyǐng.)", "我一个星期看两电影次。 (Wǒ yí gè xīngqī kàn liǎng diànyǐng cì.)", "我一个星期看两次电影。 (Wǒ yí gè xīngqī kàn liǎng cì diànyǐng.)"], a: 3, e: "Counted times use 两次 (never 二次) right after the verb, splitting the verb-object pair into 看两次电影." }
      ]
    },
    plans: {
      title: "Future plans: 打算, 准备 & 先…再…",
      words: [["打算 dǎsuàn", "to plan or intend to (also a noun: 你有什么打算？); negate with 不", "zh-CN"], ["准备 zhǔnbèi", "to intend or prepare to do something (active preparation)", "zh-CN"], ["想 xiǎng", "would like to (polite wish; negate with 不想 for not wanting to)", "zh-CN"], ["要 yào", "going to or must (firm schedule; 不要 means 'Don't do it!')", "zh-CN"], ["先…，再 / 然后… xiān…, zài / ránhòu…", "first X, then Y for future plans; 先 stands after the subject", "zh-CN"], ["会 huì", "will (predicts likelihood or weather like 明天会下雨, not weekend plans)", "zh-CN"]],
      qs: [
        { q: "Why should you say 我不想去 (wǒ bù xiǎng qù) instead of 我不要去 to mean 'I don't want to go'?", o: ["不要 usually means 'Don't do it!', whereas 不想 (bù xiǎng) means 'don't want to'", "要 (yào) can only be negated with 没 (méi), never with 不 (bù)", "不要 is used only for weather predictions such as rain", "不要 means 'have not gone yet', while 不想 (bù xiǎng) means 'never go'"], a: 0, e: "In conversation, 不要 + Verb usually sounds like 'Don't do it!', so use 我不想去 (wǒ bù xiǎng qù) for 'I don't want to go'." },
        { q: "How do you correctly say 'This Saturday I plan to do sport first, and then watch a film'?", o: ["先这个星期六我打算做运动，再看电影。 (Xiān zhège xīngqīliù wǒ dǎsuàn zuò yùndòng, zài kàn diànyǐng.)", "这个星期六我打算先做运动，再看电影。 (Zhège xīngqīliù wǒ dǎsuàn xiān zuò yùndòng, zài kàn diànyǐng.)", "这个星期六我打算先做运动，又看电影。 (Zhège xīngqīliù wǒ dǎsuàn xiān zuò yùndòng, yòu kàn diànyǐng.)", "这个星期六我打算先做了运动，再看电影。 (Zhège xīngqīliù wǒ dǎsuàn xiān zuò le yùndòng, zài kàn diànyǐng.)"], a: 1, e: "Place 先 after the subject and 打算, use forward-looking 再 (not past 又), and never add completed-action 了 to a future plan." }
      ]
    },
    invitations: {
      title: "Together & invites: 跟…一起, 怎么样？",
      words: [["跟…一起 gēn… yìqǐ", "together with someone; stands after 打算 and before the verb", "zh-CN"], ["好吗？ / 怎么样？ hǎo ma? / zěnmeyàng?", "polite invitation tag questions (OK? / how about it?); never write 怎么样吗", "zh-CN"], ["见面 jiànmiàn", "to meet up (separable; place time, spot, or 跟 + person before it)", "zh-CN"], ["太好了！ Tài hǎo le!", "Brilliant! (warm way to accept an invitation)", "zh-CN"], ["不好意思，我有事。 Bù hǎoyìsi, wǒ yǒu shì.", "Sorry, I have something on (politely declines to protect 面子)", "zh-CN"], ["我们改天再去吧！ Wǒmen gǎitiān zài qù ba!", "Let's go another day! (friendly rain check when declining)", "zh-CN"]],
      qs: [
        { q: "Your friend invites you out, but you are busy. Which reply politely declines while protecting 面子 (miànzi, face) instead of saying blunt 不去?", o: ["太好了！好主意！ (Tài hǎo le! Hǎo zhǔyi!)", "没问题！几点见面？ (Méi wèntí! Jǐ diǎn jiànmiàn?)", "你这个星期六下午有空吗？ (Nǐ zhège xīngqīliù xiàwǔ yǒu kòng ma?)", "不好意思，我有事。我们改天再去吧！ (Bù hǎoyìsi, wǒ yǒu shì. Wǒmen gǎitiān zài qù ba!)"], a: 3, e: "不好意思，我有事 (Sorry, I have something on) plus 我们改天再去吧！ (Let's go another day!) politely declines without losing face." },
        { q: "Which sentence correctly translates 'This Sunday I plan to go to the beach together with my family'?", o: ["这个星期天我打算去海边跟家人一起。 (Zhège xīngqītiān wǒ dǎsuàn qù hǎibiān gēn jiārén yìqǐ.)", "这个星期天我跟家人一起打算去海边。 (Zhège xīngqītiān wǒ gēn jiārén yìqǐ dǎsuàn qù hǎibiān.)", "这个星期天我打算跟家人一起去海边。 (Zhège xīngqītiān wǒ dǎsuàn gēn jiārén yìqǐ qù hǎibiān.)", "这个星期天我打算跟家人去海边一起。 (Zhège xīngqītiān wǒ dǎsuàn gēn jiārén qù hǎibiān yìqǐ.)"], a: 2, e: "The companion frame 跟 + Person + 一起 stands after 打算 and right before the verb: 这个星期天我打算跟家人一起去海边。" }
      ]
    },
    diary: {
      title: "Past vs future weekends in Singapore",
      words: [["上个周末 shàng gè zhōumò", "last weekend (UP on the time scroll; uses completed 了 or 没)", "zh-CN"], ["下个周末 xià gè zhōumò", "next weekend (DOWN on the time scroll; uses 打算 or 准备, never 了)", "zh-CN"], ["没 / 没有 méi / méiyǒu", "past negation (did not); always drop 了 after 没 (never write 没去了)", "zh-CN"], ["平时周末 píngshí zhōumò", "usual weekends; pairs with habitual adverbs like 常常 and takes no 了", "zh-CN"], ["因为…所以… yīnwèi… suǒyǐ…", "because… therefore…; links reasons and opinions in weekend paragraphs", "zh-CN"], ["虽然…但是… suīrán… dànshì…", "although… however…; adds contrast and opinions for top-band writing", "zh-CN"]],
      qs: [
        { q: "How does Mandarin match timeframes to verb markers across last weekend, usual weekends, and next weekend?", o: ["上个周末 (last weekend) uses 了 or 没; 平时周末 uses 常常 (no 了); 下个周末 uses 打算 or 准备", "上个周末 (last weekend) uses 打算; 下个周末 (next weekend) uses 了; 平时周末 uses 没", "All three timeframes take 了 (le) whenever an activity is mentioned", "上个周末 means 'next weekend' (up ahead) and takes 准备, while 下个周末 means 'last weekend' and takes 了"], a: 0, e: "On Mandarin's vertical time scroll, 上个周末 (last weekend) uses 了/没, 平时周末 uses 常常 (no 了), and 下个周末 (next weekend) uses 打算/准备." },
        { q: "Applying the Past Negation Guard, which sentence correctly says 'It rained last weekend, so I did not go for a walk in the park'?", o: ["上个周末下雨，所以我不去公园散步。 (Shàng gè zhōumò xiàyǔ, suǒyǐ wǒ bù qù gōngyuán sànbù.)", "上个周末下雨，所以我没去公园散步。 (Shàng gè zhōumò xiàyǔ, suǒyǐ wǒ méi qù gōngyuán sànbù.)", "上个周末下雨，所以我没去了公园散步。 (Shàng gè zhōumò xiàyǔ, suǒyǐ wǒ méi qù le gōngyuán sànbù.)", "上个周末下雨，所以我打算没去公园散步。 (Shàng gè zhōumò xiàyǔ, suǒyǐ wǒ dǎsuàn méi qù gōngyuán sànbù.)"], a: 1, e: "Past events with 上个周末 are negated with 没 (or 没有) alone — never use 不去, future 打算, or 没去了." }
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
