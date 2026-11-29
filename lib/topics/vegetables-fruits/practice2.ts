import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "vegetables-fruits-p3",
    title: "Practice Paper 3 · Wet Markets, Discounts & Extended IGCSE Writing",
    questions: [
      {
        id: "vegetables-fruits-p3-q01",
        kind: "short",
        difficulty: "warmup",
        guideRef: "fruits-vocab",
        question:
          "Write the Mandarin noun for **'mango'** (2 characters or tone-marked Pinyin):",
        answer: {
          type: "text",
          accept: ["芒果", "mángguǒ"],
          display: "芒果 (mángguǒ)",
        },
        hints: ["Sound-loan **芒** (*máng*) + **果** (*guǒ*, fruit)."],
        solution: [
          "'Mango' is **芒果** (*mángguǒ*).",
        ],
      },
      {
        id: "vegetables-fruits-p3-q02",
        kind: "short",
        difficulty: "warmup",
        guideRef: "vegetables-vocab",
        question:
          "Write the Mandarin noun for **'mushroom'** (2 characters or tone-marked Pinyin):",
        answer: {
          type: "text",
          accept: ["蘑菇", "mógu", "mógū"],
          display: "蘑菇 (mógu)",
        },
        hints: ["Both characters wear the **艹** plant radical; pronounced *mógu*."],
        solution: [
          "'Mushroom' is **蘑菇** (*mógu*).",
        ],
      },
      {
        id: "vegetables-fruits-p3-q03",
        kind: "short",
        difficulty: "warmup",
        guideRef: "money-weights",
        question:
          "Write the Mandarin word for **'supermarket'** (2 characters or tone-marked Pinyin):",
        answer: {
          type: "text",
          accept: ["超市", "chāoshì"],
          display: "超市 (chāoshì)",
        },
        hints: ["Short for **超级市场** (*chāojí shìchǎng*)."],
        solution: [
          "'Supermarket' is **超市** (*chāoshì*).",
        ],
      },
      {
        id: "vegetables-fruits-p3-q04",
        kind: "short",
        difficulty: "core",
        guideRef: "fruits-vocab",
        question:
          "Translate into Mandarin: *'One slice of chilled watermelon'* (Use **一**, **块**, **冰**, and **西瓜**):",
        answer: {
          type: "text",
          accept: ["一块冰西瓜", "yí kuài bīng xīguā", "yī kuài bīng xīguā"],
          display: "一块冰西瓜 (yí kuài bīng xīguā)",
        },
        hints: [
          "Classifier **块** (*kuài*) is used for slices/chunks of watermelon.",
          "**冰** (*bīng*, iced/chilled) sits right before **西瓜**.",
        ],
        solution: [
          "Number + Classifier + Modifier + Noun → **一块冰西瓜**.",
        ],
      },
      {
        id: "vegetables-fruits-p3-q05",
        kind: "short",
        difficulty: "core",
        guideRef: "vegetables-vocab",
        question:
          "Translate into Mandarin: *'Eating carrots is good for your health.'* (Use **吃胡萝卜** and **对身体好**.)",
        answer: {
          type: "text",
          accept: [
            "吃胡萝卜对身体好",
            "吃胡萝卜对身体很好",
            "Chī húluóbo duì shēntǐ hǎo",
            "Chī húluóbo duì shēntǐ hěn hǎo",
          ],
          display: "吃胡萝卜对身体好。 (Chī húluóbo duì shēntǐ hǎo.)",
        },
        hints: [
          "Put the action topic **吃胡萝卜** first.",
          "Follow with **对身体(很)好**.",
        ],
        solution: [
          "Topic (**吃胡萝卜**) + Comment (**对身体好**) → **吃胡萝卜对身体好。**",
        ],
      },
      {
        id: "vegetables-fruits-p3-q06",
        kind: "short",
        difficulty: "core",
        guideRef: "money-weights",
        question:
          "Convert the spoken price **十五块六** into formal **written price-tag Mandarin** using **元** and **角** (5 characters):",
        answer: {
          type: "text",
          accept: ["十五元六角", "15元6角", "shíwǔ yuán liù jiǎo"],
          display: "十五元六角 (shíwǔ yuán liù jiǎo)",
        },
        hints: [
          "Replace spoken **块** with written **元** (*yuán*).",
          "Restore the dropped tenths unit as written **角** (*jiǎo*)!",
        ],
        solution: [
          "**十五块六** (15.60) is written formally as **十五元六角**.",
        ],
      },
      {
        id: "vegetables-fruits-p3-q07",
        kind: "short",
        difficulty: "core",
        guideRef: "money-weights",
        question:
          "Chinese cabbage (**白菜**) costs **两块四一斤** (2.40 per jin). How much do **两斤半** (2.5 jin) cost? Type a whole number.",
        answer: {
          type: "number",
          value: 6,
          display: "6",
        },
        hints: [
          "**两块四** = 2.40 per jin.",
          "Multiply 2.40 × **2.5** (**两斤半**)!",
        ],
        solution: [
          "2.40 × 2.5 = **6** yuan (**六块钱**).",
        ],
      },
      {
        id: "vegetables-fruits-p3-q08",
        kind: "short",
        difficulty: "core",
        guideRef: "bargaining-tai-le",
        question:
          "Translate into Mandarin: *'Could you make it a little cheaper?'* (Use **可以**, **便宜一点儿**, and **吗**.)",
        answer: {
          type: "text",
          accept: [
            "可以便宜一点儿吗",
            "可以便宜一点吗",
            "Kěyǐ piányi yìdiǎnr ma",
            "Kěyǐ piányi yìdiǎn ma",
            "Kěyǐ piányi yīdiǎnr ma",
            "Kěyǐ piányi yīdiǎn ma",
          ],
          display: "可以便宜一点儿吗？ (Kěyǐ piányi yìdiǎnr ma?)",
        },
        hints: [
          "Start with **可以** (*kěyǐ*, can/could).",
          "Keep **一点儿** AFTER **便宜**, then finish with **吗**!",
        ],
        solution: [
          "**可以** + **便宜一点儿** + **吗？** → **可以便宜一点儿吗？**",
        ],
      },
      {
        id: "vegetables-fruits-p3-q09",
        kind: "short",
        difficulty: "core",
        guideRef: "bargaining-tai-le",
        question:
          "A fruit gift basket has an original price of **八十块钱** (¥80). During Chinese New Year it is **打七折** (*dǎ qī zhé*). How many yuan do you **save** (the discount amount taken off, NOT what you pay)? Type a number.",
        answer: {
          type: "number",
          value: 24,
          display: "24",
        },
        traps: [
          {
            spec: { type: "number", value: 56 },
            feedback: "56 yuan is what you PAY (70% of 80)! Re-read the question: it asks how many yuan you **save** (80 − 56)!",
          },
        ],
        hints: [
          "**打七折** means you pay 70% (80 × 0.7 = 56), so you get **30% off**!",
          "Savings = 80 − 56 (or 80 × 0.3).",
        ],
        solution: [
          "Sale price at **打七折** = 80 × 0.7 = 56 yuan.",
          "Amount saved = 80 − 56 = **24** yuan.",
        ],
      },
      {
        id: "vegetables-fruits-p3-q10",
        kind: "short",
        difficulty: "core",
        guideRef: "market-dialogue",
        question:
          "Write the two-character Singapore/Malaysian Mandarin noun for a traditional **'wet market'** (borrowed from Malay *pasar*):",
        answer: {
          type: "text",
          accept: ["巴刹", "bāshā"],
          display: "巴刹 (bāshā)",
        },
        hints: [
          "Two characters pronounced *bāshā*.",
          "Equivalent to Mainland China's **菜市场**!",
        ],
        solution: [
          "Singapore's traditional wet market is **巴刹** (*bāshā*).",
        ],
      },
      {
        id: "vegetables-fruits-p3-q11",
        kind: "short",
        difficulty: "challenge",
        guideRef: "market-dialogue",
        question:
          "Read this conversation at a fruit shop:\n- 爸爸：**老板，榴莲怎么卖？**\n- 老板：**一盒三十五块新币，两盒六十块！**\n- 爸爸：**好，我买两盒榴莲，再来三斤四块钱一斤的山竹。给您一百块新币！**\nHow much change (**找多少钱**) in SGD does Dad receive back? Type a number.",
        answer: {
          type: "number",
          value: 28,
          display: "28",
        },
        hints: [
          "2 boxes of durian = **60** SGD (bundle deal!).",
          "3 jin of mangosteens = 3 × 4 = **12** SGD. Subtract (60 + 12) from **100**!",
        ],
        solution: [
          "Durian bundle (2 boxes) = 60 SGD; Mangosteens (3 × 4) = 12 SGD.",
          "Total bill = 60 + 12 = 72 SGD.",
          "Change from 100 SGD = 100 − 72 = **28** SGD (**找您二十八块新币**).",
        ],
      },
      {
        id: "vegetables-fruits-p3-q12",
        kind: "short",
        difficulty: "challenge",
        guideRef: "vegetables-vocab",
        question:
          "Read Auntie Mei's cooking blog:\n**今天中午我用三个西红柿和四个鸡蛋做了西红柿炒鸡蛋，还用一块豆腐和半斤蘑菇做了一碗热汤，孩子们都说好吃极了！**\nHow many **jin** of mushrooms did Auntie Mei put into the soup? Give your answer as a decimal (e.g. `1.5`).",
        answer: {
          type: "number",
          value: 0.5,
          display: "0.5",
        },
        hints: [
          "Look right before **蘑菇** (*mógu*, mushrooms): **半斤蘑菇**.",
          "What number is **半** (*bàn*)?",
        ],
        solution: [
          "**半斤蘑菇** means half a jin = **0.5** jin (250 g) of mushrooms.",
        ],
      },
      {
        id: "vegetables-fruits-p3-q13",
        kind: "written",
        difficulty: "core",
        guideRef: "bargaining-tai-le",
        marks: 5,
        question:
          "**IGCSE 0547 Complete Stall Dialogue Task (5 marks)**\nWrite a natural 6-line mini-dialogue (50–80 characters) between **小美 (Xiǎoměi)** and a market **老板 (Lǎobǎn)** buying mangoes and cucumbers. Include:\n1. Xiaomei asks how mangoes are sold (**怎么卖**).\n2. Seller states the price per **斤** and praises their taste (**又香又甜**).\n3. Xiaomei says it is a bit expensive (**有点儿贵**) and bargains (**便宜一点儿吧**).\n4. Seller gives a deal if she buys **两斤**, and asks **还要别的吗？**.\n5. Xiaomei adds **两根黄瓜**, asks the total (**一共多少钱**), pays, and gets change (**找您…**).",
        modelAnswer:
          "小美：老板，请问芒果怎么卖？\n老板：今天的芒果又香又甜，十块钱一斤！\n小美：有点儿贵，我买两斤，便宜一点儿吧！\n老板：好吧，两斤算你十八块！还要别的吗？\n小美：再来两根黄瓜吧，一共多少钱？给您三十块。\n老板：黄瓜三块，一共二十一块，找您九块！",
        markScheme: [
          {
            point: "Xiaomei asks mango price using 怎么卖 or 多少钱一斤.",
            keywords: ["芒果", "怎么卖", "多少钱"],
          },
          {
            point: "Seller quotes price per 斤 and describes taste with 又…又… or 甜/新鲜.",
            keywords: ["斤", "又", "甜", "香", "新鲜"],
          },
          {
            point: "Xiaomei uses 有点儿贵/太贵了 and bargains with 便宜一点儿.",
            keywords: ["贵", "便宜一点"],
          },
          {
            point: "Seller offers two-jin price and asks 还要别的吗.",
            keywords: ["两斤", "还要别的吗"],
          },
          {
            point: "Includes 两根黄瓜, 一共多少钱, and accurate change (找您…).",
            keywords: ["两根", "黄瓜", "一共", "找"],
          },
        ],
        hints: [
          "Make sure the arithmetic in your final two lines adds up accurately!",
          "Use **两根黄瓜** and **两斤芒果** (never *二*).",
        ],
        commonError:
          "Arithmetic mismatch between **一共**, amount paid, and **找您…**.",
      },
      {
        id: "vegetables-fruits-p3-q14",
        kind: "written",
        difficulty: "challenge",
        guideRef: "market-dialogue",
        marks: 6,
        question:
          "**IGCSE 0547 Comparative Essay — 巴刹与超市 (6 marks)**\nWrite a 90–130 character article in Simplified Chinese comparing shopping at a traditional Singapore wet market (**巴刹**) vs a modern supermarket (**超市**). You MUST cover:\n1. Who in your family prefers the **巴刹** and why.\n2. Who prefers the **超市** and why (e.g. air-conditioning **冷气**, **打折**).\n3. Use at least ONE **比** comparison (e.g. **巴刹的蔬菜比超市新鲜 / 便宜**).\n4. Use **虽然…但是…** or **不但…而且…**.\n5. Describe an item you bought recently with its weight/classifier and price in **块/新币**.\n6. Conclude which place YOU prefer and why.",
        modelAnswer:
          "在新加坡，人们可以去巴刹或者超市买菜。奶奶最喜欢早上六点去巴刹，因为巴刹的青菜和豆腐比超市新鲜，而且可以跟老板讲价，买得多就便宜一点儿。妈妈平时很忙，喜欢周末去超市，因为超市不但有冷气很舒服，而且水果常常打八折。上个星期天我在超市买了一盒十二块新币的甜草莓。虽然巴刹有一点儿热，但是我更喜欢去巴刹，因为那里非常热闹！",
        markScheme: [
          {
            point: "Explains why a family member likes the 巴刹 (freshness, bargaining, atmosphere).",
            keywords: ["巴刹", "新鲜", "便宜"],
          },
          {
            point: "Explains why a family member likes the 超市 (air-con, convenience, discounts).",
            keywords: ["超市", "舒服", "打", "方便", "冷气"],
          },
          {
            point: "Uses a grammatical 比 comparison (with no 很 before the adjective!).",
            keywords: ["比"],
          },
          {
            point: "Uses paired connectors 虽然…但是… or 不但…而且….",
            keywords: ["虽然", "但是", "不但", "而且"],
          },
          {
            point: "Mentions a specific recent purchase with classifier and price (块/元/新币).",
            keywords: ["买了", "斤", "公斤", "盒", "串", "块", "新币", "元"],
          },
          {
            point: "States personal preference with a clear reason (更喜欢 + 因为).",
            keywords: ["喜欢", "觉得", "因为"],
          },
        ],
        hints: [
          "Double-check your **比** sentence: write **巴刹的青菜比超市新鲜** (NO **很** before **新鲜**!).",
          "Include both halves of **虽然…但是…** and **不但…而且…**.",
        ],
        commonError:
          "Writing *比超市很新鲜* (putting **很** inside a **比** comparison).",
      },
    ],
  },

  {
    id: "vegetables-fruits-p4",
    title: "Practice Paper 4 · Written Mastery, Grammar Surgery & IGCSE Market Tasks",
    questions: [
      {
        id: "vegetables-fruits-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "fruits-vocab",
        marks: 2,
        question:
          "**Botanical Radical Detective & Taste Description (2 marks)**\n1. Explain what the radicals **艹** (top) and **木** (left) tell you about Chinese fruit characters, and give **one example fruit** (Hanzi + toned Pinyin) for EACH radical.\n2. Write **one** grammatical Mandarin sentence describing the taste or freshness of a fruit using **很** or **又…又…** (with NO **是**).",
        hints: [
          "Compare herbaceous berries/vines (**草莓**, **葡萄**, **苹果**, **芒果**) with woody tree fruits (**橙子**, **桃子**, **榴莲**, **木瓜**).",
          "Link Subject + **很** + Adjective or Subject + **又 + Adj 1 + 又 + Adj 2** directly — never insert **是**!",
        ],
        modelAnswer:
          "1. **艹** (the grass/plant top radical) marks berries, vines, and herbaceous plants — e.g. **草莓** (*cǎoméi*, strawberry) or **葡萄** (*pútao*, grape). **木** (the tree/wood radical on the left) marks fruits that grow on woody trees — e.g. **橙子** (*chéngzi*, orange) or **桃子** (*táozi*, peach).\n2. **这盒草莓又新鲜又甜。** (*Zhè hé cǎoméi yòu xīnxiān yòu tián.* — This punnet of strawberries is both fresh and sweet.) *(Any accurate sentence such as **西瓜很甜** is equally valid.)*",
        markScheme: [
          {
            point: "Explains both radicals (艹 = grass/plant/vine; 木 = tree/wood) and gives one accurate fruit example for each.",
            keywords: ["艹", "木", "grass", "plant", "vine", "tree", "草莓", "葡萄", "苹果", "芒果", "橙子", "桃子", "榴莲", "木瓜", "cǎoméi", "pútao", "chéngzi", "táozi"],
          },
          {
            point: "Writes a grammatical Mandarin sentence describing a fruit using 很 or 又…又… with NO 是 before the adjective.",
            keywords: ["很", "又", "甜", "新鲜", "多汁", "香", "好吃", "tián", "xīnxiān", "yòu"],
          },
        ],
        commonError:
          "Writing *草莓是很甜* (inserting **是** before an adjective) or swapping **艹** and **木** examples (e.g. putting **橙子** under **艹**).",
      },
      {
        id: "vegetables-fruits-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "vegetables-vocab",
        marks: 3,
        question:
          "**Regional Produce Synonyms & Healthy Diet Advice (3 marks)**\n1. Write **both** Mandarin nouns for *'tomato'* (Northern China + Singapore/Southern China) and **both** nouns for *'potato'* (textbook + Singapore packaging).\n2. Explain in English why dropping **胡** from **胡萝卜** (*húluóbo*) changes the vegetable.\n3. Write **one** Mandarin sentence advising Year 8 classmates to eat more greens and drink less cola (**多吃 / 少喝**).",
        hints: [
          "Recall the two Singapore vs Northern China synonym pairs: **西红柿 / 番茄** and **土豆 / 马铃薯**.",
          "Put **多** and **少** directly BEFORE the verbs **吃** and **喝** — NEVER after them!",
        ],
        modelAnswer:
          "1. Tomato: **西红柿** (*xīhóngshì*) and **番茄** (*fānqié*). Potato: **土豆** (*tǔdòu*) and **马铃薯** (*mǎlíngshǔ*).\n2. Plain **萝卜** (*luóbo*) means **white radish (daikon)**, NOT orange carrot; keeping **胡** specifies **carrot** (**胡萝卜**).\n3. **我们应该多吃青菜，少喝可乐，这样对身体很好。** (*Wǒmen yīnggāi duō chī qīngcài, shǎo hē kělè, zhèyàng duì shēntǐ hěn hǎo.*)",
        markScheme: [
          {
            point: "Gives both tomato nouns (西红柿 & 番茄) and both potato nouns (土豆 & 马铃薯).",
            keywords: ["西红柿", "番茄", "土豆", "马铃薯", "xīhóngshì", "fānqié", "tǔdòu", "mǎlíngshǔ"],
          },
          {
            point: "Explains that plain 萝卜 means white radish/daikon rather than orange carrot.",
            keywords: ["radish", "white", "daikon", "carrot", "萝卜", "胡萝卜", "luóbo", "húluóbo"],
          },
          {
            point: "Writes a grammatical advice sentence putting 多 before 吃 (多吃青菜) and 少 before 喝 (少喝可乐).",
            keywords: ["多吃", "青菜", "少喝", "可乐", "duō chī", "shǎo hē"],
          },
        ],
        commonError:
          "Writing *吃多青菜，喝少可乐* (copying English 'eat more / drink less' word order) or forgetting the Singapore synonym **马铃薯**.",
      },
      {
        id: "vegetables-fruits-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "fruits-vocab",
        marks: 3,
        question:
          "**Shape & Container Classifier Precision (3 marks)**\nTranslate ALL THREE phrases into Simplified Chinese using the most natural **shape or container measure word** for each fruit (do **NOT** use generic **个**!):\n1. *'two bunches of sweet purple grapes'*\n2. *'three single ripe bananas'*\n3. *'one slice of juicy watermelon'*",
        hints: [
          "Match the three exact classifiers: bunch (**串** *chuàn*), single stick-like banana (**根** *gēn*), and slice (**块** *kuài*).",
          "Watch **两 vs 二** in Phrase 1 (**两串**, NEVER *二串*!) and place modifiers before the noun with **的** where needed.",
        ],
        modelAnswer:
          "1. **两串很甜的紫葡萄** *(or **两串甜紫葡萄** — liǎng chuàn hěn tián de zǐ pútao)*\n2. **三根熟了的香蕉** *(or **三根熟香蕉** — sān gēn shú le de xiāngjiāo)*\n3. **一块多汁的西瓜** *(yí kuài duōzhī de xīguā)*",
        markScheme: [
          {
            point: "Translates phrase 1 accurately with 两 (not 二), classifier 串, 甜/紫, and 葡萄.",
            keywords: ["两串", "葡萄", "甜", "紫", "liǎng chuàn", "pútao"],
          },
          {
            point: "Translates phrase 2 accurately with 三根, 熟(了的), and 香蕉.",
            keywords: ["三根", "熟", "香蕉", "sān gēn", "shú", "xiāngjiāo"],
          },
          {
            point: "Translates phrase 3 accurately with 一块, 多汁(的), and 西瓜.",
            keywords: ["一块", "多汁", "西瓜", "yí kuài", "duōzhī", "xīguā"],
          },
        ],
        commonError:
          "Using *二串* instead of **两串**, defaulting to generic **个**, or mixing up **根** (single banana) with **串** (bunch).",
      },
      {
        id: "vegetables-fruits-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "money-weights",
        marks: 3,
        question:
          "**Chinese Money Rules — Written Tags, Shorthand & 两 vs 二 (3 marks)**\n1. Write **¥18.40** in BOTH formal **written price-tag Mandarin** (**元 / 角**) AND natural **spoken shorthand** (**块**, dropping **毛**).\n2. Explain why **¥6.05** MUST be said **六块零五分** instead of **六块五** (state what **六块五** actually means).\n3. Explain clearly why **两块二** (*liǎng kuài èr* = ¥2.20) uses **两** at the start but **二** at the end.",
        hints: [
          "Part 1: replace **元 / 角** with spoken **块** and drop **毛** at the end (no **钱**!).",
          "Part 3: check which '2' stands directly before a spoken measure word (**块**) and which '2' is left standing alone after **毛** drops!",
        ],
        modelAnswer:
          "1. Written price tag: **十八元四角** (*shíbā yuán sì jiǎo*). Spoken shorthand: **十八块四** (*shíbā kuài sì*).\n2. **六块五** omits the tenths unit **毛**, so it means **¥6.50** (**六块五毛**), NOT ¥6.05. Because the tenths (**角/毛**) place in ¥6.05 is empty (0), you MUST insert **零** (*líng*) and end with **分**: **六块零五分**.\n3. The first '2' sits directly before the measure word **块**, requiring **两** (**两块**). At the end, **毛** has been dropped, leaving '2' as a bare trailing numeral without a measure word — so it reverts to **二**: **两块二** (whereas keeping **毛** gives **两块两毛**).",
        markScheme: [
          {
            point: "Gives both 十八元四角 (written) and 十八块四 (spoken shorthand) accurately.",
            keywords: ["十八元四角", "十八块四", "shíbā yuán sì jiǎo", "shíbā kuài sì"],
          },
          {
            point: "Explains that 六块五 = 6.50 (六块五毛) and that 6.05 requires 零 + 分 (六块零五分) for the empty tenths place.",
            keywords: ["6.50", "6.5", "零", "分", "毛", "tenths", "zero", "六块零五分"],
          },
          {
            point: "Explains that 两 precedes the explicit measure word 块, while bare trailing 二 appears once 毛 is dropped.",
            keywords: ["measure word", "classifier", "块", "毛", "dropped", "omitted", "bare", "两", "二"],
          },
        ],
        commonError:
          "Writing *十八块四钱* (ungrammatical without **毛**), or failing to mention that **毛** was dropped when explaining **两块二**.",
      },
      {
        id: "vegetables-fruits-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "bargaining-tai-le",
        marks: 4,
        question:
          "**Grammar Doctor — Repair Four Market & Diet Errors (4 marks)**\nEach Mandarin sentence below contains ONE or TWO classic Year 8 errors. Rewrite **ALL FOUR** sentences accurately in Simplified Chinese (and note what you fixed):\n1. *这些橙子是很甜又多汁。*\n2. *我们每天应该吃多蔬菜，吃少糖。*\n3. *老板，这个西瓜有点儿便宜吧！*\n4. *我要买二斤苹果，一共九块五钱。*",
        hints: [
          "Sentence 1: check **是** and **很** before **又…又…**; Sentence 2: check **多 / 少** relative to **吃**.",
          "Sentence 3: swap **有点儿 + Adj** for the bargaining request frame **Adj + 一点儿**; Sentence 4: check **二斤** AND **九块五钱**!",
        ],
        modelAnswer:
          "1. **这些橙子又甜又多汁。** *(Remove **是** and **很**; pair both adjectives directly with **又…又…**.)*\n2. **我们每天应该多吃蔬菜，少吃糖。** *(Move adverbial **多** and **少** BEFORE the verb **吃**.)*\n3. **老板，这个西瓜便宜一点儿吧！** *(Put **一点儿** AFTER **便宜** for a bargaining request — never use complaining **有点儿** before **便宜**.)*\n4. **我要买两斤苹果，一共九块五。** *(or **一共九块五毛钱** — change *二斤* to **两斤**, and either drop **钱** or restore **毛** before **钱**!)*",
        markScheme: [
          {
            point: "Fixes sentence 1 by removing 是 and 很 and pairing adjectives cleanly with 又…又…: 这些橙子又甜又多汁.",
            keywords: ["这些橙子", "又甜又多汁", "yòu tián yòu duōzhī"],
          },
          {
            point: "Fixes sentence 2 by moving 多 and 少 before 吃: 我们每天应该多吃蔬菜，少吃糖.",
            keywords: ["多吃蔬菜", "少吃糖", "duō chī", "shǎo chī"],
          },
          {
            point: "Fixes sentence 3 by using 便宜一点儿吧 (moving 一点儿 after 便宜 and removing 有点儿).",
            keywords: ["便宜一点儿", "便宜一点", "piányi yìdiǎnr", "piányi yìdiǎn"],
          },
          {
            point: "Fixes BOTH errors in sentence 4: replaces 二斤 with 两斤 and replaces 九块五钱 with 九块五 or 九块五毛钱.",
            keywords: ["两斤", "九块五", "九块五毛钱", "liǎng jīn"],
          },
        ],
        commonError:
          "Fixing *二斤 → 两斤* in sentence 4 while overlooking the ungrammatical *九块五钱* (missing **毛** before **钱**).",
      },
      {
        id: "vegetables-fruits-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "money-weights",
        marks: 4,
        question:
          "**Tiong Bahru 巴刹 Multi-Unit Bill & Change (4 marks)**\nRead this wet-market price board carefully:\n- **胡萝卜**：**四块四一公斤** *(watch the unit!)*\n- **青菜**：**三块二一斤**\n- **豆腐**：**两块钱一块**（买两块**三块五**）\n\nGrandma buys **一斤半胡萝卜**, **一公斤青菜**, and **两块豆腐**, and hands the seller a **二十块新币** note.\nShow your step-by-step calculation for **each of the three items**, the **total bill (一共)**, and write what the seller says in **Mandarin** when handing back the exact change (**找您…**).",
        hints: [
          "Carrots are **4.40 per 公斤** (= **2.20 per 斤**); Grandma buys **一斤半** (1.5 jin)! Greens are **3.20 per 斤**; Grandma buys **一公斤** (2 jin)!",
          "Use the bundle price (**三块五** = 3.50) for two blocks of tofu, add all three subtotals, then subtract from 20.00.",
        ],
        modelAnswer:
          "1. **胡萝卜** (carrots): 4.40 per 公斤 ÷ 2 = 2.20 per 斤. Grandma buys **一斤半** (1.5 斤) → 1.5 × 2.20 = **S$3.30** (**三块三**).\n2. **青菜** (greens): **一公斤** = 2 斤 × 3.20 per 斤 = **S$6.40** (**六块四**).\n3. **豆腐** (tofu): Bundle deal for **两块** = **S$3.50** (**三块五**). Total bill (**一共**) = 3.30 + 6.40 + 3.50 = **S$13.20** (**十三块二**).\n4. Change from S$20.00 = 20.00 − 13.20 = **S$6.80**. Seller says: **一共十三块二，找您六块八（新币）！** *(or **找您六块八毛钱！** — Yígòng shísān kuài èr, zhǎo nín liù kuài bā!)*",
        markScheme: [
          {
            point: "Converts carrot price from 4.40/公斤 to 2.20/斤 and computes 1.5 jin = S$3.30.",
            keywords: ["2.2", "2.20", "3.3", "3.30", "三块三"],
          },
          {
            point: "Converts 一公斤 of greens to 2 斤 and computes 2 × 3.20 = S$6.40.",
            keywords: ["6.4", "6.40", "六块四"],
          },
          {
            point: "Applies the S$3.50 two-block tofu deal and calculates the exact total S$13.20 (一共十三块二).",
            keywords: ["3.5", "3.50", "13.2", "13.20", "十三块二"],
          },
          {
            point: "Calculates exact change S$6.80 (20 − 13.20) and writes natural Mandarin using 找您六块八 (or 找您六块八毛钱).",
            keywords: ["6.8", "6.80", "找您", "六块八", "zhǎo nín", "liù kuài bā"],
          },
        ],
        commonError:
          "Forgetting to halve the per-公斤 price of carrots (computing 4.40 × 1.5 = 6.60), missing the 2-for-S$3.50 tofu bundle, or writing **一共** instead of **找您六块八**.",
      },
      {
        id: "vegetables-fruits-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "bargaining-tai-le",
        marks: 4,
        question:
          "**Supermarket Discount Showdown & Pronunciation Trap (4 marks)**\nTwo supermarkets sell the exact same box of Japanese strawberries (original price **S$30** per box):\n- **超市甲 (Supermarket A)**：今天**打八折** (*dǎ bā zhé*)。\n- **超市乙 (Supermarket B)**：今天**打八五折** (*dǎ bāwǔ zhé*)，买两盒再**减四块** (*S$4 off the total for 2 boxes*)。\n\n1. Calculate the total cost of **2 boxes** at Supermarket A and at Supermarket B, and state clearly which supermarket is cheaper and by how much.\n2. Explain in English how Chinese **打N折** works, AND write the exact tone-marked Pinyin for **便宜** (*cheap*), naming the common pronunciation trap.",
        hints: [
          "Remember **打八折** = multiply by 0.8 (pay 80%), and **打八五折** = multiply by 0.85 (pay 85%) — then subtract S$4 at Supermarket B!",
          "Watch how **便** is pronounced differently in **便宜** vs **方便** (*fāngbiàn*).",
        ],
        modelAnswer:
          "1. **Supermarket A (打八折 = pay 80%)**: 1 box = 30 × 0.8 = S$24 → 2 boxes = **S$48**.\n2. **Supermarket B (打八五折 = pay 85%, minus S$4 for 2 boxes)**: 1 box = 30 × 0.85 = S$25.50 → 2 boxes = S$51 − S$4 = **S$47**.\n3. **Comparison**: **Supermarket B** is cheaper by **S$1** (S$47 vs S$48).\n4. **Discount rule & Pinyin**: Chinese **打N折** states the fraction you **PAY** (N/10 of the original price), NOT the percentage taken off (e.g. **打八折** = pay 80% = 20% off). The accurate Pinyin for **便宜** is **piányi** (2nd tone + neutral), NEVER *biànyí* (the trap comes from **方便** *fāngbiàn*!).",
        markScheme: [
          {
            point: "Calculates Supermarket A total for 2 boxes at 打八折 = S$48 (24 × 2).",
            keywords: ["24", "48", "0.8", "80%"],
          },
          {
            point: "Calculates Supermarket B total for 2 boxes at 打八五折 minus S$4 = S$47 (25.50 × 2 − 4).",
            keywords: ["25.5", "25.50", "51", "47", "0.85", "85%"],
          },
          {
            point: "Concludes that Supermarket B (超市乙) is cheaper by S$1.",
            keywords: ["b", "超市乙", "1", "cheaper", "one"],
          },
          {
            point: "Explains 打N折 as the percentage paid (not taken off) AND gives piányi (noting the biàn / 方便 trap).",
            keywords: ["pay", "paid", "piányi", "biàn", "方便"],
          },
        ],
        commonError:
          "Interpreting **打八折** as 80% off (paying S$6 per box!), forgetting to subtract the extra S$4 at Supermarket B, or writing *biànyí* / *piànyí* instead of **piányi**.",
      },
      {
        id: "vegetables-fruits-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "market-dialogue",
        marks: 4,
        question:
          "**IGCSE Reading Comprehension — Tiong Bahru Morning Trip (4 marks)**\nRead this message from Linlin (**琳琳**) to her Beijing penpal and answer ALL FOUR questions in **English** (1 mark each):\n\n> **星期六早上七点半，我跟妈妈一起去中峇鲁（Tiong Bahru）巴刹买菜。虽然巴刹没有冷气，而且人很多，但是早上的青菜、西红柿和豆腐非常新鲜，价格也比超市便宜得多。我们买了一公斤土豆、两盒草莓和一串香蕉。妈妈跟水果摊的阿姨讲价，阿姨不但给我们便宜了三块新币，还送了我一个很甜的芒果！晚上回家以后，我帮妈妈做了西红柿炒鸡蛋和白菜豆腐汤，全家人都说好吃极了！**\n\n1. Give **two drawbacks** AND **two advantages** of the Tiong Bahru wet market mentioned by Linlin.\n2. List the **three items** they bought with their **exact quantities / weights**.\n3. What **two generous things** did the fruit-stall auntie do after Mum bargained?\n4. Which **two dishes** did Linlin help her mum cook for dinner?",
        hints: [
          "Question 1: scan the **虽然…但是…** sentence for drawbacks (before **但是**) and advantages (after **但是**).",
          "Question 2–4: watch exact weights (**一公斤**, **两盒**, **一串**), **不但…还…** for Auntie's generosity, and the final dinner sentence!",
        ],
        modelAnswer:
          "1. **Drawbacks**: There is no air-conditioning (**没有冷气**) and it is very crowded (**人很多**). **Advantages**: The morning greens, tomatoes, and tofu are very fresh (**非常新鲜**), and the prices are much cheaper than the supermarket's (**价格比超市便宜得多**).\n2. **Three purchases**: **1 kilogram** (2 jin) of potatoes (**一公斤土豆**), **2 punnets/boxes** of strawberries (**两盒草莓**), and **1 bunch** of bananas (**一串香蕉**).\n3. **Fruit-stall auntie**: She knocked **S$3** off the price (**便宜了三块新币**) AND gave Linlin **one very sweet mango for free** (**送了一个很甜的芒果**).\n4. **Two dinner dishes**: **Stir-fried tomato and scrambled eggs** (**西红柿炒鸡蛋**) and **Chinese cabbage and tofu soup** (**白菜豆腐汤**).",
        markScheme: [
          {
            point: "Names both drawbacks (no air-con, crowded) and both advantages (very fresh produce, much cheaper than supermarket).",
            keywords: ["air", "crowded", "many people", "fresh", "cheaper", "supermarket"],
          },
          {
            point: "Lists all three items with exact amounts: 1 kg potatoes, 2 punnets/boxes strawberries, 1 bunch bananas.",
            keywords: ["1 kg", "1kg", "kilogram", "potato", "2", "strawberr", "bunch", "banana"],
          },
          {
            point: "Identifies both actions: discounted S$3 and gifted one sweet mango for free.",
            keywords: ["3", "discount", "cheaper", "off", "free", "gave", "gift", "mango"],
          },
          {
            point: "Identifies both dinner dishes: stir-fried tomato with eggs and Chinese cabbage & tofu soup.",
            keywords: ["tomato", "egg", "cabbage", "tofu", "soup"],
          },
        ],
        commonError:
          "Translating **一公斤土豆** as 'one potato' or '500 g of potatoes', or missing the second half of **不但…还…** (the free sweet mango!).",
      },
      {
        id: "vegetables-fruits-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "bargaining-tai-le",
        marks: 5,
        question:
          "**IGCSE 0547 Market Roleplay Script — Oranges & Tofu (5 marks)**\nWrite a lively 6-line dialogue (55–85 characters) in Simplified Chinese between **大伟 (Dàwěi)** and a wet-market **叔叔 (Shūshu)** buying oranges and tofu. Cover ALL FIVE requirements:\n1. Dawei greets Uncle politely and asks how oranges (**橙子**) are sold (**怎么卖** or **多少钱一斤**).\n2. Uncle praises the oranges using **又…又…** (e.g. **又甜又多汁**) and quotes a price per **斤**.\n3. Dawei says they are slightly pricey (**有点儿贵**) and bargains politely for **一公斤** (**两斤**) using **便宜一点儿吧 / 可以便宜一点儿吗**.\n4. Uncle agrees to a discounted price and asks **还要别的吗？**; Dawei uses **再来…** to add **两块豆腐**.\n5. Dawei says **够了**, asks the total (**一共多少钱**), hands over money (**给您…**), and Uncle gives **arithmetically accurate change** (**找您…**).",
        hints: [
          "Keep your arithmetic crystal clear: e.g. oranges 6 yuan/jin → 2 jin bargained to 10 yuan + 2 blocks of tofu (4 yuan) = 14 yuan; pay 20 → 6 yuan change!",
          "Double-check **两斤**, **两块豆腐**, **有点儿贵** (BEFORE adj), and **便宜一点儿** (AFTER adj)!",
        ],
        modelAnswer:
          "大伟：叔叔您好！请问今天的橙子怎么卖？\n叔叔：今天的橙子又甜又多汁，六块钱一斤！\n大伟：六块有点儿贵！我买一公斤，可以便宜一点儿吗？\n叔叔：好吧，两斤算你十块钱！还要别的吗？\n大伟：再来两块豆腐吧，够了。一共多少钱？给您二十块钱。\n叔叔：两块豆腐四块，一共十四块钱，找您六块！",
        markScheme: [
          {
            point: "Dawei greets Uncle politely (叔叔/您好) and asks orange price using 怎么卖 or 多少钱一斤.",
            keywords: ["叔叔", "橙子", "怎么卖", "多少钱"],
          },
          {
            point: "Uncle praises oranges with 又…又… (e.g. 又甜又多汁/又新鲜又甜) and states a per-斤 price.",
            keywords: ["又", "甜", "多汁", "新鲜", "斤"],
          },
          {
            point: "Dawei uses 有点儿贵 and bargains politely for 一公斤/两斤 using 便宜一点儿.",
            keywords: ["有点儿贵", "有点贵", "一公斤", "两斤", "便宜一点"],
          },
          {
            point: "Uncle agrees to a lower deal, asks 还要别的吗, and Dawei adds 两块豆腐 with 再来.",
            keywords: ["还要别的吗", "再来", "两块", "豆腐"],
          },
          {
            point: "Includes 够了, 一共多少钱, payment (给您…), and arithmetically accurate change (找您…).",
            keywords: ["够了", "一共", "给您", "找您", "找"],
          },
        ],
        commonError:
          "Writing *二块豆腐* or *二斤* instead of **两**, putting *一点儿贵* / *有点儿便宜*, or having numbers in **一共**, payment, and **找您…** fail to add up.",
      },
      {
        id: "vegetables-fruits-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "market-dialogue",
        marks: 6,
        question:
          "**IGCSE 0547 Extended Letter — 给北京笔友的一封信 (6 marks)**\nWrite a 95–135 character letter in Simplified Chinese to your Beijing penpal **小明** introducing Singapore's tropical fruit culture and your family's healthy shopping habits. Cover ALL SIX bullet points:\n1. Introduce **two tropical fruits** popular in Singapore (e.g. **榴莲**, **山竹**, **芒果**, **木瓜**) and describe their taste using **又…又…** or **一点儿也不…**.\n2. Share your family's opinion of **榴莲** using **虽然…但是…**.\n3. Explain where your family usually buys fresh produce (**巴刹** vs **超市**) using ONE grammatical **比** comparison (remember: NO **很** before the adjective!).\n4. Describe one recent purchase with an accurate weight/classifier (**斤 / 公斤 / 盒 / 串 / 根**) and price in **新币 / 块** (mentioning **讲价** or **打折**).\n5. Give healthy eating advice using **多吃…少吃…** and **对身体很好**.\n6. End with a friendly question asking Xiaoming about his favourite fruit or **菜市场** in Beijing.",
        hints: [
          "Structure cleanly: Greeting (**小明：你好！**) → Singapore fruits & durian (**虽然…但是…**) → **巴刹 vs 超市** (**比** + recent purchase) → healthy diet (**多吃…少吃…**) → closing question!",
          "Proofread every trap before finishing: NO **是** before adjectives, NO **很** inside **比**, **多/少** BEFORE **吃**, and **两** before measure words!",
        ],
        modelAnswer:
          "小明：\n你好！新加坡有很多种热带水果，我最喜欢吃芒果和山竹，芒果又香又甜，山竹一点儿也不酸。虽然榴莲的味道有点儿重，但是爸爸觉得它是“水果之王”，非常好吃！我们家周末常去巴刹买菜，因为巴刹的青菜和西红柿比超市新鲜得多。上个星期天我跟妈妈去超市买了两盒打八折的草莓，一共十六块新币。医生说我们应该多吃蔬菜和水果，少吃糖，对身体很好。你最喜欢吃什么水果？北京的菜市场热闹吗？\n祝好！\n你的朋友",
        markScheme: [
          {
            point: "Introduces two Singapore tropical fruits and describes taste accurately with 又…又… or 一点儿也不….",
            keywords: ["榴莲", "山竹", "芒果", "木瓜", "菠萝", "又", "一点儿也不", "甜", "香", "酸"],
          },
          {
            point: "Gives family views on 榴莲 using both halves of 虽然…但是….",
            keywords: ["虽然", "但是", "榴莲"],
          },
          {
            point: "Contrasts 巴刹 and 超市 using a grammatical 比 comparison (no 很 before the adjective).",
            keywords: ["巴刹", "超市", "比"],
          },
          {
            point: "Mentions a recent purchase with accurate classifier/weight, price in 块/新币, and 讲价 or 打折.",
            keywords: ["买了", "斤", "公斤", "盒", "串", "根", "块", "新币", "打", "折", "讲价", "便宜"],
          },
          {
            point: "Gives healthy eating advice using pre-verbal 多吃 / 少吃 and 对身体(很)好.",
            keywords: ["多吃", "少吃", "对身体", "健康", "营养"],
          },
          {
            point: "Includes letter framing (greeting to 小明) and a closing question about Beijing's fruit or 菜市场.",
            keywords: ["小明", "吗", "什么", "菜市场", "北京"],
          },
        ],
        commonError:
          "Putting **很** inside the **比** comparison (*比超市很新鲜* ✗), omitting **但是** after **虽然**, writing *吃多蔬菜*, or forgetting to ask Xiaoming a closing question.",
      },
    ],
  },
];
