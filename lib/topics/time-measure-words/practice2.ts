import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "time-measure-words-p3",
    title: "Practice Paper 3 · Singapore Contexts, Classifiers & Extended Writing",
    questions: [
      {
        id: "time-measure-words-p3-q01",
        kind: "short",
        difficulty: "warmup",
        guideRef: "dates-days",
        question: "Write **'1st January'** (New Year's Day) in Mandarin (Hanzi or Pinyin):",
        answer: {
          type: "text",
          accept: [
            "一月一号",
            "一月一日",
            "yīyuè yī hào",
            "yīyuè yī rì",
            "yī yuè yī hào",
            "yī yuè yī rì",
          ],
          display: "一月一日 / 一月一号 (yīyuè yī rì / hào)",
        },
        hints: [
          "Month 1 (一月) + 1st date (一号 / 一日).",
        ],
        solution: [
          "Big-to-small: **一月** (January) + **一日 / 一号** (1st) = **一月一日**.",
        ],
      },
      {
        id: "time-measure-words-p3-q02",
        kind: "short",
        difficulty: "warmup",
        guideRef: "dates-days",
        question: "Translate into Mandarin (Hanzi or Pinyin): **'the day after tomorrow'** (2 characters):",
        answer: {
          type: "text",
          accept: ["后天", "hòutiān"],
          display: "后天 (hòutiān)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["明天", "míngtiān"] },
            feedback: "明天 is 'tomorrow' (+1 day). 'The day after tomorrow' (+2 days) uses 后 (behind/after): 后天!",
          },
        ],
        hints: [
          "Pair 后 (hòu, after) with 天 (tiān, day).",
        ],
        solution: [
          "**后天** (*hòutiān*) means the day after tomorrow.",
        ],
      },
      {
        id: "time-measure-words-p3-q03",
        kind: "short",
        difficulty: "core",
        guideRef: "er-vs-liang",
        question: "Write the number **350** in formal Mandarin characters (do NOT abbreviate **十**):",
        answer: {
          type: "text",
          accept: ["三百五十", "sānbǎi wǔshí"],
          display: "三百五十 (sānbǎi wǔshí)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["三百零五十"] },
            feedback: "There is no internal zero gap between hundreds and tens in 350 — write 三百五十!",
          },
        ],
        hints: [
          "3 hundreds = 三百.",
          "5 tens = 五十 (no 零 needed because the tens slot is non-zero!).",
        ],
        solution: [
          "**三百** (300) + **五十** (50) = **三百五十** (*sānbǎi wǔshí*).",
        ],
      },
      {
        id: "time-measure-words-p3-q04",
        kind: "short",
        difficulty: "core",
        guideRef: "er-vs-liang",
        question: "Translate into Mandarin (Hanzi or Pinyin): **'the first lesson / Period 1'** (using ordinal prefix **第** and **节课**):",
        answer: {
          type: "text",
          accept: ["第一节课", "dì-yī jié kè", "dì yī jié kè"],
          display: "第一节课 (dì-yī jié kè)",
        },
        hints: [
          "Use the ordinal prefix 第 (dì) + 一 (first).",
          "Follow with 节课 (jié kè, class period).",
        ],
        solution: [
          "**第一** (*dì-yī*, 1st) + **节课** (*jié kè*, lesson period) = **第一节课**.",
        ],
      },
      {
        id: "time-measure-words-p3-q05",
        kind: "short",
        difficulty: "core",
        guideRef: "core-measure-words",
        question: "Translate into Mandarin (Hanzi or Pinyin): **'a plate of dumplings'** (use **饺子** *jiǎozi*):",
        answer: {
          type: "text",
          accept: ["一盘饺子", "yì pán jiǎozi", "yī pán jiǎozi"],
          display: "一盘饺子 (yì pán jiǎozi)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["一杯饺子", "一本饺子"] },
            feedback: "Use the flat-dish/plate classifier 盘 (pán — vessel radical 皿 at the bottom): 一盘饺子!",
          },
        ],
        hints: [
          "Plate / dish is 盘 (pán).",
          "Combine 一 + 盘 + 饺子!",
        ],
        solution: [
          "**一** + **盘** (*pán*, plate) + **饺子** (*jiǎozi*) = **一盘饺子**.",
        ],
      },
      {
        id: "time-measure-words-p3-q06",
        kind: "short",
        difficulty: "core",
        guideRef: "core-measure-words",
        question: "Translate into Mandarin (Hanzi or Pinyin): **'two cups of iced water'** (use **冰水** *bīngshuǐ*):",
        answer: {
          type: "text",
          accept: ["两杯冰水", "liǎng bēi bīngshuǐ"],
          display: "两杯冰水 (liǎng bēi bīngshuǐ)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["二杯冰水", "liǎng wǎn bīngshuǐ"] },
            feedback: "Use 两 (not 二) before the cup/glass classifier 杯 (bēi): 两杯冰水!",
          },
        ],
        hints: [
          "Standalone '2' before a classifier takes 两.",
          "Cup/glass is 杯 (bēi).",
        ],
        solution: [
          "**两** + **杯** + **冰水** = **两杯冰水** (*liǎng bēi bīngshuǐ*).",
        ],
      },
      {
        id: "time-measure-words-p3-q07",
        kind: "short",
        difficulty: "core",
        guideRef: "clothing-animal-classifiers",
        question: "Translate into Mandarin (Hanzi or Pinyin): **'two pairs of trousers'** (use **裤子** *kùzi*):",
        answer: {
          type: "text",
          accept: ["两条裤子", "liǎng tiáo kùzi"],
          display: "两条裤子 (liǎng tiáo kùzi)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["两双裤子", "二条裤子"] },
            feedback: "English says 'pairs of trousers', whereas Mandarin uses the long-garment classifier 条 (with 两!): 两条裤子!",
          },
        ],
        hints: [
          "Don't fall for English 'pairs' — trousers take 条 (tiáo), never 双!",
          "Use 两 before 条.",
        ],
        solution: [
          "**两** + **条** + **裤子** = **两条裤子** (*liǎng tiáo kùzi*).",
        ],
      },
      {
        id: "time-measure-words-p3-q08",
        kind: "short",
        difficulty: "core",
        guideRef: "clothing-animal-classifiers",
        question: "Read this pet-shop inventory:\n> **店里有四只小狗、三只白猫、五条金鱼和两只小鸟。**\n\nHow many animals in the shop are counted with the classifier **只** (*zhī*)? (Give a single number!)",
        answer: {
          type: "number",
          value: 9,
        },
        hints: [
          "Skip 五条金鱼 (5 goldfish), because fish take 条!",
          "Add the puppies (四只) + white cats (三只) + little birds (两只).",
        ],
        solution: [
          "4 puppies (**四只小狗**) + 3 cats (**三只白猫**) + 2 birds (**两只小鸟**) = **9** animals counted with **只** (the 5 goldfish use **条**).",
        ],
      },
      {
        id: "time-measure-words-p3-q09",
        kind: "short",
        difficulty: "core",
        guideRef: "demonstratives-duration",
        question: "Translate into Mandarin (Hanzi or Pinyin): **'which MRT ticket?'** (use **哪** + classifier + **地铁票**):",
        answer: {
          type: "text",
          accept: ["哪张地铁票", "nǎ zhāng dìtiěpiào", "nǎ zhāng dìtiě piào"],
          display: "哪张地铁票 (nǎ zhāng dìtiěpiào)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["那张地铁票", "哪地铁票"] },
            feedback: "Use 哪 (nǎ, which — with mouth radical 口) + flat classifier 张: 哪张地铁票!",
          },
        ],
        hints: [
          "Use 哪 (which, with 口) rather than 那 (that).",
          "Tickets are flat cards, so insert 张 (zhāng) before 地铁票!",
        ],
        solution: [
          "**哪** + **张** + **地铁票** = **哪张地铁票** (*nǎ zhāng dìtiěpiào*).",
        ],
      },
      {
        id: "time-measure-words-p3-q10",
        kind: "short",
        difficulty: "core",
        guideRef: "demonstratives-duration",
        question: "Translate into Mandarin (Hanzi or Pinyin): **'two weeks'** (a duration of 2 weeks, using **星期**):",
        answer: {
          type: "text",
          accept: ["两个星期", "liǎng gè xīngqī", "liǎng ge xīngqī"],
          display: "两个星期 (liǎng gè xīngqī)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["星期二", "两星期", "二个星期"] },
            feedback: "星期二 means Tuesday! 'Two weeks' requires 两 + classifier 个 + 星期: 两个星期!",
          },
        ],
        hints: [
          "Unlike 天 and 年, 星期 MUST take the classifier 个 when counting weeks!",
          "Use 两 before 个: 两个星期.",
        ],
        solution: [
          "**两** + **个** + **星期** = **两个星期** (*liǎng gè xīngqī*).",
        ],
      },
      {
        id: "time-measure-words-p3-q11",
        kind: "short",
        difficulty: "core",
        guideRef: "dates-days",
        question: "Write the year **2026** in Mandarin characters (using **〇** or **零**, followed by **年**):",
        answer: {
          type: "text",
          accept: [
            "二〇二六年",
            "二零二六年",
            "èr líng èr liù nián",
          ],
          display: "二〇二六年 (èr líng èr liù nián)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["两〇两六年", "二〇二六个年"] },
            feedback: "Read calendar years digit by digit using 二 (never 两!) and NEVER put 个 before 年!",
          },
        ],
        hints: [
          "Read digit by digit: 2-0-2-6 + 年.",
          "Always use 二 (never 两) when reading year digits!",
        ],
        solution: [
          "Digits `2-0-2-6` + **年** = **二〇二六年** / **二零二六年** (*èr líng èr liù nián*).",
        ],
      },
      {
        id: "time-measure-words-p3-q12",
        kind: "short",
        difficulty: "core",
        guideRef: "demonstratives-duration",
        question: "Read: **坐地铁去学校要十五分钟，走路去学校要四十分钟。** How many **minutes faster** is taking the MRT than walking? (Give a number!)",
        answer: {
          type: "number",
          value: 25,
        },
        hints: [
          "MRT duration: 十五分钟 = 15 minutes.",
          "Walking duration: 四十分钟 = 40 minutes. Subtract 15 from 40!",
        ],
        solution: [
          "40 minutes (**四十分钟**) − 15 minutes (**十五分钟**) = **25** minutes faster.",
        ],
      },
      {
        id: "time-measure-words-p3-q13",
        kind: "written",
        difficulty: "core",
        guideRef: "clothing-animal-classifiers",
        marks: 4,
        question:
          "**IGCSE 0547 Hawker Centre & Bookshop Note:**\nWrite **4 complete Mandarin sentences** describing what your family did on Saturday:\n1. State Saturday's date (e.g. **十一月十四号星期六**);\n2. Say you bought **2 Chinese books** and **1 dictionary** at a bookshop;\n3. Say your sister bought **1 shirt** and **1 pair of trainers**;\n4. Say your family ate **2 plates of chicken rice** and drank **4 cups of tea** for **1 hour**.",
        hints: [
          "Double-check every classifier: 本 (books/dictionary), 件 (shirt), 双 (trainers), 盘 (chicken rice), 杯 (tea)!",
          "Use 两 (never 二) for every standalone '2' before a classifier.",
        ],
        modelAnswer:
          "1. 上个星期六是十一月十四号。\n2. 我在书店买了两本中文书和一本词典。\n3. 姐姐买了一件衬衫和一双运动鞋。\n4. 我们一家人吃了两盘鸡饭，喝了四杯茶，吃了一个小时。",
        markScheme: [
          { point: "Writes date and Saturday (星期六) accurately.", keywords: ["月", "号", "日", "星期六"] },
          { point: "Uses 两本 and 一本 accurately for books and dictionary.", keywords: ["两本", "词典", "书"] },
          { point: "Uses 一件 (shirt) and 一双 (trainers) accurately.", keywords: ["一件", "一双"] },
          { point: "Uses 两盘 (chicken rice), 四杯 (tea) and 一个小时 (1 hour).", keywords: ["盘", "杯", "小时"] },
        ],
        commonError: "Writing *二本中文书* or *二盘鸡饭* instead of 两本 / 两盘.",
      },
      {
        id: "time-measure-words-p3-q14",
        kind: "written",
        difficulty: "challenge",
        guideRef: "dates-days",
        marks: 5,
        question:
          "**IGCSE 0547 Email (~90–120 Chinese characters) — 假期旅行回顾 (Holiday Trip Recap):**\nWrite an email to your friend in London telling them about a holiday trip your family took last year (**去年**) or last month (**上个月**). Include:\n- Which year, month, and date you departed, and which day of the week you returned;\n- How many days (**几天**) or weeks (**几个星期**) you stayed;\n- How long the flight or train ride took (**几个小时**);\n- What souvenirs, clothes, or tickets you bought (using at least **3 different measure words**);\n- When you hope to travel together next year (**明年**).",
        hints: [
          "Keep Year → Month → Date → Weekday order, and remember 住五天 (no 个 before 天!) vs 住两个星期 (keep 个 before 星期!).",
          "Put flight/train duration AFTER 坐飞机要… or 坐了….",
        ],
        modelAnswer:
          "你好！去年十二月十号星期三，我和家人一起去北京旅行，我们在北京住了十天，十二月二十号星期六回新加坡。从新加坡坐飞机去北京要六个半小时。在北京，我买了两件毛衣、一条围巾、三本中文故事书和四张明信片。那两件毛衣非常暖和！明年八月你有空吗？我们一起去上海玩一个星期，怎么样？",
        markScheme: [
          { point: "Gives departure/return dates and weekdays in Big → Small order.", keywords: ["月", "号", "日", "星期"] },
          { point: "States stay duration accurately (e.g. 十天 without 个, or 两个星期 with 个).", keywords: ["住", "天", "星期"] },
          { point: "States travel duration accurately using 小时 / 分钟.", keywords: ["小时", "分钟"] },
          { point: "Uses at least three distinct classifiers (件, 条, 本, 张, 双, etc.) with accurate 两.", keywords: ["件", "条", "本", "张", "双"] },
          { point: "Invites friend for next year (明年) using polite question structure.", keywords: ["明年", "一起"] },
        ],
        commonError: "Writing *十个天* instead of 十天, or reversing British date order (*十号十二月*).",
      },
    ],
  },
  {
    id: "time-measure-words-p4",
    title: "Practice Paper 4 · Written Explanations, Error Spotting & IGCSE Tasks",
    questions: [
      {
        id: "time-measure-words-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "dates-days",
        marks: 3,
        question:
          "Write **'Sunday, 15th March 2026'** in full Mandarin characters (using **日** or **号**), and explain in English **two** Mandarin calendar rules you followed (covering unit order and Sunday).",
        hints: [
          "Read 2026 digit by digit (二〇二六年), then zoom from Month → Date → Weekday!",
          "Remember the Sunday rule: Monday–Saturday use 1–6, whereas Sunday is the ONE exception!",
        ],
        modelAnswer:
          "二〇二六年三月十五日星期日（或：二〇二六年三月十五号星期天）。\nRule 1 (Big → Small order): Mandarin dates always run from the largest unit to the smallest — Year (年) → Month (月) → Date (日/号) → Weekday (星期), reading the year digit by digit.\nRule 2 (Sunday exception): While Monday to Saturday use 星期一 to 星期六, Sunday MUST be 星期日 (formal/written) or 星期天 (spoken), NEVER *星期七*.",
        markScheme: [
          {
            point: "Writes the complete date accurately in Mandarin (二〇二六年三月十五日星期日 or 二〇二六年三月十五号星期天).",
            keywords: ["二〇二六年", "二零二六年", "三月", "十五", "星期天", "星期日"],
          },
          {
            point: "Explains Mandarin's Big → Small unit order (Year → Month → Date → Weekday).",
            keywords: ["big", "small", "largest", "year", "month", "order"],
          },
          {
            point: "Explains that Sunday uses 星期天 or 星期日 and NEVER *星期七*.",
            keywords: ["sunday", "星期天", "星期日", "星期七", "xīngqītiān", "xīngqīrì"],
          },
        ],
        commonError: "Reversing the date into British small-to-big order (*星期日十五日三月二〇二六年*) or inventing *星期七* for Sunday.",
      },
      {
        id: "time-measure-words-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "er-vs-liang",
        marks: 3,
        question:
          "Translate these **three** contrasting pairs into Mandarin characters (or toned Pinyin), showing where **二** (*èr*) and **两** (*liǎng*) belong:\n1. **2nd floor** vs **two friends**\n2. **Tuesday** vs **two weeks**\n3. **the 2nd dictionary** vs **two dictionaries**",
        hints: [
          "Floors, weekdays, and ordinals with 第 ALL use 二 (èr).",
          "Standalone '2' directly before a classifier (个, 本) ALWAYS uses 两 (liǎng) — and remember 星期 needs 个 when counting weeks!",
        ],
        modelAnswer:
          "1. 二楼 (èr lóu) vs 两个朋友 (liǎng gè péngyou) — floor labels take 二, while standalone 2 + classifier 个 takes 两.\n2. 星期二 (xīngqī'èr) vs 两个星期 (liǎng gè xīngqī) — weekday names take 二 (no 个), whereas a duration of two weeks takes 两 + 个.\n3. 第二本词典 (dì-èr běn cídiǎn) vs 两本词典 (liǎng běn cídiǎn) — ordinals with 第 always keep 二, whereas standalone 2 + 本 takes 两.",
        markScheme: [
          {
            point: "Translates 2nd floor (二楼) and two friends (两个朋友) accurately with 二 vs 两.",
            keywords: ["二楼", "两个朋友", "èr lóu", "liǎng gè péngyou"],
          },
          {
            point: "Translates Tuesday (星期二) and two weeks (两个星期, including 个) accurately.",
            keywords: ["星期二", "两个星期", "xīngqī'èr", "liǎng gè xīngqī"],
          },
          {
            point: "Translates the 2nd dictionary (第二本词典) and two dictionaries (两本词典) accurately.",
            keywords: ["第二本词典", "两本词典", "dì-èr", "liǎng běn"],
          },
        ],
        commonError: "Writing *两楼* for 2nd floor, *第两本词典* for the 2nd dictionary, or dropping 个 in *两星期*.",
      },
      {
        id: "time-measure-words-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "core-measure-words",
        marks: 3,
        question:
          "Explain the radical clues inside the three container classifiers **杯** (*bēi*), **碗** (*wǎn*), and **盘** (*pán*), and give **one authentic Mandarin food or drink phrase** for each classifier.",
        hints: [
          "Inspect the semantic component in each character: left side of 杯 (木), left side of 碗 (石), and bottom of 盘 (皿).",
          "Pair each classifier with an appropriate food or drink (e.g. 绿茶 / 冰水, 米饭 / 牛肉面 / 汤, 鸡饭 / 饺子)!",
        ],
        modelAnswer:
          "1. 杯 (bēi, cup/glass) has the wood radical 木 (plus sound clue 不 bù), reflecting ancient cups carved from wood — e.g. 一杯绿茶 (yì bēi lǜchá, a cup of green tea).\n2. 碗 (wǎn, bowl) has the stone radical 石 on the left, pointing to ceramic/stoneware bowls — e.g. 一碗牛肉面 (yì wǎn niúròumiàn, a bowl of beef noodles).\n3. 盘 (pán, plate/dish) has the shallow-vessel radical 皿 (mǐn) at the bottom, picturing a flat serving plate — e.g. 一盘鸡饭 (yì pán jīfàn, a plate of chicken rice).",
        markScheme: [
          {
            point: "Identifies 木 (wood) in 杯 and gives an accurate drink phrase using 杯.",
            keywords: ["木", "wood", "杯", "bēi", "茶", "水", "咖啡"],
          },
          {
            point: "Identifies 石 (stone/ceramic) in 碗 and gives an accurate bowl-food phrase using 碗.",
            keywords: ["石", "stone", "ceramic", "porcelain", "碗", "wǎn", "米饭", "面", "汤"],
          },
          {
            point: "Identifies 皿 (shallow dish/vessel) in 盘 and gives an accurate plated-food phrase using 盘.",
            keywords: ["皿", "dish", "vessel", "plate", "盘", "pán", "鸡饭", "饺子"],
          },
        ],
        commonError: "Swapping 碗 (deep bowl for rice, soup, or noodles) with 盘 (flat plate for chicken rice or dumplings), or failing to name the radicals 木, 石, and 皿.",
      },
      {
        id: "time-measure-words-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "clothing-animal-classifiers",
        marks: 3,
        question:
          "An English-speaking classmate translates *'a pair of trousers, a pair of socks, and one odd sock'* as ***一双裤子、一双袜子和一双袜子***.\n1. Explain **why** trousers cannot take **双** (*shuāng*), and write the correct Mandarin phrase.\n2. Explain **why** one odd sock cannot take **双**, and write the correct Mandarin phrase.\n3. Confirm whether **一双袜子** for *a pair of socks* is right, explaining why using the character structure of **双**.",
        hints: [
          "Recall the 'Can-You-Separate-Them Test' and the two hands (又 + 又) inside 双!",
          "Which shape classifier covers long garments like trousers, and which classifier counts ONE single item from a pair?",
        ],
        modelAnswer:
          "1. Trousers are ONE connected long garment rather than two physically separate objects, so they NEVER take 双 — write 一条裤子 (yì tiáo kùzi) using the long-item classifier 条.\n2. One odd sock is only a single item, not a matched pair of two — replace 双 with 只 (which counts one individual member of a pair) to write 一只袜子 (yì zhī wàzi).\n3. 一双袜子 (yì shuāng wàzi) IS completely correct for a pair of socks because 双 places two hand components (又 + 又) side by side to classify two separate matching objects.",
        markScheme: [
          {
            point: "Explains trousers are one connected long garment (not two separate objects) and corrects to 一条裤子.",
            keywords: ["一条裤子", "条", "tiáo", "connected", "long", "garment"],
          },
          {
            point: "Explains 只 counts one single item from a pair and corrects one odd sock to 一只袜子.",
            keywords: ["一只袜子", "只", "zhī", "single", "odd", "one"],
          },
          {
            point: "Confirms 一双袜子 is correct because 双 (又 + 又) counts two physically separate matching items.",
            keywords: ["一双袜子", "又", "separate", "pair", "two", "shuāng"],
          },
        ],
        commonError: "Translating English 'a pair of trousers' literally as *一双裤子*, or guessing *一个袜子* instead of 一只袜子 for one single sock.",
      },
      {
        id: "time-measure-words-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "demonstratives-duration",
        marks: 3,
        question:
          "Spot and correct the **three** grammar errors below, rewriting each corrected sentence in Mandarin characters (or toned Pinyin):\n1. ***我每天两个小时学中文。*** (*I study Chinese for two hours every day.*)\n2. ***我们在北京住了五个天。*** (*We stayed in Beijing for five days.*)\n3. ***你喜欢那本词典吗？*** — intended meaning: *'Which dictionary do you like?'*",
        hints: [
          "Sentence 1 tests where time durations sit relative to the verb; Sentence 2 tests the self-measuring trio (年, 天, 分钟).",
          "Sentence 3 has TWO fixes to check: 那 ('that') vs 哪 ('which'), AND whether a question word can ever take 吗!",
        ],
        modelAnswer:
          "1. 我每天学两个小时中文。（或：我每天学中文学两个小时。）— Time duration 两个小时 must sit AFTER the verb 学, not before it.\n2. 我们在北京住了五天。— 天 is self-measuring and NEVER takes 个.\n3. 你喜欢哪本词典？— Change 那 (that) to 哪 (which, with mouth radical 口) and remove 吗, because question words like 哪 never pair with 吗.",
        markScheme: [
          {
            point: "Moves duration 两个小时 AFTER the verb 学 (我每天学两个小时中文。 / 我每天学中文学两个小时。).",
            keywords: ["学两个小时中文", "学中文学两个小时", "两个小时", "after"],
          },
          {
            point: "Removes illegal 个 before self-measuring 天 (我们在北京住了五天。).",
            keywords: ["五天", "wǔ tiān", "天", "self-measuring"],
          },
          {
            point: "Replaces 那 with 哪 and removes 吗 (你喜欢哪本词典？).",
            keywords: ["哪本词典", "nǎ běn cídiǎn", "哪", "吗"],
          },
        ],
        commonError: "Changing 那 to 哪 in sentence 3 while accidentally keeping 吗 at the end (*你喜欢哪本词典吗？*).",
      },
      {
        id: "time-measure-words-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "dates-days",
        marks: 3,
        question:
          "**Calendar-Rollover Deduction:**\nRead this school announcement:\n> **昨天是十一月二十九号星期六。后天是我们班去东海岸公园骑车的日子。**\n\n*(Hint: November **十一月** has 30 days!)*\n1. State **today's** (**今天**) date and weekday in Mandarin.\n2. State **the day of the East Coast Park trip** (**后天**) in Mandarin.\n3. Show step-by-step how you handled the month-end rollover and Sunday.",
        hints: [
          "Step 1: Yesterday (昨天) was Sat 29 Nov → advance +1 day to today (今天), remembering Sunday is 星期天 / 星期日!",
          "Step 2: November ends on the 30th, so tomorrow (明天) rolls into Mon 1 Dec — then advance 1 more day for 后天 (+2 from today)!",
        ],
        modelAnswer:
          "1. 今天是十一月三十号星期天。（或：十一月三十日星期日）\n2. 后天（去东海岸公园的日子）是十二月二号星期二。（或：十二月二日星期二）\n3. Working: 昨天 (-1d) = Sat 29 Nov → 今天 (0) = Sun 30 Nov (Sunday is 星期天/星期日, never *星期七*). Because November has only 30 days, 明天 (+1d) rolls over into Mon 1 Dec (十二月一号星期一), making 后天 (+2d) Tue 2 Dec (十二月二号星期二).",
        markScheme: [
          {
            point: "Correctly identifies today (今天) as 十一月三十号星期天 / 十一月三十日星期日.",
            keywords: ["十一月三十", "星期天", "星期日", "shíyī yuè sānshí"],
          },
          {
            point: "Correctly identifies the trip day (后天) as 十二月二号星期二 / 十二月二日星期二.",
            keywords: ["十二月二", "星期二", "shí'èr yuè èr"],
          },
          {
            point: "Explains the 30-day November rollover into 1st December (明天) and Sunday rule clearly.",
            keywords: ["30", "december", "十二月", "明天", "sunday", "rollover"],
          },
        ],
        commonError: "Assuming November has 31 days (*十一月三十一号*), writing *星期七* for Sunday, or stepping only 1 day forward instead of 2 for 后天.",
      },
      {
        id: "time-measure-words-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "er-vs-liang",
        marks: 4,
        question:
          "Write these **four** numbers in standard formal Mandarin characters (you may add Pinyin) and briefly note the exact rule applied to each:\n1. **105** (as in 105 students)\n2. **110** (as in 110 books)\n3. **2,008** (as in the calendar year 2008)\n4. **2,025** (as in S$2,025)",
        hints: [
          "Compare internal zero gaps (105 and 2,025 need 零!) against 110 (which has 1 hundred + 1 ten, no internal zero gap!).",
          "Contrast reading a calendar year digit by digit with 二 (2008) against counting a quantity of 2,000+ with 两千 (2,025)!",
        ],
        modelAnswer:
          "1. 一百零五 (yìbǎi líng wǔ) — Always include 一 before 百 and insert 零 once for the empty tens place (never *一百五*, which means 150).\n2. 一百一十 (yìbǎi yīshí) — 1 hundred + 1 ten + 0 ones (no internal zero gap, so no 零).\n3. 二〇〇八年 / 二零零八年 (èr líng líng bā nián) — Calendar years are read digit by digit using 二 (never 两) and pronouncing both zeros.\n4. 两千零二十五 (liǎngqiān líng èrshíwǔ) — Quantities of 2,000 use 两千, followed by one 零 for the empty hundreds place and multi-digit 二十五 (with 二).",
        markScheme: [
          {
            point: "Writes 105 as 一百零五 and notes 一 before 百 / 零 for the internal zero gap.",
            keywords: ["一百零五", "yìbǎi líng wǔ", "零"],
          },
          {
            point: "Writes 110 as 一百一十 without an erroneous 零.",
            keywords: ["一百一十", "yìbǎi yīshí", "一十"],
          },
          {
            point: "Writes the year 2008 as 二〇〇八年 / 二零零八年 using digit-by-digit 二.",
            keywords: ["二〇〇八", "二零零八", "èr líng líng bā"],
          },
          {
            point: "Writes 2,025 as 两千零二十五 using 两千 + single 零 + 二十五.",
            keywords: ["两千零二十五", "liǎngqiān líng èrshíwǔ", "两千"],
          },
        ],
        commonError: "Omitting 零 in 105 (*一百五*, which means 150) or writing *两〇〇八年* instead of 二〇〇八年 for the calendar year 2008.",
      },
      {
        id: "time-measure-words-p4-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "core-measure-words",
        marks: 4,
        question:
          "**IGCSE 0547 Hawker Centre Dialogue:**\nWrite a **4-line** Mandarin dialogue between a customer (**顾客**) and a stallholder (**老板**) at a Singapore hawker centre that includes:\n1. Ordering **two plates of chicken rice** and **one bowl of beef noodles**;\n2. Adding **two cups of green tea** and **one bottle of iced water**;\n3. Asking how many **pairs of chopsticks** the customer needs (using **几** + classifier);\n4. Answering with a chopstick count and stating a total price in Mandarin (using **十** accurately).",
        hints: [
          "Match every container carefully: plates = 盘 (两盘鸡饭), bowl = 碗 (一碗牛肉面), cups = 杯 (两杯绿茶), bottle = 瓶 (一瓶冰水).",
          "Use 两 (never 二) before every classifier, and keep 双 after 几 in 几双筷子！",
        ],
        modelAnswer:
          "顾客：老板，你好！我要两盘鸡饭和一碗牛肉面。\n顾客：请再给我两杯绿茶和一瓶冰水。\n老板：好的！请问你们要几双筷子？\n顾客：请给我们三双筷子。一共多少钱？老板：一共二十五块。",
        markScheme: [
          {
            point: "Orders 两盘鸡饭 and 一碗牛肉面 with accurate 两, 盘, and 碗.",
            keywords: ["两盘鸡饭", "一碗牛肉面", "盘", "碗"],
          },
          {
            point: "Adds 两杯绿茶 and 一瓶冰水 with accurate 杯 and 瓶.",
            keywords: ["两杯绿茶", "一瓶冰水", "杯", "瓶"],
          },
          {
            point: "Asks how many pairs of chopsticks using 几双筷子 (keeping mandatory classifier 双).",
            keywords: ["几双筷子", "双", "筷子"],
          },
          {
            point: "Gives a chopstick count with 双筷子 and states a grammatical total price in Mandarin.",
            keywords: ["双筷子", "块", "新币", "元", "十"],
          },
        ],
        commonError: "Writing *二盘鸡饭* or *二杯绿茶* instead of 两盘 / 两杯, or dropping 双 after 几 (*几筷子*).",
      },
      {
        id: "time-measure-words-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "clothing-animal-classifiers",
        marks: 4,
        question:
          "Translate these **four** English sentences into natural Mandarin characters, paying close attention to shape classifiers, demonstratives, and **二 / 两**:\n1. *How much is that black coat?*\n2. *There are two little fish in the water (**水里**) and two little birds in the tree (**树上**).*\n3. *Mum bought two pairs of trousers and one pair of black shoes.*\n4. *Which two cinema tickets did Dad buy?*",
        hints: [
          "Check every classifier by shape: coat = 件, fish = 条, birds = 只, trousers = 条 (NEVER 双!), shoes = 双, cinema tickets = 张.",
          "Contrast 那 ('that', sentence 1) with 哪 ('which', sentence 4), and use 两 before every classifier!",
        ],
        modelAnswer:
          "1. 那件黑外套多少钱？（或：那件黑色的外套多少钱？）\n2. 水里有两条小鱼，树上有两只小鸟。\n3. 妈妈买了两条裤子和一双黑鞋。\n4. 爸爸买了哪两张电影票？",
        markScheme: [
          {
            point: "Translates 'that black coat' using 那件 + 外套 + 多少钱.",
            keywords: ["那件", "外套", "多少钱"],
          },
          {
            point: "Contrasts 两条(小)鱼 and 两只(小)鸟 accurately.",
            keywords: ["两条", "鱼", "两只", "鸟"],
          },
          {
            point: "Translates two pairs of trousers as 两条裤子 (NOT 两双!) and one pair of shoes as 一双(黑)鞋.",
            keywords: ["两条裤子", "一双", "鞋"],
          },
          {
            point: "Translates 'which two cinema tickets' using 哪两张电影票 (with 哪, 两, and 张).",
            keywords: ["哪两张", "电影票", "哪", "张"],
          },
        ],
        commonError: "Using *两双裤子* for two pairs of trousers, *两只鱼* for two fish, or confusing 那 ('that') with 哪 ('which').",
      },
      {
        id: "time-measure-words-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "demonstratives-duration",
        marks: 5,
        question:
          "**IGCSE 0547 Blog Post (~90–120 Chinese characters) — 我的新学期与周末计划 (My New Term & Weekend Plans):**\nWrite a short blog post in Mandarin about your new school term and weekend plans. Include:\n- Today's full date and weekday (using **Big → Small** order) and what year group you are in this year (**今年**);\n- What time your school starts (point-in-time **BEFORE** the verb) and how long you study Chinese or do homework each day (duration **AFTER** the verb using **个小时** or **分钟**);\n- A trip or activity lasting several **days** (**天** — no **个**!) or **weeks** (**个星期** — with **个**!);\n- At least **three** items you need to buy or pack using **这 / 那** or numbers + **three different classifiers** (**本 / 件 / 条 / 双 / 张 / 瓶**);\n- One sentence contrasting **去年** (*last year*) and **明年** (*next year*).",
        hints: [
          "Put WHEN (上午八点) BEFORE the verb with no 在, and put HOW LONG (一个小时 / 四十分钟) AFTER the verb!",
          "Double-check time exceptions: 今年 / 去年 / 明年 (no 个), 三天 (no 个), vs 两个星期 / 两个小时 (keep 个)!",
        ],
        modelAnswer:
          "大家好！今天是二〇二六年九月四号星期五，今年我在八年级。我每天上午八点上课，放学后学一个小时中文，做四十五分钟数学作业。下个星期我们学校去圣淘沙玩三天。周末我要去乌节路买两本练习本、一件白衬衫、一条蓝裤子和一双运动鞋，那双运动鞋很舒服！去年九月我们去了北京两个星期，明年七月我们打算去上海。",
        markScheme: [
          {
            point: "Writes a complete Big → Small date with weekday AND uses 今年 accurately (never *这个年*).",
            keywords: ["月", "号", "日", "星期", "今年"],
          },
          {
            point: "Places a clock point-in-time BEFORE a verb (点) AND a time duration AFTER a verb (小时 / 分钟).",
            keywords: ["点", "小时", "分钟"],
          },
          {
            point: "Uses a day duration without 个 (e.g. 三天) and/or a week duration with 个 (e.g. 两个星期).",
            keywords: ["天", "个星期", "星期"],
          },
          {
            point: "Uses at least three distinct classifiers accurately (本, 件, 条, 双, 张, 瓶, etc.) with numbers or 这 / 那.",
            keywords: ["本", "件", "条", "双", "张", "瓶"],
          },
          {
            point: "Contrasts 去年 (last year) and 明年 (next year) accurately in a natural sentence.",
            keywords: ["去年", "明年"],
          },
        ],
        commonError: "Writing *这个年* instead of 今年, placing duration before the verb (*我一个小时学中文*), or adding 个 before 天 (*三个天*).",
      },
    ],
  },
];
