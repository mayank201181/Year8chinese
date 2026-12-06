/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["一日三餐 yī rì sān cān", "three meals a day", "zh-CN"], ["你吃饭了吗？ Nǐ chīfàn le ma?", "traditional greeting meaning 'Have you eaten yet?'", "zh-CN"], ["两杯奶茶 liǎng bēi nǎichá", "two cups of milk tea (use 两, never 二, before classifiers)", "zh-CN"], ["多吃蔬菜 duō chī shūcài", "eat more vegetables (place 多 before the verb 吃)", "zh-CN"], ["饿 è", "hungry (stative adjective; never put 是 before 饿)", "zh-CN"]],
      qs: [
        { q: "What does the traditional Mandarin greeting 你吃饭了吗？ (Nǐ chīfàn le ma?) literally ask?", o: ["What did you cook today?", "Have you eaten yet?", "Are you thirsty now?", "Where is the canteen?"], a: 1, e: "你吃饭了吗？ (Nǐ chīfàn le ma?) literally asks 'Have you eaten yet?', reflecting how central food is to Chinese and Singaporean life." },
        { q: "Applying the corrections from the cold open, which pair correctly says 'two cups of milk tea' and 'eat more vegetables'?", o: ["二杯奶茶 (èr bēi nǎichá) and 吃多蔬菜 (chī duō shūcài)", "两杯奶茶 (liǎng bēi nǎichá) and 吃多蔬菜 (chī duō shūcài)", "二杯奶茶 (èr bēi nǎichá) and 多吃蔬菜 (duō chī shūcài)", "两杯奶茶 (liǎng bēi nǎichá) and 多吃蔬菜 (duō chī shūcài)"], a: 3, e: "Always use 两 (liǎng), never 二, before a classifier (两杯奶茶), and place 多 (duō) before the verb 吃 (多吃蔬菜)." }
      ]
    },
    meals: {
      title: "Three meals & staple foods",
      words: [["早饭 / 午饭 / 晚饭 zǎofàn / wǔfàn / wǎnfàn", "everyday breakfast, lunch, dinner (formal: 早餐, 午餐, 晚餐)", "zh-CN"], ["主食 zhǔshí", "staple foods balanced with accompanying dishes (菜 cài)", "zh-CN"], ["米饭 / 炒饭 mǐfàn / chǎofàn", "cooked white rice and fried rice", "zh-CN"], ["面条 / 包子 / 饺子 miàntiáo / bāozi / jiǎozi", "noodles, steamed stuffed buns, and dumplings", "zh-CN"], ["粥 zhōu", "congee or rice porridge (rice 米 steaming; takes 喝粥 or 吃粥)", "zh-CN"], ["我早饭吃面包和鸡蛋 Wǒ zǎofàn chī miànbāo hé jīdàn", "I eat bread and eggs for breakfast (Meal before 吃, never 给)", "zh-CN"]],
      qs: [
        { q: "How does Mandarin form everyday spoken meal names versus more formal or menu meal names?", o: ["Everyday uses 餐 (cān) like 早餐; formal uses 饭 (fàn) like 早饭", "Everyday uses 菜 (cài) like 早菜; formal uses 粥 (zhōu) like 早粥", "Everyday uses 饭 (fàn) like 早饭/午饭/晚饭; formal uses 餐 (cān) like 早餐/午餐/晚餐", "Everyday uses 食 (shí) like 早食; formal uses 面 (miàn) like 早面"], a: 2, e: "Mandarin pairs time (早/午/晚) with 饭 (fàn) in everyday speech (早饭/午饭/晚饭) and 餐 (cān) in more formal or menu contexts (早餐/午餐/晚餐)." },
        { q: "Using the No-'For' Frame, how do you naturally say 'I eat steamed buns and noodles for lunch' in Mandarin?", o: ["我午饭吃包子和面条。 (Wǒ wǔfàn chī bāozi hé miàntiáo.)", "我吃包子和面条给午饭。 (Wǒ chī bāozi hé miàntiáo gěi wǔfàn.)", "我给午饭吃包子和面条。 (Wǒ gěi wǔfàn chī bāozi hé miàntiáo.)", "我吃午饭包子和面条。 (Wǒ chī wǔfàn bāozi hé miàntiáo.)"], a: 0, e: "Never use 给 (gěi) for 'for lunch'; place the meal directly before 吃 using Subject + Meal + 吃 + Food: 我午饭吃包子和面条。" }
      ]
    },
    meats: {
      title: "Meats, seafood & classic dishes",
      words: [["猪肉 / 牛肉 / 鸡肉 / 羊肉 zhūròu / niúròu / jīròu / yángròu", "pork, beef, chicken, and lamb (Animal + 肉 meat)", "zh-CN"], ["海鲜 hǎixiān", "seafood (鲜 fresh combines 鱼 fish and 羊 lamb)", "zh-CN"], ["一条鱼 yī tiáo yú", "one whole fish (takes classifier 条, never 个)", "zh-CN"], ["炒 / 烤 / 炸 chǎo / kǎo / zhá", "stir-fry, roast or toast, deep-fry (left fire radical 火)", "zh-CN"], ["煮 / 蒸 zhǔ / zhēng", "boil and steam (bottom four fire-dots radical 灬)", "zh-CN"], ["鸡饭 / 北京烤鸭 jīfàn / Běijīng kǎoyā", "Hainanese chicken rice (海南鸡饭) and Peking roast duck", "zh-CN"]],
      qs: [
        { q: "Which pair of cooking verbs both carry the bottom four-dot fire radical (灬) for pot flames rather than left-side 火?", o: ["炒 (chǎo, stir-fry) and 烤 (kǎo, roast)", "煮 (zhǔ, boil) and 蒸 (zhēng, steam)", "炸 (zhá, deep-fry) and 烤 (kǎo, roast)", "炒 (chǎo, stir-fry) and 炸 (zhá, deep-fry)"], a: 1, e: "煮 (boil) and 蒸 (steam) use the bottom four fire-dots 灬 for pot heat, whereas 炒, 烤, and 炸 use left-side 火 for direct heat." },
        { q: "Applying the whole-fish classifier and the Animal + 肉 rule, how do you order 'one whole steamed fish' and 'lamb meat'?", o: ["一个蒸鱼 (yī gè zhēng yú) and 羊 (yáng)", "一条蒸鱼 (yī tiáo zhēng yú) and 羊 (yáng)", "一条蒸鱼 (yī tiáo zhēng yú) and 羊肉 (yángròu)", "一只蒸鱼 (yī zhī zhēng yú) and 羊肉 (yángròu)"], a: 2, e: "Whole fish take the classifier 条 (一条蒸鱼, never 个 or 只), and meats follow Animal + 肉 so lamb meat is 羊肉 (yángròu)." }
      ]
    },
    drinks: {
      title: "Drinks & container classifiers",
      words: [["喝汤 hē tāng", "to drink or have soup (always use 喝, never 吃汤)", "zh-CN"], ["红茶 / 绿茶 / 奶茶 hóngchá / lǜchá / nǎichá", "black tea ('red tea'), green tea (keep ü), milk tea", "zh-CN"], ["果汁 / 苹果汁 / 橙汁 guǒzhī / píngguǒzhī / chéngzhī", "fruit juice, apple juice, and orange juice (Fruit + 汁)", "zh-CN"], ["杯 / 瓶 / 碗 bēi / píng / wǎn", "container classifiers for cup or glass, bottle, and bowl", "zh-CN"], ["盘 / 盒 pán / hé", "container classifiers for plate or dish and carton or box", "zh-CN"], ["两 liǎng", "two before any classifier (两瓶水, 两碗米饭; never 二)", "zh-CN"]],
      qs: [
        { q: "Why is 'black tea' called 红茶 (hóngchá) in Mandarin, and how should you spell and type 绿茶 (green tea)?", o: ["Named for its dark dried leaves; type lu4 cha2 without an umlaut", "Named for its milk base; type lu2 cha2 with a second tone", "Named for its sweet flavour; type lv3 cha2 with a third tone", "Named for its amber-red brewed colour; keep the ü in lǜchá (lv4 cha2)"], a: 3, e: "Mandarin names black tea 红茶 (hóngchá) for its amber-red liquid, and 绿茶 (lǜchá) must keep the ü vowel (typed lv4 cha2, never lu cha)." },
        { q: "How do you correctly say 'I drink two bottles of water and one bowl of soup' in Mandarin?", o: ["我喝两瓶水和一碗汤。 (Wǒ hē liǎng píng shuǐ hé yī wǎn tāng.)", "我喝二瓶水和吃一碗汤。 (Wǒ hē èr píng shuǐ hé chī yī wǎn tāng.)", "我喝两杯水和吃一碗汤。 (Wǒ hē liǎng bēi shuǐ hé chī yī wǎn tāng.)", "我喝二瓶水和一碗汤。 (Wǒ hē èr píng shuǐ hé yī wǎn tāng.)"], a: 0, e: "Use 两 (liǎng) before the bottle classifier 瓶 (两瓶水), and pair both water and soup with 喝 (喝汤, never 吃汤)." }
      ]
    },
    appetite: {
      title: "Appetite, lookalikes & table talk",
      words: [["喝 vs 渴 hē vs kě", "drink (mouth 口) vs thirsty (water 氵); both share right-side 曷", "zh-CN"], ["我很饿 / 我饿了 Wǒ hěn è / Wǒ è le", "I am very hungry / I am hungry now (never use 是)", "zh-CN"], ["我吃饱了 Wǒ chībǎo le", "I am full (eat 吃 + full 饱 + new-state 了)", "zh-CN"], ["吃早饭 chī zǎofàn", "to eat or have breakfast (always use 吃, never 有 yǒu)", "zh-CN"], ["请慢用 Qǐng mànyòng", "'Please enjoy your meal' (literally 'eat slowly')", "zh-CN"], ["一双筷子 yī shuāng kuàizi", "a pair of chopsticks (bamboo radical ⺮ + pair classifier 双)", "zh-CN"]],
      qs: [
        { q: "How can you reliably tell apart the lookalike characters 喝 (hē) and 渴 (kě)?", o: ["喝 has food radical 饣 (to eat), while 渴 has fire radical 火 (hot)", "喝 has mouth radical 口 (to drink), while 渴 has three-dot water 氵 (thirsty)", "喝 has water radical 氵 (to drink), while 渴 has mouth radical 口 (thirsty)", "喝 has bamboo radical ⺮ (straw), while 渴 has food radical 饣 (hungry)"], a: 1, e: "Both share 曷 on the right, so check the left radical: 喝 has mouth 口 (drink with your mouth) and 渴 has water 氵 (thirsty craves water)." },
        { q: "A student writes 我是很饿，我想有午饭。 Which rewrite fixes BOTH grammar errors naturally?", o: ["我是饿了，我想吃午饭。 (Wǒ shì è le, wǒ xiǎng chī wǔfàn.)", "我很饿，我想有午饭。 (Wǒ hěn è, wǒ xiǎng yǒu wǔfàn.)", "我很饿，我想吃午饭。 (Wǒ hěn è, wǒ xiǎng chī wǔfàn.)", "我吃饿了，我想吃午饭。 (Wǒ chī è le, wǒ xiǎng chī wǔfàn.)"], a: 2, e: "Drop 是 before the stative adjective 饿 (我很饿) and replace 有 with 吃 for meals (吃午饭), giving 我很饿，我想吃午饭。" }
      ]
    },
    healthy: {
      title: "Describing a balanced diet",
      words: [["健康饮食 jiànkāng yǐnshí", "a healthy diet", "zh-CN"], ["营养均衡 yíngyǎng jūnhéng", "nutritionally balanced", "zh-CN"], ["多吃 / 少喝 duō chī / shǎo hē", "eat more / drink less (put 多 and 少 before the verb)", "zh-CN"], ["对身体好 / 对身体不好 duì shēntǐ hǎo / duì shēntǐ bù hǎo", "good or bad for your health (never 好给身体 or 是好)", "zh-CN"], ["有营养 / 太油腻 yǒu yíngyǎng / tài yóunì", "nutritious and too greasy", "zh-CN"], ["虽然…但是… suīrán… dànshì…", "although… however… (connective for evaluating food choices)", "zh-CN"]],
      qs: [
        { q: "Which fixed Mandarin phrase means 'good for your health' and avoids direct English translation traps?", o: ["对身体好 (duì shēntǐ hǎo)", "好给身体 (hǎo gěi shēntǐ)", "是好身体 (shì hǎo shēntǐ)", "身体有好 (shēntǐ yǒu hǎo)"], a: 0, e: "Use the fixed frame 对身体好 (good for your health) or 对身体不好 (bad for your health); never write 好给身体 or 是好." },
        { q: "Which sentence correctly uses 虽然…但是… and the 多/少 verb rule to evaluate burgers and fast food?", o: ["虽然汉堡包很好吃，但是太油腻了，所以我要吃少快餐。 (Suīrán hànbǎobāo hěn hǎochī, dànshì tài yóunì le, suǒyǐ wǒ yào chī shǎo kuàicān.)", "虽然汉堡包很好吃，因为太油腻了，所以我要少吃快餐。 (Suīrán hànbǎobāo hěn hǎochī, yīnwèi tài yóunì le, suǒyǐ wǒ yào shǎo chī kuàicān.)", "因为汉堡包很好吃，但是太油腻了，所以我要吃少快餐。 (Yīnwèi hànbǎobāo hěn hǎochī, dànshì tài yóunì le, suǒyǐ wǒ yào chī shǎo kuàicān.)", "虽然汉堡包很好吃，但是太油腻了，所以我要少吃快餐。 (Suīrán hànbǎobāo hěn hǎochī, dànshì tài yóunì le, suǒyǐ wǒ yào shǎo chī kuàicān.)"], a: 3, e: "Pair 虽然 (although) with 但是 (however), and place 少 (less) directly before the verb 吃 (要少吃快餐, never 要吃少快餐)." }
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
