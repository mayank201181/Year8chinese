import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "sentence-patterns-p3",
    title: "Practice Paper 3 — Integrated IGCSE Sentence Building & Translation",
    questions: [
      {
        id: "sentence-patterns-p3-q01",
        kind: "short",
        difficulty: "warmup",
        guideRef: "stpv-word-order",
        question:
          "Unscramble into STPV order: **踢足球 / 弟弟 / 下午四点 / 在学校**",
        answer: {
          type: "text",
          accept: [
            "弟弟下午四点在学校踢足球",
            "下午四点弟弟在学校踢足球",
            "Dìdi xiàwǔ sì diǎn zài xuéxiào tī zúqiú",
            "Xiàwǔ sì diǎn dìdi zài xuéxiào tī zúqiú",
          ],
          display: "弟弟下午四点在学校踢足球。",
        },
        hints: [
          "Put **弟弟** + **下午四点** + **在学校** + **踢足球**.",
        ],
        solution: [
          "Subject (**弟弟**) + Time (**下午四点**) + Place (**在学校**) + Verb (**踢足球**).",
          "Answer: **弟弟下午四点在学校踢足球。**",
        ],
      },
      {
        id: "sentence-patterns-p3-q02",
        kind: "short",
        difficulty: "warmup",
        guideRef: "bi-comparisons",
        question:
          "Translate into Mandarin: *'Aeroplanes are much faster than trains.'* (Use **飞机**, **火车**, **快**, **得多**.)",
        answer: {
          type: "text",
          accept: [
            "飞机比火车快得多",
            "Fēijī bǐ huǒchē kuài de duō",
          ],
          display: "飞机比火车快得多。",
        },
        traps: [
          {
            spec: {
              type: "text",
              accept: ["飞机比火车很块", "飞机比火车很快"],
            },
            feedback:
              "Never use **很** with **比**! Put **得多** AFTER **快**: **飞机比火车快得多**.",
          },
        ],
        hints: [
          "Frame: **飞机 + 比 + 火车 + 快 + 得多**.",
        ],
        solution: [
          "**飞机** + **比** + **火车** + **快得多** → **飞机比火车快得多。**",
        ],
      },
      {
        id: "sentence-patterns-p3-q03",
        kind: "short",
        difficulty: "warmup",
        guideRef: "cause-contrast",
        question:
          "Fill in the opening connector: **______ 新加坡离赤道很近，所以一年四季都很热。**",
        answer: {
          type: "text",
          accept: ["因为", "yīnwèi"],
          display: "因为 (yīnwèi)",
        },
        hints: [
          "Look at **所以** (*therefore*) in the second clause — what cause word opens the sentence?",
        ],
        solution: [
          "**因为** (*because*) pairs with **所以** (*therefore*).",
        ],
      },
      {
        id: "sentence-patterns-p3-q04",
        kind: "short",
        difficulty: "warmup",
        guideRef: "addition-simultaneous",
        question:
          "Fill in the missing single-character adverb: **爸爸喜欢喝咖啡，妈妈 ______ 喜欢喝咖啡。** (*Dad likes drinking coffee, and Mum likes drinking coffee too.*)",
        answer: {
          type: "text",
          accept: ["也", "yě"],
          display: "也 (yě)",
        },
        hints: [
          "Single-character adverb meaning *'also / too'*, placed right before **喜欢**!",
        ],
        solution: [
          "**也** (*yě*, also) sits between Subject (**妈妈**) and Verb (**喜欢**).",
        ],
      },
      {
        id: "sentence-patterns-p3-q05",
        kind: "short",
        difficulty: "core",
        guideRef: "stpv-word-order",
        question:
          "Translate into Mandarin in STPV order: *'On Sunday morning my older sister revises in the library.'* (Use **姐姐**, **星期天上午**, **在图书馆**, **复习**.)",
        answer: {
          type: "text",
          accept: [
            "姐姐星期天上午在图书馆复习",
            "星期天上午姐姐在图书馆复习",
            "Jiějie xīngqītiān shàngwǔ zài túshūguǎn fùxí",
            "Xīngqītiān shàngwǔ jiějie zài túshūguǎn fùxí",
          ],
          display: "姐姐星期天上午在图书馆复习。",
        },
        hints: [
          "Order: **姐姐 + 星期天上午 + 在图书馆 + 复习**.",
          "Remember bigger time (**星期天**) comes before smaller time (**上午**)!",
        ],
        solution: [
          "**姐姐** (S) + **星期天上午** (T) + **在图书馆** (P) + **复习** (V) → **姐姐星期天上午在图书馆复习。**",
        ],
      },
      {
        id: "sentence-patterns-p3-q06",
        kind: "short",
        difficulty: "core",
        guideRef: "bi-comparisons",
        question:
          "Translate into Mandarin using **没有…那么…**: *'Shanghai is not as cold as Harbin.'* (Use **上海**, **哈尔滨**, **冷**.)",
        answer: {
          type: "text",
          accept: [
            "上海没有哈尔滨那么冷",
            "上海没有哈尔滨冷",
            "Shànghǎi méiyǒu Hā'ěrbīn nàme lěng",
            "Shànghǎi méiyǒu Hā'ěrbīn lěng",
          ],
          display: "上海没有哈尔滨那么冷。",
        },
        hints: [
          "Put **上海** in slot A and **哈尔滨** in slot B.",
          "Frame: **上海 + 没有 + 哈尔滨 + (那么) + 冷**.",
        ],
        solution: [
          "**上海** + **没有** + **哈尔滨** + **那么冷** → **上海没有哈尔滨那么冷。**",
        ],
      },
      {
        id: "sentence-patterns-p3-q07",
        kind: "short",
        difficulty: "core",
        guideRef: "cause-contrast",
        question:
          "Combine using **虽然…，但是…**: **今天我很累** → **我很开心**.",
        answer: {
          type: "text",
          accept: [
            "虽然今天我很累，但是我很开心",
            "虽然今天我很累但是我很开心",
            "虽然今天我很累，但是很开心",
            "虽然今天我很累，可是我很开心",
            "虽然今天我很累，可是很开心",
            "虽然我今天很累，但是我很开心",
            "虽然我今天很累，但是很开心",
            "虽然今天很累，但是我很开心",
            "今天我虽然很累，但是我很开心",
            "今天我虽然很累，但是很开心",
            "Suīrán jīntiān wǒ hěn lèi, dànshì wǒ hěn kāixīn",
          ],
          display: "虽然今天我很累，但是我很开心。",
        },
        hints: [
          "Start Clause 1 with **虽然**.",
          "Start Clause 2 with **但是**!",
        ],
        solution: [
          "Pair both halves: **虽然今天我很累，但是我很开心。**",
        ],
      },
      {
        id: "sentence-patterns-p3-q08",
        kind: "short",
        difficulty: "core",
        guideRef: "addition-simultaneous",
        question:
          "Translate into Mandarin using **不但…，而且…**: *'This restaurant's dishes are not only delicious, but also cheap.'* (Use **这家餐厅的菜**, **好吃**, **便宜**.)",
        answer: {
          type: "text",
          accept: [
            "这家餐厅的菜不但好吃，而且便宜",
            "这家餐厅的菜不但好吃而且便宜",
            "这家餐厅的菜不但好吃，而且很便宜",
            "这家餐厅的菜不但很好吃，而且很便宜",
            "Zhè jiā cāntīng de cài búdàn hǎochī, érqiě piányi",
            "Zhè jiā cāntīng de cài bùdàn hǎochī, érqiě piányi",
            "Zhè jiā cāntīng de cài búdàn hǎochī, érqiě hěn piányi",
            "Zhè jiā cāntīng de cài bùdàn hǎochī, érqiě hěn piányi",
          ],
          display: "这家餐厅的菜不但好吃，而且很便宜。",
        },
        hints: [
          "One shared subject (**这家餐厅的菜**) goes BEFORE **不但**.",
          "Follow with **不但好吃，而且(很)便宜**.",
        ],
        solution: [
          "**这家餐厅的菜** + **不但好吃** + **，而且(很)便宜** → **这家餐厅的菜不但好吃，而且很便宜。**",
        ],
      },
      {
        id: "sentence-patterns-p3-q09",
        kind: "short",
        difficulty: "core",
        guideRef: "addition-simultaneous",
        question:
          "Translate into Mandarin using **一边…，一边…**: *'My older sister likes jogging while listening to music.'* (Use **姐姐喜欢**, **跑步**, **听音乐**.)",
        answer: {
          type: "text",
          accept: [
            "姐姐喜欢一边跑步，一边听音乐",
            "姐姐喜欢一边跑步一边听音乐",
            "姐姐喜欢一边听音乐，一边跑步",
            "姐姐喜欢一边听音乐一边跑步",
            "Jiějie xǐhuan yìbiān pǎobù, yìbiān tīng yīnyuè",
            "Jiějie xǐhuan yībiān pǎobù, yībiān tīng yīnyuè",
            "Jiějie xǐhuan yìbiān tīng yīnyuè, yìbiān pǎobù",
            "Jiějie xǐhuan yībiān tīng yīnyuè, yībiān pǎobù",
          ],
          display: "姐姐喜欢一边跑步，一边听音乐。",
        },
        hints: [
          "Start with **姐姐喜欢**.",
          "Link the two active actions with **一边…，一边…**.",
        ],
        solution: [
          "**姐姐喜欢一边跑步，一边听音乐。**",
        ],
      },
      {
        id: "sentence-patterns-p3-q10",
        kind: "short",
        difficulty: "core",
        guideRef: "cause-contrast",
        question:
          "Fix the word-order error in Clause 2 and write the complete corrected sentence: **如果下午下雨，就不去我们踢足球。**",
        answer: {
          type: "text",
          accept: [
            "如果下午下雨，我们就不去踢足球",
            "如果下午下雨我们就不去踢足球",
            "Rúguǒ xiàwǔ xià yǔ, wǒmen jiù bú qù tī zúqiú",
            "Rúguǒ xiàwǔ xià yǔ, wǒmen jiù bù qù tī zúqiú",
          ],
          display: "如果下午下雨，我们就不去踢足球。",
        },
        hints: [
          "Find the subject of Clause 2 (**我们**).",
          "Put **我们** first, then **就**, then **不去踢足球**!",
        ],
        solution: [
          "In Clause 2, Subject (**我们**) must come BEFORE the adverb **就** and negative verb **不去踢足球**.",
          "Corrected sentence: **如果下午下雨，我们就不去踢足球。**",
        ],
      },
      {
        id: "sentence-patterns-p3-q11",
        kind: "short",
        difficulty: "challenge",
        guideRef: "combining-clauses",
        question:
          "Read: **周末在牛车水买东西的人比平时多得多。星期二有大约两百个人，周末的人数是星期二的三倍。** About how many people shop there at the weekend? (Type a number.)",
        answer: {
          type: "number",
          value: 600,
          display: "600",
        },
        hints: [
          "**两百** = 200; **三倍** (*sān bèi*) = 3 times as many!",
          "Compute {{200 * 3}}.",
        ],
        solution: [
          "Tuesday = **两百** (200) people.",
          "Weekend = **三倍** (3×) = 200 × 3 = **600**.",
        ],
      },
      {
        id: "sentence-patterns-p3-q12",
        kind: "short",
        difficulty: "challenge",
        guideRef: "combining-clauses",
        question:
          "Translate into Mandarin using **先…，然后…**: *'We went to Sentosa first, and after that went to eat dinner.'* (Use **我们**, **去了圣淘沙** or **去圣淘沙**, **去吃晚饭**.)",
        answer: {
          type: "text",
          accept: [
            "我们先去了圣淘沙，然后去吃晚饭",
            "我们先去了圣淘沙然后去吃晚饭",
            "我们先去圣淘沙，然后去吃晚饭",
            "我们先去圣淘沙然后去吃晚饭",
            "Wǒmen xiān qù le Shèngtáoshā, ránhòu qù chī wǎnfàn",
            "Wǒmen xiān qù Shèngtáoshā, ránhòu qù chī wǎnfàn",
          ],
          display: "我们先去了圣淘沙，然后去吃晚饭。",
        },
        hints: [
          "Put **先** AFTER **我们** (**我们先…**).",
          "Join the second step with **，然后去吃晚饭**.",
        ],
        solution: [
          "Subject (**我们**) + **先去了圣淘沙** + **，然后去吃晚饭** → **我们先去了圣淘沙，然后去吃晚饭。**",
        ],
      },
      {
        id: "sentence-patterns-p3-q13",
        kind: "written",
        difficulty: "core",
        guideRef: "bi-comparisons",
        marks: 4,
        question:
          "**IGCSE 0547 Comparison Paragraph (4 marks)** — Write 3–4 Mandarin sentences (50–70 characters) comparing **two seasons or two cities** you know well (e.g. **新加坡** vs **北京**, or **夏天** vs **秋天**). Include:\n1. One **比…得多 / 一点儿** sentence (no **很**!)\n2. One **没有…那么…** sentence\n3. One **跟…一样 / 不一样** sentence\n4. Which one you prefer and why (**因为…所以…**)",
        hints: [
          "Open with **新加坡的天气跟北京的天气很不一样**.",
          "Contrast **北京的冬天比新加坡冷得多** and **新加坡没有北京那么冷**, then close with **因为…所以…**.",
        ],
        modelAnswer:
          "新加坡的天气跟北京的天气很不一样。北京的冬天比新加坡冷得多，有时候还会下雪；新加坡的冬天没有北京那么冷，一年四季都很热。因为我很喜欢凉快的天气，所以我最喜欢北京的秋天！",
        markScheme: [
          {
            point: "Uses 比 + Adjective (+ 得多 / 一点儿) accurately without 很",
            keywords: ["比", "得多", "一点儿"],
          },
          {
            point: "Uses 没有…(那么) + Adjective accurately",
            keywords: ["没有"],
          },
          {
            point: "Uses 跟/和…一样 or 不一样 accurately",
            keywords: ["一样"],
          },
          {
            point: "Justifies preference using 因为…所以…",
            keywords: ["因为", "所以", "喜欢"],
          },
        ],
        commonError:
          "Writing *比新加坡很冷* or mixing 比 with 一样 (*比北京一样*).",
      },
      {
        id: "sentence-patterns-p3-q14",
        kind: "written",
        difficulty: "challenge",
        guideRef: "combining-clauses",
        marks: 5,
        question:
          "**IGCSE 0547 Blog Post (5 marks)** — Write an 80–120 character blog post in Mandarin about **a memorable Saturday with friends in Singapore**. Showcase your full toolkit:\n1. STPV word order with time, **跟朋友一起**, transport, and place\n2. **先…，然后/再…** sequence of two activities\n3. **一边…，一边…** simultaneous moment\n4. **虽然…，但是…**\n5. **不但…，而且…**",
        hints: [
          "Set the scene in STPV order: **上个星期六上午，我跟好朋友一起坐地铁去圣淘沙玩。**",
          "Chain **我们先…，然后…**, **一边…，一边…**, **虽然…，但是…**, and **不但…，而且…** across 3–4 crisp sentences.",
        ],
        modelAnswer:
          "上个星期六上午，我跟好朋友一起坐地铁去圣淘沙玩。我们先在海边游泳，然后去一家小餐厅吃午饭。我们一边喝冰果汁，一边开心地聊天。虽然那天下午天气比早上热一点儿，有点儿累，但是圣淘沙不但风景很美，而且非常好玩，我们都觉得很开心！",
        markScheme: [
          {
            point: "Sets the scene in accurate STPV order with time, 跟…一起, and place/transport",
            keywords: ["星期六", "跟", "一起", "去"],
          },
          {
            point: "Sequences activities clearly with 先…，然后/再…",
            keywords: ["先", "然后", "再"],
          },
          {
            point: "Includes simultaneous actions with 一边…一边…",
            keywords: ["一边"],
          },
          {
            point: "Balances a drawback and positive point with 虽然…但是/可是…",
            keywords: ["虽然", "但是", "可是"],
          },
          {
            point: "Upgrades description with 不但…而且… (and optional 比 comparison)",
            keywords: ["不但", "而且"],
          },
        ],
        commonError:
          "Using 和 to link clauses instead of 先…然后… or 而且.",
      },
    ],
  },
  {
    id: "sentence-patterns-p4",
    title: "Practice Paper 4 — Sentence Architecture, Error Diagnosis & IGCSE Composition",
    questions: [
      {
        id: "sentence-patterns-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "stpv-word-order",
        marks: 2,
        question:
          "**Reorder & Explain (2 marks)** — A student translates word-for-word from English and writes: **✗ 我看电影跟朋友一起在乌节路星期五晚上。**\n(a) Rewrite the sentence in natural Mandarin STPV word order.\n(b) State ONE Mandarin word-order rule that explains what you changed.",
        hints: [
          "Collect the stage-setting blocks — **星期五晚上** (Time), **跟朋友一起** (Companion), and **在乌节路** (Place) — and move all three BEFORE **看电影**.",
          "Remember Mandarin's Golden Rule: **Subject + Time + Companion + Place + Verb + Object** (Time may also stand before Subject).",
        ],
        modelAnswer:
          "(a) 我星期五晚上跟朋友一起在乌节路看电影。（或：星期五晚上我跟朋友一起在乌节路看电影。）\n(b) In Mandarin STPV word order, Time (星期五晚上), Companion (跟朋友一起), and Place (在乌节路) must all appear BEFORE the main verb (看电影), never at the end of the sentence.",
        markScheme: [
          {
            point:
              "Rewrites the sentence accurately with Time, Companion, and Place all before 看电影",
            keywords: [
              "星期五晚上",
              "跟朋友一起",
              "在乌节路",
              "看电影",
              "xīngqīwǔ",
              "gēn péngyou yìqǐ",
              "zài wūjiélù",
            ],
          },
          {
            point:
              "Explains the STPV rule clearly: Time/Companion/Place stand before the action verb",
            keywords: [
              "before",
              "stpv",
              "verb",
              "time",
              "place",
              "前面",
              "动词",
            ],
          },
        ],
        commonError:
          "Leaving **在乌节路** or **星期五晚上** trailing at the end after **看电影**, or dropping **一起** from **跟朋友一起**.",
      },
      {
        id: "sentence-patterns-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "bi-comparisons",
        marks: 2,
        question:
          "**Correct & Upgrade (2 marks)** — To say *'Taking the MRT is much more convenient than taking the bus'*, a student writes: **✗ 坐地铁比坐公共汽车非常方便。**\n(a) Explain why **非常** makes this sentence ungrammatical.\n(b) Write the corrected Mandarin sentence using **得多** (*de duō*).",
        hints: [
          "Ask whether absolute intensifiers like **很** and **非常** can appear before an adjective in a **比** comparison.",
          "Attach **得多** immediately AFTER the adjective **方便** (*fāngbiàn*).",
        ],
        modelAnswer:
          "(a) Absolute degree intensifiers like 很 and 非常 cannot stand before the adjective in a 比 comparison because 比 already establishes a relative comparison.\n(b) 坐地铁比坐公共汽车方便得多。(Zuò dìtiě bǐ zuò gōnggòng qìchē fāngbiàn de duō.)",
        markScheme: [
          {
            point:
              "Explains that 很/非常 cannot modify the adjective in a 比 comparison",
            keywords: [
              "非常",
              "很",
              "比",
              "intensifier",
              "relative",
              "bǐ",
              "fēicháng",
            ],
          },
          {
            point:
              "Writes 坐地铁比坐公共汽车方便得多 accurately with 得多 after 方便",
            keywords: [
              "方便得多",
              "得多",
              "坐地铁比坐公共汽车",
              "fāngbiàn de duō",
              "de duō",
            ],
          },
        ],
        commonError:
          "Placing **得多** before the adjective (*比坐公共汽车得多方便*) or replacing **非常** with **很** (*比坐公共汽车很方便*).",
      },
      {
        id: "sentence-patterns-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "cause-contrast",
        marks: 3,
        question:
          "**Translate Paired Connectors (3 marks)** — Translate BOTH sentences into fluent Mandarin, watching distance prepositions, paired connectors, and **就** placement:\n1. *Although the Botanic Gardens is a little far from my home, the scenery there is very pretty.* (Use **植物园**, **离我家**, **风景很美**.)\n2. *If the weather is cool this Sunday, my whole family will go there for a walk.* (Use **这个星期天**, **凉快**, **我们一家人**, **去那里散步**.)",
        hints: [
          "Sentence 1: keep BOTH halves of **虽然…，但是/可是…** and use **离** (*lí*) for distance (**植物园离我家有点儿远**).",
          "Sentence 2: use **如果/要是…，Subject + 就 + Verb** — park **就** AFTER **我们一家人**, never before it!",
        ],
        modelAnswer:
          "1. 虽然植物园离我家有一点儿远，但是那里的风景很美。(Suīrán Zhíwùyuán lí wǒ jiā yǒu yìdiǎnr yuǎn, dànshì nàlǐ de fēngjǐng hěn měi.)\n2. 如果这个星期天天气凉快，我们一家人就去那里散步。(Rúguǒ zhège xīngqītiān tiānqì liángkuai, wǒmen yìjiārén jiù qù nàlǐ sànbù.)",
        markScheme: [
          {
            point:
              "Uses both halves of 虽然…，但是/可是… accurately in Sentence 1",
            keywords: [
              "虽然",
              "但是",
              "可是",
              "suīrán",
              "dànshì",
              "kěshì",
            ],
          },
          {
            point:
              "Uses distance preposition 离 accurately in 植物园离我家(有一点儿/有点儿)远",
            keywords: ["离", "植物园", "远", "lí", "zhíwùyuán"],
          },
          {
            point:
              "Uses 如果/要是…，Subject + 就 + Verb accurately with 就 placed AFTER 我们一家人",
            keywords: [
              "如果",
              "要是",
              "我们一家人就",
              "就",
              "rúguǒ",
              "yàoshi",
              "jiù",
            ],
          },
        ],
        commonError:
          "Dropping **但是** after **虽然**, using **从** instead of **离** for static distance, or putting **就** before the subject (*就我们一家人去那里散步*).",
      },
      {
        id: "sentence-patterns-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "addition-simultaneous",
        marks: 3,
        question:
          "**Subject-Scope Contrast with 不但…而且… (3 marks)** — Translate BOTH sentences using **不但…，而且…**, and briefly explain why **不但** sits in a different slot in the two sentences:\n1. *Chinatown is not only lively, but also has many traditional snacks.* (Use **牛车水**, **热闹**, **有很多传统小吃**.)\n2. *Not only does Grandpa like drinking Chinese tea, Grandma likes drinking it too.* (Use **爷爷**, **奶奶**, **喜欢喝中国茶**.)",
        hints: [
          "Count how many subjects each sentence has: Sentence 1 has ONE shared subject (**牛车水**); Sentence 2 has TWO different subjects (**爷爷** and **奶奶**).",
          "One subject → **Subject + 不但…，而且…**; two subjects → **不但 + Subject 1…，而且 + Subject 2 + 也…**!",
        ],
        modelAnswer:
          "1. 牛车水不但很热闹，而且有很多传统小吃。(Niúchēshuǐ búdàn hěn rènao, érqiě yǒu hěn duō chuántǒng xiǎochī.)\n2. 不但爷爷喜欢喝中国茶，而且奶奶也喜欢喝。(Búdàn yéye xǐhuan hē Zhōngguó chá, érqiě nǎinai yě xǐhuan hē.)\nRule: When one subject governs both clauses (牛车水), the subject stands BEFORE 不但; when two different subjects are linked (爷爷 and 奶奶), 不但 must stand BEFORE Subject 1.",
        markScheme: [
          {
            point:
              "Sentence 1 places the single shared subject 牛车水 BEFORE 不但 and pairs with 而且",
            keywords: [
              "牛车水不但",
              "而且",
              "热闹",
              "búdàn",
              "érqiě",
              "niúchēshuǐ",
            ],
          },
          {
            point:
              "Sentence 2 places 不但 BEFORE Subject 1 (爷爷) and links Subject 2 with 而且奶奶也",
            keywords: [
              "不但爷爷",
              "而且奶奶也",
              "奶奶也",
              "búdàn yéye",
              "nǎinai yě",
            ],
          },
          {
            point:
              "Clearly explains the one-subject vs two-subject placement rule for 不但",
            keywords: [
              "one subject",
              "two subjects",
              "same subject",
              "different",
              "主语",
              "before",
              "after",
            ],
          },
        ],
        commonError:
          "Writing *爷爷不但喜欢喝中国茶，而且奶奶也喜欢* (putting **不但** after **爷爷** despite having two different subjects).",
      },
      {
        id: "sentence-patterns-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "combining-clauses",
        marks: 3,
        question:
          "**Repair Three IGCSE Traps (3 marks)** — Each Year 8 sentence below breaks ONE core connector rule. Rewrite ALL THREE sentences accurately in Mandarin:\n1. **✗ 放学以后，我回家和做中文作业。**\n2. **✗ 周末你喜欢在东海岸公园骑自行车还是去图书馆看书吗？**\n3. **✗ 星期天我常常在家听音乐还是跟妹妹下棋。**",
        hints: [
          "Sentence 1 misuses **和** between two verb phrases — replace it with a sequence pattern (**先…，再…** or **然后**).",
          "Sentence 2 tacks **吗** onto a **还是** choice question, while Sentence 3 uses **还是** inside a calm **statement** (which needs **或者**)!",
        ],
        modelAnswer:
          "1. 放学以后，我先回家，再做中文作业。（或：放学以后，我回家，然后做中文作业。）\n2. 周末你喜欢在东海岸公园骑自行车还是去图书馆看书？\n3. 星期天我常常在家听音乐或者跟妹妹下棋。",
        markScheme: [
          {
            point:
              "Fixes Sentence 1 by replacing verb-linking 和 with 先…再… / 然后 (or comma)",
            keywords: ["先", "再", "然后", "回家", "xiān", "zài", "ránhòu"],
          },
          {
            point:
              "Fixes Sentence 2 by removing the redundant 吗 from the 还是 choice question",
            keywords: [
              "还是",
              "看书？",
              "看书?",
              "remove 吗",
              "drop 吗",
              "háishi",
            ],
          },
          {
            point:
              "Fixes Sentence 3 by replacing 还是 with statement 'or' 或者",
            keywords: ["或者", "听音乐或者", "huòzhě", "statement"],
          },
        ],
        commonError:
          "Leaving **吗** at the end of Sentence 2 or keeping **还是** in Sentence 3 because both **还是** and **或者** translate to English *'or'*.",
      },
      {
        id: "sentence-patterns-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "stpv-word-order",
        marks: 3,
        question:
          "**Serial Transport & Time-Range Translation (3 marks)** — Translate this two-sentence school-day routine into fluent Mandarin:\n*'Every weekday morning at 7:15, I take the MRT from home to school. From 8:00 a.m. to 2:30 p.m., I have lessons with classmates in the classroom, and after school I sometimes cycle to the sports hall to play badminton.'*",
        hints: [
          "Sentence 1: put Time (**早上七点一刻 / 七点十五**), Starting point (**从家**), and Transport (**坐地铁**) ALL before **去学校**.",
          "Sentence 2: treat **从上午八点到下午两点半** as your Time block before **跟同学一起在教室上课**, and put **骑自行车** BEFORE **去体育馆打羽毛球**!",
        ],
        modelAnswer:
          "每个星期一到星期五，我早上七点一刻从家坐地铁去学校。我从上午八点到下午两点半跟同学一起在教室上课，放学以后有时候骑自行车去体育馆打羽毛球。",
        markScheme: [
          {
            point:
              "Orders Time + 从家 + Transport (坐地铁) BEFORE 去学校 accurately",
            keywords: [
              "坐地铁去学校",
              "从家",
              "七点一刻",
              "七点十五",
              "zuò dìtiě",
              "cóng jiā",
            ],
          },
          {
            point:
              "Places 从…到… time span + 跟同学(一起) + 在教室 BEFORE 上课",
            keywords: [
              "从",
              "到",
              "跟同学",
              "在教室",
              "上课",
              "cóng",
              "dào",
            ],
          },
          {
            point:
              "Places Transport (骑自行车) BEFORE 去体育馆打羽毛球 accurately",
            keywords: [
              "骑自行车去体育馆",
              "体育馆",
              "打羽毛球",
              "qí zìxíngchē",
              "yǔmáoqiú",
            ],
          },
        ],
        commonError:
          "Reversing serial transport verbs (*去学校坐地铁* or *去体育馆骑自行车*) or putting **从八点到两点半** at the end of the clause.",
      },
      {
        id: "sentence-patterns-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "bi-comparisons",
        marks: 4,
        question:
          "**Data-to-Mandarin Comparison Set (4 marks)** — Study this Singapore drink-stall price board:\n- **绿茶** (*green tea*): **$1.50**\n- **甘蔗汁** (*sugarcane juice*): **$2.50**\n- **冰美禄** (*iced Milo*): **$2.50**\n- **芒果冰沙** (*mango smoothie*): **$6.00**\nWrite **four** grammatically flawless Mandarin comparison sentences matching the board:\n1. One **比…得多** sentence (mango smoothie vs green tea)\n2. One **比…一点儿** sentence (sugarcane juice vs green tea)\n3. One **没有…那么…** sentence (green tea vs mango smoothie)\n4. One **跟…一样** sentence (sugarcane juice vs iced Milo)",
        hints: [
          "Double-check every **比** sentence: ZERO **很 / 非常**, and put **得多** / **一点儿** AFTER the adjective (**贵得多**, **贵一点儿**)!",
          "For Sentence 3 put the cheaper drink (**绿茶**) in slot A; for Sentence 4 use **跟…一样贵** (never **比…一样**)!",
        ],
        modelAnswer:
          "1. 芒果冰沙比绿茶贵得多。\n2. 甘蔗汁比绿茶贵一点儿。（或：绿茶比甘蔗汁便宜一点儿。）\n3. 绿茶没有芒果冰沙那么贵。\n4. 甘蔗汁跟冰美禄一样贵。",
        markScheme: [
          {
            point:
              "Accurate 比…得多 comparison (no 很) matching $6.00 vs $1.50",
            keywords: [
              "芒果冰沙",
              "比",
              "绿茶",
              "贵得多",
              "便宜得多",
              "de duō",
            ],
          },
          {
            point:
              "Accurate 比…一点儿 comparison with 一点儿 AFTER adjective matching $2.50 vs $1.50",
            keywords: [
              "甘蔗汁",
              "一点儿",
              "贵一点儿",
              "便宜一点儿",
              "yìdiǎnr",
            ],
          },
          {
            point:
              "Accurate 没有…(那么) + Adj negative comparison matching $1.50 < $6.00",
            keywords: [
              "绿茶",
              "没有",
              "芒果冰沙",
              "那么",
              "méiyǒu",
              "nàme",
            ],
          },
          {
            point:
              "Accurate 跟/和…一样(+贵) equality comparison matching $2.50 = $2.50",
            keywords: ["甘蔗汁", "冰美禄", "一样", "跟", "yíyàng", "gēn"],
          },
        ],
        commonError:
          "Writing *比绿茶很贵*, putting **一点儿** before **贵** (*比绿茶一点儿贵*), or mixing **比** with **一样** (*甘蔗汁比冰美禄一样贵*).",
      },
      {
        id: "sentence-patterns-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "cause-contrast",
        marks: 4,
        question:
          "**IGCSE 0547 Advice Note (4 marks)** — Your pen-pal **大卫** is visiting Singapore for the first time in August and has never experienced tropical weather. Write a **4-sentence Mandarin note (60–80 characters)** giving practical advice. You MUST include:\n1. A climate reason using **因为…，所以…**\n2. A weather contrast using **虽然…，但是 / 可是…**\n3. A conditional tip using **如果 / 要是…，Subject + 就…** (watch **就** placement!)\n4. A practical warning using **要不然** (*otherwise*)",
        hints: [
          "Open with **因为新加坡离赤道很近，所以八月天气很热，也很潮湿。** Then contrast afternoon rain with cooler air afterwards using **虽然…，但是…**.",
          "In your tip, make sure **就** stands AFTER **你** (**如果你出门旅游，就一定要带雨伞**), and close with **要不然会感冒 / 会很不方便**!",
        ],
        modelAnswer:
          "亲爱的大卫：因为新加坡离赤道很近，所以八月天气又热又潮湿。虽然下午常常会突然下大雨，但是雨停以后空气会比下雨以前凉快一点儿。如果你出门旅游，就一定要穿夏天的衣服并带雨伞，要不然淋湿了很容易感冒！",
        markScheme: [
          {
            point:
              "Explains Singapore's hot/humid climate using both halves of 因为…，所以…",
            keywords: [
              "因为",
              "所以",
              "热",
              "潮湿",
              "yīnwèi",
              "suǒyǐ",
            ],
          },
          {
            point:
              "Balances a weather fact and contrast using 虽然…，但是/可是…",
            keywords: [
              "虽然",
              "但是",
              "可是",
              "suīrán",
              "dànshì",
              "kěshì",
            ],
          },
          {
            point:
              "Gives a conditional tip using 如果/要是…，Subject + 就 + Verb with 就 after Subject",
            keywords: [
              "如果",
              "要是",
              "就",
              "你就",
              "rúguǒ",
              "yàoshi",
              "jiù",
            ],
          },
          {
            point: "Adds a logical warning using 要不然",
            keywords: [
              "要不然",
              "yàobùrán",
              "感冒",
              "不方便",
              "淋湿",
            ],
          },
        ],
        commonError:
          "Placing **就** before **你** (*就你一定要带雨伞*), dropping **但是** after **虽然**, or misusing **要不然** as a synonym for **因为**.",
      },
      {
        id: "sentence-patterns-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "addition-simultaneous",
        marks: 4,
        question:
          "**IGCSE 0547 Draft-to-Band-1 Upgrade (4 marks)** — Upgrade this choppy Year 7 diary entry into **3–4 fluent Mandarin sentences (60–85 characters)** describing a Sunday outing with family. Remove EVERY clause-level **和** and showcase:\n- *Choppy draft:* 我星期天去东海岸公园跟家人。我们骑自行车和吃早饭。妈妈喝咖啡和聊天。东海岸公园很干净。东海岸公园风景很美。回家以前，我们买水果。\n1. STPV opening with time, **跟家人一起**, and place\n2. Step-by-step sequence using **先…，然后 / 再… (，最后…)**\n3. Simultaneous moment using **一边…，一边…**\n4. Upgraded description using **不但…，而且…**",
        hints: [
          "Fix the opening first: **星期天早上，我跟家人一起在东海岸公园玩。** Then turn cycling → breakfast → buying fruit into **我们先…，然后…，最后…**.",
          "Convert *妈妈喝咖啡和聊天* into **妈妈一边喝咖啡，一边聊天**, and merge the two park compliments into **东海岸公园不但很干净，而且风景很美**!",
        ],
        modelAnswer:
          "星期天早上，我跟家人一起在东海岸公园玩。我们先在海边骑自行车，然后去小贩中心吃早饭，最后回家以前还在巴刹买了新鲜的水果。吃早饭的时候，妈妈一边喝热咖啡，一边开心地跟爸爸聊天。东海岸公园不但非常干净，而且风景很美！",
        markScheme: [
          {
            point:
              "Rewrites the opening in accurate STPV order with Time + 跟家人一起 + Place",
            keywords: [
              "星期天",
              "跟家人一起",
              "东海岸公园",
              "gēn jiārén yìqǐ",
              "xīngqītiān",
            ],
          },
          {
            point:
              "Replaces verb-linking 和 with a clear sequence using 先…，然后/再… (optional 最后)",
            keywords: [
              "先",
              "然后",
              "再",
              "最后",
              "xiān",
              "ránhòu",
              "zài",
            ],
          },
          {
            point:
              "Uses 一边…，一边… accurately for two active simultaneous actions (drinking coffee + chatting)",
            keywords: ["一边", "咖啡", "聊天", "yìbiān", "liáotiān"],
          },
          {
            point:
              "Upgrades the two park descriptions cleanly with 不但…，而且… (shared subject before 不但)",
            keywords: [
              "不但",
              "而且",
              "干净",
              "美",
              "búdàn",
              "érqiě",
            ],
          },
        ],
        commonError:
          "Leaving clause-level **和** (*骑自行车和吃早饭*), putting **先** before **我们** (*先我们骑自行车*), or putting **不但** before **东海岸公园** when there is only one subject.",
      },
      {
        id: "sentence-patterns-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "combining-clauses",
        marks: 5,
        question:
          "**IGCSE 0547 Extended Essay — Healthy Lifestyle (5 marks)** — Write an **85–120 character Mandarin paragraph** titled **健康的生活 (A Healthy Lifestyle)** for your school's Mandarin showcase. Pace your writing into 4–5 crisp sentences (2–3 clauses each) and weave ALL FIVE frames cleanly:\n1. STPV sentence showing when, with whom, and where you exercise\n2. One **比…得多 / 一点儿** or **没有…那么…** comparison (ZERO **很** with **比**!)\n3. One balanced opinion using **虽然…，但是 / 可是…**\n4. Two benefits stacked with **不但…，而且…**\n5. One personal habit or resolution using **如果 / 要是…，Subject + 就…** or statement **或者**",
        hints: [
          "Plan 4 crisp sentences instead of one long run-on: (1) STPV exercise routine + **或者**, (2) home cooking vs big restaurants (**比…健康得多** / **没有…那么贵**), (3) **虽然…但是…** + **不但…而且…**, (4) **如果…，身体就会…**!",
          "Run the **Clause-End Audit** and **Red-Pen 很 Hunt** before finishing: no dangling time/place at the end, and zero **比 + 很**!",
        ],
        modelAnswer:
          "我觉得健康的生活非常重要。每个星期六早上，我跟好朋友一起在公园跑步或者骑自行车。在家做饭比在大餐厅吃油腻的菜健康得多，而且也没有外面那么贵。虽然每天早睡早起有一点儿不容易，但是多吃蔬菜水果、多做运动不但对身体很好，而且让我上课更有精神。如果我每天都能坚持运动半个小时，我的身体就会越来越健康！",
        markScheme: [
          {
            point:
              "Includes an accurate STPV sentence with Time + Companion (跟…一起) + Place (在…) + exercise verb",
            keywords: [
              "星期",
              "每天",
              "跟",
              "一起",
              "在",
              "跑步",
              "运动",
              "打",
            ],
          },
          {
            point:
              "Includes an accurate 比 (+ 得多/一点儿, no 很) OR 没有…(那么) comparison",
            keywords: [
              "比",
              "没有",
              "得多",
              "一点儿",
              "那么",
              "bǐ",
              "méiyǒu",
            ],
          },
          {
            point:
              "Balances a difficulty and benefit using both halves of 虽然…，但是/可是…",
            keywords: [
              "虽然",
              "但是",
              "可是",
              "suīrán",
              "dànshì",
              "kěshì",
            ],
          },
          {
            point:
              "Stacks two healthy-living benefits accurately with 不但…，而且…",
            keywords: ["不但", "而且", "身体", "健康", "búdàn", "érqiě"],
          },
          {
            point:
              "Uses 如果/要是…，Subject + 就… OR statement 或者 cleanly across well-paced 2–3 clause sentences",
            keywords: [
              "如果",
              "要是",
              "就",
              "或者",
              "rúguǒ",
              "jiù",
              "huòzhě",
            ],
          },
        ],
        commonError:
          "Cramming all five connectors into a single run-on sentence, keeping **很** inside a **比** comparison, or using **还是** instead of **或者** in a statement.",
      },
    ],
  },
];
