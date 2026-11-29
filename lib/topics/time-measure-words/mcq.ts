import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "time-measure-words-m1",
    title: "Paper 1 · Calendar Dates, Days & 二 vs 两",
    questions: [
      {
        id: "time-measure-words-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "dates-days",
        question: "Which Mandarin phrase correctly writes **'Tuesday, 17th November 2026'**?",
        options: [
          "二〇二六年十一月十七号星期二",
          "星期二，十七号十一月二〇二六年",
          "十七号十一月二〇二六年星期二",
          "二〇二六年十七号十一月星期两",
        ],
        answerIndex: 0,
        hints: [
          "Mandarin dates ALWAYS zoom in from largest time unit to smallest!",
          "Check the order: Year (年) → Month (月) → Date (号) → Weekday (星期).",
        ],
        explanation:
          "**二〇二六年十一月十七号星期二** follows Mandarin's strict **Year → Month → Date → Weekday** order and uses **星期二** (never ***星期两***). The other choices follow English small-to-big order.",
      },
      {
        id: "time-measure-words-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "dates-days",
        question: "How do you say **'Sunday'** in Mandarin?",
        options: [
          "星期七 (xīngqīqī)",
          "星期天 / 星期日 (xīngqītiān / xīngqīrì)",
          "星期六 (xīngqīliù)",
          "星期零 (xīngqīlíng)",
        ],
        answerIndex: 1,
        hints: [
          "Monday to Saturday use numbers 1 to 6, whereas Sunday is the ONE exception!",
          "Look for 'sky' (天) or 'sun/day' (日).",
        ],
        explanation:
          "**星期天 / 星期日** means Sunday (spoken **星期天**, formal/written **星期日**). ***星期七*** does not exist in Mandarin, and **星期六** is Saturday.",
      },
      {
        id: "time-measure-words-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dates-days",
        question: "If **今天** (*today*) is **星期四** (*Thursday*), what day of the week is **后天** (*hòutiān*)?",
        options: [
          "星期二 (Tuesday)",
          "星期五 (Friday)",
          "星期六 (Saturday)",
          "星期三 (Wednesday)",
        ],
        answerIndex: 2,
        hints: [
          "Recall the 5-day timeline: 前天 (-2) → 昨天 (-1) → 今天 (0) → 明天 (+1) → 后天 (+2).",
          "Count 2 days forward from 星期四 (Thursday)!",
        ],
        explanation:
          "**星期六 (Saturday)** — **明天** (+1 day) is **星期五** (Friday), so **后天** (+2 days, the day after tomorrow) is **星期六** (Saturday). **星期二** would be **前天** (-2 days).",
      },
      {
        id: "time-measure-words-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "dates-days",
        question: "Singapore's National Day (**国庆节**) is **八月九日** (*bā yuè jiǔ rì*). Which English date is that?",
        options: [
          "8th September",
          "9th October",
          "18th September",
          "9th August",
        ],
        answerIndex: 3,
        hints: [
          "Month comes first: 八月 = Month 8.",
          "Date comes second: 九日 = 9th day.",
        ],
        explanation:
          "**9th August** — **八月** is Month 8 (August) and **九日** is the 9th. **8th September** would be **九月八日**.",
      },
      {
        id: "time-measure-words-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "er-vs-liang",
        question: "Choose the pair that uses **二** and **两** with 100% accuracy for **'February'** vs **'two months'**:",
        options: [
          "二月 (February)  vs  两个月 (two months)",
          "两月 (February)  vs  二个月 (two months)",
          "二个月 (February)  vs  两月 (two months)",
          "两个月 (February)  vs  二月 (two months)",
        ],
        answerIndex: 0,
        hints: [
          "Calendar month names use cardinal/ordinal 二 with NO 个.",
          "Counting a quantity of 2 months requires standalone 两 + classifier 个!",
        ],
        explanation:
          "**二月 (February) vs 两个月 (two months)** — **二月** names the 2nd calendar month (no **个**), whereas **两个月** counts a duration of two months using **两 + 个**.",
      },
      {
        id: "time-measure-words-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "er-vs-liang",
        question: "How do you write **'22 students'** in Mandarin?",
        options: [
          "二十两个学生",
          "二十二个学生",
          "两十二个学生",
          "两两个学生",
        ],
        answerIndex: 1,
        hints: [
          "Check the multi-digit rule: does 两 EVER appear inside 12, 20, or 22?",
          "Only standalone single-digit '2' before a classifier becomes 两!",
        ],
        explanation:
          "**二十二个学生** (*èrshí'èr gè xuésheng*) — multi-digit numbers like 12, 20, and 22 ALWAYS keep **二** in every digit slot, even directly before **个**!",
      },
      {
        id: "time-measure-words-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "er-vs-liang",
        question: "How is the number **105** written and spoken in Mandarin?",
        options: [
          "一百五 (yìbǎi wǔ)",
          "百零五 (bǎi líng wǔ)",
          "一百零五 (yìbǎi líng wǔ)",
          "一千零五 (yìqiān líng wǔ)",
        ],
        answerIndex: 2,
        hints: [
          "Always state 一 before 百 for one hundred.",
          "Watch the internal zero in the tens column: without 零, 一百五 means 150!",
        ],
        explanation:
          "**一百零五 (yìbǎi líng wǔ)** includes **一** before **百** and **零** for the empty tens place. In spoken Chinese, **一百五** is shorthand for **150** (**一百五十**), not 105!",
      },
      {
        id: "time-measure-words-m1-q08",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "er-vs-liang",
        question: "Which phrase correctly says **'the second lesson / Period 2'** using the ordinal prefix **第** (*dì*)?",
        options: [
          "第两节课",
          "二第节课",
          "两第节课",
          "第二节课",
        ],
        answerIndex: 3,
        hints: [
          "Ordinals put 第 (dì) BEFORE the number.",
          "Does 第 ever pair with 两, or must it take 二?",
        ],
        explanation:
          "**第二节课** (*dì-èr jié kè*) — the ordinal prefix **第** ALWAYS precedes **二** (**第二** = 2nd); ***第两*** never exists.",
      },
      {
        id: "time-measure-words-m1-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "core-measure-words",
        question: "Which measure word completes **两___词典** (*two dictionaries*)?",
        options: [
          "本 (běn)",
          "张 (zhāng)",
          "口 (kǒu)",
          "双 (shuāng)",
        ],
        answerIndex: 0,
        hints: [
          "A dictionary (词典 cídiǎn) is a thick bound volume with a spine, just like 书 (book).",
          "Recall the character with 木 (tree) + a stroke at the root!",
        ],
        explanation:
          "**本 (běn)** classifies bound books, notebooks, and dictionaries (**两本词典**). **张** is for single flat sheets/tickets, **口** is for household members, and **双** is for pairs.",
      },
      {
        id: "time-measure-words-m1-q10",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "core-measure-words",
        question: "At a Singapore hawker centre, you order a plate of chicken rice and a bowl of noodles: **一___鸡饭，一___面条。** Which pair of classifiers fits?",
        options: [
          "杯 ， 本",
          "盘 ， 碗",
          "条 ， 件",
          "张 ， 双",
        ],
        answerIndex: 1,
        hints: [
          "Chicken rice is served on a flat plate/dish (with the vessel radical 皿 at the bottom).",
          "Noodles are served in a deep bowl (with the stoneware radical 石 on the left).",
        ],
        explanation:
          "**盘 ， 碗** gives **一盘鸡饭** (*a plate of chicken rice*) and **一碗面条** (*a bowl of noodles*). **杯** is for cups/glasses, and **本** is for books.",
      },
      {
        id: "time-measure-words-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-animal-classifiers",
        question: "How do you say **'a pair of trousers'** in Mandarin?",
        options: [
          "一双裤子",
          "一件裤子",
          "一条裤子",
          "一张裤子",
        ],
        answerIndex: 2,
        hints: [
          "Don't fall for the English word 'pair'! Are trousers two separate disconnected objects or one long garment?",
          "Which classifier groups long, narrow items like trousers, skirts, fish, and roads?",
        ],
        explanation:
          "**一条裤子** (*yì tiáo kùzi*) — Mandarin classifies trousers as one long, tubular garment (**条**). **双** is reserved for two physically separate items like shoes (**一双鞋**) or chopsticks (**一双筷子**), and **件** is for tops/coats.",
      },
      {
        id: "time-measure-words-m1-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clothing-animal-classifiers",
        question: "Which noun takes the pair classifier **双** (*shuāng*)?",
        options: [
          "衬衫 (shirt)",
          "桌子 (table)",
          "小鱼 (little fish)",
          "筷子 (chopsticks)",
        ],
        answerIndex: 3,
        hints: [
          "双 (又 + 又) requires two separate matching pieces used together!",
          "Test each item: shirt (top), table (flat), fish (long), chopsticks (two sticks).",
        ],
        explanation:
          "**筷子 (chopsticks)** come in a matched pair of two separate sticks (**一双筷子**). **衬衫** takes **件**, **桌子** takes **张**, and **小鱼** takes **条**.",
      },
      {
        id: "time-measure-words-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-animal-classifiers",
        question: "Why do **一张电影票** (*a cinema ticket*) and **一张桌子** (*a table*) share the exact same classifier **张** (*zhāng*)?",
        options: [
          "Because both feature a flat surface or flat sheet!",
          "Because both are made exclusively of paper.",
          "Because both are bought only at weekends.",
          "Because 张 is the universal fallback classifier for all nouns.",
        ],
        answerIndex: 0,
        hints: [
          "Compare the geometry of a paper ticket/photo with the top of a desk, table, or bed.",
          "What visual shape links all 张 nouns?",
        ],
        explanation:
          "**Because both feature a flat surface or flat sheet!** Mandarin's **张** groups flat slips (paper, tickets, photos) together with flat-topped furniture (tables, desks, beds).",
      },
      {
        id: "time-measure-words-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "demonstratives-duration",
        question: "Which sentence correctly translates **'This shirt is very nice-looking'**?",
        options: [
          "这衬衫很好看。",
          "这件衬衫很好看。",
          "这条衬衫很好看。",
          "这双衬衫很好看。",
        ],
        answerIndex: 1,
        hints: [
          "Demonstratives like 这 (this) MUST be followed by a measure word before a noun!",
          "Shirts (衬衫) are upper-body tops — pick the top classifier!",
        ],
        explanation:
          "**这件衬衫很好看。** includes the mandatory classifier **件** (for upper-body clothing) between **这** and **衬衫**. ***这衬衫*** drops the classifier, and **条 / 双** don't match shirts.",
      },
      {
        id: "time-measure-words-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "demonstratives-duration",
        question: "Contrast **两点** and **两个小时**. Which sentence accurately says **'I study Chinese for two hours every day'**?",
        options: [
          "我每天两点学中文。",
          "我每天两个小时学中文。",
          "我每天学两个小时中文。",
          "我每天学两点中文。",
        ],
        answerIndex: 2,
        hints: [
          "First pick 'two hours' (duration = 两个小时) rather than '2 o'clock' (两点)!",
          "Second, does a duration sit BEFORE the verb 学 or AFTER the verb 学?",
        ],
        explanation:
          "**我每天学两个小时中文。** uses **两个小时** (for two hours) placed **AFTER** the verb **学**. **我每天两点学中文** means 'I study Chinese *at 2:00* every day', and putting **两个小时** before **学** breaks duration placement.",
      },
      {
        id: "time-measure-words-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "dates-days",
        question: "Your school sports day is scheduled for **九月二十三号** (*jiǔ yuè èrshísān hào*). Which English date is that?",
        options: [
          "9th December",
          "23rd July",
          "19th March",
          "23rd September",
        ],
        answerIndex: 3,
        hints: [
          "Read Big → Small: Month comes first (九月 = Month 9).",
          "Then read the date: 二十三号 = 23rd.",
        ],
        explanation:
          "**23rd September** — **九月** is Month 9 (September) and **二十三号** is the 23rd. Learners sometimes mix up **九** (9) with **七** (7, July) or reverse the month and day.",
      },
      {
        id: "time-measure-words-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "er-vs-liang",
        question: "In Singapore, Mei's family lives on the **2nd floor** and her aunt lives on the **12th floor**. How do you say **'2nd floor'** and **'12th floor'** in Mandarin?",
        options: [
          "二楼 and 十二楼",
          "两楼 and 十两楼",
          "两楼 and 十二楼",
          "二楼 and 一十二楼",
        ],
        answerIndex: 0,
        hints: [
          "Floor numbers are ordinal/serial labels — do they use 二 or 两?",
          "Also remember: standalone 12 is 十二, never 一十二 or 十两!",
        ],
        explanation:
          "**二楼 and 十二楼** (*èr lóu* and *shí'èr lóu*) — floors always take **二** (never ***两楼***), and multi-digit 12 is always **十二** (never ***十两*** or standalone ***一十二***).",
      },
      {
        id: "time-measure-words-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "core-measure-words",
        question: "When telling a new friend how many people live in your household — **我家有五___人** (*There are five people in my family*) — which measure word specifically counts household members?",
        options: [
          "本 (běn)",
          "张 (zhāng)",
          "口 (kǒu)",
          "双 (shuāng)",
        ],
        answerIndex: 2,
        hints: [
          "Think of the traditional classifier meaning 'mouths to feed' in a family household!",
          "Eliminate classifiers for books (本), flat surfaces (张), and pairs (双).",
        ],
        explanation:
          "**口 (kǒu)** specifically counts total family members in a household (**我家有五口人**). **本** is for bound books, **张** is for flat sheets/tables, and **双** is for pairs.",
      },
      {
        id: "time-measure-words-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-animal-classifiers",
        question: "Which measure word correctly completes **房间里有一___新床** (*There is a new bed in the bedroom*)?",
        options: [
          "条 (tiáo)",
          "张 (zhāng)",
          "件 (jiàn)",
          "双 (shuāng)",
        ],
        answerIndex: 1,
        hints: [
          "Visualise the shape of a bed (床 chuáng): just like a table (桌子), it has a wide flat top surface!",
          "Which classifier covers both flat sheets (paper, tickets) and flat-topped furniture (tables, beds)?",
        ],
        explanation:
          "**张 (zhāng)** classifies flat surfaces and flat-topped furniture, including **一张床** (a bed) and **一张桌子** (a table). A common trap is thinking **张** only works for paper or tickets and wrongly guessing **条** or **件**.",
      },
      {
        id: "time-measure-words-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "demonstratives-duration",
        question: "Compare **星期二** and **两个星期**. Which sentence accurately translates **'I am staying in Shanghai for two weeks'**?",
        options: [
          "我在上海住星期二。",
          "我在上海住两个星期二。",
          "我两个星期在上海住。",
          "我在上海住两个星期。",
        ],
        answerIndex: 3,
        hints: [
          "First separate the weekday Tuesday (星期二) from the duration 'two weeks' (两个星期 — with 两 + 个!).",
          "Second, place the duration AFTER the verb 住 (stay)!",
        ],
        explanation:
          "**我在上海住两个星期。** uses **两个星期** (duration of two weeks) placed **AFTER** the verb **住**. Using **星期二** means *Tuesday*, and putting **两个星期** before **在上海住** breaks Mandarin's post-verb duration rule.",
      },
    ],
  },
  {
    id: "time-measure-words-m2",
    title: "Paper 2 · Classifier Mastery, Calendar Logic & Durations",
    questions: [
      {
        id: "time-measure-words-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "dates-days",
        question: "How do you say **'this year'**, **'last year'**, and **'next year'** in Mandarin?",
        options: [
          "这个年 · 上个年 · 下个年",
          "今天 · 昨天 · 明天",
          "一月 · 二月 · 三月",
          "今年 · 去年 · 明年",
        ],
        answerIndex: 3,
        hints: [
          "Warning: 年 NEVER takes 这个/上个/下个!",
          "Look for 今 (present), 去 (gone/past), and 明 (next) paired with 年.",
        ],
        explanation:
          "**今年 · 去年 · 明年** (*jīnnián, qùnián, míngnián*) mean this year, last year, and next year. ***这个年 / 上个年 / 下个年*** is a classic English-to-Mandarin error!",
      },
      {
        id: "time-measure-words-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dates-days",
        question: "Listen/read carefully: **昨天是十月三十号星期五。请问，明天是几月几号星期几？** *(Hint: October has 31 days!)*",
        options: [
          "十一月一号星期天",
          "十月三十一号星期六",
          "十一月一号星期七",
          "十月三十二号星期天",
        ],
        answerIndex: 0,
        hints: [
          "Step 1: If 昨天 (yesterday) was Friday 30th October, then 今天 (today) is Saturday 31st October.",
          "Step 2: Advance one more day to 明天 (tomorrow) — October ends on the 31st, and Sunday is never *星期七*!",
        ],
        explanation:
          "**十一月一号星期天** (Sunday, 1st November) — yesterday was Fri 30 Oct, so today is Sat 31 Oct, making **明天** (tomorrow) **Sunday, 1st November** (**十一月一号星期天**).",
      },
      {
        id: "time-measure-words-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "dates-days",
        question: "In Singapore, people often say **礼拜六** (*lǐbàiliù*) and **礼拜天** (*lǐbàitiān*). What do those two words mean?",
        options: [
          "June and July",
          "Saturday and Sunday",
          "6 o'clock and 7 o'clock",
          "Last week and next week",
        ],
        answerIndex: 1,
        hints: [
          "礼拜 (lǐbài) is the everyday colloquial synonym for 星期 (xīngqī) in Singapore!",
          "Match 六 (6) and 天 (sky/Sunday).",
        ],
        explanation:
          "**Saturday and Sunday** — in Singapore Mandarin, **礼拜** replaces **星期** in everyday speech, so **礼拜六 = 星期六** and **礼拜天 = 星期天**.",
      },
      {
        id: "time-measure-words-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "er-vs-liang",
        question: "In which of these four expressions MUST you fill the blank with **二** (*èr*) rather than **两** (*liǎng*)?",
        options: [
          "___杯苹果汁 (two glasses of apple juice)",
          "___只小狗 (two puppies)",
          "星期___ (Tuesday)",
          "___张桌子 (two tables)",
        ],
        answerIndex: 2,
        hints: [
          "Standalone '2' before a classifier (杯, 只, 张) always takes 两.",
          "Days of the week use ordinal/serial numbering!",
        ],
        explanation:
          "**星期二 (Tuesday)** uses **二** because weekday names are numbered serially (Day 2 of the week). The other three count objects with classifiers (**两杯, 两只, 两张**), so they require **两**.",
      },
      {
        id: "time-measure-words-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "core-measure-words",
        question: "Choose the accurate set of classifiers for: **1 bottle of water · 2 cups of tea · 3 bowls of cooked rice**",
        options: [
          "一杯水 · 两碗茶 · 三盘米饭",
          "一瓶水 · 二杯茶 · 三碗米饭",
          "一本水 · 两杯茶 · 三口米饭",
          "一瓶水 · 两杯茶 · 三碗米饭",
        ],
        answerIndex: 3,
        hints: [
          "Match bottle = 瓶 (píng), cup = 杯 (bēi), bowl = 碗 (wǎn).",
          "Also check the number 2 before 杯: 二杯 or 两杯?",
        ],
        explanation:
          "**一瓶水 · 两杯茶 · 三碗米饭** pairs **瓶** (bottle), **杯** (cup, with **两**!), and **碗** (bowl). ***二杯茶*** breaks the **两** + classifier rule.",
      },
      {
        id: "time-measure-words-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-animal-classifiers",
        question: "In a park at East Coast (**东海岸公园**), you spot **two fish** in a pond and **two birds** in a tree. How do you count them?",
        options: [
          "两条鱼和两只鸟",
          "两只鱼和两条鸟",
          "两个鱼和两双鸟",
          "两双鱼和两件鸟",
        ],
        answerIndex: 0,
        hints: [
          "Fish have long, sleek, undulating bodies — which shape classifier matches them?",
          "Small birds take the critter/animal classifier 只!",
        ],
        explanation:
          "**两条鱼和两只鸟** (*liǎng tiáo yú hé liǎng zhī niǎo*) uses long/flexible **条** for fish and **只** for birds. Reversing them (**两只鱼 / 两条鸟**) breaks Mandarin's shape categories.",
      },
      {
        id: "time-measure-words-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-animal-classifiers",
        question: "Meimei packed an outfit for her Beijing school trip: **一___外套、一___裙子和一___运动鞋。** Fill in the three blanks in order:",
        options: [
          "条 、 件 、 双",
          "件 、 条 、 双",
          "件 、 双 、 条",
          "张 、 条 、 只",
        ],
        answerIndex: 1,
        hints: [
          "Head-to-toe scan: 外套 (coat/jacket = top), 裙子 (skirt = lower-body garment), 运动鞋 (trainers = footwear pair).",
          "Match top = 件, skirt = 条, shoes = 双!",
        ],
        explanation:
          "**件 、 条 、 双** gives **一件外套** (one coat), **一条裙子** (one skirt), and **一双运动鞋** (one pair of trainers).",
      },
      {
        id: "time-measure-words-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "demonstratives-duration",
        question: "Which duration phrase is **100% GRAMMATICAL** (with NO extra or missing **个**)?",
        options: [
          "三个天 (three days)",
          "两个年 (two years)",
          "三个星期 (three weeks)",
          "十五个分钟 (fifteen minutes)",
        ],
        answerIndex: 2,
        hints: [
          "Chant the self-measuring trio that NEVER takes 个: 年 · 天 · 分钟!",
          "Which unit (week = 星期) DOES require 个 when counting how many weeks?",
        ],
        explanation:
          "**三个星期 (three weeks)** requires **个**! By contrast, **天** (**三天**), **年** (**两年**), and **分钟** (**十五分钟**) are self-measuring and NEVER take **个**.",
      },
      {
        id: "time-measure-words-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "demonstratives-duration",
        question: "Choose the correct question asking **'Which book do you like?'**:",
        options: [
          "你喜欢那本书？",
          "你喜欢哪书？",
          "你喜欢哪张书？",
          "你喜欢哪本书？",
        ],
        answerIndex: 3,
        hints: [
          "Distinguish 哪 (nǎ, which — with mouth radical 口) from 那 (nà, that).",
          "Make sure 哪 is followed by the bound-book classifier 本!",
        ],
        explanation:
          "**你喜欢哪本书？** (*Nǐ xǐhuan nǎ běn shū?*) uses **哪** ('which', with **口**) + book classifier **本**. **那本书** means 'that book' (not a question!), ***哪书*** omits the classifier, and **张** is for flat sheets.",
      },
      {
        id: "time-measure-words-m2-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "er-vs-liang",
        question: "Compare **110** and **101** in Mandarin. Which pair writes **110 first** and **101 second** in standard formal Mandarin?",
        options: [
          "一百一十  and  一百零一",
          "一百零一  and  一百一十",
          "百十  and  百一",
          "一百零十  and  一百一",
        ],
        answerIndex: 0,
        hints: [
          "110 has 1 hundred + 1 ten + 0 ones (no internal zero gap!).",
          "101 has 1 hundred + 0 tens + 1 one (an internal zero gap requiring 零!).",
        ],
        explanation:
          "**一百一十** (*yìbǎi yīshí*) is 110 (100 + 10), while **一百零一** (*yìbǎi líng yī*) is 101 (100 + 0 + 1). Note that casual **一百一** means 110, never 101!",
      },
      {
        id: "time-measure-words-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "demonstratives-duration",
        question: "What is the key grammar difference between **几** (*jǐ*) and **多少** (*duōshao*) when asking 'how many'?",
        options: [
          "几 is only for money, while 多少 is only for family members.",
          "几 expects a small number (~1–10) and MUST take a measure word; 多少 expects >10 (or any number) and 个 is optional.",
          "多少 must always be followed by 吗 at the end of the sentence.",
          "几 can never be used with dates or clock times.",
        ],
        answerIndex: 1,
        hints: [
          "Compare 你家有几口人？ (small household count, classifier 口 mandatory) with 你们学校有多少(个)学生？ (hundreds of students, 个 optional).",
          "Remember neither 几 nor 多少 can ever take 吗!",
        ],
        explanation:
          "**几 expects a small number (~1–10) and MUST take a measure word** (**几个人, 几本书**), whereas **多少 asks about larger or open quantities and allows 个 to be dropped** (**多少学生**).",
      },
      {
        id: "time-measure-words-m2-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clothing-animal-classifiers",
        question: "Xiaoming's puppy hid ONE of his trainers, so he is holding a **single shoe** in his hand. How do you say **'one single shoe'** (NOT a pair!) in Mandarin?",
        options: [
          "一双鞋",
          "一条鞋",
          "一只鞋",
          "一件鞋",
        ],
        answerIndex: 2,
        hints: [
          "一双鞋 means a PAIR of shoes (two shoes).",
          "Which classifier also counts ONE single item from a natural pair (one shoe, one sock, one eye, one ear)?",
        ],
        explanation:
          "**一只鞋** (*yì zhī xié*) — besides counting small animals, **只** classifies *one individual member* of a pair (**一只鞋** = one shoe, **一只袜子** = one odd sock), whereas **一双鞋** = two shoes!",
      },
      {
        id: "time-measure-words-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "core-measure-words",
        question: "Look at the bottom component **皿** (*mǐn*) inside **盘** (*pán*, plate) and the left component **石** (*shí*) inside **碗** (*wǎn*, bowl). What do those radicals tell us?",
        options: [
          "Both mean liquid water.",
          "Both represent bamboo chopsticks.",
          "皿 means tree wood and 石 means paper.",
          "皿 depicts a shallow dish/vessel and 石 points to stoneware/porcelain bowls!",
        ],
        answerIndex: 3,
        hints: [
          "Visualise 皿: it looks like a flat-bottomed serving dish!",
          "石 means stone/mineral — what are ceramic/porcelain bowls fired from?",
        ],
        explanation:
          "**皿 depicts a shallow dish/vessel** (giving **盘**, plate/tray) and **石 points to mineral/stoneware ceramics** (giving **碗**, bowl)!",
      },
      {
        id: "time-measure-words-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "demonstratives-duration",
        question: "Which sentence accurately says **'We stayed in Beijing for five days'**?",
        options: [
          "我们在北京住了五天。",
          "我们在北京住了五个天。",
          "我们五天住在北京了。",
          "我们在北京五号住了。",
        ],
        answerIndex: 0,
        hints: [
          "Duration ('for five days') goes AFTER the verb 住了!",
          "Check whether 天 ever takes 个, and don't confuse 五天 (5 days) with 五号 (the 5th of the month).",
        ],
        explanation:
          "**我们在北京住了五天。** places the self-measuring duration **五天** (no **个**!) directly after **住了**. ***五个天*** adds an illegal **个**, and **五号** means the 5th calendar date.",
      },
      {
        id: "time-measure-words-m2-q15",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "dates-days",
        question: "How is the year **2008** (the year of the Beijing Olympics) read aloud in Mandarin?",
        options: [
          "两千八年 (liǎngqiān bā nián)",
          "二〇〇八年 (èr líng líng bā nián)",
          "二十八年 (èrshíbā nián)",
          "两〇〇八个年 (liǎng líng líng bā gè nián)",
        ],
        answerIndex: 1,
        hints: [
          "Calendar years are normally read digit by digit using 二 and 零/〇, followed by 年!",
          "Pronounce EVERY zero digit!",
        ],
        explanation:
          "**二〇〇八年 (èr líng líng bā nián)** reads all four digits `2-0-0-8` cleanly followed by **年** (with no **个**). *(Note: 两千零八年 is occasionally heard, whereas *两千八年* would mean 2800!)*",
      },
      {
        id: "time-measure-words-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "er-vs-liang",
        question: "Which Mandarin phrase correctly reads **Room 202** on a hotel door?",
        options: [
          "两〇两号 (liǎng líng liǎng hào)",
          "二十二号 (èrshí'èr hào)",
          "二〇二号 (èr líng èr hào)",
          "二百二十号 (èrbǎi èrshí hào)",
        ],
        answerIndex: 2,
        hints: [
          "Room, phone, and bus numbers are read digit by digit — do they use 二 or 两?",
          "Read each digit of `2-0-2` aloud followed by 号!",
        ],
        explanation:
          "**二〇二号 (èr líng èr hào)** reads room number `2-0-2` digit by digit using **二** (never **两**). Saying ***两〇两号*** breaks the digit-reading rule, while **二十二号** is 22 and **二百二十号** is 220.",
      },
      {
        id: "time-measure-words-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "core-measure-words",
        question: "In a stationery shop, Li Wei buys **three exercise notebooks** (**练习本** *liànxíběn*) and **five sheets of paper** (**纸** *zhǐ*). Which Mandarin phrase matches both items?",
        options: [
          "三本练习本和五张纸",
          "三张练习本和五本纸",
          "三本练习本和五本纸",
          "三盘练习本和五张纸",
        ],
        answerIndex: 0,
        hints: [
          "An exercise notebook has a bound spine like a book — which classifier matches bound volumes?",
          "Loose sheets of paper are single flat surfaces — NEVER use 本 for a single flat sheet of paper!",
        ],
        explanation:
          "**三本练习本和五张纸** pairs bound-volume **本** (*běn*) with notebooks and flat-sheet **张** (*zhāng*) with loose paper. A very common error is using **本** for loose sheets of paper (***五本纸***) or swapping **本** and **张**.",
      },
      {
        id: "time-measure-words-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dates-days",
        question: "On a printed Chinese school timetable, you see **周一**, **周三**, and **周日**. Which three days of the week are those?",
        options: [
          "Tuesday, Thursday, and Saturday",
          "Monday, Tuesday, and Friday",
          "Sunday, Wednesday, and Saturday",
          "Monday, Wednesday, and Sunday",
        ],
        answerIndex: 3,
        hints: [
          "周 (zhōu) is the concise written equivalent of 星期 (xīngqī) on timetables and calendars!",
          "Decode 一 (Day 1), 三 (Day 3), and 日 (Sun/Sunday).",
        ],
        explanation:
          "**Monday, Wednesday, and Sunday** — **周一 = 星期一** (Monday), **周三 = 星期三** (Wednesday), and **周日 = 星期日** (Sunday). Watch out for thinking **周一** means Sunday, since Mandarin starts the week on Monday (Day 1)!",
      },
      {
        id: "time-measure-words-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "demonstratives-duration",
        question: "An English learner wants to say **'I have Chinese class at 8:00 am'**. Which Mandarin sentence avoids the English 'at = 在' trap and uses accurate word order?",
        options: [
          "我上中文课在上午八点。",
          "我上午八个小时上中文课。",
          "我上午八点上中文课。",
          "我在上上午八点中文课。",
        ],
        answerIndex: 2,
        hints: [
          "Point-in-time ('at 8:00 am' = 上午八点) sits directly BEFORE the verb 上 with NO 在!",
          "Don't confuse clock time 八点 (8:00) with duration 八个小时 (for 8 hours)!",
        ],
        explanation:
          "**我上午八点上中文课。** places the clock point-in-time **上午八点** directly before the verb **上** without inserting **在**. Writing ***我上中文课在上午八点*** copies English word order and adds an ungrammatical **在**, while **八个小时** means *for eight hours*.",
      },
      {
        id: "time-measure-words-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clothing-animal-classifiers",
        question: "After doing the laundry, Dad says **我只找到了一只袜子** (*Wǒ zhǐ zhǎodào le yì zhī wàzi*). What has Dad found?",
        options: [
          "One complete pair of matching socks (2 socks)",
          "One single odd sock (only 1 sock)",
          "Two pairs of socks (4 socks)",
          "One pair of long trousers",
        ],
        answerIndex: 1,
        hints: [
          "Compare 一双袜子 (with pair classifier 双) against 一只袜子 (with 只)!",
          "Besides small animals, what does 只 count when used with footwear or socks?",
        ],
        explanation:
          "**One single odd sock (only 1 sock)** — **一只袜子** uses **只** (*zhī*) to specify *one individual item* from a natural pair. Finding a complete matching pair of two socks would require **双** (**一双袜子**).",
      },
    ],
  },
  {
    id: "time-measure-words-m3",
    title: "Paper 3 · IGCSE Reading, Shopping Receipts & Time Traps",
    questions: [
      {
        id: "time-measure-words-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dates-days",
        question:
          "Read this message carefully:\n> **今天是三月三十号星期一。后天是我妹妹的生日，我们打算去乌节路吃饭。**\n\n*(Hint: March **三月** has 31 days!)* When is the younger sister's birthday?",
        options: [
          "三月三十一号星期二 (Tue 31 March)",
          "四月二号星期四 (Thu 2 April)",
          "四月一号星期三 (Wed 1 April)",
          "三月二十八号星期六 (Sat 28 March)",
        ],
        answerIndex: 2,
        hints: [
          "Today (今天) = Mon 30 March. 后天 = 2 days after today!",
          "Step +1 day (明天) = Tue 31 March. Now step +1 more day into April (四月)!",
        ],
        explanation:
          "**四月一号星期三 (Wed 1 April)** — since March has 31 days, tomorrow (**明天**) is Tuesday 31st March, so the day after tomorrow (**后天**) rolls into **Wednesday 1st April**!",
      },
      {
        id: "time-measure-words-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-animal-classifiers",
        question:
          "Read Mum's Orchard Road shopping list:\n> **妈妈在乌节路买了两件白衬衫、一条蓝裙子、一双黑鞋和三双袜子。**\n\nHow many **separate shopping items/packs** (counting each pair of shoes/socks as 1 unit on the list: 2 + 1 + 1 + 3) did Mum buy?",
        options: [
          "Five",
          "Six",
          "Eight",
          "Seven",
        ],
        answerIndex: 3,
        hints: [
          "Add the quantities across all four noun phrases: 两件 (2) + 一条 (1) + 一双 (1) + 三双 (3).",
          "Check: 2 + 1 + 1 + 3 = ?",
        ],
        explanation:
          "**Seven** — 2 white shirts (**两件白衬衫**) + 1 blue skirt (**一条蓝裙子**) + 1 pair of black shoes (**一双黑鞋**) + 3 pairs of socks (**三双袜子**) = **7** units.",
      },
      {
        id: "time-measure-words-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "demonstratives-duration",
        question:
          "Read David's study diary:\n> **星期二下午四点我开始做作业。我做了四十分钟数学作业，又做了五十分钟中文作业。**\n\nAt what time did David **finish** all his homework?",
        options: [
          "下午五点半 (5:30 pm)",
          "下午四点五十分 (4:50 pm)",
          "下午五点一刻 (5:15 pm)",
          "下午六点 (6:00 pm)",
        ],
        answerIndex: 0,
        hints: [
          "Start time (point-in-time): 下午四点 = 4:00 pm.",
          "Total duration: 四十分钟 (40 min) + 五十分钟 (50 min) = 90 minutes = 1 hour 30 minutes!",
        ],
        explanation:
          "**下午五点半 (5:30 pm)** — starting at 4:00 pm (**下午四点**) and adding 40 + 50 = 90 minutes (1 hour 30 minutes) finishes at **5:30 pm** (**下午五点半**).",
      },
      {
        id: "time-measure-words-m3-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "dates-days",
        question: "Which Mandarin question asks **'What day of the week is tomorrow?'**",
        options: [
          "明天是几月几号？",
          "明天是星期几？",
          "明天是几点？",
          "明天有几个星期？",
        ],
        answerIndex: 1,
        hints: [
          "几月几号 asks for the month and date; 几点 asks for the clock time.",
          "Replace the weekday number in 星期一..六 with 几!",
        ],
        explanation:
          "**明天是星期几？** (*Míngtiān shì xīngqījǐ?*) slots **几** into the weekday number position. **几月几号** asks the calendar date, and **几个星期** asks 'how many weeks?'.",
      },
      {
        id: "time-measure-words-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "er-vs-liang",
        question: "How many times should **两** (*liǎng*) and **二** (*èr*) appear when translating: **'On Tuesday 2nd February, two students read 22 books for two hours'**?",
        options: [
          "两 appears 5 times, 二 appears 1 time",
          "两 appears 3 times, 二 appears 2 times",
          "两 appears 2 times, 二 appears 5 times",
          "两 appears 4 times, 二 appears 3 times",
        ],
        answerIndex: 2,
        hints: [
          "Translate each chunk carefully: February 2nd Tuesday = 二月二号星期二 (count the 二s!).",
          "two students = 两个学生; 22 books = 二十二本书 (two 二s!); two hours = 两个小时.",
        ],
        explanation:
          "**两 appears 2 times, 二 appears 5 times** — **二月二号星期二** uses **二** 3 times, **二十二本书** uses **二** 2 more times (= 5 **二**s), while standalone **两个学生** and **两个小时** use **两** 2 times!",
      },
      {
        id: "time-measure-words-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "core-measure-words",
        question: "Which phrase contains a **WRONG** measure word?",
        options: [
          "三本中文书 (three Chinese books)",
          "一盘饺子 (a plate of dumplings)",
          "两杯绿茶 (two cups of green tea)",
          "一本电影票 (one cinema ticket)",
        ],
        answerIndex: 3,
        hints: [
          "Check whether each noun is a bound volume, a plate of food, a cup of drink, or a flat slip of card!",
          "Is a cinema ticket (电影票) a thick bound book (本) or a flat card (张)?",
        ],
        explanation:
          "**一本电影票** is wrong because a cinema ticket is a flat slip of card/paper and requires **张** (**一张电影票**), not **本** (which is only for bound books/volumes).",
      },
      {
        id: "time-measure-words-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-animal-classifiers",
        question: "Notice the left-hand radical **衤** inside **衬衫** (*chènshān*, shirt), **裤子** (*kùzi*, trousers), and **裙子** (*qúnzi*, skirt). What does the 5-stroke radical **衤** (*yī*) represent?",
        options: [
          "clothing / garments (from 衣 yī)",
          "ceremony / altar (4-stroke 礻 shì)",
          "water / washing (氵 shuǐ)",
          "silk thread (纟 mì)",
        ],
        answerIndex: 0,
        hints: [
          "衬衫, 裤子, and 裙子 are all items you wear!",
          "Notice the extra side stroke that distinguishes 5-stroke 衤 (from 衣 clothing) from 4-stroke 礻!",
        ],
        explanation:
          "**clothing / garments (from 衣 yī)** — the 5-stroke **衤** (*yīzìpáng*) marks clothing characters like **衬, 衫, 裤, 裙, 袜**. Don't confuse it with 4-stroke **礻** (seen in **祝 / 礼**)!",
      },
      {
        id: "time-measure-words-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "demonstratives-duration",
        question: "Spot the **ONE sentence** where both calendar point-in-time and time duration are written with 100% grammatical accuracy:",
        options: [
          "去年八个月我去上海住了两个月。",
          "去年八月我去上海住了两个月。",
          "去年八月我两个月去上海住了。",
          "上个年八月我去上海住了二月。",
        ],
        answerIndex: 1,
        hints: [
          "Contrast 'August' (calendar month = 八月, no 个) with 'for two months' (duration = 两个月, with 两 + 个!).",
          "Make sure 'last year' is 去年 (never *上个年*), and put the duration 两个月 AFTER 住了!",
        ],
        explanation:
          "**去年八月我去上海住了两个月。** ('Last August I went to Shanghai and stayed for two months') uses **去年** (last year), **八月** (August, before the verb), and **两个月** (duration of 2 months, after **住了**).",
      },
      {
        id: "time-measure-words-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dates-days",
        question: "If **前天** (*the day before yesterday*) was **星期五** (*Friday*), what day of the week is **今天** (*today*)?",
        options: [
          "星期三 (Wednesday)",
          "星期六 (Saturday)",
          "星期天 (Sunday)",
          "星期一 (Monday)",
        ],
        answerIndex: 2,
        hints: [
          "前天 is 2 days BEFORE today!",
          "If 2 days ago was Friday (星期五), then yesterday (昨天) was Saturday (星期六), so today is…",
        ],
        explanation:
          "**星期天 (Sunday)** — **前天** (-2 days) = Friday, **昨天** (-1 day) = Saturday, so **今天** (0) = **星期天**!",
      },
      {
        id: "time-measure-words-m3-q10",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "er-vs-liang",
        question: "How do you say **'2,000 Singapore dollars'** (**新币** *Xīnbì*) in natural Mandarin?",
        options: [
          "二百新币",
          "二十百新币",
          "千两新币",
          "两千新币",
        ],
        answerIndex: 3,
        hints: [
          "Thousand is 千 (qiān).",
          "Before 千, Mandarin uses 两: 两千!",
        ],
        explanation:
          "**两千新币** (*liǎngqiān Xīnbì*) — 1,000 is **千**, and 2,000 uses **两千**. **二百** is only 200.",
      },
      {
        id: "time-measure-words-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "demonstratives-duration",
        question: "Which question asks **'How long does it take to go to Sentosa by MRT?'**",
        options: [
          "坐地铁去圣淘沙要多长时间？",
          "坐地铁去圣淘沙是几点？",
          "坐地铁去圣淘沙是几月几号？",
          "坐地铁去圣淘沙要多少张？",
        ],
        answerIndex: 0,
        hints: [
          "Look for the duration question phrase meaning 'how long (time)?'.",
          "几点 asks 'what clock time', not 'how long'!",
        ],
        explanation:
          "**坐地铁去圣淘沙要多长时间？** uses **多长时间** (*duō cháng shíjiān*, how long) after **要** (takes/needs). **几点** asks for a clock timestamp, and **几月几号** asks for a calendar date.",
      },
      {
        id: "time-measure-words-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "core-measure-words",
        question: "In spoken Mandarin, **一** (*yī*) rises to 2nd tone **yí** ONLY before a 4th-tone classifier, and falls to 4th tone **yì** before 1st, 2nd, or 3rd-tone classifiers. Which classifier phrase is pronounced with rising **yí**?",
        options: [
          "一杯水 (one cup of water)",
          "一件衬衫 (one shirt)",
          "一条鱼 (one fish)",
          "一碗米饭 (one bowl of rice)",
        ],
        answerIndex: 1,
        hints: [
          "Check the underlying tone of each classifier: 杯 (bēi, 1st), 件 (jiàn, 4th), 条 (tiáo, 2nd), 碗 (wǎn, 3rd).",
          "Pick the phrase whose classifier is 4th tone!",
        ],
        explanation:
          "**一件衬衫** (*yí jiàn chènshān*) — **件** (*jiàn*) is a 4th tone, causing **一** to rise to **yí**. Before **杯** (1st), **条** (2nd), and **碗** (3rd), **一** shifts to falling 4th tone **yì**!",
      },
      {
        id: "time-measure-words-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-animal-classifiers",
        question: "Which group of three nouns can **ALL** be counted with the classifier **条** (*tiáo*)?",
        options: [
          "衬衫 、 外套 、 毛衣",
          "书 、 词典 、 票",
          "裤子 、 裙子 、 鱼",
          "鞋 、 袜子 、 筷子",
        ],
        answerIndex: 2,
        hints: [
          "Look for the group where all three items share a long, narrow, or flowing shape (or lower-body garments + swimming fish)!",
          "Eliminate tops (件), books/tickets (本/张), and separate pairs (双).",
        ],
        explanation:
          "**裤子 、 裙子 、 鱼** (trousers, skirts, and fish) all take **条** (*tiáo*)! Shirts/coats/jumpers take **件**, shoes/socks/chopsticks take **双**, and books/tickets split between **本** and **张**.",
      },
      {
        id: "time-measure-words-m3-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dates-days",
        question: "What is the subtle difference between **八月九号** and **八月九日**?",
        options: [
          "号 means August while 日 means September.",
          "八月九号 means 8 hours 9 minutes, while 八月九日 means 9th August.",
          "号 can only be used for birthdays, while 日 is only for Sundays.",
          "Both mean 9th August — 号 is preferred in everyday spoken Mandarin, while 日 is more formal/written!",
        ],
        answerIndex: 3,
        hints: [
          "Both expressions name the exact same calendar date!",
          "Think of spoken conversation vs printed notices/newspapers.",
        ],
        explanation:
          "**Both mean 9th August — 号 (*hào*) is preferred in everyday spoken Mandarin, while 日 (*rì*) is used in formal writing, news, and holiday names** like **八月九日国庆节**.",
      },
      {
        id: "time-measure-words-m3-q15",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "demonstratives-duration",
        question: "Translate **'half an hour'** (30 minutes duration) into Mandarin:",
        options: [
          "半点 (bàn diǎn)",
          "半个小时 (bàn gè xiǎoshí)",
          "个半小时 (gè bàn xiǎoshí)",
          "半天 (bàn tiān)",
        ],
        answerIndex: 1,
        hints: [
          "Duration 'hour' is 小时 (xiǎoshí) with classifier 个.",
          "For 'half an hour', 半 stands BEFORE 个: 半个小时!",
        ],
        explanation:
          "**半个小时 (bàn gè xiǎoshí)** means 'half an hour'. (*Note:* **一个半小时** means *one and a half hours*, **半天** means half a day, and ***半点*** is ungrammatical without an hour number!)",
      },
      {
        id: "time-measure-words-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dates-days",
        question:
          "Read this voice message from Mei:\n> **昨天是六月十二号星期三，明天是我们学校运动会。**\n\nOn which date and day of the week is the school sports day?",
        options: [
          "六月十四号星期五 (Fri 14 June)",
          "六月十三号星期四 (Thu 13 June)",
          "六月十二号星期三 (Wed 12 June)",
          "六月十五号星期六 (Sat 15 June)",
        ],
        answerIndex: 0,
        hints: [
          "Careful! Yesterday (昨天) was Wednesday 12th June — so what date is today (今天)?",
          "The sports day is tomorrow (明天), which is TWO days after yesterday!",
        ],
        explanation:
          "**六月十四号星期五 (Fri 14 June)** — if **昨天** (yesterday) was Wednesday 12th June, then **今天** (today) is Thursday 13th June, making **明天** (tomorrow) **Friday 14th June**. A classic IGCSE listening trap is advancing only 1 day to Thursday 13th June!",
      },
      {
        id: "time-measure-words-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "core-measure-words",
        question: "At a dumpling shop in Chinatown, Ling orders **一碗饺子** (*yì wǎn jiǎozi*) while her brother orders **一盘饺子** (*yì pán jiǎozi*). What is the visual difference between their two orders?",
        options: [
          "Ling ordered dumplings with tea, while her brother ordered noodles.",
          "Ling ordered two dumplings, while her brother ordered ten.",
          "Ling ordered chicken rice on a plate, while her brother ordered soup.",
          "Ling's dumplings are served in a deep bowl (such as soup dumplings), while her brother's are served on a flat plate.",
        ],
        answerIndex: 3,
        hints: [
          "Both phrases use the exact same noun 饺子 (dumplings) and the same quantity 一 (one)!",
          "Compare the container classifiers 碗 (wǎn, with stoneware radical 石) and 盘 (pán, with flat-dish radical 皿).",
        ],
        explanation:
          "**Ling's dumplings are served in a deep bowl, while her brother's are served on a flat plate** — swapping **碗** (*wǎn*, bowl) for **盘** (*pán*, plate/flat dish) keeps the food identical (**饺子**) while changing the serving container. Learners often mix up **碗** and **盘** when reading food menus.",
      },
      {
        id: "time-measure-words-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "er-vs-liang",
        question: "Why do Mandarin speakers say **两点** (*liǎng diǎn*) for **2:00 o'clock**, yet **二点五** (*èr diǎn wǔ*) for the decimal **2.5**?",
        options: [
          "Because clock times above 1:00 always use 二, while decimals always use 两.",
          "Because 点 in 2:00 is a verb, while 点 in 2.5 is a noun.",
          "Because in 2:00 点 acts as a time measure word taking 两, whereas in 2.5 点 is the decimal point inside a pure numeral taking 二.",
          "Because 两 can never appear in any expression containing the number 五.",
        ],
        answerIndex: 2,
        hints: [
          "Ask what role 点 plays in 两点 (2 o'clock) versus 二点五 (2.5).",
          "Recall the 二 vs 两 rule: standalone 2 + measure word takes 两, while pure mathematical numerals take 二!",
        ],
        explanation:
          "**In 2:00 点 acts as a time measure word taking 两, whereas in 2.5 点 is the decimal point inside a pure numeral taking 二.** Learners who over-apply **两** to maths numbers accidentally say ***两点五***, which sounds unnatural in standard Mandarin.",
      },
      {
        id: "time-measure-words-m3-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "demonstratives-duration",
        question: "A student writes three 'this…' time expressions: **① 这个星期 ② 这个月 ③ 这个年**. Which verdict is 100% accurate?",
        options: [
          "① and ② are grammatical, whereas ③ is WRONG and must be 今年 (jīnnián).",
          "All three are grammatical because every time noun takes 这个.",
          "Only ① is grammatical; 'this month' must be 今月 and 'this year' must be 今年.",
          "All three are wrong because time words never use 这 or 个.",
        ],
        answerIndex: 0,
        hints: [
          "Check 'this week' (这个星期) and 'this month' (这个月) — both are completely standard!",
          "Now test 'this year': does Mandarin EVER allow *这个年*?",
        ],
        explanation:
          "**① and ② are grammatical, whereas ③ is WRONG and must be 今年 (jīnnián).** Because **这个星期** ('this week') and **这个月** ('this month') both use **这个**, many students wrongly extend the pattern to ***这个年*** instead of **今年**.",
      },
      {
        id: "time-measure-words-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "demonstratives-duration",
        question:
          "Read this MRT & study note:\n> **从我家坐地铁去图书馆要二十分钟，我在图书馆看了一个半小时书。**\n\nHow long did the speaker spend **reading at the library**?",
        options: [
          "20 minutes",
          "1 hour 30 minutes (90 minutes)",
          "30 minutes",
          "2 hours 30 minutes (150 minutes)",
        ],
        answerIndex: 1,
        hints: [
          "Skip 二十分钟 (20 minutes) — that is the MRT journey time, not the reading time!",
          "Decode 一个半小时 carefully: 一个 (1) + 半 (half) + 小时 (hour)!",
        ],
        explanation:
          "**1 hour 30 minutes (90 minutes)** — **一个半小时** (*yí gè bàn xiǎoshí*) means *one and a half hours*. Watch out for two common traps: confusing **一个半小时** (1.5 hours) with **半个小时** (30 minutes), or accidentally picking **二十分钟** (the MRT commute time).",
      },
    ],
  },
  {
    id: "time-measure-words-m4",
    title: "Paper 4 · Daily Scenarios, Food Containers & Demonstratives",
    questions: [
      {
        id: "time-measure-words-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "dates-days",
        question: "A classmate asks **你的生日是几月几号？** (*Nǐ de shēngrì shì jǐ yuè jǐ hào?*). Which reply answers the question directly and naturally?",
        options: [
          "我的生日是星期五。",
          "我的生日有两个月。",
          "我的生日是四月十二号。",
          "我的生日是下午三点。",
        ],
        answerIndex: 2,
        hints: [
          "几月几号 asks for a specific calendar month and date!",
          "Replace the first 几 with a month (1–12) and the second 几 with a date (1–31) — with NO 个!",
        ],
        explanation:
          "**我的生日是四月十二号。** ('My birthday is 12th April') answers **几月几号** directly in Big → Small order. **星期五** answers **星期几**, **下午三点** answers **几点**, and **两个月** is a duration ('two months'), not a date.",
      },
      {
        id: "time-measure-words-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "er-vs-liang",
        question: "How do you write **'twelve apples'** in Mandarin?",
        options: [
          "十二个苹果",
          "十两个苹果",
          "一十二个苹果",
          "二十个苹果",
        ],
        answerIndex: 0,
        hints: [
          "Check how 11–19 are formed: 十 + digit (never add 一 before standalone 12!).",
          "Multi-digit numbers ending in 2 NEVER switch 二 to 两!",
        ],
        explanation:
          "**十二个苹果** (*shí'èr gè píngguǒ*) keeps **二** inside the multi-digit number 12 and omits leading **一**. Saying ***十两个苹果*** over-uses **两**, ***一十二*** is wrong for standalone 12, and **二十** means 20.",
      },
      {
        id: "time-measure-words-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "core-measure-words",
        question: "At breakfast, Mum hands you **two bottles of milk** (**牛奶** *niúnǎi*). Which Mandarin phrase matches?",
        options: [
          "两杯牛奶",
          "二瓶牛奶",
          "两碗牛奶",
          "两瓶牛奶",
        ],
        answerIndex: 3,
        hints: [
          "Match 'bottle' to 瓶 (píng), not cup (杯) or bowl (碗).",
          "Standalone '2' directly before a classifier ALWAYS uses 两!",
        ],
        explanation:
          "**两瓶牛奶** (*liǎng píng niúnǎi*) pairs **两** with the bottle classifier **瓶**. ***二瓶牛奶*** breaks the **两** + classifier rule, while **两杯牛奶** means two cups/glasses and **两碗牛奶** means two bowls.",
      },
      {
        id: "time-measure-words-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clothing-animal-classifiers",
        question: "Which classifier completes **爸爸买了一___新毛衣** (*Dad bought a new jumper*)?",
        options: [
          "条 (tiáo)",
          "件 (jiàn)",
          "双 (shuāng)",
          "张 (zhāng)",
        ],
        answerIndex: 1,
        hints: [
          "Where on the body do you wear a jumper (毛衣 máoyī)?",
          "Recall the head-to-toe outfit rule: upper-body tops = 件, bottoms = 条, footwear = 双!",
        ],
        explanation:
          "**件 (jiàn)** classifies upper-body clothing such as jumpers (**一件毛衣**), shirts (**一件衬衫**), and coats (**一件外套**). **条** is for lower-body garments like trousers and skirts, **双** is for pairs, and **张** is for flat surfaces.",
      },
      {
        id: "time-measure-words-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "demonstratives-duration",
        question: "How do you say **'that bowl of beef noodles'** in Mandarin?",
        options: [
          "那碗牛肉面",
          "哪碗牛肉面",
          "那牛肉面",
          "那盘牛肉面",
        ],
        answerIndex: 0,
        hints: [
          "Choose 那 (nà, that — NO mouth radical) rather than 哪 (nǎ, which — with mouth radical 口).",
          "Include the bowl classifier 碗 (wǎn) directly between 那 and 牛肉面!",
        ],
        explanation:
          "**那碗牛肉面** (*nà wǎn niúròumiàn*) combines **那** ('that') + mandatory classifier **碗** ('bowl') + **牛肉面**. **哪碗牛肉面** means *which* bowl, ***那牛肉面*** illegally drops the classifier, and **盘** means a flat plate.",
      },
      {
        id: "time-measure-words-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dates-days",
        question: "Read this calendar clue: **今天是二〇二六年一月一号星期四。请问，昨天是哪一年几月几号星期几？**",
        options: [
          "二〇二六年十二月三十一号星期三",
          "二〇二五年十二月三十号星期三",
          "二〇二五年十二月三十一号星期三",
          "二〇二五年十二月三十一号星期五",
        ],
        answerIndex: 2,
        hints: [
          "Today (今天) is Thursday 1st January 2026 — stepping back to yesterday (昨天) crosses BOTH the month AND the year!",
          "December (十二月) has 31 days, and one day before Thursday (星期四) is Wednesday (星期三)!",
        ],
        explanation:
          "**二〇二五年十二月三十一号星期三** (Wednesday, 31st December 2025) steps back 1 day from Thu 1 Jan 2026 across New Year's Eve. Common traps include forgetting to change 2026 back to **二〇二五年**, giving December only 30 days, or stepping forward to Friday (**星期五**).",
      },
      {
        id: "time-measure-words-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "er-vs-liang",
        question: "Which phrase uses **两** (*liǎng*) **INCORRECTLY**?",
        options: [
          "两杯咖啡 (two cups of coffee)",
          "第两个星期 (the second week)",
          "两千个人 (2,000 people)",
          "两只白猫 (two white cats)",
        ],
        answerIndex: 1,
        hints: [
          "Check each phrase against the 二 vs 两 table: standalone 2 + classifier, before 千, or ordinal with 第!",
          "Which prefix NEVER allows 两 right after it?",
        ],
        explanation:
          "**第两个星期** is WRONG because the ordinal prefix **第** (*dì*) ALWAYS takes **二** — it must be **第二个星期** (*dì-èr gè xīngqī*). The other three phrases (**两杯咖啡, 两千个人, 两只白猫**) correctly use **两** before classifiers and **千**.",
      },
      {
        id: "time-measure-words-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "core-measure-words",
        question: "At lunch you order **one cup of coffee**, **one bowl of soup**, and **one plate of dumplings**. Which trio of classifiers completes **一___咖啡、一___汤、一___饺子**?",
        options: [
          "碗 、 盘 、 杯",
          "瓶 、 杯 、 盘",
          "杯 、 盘 、 碗",
          "杯 、 碗 、 盘",
        ],
        answerIndex: 3,
        hints: [
          "Match each item to its serving vessel: coffee = cup, soup = bowl, dumplings = plate.",
          "Cup = 杯 (bēi), bowl = 碗 (wǎn), plate = 盘 (pán).",
        ],
        explanation:
          "**杯 、 碗 、 盘** produces **一杯咖啡** (a cup of coffee), **一碗汤** (a bowl of soup), and **一盘饺子** (a plate of dumplings). Swapping **碗** and **盘** would put soup on a flat plate!",
      },
      {
        id: "time-measure-words-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-animal-classifiers",
        question: "Which sentence accurately translates **'There are two long roads in front of the school'** (using **路** *lù*, road)?",
        options: [
          "学校前面有两张路。",
          "学校前面有两双路。",
          "学校前面有两条路。",
          "学校前面有两本路。",
        ],
        answerIndex: 2,
        hints: [
          "Picture a road winding through Singapore from above — what 3D shape classifier matches long, narrow, winding things?",
          "It is the exact same classifier used for trousers (裤子), skirts (裙子), and fish (鱼)!",
        ],
        explanation:
          "**学校前面有两条路。** (*Xuéxiào qiánmian yǒu liǎng tiáo lù.*) uses **条** (*tiáo*) for long, narrow, winding features like roads (**一条路**) and rivers (**一条河**). **张** is for flat sheets/tables, **双** is for pairs, and **本** is for books.",
      },
      {
        id: "time-measure-words-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "demonstratives-duration",
        question: "You want to ask a shop assistant **'How much is that blue skirt?'** Which Mandarin question is 100% accurate?",
        options: [
          "那条蓝裙子多少钱？",
          "哪条蓝裙子多少钱？",
          "那蓝裙子多少钱？",
          "那件蓝裙子多少钱？",
        ],
        answerIndex: 0,
        hints: [
          "Check two things: 'that' is 那 (no 口), and skirts (裙子) are lower-body garments taking 条!",
          "Never omit the measure word between 那 and the noun!",
        ],
        explanation:
          "**那条蓝裙子多少钱？** (*Nà tiáo lán qúnzi duōshao qián?*) uses **那** ('that') + **条** (the skirt classifier). **哪条** means 'which skirt', ***那蓝裙子*** drops the mandatory classifier, and **件** is for upper-body tops rather than skirts.",
      },
      {
        id: "time-measure-words-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dates-days",
        question: "Why does Mandarin write **八月** for *August* but **八个月** for *eight months*?",
        options: [
          "Because 月 is only used for years unless 个 is added.",
          "Because omitting 个 names the 8th calendar month, whereas adding 个 turns 月 into a counted quantity or duration.",
          "Because 八月 is spoken Mandarin while 八个月 is formal written Mandarin.",
          "Because 个 is added whenever the number is larger than six.",
        ],
        answerIndex: 1,
        hints: [
          "Compare the calendar label 'August' (a fixed point on the calendar) with '8 months' (a duration of time).",
          "What grammatical job does the classifier 个 do between 八 and 月?",
        ],
        explanation:
          "**Omitting 个 names the 8th calendar month (August), whereas adding 个 turns 月 into a counted quantity/duration (eight months).** Confusing **八月** with **八个月** (or **二月** with **两个月**) is one of the easiest ways to misread IGCSE schedules.",
      },
      {
        id: "time-measure-words-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "er-vs-liang",
        question: "In Singapore, you wait for **Bus No. 22**. How is **Bus 22** normally read aloud?",
        options: [
          "两两路 (liǎng liǎng lù)",
          "二十两路 (èrshíliǎng lù)",
          "两十二路 (liǎngshí'èr lù)",
          "二十二路 (èrshí'èr lù)",
        ],
        answerIndex: 3,
        hints: [
          "A two-digit bus route is usually read as an ordinary number.",
          "Inside the number 22, both digits use 二 (èr), never 两!",
        ],
        explanation:
          "**二十二路 (èrshí'èr lù)** reads a two-digit bus route as an ordinary number, keeping **二** in every slot of 22 (never **两**). All three distractors illegally sneak **两** into a route number or multi-digit numeral.",
      },
      {
        id: "time-measure-words-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "core-measure-words",
        question: "A classmate asks **你家有几口人？** and you want to reply **'There are four people in my family'**. Which reply matches the classifier used for household totals?",
        options: [
          "我家有四口人。",
          "我家有四本人。",
          "我家有四只人。",
          "我家有四张人。",
        ],
        answerIndex: 0,
        hints: [
          "Mirror the classifier used in the question 几口人!",
          "Which measure word counts family members in a household?",
        ],
        explanation:
          "**我家有四口人。** (*Wǒ jiā yǒu sì kǒu rén.*) mirrors the household classifier **口** (*kǒu*). **本** (books), **只** (small animals), and **张** (flat surfaces) can never count people.",
      },
      {
        id: "time-measure-words-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-animal-classifiers",
        question: "Why can you NEVER say ***一双裤子*** for 'a pair of trousers' in Mandarin?",
        options: [
          "Because 裤子 is an animal noun and must take 只.",
          "Because 双 can only be used with numbers larger than two.",
          "Because 双 (又 + 又) requires two physically separate objects, whereas trousers are one connected long garment taking 条.",
          "Because all clothing nouns in Mandarin can only ever take 件.",
        ],
        answerIndex: 2,
        hints: [
          "Apply the 'Can-You-Separate-Them Test' to shoes versus trousers!",
          "Can you hold a left trouser leg in one hand and a right trouser leg in the other without scissors?",
        ],
        explanation:
          "**双 (又 + 又) requires two physically separate matching objects** (like two shoes or two chopsticks), whereas trousers are one connected long garment and take **条** (**一条裤子**). Assuming every clothing item takes **件** is another common trap.",
      },
      {
        id: "time-measure-words-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "demonstratives-duration",
        question: "You want to ask how many students attend a large secondary school (around 1,200 students). Which question is the MOST natural?",
        options: [
          "你们学校有几口学生？",
          "你们学校有多少个学生吗？",
          "你们学校有几个学生吗？",
          "你们学校有多少学生？",
        ],
        answerIndex: 3,
        hints: [
          "For large expected numbers (>10), choose 多少 rather than 几 — and remember 个 is optional after 多少!",
          "Question-word check: can 多少 or 几 EVER take 吗 at the end?",
        ],
        explanation:
          "**你们学校有多少学生？** uses **多少** (for numbers >10, where **个** is optional) with NO **吗**. Adding **吗** to a **多少 / 几** question is a classic grammar error, and **几口** is both too small (1–10) and restricted to household family members.",
      },
      {
        id: "time-measure-words-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "dates-days",
        question:
          "Read this family chat:\n> **前天是七月三十号星期四，明天我们飞去上海。**\n\n*(Hint: July **七月** has 31 days!)* On which date and weekday is the flight to Shanghai?",
        options: [
          "八月一号星期六 (Sat 1 August)",
          "八月二号星期天 (Sun 2 August)",
          "八月二号星期七 (Sun 2 August)",
          "七月三十一号星期五 (Fri 31 July)",
        ],
        answerIndex: 1,
        hints: [
          "Map every step on the 5-day line: 前天 (-2) = Thu 30 July → 昨天 (-1) = Fri 31 July → 今天 (0) = ?",
          "Since July has 31 days, 今天 is Sat 1 August — now advance 1 more day to 明天 (+1), and remember how to say Sunday!",
        ],
        explanation:
          "**八月二号星期天 (Sun 2 August)** — from **前天** (Thu 30 July) to **明天** is a jump of +3 days: Fri 31 July (**昨天**) → Sat 1 August (**今天**) → Sun 2 August (**明天**). Watch out for stopping at **今天** (Sat 1 Aug) or writing the non-existent ***星期七***!",
      },
      {
        id: "time-measure-words-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "er-vs-liang",
        question: "Compare the four-digit number **2,008** when counting a **quantity** (*2,008 students*) versus naming a **calendar year** (*the year 2008*). Which pair matches standard Mandarin?",
        options: [
          "Quantity: 二〇〇八个学生  ·  Year: 两千零八年",
          "Quantity: 两千八个学生  ·  Year: 二〇八年",
          "Quantity: 二千零零八个学生  ·  Year: 两〇〇八年",
          "Quantity: 两千零八个学生  ·  Year: 二〇〇八年",
        ],
        answerIndex: 3,
        hints: [
          "For quantities of 2,000+, use 两千 and say 零 ONCE for an internal zero gap!",
          "For calendar years, read all four digits individually using 二 and 〇/零 (never 两)!",
        ],
        explanation:
          "**Quantity: 两千零八个学生 · Year: 二〇〇八年** — quantities use **两千** + a single **零** for the empty hundreds/tens gap (**两千零八**), whereas calendar years read each digit individually using **二** (**二〇〇八年**). Writing **两千八** means 2,800, not 2,008!",
      },
      {
        id: "time-measure-words-m4-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "core-measure-words",
        question: "What is the exact grammatical error in the sentence ***我昨天买了三书和两茶***?",
        options: [
          "It puts numbers directly before nouns without measure words — it must be 三本书 and 两杯茶.",
          "It uses 两 instead of 二 before 茶 — it must be 二茶.",
          "It puts 昨天 before the verb 买了 instead of at the end of the sentence.",
          "It uses 三 instead of 三个 before 书, while 茶 needs no measure word.",
        ],
        answerIndex: 0,
        hints: [
          "Check the golden structure for counting any Mandarin noun: Number + Measure Word + Noun!",
          "What classifiers belong before 书 (book) and 茶 (tea)?",
        ],
        explanation:
          "**It puts numbers directly before nouns without measure words — it must be 三本书 and 两杯茶.** Mandarin treats nouns as mass-like until packaged by a classifier, so ***三书*** and ***两茶*** are ungrammatical. **昨天** is already in the right pre-verb slot!",
      },
      {
        id: "time-measure-words-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clothing-animal-classifiers",
        question:
          "Read Xiao Hua's room description:\n> **我的房间里有一张床、一张桌子、三张照片、一双运动鞋和两本词典。**\n\nHow many objects in Xiao Hua's room are counted with the flat-surface classifier **张** (*zhāng*)?",
        options: [
          "2",
          "3",
          "5",
          "8",
        ],
        answerIndex: 2,
        hints: [
          "Scan for every phrase containing 张: 床 (bed), 桌子 (table), and 照片 (photos).",
          "Skip 一双运动鞋 (双) and 两本词典 (本), then add 1 + 1 + 3!",
        ],
        explanation:
          "**5** — 1 bed (**一张床**) + 1 table (**一张桌子**) + 3 photos (**三张照片**) = **5** items counted with **张**. Adding all items in the sentence gives **8**, while forgetting flat-topped furniture (**床, 桌子**) mistakenly gives only **3**.",
      },
      {
        id: "time-measure-words-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "demonstratives-duration",
        question: "Compare **他去了三天** (*He went for three days*) with **他三天没去上学** (*He hasn't gone to school for three days*). Why does the duration **三天** jump BEFORE **没去** in the negative sentence?",
        options: [
          "Because 三天 means 'the 3rd of the month' whenever 没 appears.",
          "Because when an action did NOT happen, there is no completed action to measure afterwards, so the duration shifts before 没.",
          "Because 天 is the only time word that always sits before every Mandarin verb.",
          "Because negative sentences in Mandarin must drop the verb completely.",
        ],
        answerIndex: 1,
        hints: [
          "In 他去了三天, the trip actually took place and lasted 3 days afterwards.",
          "In 他三天没去上学, did any school attendance happen for 3 days?",
        ],
        explanation:
          "**When an action did NOT happen, there is no completed action to measure afterwards, so the duration shifts before 没** (**三天没去上学**). Students who rigidly keep duration after every verb accidentally write ungrammatical negative sentences; remember also that **三天** always means *3 days*, whereas 'the 3rd' is **三号 / 三日**.",
      },
    ],
  },
  {
    id: "time-measure-words-m5",
    title: "Paper 5 · Radicals, Tone Sandhi & Number Precision",
    questions: [
      {
        id: "time-measure-words-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "dates-days",
        question: "Look at the character **明** (*míng*) inside **明天** (*tomorrow*) and **明年** (*next year*). Which two components combine to form **明**?",
        options: [
          "木 (wood) + 皿 (dish)",
          "日 (sun) + 月 (moon)",
          "口 (mouth) + 那 (that)",
          "又 (hand) + 又 (hand)",
        ],
        answerIndex: 1,
        hints: [
          "Inspect the left and right halves of 明: both are celestial symbols you already know from dates and months!",
          "日 means sun/day and 月 means moon/month — together they mean 'bright / next'!",
        ],
        explanation:
          "**日 (sun) + 月 (moon)** combine to form **明** (*míng*, bright — picturing the bright new day **明天** or next year **明年**). **口 + 那** forms **哪** ('which'), and **又 + 又** forms **双** ('pair').",
      },
      {
        id: "time-measure-words-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "er-vs-liang",
        question: "How do you write the number **99** in Mandarin characters?",
        options: [
          "九九 (jiǔjiǔ)",
          "十十九 (shíshíjiǔ)",
          "九百九 (jiǔbǎi jiǔ)",
          "九十九 (jiǔshíjiǔ)",
        ],
        answerIndex: 3,
        hints: [
          "Follow the 20–99 formula: tens digit + 十 + ones digit!",
          "How many tens (九十) plus how many ones (九)?",
        ],
        explanation:
          "**九十九 (jiǔshíjiǔ)** follows the regular **digit + 十 + digit** pattern (9 tens + 9). Dropping **十** (***九九***) only reads two loose digits rather than the quantity 99, while **九百九** means 990!",
      },
      {
        id: "time-measure-words-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "core-measure-words",
        question: "Look at the radical **木** (*mù*, tree/wood) inside **本** (*běn*, classifier for books) and **杯** (*bēi*, cup). What clue does **木** provide in these two characters?",
        options: [
          "Books come from tree wood pulp (root mark on 木), and ancient cups were carved from wood.",
          "Both books and cups were traditionally fired from stoneware and clay.",
          "Both characters are pronounced mù in modern Mandarin.",
          "The 木 radical means both classifiers can only be used for outdoor trees.",
        ],
        answerIndex: 0,
        hints: [
          "Recall the guide's radical clues: 本 marks the root of 木, while 杯 combines 木 + 不 (bù, sound clue).",
          "Connect wood/tree material to how paper books and ancient cups were made!",
        ],
        explanation:
          "**Books come from tree wood pulp (root mark on 木), and ancient cups were carved from wood.** Don't confuse **木** (wood, in **本 / 杯**) with **石** (stone/ceramic, in **碗**, bowl)!",
      },
      {
        id: "time-measure-words-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clothing-animal-classifiers",
        question: "Look at the character **双** (*shuāng*, pair). It places two identical right-hand components (**又 + 又**) side by side. How does that structure help you use **双** accurately?",
        options: [
          "It reminds you that 双 is only for round fruits and drinks.",
          "It shows that 双 is used for any single garment with two legs, including trousers.",
          "It shows two physically separate matching items side by side, such as shoes, socks, or chopsticks.",
          "It proves that 双 can replace 两 before every Mandarin noun.",
        ],
        answerIndex: 2,
        hints: [
          "Each 又 is a separate hand — two distinct pieces forming a matched pair!",
          "Remember the trousers trap: are trousers two physically separate pieces?",
        ],
        explanation:
          "**It shows two physically separate matching items side by side**, such as **一双鞋** (shoes), **一双袜子** (socks), and **一双筷子** (chopsticks). Treating trousers as a **双** pair is the classic English-translation trap — trousers take **条** (**一条裤子**)!",
      },
      {
        id: "time-measure-words-m5-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "demonstratives-duration",
        question: "Look carefully at **那** (*nà*) and **哪** (*nǎ*). What is the visual difference between them, and what does it signal?",
        options: [
          "那 has the mouth radical 口 to mean 'which', while 哪 means 'that'.",
          "Both characters mean 'this' and can be swapped freely before any classifier.",
          "哪 has the wood radical 木 and can only be used with books.",
          "哪 adds the mouth radical 口 on the left to ask 'which?' (speaking a question), whereas 那 means 'that'.",
        ],
        answerIndex: 3,
        hints: [
          "Spot the little square 口 on the left of 哪!",
          "Which of the two asks a question ('which?') — opening your mouth 口 to ask?",
        ],
        explanation:
          "**哪 adds the mouth radical 口 on the left to ask 'which?'**, whereas **那** (without **口**) points out **'that'**. Mixing up **那本书** ('that book') and **哪本书？** ('which book?') is a very frequent exam slip!",
      },
      {
        id: "time-measure-words-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dates-days",
        question: "In Singapore Mandarin, your grandmother says **礼拜三我们去吃鸡饭** (*Lǐbàisān wǒmen qù chī jīfàn*). When are you going for chicken rice?",
        options: [
          "On Tuesday",
          "On Wednesday",
          "On Thursday",
          "In March",
        ],
        answerIndex: 1,
        hints: [
          "礼拜 (lǐbài) is Singapore's colloquial everyday word for 星期 (day of the week)!",
          "Count from Day 1 = Monday: 礼拜一 (Mon) → 礼拜二 (Tue) → 礼拜三 = ?",
        ],
        explanation:
          "**On Wednesday** — **礼拜三** equals **星期三** (Day 3 of the week = Wednesday). A frequent trap is misreading **三** as March (**三月**) or miscounting weekdays from Sunday instead of Monday.",
      },
      {
        id: "time-measure-words-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "er-vs-liang",
        question: "At a Chinatown stall, one vendor quotes **三百五** (*sānbǎi wǔ*), while the stall next door quotes **三百零五** (*sānbǎi líng wǔ*). What are those two prices?",
        options: [
          "305 and 350",
          "35 and 305",
          "350 and 305",
          "3,500 and 305",
        ],
        answerIndex: 2,
        hints: [
          "Compare 一百五 (casual shorthand for 150) versus 一百零五 (105 with internal zero gap)!",
          "Which phrase has 零 holding the empty tens column?",
        ],
        explanation:
          "**350 and 305** — **三百五** is casual spoken shorthand for **三百五十** (350), whereas **三百零五** uses **零** to signal an empty tens place (305). Dropping **零** turns 305 into 350 — an expensive mistake at a market!",
      },
      {
        id: "time-measure-words-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "core-measure-words",
        question: "The right-hand radical **瓦** (*wǎ*, pottery/earthenware) inside **瓶** (*píng*) signals a bottle, and **艹** (*cǎo*, plant) on top of **茶** (*chá*) signals tea leaves. Which phrase accurately says **'two bottles of iced tea'**?",
        options: [
          "两瓶冰茶",
          "二瓶冰茶",
          "两杯冰茶",
          "两碗冰茶",
        ],
        answerIndex: 0,
        hints: [
          "Choose bottle (瓶 píng) rather than cup (杯) or bowl (碗).",
          "Check standalone '2' directly before 瓶: 二瓶 or 两瓶?",
        ],
        explanation:
          "**两瓶冰茶** (*liǎng píng bīngchá*) pairs standalone **两** with the bottle classifier **瓶**. ***二瓶冰茶*** violates the **两** + classifier rule, and **两杯冰茶** changes the container to cups.",
      },
      {
        id: "time-measure-words-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-animal-classifiers",
        question: "Which two radicals appear on top of **筷子** (*kuàizi*, chopsticks) and on the left of **鞋** (*xié*, shoes), respectively?",
        options: [
          "Clothing radical 衤 and wood radical 木",
          "Bamboo radical ⺮ and leather radical 革",
          "Stone radical 石 and water radical 氵",
          "Bow radical 弓 and mouth radical 口",
        ],
        answerIndex: 1,
        hints: [
          "Think of the traditional natural materials used to make chopsticks (筷) and shoes (鞋)!",
          "Chopsticks were carved from bamboo (⺮), while shoes were stitched from leather (革)!",
        ],
        explanation:
          "**Bamboo radical ⺮ and leather radical 革** — **筷** combines bamboo (**⺮**) with sound clue **快** (*kuài*), and **鞋** begins with the leather radical **革** (*gé*). Clothing radical **衤** appears in **衬衫 / 裤子 / 裙子**, not in shoes or chopsticks.",
      },
      {
        id: "time-measure-words-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "demonstratives-duration",
        question: "Which sentence places **BOTH** the point-in-time and the duration accurately for **'Yesterday evening I read Chinese books for forty minutes'**?",
        options: [
          "我看了昨天晚上四十分钟中文书。",
          "昨天晚上我四十分钟看了中文书。",
          "昨天晚上我看了四十个分钟中文书。",
          "昨天晚上我看了四十分钟中文书。",
        ],
        answerIndex: 3,
        hints: [
          "Place WHEN (昨天晚上) BEFORE the verb 看了, and HOW LONG (四十分钟) AFTER the verb 看了!",
          "Remember the self-measuring trio (年, 天, 分钟): does 分钟 EVER take 个?",
        ],
        explanation:
          "**昨天晚上我看了四十分钟中文书。** puts point-in-time **昨天晚上** before the verb and self-measuring duration **四十分钟** (NO **个**!) after **看了**. ***四十个分钟*** inserts an illegal **个**, and moving **四十分钟** before **看了** breaks duration placement.",
      },
      {
        id: "time-measure-words-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dates-days",
        question: "In **周末** (*zhōumò*, weekend), **周** means 'week/cycle' and **末** means 'end'. Which pair of days makes up **周末**?",
        options: [
          "星期六和星期天 (Saturday and Sunday)",
          "星期五和星期六 (Friday and Saturday)",
          "星期一和星期二 (Monday and Tuesday)",
          "前天和后天 (day before yesterday and day after tomorrow)",
        ],
        answerIndex: 0,
        hints: [
          "Mandarin counts weekdays from Monday (星期一) through Saturday (星期六) and Sunday (星期天).",
          "Which two days sit at the end of the week?",
        ],
        explanation:
          "**星期六和星期天 (Saturday and Sunday)** form the weekend (**周末**). Confusing **星期五** (Friday) with Saturday is a common off-by-one mistake if learners accidentally count from Sunday as Day 1.",
      },
      {
        id: "time-measure-words-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "er-vs-liang",
        question: "According to the tone-sandhi rule for **一** (*yī*), **一** keeps its original flat 1st tone **yī** when counting or inside calendar months and ordinals. In which phrase does **一** stay 1st tone **yī** rather than shifting to **yí** or **yì**?",
        options: [
          "一个苹果 (one apple)",
          "一本词典 (one dictionary)",
          "一月一日 (1st January)",
          "一件外套 (one coat)",
        ],
        answerIndex: 2,
        hints: [
          "Check which phrases put 一 directly before a measure word (个, 本, 件) — those trigger tone sandhi to yí or yì!",
          "Find the calendar date where 一 acts as a serial number ('Month 1, Day 1')!",
        ],
        explanation:
          "**一月一日 (1st January)** keeps 1st tone **yī** (*yīyuè yī rì*) because calendar dates and ordinals (**第一**) do not trigger **一** tone sandhi. Before classifiers, **一** shifts to **yí** (**一个, 一件**) or **yì** (**一本**).",
      },
      {
        id: "time-measure-words-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "core-measure-words",
        question: "In spoken Mandarin, **一** shifts to falling 4th tone **yì** before 1st-, 2nd-, and 3rd-tone classifiers, and rises to 2nd tone **yí** before 4th-tone classifiers. In which group are **ALL THREE** phrases spoken with falling **yì**?",
        options: [
          "一个人 · 一杯茶 · 一碗汤",
          "一杯茶 · 一盘鸡饭 · 一碗汤",
          "一件衬衫 · 一个人 · 一张票",
          "一本书 · 一件外套 · 一条鱼",
        ],
        answerIndex: 1,
        hints: [
          "Check the tones of the 4th-tone classifiers 个 (gè) and 件 (jiàn): before those two, 一 rises to 2nd tone yí!",
          "Eliminate every group that contains 一个 or 一件!",
        ],
        explanation:
          "**一杯茶 · 一盘鸡饭 · 一碗汤** (*yì bēi chá · yì pán jīfàn · yì wǎn tāng*) — **杯** (1st), **盘** (2nd), and **碗** (3rd) all cause **一** to fall to 4th tone **yì**. Every other group includes **一个** (*yí gè*) or **一件** (*yí jiàn*), where 4th-tone classifiers force **一** up to **yí**!",
      },
      {
        id: "time-measure-words-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-animal-classifiers",
        question: "The flat-surface classifier **张** (*zhāng*) combines bow (**弓**) + long (**长**), originally picturing a bowstring stretched flat. Which group of three nouns can **ALL** be counted with **张**?",
        options: [
          "纸 、 桌子 、 床",
          "书 、 纸 、 票",
          "桌子 、 裤子 、 照片",
          "票 、 筷子 、 床",
        ],
        answerIndex: 0,
        hints: [
          "Test every noun for a flat sheet or flat-topped furniture surface!",
          "Eliminate bound books (书 → 本), long garments (裤子 → 条), and separate pairs (筷子 → 双)!",
        ],
        explanation:
          "**纸 、 桌子 、 床** (paper, table, bed) ALL take **张** (**一张纸, 一张桌子, 一张床**). A classic exam trap is slipping **书** (which takes **本**) into a flat-paper group alongside **纸** and **票**.",
      },
      {
        id: "time-measure-words-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "demonstratives-duration",
        question: "Which time-unit trio is **self-measuring** in Mandarin, meaning you must **NEVER** place **个** in front of any of the three?",
        options: [
          "小时 · 月 · 星期",
          "点 · 星期 · 天",
          "小时 · 年 · 分钟",
          "年 · 天 · 分钟",
        ],
        answerIndex: 3,
        hints: [
          "Chant the guide's memory rule contrasting units that KEEP 个 against units with NO 个!",
          "Remember: 两个小时, 两个月, and 两个星期 all KEEP 个!",
        ],
        explanation:
          "**年 · 天 · 分钟** (*years, days, minutes*) are self-measuring and NEVER take **个** (**三年, 五天, 二十分钟**). By contrast, **月** requires **个** for durations (**两个月**), and **小时 / 星期** normally take **个** (**两个小时, 两个星期**; 两小时 is also acceptable).",
      },
      {
        id: "time-measure-words-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "dates-days",
        question:
          "A school timetable announces:\n> **我们五月二十九号星期五开始放假，一共放五天假。**\n\n*(Hint: May **五月** has 31 days!)* If Day 1 of the holiday is Friday 29th May, which date and weekday is the **5th and final day** of the holiday?",
        options: [
          "六月一号星期一 (Mon 1 June)",
          "六月三号星期三 (Wed 3 June)",
          "六月二号星期二 (Tue 2 June)",
          "五月三十四号星期二 (impossible date)",
        ],
        answerIndex: 2,
        hints: [
          "List all 5 days inclusively starting with Day 1 = Fri 29 May, Day 2 = Sat 30 May, Day 3 = Sun 31 May!",
          "May ends on the 31st, so Day 4 rolls into Mon 1 June — what is Day 5?",
        ],
        explanation:
          "**六月二号星期二 (Tue 2 June)** — counting all 5 holiday days inclusively gives Fri 29 May (Day 1), Sat 30 May (Day 2), Sun 31 May (Day 3), Mon 1 June (Day 4), and **Tue 2 June (Day 5)**. A classic off-by-one trap is blindly adding 5 to 29 and landing on Wed 3 June (which would be 6 days of holiday!).",
      },
      {
        id: "time-measure-words-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "er-vs-liang",
        question: "Which Mandarin phrase accurately writes **'4,020 books'** in a school library?",
        options: [
          "四千零二十本书",
          "四千二十本书",
          "四千零两十本书",
          "四千零零二十本书",
        ],
        answerIndex: 0,
        hints: [
          "Break 4,020 into place values: 4 thousands (四千) + 0 hundreds (internal zero gap!) + 2 tens (二十).",
          "Say 零 ONCE for an internal zero gap, and remember multi-digit 20 is always 二十 (never 两十)!",
        ],
        explanation:
          "**四千零二十本书** (*sìqiān líng èrshí běn shū*) uses a single **零** for the empty hundreds column and keeps **二十** (never ***两十***). Dropping **零** (***四千二十***) breaks formal place-value rules, and repeating **零零** is incorrect for quantities.",
      },
      {
        id: "time-measure-words-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "core-measure-words",
        question: "At a convenience store in Singapore, you ask for **一瓶绿茶** (*yì píng lǜchá*) instead of **一杯绿茶** (*yì bēi lǜchá*). What changes when you swap **杯** for **瓶**?",
        options: [
          "You change the drink from green tea to iced water.",
          "You change the quantity from one item to two items.",
          "You shift from spoken Mandarin to formal written Mandarin without altering the packaging.",
          "You change the container from an open cup or glass to a bottle.",
        ],
        answerIndex: 3,
        hints: [
          "Notice that the number (一) and the noun (绿茶, green tea) stay completely identical!",
          "Compare container classifiers 杯 (cup/glass) versus 瓶 (bottle)!",
        ],
        explanation:
          "**You change the container from an open cup or glass to a bottle** — changing a measure word on the exact same noun (**绿茶**) lets Mandarin specify packaging cleanly: **一杯绿茶** (cup/glass) vs **一瓶绿茶** (bottle).",
      },
      {
        id: "time-measure-words-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clothing-animal-classifiers",
        question:
          "Read this wardrobe note carefully:\n> **衣柜里有三件衬衫、两件毛衣、两条裤子、一条裙子和两双鞋。**\n\nHow many **upper-body garments** (counted with **件**) and how many **lower-body garments** (counted with **条**) are in the wardrobe?",
        options: [
          "3 upper-body (件) and 5 lower-body (条)",
          "5 upper-body (件) and 3 lower-body (条)",
          "5 upper-body (件) and 5 lower-body (条)",
          "3 upper-body (件) and 2 lower-body (条)",
        ],
        answerIndex: 1,
        hints: [
          "Add the 件 items: 三件衬衫 (3 shirts) + 两件毛衣 (2 jumpers).",
          "Add the 条 items: 两条裤子 (2 pairs of trousers) + 一条裙子 (1 skirt) — and skip 两双鞋 (shoes = 双)!",
        ],
        explanation:
          "**5 upper-body (件) and 3 lower-body (条)** — 3 shirts + 2 jumpers = **5 件**, and 2 pairs of trousers + 1 skirt = **3 条**. Including **两双鞋** (footwear counted with **双**) mistakenly pushes the lower-body count to 5!",
      },
      {
        id: "time-measure-words-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "demonstratives-duration",
        question: "Spot the **ONE sentence** where every demonstrative, classifier, and duration rule is 100% grammatical:",
        options: [
          "这本英汉词典我用了三个年。",
          "那双裤子是昨天在乌节路买的。",
          "这本书很有意思，我昨天看了两个小时。",
          "哪双运动鞋你每天穿一个小时吗？",
        ],
        answerIndex: 2,
        hints: [
          "Test each sentence for the classic traps: illegal 个 before 年, 双 on trousers, or 吗 with a question word like 哪!",
          "Confirm the winning sentence puts 昨天 before 看了 and 两个小时 after 看了!",
        ],
        explanation:
          "**这本书很有意思，我昨天看了两个小时。** handles demonstrative **这本书**, pre-verb **昨天**, and post-verb **两个小时** flawlessly. The other sentences break key rules: ***三个年*** (must be **三年**), ***那双裤子*** (must be **那条裤子**), and pairing **哪** with **吗**!",
      },
    ],
  },
  {
    id: "time-measure-words-m6",
    title: "Paper 6 · Full-Topic Exam Synthesis & Multi-Step Puzzles",
    questions: [
      {
        id: "time-measure-words-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "dates-days",
        question: "A diary entry starts with **二〇二五年四月三十号星期三**. What date and day of the week will the **very next day's entry** show? *(Hint: April **四月** has 30 days!)*",
        options: [
          "二〇二五年四月三十一号星期四",
          "二〇二五年五月一号星期二",
          "二〇二六年五月一号星期四",
          "二〇二五年五月一号星期四",
        ],
        answerIndex: 3,
        hints: [
          "April (四月) ends on the 30th — so the next day rolls into May (五月) 1st!",
          "Keep the same year (二〇二五年) and advance Wednesday (星期三) by 1 day!",
        ],
        explanation:
          "**二〇二五年五月一号星期四** (Thursday, 1st May 2025) rolls smoothly from 30th April into 1st May while keeping the year 2025. Writing ***四月三十一号*** forgets April's 30-day limit, and stepping to **星期二** goes backwards!",
      },
      {
        id: "time-measure-words-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "er-vs-liang",
        question: "Your Year 8 cohort has **220 students**. Which Mandarin sentence expresses **'Our year group has 220 students'** accurately?",
        options: [
          "我们年级有两百两十个学生。",
          "我们年级有两百二十个学生。",
          "我们年级有二百零二个学生。",
          "我们年级有两千零二十个学生。",
        ],
        answerIndex: 1,
        hints: [
          "200 can take 两百 (or 二百), while 20 in the tens slot MUST be 二十 — NEVER 两十!",
          "Check there is no internal zero gap between 200 and 20!",
        ],
        explanation:
          "**我们年级有两百二十个学生。** (*Wǒmen niánjí yǒu liǎngbǎi èrshí gè xuésheng.*) correctly uses **二十** (never ***两十***) for 20. **二百零二** is 202, and **两千零二十** is 2,020!",
      },
      {
        id: "time-measure-words-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "core-measure-words",
        question:
          "At a food court, four friends sit down and place this order:\n> **两盘鸡饭、两碗牛肉面、三杯冰水和一瓶苹果汁。**\n\nHow many **drinks** (cups + bottles) did the four friends order?",
        options: [
          "2",
          "3",
          "4",
          "8",
        ],
        answerIndex: 2,
        hints: [
          "Skip the food containers 盘 (plates of chicken rice) and 碗 (bowls of beef noodles)!",
          "Count only the drink containers: 三杯冰水 (3 cups) + 一瓶苹果汁 (1 bottle)!",
        ],
        explanation:
          "**4** — 3 cups of iced water (**三杯冰水**) + 1 bottle of apple juice (**一瓶苹果汁**) = **4** drinks. Counting all plates, bowls, cups, and bottles together gives **8**, while missing the bottled juice (**一瓶**) leaves only **3**.",
      },
      {
        id: "time-measure-words-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-animal-classifiers",
        question: "In an oral exam, you describe your neighbour's pets: **one puppy, two white cats, and three goldfish**. Which Mandarin phrase uses every animal classifier and **二 / 两** accurately?",
        options: [
          "一只小狗、两只白猫和三条金鱼",
          "一只小狗、两只白猫和三只金鱼",
          "一条小狗、两条白猫和三条金鱼",
          "一只小狗、二只白猫和三条金鱼",
        ],
        answerIndex: 0,
        hints: [
          "Puppies and cats take 只 (zhī), whereas sleek swimming fish take 条 (tiáo)!",
          "Also check standalone '2' before 只: 两只 or *二只*?",
        ],
        explanation:
          "**一只小狗、两只白猫和三条金鱼** pairs **只** with small animals (puppy and cats, using **两只**!) and **条** with fish (**三条金鱼**). Using ***三只金鱼*** or ***二只白猫*** falls into classic IGCSE classifier traps.",
      },
      {
        id: "time-measure-words-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "demonstratives-duration",
        question:
          "Read this short dialogue in a shoe shop:\n> **顾客：请问，那双黑鞋多少钱？**\n> **店员：一百二十块。这双运动鞋只要九十块。**\n\nWhich shoes are **cheaper**, and by how much?",
        options: [
          "That pair of black shoes, cheaper by 30 dollars.",
          "This pair of trainers, cheaper by 20 dollars.",
          "This pair of trainers, cheaper by 30 dollars.",
          "Both pairs cost the exact same price.",
        ],
        answerIndex: 2,
        hints: [
          "Match each demonstrative to its price: 那双黑鞋 (that pair of black shoes) = 一百二十块 (120); 这双运动鞋 (this pair of trainers) = 九十块 (90).",
          "Subtract 90 from 120!",
        ],
        explanation:
          "**This pair of trainers, cheaper by 30 dollars** — **那双黑鞋** costs 120 (**一百二十块**) while **这双运动鞋** costs 90 (**九十块**), a difference of 30 dollars. Watch out for swapping **这** ('this') and **那** ('that') when matching items to prices!",
      },
      {
        id: "time-measure-words-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dates-days",
        question: "Compare how Mandarin forms relative years versus relative months and weeks. Which set of **THREE** phrases accurately translates **'last year · last month · last week'**?",
        options: [
          "上个年 · 上个月 · 上个星期",
          "去年 · 去月 · 去星期",
          "明年 · 下个月 · 下个星期",
          "去年 · 上个月 · 上个星期",
        ],
        answerIndex: 3,
        hints: [
          "Remember the crucial exception: 年 NEVER takes 上个/这个/下个 (use 去年 for last year)!",
          "By contrast, 月 and 星期 DO use 上个 (last) and 下个 (next)!",
        ],
        explanation:
          "**去年 · 上个月 · 上个星期** handles the key asymmetry cleanly: **年** uses **去年** (never ***上个年***), while **月** and **星期** use **上个月** and **上个星期** (never ***去月 / 去星期***). **明年 · 下个月 · 下个星期** shifts everything into the future ('next').",
      },
      {
        id: "time-measure-words-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "er-vs-liang",
        question: "Fill in the three blanks in order with **二** or **两**:\n> **我住在十___楼，房间号码是___〇___号。** (*I live on the 12th floor, and my room number is 202.*)",
        options: [
          "二 、 二 、 二",
          "二 、 两 、 二",
          "两 、 二 、 二",
          "二 、 两 、 两",
        ],
        answerIndex: 0,
        hints: [
          "Blank 1 sits inside the multi-digit floor number 12 (十二楼).",
          "Blanks 2 and 3 are digits inside a room code (号码): do code digits EVER use 两?",
        ],
        explanation:
          "**二 、 二 、 二** — **十二楼** (12th floor) and **二〇二号** (Room 202) both require **二** in every slot because multi-digit numbers, floors, and room/phone codes NEVER take **两**.",
      },
      {
        id: "time-measure-words-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "core-measure-words",
        question:
          "Read this bookshop receipt:\n> **中文书两本（三十块）、英汉词典一本（二十五块）、练习本四本（十二块）。**\n\nHow many **bound items** (counted with **本**) were bought, and what was the total cost?",
        options: [
          "6 items costing 55 dollars",
          "7 items costing 67 dollars",
          "7 items costing 57 dollars",
          "8 items costing 67 dollars",
        ],
        answerIndex: 1,
        hints: [
          "Add the 本 quantities: 两本 (2) + 一本 (1) + 四本 (4) = ?",
          "Add the three prices: 三十 (30) + 二十五 (25) + 十二 (12) = ?",
        ],
        explanation:
          "**7 items costing 67 dollars** — 2 Chinese books + 1 dictionary + 4 exercise notebooks = **7** items counted with **本**, and 30 + 25 + 12 = **67** dollars. A common arithmetic slip is misreading **十二** (12) as 2 or forgetting the single dictionary (**一本**).",
      },
      {
        id: "time-measure-words-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-animal-classifiers",
        question: "Which sentence contains **TWO** measure-word mistakes (NOT just one)?",
        options: [
          "我买了一件白衬衫和一双运动鞋。",
          "我买了一双裤子和一张电影票。",
          "我买了一件外套和两只小鸟。",
          "我买了一双裤子和一本电影票。",
        ],
        answerIndex: 3,
        hints: [
          "Check every noun against its exact classifier: 衬衫/外套 → 件, 运动鞋 → 双, 裤子 → 条, 电影票 → 张, 小鸟 → 只.",
          "Find the sentence where BOTH items carry the wrong classifier!",
        ],
        explanation:
          "**我买了一双裤子和一本电影票。** makes TWO classifier mistakes: trousers require **条** (**一条裤子**, not **双**) and cinema tickets require flat-surface **张** (**一张电影票**, not bound-book **本**). **我买了一双裤子和一张电影票** only has one mistake.",
      },
      {
        id: "time-measure-words-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "demonstratives-duration",
        question:
          "Read this travel note:\n> **星期六上午九点半我们从家出发，坐地铁去圣淘沙要四十五分钟。**\n\nAt what time will they **arrive** at Sentosa?",
        options: [
          "上午九点四十五分 (9:45 am)",
          "上午十点半 (10:30 am)",
          "上午十点十五分 (10:15 am)",
          "上午十一点十五分 (11:15 am)",
        ],
        answerIndex: 2,
        hints: [
          "Departure point-in-time: 上午九点半 = 9:30 am.",
          "Add the MRT duration 四十五分钟 (45 minutes): 9:30 + 30 min = 10:00, then + 15 more min = ?",
        ],
        explanation:
          "**上午十点十五分 (10:15 am)** — departing at **九点半** (9:30 am) and travelling for **四十五分钟** (45 minutes) reaches 10:15 am. Picking **9:45 am** falls for reading **四十五分钟** as a clock timestamp instead of adding it to 9:30!",
      },
      {
        id: "time-measure-words-m6-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "dates-days",
        question:
          "Read this IGCSE listening transcript:\n> **老师：今天是十一月十二号星期四。我们的中文考试不是明天，也不是星期六，是下个星期一。**\n\nOn which date is the Chinese exam?",
        options: [
          "十一月十三号 (13th November)",
          "十一月十六号 (16th November)",
          "十一月十五号 (15th November)",
          "十一月十九号 (19th November)",
        ],
        answerIndex: 1,
        hints: [
          "Step forward day by day from today (Thu 12 Nov): Fri = 13, Sat = 14, Sun = 15…",
          "So what date is next Monday (下个星期一)?",
        ],
        explanation:
          "**十一月十六号 (16th November)** — starting from Thu 12 Nov, Fri is 13, Sat is 14, Sun is 15, and **Monday is 16th November**. Watch out for the distractors mentioned in the transcript (**明天** = 13th) or accidentally skipping Sunday and landing on 15th!",
      },
      {
        id: "time-measure-words-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "er-vs-liang",
        question: "Inspect all four sentences carefully. In which sentence is **EVERY SINGLE** choice between **二** and **两** 100% accurate?",
        options: [
          "二月十二号星期二，两个朋友在书店买了二十二本书。",
          "二月十两号星期二，两个朋友在书店买了二十二本书。",
          "两月十二号星期二，两个朋友在书店买了二十二本书。",
          "二月十二号星期二，二个朋友在书店买了二十两本书。",
        ],
        answerIndex: 0,
        hints: [
          "Check every calendar slot (二月, 十二号, 星期二) and multi-digit 22 (二十二) — ALL must use 二!",
          "Check standalone '2' directly before a classifier (两个朋友) — that MUST use 两!",
        ],
        explanation:
          "**二月十二号星期二，两个朋友在书店买了二十二本书。** gets all six slots right: **二月**, **十二号**, **星期二**, and **二十二** all keep **二**, while standalone **两个朋友** takes **两**. The other sentences fail with ***十两号***, ***两月***, or ***二个 / 二十两***.",
      },
      {
        id: "time-measure-words-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "core-measure-words",
        question:
          "Read Auntie Mei's dinner preparation note:\n> **今晚家里有六口人吃饭，所以我做了六碗米饭、两盘饺子、一碗大汤，还准备了六双筷子和六杯绿茶。**\n\nWhich item in Auntie Mei's list is **NOT** served in a bowl (**碗**) or on a plate (**盘**)?",
        options: [
          "米饭 (cooked rice)",
          "饺子 (dumplings)",
          "汤 (soup)",
          "绿茶 (green tea)",
        ],
        answerIndex: 3,
        hints: [
          "Scan the exact classifier before each item in the sentence!",
          "米饭 and 汤 use 碗, 饺子 uses 盘 — what classifier sits in front of 绿茶?",
        ],
        explanation:
          "**绿茶 (green tea)** is served in cups (**六杯绿茶**), NOT bowls or plates. Cooked rice (**六碗米饭**) and soup (**一碗大汤**) use **碗**, while dumplings (**两盘饺子**) use **盘**.",
      },
      {
        id: "time-measure-words-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clothing-animal-classifiers",
        question:
          "Read this restaurant table setup:\n> **大桌子旁边坐着四个人，桌上放着五双筷子、三张纸和一只掉在地上的筷子。**\n\nHow many **individual chopsticks** (counting every single stick!) are mentioned altogether — both on the table and on the floor?",
        options: [
          "6",
          "11",
          "10",
          "12",
        ],
        answerIndex: 1,
        hints: [
          "Each pair (双 shuāng) of chopsticks contains 2 individual sticks, whereas 只 (zhī) counts 1 single stick!",
          "Calculate (5 pairs × 2) + 1 single stick on the floor!",
        ],
        explanation:
          "**11** — **五双筷子** equals 5 × 2 = 10 individual sticks, plus **一只掉在地上的筷子** (1 single stick on the floor) = **11** chopsticks in total. Adding 5 + 1 = **6** forgets that **双** means pairs of two, while **12** mistakenly treats **一只** as a full pair!",
      },
      {
        id: "time-measure-words-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "demonstratives-duration",
        question:
          "Read this interview snippet:\n> **问：你在新加坡住了多长时间？**\n> **答：我在这里住了三年零两个月。**\n\nHow long has the interviewee lived in Singapore?",
        options: [
          "3 years and 2 months",
          "Since February 2023",
          "3 months and 2 years",
          "3 days and 2 weeks",
        ],
        answerIndex: 0,
        hints: [
          "Notice that 三年 has NO 个 (self-measuring year duration), whereas 两个月 HAS 两 + 个 (month duration)!",
          "Don't confuse 两个月 (2 months) with 二月 (February)!",
        ],
        explanation:
          "**3 years and 2 months** — **三年** (3 years) + **两个月** (2 months) answers **多长时间** ('how long?'). Reading **两个月** as *February* (**二月**) is the classic calendar-vs-duration trap!",
      },
      {
        id: "time-measure-words-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "dates-days",
        question:
          "Read this diary extract carefully:\n> **去年八月九日我们在新加坡过国庆节，今年八月我们去北京玩了两个星期，明年七月我们打算再去上海。**\n\nIf **今年** (*this year*) is **2026**, in which year did the family celebrate National Day in Singapore, and in which year do they plan to visit Shanghai?",
        options: [
          "Singapore in 2026; Shanghai in 2028",
          "Singapore in 2024; Shanghai in 2026",
          "Singapore in 2025; Shanghai in 2027",
          "Singapore in 2027; Shanghai in 2025",
        ],
        answerIndex: 2,
        hints: [
          "Anchor on 今年 (this year) = 2026, then step −1 year for 去年 (last year) and +1 year for 明年 (next year)!",
          "Match 去年 to Singapore National Day and 明年 to the planned Shanghai trip!",
        ],
        explanation:
          "**Singapore in 2025; Shanghai in 2027** — since **今年** = 2026, **去年** (last year, Singapore) = **2025** and **明年** (next year, Shanghai) = **2027**. Swapping **去年** and **明年** reverses the timeline completely!",
      },
      {
        id: "time-measure-words-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "er-vs-liang",
        question: "Which Mandarin phrase accurately translates **'2,105 people'**?",
        options: [
          "二千百零五个人",
          "两千一百零五个人",
          "两千一百五个人",
          "两千零一百五个人",
        ],
        answerIndex: 1,
        hints: [
          "Check every place value: 2,000 (两千) + 100 (ALWAYS include 一 before 百 → 一百) + 0 tens (零) + 5 (五)!",
          "Don't drop 零 in the tens column — 一百五 means 150, not 105!",
        ],
        explanation:
          "**两千一百零五个人** (*liǎngqiān yìbǎi líng wǔ gè rén*) includes **两千** (2,000), **一百** (with mandatory **一** before **百**!), and **零五** (for the empty tens slot). Writing **两千一百五** means 2,150, not 2,105!",
      },
      {
        id: "time-measure-words-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "core-measure-words",
        question:
          "Read this hawker-centre conversation:\n> **林明：老板，我要两杯冰咖啡和一盘鸡饭。**\n> **小红：我不想喝咖啡，请给我一碗牛肉面和一瓶冰水。**\n\nWhich statement about their order is **TRUE**?",
        options: [
          "Lin Ming ordered two cups of iced coffee and a plate of chicken rice, while Xiao Hong ordered a bowl of beef noodles and a bottle of iced water.",
          "Both friends ordered coffee, and Xiao Hong ordered two bowls of noodles.",
          "Lin Ming ordered a bottle of iced coffee and a bowl of chicken rice.",
          "Xiao Hong ordered a cup of iced water and a plate of dumplings.",
        ],
        answerIndex: 0,
        hints: [
          "Track each speaker's exact quantities and container classifiers: 杯 (cup), 盘 (plate), 碗 (bowl), 瓶 (bottle)!",
          "Notice 小红 says 我不想喝咖啡 (I don't want to drink coffee)!",
        ],
        explanation:
          "**Lin Ming ordered two cups of iced coffee and a plate of chicken rice, while Xiao Hong ordered a bowl of beef noodles and a bottle of iced water.** Watch out for container swaps like confusing **杯** (cup) with **瓶** (bottle) or **盘** (plate) with **碗** (bowl)!",
      },
      {
        id: "time-measure-words-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clothing-animal-classifiers",
        question:
          "A student edits a draft essay about a weekend trip. Which replacement fixes **ALL THREE** measure-word mistakes in:\n> ***我买了一双裤子、一本明信片和两只金鱼。***",
        options: [
          "一件裤子、一张明信片、两只金鱼",
          "一条裤子、一张明信片、两双金鱼",
          "一条裤子、一盘明信片、两条金鱼",
          "一条裤子、一张明信片、两条金鱼",
        ],
        answerIndex: 3,
        hints: [
          "Fix each item by shape: 裤子 (trousers) = long garment (条), 明信片 (postcard) = flat card (张), 金鱼 (goldfish) = long swimming fish (条)!",
          "Make sure BOTH trousers and goldfish take 条!",
        ],
        explanation:
          "**一条裤子、一张明信片、两条金鱼** fixes all three errors cleanly: trousers take **条** (never **双** or **件**), postcards are flat cards taking **张** (never **本** or **盘**), and goldfish take **条** (never **只** or **双**).",
      },
      {
        id: "time-measure-words-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "demonstratives-duration",
        question:
          "Read this Year 8 study log:\n> **星期三下午三点半，我开始看这本中文书。我看了四十五分钟书，休息了十五分钟，又做了半个小时数学作业。**\n\nHow much total time passed from **starting the Chinese book** to **finishing the maths homework** (including the break), and at what time did the student finish?",
        options: [
          "75 minutes total; finished at 4:45 pm (下午四点四十五分)",
          "60 minutes total; finished at 4:30 pm (下午四点半)",
          "90 minutes total; finished at 5:00 pm (下午五点)",
          "105 minutes total; finished at 5:15 pm (下午五点一刻)",
        ],
        answerIndex: 2,
        hints: [
          "Add ALL three durations in minutes: 四十五分钟 (45) + 十五分钟 (15) + 半个小时 (30) = ?",
          "Start at 下午三点半 (3:30 pm) and add the total elapsed time!",
        ],
        explanation:
          "**90 minutes total; finished at 5:00 pm (下午五点)** — 45 min reading + 15 min break + 30 min (**半个小时**) maths homework = **90 minutes** (1 hour 30 minutes), taking 3:30 pm to **5:00 pm**. Forgetting the 15-minute break gives 75 minutes (4:45 pm), and missing **半个小时** gives only 60 minutes (4:30 pm).",
      },
    ],
  },
];
