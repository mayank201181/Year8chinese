import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "eating-out-p3",
    title: "Practice Paper 3 · Full Dining Dialogue, Reviews & IGCSE Tasks",
    questions: [
      {
        id: "eating-out-p3-q01",
        kind: "short",
        difficulty: "warmup",
        guideRef: "entering-seating",
        question: "Write the Mandarin phrase for **please take a seat / please sit down** (Simplified Hanzi or toned Pinyin).",
        answer: {
          type: "text",
          accept: ["请坐", "qǐng zuò"],
          display: "请坐 (qǐng zuò)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["请座"] },
            feedback: "'Sit down' is an action verb, so use bare **坐** (two people **人人** on **土**), NOT **座**!",
          },
        ],
        hints: ["Combine **请** (*qǐng*, please) + **坐** (*zuò*, sit — verb without **广**!)."],
        solution: ["'Please sit down' is **请坐** (*qǐng zuò*)."],
      },
      {
        id: "eating-out-p3-q02",
        kind: "short",
        difficulty: "warmup",
        guideRef: "ordering-dishes",
        question: "Translate into Mandarin (Hanzi or toned Pinyin): **Bring (I'll have) one glass of iced water.** (Use **来一杯…**).",
        answer: {
          type: "text",
          accept: [
            "来一杯冰水",
            "请来一杯冰水",
            "请给我来一杯冰水",
            "我要一杯冰水",
            "lái yī bēi bīngshuǐ",
            "wǒ yào yī bēi bīngshuǐ",
          ],
          display: "来一杯冰水 (lái yī bēi bīngshuǐ)",
        },
        hints: ["Combine **来一杯** (*lái yī bēi*) + **冰水** (*bīngshuǐ*, iced water)."],
        solution: ["**来一杯冰水** (*lái yī bēi bīngshuǐ*)."],
      },
      {
        id: "eating-out-p3-q03",
        kind: "short",
        difficulty: "warmup",
        guideRef: "five-flavours",
        question: "Write the Mandarin adjective meaning **sweet and sour** (2 characters — Simplified Hanzi or toned Pinyin).",
        answer: {
          type: "text",
          accept: ["酸甜", "suāntián"],
          display: "酸甜 (suāntián)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["甜酸", "tiánsuān"] },
            feedback: "Mandarin reverses the English order: put **酸** (*suān*, sour) BEFORE **甜** (*tián*, sweet) → **酸甜**!",
          },
        ],
        hints: ["Remember Mandarin says 'sour-sweet': **酸** first, **甜** second!"],
        solution: ["'Sweet and sour' in Mandarin is **酸甜** (*suāntián*)."],
      },
      {
        id: "eating-out-p3-q04",
        kind: "short",
        difficulty: "warmup",
        guideRef: "paying-the-bill",
        question: "What does **外卖** (*wàimài*) mean in English?",
        answer: {
          type: "text",
          accept: [
            "food delivery",
            "takeaway",
            "delivery",
            "takeout",
            "takeaway food",
          ],
          display: "food delivery / takeaway",
        },
        hints: ["Used in **点外卖** when ordering food to your home via an app!"],
        solution: ["**外卖** (*wàimài*) means **food delivery / takeaway**."],
      },
      {
        id: "eating-out-p3-q05",
        kind: "short",
        difficulty: "core",
        guideRef: "entering-seating",
        question: "Translate into Mandarin (Hanzi or toned Pinyin): **Excuse me, how many people (in your party)?** (Use polite **几位**).",
        answer: {
          type: "text",
          accept: [
            "请问几位",
            "请问你们有几位",
            "请问有几位",
            "Qǐngwèn jǐ wèi",
            "Qǐngwèn nǐmen yǒu jǐ wèi",
          ],
          display: "请问几位？ (Qǐngwèn jǐ wèi?)",
        },
        hints: [
          "Start politely with **请问** (*qǐngwèn*).",
          "Add **几位** (*jǐ wèi*, how many guests).",
        ],
        solution: ["**请问几位？** (*Qǐngwèn jǐ wèi?*)"],
      },
      {
        id: "eating-out-p3-q06",
        kind: "short",
        difficulty: "core",
        guideRef: "ordering-dishes",
        question: "Translate into Mandarin (Hanzi or toned Pinyin): **Would you like anything else?**",
        answer: {
          type: "text",
          accept: [
            "还要别的吗",
            "您还要别的吗",
            "你们还要别的吗",
            "请问还要别的吗",
            "还需要别的吗",
            "Hái yào bié de ma",
            "Nín hái yào bié de ma",
          ],
          display: "还要别的吗？ (Hái yào bié de ma?)",
        },
        hints: [
          "'Still want' = **还要** (*hái yào*).",
          "'Other things?' = **别的吗？** (*bié de ma?*).",
        ],
        solution: ["**还要别的吗？** (*Hái yào bié de ma?*)"],
      },
      {
        id: "eating-out-p3-q07",
        kind: "short",
        difficulty: "core",
        guideRef: "five-flavours",
        question: "Write the two-character Mandarin adjective meaning **light / mild in flavour** (not oily, heavy or salty; Hanzi or toned Pinyin).",
        answer: {
          type: "text",
          accept: ["清淡", "qīngdàn"],
          display: "清淡 (qīngdàn)",
        },
        hints: [
          "Both characters start with the three-dot water radical **氵**!",
          "Pronounced *qīngdàn* (1st tone + 4th tone).",
        ],
        solution: ["'Light / mild in flavour' is **清淡** (*qīngdàn*)."],
      },
      {
        id: "eating-out-p3-q08",
        kind: "short",
        difficulty: "core",
        guideRef: "paying-the-bill",
        question: "Translate into Mandarin (Hanzi or toned Pinyin): **Can we scan the QR code to order?** (Use **可以**, **扫码**, and **点菜**).",
        answer: {
          type: "text",
          accept: [
            "我们可以扫码点菜吗",
            "请问我们可以扫码点菜吗",
            "可以扫码点菜吗",
            "请问可以扫码点菜吗",
            "Wǒmen kěyǐ sǎomǎ diǎncài ma",
            "Qǐngwèn wǒmen kěyǐ sǎomǎ diǎncài ma",
            "Kěyǐ sǎomǎ diǎncài ma",
          ],
          display: "我们可以扫码点菜吗？ (Wǒmen kěyǐ sǎomǎ diǎncài ma?)",
        },
        hints: [
          "Serial verb order: first **扫码** (scan QR code), then **点菜** (order dishes)!",
          "Wrap with **(我们)可以……吗？**",
        ],
        solution: ["**我们可以扫码点菜吗？** (*Wǒmen kěyǐ sǎomǎ diǎncài ma?*)"],
      },
      {
        id: "eating-out-p3-q09",
        kind: "short",
        difficulty: "core",
        guideRef: "restaurant-review",
        question: "Write the two-character Mandarin verb meaning **to recommend** (Simplified Hanzi or toned Pinyin).",
        answer: {
          type: "text",
          accept: ["推荐", "tuījiàn"],
          display: "推荐 (tuījiàn)",
        },
        hints: [
          "Used in **我向大家推荐这家餐厅** ('I recommend this restaurant to everyone').",
          "Pronounced *tuījiàn* (1st tone + 4th tone).",
        ],
        solution: ["'To recommend' is **推荐** (*tuījiàn*)."],
      },
      {
        id: "eating-out-p3-q10",
        kind: "short",
        difficulty: "challenge",
        guideRef: "paying-the-bill",
        question: "Read the receipt at a Shanghai noodle house:\n**三碗牛肉面（每碗16元）· 两盘炒青菜（每盘12元）· 三瓶酸奶（每瓶6元）**\nWhat is the total bill in **元**? Write a single number.",
        answer: {
          type: "number",
          value: 90,
          display: "90 元",
        },
        traps: [
          {
            spec: { type: "number", value: 34 },
            feedback: "Multiply each item's unit price by its Chinese quantity (**三碗** = 3, **两盘** = 2, **三瓶** = 3)!",
          },
        ],
        hints: [
          "Work out each subtotal: (3 × 16) + (2 × 12) + (3 × 6).",
          "48 + 24 + 18 = ?",
        ],
        solution: [
          "Noodles: 3 × 16 = 48元; greens: 2 × 12 = 24元; yoghurt drinks: 3 × 6 = 18元.",
          "Total = 48 + 24 + 18 = **90** 元.",
        ],
      },
      {
        id: "eating-out-p3-q11",
        kind: "short",
        difficulty: "challenge",
        guideRef: "five-flavours",
        question: "Read the waiter's note for Table 6:\n**「六号桌：四位客人。一碗牛肉面（不要香菜，微辣），一盘西红柿炒鸡蛋（少放糖），一条清蒸鱼，两杯热绿茶。」**\nWhich ingredient did the guest ask to **leave out completely** from the beef noodles? Answer in **English**.",
        answer: {
          type: "text",
          accept: ["coriander", "cilantro", "chinese parsley", "fresh coriander", "fresh cilantro"],
          display: "coriander / cilantro (香菜)",
        },
        hints: [
          "Look inside the brackets right after **一碗牛肉面**.",
          "**微辣** means mildly spicy, while **不要香菜** asks to omit which herb?",
        ],
        solution: [
          "**不要香菜** means 'no **coriander / cilantro**' in the beef noodles.",
        ],
      },
      {
        id: "eating-out-p3-q12",
        kind: "short",
        difficulty: "challenge",
        guideRef: "restaurant-review",
        question: "Translate into Mandarin (Hanzi or toned Pinyin): **The chicken rice here is both cheap and delicious!** (Use **这里的鸡饭** and **又…又…**; put **便宜** first).",
        answer: {
          type: "text",
          accept: [
            "这里的鸡饭又便宜又好吃",
            "Zhèlǐ de jīfàn yòu piányi yòu hǎochī",
          ],
          display: "这里的鸡饭又便宜又好吃！",
        },
        traps: [
          {
            spec: { type: "text", accept: ["这里的鸡饭又便宜又好喝"] },
            feedback: "**鸡饭** is solid food, so use **好吃** (*hǎochī*), not **好喝**!",
          },
        ],
        hints: [
          "Start with **这里的鸡饭** ('the chicken rice here').",
          "Use **又便宜又好吃** (twin adjectives with **又…又…**, no **是**!).",
        ],
        solution: ["**这里的鸡饭** + **又便宜又好吃** → **这里的鸡饭又便宜又好吃！**"],
      },
      {
        id: "eating-out-p3-q13",
        kind: "written",
        difficulty: "core",
        guideRef: "entering-seating",
        marks: 4,
        question:
          "**IGCSE 0547 Roleplay Task — At an Orchard Road Food Court (食阁) (4 marks)**\nYour cousin from Shanghai is visiting Singapore for the first time and you take her to a **小贩中心** or **食阁**. Write 4–5 Mandarin sentences explaining to her:\n1. Where you are taking her to eat lunch today;\n2. Why you have to find a **座位** and **排队** first;\n3. Two local dishes and drinks you want to order (**我要 / 来…**) and how they taste;\n4. How people pay at the stall (**现金 / 扫码**).",
        modelAnswer:
          "今天中午我带你去牛车水的小贩中心吃午饭！因为中午人很多，我们先找一个干净的座位，再去摊位排队点菜。我想给你点一盘海南鸡饭和一杯冰甘蔗汁，鸡饭很香、很好吃，甘蔗汁甜甜的、很好喝！这里付钱很方便，可以用现金，也可以用手机扫码。",
        markScheme: [
          {
            point: "Names a Singapore dining venue (小贩中心 / 食阁) in accurate STPV order.",
            keywords: ["小贩中心", "食阁", "午饭", "午餐"],
          },
          {
            point: "Explains finding a seat (座位 — with 广!) and queueing (排队).",
            keywords: ["座位", "排队"],
          },
          {
            point: "Recommends/orders food and drink with accurate taste words (香, 甜, 好吃, 好喝).",
            keywords: ["鸡饭", "面", "汁", "茶", "香", "甜", "好吃", "好喝"],
          },
          {
            point: "Explains payment options clearly (现金 / 扫码 / 手机支付).",
            keywords: ["现金", "扫码", "手机", "付钱"],
          },
        ],
        commonError:
          "Writing *坐位* instead of **座位**, or forgetting **好喝** for the drink.",
        hints: [
          "Spell **座位** with **广** on top of **座**!",
          "Contrast **鸡饭很好吃** with **果汁很好喝**.",
        ],
      },
      {
        id: "eating-out-p3-q14",
        kind: "written",
        difficulty: "challenge",
        guideRef: "restaurant-review",
        marks: 5,
        question:
          "**IGCSE 0547 Extended Comparison Essay — 80–140 Characters (5 marks)**\nYour Mandarin class is debating **《在家吃饭好，还是出去吃饭好？》** (*Is it better to eat at home or eat out?*). Write a balanced piece in Mandarin covering:\n- Why you sometimes enjoy **出去吃饭** at a **餐厅** or **小贩中心** (variety, lively atmosphere **热闹**, delicious **特色菜**);\n- Two drawbacks of eating out too often (e.g. queueing **排队**, **贵**, or food being too **油腻 / 太咸**);\n- Your overall opinion and how often your family eats out.",
        modelAnswer:
          "我觉得在家吃饭和出去吃饭各有好处。周末我喜欢跟家人一起出去吃饭，因为餐厅和小贩中心很热闹，还可以吃到北京烤鸭、小笼包等各种美味的特色菜。虽然出去吃饭很方便，但是有时候人太多要排队，而且有些饭馆的菜太油腻、太咸，价格也比较贵。妈妈在家做的饭更清淡、更有营养。所以我们平时在家吃晚饭，每个星期六才出去吃一次！",
        markScheme: [
          {
            point: "Explains advantages of 出去吃饭 (热闹, 方便, 特色菜, 美味/好吃).",
            keywords: ["出去吃饭", "餐厅", "饭馆", "小贩中心", "热闹", "方便", "特色菜"],
          },
          {
            point: "Explains drawbacks of eating out (排队, 贵, 油腻, 咸).",
            keywords: ["排队", "贵", "油腻", "咸"],
          },
          {
            point: "Contrasts with home-cooked food using 清淡 / 健康 / 有营养.",
            keywords: ["在家", "清淡", "健康", "营养"],
          },
          {
            point: "Uses paired connectors and comparisons accurately (虽然…但是…, 而且, 更/比).",
            keywords: ["虽然", "但是", "而且", "因为"],
          },
          {
            point: "States personal conclusion and frequency (平时, 周末, 一个星期一次).",
            keywords: ["觉得", "平时", "周末", "星期", "一次"],
          },
        ],
        commonError:
          "Using **很** inside a **比** comparison (*在家吃饭比出去吃饭很健康* ✗ → **更健康 / 健康得多** ✓).",
        hints: [
          "Give BOTH pros and cons using **虽然……但是……** and **而且**!",
          "Finish with a clear routine sentence showing how your family balances both.",
        ],
      },
    ],
  },
  {
    id: "eating-out-p4",
    title: "Practice Paper 4 · Written Dialogues, Kitchen Requests & Extended Reviews",
    questions: [
      {
        id: "eating-out-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "entering-seating",
        marks: 2,
        question:
          "**Explain & Give Examples (2 marks)**\n1. Explain the difference in meaning and character structure between **请坐** (*qǐng zuò*) and **座位** (*zuòwèi*).\n2. Explain why Mandarin counts restaurants with **家** (*jiā*) instead of **个** (*gè*), giving one accurate Mandarin example.",
        modelAnswer:
          "1. **请坐** (*qǐng zuò*, 'please sit down') uses bare **坐** (two people 人人 on the ground 土), which is the action verb 'to sit'; adding the shelter/roof radical **广** on top creates **座**, the noun 'seat' in **座位** (*zuòwèi*).\n2. Restaurants, cafés, and shops take the establishment classifier **家** (*jiā*) — for example **一家饭馆** or **一家中餐馆** — because historically in China inns, teahouses and restaurants were family-run establishments operating in a household courtyard.",
        markScheme: [
          {
            point: "Distinguishes verb 坐 (to sit, 请坐) from noun 座 with roof radical 广 (seat, 座位).",
            keywords: ["坐", "座", "请坐", "座位", "广", "verb", "noun", "sit", "seat", "zuò", "zuòwèi"],
          },
          {
            point: "Explains establishment classifier 家 (historical family-run courtyard) with an accurate example (e.g. 一家饭馆 / 一家餐厅).",
            keywords: ["家", "jiā", "一家", "饭馆", "餐厅", "中餐馆", "西餐厅", "family", "courtyard", "establishment"],
          },
        ],
        commonError:
          "Writing *坐位* for 'seat' or *请座* for 'please sit', or using generic *一个饭馆* instead of **一家饭馆**.",
        hints: [
          "Think of **广** as the restaurant roof over a physical seat (**座位**) vs the bare action verb (**请坐**).",
          "Recall *Why it works* from Section 1: what did **一家饭馆** literally refer to in historical China?",
        ],
      },
      {
        id: "eating-out-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "five-flavours",
        marks: 2,
        question:
          "**Spot & Correct the Flavour Trap (2 marks)**\nA classmate writes this sentence about lunch:\n*「这碗西红柿鸡蛋汤真好吃，那盘酸甜鱼很好喝！」*\n1. Explain the exact Mandarin rule that makes BOTH halves wrong.\n2. Rewrite the entire sentence accurately in Mandarin (Simplified Hanzi or toned Pinyin).",
        modelAnswer:
          "1. In Mandarin, solid dishes take **好吃** (*hǎochī*, from **吃**, to eat), whereas ALL drinks AND soups (**汤**) MUST take **好喝** (*hǎohē*, from **喝**, to drink — **喝汤**).\n2. **这碗西红柿鸡蛋汤真好喝，那盘酸甜鱼很好吃！** (*Zhè wǎn xīhóngshì jīdàn tāng zhēn hǎohē, nà pán suāntián yú hěn hǎochī!*)",
        markScheme: [
          {
            point: "States the 好吃 (solid food / 吃) vs 好喝 (drinks and soup 汤 / 喝) rule clearly.",
            keywords: ["好吃", "好喝", "hǎochī", "hǎohē", "soup", "solid", "汤", "喝", "吃"],
          },
          {
            point: "Rewrites the full sentence accurately with 汤 + 好喝 and 酸甜鱼 + 好吃.",
            keywords: ["西红柿鸡蛋汤", "好喝", "酸甜鱼", "好吃", "hǎohē", "hǎochī", "suāntián"],
          },
        ],
        commonError:
          "Fixing only the fish while leaving *西红柿鸡蛋汤真好吃* unchanged because English says 'eat soup'.",
        hints: [
          "Check the verb you use to consume **汤** (soup) vs **鱼** (fish) in Mandarin!",
          "Swap **好吃** and **好喝** so each matches its dish accurately.",
        ],
      },
      {
        id: "eating-out-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "entering-seating",
        marks: 3,
        question:
          "**Doorway Seating Dialogue (3 marks)**\nWrite a polite **3-line Mandarin dialogue** at the entrance of a Chinese restaurant (**中餐馆**) between a server (**服务员**) and a customer (**客人**):\n1. The server welcomes the guests and politely asks how many people are in the party;\n2. The customer says there are **five people** (polite) and asks if there is a **seat by the window**;\n3. The server says yes, invites them to **sit down over here**, and hands over the **menu**.",
        modelAnswer:
          "服务员：欢迎光临！请问你们有几位？\n客人：我们有五位。请问靠窗户有座位吗？\n服务员：有，这边请坐！这是菜单。",
        markScheme: [
          {
            point: "Server greets with 欢迎光临 and politely asks party size using 请问几位 / 请问你们有几位.",
            keywords: ["欢迎光临", "请问", "几位", "huānyíng guānglín", "qǐngwèn", "jǐ wèi"],
          },
          {
            point: "Customer states five people politely (五位 / 五个人) and asks for a window seat (靠窗户有座位吗 with 座!).",
            keywords: ["五位", "五个人", "靠窗户", "座位", "wǔ wèi", "zuòwèi", "chuānghu"],
          },
          {
            point: "Server invites them to sit (这边请坐 with 坐!) and presents the menu (菜单).",
            keywords: ["请坐", "这边", "菜单", "qǐng zuò", "càidān"],
          },
        ],
        commonError:
          "Using blunt *几个？* instead of polite **几位？**, or swapping the characters **座** (*座位*) and **坐** (*请坐*).",
        hints: [
          "Start the waiter's greeting with **欢迎光临！请问……** using the polite guest classifier **位**.",
          "Double-check your characters: window **seat** = **靠窗户的座位** (with **广**), please **sit** = **请坐** (without **广**).",
        ],
      },
      {
        id: "eating-out-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "ordering-dishes",
        marks: 3,
        question:
          "**Grammar Error Clinic — Restaurant Orders & Queueing (3 marks)**\nEach Mandarin sentence below contains a classic exam mistake. Rewrite ALL THREE sentences accurately and briefly state the rule behind each fix:\n1. *我想点菜一只北京烤鸭。*\n2. *请给我来二碗牛肉面和二杯冰绿茶。*\n3. *我们排队了三十分钟在餐厅门口。*",
        modelAnswer:
          "1. **我想点一只北京烤鸭。** — **点菜** is a separable verb-object compound (**离合词**), so drop **菜** whenever a specific dish follows **点**.\n2. **请给我来两碗牛肉面和两杯冰绿茶。** — Always use **两** (*liǎng*), never **二** (*èr*), directly before measure words like **碗** and **杯**.\n3. **我们在餐厅门口排了三十分钟的队。** — Follow STPV by putting place (**在餐厅门口**) BEFORE the verb, and split separable **排队** so the duration (**三十分钟**) sits between **排了** and **队**.",
        markScheme: [
          {
            point: "Fixes Sentence 1 to 我想点一只北京烤鸭 and notes dropping 菜 from separable 点菜 before a specific dish.",
            keywords: ["我想点", "烤鸭", "点菜", "drop", "separable", "离合词", "object", "diǎn"],
          },
          {
            point: "Fixes Sentence 2 to 两碗牛肉面和两杯冰绿茶 and explains 两 (not 二) before measure words.",
            keywords: ["两碗", "两杯", "两", "liǎng", "measure", "classifier"],
          },
          {
            point: "Fixes Sentence 3 to 我们在餐厅门口排了三十分钟的队 (STPV place before verb + splitting 排队 for duration).",
            keywords: ["在餐厅门口", "排了", "队", "stpv", "place", "duration", "páiduì"],
          },
        ],
        commonError:
          "Moving **在餐厅门口** to the front in Sentence 3 but forgetting to split **排队** (*在餐厅门口排队了三十分钟* ✗).",
        hints: [
          "Sentence 1 tests **点菜** (*líhécí*): what happens to **菜** once **一只北京烤鸭** appears?",
          "Sentence 2 tests the number 'two' right in front of classifiers **碗** and **杯**.",
          "Sentence 3 hides TWO traps: **STPV** word order AND putting duration inside **排队**!",
        ],
      },
      {
        id: "eating-out-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "ordering-dishes",
        marks: 3,
        question:
          "**Ordering, Adding a Round & Closing Smoothly (3 marks)**\nYou are eating at a busy Chinese noodle restaurant with two classmates. Write **three natural Mandarin lines** to the server:\n1. Use **来** to order **one bowl of beef noodles**, **one plate of stir-fried greens**, and **three glasses of iced water**;\n2. Ten minutes later, ask for **one more plate of dumplings** using **再来**;\n3. When the server asks **「还要别的吗？」**, politely close the order.",
        modelAnswer:
          "1. 服务员，请给我们来一碗牛肉面、一盘炒青菜和三杯冰水！\n2. 服务员，饺子太好吃了，请再来一盘饺子！\n3. 够了，谢谢，就这些吧！",
        markScheme: [
          {
            point: "Uses 来 with exact classifiers for all three items (一碗牛肉面, 一盘炒青菜, 三杯冰水).",
            keywords: ["来", "一碗", "牛肉面", "一盘", "炒青菜", "三杯", "冰水", "lái", "wǎn", "pán", "bēi"],
          },
          {
            point: "Uses 再来 + 一盘饺子 idiomatically to request another plate of dumplings.",
            keywords: ["再来", "一盘", "饺子", "zài lái", "jiǎozi"],
          },
          {
            point: "Closes the order politely with 够了，谢谢 (optionally adding 就这些吧).",
            keywords: ["够了", "谢谢", "就这些", "gòu le", "xièxie"],
          },
        ],
        commonError:
          "Using generic **个** instead of **碗 / 盘 / 杯**, or accidentally writing *点菜一碗牛肉面*.",
        hints: [
          "Match every container carefully: bowl = **碗**, plate = **盘**, glass = **杯**.",
          "Remember **再来…** (*zài lái…*) for 'bring one more…' and **够了，谢谢！** to finish ordering.",
        ],
      },
      {
        id: "eating-out-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "five-flavours",
        marks: 4,
        question:
          "**Dietary Safety & Kitchen Customisation Note (4 marks)**\nBefore the kitchen begins cooking your family's meal, write **four polite Mandarin sentences** for the waiter covering ALL four requirements:\n1. Inform the waiter that your younger sister is **allergic to seafood** and ask whether the dumplings contain seafood;\n2. Ask the chef to put **less salt and less oil** in the stir-fried greens;\n3. Request that the beef noodles be **not too spicy** and have **no coriander**;\n4. Order a glass of pearl milk tea (**珍珠奶茶**) with **less sugar and no ice**.",
        modelAnswer:
          "1. 服务员，我妹妹对海鲜过敏，请问饺子里有海鲜吗？\n2. 炒青菜请少放盐，少放油。\n3. 牛肉面请不要太辣，也不要放香菜。\n4. 请再给我来一杯珍珠奶茶，少糖、不加冰。",
        markScheme: [
          {
            point: "Uses 对海鲜过敏 accurately and asks whether dumplings contain seafood (饺子里有海鲜吗).",
            keywords: ["对海鲜过敏", "海鲜", "过敏", "有海鲜吗", "hǎixiān", "guòmǐn"],
          },
          {
            point: "Uses 少放盐 and 少放油 with 少 correctly placed BEFORE 放.",
            keywords: ["少放盐", "少放油", "少放", "shǎo fàng", "yán", "yóu"],
          },
          {
            point: "Requests 不要太辣 and 不要放香菜 (or 不要香菜) for the beef noodles.",
            keywords: ["不要太辣", "香菜", "不要放", "牛肉面", "bù yào tài là", "xiāngcài"],
          },
          {
            point: "Orders 珍珠奶茶 with 少糖 and 不加冰 (or 去冰 / 走冰).",
            keywords: ["珍珠奶茶", "奶茶", "少糖", "不加冰", "去冰", "shǎotáng", "bù jiā bīng"],
          },
        ],
        commonError:
          "Omitting **对** in *我妹妹过敏海鲜*, writing *放少盐* instead of **少放盐**, or forgetting **不要(放)** before **香菜**.",
        hints: [
          "Anchor the allergy pattern with **对**: **Subject + 对 + 海鲜 + 过敏**, then ask **……里有海鲜吗？**",
          "Put **少** right BEFORE **放** (**少放盐、少放油**), never *放少盐*!",
          "Check your drink modifiers: **少糖** (less sugar) + **不加冰** (no ice).",
        ],
      },
      {
        id: "eating-out-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "paying-the-bill",
        marks: 4,
        question:
          "**Settling the Bill, Checking Change & Packing Leftovers (4 marks)**\nAt a Beijing restaurant, your dishes cost **74元** and drinks cost **14元** (**88元** in total), and your family cannot finish the roast duck. Write a **4-line Mandarin dialogue** covering:\n1. You calling the waiter to pay the bill and asking how much it is altogether;\n2. You asking whether you should pay by **card OR mobile payment** (use **还是**);\n3. The waiter replying politely that they **only accept cash**, stating the total (**88元**), and giving the exact change (**找您…**) after you pay with **100元**;\n4. You explaining you cannot finish and asking the waiter to **pack up the roast duck** (**打包**).",
        modelAnswer:
          "客人：服务员，买单！请问一共多少钱？\n客人：请问我们刷卡还是用手机支付？\n服务员：不好意思，我们只收现金。一共八十八块，您给我一百块，找您十二块。\n客人：谢谢！烤鸭我们吃不完，请帮我们把剩下的烤鸭打包。",
        markScheme: [
          {
            point: "Calls to settle the bill (服务员，买单 / 结账) and asks the total (请问一共多少钱).",
            keywords: ["买单", "结账", "一共多少钱", "mǎidān", "jiézhàng", "yīgòng"],
          },
          {
            point: "Uses 还是 accurately to ask about card vs mobile payment (刷卡还是用手机支付).",
            keywords: ["刷卡", "还是", "手机支付", "扫码", "shuākǎ", "háishi", "shǒujī"],
          },
          {
            point: "Waiter states 只收现金, total 八十八块 (88元), and exact change 找您十二块 (12元 = 100 − 88).",
            keywords: ["只收现金", "现金", "八十八", "88", "找您", "十二", "12", "zhǎo"],
          },
          {
            point: "Explains 吃不完 and politely asks to pack the roast duck using 打包 (optionally with 把).",
            keywords: ["打包", "烤鸭", "吃不完", "剩下", "dǎbāo", "kǎoyā"],
          },
        ],
        commonError:
          "Using *或者……吗* instead of **还是**, miscalculating 100 − 88 as 22元, or writing **外卖** instead of **打包**.",
        hints: [
          "For an either-or question ('card or mobile pay?'), use **还是** (*háishi*) with NO **吗** at the end!",
          "Check the change carefully: 74 + 14 = 88元, and 100 − 88 = 12元 (**找您十二块**).",
          "Packing leftovers at the restaurant uses **打包** (*dǎbāo*), NOT **外卖**!",
        ],
      },
      {
        id: "eating-out-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "paying-the-bill",
        marks: 4,
        question:
          "**Rainy-Day Delivery Message to a Penpal — 90–120 Characters (4 marks)**\nIt is pouring with rain (**下大雨**) on Friday evening, so instead of walking to the **小贩中心** to **打包**, your family orders **外卖** on a phone app. Write a Mandarin message to your penpal in Beijing including:\n1. Why you chose to **点外卖** at home tonight instead of going out;\n2. Two dishes and two drinks your family ordered, using exact classifiers;\n3. How much the order cost altogether (**一共…**) and how your parent paid (**手机支付 / 扫码 / 刷卡**);\n4. One advantage AND one disadvantage of ordering **外卖** using **虽然…但是…**.",
        modelAnswer:
          "今天星期五晚上外面下大雨，所以我们不想去小贩中心排队打包，就在家点外卖了！我们点了两份海南鸡饭、一盘炒青菜和两杯冰柠檬茶，一共花了二十四新币，爸爸用手机支付付了钱。虽然点外卖非常方便，不用出门排队，但是要付配送费，而且菜送到家的时候没有在餐厅吃那么新鲜热乎。",
        markScheme: [
          {
            point: "Explains choosing 点外卖 because of heavy rain (下大雨) rather than going out / 打包.",
            keywords: ["下大雨", "下雨", "点外卖", "外卖", "在家", "小贩中心", "wàimài"],
          },
          {
            point: "Lists two dishes and two drinks with accurate classifiers (份, 盘, 碗, 杯, 瓶).",
            keywords: ["份", "盘", "碗", "杯", "瓶", "鸡饭", "面", "青菜", "茶", "水", "汁"],
          },
          {
            point: "States total price (一共 / 花了) and a digital payment method (手机支付 / 扫码 / 刷卡).",
            keywords: ["一共", "花", "新币", "块", "元", "手机支付", "扫码", "刷卡", "shǒujī"],
          },
          {
            point: "Balances one pro (e.g. 方便 / 不用排队) and one con (e.g. 配送费 / 贵 / 凉 / 不新鲜) using 虽然…但是….",
            keywords: ["虽然", "但是", "方便", "排队", "贵", "配送费", "新鲜", "凉", "suīrán", "dànshì"],
          },
        ],
        commonError:
          "Confusing **打包** (collecting food in person) with **外卖** (app delivery), or writing *虽然……而且……* instead of **虽然……但是……**.",
        hints: [
          "Open with **今天晚上外面下大雨，所以我们在家点外卖** to show clear cause and effect.",
          "Check every dish/drink has a real classifier (**两份…**, **一盘…**, **两杯…**).",
          "Close with a clean contrast: **虽然点外卖很方便，但是……**",
        ],
      },
      {
        id: "eating-out-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "restaurant-review",
        marks: 5,
        question:
          "**IGCSE 0547 Constructive 1-Star Restaurant Review — 120–160 Characters (5 marks)**\nNot every restaurant visit is five stars! Write a polite, realistic Mandarin review describing a **disappointing meal** at a newly opened restaurant last weekend. Include:\n- **When**, **where**, and **with whom** you went (accurate STPV order + **一家**);\n- How long you had to **queue** (splitting separable **排队**!) and one criticism of the **环境** (e.g. dirty or noisy);\n- Two dishes/soups you ordered and **two negative taste criticisms** (e.g. **太咸 / 太油腻 / 太辣 / 不新鲜** — remember **不好喝** for soup!);\n- One comment on the **service** (**服务**) or **price** (**贵**);\n- A balanced closing verdict using **虽然…但是…** and **对…不满意**, saying whether you will return.",
        modelAnswer:
          "上个星期六晚上，我跟家人一起去商场新开的一家饭馆吃晚饭。我们在门口排了四十分钟的队才有座位，而且里面的环境又吵又不够干净。我们点了一盘炒虾和一碗酸辣汤，可是炒虾太油腻，酸辣汤也太咸了，一点儿也不好喝！另外，服务员上菜非常慢，这顿饭却花了一百多新币，实在太贵了。虽然餐厅的位置很方便，但是我对这里的菜和服务都很不满意，下次不会再去了。",
        markScheme: [
          {
            point: "Opens in accurate STPV order with establishment classifier 一家 (e.g. 上个星期六…去一家饭馆/餐厅).",
            keywords: ["星期", "周末", "一起", "一家", "饭馆", "餐厅", "yī jiā"],
          },
          {
            point: "Describes queueing with separable 排队 split for duration (排了…分钟的队) and critiques 环境 (吵 / 脏 / 不干净).",
            keywords: ["排了", "队", "环境", "吵", "脏", "干净", "huánjìng"],
          },
          {
            point: "Gives at least two accurate negative flavour comments (太咸 / 太油腻 / 太辣 / 苦 / 不新鲜 / 不好吃 / 汤不好喝).",
            keywords: ["咸", "油腻", "辣", "苦", "新鲜", "不好吃", "不好喝", "xián", "yóunì"],
          },
          {
            point: "Critiques service (上菜慢 / 服务不好 / 不热情 / 忘了) and/or price (贵 / 太贵).",
            keywords: ["服务", "慢", "贵", "热情", "忘", "fúwù", "guì"],
          },
          {
            point: "Concludes using 虽然…但是…, 对…不满意, and whether they will return/recommend.",
            keywords: ["虽然", "但是", "不满意", "满意", "推荐", "不会再去", "下次", "mǎnyì"],
          },
        ],
        commonError:
          "Writing *排队了四十分钟* without splitting **排队**, or calling salty soup *不好吃* instead of **不好喝**.",
        hints: [
          "Put time and companion BEFORE the verb (**上个星期六晚上，我跟家人一起去一家……**).",
          "Split **排队** for duration: **排了四十分钟的队** — and remember soup is **不好喝**, never *不好吃*!",
          "End politely with **虽然……，但是我对这家餐厅很不满意，不推荐大家去 / 下次不会再去了**.",
        ],
      },
      {
        id: "eating-out-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "restaurant-review",
        marks: 5,
        question:
          "**IGCSE 0547 Guided Recommendation — Comparing Two Venues (130–180 Characters, 5 marks)**\nYour exchange student friend from Beijing asks whether to have dinner tonight at an **Orchard Road food court (食阁)** or a **seafood restaurant at East Coast Park (东海岸公园海鲜餐厅)**. Write a Mandarin reply comparing BOTH places:\n1. Introduce both options clearly using **乌节路的食阁** and **东海岸公园的一家海鲜餐厅**;\n2. Praise the **食阁** using **又…又…** (e.g. **又便宜又好吃**) and name one dish + drink with accurate **好吃 / 好喝**;\n3. Praise the **海鲜餐厅** using **不但…而且…** with **TWO DIFFERENT SUBJECTS** (remember where **不但** must stand!);\n4. Compare the two venues' prices or atmospheres using **比** (WITHOUT using **很** before the adjective!);\n5. Give a clear final recommendation (**我向你推荐…**) and explain why your friend will be **满意**.",
        modelAnswer:
          "如果你想在新加坡吃晚饭，乌节路的食阁和东海岸公园的一家海鲜餐厅都很不错！乌节路的食阁非常热闹，那里的海南鸡饭又便宜又好吃，冰甘蔗汁也很好喝。东海岸公园的海鲜餐厅更适合慢慢聊天：不但那里的清蒸鱼和炒虾非常新鲜、清淡，而且服务员也非常热情，环境又大又干净！虽然海鲜餐厅比食阁贵得多，但是因为你第一次来新加坡看海，我向你推荐去东海岸公园的海鲜餐厅，你一定会对这顿晚饭非常满意！",
        markScheme: [
          {
            point: "Introduces both venues accurately (乌节路的食阁 and 东海岸公园的一家海鲜餐厅).",
            keywords: ["食阁", "乌节路", "海鲜餐厅", "东海岸", "一家", "shígé"],
          },
          {
            point: "Uses 又…又… accurately (no 是 / 和) and pairs solid food with 好吃 and drink with 好喝.",
            keywords: ["又", "便宜", "好吃", "好喝", "方便", "热闹", "hǎochī", "hǎohē"],
          },
          {
            point: "Uses 不但 + Subject 1 …，而且 + Subject 2 … accurately (不但 placed BEFORE Subject 1).",
            keywords: ["不但", "而且", "新鲜", "清淡", "服务员", "环境", "热情", "bùdàn", "érqiě"],
          },
          {
            point: "Makes a grammatically accurate 比 comparison without 很 (e.g. 比…贵得多 / 比…更便宜 / 比…更安静).",
            keywords: ["比", "贵得多", "便宜得多", "更便宜", "更贵", "更安静", "更热闹", "更", "bǐ"],
          },
          {
            point: "Gives a clear recommendation using 推荐 (or 向你推荐) and 满意.",
            keywords: ["推荐", "满意", "tuījiàn", "mǎnyì"],
          },
        ],
        commonError:
          "Writing *海鲜餐厅比食阁很贵* (never put **很** inside a **比** comparison — use **贵得多 / 更贵**!), or putting Subject 1 before **不但** when Clause 2 introduces a different subject.",
        hints: [
          "For two DIFFERENT subjects (*the seafood* vs *the servers*), place **不但** at the very start: **不但海鲜非常新鲜，而且服务员也很热情！**",
          "With **比**, replace *很* with **更** or **……得多** (**海鲜餐厅比食阁贵得多**).",
          "Finish strongly with **我向你推荐……，你一定会对这顿饭很满意！**",
        ],
      },
    ],
  },
];
