import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "leisure-plans-p3",
    title: "Practice Paper 3 · Extended Reading, Singapore Plans & IGCSE Writing",
    questions: [
      {
        id: "leisure-plans-p3-q01",
        kind: "short",
        difficulty: "warmup",
        guideRef: "free-time-activities",
        question:
          "Write the Mandarin noun for **'cinema'** (3 characters or tone-marked Pinyin):",
        answer: {
          type: "text",
          accept: ["电影院", "diànyǐngyuàn"],
          display: "电影院 (diànyǐngyuàn)",
        },
        hints: ["**电影** (*diànyǐng*, film) + **院** (*yuàn*, venue/institution)."],
        solution: [
          "'Cinema' is **电影院** (*diànyǐngyuàn*).",
        ],
      },
      {
        id: "leisure-plans-p3-q02",
        kind: "short",
        difficulty: "warmup",
        guideRef: "free-time-activities",
        question:
          "What does **在家休息** (*zài jiā xiūxi*) mean in English?",
        answer: {
          type: "text",
          accept: [
            "rest at home",
            "to rest at home",
            "relax at home",
            "to relax at home",
            "resting at home",
          ],
          display: "to rest at home",
        },
        hints: ["**在家** = at home; **休息** = rest / relax."],
        solution: [
          "**在家休息** means **to rest / relax at home**.",
        ],
      },
      {
        id: "leisure-plans-p3-q03",
        kind: "short",
        difficulty: "warmup",
        guideRef: "together-invitations",
        question:
          "Write the enthusiastic three-character Mandarin phrase meaning **'Brilliant! / That's great!'** when accepting an invitation:",
        answer: {
          type: "text",
          accept: ["太好了", "太棒了", "tài hǎo le", "tài bàng le"],
          display: "太好了！ (Tài hǎo le!)",
        },
        hints: ["Uses the exclamation frame **太…了** around **好**!"],
        solution: [
          "**太好了！** (*Tài hǎo le!*) means 'Brilliant! / That's great!'.",
        ],
      },
      {
        id: "leisure-plans-p3-q04",
        kind: "short",
        difficulty: "core",
        guideRef: "free-time-activities",
        question:
          "Translate into Mandarin: *'Younger brother goes to the library to read books on Saturdays.'* (Use **弟弟**, **星期六**, **去图书馆**, and **看书**.)",
        answer: {
          type: "text",
          accept: [
            "弟弟星期六去图书馆看书",
            "星期六弟弟去图书馆看书",
            "Dìdi xīngqīliù qù túshūguǎn kàn shū",
            "Xīngqīliù dìdi qù túshūguǎn kàn shū",
          ],
          display: "弟弟星期六去图书馆看书。 (Dìdi xīngqīliù qù túshūguǎn kàn shū.)",
        },
        hints: [
          "Put Subject + Time first (**弟弟星期六**).",
          "Follow with serial verb **去图书馆看书**.",
        ],
        solution: [
          "Subject + Time + Destination + Action → **弟弟星期六去图书馆看书。**",
        ],
      },
      {
        id: "leisure-plans-p3-q05",
        kind: "short",
        difficulty: "core",
        guideRef: "frequency-adverbs",
        question:
          "Unscramble into a grammatical Mandarin sentence:\n**都 / 奶奶 / 散步 / 每天早上 / 去公园**",
        answer: {
          type: "text",
          accept: [
            "奶奶每天早上都去公园散步",
            "每天早上奶奶都去公园散步",
            "Nǎinai měitiān zǎoshang dōu qù gōngyuán sànbù",
            "Měitiān zǎoshang nǎinai dōu qù gōngyuán sànbù",
          ],
          display: "奶奶每天早上都去公园散步。",
        },
        traps: [
          {
            spec: { type: "text", accept: ["奶奶都每天早上再去公园散步", "奶奶都每天早上去公园散步"] },
            feedback: "**都** must stand AFTER the **每** phrase (**每天早上**) and directly before **去公园散步**!",
          },
        ],
        hints: [
          "Pair **每天早上** with **都** right before the verb!",
          "Keep **去公园** before **散步**.",
        ],
        solution: [
          "Subject (**奶奶**) + **每天早上** + **都** + **去公园散步** → **奶奶每天早上都去公园散步。**",
        ],
      },
      {
        id: "leisure-plans-p3-q06",
        kind: "short",
        difficulty: "core",
        guideRef: "frequency-adverbs",
        question:
          "Translate into Mandarin: *'I go to the beach twice a month.'* (Use **我**, **一个月**, **去**, **两次**, and **海边**.)",
        answer: {
          type: "text",
          accept: [
            "我一个月去两次海边",
            "一个月我去两次海边",
            "Wǒ yí gè yuè qù liǎng cì hǎibiān",
            "Wǒ yī gè yuè qù liǎng cì hǎibiān",
            "Yí gè yuè wǒ qù liǎng cì hǎibiān",
          ],
          display: "我一个月去两次海边。 (Wǒ yí gè yuè qù liǎng cì hǎibiān.)",
        },
        hints: [
          "Start with **我一个月**.",
          "Place **两次** right AFTER the verb **去** and BEFORE **海边**!",
        ],
        solution: [
          "Subject + Period (**我一个月**) + Verb + Count + Place (**去两次海边**) → **我一个月去两次海边。**",
        ],
      },
      {
        id: "leisure-plans-p3-q07",
        kind: "short",
        difficulty: "core",
        guideRef: "making-plans-dasuan",
        question:
          "Translate into Mandarin: *'During the holidays I would like to go to Sentosa.'* (Use **放假的时候**, **我**, **想**, and **去圣淘沙**.)",
        answer: {
          type: "text",
          accept: [
            "放假的时候我想去圣淘沙",
            "我放假的时候想去圣淘沙",
            "Fàngjià de shíhou wǒ xiǎng qù Shèngtáoshā",
            "Wǒ fàngjià de shíhou xiǎng qù Shèngtáoshā",
          ],
          display: "放假的时候我想去圣淘沙。",
        },
        hints: [
          "Put the time clause **放假的时候** before or right after **我**.",
          "'Would like to' is **想** (*xiǎng*).",
        ],
        solution: [
          "Time clause (**放假的时候**) + Subject (**我**) + Wish (**想**) + Action (**去圣淘沙**) → **放假的时候我想去圣淘沙。**",
        ],
      },
      {
        id: "leisure-plans-p3-q08",
        kind: "short",
        difficulty: "core",
        guideRef: "making-plans-dasuan",
        question:
          "Unscramble into a sequenced weekend plan:\n**再上网 / 先做运动 / 打算 / 星期天 / 我**",
        answer: {
          type: "text",
          accept: [
            "星期天我打算先做运动再上网",
            "星期天我打算先做运动，再上网",
            "我星期天打算先做运动，再上网",
            "我星期天打算先做运动再上网",
            "Xīngqītiān wǒ dǎsuàn xiān zuò yùndòng, zài shàngwǎng",
            "Wǒ xīngqītiān dǎsuàn xiān zuò yùndòng, zài shàngwǎng",
          ],
          display: "星期天我打算先做运动，再上网。",
        },
        hints: [
          "Start with **星期天我打算** (or **我星期天打算**).",
          "Order the two steps: **先做运动** ('first do sport'), **再上网** ('then go online').",
        ],
        solution: [
          "Assemble: **星期天我打算先做运动，再上网。**",
        ],
      },
      {
        id: "leisure-plans-p3-q09",
        kind: "short",
        difficulty: "core",
        guideRef: "together-invitations",
        question:
          "Fill in the missing three-character tag question meaning **'how about it?'**:\n**这个星期天我们一起去东海岸公园骑自行车，_______？**",
        answer: {
          type: "text",
          accept: ["怎么样", "好不好", "zěnmeyàng", "hǎo bu hǎo", "hǎo bù hǎo"],
          display: "怎么样 (zěnmeyàng)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["怎么样吗", "zěnmeyàng ma"] },
            feedback: "Never add **吗** after **怎么样** — **怎么样** is already a question word!",
          },
        ],
        hints: [
          "Three characters starting with **怎么** (*zěnme*).",
          "Do NOT add **吗** at the end!",
        ],
        solution: [
          "**怎么样？** (*zěnmeyàng?*, 'how about it?') completes the polite invitation.",
        ],
      },
      {
        id: "leisure-plans-p3-q10",
        kind: "short",
        difficulty: "core",
        guideRef: "together-invitations",
        question:
          "Translate into Mandarin: *'Let's meet at the shopping mall entrance at 3 o'clock.'* (Use **我们**, **三点**, **在商场门口**, and **见面**.)",
        answer: {
          type: "text",
          accept: [
            "我们三点在商场门口见面",
            "三点我们在商场门口见面",
            "Wǒmen sān diǎn zài shāngchǎng ménkǒu jiànmiàn",
            "Sān diǎn wǒmen zài shāngchǎng ménkǒu jiànmiàn",
          ],
          display: "我们三点在商场门口见面。",
        },
        hints: [
          "Follow STPV: Subject (**我们**) + Time (**三点**) + Location (**在商场门口**) + Verb (**见面**).",
          "Keep **三点** before **在商场门口**!",
        ],
        solution: [
          "Subject + Time + Location + Verb → **我们三点在商场门口见面。**",
        ],
      },
      {
        id: "leisure-plans-p3-q11",
        kind: "short",
        difficulty: "challenge",
        guideRef: "weekend-diary-plan",
        question:
          "Read this notice about a Saturday cinema outing:\n**星期六下午两点半，我们在乌节路地铁站门口见面。电影三点一刻开始，五点一刻结束。看完电影以后，我们一起去吃晚饭。**\nHow many **hours** long is the film? Type a number.",
        answer: {
          type: "number",
          value: 2,
          display: "2",
        },
        hints: [
          "Start time: **三点一刻** (3:15 p.m.).",
          "End time: **五点一刻** (5:15 p.m.). Subtract start from end!",
        ],
        solution: [
          "From **三点一刻** (3:15) to **五点一刻** (5:15) is **2** hours.",
        ],
      },
      {
        id: "leisure-plans-p3-q12",
        kind: "short",
        difficulty: "challenge",
        guideRef: "weekend-diary-plan",
        question:
          "Read Jiajia's reflection:\n**上个周末我跟表姐去了国家博物馆，看到了很多有意思的东西。下个周末如果天气好，我准备跟爸爸去植物园拍照。**\nWhere did Jiajia go **last weekend**? Answer in English.",
        answer: {
          type: "text",
          accept: [
            "national museum",
            "the national museum",
            "national museum of singapore",
            "the national museum of singapore",
            "museum",
            "the museum",
          ],
          display: "the National Museum (国家博物馆)",
        },
        hints: [
          "Look at the **上个周末** clause (not **下个周末**!).",
          "**国家** = national, **博物馆** = museum.",
        ],
        solution: [
          "In the **上个周末** sentence, **去了国家博物馆** means she went to **the National Museum**.",
        ],
      },
      {
        id: "leisure-plans-p3-q13",
        kind: "written",
        difficulty: "core",
        guideRef: "making-plans-dasuan",
        marks: 5,
        question:
          "**IGCSE 0547 School Holiday Plan Email (5 marks)**\nWrite a 60–90 character email in Mandarin to your Chinese teacher explaining your plans for the upcoming one-week school holiday (**下个星期放假**). Cover ALL five points:\n1. Mention that school breaks up next week (**下个星期放假**).\n2. State one study plan using **打算** or **准备** (e.g. reading Chinese books or going to the library).\n3. Sequence two holiday activities using **先…，再 / 然后…**.\n4. Mention an outdoor activity you will do with family (**跟家人一起**) if the weather is good (**如果天气好…就…**).\n5. Express a hope for the holiday (**希望**).",
        modelAnswer:
          "王老师，您好！下个星期放假，我有空了。我打算每天早上先在家复习一个小时中文，再去图书馆看书。如果周末天气好，我就跟家人一起去东海岸公园骑自行车和野餐。我希望这个假期过得既充实又开心！",
        markScheme: [
          {
            point: "Mentions upcoming school holiday (放假 / 假期).",
            keywords: ["放假", "假期"],
          },
          {
            point: "States a study or reading plan using 打算 or 准备.",
            keywords: ["打算", "准备", "看书", "复习", "图书馆", "中文"],
          },
          {
            point: "Sequences two activities using 先 and 再 / 然后.",
            keywords: ["先", "再", "然后"],
          },
          {
            point: "Uses 如果…就… or 跟家人一起 for an outdoor family activity.",
            keywords: ["如果", "就", "跟", "一起", "家人", "爸爸", "妈妈"],
          },
          {
            point: "Expresses a personal hope using 希望.",
            keywords: ["希望"],
          },
        ],
        hints: [
          "Address your teacher respectfully with **老师，您好！**.",
          "Remember **就** must come AFTER the subject in **如果天气好，我们就…**!",
        ],
        commonError:
          "Putting **先** or **就** before the subject instead of after the subject.",
      },
      {
        id: "leisure-plans-p3-q14",
        kind: "written",
        difficulty: "challenge",
        guideRef: "weekend-diary-plan",
        marks: 6,
        question:
          "**IGCSE 0547 Extended Essay — 周末生活 (6 marks)**\nYour Beijing penpal **林林 (Línlín)** asked how Singapore Year 8 students spend their weekends. Write a 90–130 character letter in Simplified Chinese covering:\n1. Why weekdays (**平时**) are busy and how often you do leisure activities.\n2. What Singapore teenagers often do at weekends (mention at least two activities and a Singapore place).\n3. What you did **last Sunday** (**上个星期天**) and how it was.\n4. What you **plan** to do **this Saturday** (**这个星期六**) and with whom (**跟…一起**).\n5. One thing you **rarely** or **never** (**很少 / 从不**) do at the weekend and why.\n6. Invite Linlin to visit Singapore during the holidays (**放假的时候**).",
        modelAnswer:
          "林林，你好！我在新加坡上八年级，平时功课很多，所以我很少看电视。周末新加坡的学生常常跟朋友一起去乌节路的商场逛街或者看电影。上个星期天我跟爸爸去了植物园散步，风景美极了！这个星期六我打算先上中文课，下午再跟同学一起去游泳。我周末从不睡懒觉，因为早上很凉快。放假的时候欢迎你来新加坡玩！",
        markScheme: [
          {
            point: "Contrasts busy weekdays (平时) with leisure frequency.",
            keywords: ["平时", "忙", "功课", "作业"],
          },
          {
            point: "Describes typical Singapore weekend activities and a local place.",
            keywords: ["常常", "经常", "乌节路", "圣淘沙", "东海岸", "植物园", "商场", "逛街", "电影"],
          },
          {
            point: "Accounts for last Sunday (上个星期天) with 了 and an opinion.",
            keywords: ["上个星期天", "了"],
          },
          {
            point: "States this Saturday's plan (这个星期六) with 打算/准备 and 跟…一起.",
            keywords: ["这个星期六", "打算", "准备", "跟", "一起"],
          },
          {
            point: "Mentions something rarely/never done (很少/从不) with a reason (因为).",
            keywords: ["很少", "从不", "从来不", "因为"],
          },
          {
            point: "Invites Linlin to Singapore during the holidays (放假 / 假期 / 欢迎).",
            keywords: ["放假", "假期", "欢迎", "来新加坡"],
          },
        ],
        hints: [
          "Open with **林林，你好！** and weave connectors (**因为…所以…**, **先…再…**) throughout.",
          "Double-check all 6 bullet prompts before finishing!",
        ],
        commonError:
          "Omitting the negative habit bullet (**很少 / 从不 + 因为…**) or forgetting **了** on **上个星期天**.",
      },
    ],
  },
  {
    id: "leisure-plans-p4",
    title: "Practice Paper 4 · Structured Responses, Grammar Repair & IGCSE Writing",
    questions: [
      {
        id: "leisure-plans-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "free-time-activities",
        marks: 2,
        question:
          "**Explain & Contrast — 在 vs 去 and 逛街 vs 买东西 (2 marks):**\nA classmate thinks **在** and **去** can be swapped freely before places, and thinks **逛街** means the exact same thing as **买东西**.\n1. Explain the difference between **在 + Place + Verb** and **去 + Place + Verb**, and give one accurate Mandarin sentence for each.\n2. Explain the difference in meaning between **逛街** (*guàngjiē*) and **买东西** (*mǎi dōngxi*).",
        hints: [
          "Compare being at a static location (**在家上网**) versus travelling to a destination to do an activity (**去乌节路逛街**).",
          "Think about strolling round air-conditioned Singapore malls without necessarily buying anything versus actually making a purchase!",
        ],
        modelAnswer:
          "1. **在 + Place + Verb** states the static location *where* you do an activity (e.g. **周末我在家上网。** *Zhōumò wǒ zài jiā shàngwǎng.*), whereas **去 + Place + Verb** forms a serial-verb chain meaning *going to* a destination in order to do the action (e.g. **星期六我去图书馆看书。** *Xīngqīliù wǒ qù túshūguǎn kàn shū.*).\n2. **逛街** (*guàngjiē*) means going window-shopping or strolling leisurely round shops/malls even if you buy nothing, whereas **买东西** (*mǎi dōngxi*) specifically means buying things / shopping to make purchases.",
        markScheme: [
          {
            point: "Accurately distinguishes static location (在 + Place + Verb) from movement towards a destination (去 + Place + Verb) with a valid Mandarin example of each.",
            keywords: ["在", "去", "location", "destination", "go", "at", "在家", "去图书馆", "去公园", "去商场"],
          },
          {
            point: "Distinguishes 逛街 (window-shopping / strolling round malls without necessarily buying) from 买东西 (buying things / making purchases).",
            keywords: ["逛街", "买东西", "window", "stroll", "buy", "buying", "guàngjiē", "mǎi dōngxi"],
          },
        ],
        commonError:
          "Describing **在** vs **去** accurately in English without providing a grammatical STPV Mandarin example, or defining both **逛街** and **买东西** simply as 'shopping'.",
      },
      {
        id: "leisure-plans-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "free-time-activities",
        marks: 3,
        question:
          "**Polyphones & Character Clues — 空, 东西, and 休 (3 marks):**\nAnswer all three pronunciation and character-structure questions clearly:\n1. Give the exact tone-marked Pinyin AND English meaning for **有空** vs **天空**, noting how the tone of **空** shifts.\n2. Give the exact tone-marked Pinyin AND English meaning for **东西** in **买东西** versus the tone of **东** and **西** when meaning compass directions.\n3. Explain how the two components of **休** (*xiū*, in **休息**) help you remember its meaning.",
        hints: [
          "Remember the calendar mnemonic: 1st tone *kōng* floats in the sky, while 4th tone *kòng* drops into a free slot!",
          "Check the neutral tone on **西** in *dōngxi* ('things'), and look closely at the left (**亻**) and right (**木**) halves of **休**.",
        ],
        modelAnswer:
          "1. **有空** = *yǒu kòng* (4th tone *kòng*, 'to have free time / be available'); **天空** = *tiānkōng* (1st tone *kōng*, 'sky / empty air').\n2. In **买东西**, **东西** is pronounced *dōngxi* (neutral tone on **西**, meaning 'things'); with two full 1st tones (*dōng-xī*), **东西** means 'east and west'.\n3. **休** combines the standing-person radical **亻** on the left with the tree character **木** on the right, picturing a person leaning against a tree to **rest** (**休息** *xiūxi*).",
        markScheme: [
          {
            point: "Contrasts 有空 (yǒu kòng, 4th tone = free time) with 天空 (tiānkōng, 1st tone = sky/empty).",
            keywords: ["yǒu kòng", "kòng", "tiānkōng", "kōng", "free", "sky", "4th", "1st"],
          },
          {
            point: "Contrasts neutral-tone dōngxi ('things') in 买东西 with full-tone dōng-xī ('east and west').",
            keywords: ["dōngxi", "neutral", "things", "east", "west", "dōng"],
          },
          {
            point: "Identifies 亻 (person) + 木 (tree) = 休 (person leaning against a tree to rest).",
            keywords: ["亻", "木", "person", "tree", "rest", "lean", "休息"],
          },
        ],
        commonError:
          "Writing numbered Pinyin tones instead of proper tone marks (**ā á ǎ à**), forgetting to mention the neutral tone on **西** in *dōngxi*, or misidentifying **木** as another radical.",
      },
      {
        id: "leisure-plans-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "frequency-adverbs",
        marks: 3,
        question:
          "**Frequency Spectrum & Counted Occurrences (3 marks):**\nTranslate ALL three sentences into natural Simplified Chinese, placing general frequency adverbs BEFORE the verb and counted **次** phrases AFTER the verb:\n1. 'On weekdays my older sister rarely watches television, and occasionally listens to music.' *(Use **平时**, **很少**, and **偶尔**.)*\n2. 'Our family goes to East Coast Park twice a month.' *(Use **一个月** and **两次**.)*\n3. 'Grandpa and Grandma never shop online.' *(Use **从来不** or **从不**.)*",
        hints: [
          "Sentence 1: put **平时** and **很少 / 偶尔** BEFORE **看电视** and **听音乐** (join the two clauses with a comma, NOT *和*!).",
          "Sentence 2: remember **两** (never *二*) before **次**, and split **去东海岸公园** into **去 + 两次 + 东海岸公园**!",
          "Sentence 3: 'shop online' is **上网买东西** (or **在网上买东西**); keep **从来不** right before it.",
        ],
        modelAnswer:
          "1. **平时姐姐很少看电视，偶尔听音乐。** (*Píngshí jiějie hěn shǎo kàn diànshì, ǒu'ěr tīng yīnyuè.*) *(or: 姐姐平时很少看电视，偶尔听音乐。)*\n2. **我们一家人一个月去两次东海岸公园。** (*Wǒmen yì jiā rén yí gè yuè qù liǎng cì Dōnghǎi'àn Gōngyuán.*)\n3. **爷爷奶奶从不上网买东西。** (*Yéye nǎinai cóng bù shàngwǎng mǎi dōngxi.*) *(or: 爷爷奶奶从来不在网上买东西。)*",
        markScheme: [
          {
            point: "Accurately translates sentence 1 with 平时, pre-verbal 很少看电视, and pre-verbal 偶尔听音乐.",
            keywords: ["平时", "很少", "看电视", "偶尔", "听音乐", "píngshí", "hěn shǎo", "ǒu'ěr"],
          },
          {
            point: "Accurately translates sentence 2 using 一个月 and post-verbal 去两次东海岸公园 (with 两, not 二).",
            keywords: ["一个月", "去两次", "两次", "东海岸公园", "liǎng cì"],
          },
          {
            point: "Accurately translates sentence 3 using 从不 or 从来不 before 上网买东西 / 在网上买东西 (with NO 了).",
            keywords: ["爷爷", "奶奶", "从不", "从来不", "上网", "在网上", "买东西", "cóng bù", "cónglái bù"],
          },
        ],
        commonError:
          "Writing *去二次* instead of **去两次**, placing **两次** before **去** (*两次去东海岸公园*), or joining the two clauses in Sentence 1 with **和**.",
      },
      {
        id: "leisure-plans-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "making-plans-dasuan",
        marks: 3,
        question:
          "**Nuance Workshop — 打算 vs 想 vs 要 & Polite Negation (3 marks):**\nWrite **three** complete Mandarin sentences — choosing the exact intention word and negation for each scenario:\n1. Ask a classmate what plans they have for this weekend, using **打算** as a **noun**.\n2. Politely explain that you do **not want** to go out this Sunday afternoon because you would like to rest at home. *(Careful: avoid imperative **不要**!)*\n3. State a fixed scheduled obligation: 'Tomorrow morning at nine o'clock I have a Chinese lesson.'",
        hints: [
          "Scenario 1: use the examiner's favourite noun frame **有什么打算？** after **这个周末你…**.",
          "Scenario 2: negate **想** with **不** (**不想出去**) instead of **不要**, and link your reason with **因为我想在家休息**.",
          "Scenario 3: use **要** (*yào*) for a firm scheduled lesson (**上中文课**), with Time before Subject or right after **我**!",
        ],
        modelAnswer:
          "1. **这个周末你有什么打算？** (*Zhège zhōumò nǐ yǒu shénme dǎsuàn?*)\n2. **这个星期天下午我不想出去，因为我想在家休息。** (*Zhège xīngqītiān xiàwǔ wǒ bù xiǎng chūqù, yīnwèi wǒ xiǎng zài jiā xiūxi.*)\n3. **明天上午九点我要上中文课。** (*Míngtiān shàngwǔ jiǔ diǎn wǒ yào shàng Zhōngwén kè.*)",
        markScheme: [
          {
            point: "Uses 打算 accurately as a noun in 这个周末你有什么打算？ (including 个 in 这个周末).",
            keywords: ["这个周末", "有什么打算", "打算", "zhège zhōumò", "dǎsuàn"],
          },
          {
            point: "Uses 不想出去 (avoiding 不要) with a clear reason using 想在家休息.",
            keywords: ["不想", "出去", "因为", "在家休息", "bù xiǎng", "zài jiā xiūxi"],
          },
          {
            point: "Uses 要 accurately for a scheduled commitment in STPV order: 明天上午九点我要上中文课.",
            keywords: ["明天上午", "九点", "要", "上中文课", "yào"],
          },
        ],
        commonError:
          "Writing **打算** as a verb (*你打算做什么*) when asked for the noun frame, writing *不要出去* (which sounds like 'Don't go out!') instead of **不想出去**, or omitting **个** in **这个周末**.",
      },
      {
        id: "leisure-plans-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "together-invitations",
        marks: 3,
        question:
          "**Grammar Doctor — Fix Three Separable-Verb & Invitation Errors (3 marks):**\nEach Year 8 sentence below contains a major grammar mistake. Rewrite **all three** sentences accurately in Simplified Chinese AND add a short note explaining what you fixed:\n1. *我周末常常聊天我的好朋友在咖啡店。*\n2. *我们星期六下午一起去博物馆，怎么样吗？*\n3. *星期天下午三点我在电影院门口见面你。*",
        hints: [
          "Sentence 1: **聊天** is separable (NEVER *聊天朋友*!) AND where does **在咖啡店** belong in STPV order?",
          "Sentence 2: check the doubled question markers at the end (**怎么样** + **吗**)!",
          "Sentence 3: **见面** is separable — either introduce the person with **跟** (**跟你见面**) OR switch to transitive **见** (**见你**)!",
        ],
        modelAnswer:
          "1. **我周末常常在咖啡店跟我的好朋友聊天。** *(Fixed: moved **在咖啡店** before the verb for STPV order, and introduced **我的好朋友** with **跟** because **聊天** is a separable verb-object pair.)*\n2. **我们星期六下午一起去博物馆，怎么样？** *(or: **…，好吗？** — Fixed: removed **吗** because **怎么样** is already a question expression.)*\n3. **星期天下午三点我在电影院门口跟你见面。** *(or: **…见你。** — Fixed: **见面** is separable and cannot take **你** directly after it.)*",
        markScheme: [
          {
            point: "Fixes sentence 1 with STPV order and 跟 + person + 聊天: 我周末常常在咖啡店跟我的好朋友聊天 (explaining separable 聊天 / place before verb).",
            keywords: ["在咖啡店", "跟", "聊天", "separable", "stpv", "liáotiān"],
          },
          {
            point: "Fixes sentence 2 by dropping 吗 after 怎么样 (or using 好吗) and explains why 怎么样吗 doubles question markers.",
            keywords: ["怎么样", "好吗", "吗", "question", "zěnmeyàng", "hǎo ma"],
          },
          {
            point: "Fixes sentence 3 using 跟你见面 or 见你 and explains that separable 见面 cannot take a direct object.",
            keywords: ["跟你见面", "见你", "见面", "separable", "object", "jiànmiàn"],
          },
        ],
        commonError:
          "Fixing **跟我的好朋友聊天** while forgetting to move **在咖啡店** in front of the verb, or keeping *见面你* intact in Sentence 3.",
      },
      {
        id: "leisure-plans-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "making-plans-dasuan",
        marks: 4,
        question:
          "**Sequencing & Conditional Weekend Plans (4 marks):**\nTranslate BOTH sentences into idiomatic Simplified Chinese, placing **先**, **再 / 然后**, **以后**, and **就** in their exact grammatical slots:\n1. 'This Saturday morning I plan to do my homework at home first, and then go with my classmates to Orchard Road to watch a new film.' *(Use **打算**, **先…，再…**, **跟…一起**, and **一部新电影**.)*\n2. 'After watching the film, if it isn't raining, we will go to the park for a walk.' *(Use **看完电影以后** and **如果…就…**.)*",
        hints: [
          "Sentence 1: put **这个星期六上午** + **我** + **打算** BEFORE **先在家做作业**, then **再跟同学一起去乌节路看一部新电影**!",
          "Sentence 2: remember **以后** goes AFTER **看完电影**, and adverb **就** MUST go AFTER the subject **我们** (NEVER *就我们*!).",
        ],
        modelAnswer:
          "1. **这个星期六上午我打算先在家做作业，再跟同学一起去乌节路看一部新电影。** (*Zhège xīngqīliù shàngwǔ wǒ dǎsuàn xiān zài jiā zuò zuòyè, zài gēn tóngxué yìqǐ qù Wūjiélù kàn yí bù xīn diànyǐng.*)\n2. **看完电影以后，如果不下雨，我们就去公园散步。** (*Kànwán diànyǐng yǐhòu, rúguǒ bú xià yǔ, wǒmen jiù qù gōngyuán sànbù.*)",
        markScheme: [
          {
            point: "Translates clause 1A cleanly with 这个星期六上午, 我打算, and post-subject 先在家做作业.",
            keywords: ["这个星期六", "打算", "先", "在家", "做作业", "dǎsuàn", "xiān"],
          },
          {
            point: "Translates clause 1B cleanly with 再, 跟同学一起 before 去乌节路, and classifier 部 in 一部新电影.",
            keywords: ["再", "跟同学", "一起", "乌节路", "一部", "新电影", "wūjiélù"],
          },
          {
            point: "Places 以后 directly after the completed-event phrase: 看完电影以后.",
            keywords: ["看完电影以后", "看电影以后", "以后", "yǐhòu"],
          },
          {
            point: "Builds the conditional clause accurately with 如果不下雨 and 就 strictly after subject 我们 (我们就去公园散步).",
            keywords: ["如果", "不下雨", "我们就", "就", "去公园散步", "rúguǒ", "jiù"],
          },
        ],
        commonError:
          "Putting **先** before **我** (*先我打算…*), putting **就** before **我们** (*就我们去…*), writing *以后看完电影*, or using *一个新电影* instead of **一部新电影**.",
      },
      {
        id: "leisure-plans-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "weekend-diary-plan",
        marks: 4,
        question:
          "**Aspect & Negation Surgery — Four Broken Sentences (4 marks):**\nFor EACH of the four flawed sentences below, (a) state briefly in English what is wrong with **了** or **不 / 没**, and (b) write the 100% grammatical Mandarin sentence:\n1. *弟弟每个周末都去了公园踢足球。*\n2. *上个星期天我没去了图书馆。*\n3. *这个周末我打算跟家人去了圣淘沙。*\n4. *上个星期六下雨，所以我不去东海岸公园骑自行车。*",
        hints: [
          "Check each timeframe carefully: habitual (**每个周末都…**), past negative (**上个星期天 + 没**), future plan (**这个周末 + 打算**), and completed past negative (**上个星期六**).",
          "Remember the two golden rules: **了** never pairs with habits, future plans, or **没**; and past actions are negated with **没/没有**, not **不**!",
        ],
        modelAnswer:
          "1. **Habitual routines never take completed-action 了** (**每个周末都** describes a repeated habit) → **弟弟每个周末都去公园踢足球。**\n2. **Past negation 没/没有 NEVER co-occurs with 了** (drop **了** after **没**) → **上个星期天我没去图书馆。**\n3. **Future intentions with 打算 never take completed-action 了** → **这个周末我打算跟家人去圣淘沙。**\n4. **Completed past actions (上个星期六) must be negated with 没/没有, not 不** → **上个星期六下雨，所以我没去东海岸公园骑自行车。**",
        markScheme: [
          {
            point: "Identifies habitual-routine 了 error and corrects to 弟弟每个周末都去公园踢足球.",
            keywords: ["habit", "habitual", "routine", "每个周末都去", "去公园", "踢足球"],
          },
          {
            point: "Identifies 没 + 了 clash and corrects to 上个星期天我没去图书馆 (or 没有去).",
            keywords: ["没去", "没有去", "图书馆", "drop", "cannot", "never"],
          },
          {
            point: "Identifies future 打算 + 了 clash and corrects to 这个周末我打算跟家人去圣淘沙.",
            keywords: ["future", "plan", "intention", "打算跟家人去", "去圣淘沙"],
          },
          {
            point: "Identifies past negation 不 → 没 error and corrects to 上个星期六下雨，所以我没去东海岸公园骑自行车.",
            keywords: ["past", "没去", "没有去", "东海岸公园", "骑自行车"],
          },
        ],
        commonError:
          "Correcting Sentence 4 to *我没去了东海岸公园* (fixing **不 → 没** but accidentally re-introducing the **没 + 了** trap!).",
      },
      {
        id: "leisure-plans-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "together-invitations",
        marks: 4,
        question:
          "**IGCSE Reading & Coordination Logic — Sunday Group Chat (4 marks):**\nRead this Singapore Year 8 WeChat thread carefully and answer ALL four questions in English:\n- **阿明**: 大家这个星期天有空吗？我想请大家一起去东海岸公园骑自行车，然后野餐，怎么样？\n- **佳佳**: 好主意！不过星期天上午我要上两个小时钢琴课，十一点半才下课。下午两点以后我才有空。\n- **小文**: 我星期天全天都有空！只是天气预报说下午五点以后可能会下雷阵雨，所以我们最好两点就在地铁站门口见面，早点出发。\n- **阿明**: 没问题！那我们下午两点在地铁站门口见面，不见不散！\n\n1. What **two** activities does Aming suggest for Sunday, and where?\n2. Why can't Jiajia join on Sunday morning, and from what exact time is she free?\n3. What weather warning does Xiaowen mention, and what practical plan does Xiaowen suggest because of it?\n4. Confirm the final agreed meeting time and place, and explain what **不见不散** means.",
        hints: [
          "Question 1–2: track **东海岸公园** + **骑自行车 / 野餐**, and check Jiajia's **两个小时钢琴课** and **下午两点以后我才有空**.",
          "Question 3–4: decode **下午五点以后可能会下雷阵雨** ('thunderstorm possible after 5 p.m.'), **早点出发** ('set off a bit earlier'), and **不见不散** ('be there or be square / won't leave until we meet').",
        ],
        modelAnswer:
          "1. Aming suggests **cycling** (**骑自行车**) and then **having a picnic** (**野餐**) at **East Coast Park** (**东海岸公园**).\n2. Jiajia has a **two-hour piano lesson** (**两个小时钢琴课**) on Sunday morning that does not finish until 11:30 a.m., so she is only free **from 2 p.m. onwards** (**下午两点以后**).\n3. Xiaowen warns that the weather forecast says there **may be thunderstorms after 5 p.m.** (**下午五点以后可能会下雷阵雨**), so Xiaowen suggests **meeting right at 2 p.m. at the MRT station entrance to set off early** (**两点就在地铁站门口见面，早点出发**).\n4. They agree to meet at **2 p.m. on Sunday at the MRT station entrance** (**下午两点在地铁站门口**). **不见不散** (*bú jiàn bú sàn*) means **'I won't leave until we meet / be there or be square!'**.",
        markScheme: [
          {
            point: "Names both activities (cycling and picnic) and the location (East Coast Park).",
            keywords: ["cycling", "bike", "picnic", "east coast park", "骑自行车", "野餐"],
          },
          {
            point: "Explains Jiajia has a two-hour piano lesson in the morning (ending 11:30) and is free from 2 p.m. onwards.",
            keywords: ["piano", "two", "2", "lesson", "2 p.m.", "2pm", "two o'clock", "两点"],
          },
          {
            point: "Identifies the possible thunderstorm after 5 p.m. and Xiaowen's suggestion to meet at 2 p.m. / set off early.",
            keywords: ["thunderstorm", "rain", "5", "five", "early", "earlier", "2", "出发"],
          },
          {
            point: "Confirms meeting at 2 p.m. at the MRT station entrance and accurately explains 不见不散 ('be there or be square' / 'won't leave until we meet').",
            keywords: ["mrt", "station", "entrance", "2", "be there", "until", "meet", "leave", "不见不散"],
          },
        ],
        commonError:
          "Writing that Jiajia is free at 11:30 a.m. (confusing when her piano lesson ends with **下午两点以后我才有空**), or misreading **不见不散** as a negative refusal.",
      },
      {
        id: "leisure-plans-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "together-invitations",
        marks: 5,
        question:
          "**IGCSE 0547 Roleplay Reply — Rescheduling & Planning an Afternoon Out (5 marks):**\nYour classmate **小海 (Xiǎohǎi)** texts inviting you to visit the National Museum (**国家博物馆**) this Sunday morning at 10 a.m. Write a polite, natural 60–90 character reply in Simplified Chinese covering ALL five points:\n1. React warmly, then politely decline Sunday morning (**不好意思 / 真不巧**).\n2. Explain why you cannot make 10 a.m. (e.g. family breakfast, sport, or Chinese revision).\n3. Say when you ARE free (**有空**) and counter-propose going together using **怎么样？** or **好吗？**.\n4. Suggest an exact meeting time and spot (**在…门口见面**).\n5. Add one follow-up activity you plan to do **after** the museum (**参观完以后 / 然后**).",
        hints: [
          "Soften the refusal warmly (**小海，不好意思 / 真不巧…**) to preserve **面子**, and never add **吗** after **怎么样**!",
          "Keep STPV word order tight for your meeting spot (**下午两点在博物馆地铁站门口见面**) and finish with a clear post-visit plan (**参观完以后，我们再去…**).",
        ],
        modelAnswer:
          "小海，好主意！不过真不巧，这个星期天上午十点我要跟家人一起吃早饭，没有空。下午两点以后我有空，我们下午一起去国家博物馆，怎么样？我们两点在博物馆门口见面，参观完以后再去乌节路喝奶茶，好吗？",
        markScheme: [
          {
            point: "Reacts warmly and politely softens the refusal for Sunday morning using 不好意思 or 真不巧.",
            keywords: ["不好意思", "真不巧", "好主意", "bù hǎoyìsi", "zhēn bù qiǎo"],
          },
          {
            point: "Gives a clear, realistic reason for being busy at 10 a.m. on Sunday morning (e.g. 要 / 有事 / 课 / 家人 / 复习).",
            keywords: ["有事", "要", "课", "家人", "复习", "吃饭", "没空", "没有空"],
          },
          {
            point: "States availability (有空) and counter-proposes a new time together using 一起 and 怎么样 or 好吗 (NO 怎么样吗).",
            keywords: ["有空", "一起", "怎么样", "好吗", "yǒu kòng", "zěnmeyàng", "hǎo ma"],
          },
          {
            point: "Fixes an exact meeting time and location in STPV order using 在…门口见面.",
            keywords: ["在", "门口", "见面", "点", "jiànmiàn", "ménkǒu"],
          },
          {
            point: "Includes a clear follow-up activity after visiting the museum using 以后, 再, or 然后.",
            keywords: ["以后", "然后", "再", "参观完", "吃", "喝", "逛街", "yǐhòu", "ránhòu"],
          },
        ],
        commonError:
          "Writing *怎么样吗？*, forgetting the follow-up activity after the museum, or writing *见面在门口* instead of **在门口见面**.",
      },
      {
        id: "leisure-plans-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "weekend-diary-plan",
        marks: 6,
        question:
          "**IGCSE 0547 Directed Writing — 《我的周末与计划》 (6 marks):**\nYour school Chinese magazine has invited Year 8 students to write a 100–150 character article titled **《我的周末与计划》** (*My Weekends & Plans*). Write your article in Simplified Chinese covering ALL six bullet points:\n1. Contrast busy weekdays (**平时**) with your weekend free time (**空闲时间 / 周末**), using at least **two** frequency adverbs (e.g. **总是 / 常常 / 有时候 / 很少 / 从不**).\n2. Include one **counted frequency** expression with **次** placed accurately after the verb (e.g. **一个星期两次** or **一个月一次**).\n3. Describe **last weekend** (**上个周末**) using completed **了** (or past negative **没**) and a **虽然…但是…** reflection.\n4. State your plan for **next weekend** (**下个周末**) using **打算** or **准备**, a companion (**跟…一起**), and **先…，再 / 然后…**.\n5. Include a weather condition using **如果…就…** and a Singapore weekend place (**乌节路 / 圣淘沙 / 东海岸公园 / 植物园 / 国家图书馆**).\n6. End with a personal wish (**希望**) for next weekend.",
        hints: [
          "Tick off all three aspect rules before finishing: NO **了** on **平时 / 常常**, use **了 / 没** (never *没…了*) on **上个周末**, and NO **了** on **下个周末 + 打算 / 准备**!",
          "Double-check adverb placement: **先** after the subject, **就** after the subject in **如果…，我们就…**, and **两次 / 一次** right after the verb!",
        ],
        modelAnswer:
          "我平时功课很忙，很少看电视，周末才有空闲时间。周末我常常在家看书，一个星期去两次公园跑步。虽然上个周末天气非常热，但是我跟好朋友去了国家博物馆，玩得很开心！下个周末我打算先在家复习中文，再跟家人一起去东海岸公园骑自行车。如果天气好，我们就在海边野餐；如果下雨，我们就去乌节路的商场逛街。我希望下个周末天气凉快又晴朗！",
        markScheme: [
          {
            point: "Contrasts busy weekdays (平时) with weekend free time using at least two accurate frequency adverbs (NO 了).",
            keywords: ["平时", "周末", "总是", "常常", "经常", "有时候", "偶尔", "很少", "从不"],
          },
          {
            point: "Uses one accurate counted frequency phrase with 次 placed after the verb (e.g. 一次 / 两次 / 三次).",
            keywords: ["一次", "两次", "三次", "次", "一个星期", "一个月"],
          },
          {
            point: "Accounts for last weekend (上个周末) with accurate 了 or 没 (no 没…了) and a 虽然…但是… opinion/reflection.",
            keywords: ["上个周末", "上个星期", "虽然", "但是", "可是", "了", "没"],
          },
          {
            point: "States next weekend's plan (下个周末) with 打算/准备 (NO 了), 跟…一起, and sequenced 先…再/然后….",
            keywords: ["下个周末", "打算", "准备", "跟", "一起", "先", "再", "然后"],
          },
          {
            point: "Uses a grammatical conditional (如果…就… with 就 after subject) and names an authentic Singapore weekend venue.",
            keywords: ["如果", "就", "乌节路", "圣淘沙", "东海岸公园", "植物园", "图书馆", "博物馆"],
          },
          {
            point: "Closes with a clear personal wish using 希望.",
            keywords: ["希望", "xīwàng"],
          },
        ],
        commonError:
          "Forgetting **个** in **上个周末 / 下个周末**, misplacing **两次** before the verb, placing **就** or **先** before the subject, or slipping **了** into **平时** routines or **下个周末打算** plans.",
      },
    ],
  },
];
