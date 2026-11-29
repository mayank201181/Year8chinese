import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "tenses-particles-p3",
    title: "Practice Paper 3 — Integrated Timeframes & IGCSE Exam Tasks",
    questions: [
      {
        id: "tenses-particles-p3-q01",
        kind: "short",
        difficulty: "warmup",
        guideRef: "completed-action-le",
        question:
          "How do you exclaim *'It has started raining!'* in 3 characters?",
        answer: {
          type: "text",
          accept: ["下雨了", "xià yǔ le"],
          display: "下雨了！",
        },
        hints: [
          "**下雨** + change-of-state **了**.",
        ],
        solution: [
          "**下雨了！** (*Xià yǔ le!*) signals the onset of rain.",
        ],
      },
      {
        id: "tenses-particles-p3-q02",
        kind: "short",
        difficulty: "warmup",
        guideRef: "past-experience-guo",
        question:
          "Translate into Mandarin: *'Have you ever eaten xiaolongbao (soup dumplings)?'* (Use **你**, **吃过**, **小笼包**, **吗**.)",
        answer: {
          type: "text",
          accept: [
            "你吃过小笼包吗",
            "Nǐ chī guo xiǎolóngbāo ma",
            "Nǐ chī guò xiǎolóngbāo ma",
          ],
          display: "你吃过小笼包吗？",
        },
        hints: [
          "Order: **你 + 吃过 + 小笼包 + 吗**.",
        ],
        solution: [
          "**你吃过小笼包吗？** (*Nǐ chī guo xiǎolóngbāo ma?*)",
        ],
      },
      {
        id: "tenses-particles-p3-q03",
        kind: "short",
        difficulty: "warmup",
        guideRef: "future-markers",
        question:
          "Type the Mandarin phrase for **'next week'** (4 characters):",
        answer: {
          type: "text",
          accept: ["下个星期", "下个礼拜", "xià gè xīngqī", "xià gè lǐbài"],
          display: "下个星期 (xià gè xīngqī)",
        },
        traps: [
          {
            spec: {
              type: "text",
              accept: ["上个星期", "shàng gè xīngqī"],
            },
            feedback:
              "**上个星期** means *last week*! Upcoming weeks sit 'below' on the calendar scroll: **下个星期**.",
          },
        ],
        hints: [
          "Upcoming = **下个** + **星期**.",
        ],
        solution: [
          "*'Next week'* is **下个星期** (*xià gè xīngqī*).",
        ],
      },
      {
        id: "tenses-particles-p3-q04",
        kind: "short",
        difficulty: "warmup",
        guideRef: "bu-vs-mei",
        question:
          "Give a polite three-character negative command meaning *'Don't talk!'* using **别** and **说话**:",
        answer: {
          type: "text",
          accept: [
            "别说话",
            "不要说话",
            "bié shuōhuà",
            "búyào shuōhuà",
            "bùyào shuōhuà",
          ],
          display: "别说话！",
        },
        hints: [
          "Put **别** directly before **说话**!",
        ],
        solution: [
          "**别说话！** (*Bié shuōhuà!*, Don't talk!)",
        ],
      },
      {
        id: "tenses-particles-p3-q05",
        kind: "short",
        difficulty: "core",
        guideRef: "completed-action-le",
        question:
          "Translate into Mandarin: *'Today I have already drunk four glasses of water.'* (Use **我今天已经**, **喝**, **四杯水**, **了**.)",
        answer: {
          type: "text",
          accept: [
            "我今天已经喝了四杯水了",
            "我今天已经喝了四杯水",
            "我今天已经喝四杯水了",
            "今天我已经喝了四杯水了",
            "今天我已经喝了四杯水",
            "今天我已经喝四杯水了",
            "Wǒ jīntiān yǐjīng hē le sì bēi shuǐ le",
            "Wǒ jīntiān yǐjīng hē le sì bēi shuǐ",
            "Wǒ jīntiān yǐjīng hē sì bēi shuǐ le",
          ],
          display: "我今天已经喝了四杯水了。",
        },
        hints: [
          "Put completed **了** right after **喝** (**喝了四杯水**).",
          "**已经** welcomes sentence-final **了** at the end too!",
        ],
        solution: [
          "**我今天已经** + **喝了四杯水** + **(了)** → **我今天已经喝了四杯水了。**",
        ],
      },
      {
        id: "tenses-particles-p3-q06",
        kind: "short",
        difficulty: "core",
        guideRef: "ongoing-zhengzai",
        question:
          "Negate the ongoing present in Mandarin: *'My younger brother isn't sleeping right now.'* (Use **弟弟**, **没在**, **睡觉**.)",
        answer: {
          type: "text",
          accept: [
            "弟弟没在睡觉",
            "弟弟没有在睡觉",
            "弟弟现在没在睡觉",
            "弟弟现在没有在睡觉",
            "Dìdi méi zài shuìjiào",
            "Dìdi méiyǒu zài shuìjiào",
          ],
          display: "弟弟没在睡觉。",
        },
        traps: [
          {
            spec: {
              type: "text",
              accept: ["弟弟不正在睡觉", "弟弟没在睡觉了"],
            },
            feedback:
              "Negate ongoing present with **没在 + Verb** (never *不正在* and never with **了**!): **弟弟没在睡觉**.",
          },
        ],
        hints: [
          "Use **没在** right before **睡觉**.",
          "Drop **呢** and never add **了**!",
        ],
        solution: [
          "**弟弟** + **没在** + **睡觉** → **弟弟没在睡觉。**",
        ],
      },
      {
        id: "tenses-particles-p3-q07",
        kind: "short",
        difficulty: "core",
        guideRef: "future-markers",
        question:
          "Translate into Mandarin using **打算**: *'This weekend I plan to watch a film with friends.'* (Use **这个周末**, **我打算**, **跟朋友一起**, **去看电影**.)",
        answer: {
          type: "text",
          accept: [
            "这个周末我打算跟朋友一起去看电影",
            "我这个周末打算跟朋友一起去看电影",
            "这个周末我打算跟朋友一起看电影",
            "这个周末我打算和朋友一起去看电影",
            "Zhège zhōumò wǒ dǎsuàn gēn péngyou yìqǐ qù kàn diànyǐng",
            "Zhège zhōumò wǒ dǎsuàn gēn péngyou yīqǐ qù kàn diànyǐng",
          ],
          display: "这个周末我打算跟朋友一起去看电影。",
        },
        hints: [
          "Place **跟朋友一起** BEFORE **去看电影**!",
          "Combine **这个周末 + 我打算 + 跟朋友一起 + 去看电影**.",
        ],
        solution: [
          "**这个周末我打算跟朋友一起去看电影。**",
        ],
      },
      {
        id: "tenses-particles-p3-q08",
        kind: "short",
        difficulty: "core",
        guideRef: "past-experience-guo",
        question:
          "Translate into Mandarin using **学过**: *'My younger sister learned a little painting before.'* (Use **妹妹以前**, **学过**, **一点儿画画**.)",
        answer: {
          type: "text",
          accept: [
            "妹妹以前学过一点儿画画",
            "以前妹妹学过一点儿画画",
            "Mèimei yǐqián xué guo yìdiǎnr huàhuà",
            "Mèimei yǐqián xué guo yīdiǎnr huàhuà",
            "Mèimei yǐqián xué guò yìdiǎnr huàhuà",
            "Mèimei yǐqián xué guò yīdiǎnr huàhuà",
          ],
          display: "妹妹以前学过一点儿画画。",
        },
        hints: [
          "Start with **妹妹以前**.",
          "Follow with **学过** + **一点儿画画**.",
        ],
        solution: [
          "**妹妹以前学过一点儿画画。** (*Mèimei yǐqián xué guo yìdiǎnr huàhuà.*)",
        ],
      },
      {
        id: "tenses-particles-p3-q09",
        kind: "short",
        difficulty: "core",
        guideRef: "bu-vs-mei",
        question:
          "Fix BOTH errors in this sentence and type the corrected Mandarin sentence: **昨天天气很热了，可是我没喝了冰水。**",
        answer: {
          type: "text",
          accept: [
            "昨天天气很热，可是我没喝冰水",
            "昨天天气很热可是我没喝冰水",
            "昨天天气很热，可是我没有喝冰水",
            "Zuótiān tiānqì hěn rè, kěshì wǒ méi hē bīngshuǐ",
          ],
          display: "昨天天气很热，可是我没喝冰水。",
        },
        hints: [
          "Error 1: **很 + Adjective** (**很热**) is a static state — delete the first **了**!",
          "Error 2: **没 + Verb** (**没喝**) can NEVER keep **了** — delete the second **了** too!",
        ],
        solution: [
          "Remove **了** after **很热** (static adjective) and remove **了** after **没喝** (negated past verb).",
          "Corrected sentence: **昨天天气很热，可是我没喝冰水。**",
        ],
      },
      {
        id: "tenses-particles-p3-q10",
        kind: "short",
        difficulty: "core",
        guideRef: "completed-action-le",
        question:
          "Unscramble into natural Mandarin order: **散步 / 吃晚饭 / 以后 / 我们 / 去公园** (*After eating dinner, we go to the park for a walk.*)",
        answer: {
          type: "text",
          accept: [
            "吃晚饭以后我们去公园散步",
            "我们吃晚饭以后去公园散步",
            "Chī wǎnfàn yǐhòu wǒmen qù gōngyuán sànbù",
            "Wǒmen chī wǎnfàn yǐhòu qù gōngyuán sànbù",
          ],
          display: "吃晚饭以后，我们去公园散步。",
        },
        hints: [
          "*'After eating dinner'* is **吃晚饭以后** (Event + **以后**).",
          "Follow with **我们去公园散步**!",
        ],
        solution: [
          "**吃晚饭以后，我们去公园散步。**",
        ],
      },
      {
        id: "tenses-particles-p3-q11",
        kind: "short",
        difficulty: "challenge",
        guideRef: "completed-action-le",
        question:
          "Read: **医生开的药一共二十四片，一天吃三次，一次吃两片。我已经吃了两天了。** How many tablets (**片**) are **still left**? (Type a number.)",
        answer: {
          type: "number",
          value: 12,
          display: "12",
        },
        hints: [
          "Per day: **一天吃三次，一次吃两片** = {{3 * 2 = 6}} tablets per day.",
          "Already taken for **两天** (2 days) = {{2 * 6 = 12}} tablets. Subtract from **二十四** (24)!",
        ],
        solution: [
          "Daily dose = 3 times × 2 tablets = 6 tablets/day.",
          "Taken over 2 days (**已经吃了两天了**) = 2 × 6 = 12 tablets.",
          "Tablets remaining = 24 − 12 = **12**.",
        ],
      },
      {
        id: "tenses-particles-p3-q12",
        kind: "short",
        difficulty: "challenge",
        guideRef: "future-markers",
        question:
          "Translate into Mandarin: *'The MRT train is almost arriving!'* (Use **地铁**, **快到了** or **快要到了**.)",
        answer: {
          type: "text",
          accept: [
            "地铁快到了",
            "地铁快要到了",
            "Dìtiě kuài dào le",
            "Dìtiě kuàiyào dào le",
          ],
          display: "地铁快到了！",
        },
        hints: [
          "Subject **地铁** + imminent **快(要) + 到 + 了**.",
          "No specific clock time is present, so **快…了 / 快要…了** fits cleanly!",
        ],
        solution: [
          "**地铁快到了！** (or **地铁快要到了！**)",
        ],
      },
      {
        id: "tenses-particles-p3-q13",
        kind: "written",
        difficulty: "core",
        guideRef: "future-markers",
        marks: 4,
        question:
          "**IGCSE 0547 Roleplay Preparation (4 marks)** — Your friend asks about **last weekend vs next weekend**. Write 3–4 Mandarin sentences (50–75 characters) covering:\n1. What you **did last weekend** (**上个星期… Verb + 了**)\n2. One thing you **didn't do** last weekend (**没 + Verb**, no **了**!)\n3. What weather **will be like** this weekend (**会**)\n4. What you **plan to do** this weekend (**打算 / 准备**)",
        hints: [
          "Contrast **上个星期六我跟爸爸去了东海岸公园，没在家玩电脑游戏**.",
          "Follow with **天气预报说这个周末会是晴天，所以我打算跟朋友一起去游泳！**",
        ],
        modelAnswer:
          "上个星期六我跟家人一起去了植物园散步，晚上没看电视。天气预报说这个周末不会下雨，会是晴天。所以我打算星期六下午跟好朋友一起去圣淘沙游泳！",
        markScheme: [
          {
            point: "Describes last weekend's completed activity using 上个星期/周末 + Verb + 了",
            keywords: ["上个", "了"],
          },
          {
            point: "Includes an accurate past negation with 没(有) + Verb and NO 了",
            keywords: ["没"],
          },
          {
            point: "Mentions weekend weather prediction with 会 / 不会",
            keywords: ["会"],
          },
          {
            point: "States upcoming weekend plan with 打算 or 准备",
            keywords: ["打算", "准备"],
          },
        ],
        commonError:
          "Using 不 instead of 没 for last weekend, or 打算 for weather.",
      },
      {
        id: "tenses-particles-p3-q14",
        kind: "written",
        difficulty: "challenge",
        guideRef: "bu-vs-mei",
        marks: 5,
        question:
          "**IGCSE 0547 Extended Writing (5 marks)** — Write an 80–120 character letter in Mandarin to your cousin **表姐** as the end-of-term holidays approach (**快要放假了！**). Include:\n1. Excitement that holidays are **about to start** (**快要放假了 / 下个星期就要放假了**)\n2. What you **are busy doing right now** (**正在…呢**)\n3. A sport/instrument/dish you **have tried before** (**…过**) vs one you **have never tried** (**从来没…过**)\n4. Contrast a **habit with 不** and a **past fact with 没**\n5. Your **holiday plan** with her (**打算 / 准备 / 希望**)",
        hints: [
          "Open warmly: **表姐，你好！下个星期就要放假了，我太高兴了！这几天我正在复习功课呢。**",
          "Weave in **我以前学过网球，可是从来没滑过雪**, **我平时不喝奶茶；昨天我没看电影**, and **放假以后我打算去上海看你！**",
        ],
        modelAnswer:
          "表姐，你好！下个星期就要放假了，我非常开心！这几天我正在家里认真复习功课呢，昨天晚上我没看电视。我平时不玩电脑游戏，周末常常打羽毛球。我以前吃过上海小笼包，可是从来没去过上海。放假以后，我打算跟爸爸妈妈一起去上海看你！",
        markScheme: [
          {
            point: "Uses 快要放假了 or (Time +) 就要放假了 accurately",
            keywords: ["快要", "就要", "放假"],
          },
          {
            point: "Describes current ongoing activity with 正在…(呢)",
            keywords: ["正在", "呢"],
          },
          {
            point: "Contrasts positive experience (Verb + 过) with negative experience (没…过 / 从来没…过)",
            keywords: ["过", "没"],
          },
          {
            point: "Distinguishes 不 (habit/future) and 没 (past non-occurrence, no 了) accurately",
            keywords: ["不", "没"],
          },
          {
            point: "Closes with a clear holiday plan using 打算, 准备, or 希望",
            keywords: ["打算", "准备", "希望", "以后"],
          },
        ],
        commonError:
          "Writing *明天快要放假了* (time before 快要) or *没看了电视*.",
      },
    ],
  },
  {
    id: "tenses-particles-p4",
    title: "Practice Paper 4 — Written Explanations, Error Diagnosis & IGCSE Tasks",
    questions: [
      {
        id: "tenses-particles-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "completed-action-le",
        marks: 3,
        question:
          "Explain the **two jobs of 了 (*le*)** in Mandarin, giving **one original Mandarin sentence** (with English meaning) for **Job 1 (completed bounded action)** and **one** for **Job 2 (change of state)**, and name **two** 'No-了' zones where **了** must NOT be added.",
        hints: [
          "Job 1 slots **了** right between a verb and a quantified object (e.g. **买了三斤苹果** / **喝了两杯牛奶**); Job 2 places **了** at the end of a clause to announce a fresh state (e.g. **下雨了** / **我饿了**).",
          "Recall the 4 Golden No-**了** Zones: habitual routines (**每天 / 常常**), **很 / 非常 + Adjective**, mental/state verbs (**是 / 有 / 喜欢**), and negative past with **没**!",
        ],
        modelAnswer:
          "1. Job 1 — Completed bounded action (Verb + 了 + Quantity): e.g. 我今天早上喝了两杯牛奶。(Wǒ jīntiān zǎoshang hē le liǎng bēi niúnǎi. — This morning I drank two cups of milk.) 了 sits directly after the verb before the quantified object.\n2. Job 2 — Change of state (Sentence-final 了): e.g. 外面下雨了！(Wàimiàn xià yǔ le! — It has started raining outside!) or 我饿了！(I'm hungry now!) Sentence-final 了 announces a new situation.\n3. Two No-了 Zones (any two): (a) Habitual routines with 每天 / 常常 (e.g. 我每天七点起床); (b) Adjectives modified by 很 / 非常 (e.g. 昨天天气很热); (c) Mental/state verbs like 是, 有, 喜欢; (d) Negative past sentences with 没 / 没有 (never *没看了*).",
        markScheme: [
          {
            point: "Explains and illustrates Job 1 (Verb + 了 for a specific completed/quantified action).",
            keywords: ["completed", "了", "买", "吃", "喝", "看", "quantity", "quantified", "bounded"],
          },
          {
            point: "Explains and illustrates Job 2 (sentence-final 了 for a change of state / new situation).",
            keywords: ["change", "state", "new", "下雨了", "饿了", "渴了", "冷了", "热了", "生病了"],
          },
          {
            point: "Correctly names at least two No-了 zones (habits, 很 + Adj, state verbs 是/有/喜欢, or 没 negation).",
            keywords: ["habit", "每天", "常常", "很", "非常", "是", "喜欢", "没", "no-了", "routine"],
          },
        ],
        commonError:
          "Describing 了 simply as 'past tense' or giving a static *昨天天气很热了* example inside the No-了 Zone.",
      },
      {
        id: "tenses-particles-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "bu-vs-mei",
        marks: 3,
        question:
          "Complete these **three** Mandarin sentences with the accurate negator (**不** or **没 / 没有**), translate each sentence into English, and state the **negation rule** behind each choice:\n1. **下个星期二我 ______ 有数学课。**\n2. **昨天晚上我 ______ 听音乐。**\n3. **爷爷明天 ______ 忙，昨天也 ______ 累。**",
        hints: [
          "Check the verb right after Blank 1 (**有**): remember **有** is 100% loyal to one negator in ALL timeframes — even next week!",
          "Blank 2 is an objective past event (**昨天晚上**, drop **了**!), while Blank 3 negates **adjectives** (**忙**, **累**) in both future and past.",
        ],
        modelAnswer:
          "1. 下个星期二我没有数学课。(Xià gè xīngqī'èr wǒ méiyǒu shùxué kè. — Next Tuesday I don't have Maths class.) Rule: The possession verb 有 is ALWAYS negated with 没 (没有), even in future sentences — *不有* never exists.\n2. 昨天晚上我没（有）听音乐。(Zuótiān wǎnshang wǒ méi tīng yīnyuè. — Last night I didn't listen to music.) Rule: Past actions that did not occur negate with 没 / 没有 and drop 了.\n3. 爷爷明天不忙，昨天也不累。(Yéye míngtiān bù máng, zuótiān yě bú lèi. — Grandpa isn't busy tomorrow, and yesterday he wasn't tired either.) Rule: Adjectives (忙, 累) negate with 不 in future, present, AND past sentences.",
        markScheme: [
          {
            point: "Completes #1 with 没 (没有), translates accurately, and states 有 always negates with 没 even in the future.",
            keywords: ["没有", "méiyǒu", "有", "possession", "maths", "math", "tuesday"],
          },
          {
            point: "Completes #2 with 没 / 没有 (no 了), translates accurately, and explains past non-occurrence uses 没.",
            keywords: ["没", "méi", "past", "music", "听音乐", "didn't", "did not"],
          },
          {
            point: "Completes #3 with 不 in both blanks (不忙, 不累) and explains adjectives take 不 even in the past.",
            keywords: ["不忙", "不累", "bù máng", "bú lèi", "adjective", "adjectives", "不"],
          },
        ],
        commonError:
          "Writing *不有数学课* because of 下个星期二, or *昨天也没累* because of 昨天.",
      },
      {
        id: "tenses-particles-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "past-experience-guo",
        marks: 3,
        question:
          "A classmate believes **了** and **过** behave identically when negated. Using the two affirmative sentences below, write **BOTH negated Mandarin sentences** and explain **why 了 must disappear while 过 must stay**:\n- Sentence A: **我昨天去了植物园。** (*I went to the Botanic Gardens yesterday.*)\n- Sentence B: **我以前去过植物园。** (*I have been to the Botanic Gardens before.*)",
        hints: [
          "Negate Sentence A with **没(有)** and delete **了**; negate Sentence B with **没(有)** and KEEP **过**!",
          "Explain the real-life meaning contrast between **我没去植物园** (*that specific time*) and **我没去过植物园** (*never in my life*).",
        ],
        modelAnswer:
          "Negated Sentence A: 我昨天没（有）去植物园。(Wǒ zuótiān méi qù Zhíwùyuán. — I didn't go to the Botanic Gardens yesterday.)\nNegated Sentence B: 我以前没（有）去过植物园。(Wǒ yǐqián méi qù guo Zhíwùyuán. — I have never been to the Botanic Gardens before.)\nExplanation: Completed-action 了 marks that an event crossed its finish line, so when 没 denies the event happened, completion never occurred and 了 MUST drop (never *没去了*). In contrast, 过 marks life experience ('ever in my life'), so 过 MUST stay in 没去过 to distinguish 'I have never been there in my life' from 'I didn't go that specific time' (没去).",
        markScheme: [
          {
            point: "Writes negated Sentence A accurately as 我昨天没(有)去植物园, dropping 了.",
            keywords: ["昨天没去植物园", "昨天没有去植物园", "méi qù", "drop 了", "drops 了"],
          },
          {
            point: "Writes negated Sentence B accurately as 我(以前)没(有)去过植物园, keeping 过.",
            keywords: ["没去过植物园", "没有去过植物园", "méi qù guo", "keep 过", "keeps 过"],
          },
          {
            point: "Explains the meaning/grammar reason: 没 cancels completion (so 了 drops), while 过 stays to mean 'never experienced in life'.",
            keywords: ["completion", "experience", "never", "life", "specific", "没去了", "没去过"],
          },
        ],
        commonError:
          "Writing *我昨天没去了植物园* (keeping 了 after 没) or dropping 过 in *我以前没去植物园*.",
      },
      {
        id: "tenses-particles-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "ongoing-zhengzai",
        marks: 3,
        question:
          "Translate these **three** contrasting Mandarin sentences (in Simplified characters or toned Pinyin), showing accurate control of **正在…呢**, **着**, and **没在**:\n1. *'Older sister is putting on a red jacket right now.'* (active motion using **姐姐**, **正在…呢**, **穿**, **红衣服** or **红衬衫**)\n2. *'Older sister is wearing a red shirt today.'* (steady state using **姐姐**, **今天**, **穿着**, **一件红衬衫**)\n3. *'Older sister isn't watching TV in the living room right now.'* (negated ongoing using **姐姐**, **没在**, **客厅**, **看电视**)",
        hints: [
          "Sentence 1 captures active physical motion (**正在穿…呢**, NO **是** and NO **了**!), whereas Sentence 2 captures a steady resulting state (**穿着一件红衬衫**).",
          "Sentence 3 negates an ongoing action with **没在 + Place + Verb** (**姐姐现在没在客厅看电视**) — drop **呢** and NEVER write *不正在*!",
        ],
        modelAnswer:
          "1. 姐姐正在穿红衣服呢！（或：姐姐正在穿红衬衫呢！ Jiějie zhèngzài chuān hóng yīfu ne!）— 正在…呢 shows the active motion of putting the garment on right now.\n2. 姐姐今天穿着一件红（色的）衬衫。(Jiějie jīntiān chuān zhe yí jiàn hóngsè de chènshān.) — Verb + 着 describes the steady resulting state of already having the shirt on.\n3. 姐姐现在没在客厅看电视。(Jiějie xiànzài méi zài kètīng kàn diànshì.) — 没在 negates ongoing present cleanly, dropping 呢 and never using *不正在* or 了.",
        markScheme: [
          {
            point: "Translates Sentence 1 accurately with 正在穿…(呢) and zero 是 or 了.",
            keywords: ["正在穿", "zhèngzài chuān", "呢", "红衣服", "红衬衫"],
          },
          {
            point: "Translates Sentence 2 accurately with 穿着 + 一件红(色的)衬衫 for steady state.",
            keywords: ["穿着", "chuān zhe", "一件", "红衬衫", "红色的衬衫"],
          },
          {
            point: "Translates Sentence 3 accurately with 没在客厅看电视 (no *不正在*, no 了).",
            keywords: ["没在客厅看电视", "没有在客厅看电视", "méi zài kètīng", "没在"],
          },
        ],
        commonError:
          "Inserting 是 (*是在穿*), using 正在 for both wearing and putting on, or writing *不正在看电视*.",
      },
      {
        id: "tenses-particles-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "future-markers",
        marks: 4,
        question:
          "Demonstrate **four distinct shades of the future** in Mandarin by writing **one accurate Mandarin sentence** and briefly noting the **key usage rule** for each marker:\n1. **会** (*huì*) — prediction or promise\n2. **打算** or **准备** — deliberate personal plan\n3. **快要…了** — imminent event (with NO specific time word)\n4. **Specific Time + 就要…了** — imminent event anchored to a specific time or countdown",
        hints: [
          "Match each marker to an authentic situation from the guide: weather forecast (**明天会下雨**), holiday plan (**暑假我打算去上海旅行**), **快要放假了！**, and **还有五分钟就要上课了！** (or **下个星期就要考试了！**).",
          "Make sure your rule clearly states the **快要…了 vs 就要…了** difference: specific time words are forbidden before **快要**, so they MUST trigger **就要…了**!",
        ],
        modelAnswer:
          "1. 会 (prediction/promise): 明天下午会下雨。(Míngtiān xiàwǔ huì xià yǔ. — It will rain tomorrow afternoon.) Rule: Used for weather forecasts, likelihood, and promises (negated with 不会).\n2. 打算 / 准备 (conscious plan): 暑假我打算去上海旅行。(Shǔjià wǒ dǎsuàn qù Shànghǎi lǚxíng. — During the summer holidays I plan to travel to Shanghai.) Rule: Used for deliberate human plans (never for weather!).\n3. 快要…了 (imminent soon): 快要放假了！(Kuàiyào fàngjià le! — The holidays are about to start!) Rule: Expresses an imminent change of state; NO specific clock/calendar time may stand before 快要.\n4. Time + 就要…了 (imminent at a specific time): 还有五分钟就要上课了！(Hái yǒu wǔ fēnzhōng jiùyào shàng kè le! — Class is about to start in five minutes!) Rule: Whenever a specific time expression or countdown stands in front, Mandarin requires 就要…了 instead of 快要…了.",
        markScheme: [
          {
            point: "Writes an accurate 会 sentence and explains it marks prediction/weather forecast or promise.",
            keywords: ["会", "huì", "prediction", "forecast", "promise", "weather", "下雨", "晴天"],
          },
          {
            point: "Writes an accurate 打算 or 准备 sentence and explains it expresses a deliberate human plan.",
            keywords: ["打算", "准备", "dǎsuàn", "zhǔnbèi", "plan", "intention", "human"],
          },
          {
            point: "Writes an accurate 快要…了 sentence (with NO specific time in front) and notes the no-time rule.",
            keywords: ["快要", "kuàiyào", "了", "no specific time", "imminent", "about to", "放假"],
          },
          {
            point: "Writes an accurate Specific Time + 就要…了 sentence and explains specific times require 就要…了.",
            keywords: ["就要", "jiùyào", "specific time", "countdown", "分钟", "下个星期", "八点", "了"],
          },
        ],
        commonError:
          "Putting a specific time before 快要 (*下个星期快要考试了*) or using 打算 for weather (*明天天气打算下雨*).",
      },
      {
        id: "tenses-particles-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "bu-vs-mei",
        marks: 4,
        question:
          "**Error Detective (4 marks)** — A Year 8 student wrote four faulty Mandarin sentences below. Rewrite **each sentence cleanly in Mandarin** and state the **exact grammar rule** broken in each:\n1. **✗ 明天我不有中文课。**\n2. **✗ 我昨天没买了那本小说。**\n3. **✗ 爷爷从来没喝可乐，他只喝绿茶。** *(intended: Grandpa never drinks cola as a personal habit.)*\n4. **✗ 弟弟现在不正在睡觉呢。**",
        hints: [
          "Check each error against the **不 vs 没** Master Table: (1) **有** always takes **没有**; (2) **没** extinguishes **了**!",
          "For (3), contrast habitual **从来不** vs life-experience **从来没…过**; for (4), negate ongoing present with **没在 + Verb** and drop **呢**!",
        ],
        modelAnswer:
          "1. ✓ 明天我没有中文课。(Míngtiān wǒ méiyǒu Zhōngwén kè.) — Rule: 有 is ALWAYS negated with 没 (没有), even in future sentences; *不有* never exists.\n2. ✓ 我昨天没买那本小说。(Wǒ zuótiān méi mǎi nà běn xiǎoshuō.) — Rule: When 没 negates a past completed verb, 了 MUST be deleted (never *没买了*).\n3. ✓ 爷爷从来不喝可乐，他只喝绿茶。(Yéye cónglái bù hē kělè, tā zhǐ hē lǜchá.) — Rule: Habitual 'never' uses 从来不; 从来没 only pairs with Verb + 过 for lifetime experience.\n4. ✓ 弟弟现在没在睡觉。(Dìdi xiànzài méi zài shuìjiào.) — Rule: Ongoing actions negate with 没(在) + Verb (dropping 呢), never *不正在*.",
        markScheme: [
          {
            point: "Corrects #1 to 明天我没有中文课 and explains 有 always takes 没有 (never *不有*).",
            keywords: ["没有中文课", "méiyǒu", "有", "不有"],
          },
          {
            point: "Corrects #2 to 我昨天没(有)买那本小说 and explains 没 drops 了.",
            keywords: ["没买", "没有买", "méi mǎi", "drop 了", "delete 了", "no 了"],
          },
          {
            point: "Corrects #3 to 爷爷从来不喝可乐 and explains habitual 'never' takes 从来不.",
            keywords: ["从来不", "cónglái bù", "habit", "habitual"],
          },
          {
            point: "Corrects #4 to 弟弟现在没在睡觉 (dropping 呢) and explains ongoing negation uses 没在 (never *不正在*).",
            keywords: ["没在睡觉", "没有在睡觉", "méi zài", "没在", "不正在"],
          },
        ],
        commonError:
          "Leaving 呢 on *弟弟现在没在睡觉呢* or correcting #3 to *从来没喝过可乐* instead of expressing a personal habit with 从来不.",
      },
      {
        id: "tenses-particles-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "completed-action-le",
        marks: 4,
        question:
          "**Aspect Nuance Clinic (4 marks)** — Explain the **exact difference in meaning and grammar** between each pair of Mandarin sentences (2 marks per pair):\n- **Pair A**: **我在新加坡住了五年。** vs **我在新加坡住了五年了。**\n- **Pair B**: **昨天天气很冷。** vs **天冷了，多穿一件外套吧！**",
        hints: [
          "In Pair A, compare **one 了** (a closed past block of 5 years) with **double 了** (5 years accumulated so far AND still living there right now!).",
          "In Pair B, compare static **很 + Adjective** (No-**了** Zone) with bare **Adjective + sentence-final 了** (a fresh change of state!).",
        ],
        modelAnswer:
          "Pair A:\n- 我在新加坡住了五年。(one 了): Reports a completed 5-year block in the past ('I lived in Singapore for five years') — implying the stay is over and the speaker may have already moved away.\n- 我在新加坡住了五年了。(double 了): Adds sentence-final 了 to bring the 5-year duration right up to the present ('I have lived in Singapore for five years so far — and still live here now!').\nPair B:\n- 昨天天气很冷。(no 了): Describes a static past state modified by 很 ('Yesterday the weather was very cold'); 很 + Adjective sits in the No-了 Zone.\n- 天冷了，多穿一件外套吧！(sentence-final 了): Announces a change of state ('It has turned cold now — put on an extra jacket!'): it wasn't cold before, and now it is.",
        markScheme: [
          {
            point: "Pair A (single 了): Explains 住了五年 describes a finished/closed 5-year stay in the past.",
            keywords: ["finished", "closed", "lived", "past", "moved", "no longer", "one 了", "single 了"],
          },
          {
            point: "Pair A (double 了): Explains 住了五年了 means 5 years so far AND still living in Singapore right now.",
            keywords: ["still", "continuing", "present", "so far", "double 了", "two 了", "now"],
          },
          {
            point: "Pair B (no 了): Explains 昨天天气很冷 is a static description with 很 (No-了 Zone).",
            keywords: ["static", "很", "no-了", "description", "was very cold", "yesterday"],
          },
          {
            point: "Pair B (with 了): Explains 天冷了 marks a change of state ('has turned cold now').",
            keywords: ["change", "state", "turned cold", "new", "cold now", "sentence-final"],
          },
        ],
        commonError:
          "Saying the two sentences in Pair A mean the same thing, or claiming 昨天天气很冷 omitted 了 'by mistake'.",
      },
      {
        id: "tenses-particles-p4-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "past-experience-guo",
        marks: 4,
        question:
          "**IGCSE 0547 Foodie Blog Post (4 marks)** — Write a 55–80 character Mandarin food-review paragraph comparing dishes you **have tasted before** and dishes you **still want to try**. Include:\n1. Two Chinese or Singaporean dishes you **have eaten / tasted before** (**吃过 / 尝过**)\n2. How many times you ate one of them (**一次 / 两次 / 三次** in accurate word order!)\n3. One famous dish you **have never tried yet** (**从来没…过** or **还没…过**, keeping **过**!)\n4. What you **plan to eat** this weekend (**打算 / 准备**)",
        hints: [
          "Try opening with **我以前吃过北京烤鸭和小笼包，北京烤鸭我吃过两次，非常香！** (remember **两次**, NEVER *二次*!).",
          "Contrast with **可是我从来没尝过新加坡的辣椒螃蟹** (or **还没吃过榴莲**), then close with **这个周末我打算跟家人一起去尝一尝！**",
        ],
        modelAnswer:
          "我非常喜欢吃中国菜！我以前吃过北京烤鸭和小笼包，小笼包我吃过三次，非常好吃。我也尝过海南鸡饭，可是我从来没吃过榴莲，也还没尝过辣椒螃蟹。这个周末我打算跟爸爸妈妈一起去餐厅尝一尝辣椒螃蟹！",
        markScheme: [
          {
            point: "Names two authentic dishes experienced before using 吃过 or 尝过 accurately.",
            keywords: ["吃过", "尝过", "北京烤鸭", "小笼包", "鸡饭", "火锅", "chī guo", "cháng guo"],
          },
          {
            point: "Includes an accurate frequency count (一次 / 两次 / 三次) in natural word order (never *二次*).",
            keywords: ["一次", "两次", "三次", "cì", "次"],
          },
          {
            point: "Expresses an untried dish using 从来没…过 or 还没…过, keeping 过 intact.",
            keywords: ["没吃过", "没尝过", "从来没", "还没", "过"],
          },
          {
            point: "States an upcoming weekend/future food plan using 打算 or 准备.",
            keywords: ["打算", "准备", "dǎsuàn", "zhǔnbèi", "周末", "下个"],
          },
        ],
        commonError:
          "Writing *二次* instead of 两次, placing 两次 before 吃过 (*两次吃过*), or dropping 过 in *我还没吃辣椒螃蟹*.",
      },
      {
        id: "tenses-particles-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "ongoing-zhengzai",
        marks: 4,
        question:
          "**IGCSE 0547 Live Voice-Note Script (4 marks)** — Imagine you are at a busy Singapore park or hawker centre on Saturday morning and send a 60–85 character Mandarin voice message to your friend **林林**. Include:\n1. What you **just bought or ate** (**刚刚** or **Verb + 了 + Quantity**)\n2. What **two different people** are doing **right now** in a specific place (**正在 + Place + Verb + 呢**, merging **正在 + 在** cleanly!)\n3. A **weather change of state** or **ongoing weather** (**下雨了 / 天热了 / 外面正在下雨呢**)\n4. What is **about to happen** at a specific time (**Specific Time + 就要…了**)",
        hints: [
          "Open vividly: **林林，你好！我刚刚买了两杯冰奶茶，还吃了四个小笼包！** then describe two live scenes (**爷爷正在客厅喝茶呢 / 弟弟正在公园骑自行车呢** — NEVER *正在在公园*!).",
          "Add weather (**天突然热了** or **外面正在下雨呢**) and close with a clock time + **就要…了** (**十一点就要回家了！**).",
        ],
        modelAnswer:
          "林林，你好！我今天早上跟家人来植物园了，我刚刚喝了一杯冰绿茶，还吃了两个包子。现在爷爷正在树下看书呢，弟弟正在草地上画画呢！突然天热了，我们十一点半就要去餐厅吃午饭了，下午再见！",
        markScheme: [
          {
            point: "Reports a just-completed action using 刚刚 or Verb + 了 + quantified object.",
            keywords: ["刚刚", "了", "一杯", "两杯", "两个", "买了", "吃了", "喝了"],
          },
          {
            point: "Describes two people's ongoing actions with 正在 (+ Place) + Verb (+ 呢) and zero *正在在*, 是, or 了.",
            keywords: ["正在", "在", "呢", "zhèngzài"],
          },
          {
            point: "Uses change-of-state 了 (下雨了 / 天热了) or ongoing weather (正在下雨呢 / 下雨呢) accurately.",
            keywords: ["下雨了", "天热了", "下雨呢", "天冷了", "天气", "热了", "雨"],
          },
          {
            point: "Uses Specific Time + 就要…了 accurately (never Time + 快要…了).",
            keywords: ["就要", "jiùyào", "了", "点", "分钟"],
          },
        ],
        commonError:
          "Writing double-在 (*正在在公园画画呢*), combining 正在 with 了 (*正在看书了*), or placing a clock time before 快要 (*十一点半快要吃午饭了*).",
      },
      {
        id: "tenses-particles-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "future-markers",
        marks: 5,
        question:
          "**IGCSE 0547 Extended Message — Rescheduled Weekend Trip (5 marks)** — Last Sunday heavy rain ruined your cycling trip, so you message your friend **大卫** in Mandarin (85–120 characters) to share what happened and reschedule. Include:\n1. What you **planned last Sunday** (**上个星期天…打算…**), why it changed (**突然下大雨了**), and that you **didn't go** (**没去**, NO **了**!)\n2. One place you **have been to before** (**去过 + 次**) vs one place you **have never been to** (**没去过**)\n3. What you **are doing right now** (**正在…呢**) and **not doing** (**没在…**)\n4. The **weather forecast** for this weekend (**会 / 不会**)\n5. Your **rescheduled promise/plan** (**一定会 / 打算 / 准备**) with a **sequence link** (**吃了早饭就出发** or **Event + 以后**)",
        hints: [
          "Open with the thwarted past plan: **大卫，你好！上个星期天我本来打算去东海岸公园骑自行车，可是早上突然下大雨了，所以我没去。** Contrast **我去过圣淘沙两次，可是还没去过植物园**.",
          "Describe now (**我现在没在玩手机，正在房间复习中文呢**), add forecast (**天气预报说这个星期天不会下雨，会是晴天**), and finish with **星期天我吃了早饭就出发，我们一定会玩得很开心！**",
        ],
        modelAnswer:
          "大卫，你好！上个星期天我本来打算跟哥哥去东海岸公园骑自行车，可是早上九点突然下大雨了，所以我们没去。我以前去过东海岸公园两次，可是还没去过新加坡植物园。现在我没在看电视，正在书房复习中文呢！天气预报说这个星期天不会下雨，会是晴天。所以我打算星期天早上吃了早饭就出发去植物园，我们一定会玩得很开心！",
        markScheme: [
          {
            point: "Contrasts last Sunday's plan (上个星期…打算), change-of-state weather (下大雨了), and accurate past negation (没去, no 了).",
            keywords: ["上个星期", "打算", "大雨了", "下雨了", "没去", "没有去"],
          },
          {
            point: "Contrasts visited place (去过 + frequency) with unvisited place (没去过 / 还没去过, keeping 过).",
            keywords: ["去过", "次", "没去过", "还没去过"],
          },
          {
            point: "Uses both ongoing negation (没在) and affirmative ongoing present (正在…呢) cleanly.",
            keywords: ["没在", "正在", "呢"],
          },
          {
            point: "Reports upcoming weekend weather forecast accurately using 会 / 不会.",
            keywords: ["会", "不会", "晴天", "下雨", "天气预报"],
          },
          {
            point: "Closes with a rescheduled plan/promise (打算 / 准备 / 一定会) plus a sequence link (V1 + 了 + 就 + V2 or Event + 以后).",
            keywords: ["一定会", "打算", "准备", "就", "以后", "出发"],
          },
        ],
        commonError:
          "Keeping 了 after 没 (*没去了*), using 打算 for the weather forecast, or putting 以前/以后 before the event (*以后吃早饭*).",
      },
    ],
  },
];
