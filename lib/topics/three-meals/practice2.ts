import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "three-meals-p3",
    title: "Practice Paper 3 · Comprehensive Meals, Drinks & IGCSE Writing",
    questions: [
      {
        id: "three-meals-p3-q01",
        kind: "short",
        difficulty: "warmup",
        guideRef: "meals-staples",
        question: "Write the Mandarin word for **noodles** (Simplified Hanzi or toned Pinyin).",
        answer: {
          type: "text",
          accept: ["面条", "miàntiáo"],
          display: "面条 (miàntiáo)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["面包", "miànbāo"] },
            feedback: "**面包** (*miànbāo*) is bread; noodles are **面条** (*miàntiáo* — **条** = long strips)!",
          },
        ],
        hints: ["Combine **面** (*miàn*, wheat dough) + **条** (*tiáo*, long strip)."],
        solution: ["'Noodles' is **面条** (*miàntiáo*)."],
      },
      {
        id: "three-meals-p3-q02",
        kind: "short",
        difficulty: "warmup",
        guideRef: "meats-dishes",
        question: "Write the Mandarin word for **chicken meat** (Simplified Hanzi or toned Pinyin).",
        answer: {
          type: "text",
          accept: ["鸡肉", "jīròu"],
          display: "鸡肉 (jīròu)",
        },
        hints: ["Combine **鸡** (*jī*, chicken) + **肉** (*ròu*, meat)."],
        solution: ["Chicken (**鸡**) + meat (**肉**) = **鸡肉** (*jīròu*)."],
      },
      {
        id: "three-meals-p3-q03",
        kind: "short",
        difficulty: "warmup",
        guideRef: "drinks-containers",
        question: "Translate into Mandarin (Hanzi or toned Pinyin): **a cup of coffee**.",
        answer: {
          type: "text",
          accept: ["一杯咖啡", "yī bēi kāfēi", "yì bēi kāfēi"],
          display: "一杯咖啡 (yī bēi kāfēi)",
        },
        hints: ["Use **一杯** (*yī bēi*) + **咖啡** (*kāfēi*)."],
        solution: ["'A cup of coffee' = **一杯咖啡** (*yī bēi kāfēi*)."],
      },
      {
        id: "three-meals-p3-q04",
        kind: "short",
        difficulty: "warmup",
        guideRef: "hungry-thirsty-full",
        question: "What does **慢用** (*mànyòng*) mean in English when said at the dinner table?",
        answer: {
          type: "text",
          accept: [
            "enjoy your meal",
            "bon appetit",
            "bon appétit",
            "please enjoy your meal",
            "eat slowly",
            "take your time",
            "take your time eating",
          ],
          display: "Enjoy your meal!",
        },
        hints: ["Literally 'eat/use slowly' — the polite Chinese phrase said as people start eating!"],
        solution: ["**慢用** (*mànyòng*) means **Enjoy your meal!**"],
      },
      {
        id: "three-meals-p3-q05",
        kind: "short",
        difficulty: "core",
        guideRef: "meals-staples",
        question: "Translate into Mandarin (Hanzi or toned Pinyin): **Dad eats congee (rice porridge) for breakfast.**",
        answer: {
          type: "text",
          accept: [
            "爸爸早饭吃粥",
            "爸爸早饭喝粥",
            "爸爸早餐吃粥",
            "爸爸早餐喝粥",
            "早饭爸爸吃粥",
            "早饭爸爸喝粥",
            "Bàba zǎofàn chī zhōu",
            "Bàba zǎofàn hē zhōu",
            "Bàba zǎocān chī zhōu",
            "Bàba zǎocān hē zhōu",
            "Zǎofàn bàba chī zhōu",
            "Zǎofàn bàba hē zhōu",
          ],
          display: "爸爸早饭喝粥 / 爸爸早饭吃粥",
        },
        traps: [
          {
            spec: { type: "text", accept: ["爸爸吃粥给早饭", "爸爸喝粥给早饭"] },
            feedback: "Never translate 'for breakfast' as *给早饭* — place **早饭** right before **吃/喝**!",
          },
        ],
        hints: [
          "Put **爸爸** + **早饭** + **喝/吃** + **粥** (*zhōu*).",
          "Both **喝粥** and **吃粥** are idiomatic in Mandarin!",
        ],
        solution: ["Subject (**爸爸**) + Meal (**早饭**) + **喝/吃** + **粥** → **爸爸早饭喝粥。** (or **吃粥**)."],
      },
      {
        id: "three-meals-p3-q06",
        kind: "short",
        difficulty: "core",
        guideRef: "meats-dishes",
        question: "What does **上海小笼包** (*Shànghǎi xiǎolóngbāo*) mean in English?",
        answer: {
          type: "text",
          accept: [
            "shanghai soup dumplings",
            "shanghai steamed soup dumplings",
            "shanghai steamed soup buns",
            "shanghai xiaolongbao",
            "soup dumplings",
            "xiaolongbao",
          ],
          display: "Shanghai soup dumplings (xiaolongbao)",
        },
        hints: [
          "**上海** = Shanghai; **小笼** = small bamboo steamer basket.",
          "**小笼包** are Shanghai's famous steamed **soup dumplings**!",
        ],
        solution: ["**上海小笼包** means **Shanghai soup dumplings**."],
      },
      {
        id: "three-meals-p3-q07",
        kind: "short",
        difficulty: "core",
        guideRef: "drinks-containers",
        question: "Translate into Mandarin (Hanzi or toned Pinyin): **two bowls of soup**.",
        answer: {
          type: "text",
          accept: ["两碗汤", "liǎng wǎn tāng"],
          display: "两碗汤 (liǎng wǎn tāng)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["二碗汤", "èr wǎn tāng"] },
            feedback: "Always use **两** (*liǎng*), never **二**, before the measure word **碗**!",
          },
        ],
        hints: [
          "Use **两** for 2 before a classifier.",
          "'Bowl' is **碗** (*wǎn*) and 'soup' is **汤** (*tāng*).",
        ],
        solution: ["**两** + **碗** + **汤** = **两碗汤** (*liǎng wǎn tāng*)."],
      },
      {
        id: "three-meals-p3-q08",
        kind: "short",
        difficulty: "core",
        guideRef: "hungry-thirsty-full",
        question: "Unscramble into a natural Mandarin sentence:\n**吃饱了 / 谢谢妈妈 / 已经 / 我**",
        answer: {
          type: "text",
          accept: [
            "谢谢妈妈，我已经吃饱了",
            "谢谢妈妈我已经吃饱了",
            "我已经吃饱了，谢谢妈妈",
            "Xièxie māma, wǒ yǐjīng chībǎo le",
          ],
          display: "谢谢妈妈，我已经吃饱了！",
        },
        hints: [
          "Start politely with **谢谢妈妈** ('Thank you, Mum').",
          "Place the adverb **已经** (*yǐjīng*, already) BEFORE **吃饱了**.",
        ],
        solution: ["**谢谢妈妈，我已经吃饱了！** ('Thank you, Mum, I am already full!')"],
      },
      {
        id: "three-meals-p3-q09",
        kind: "short",
        difficulty: "core",
        guideRef: "healthy-balanced-diet",
        question: "Write the two-character Mandarin noun/adjective meaning **healthy / health** (Simplified Hanzi or toned Pinyin).",
        answer: {
          type: "text",
          accept: ["健康", "jiànkāng"],
          display: "健康 (jiànkāng)",
        },
        hints: [
          "It is the first half of **健康饮食** (*healthy diet*).",
          "Pronounced *jiànkāng* (4th tone + 1st tone).",
        ],
        solution: ["'Healthy / health' is **健康** (*jiànkāng*)."],
      },
      {
        id: "three-meals-p3-q10",
        kind: "short",
        difficulty: "challenge",
        guideRef: "drinks-containers",
        question: "Read the supermarket shopping list:\n**三盒牛奶（每盒4元）· 两瓶橙汁（每瓶5元）· 一包大米（18元）**\nWhat is the total cost in **元**? Write a single number.",
        answer: {
          type: "number",
          value: 40,
          display: "40 元",
        },
        traps: [
          {
            spec: { type: "number", value: 27 },
            feedback: "Remember to multiply each unit price (**每盒4元**, **每瓶5元**) by its quantity (**三盒** = 3, **两瓶** = 2)!",
          },
        ],
        hints: [
          "**三盒牛奶** = 3 × 4元; **两瓶橙汁** = 2 × 5元; **一包大米** = 18元.",
          "Add the three subtotals together.",
        ],
        solution: [
          "Milk: 3 × 4 = 12元; orange juice: 2 × 5 = 10元; rice: 18元.",
          "Total = 12 + 10 + 18 = **40** 元.",
        ],
      },
      {
        id: "three-meals-p3-q11",
        kind: "short",
        difficulty: "challenge",
        guideRef: "meats-dishes",
        question: "Read: **「外婆今天晚上做了三道菜：西红柿炒鸡蛋、清蒸鱼和炒青菜，没有做肉菜。」** How many of Grandma's dishes contain **eggs or seafood**? Write a single number.",
        answer: {
          type: "number",
          value: 2,
          display: "2",
        },
        hints: [
          "Check each of the three dishes: (1) **西红柿炒鸡蛋**, (2) **清蒸鱼**, (3) **炒青菜**.",
          "Count which ones have eggs (**鸡蛋**) or fish/seafood (**鱼**).",
        ],
        solution: [
          "**西红柿炒鸡蛋** has eggs (**鸡蛋**) and **清蒸鱼** has fish (**鱼**), while **炒青菜** is vegetables only — so **2** dishes.",
        ],
      },
      {
        id: "three-meals-p3-q12",
        kind: "short",
        difficulty: "challenge",
        guideRef: "healthy-balanced-diet",
        question: "Translate into Mandarin (Hanzi or toned Pinyin): **Eat more vegetables and fruit.**",
        answer: {
          type: "text",
          accept: [
            "多吃蔬菜和水果",
            "多吃蔬菜水果",
            "要多吃蔬菜和水果",
            "应该多吃蔬菜和水果",
            "duō chī shūcài hé shuǐguǒ",
            "duō chī shūcài shuǐguǒ",
          ],
          display: "多吃蔬菜和水果 (duō chī shūcài hé shuǐguǒ)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["吃多蔬菜和水果"] },
            feedback: "Put **多** (*duō*, more) right BEFORE **吃**: **多吃蔬菜和水果**!",
          },
        ],
        hints: [
          "Place **多** directly before **吃**.",
          "'Vegetables and fruit' = **蔬菜和水果** (*shūcài hé shuǐguǒ*).",
        ],
        solution: ["**多** + **吃** + **蔬菜和水果** = **多吃蔬菜和水果**."],
      },
      {
        id: "three-meals-p3-q13",
        kind: "written",
        difficulty: "core",
        guideRef: "drinks-containers",
        marks: 4,
        question:
          "**IGCSE 0547 Roleplay Task — Preparing a Class Picnic (4 marks)**\nYou are helping your Mandarin teacher plan food and drinks for a Year 8 picnic at East Coast Park (**东海岸公园**). Write 4 complete Mandarin sentences explaining:\n1. Two staple foods or snacks we should bring (with quantities and classifiers);\n2. Two healthy drinks we should bring (with quantities and container classifiers);\n3. One drink we should NOT buy too much of, and why;\n4. What cutlery/tableware everyone needs to bring or use.",
        modelAnswer:
          "我们可以带十个三明治和两盘饺子去东海岸公园。饮料方面，我们应该带十瓶水和五盒苹果汁。我们不要买太多可乐，因为可乐太甜了，对身体不好。大家别忘了带筷子和勺子！",
        markScheme: [
          {
            point: "Names two foods/snacks with valid quantities & classifiers (个, 盘, 盒).",
            keywords: ["三明治", "面包", "饺子", "包子", "炒饭", "鸡饭", "水果"],
          },
          {
            point: "Names two drinks with container classifiers (瓶, 盒, 杯).",
            keywords: ["瓶", "盒", "杯", "水", "果汁", "苹果汁", "橙汁", "绿茶", "牛奶"],
          },
          {
            point: "Explains avoiding a sugary drink (可乐 / 奶茶) using 甜 / 糖 / 对身体不好.",
            keywords: ["不要", "少", "可乐", "奶茶", "甜", "糖", "对身体不好"],
          },
          {
            point: "Mentions tableware (筷子 / 刀叉 / 勺子).",
            keywords: ["筷子", "刀叉", "勺子"],
          },
        ],
        commonError:
          "Using **二** instead of **两** before measure words (*二盘饺子* ✗ → **两盘饺子** ✓).",
        hints: [
          "Double-check **两** before **盘 / 瓶 / 盒** whenever the quantity is 2!",
          "Give a clear reason with **因为……太甜了，对身体不好**.",
        ],
      },
      {
        id: "three-meals-p3-q14",
        kind: "written",
        difficulty: "challenge",
        guideRef: "healthy-balanced-diet",
        marks: 5,
        question:
          "**IGCSE 0547 Blog Post — 80–130 Characters (5 marks)**\nYour cousin **小华** skips breakfast every morning, drinks two cups of bubble tea every afternoon, and eats burgers late at night (**夜宵**). Write a supportive Mandarin message giving him advice:\n- Explain why skipping **早饭** is bad and suggest a quick, nutritious breakfast;\n- Comment on his **奶茶** and **夜宵** habits (**糖太多 / 太油腻**);\n- Recommend healthier lunch/dinner choices (**鱼 / 鸡肉 / 蔬菜 / 汤**) and encourage him with **健康饮食**.",
        modelAnswer:
          "小华：听说你每天早上不吃早饭，这让我很担心，因为不吃早饭上课容易累，对身体不好。你早上可以吃一个鸡蛋和两片面包，再喝一杯热牛奶，很有营养！另外，奶茶里的糖太多了，夜宵吃汉堡包也太油腻了，你应该少喝奶茶、少吃快餐。午饭和晚饭多吃蒸鱼、鸡肉和青菜，喝一碗热汤。希望你注意健康饮食，身体越来越好！",
        markScheme: [
          {
            point: "Addresses skipping breakfast (不吃早饭) and explains negative impact (容易累 / 对身体不好).",
            keywords: ["不吃早饭", "不吃早餐", "累", "对身体不好"],
          },
          {
            point: "Suggests a specific nutritious breakfast with classifiers and 有营养.",
            keywords: ["鸡蛋", "面包", "牛奶", "粥", "包子", "豆浆", "营养"],
          },
          {
            point: "Critiques sugary bubble tea (奶茶 / 糖 / 甜) and greasy late-night fast food (夜宵 / 汉堡包 / 快餐 / 油腻).",
            keywords: ["奶茶", "夜宵", "汉堡", "快餐", "甜", "糖", "油腻"],
          },
          {
            point: "Uses 多吃/多喝 and 少吃/少喝 accurately before verbs.",
            keywords: ["多吃", "多喝", "少吃", "少喝"],
          },
          {
            point: "Recommends healthy dinner dishes/soup (鱼/鸡肉/青菜/喝…汤) and mentions 健康饮食.",
            keywords: ["鱼", "鸡", "菜", "汤", "健康"],
          },
        ],
        commonError:
          "Sounding rude instead of supportive — soften advice with **你应该…**, **你可以…**, and **希望你…**!",
        hints: [
          "Address all three of Xiao Hua's habits (**早饭**, **奶茶**, **夜宵**).",
          "Remember **喝一碗汤** (never *吃汤*) and **多吃 / 少喝** word order.",
        ],
      },
    ],
  },
  {
    id: "three-meals-p4",
    title: "Practice Paper 4 · Structured Writing, Grammar Repair & IGCSE Mastery",
    questions: [
      {
        id: "three-meals-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "meals-staples",
        marks: 3,
        question:
          "**Daily Mealtime Snapshot (3 marks):**\nWrite **3 complete Mandarin sentences** (Simplified Hanzi or tone-marked Pinyin) describing your classmate **小明** (*Xiǎomíng*)'s three weekday meals (**早饭**, **午饭**, **晚饭**):\n1. At 7:00 a.m. for breakfast, he eats two steamed stuffed buns (**包子**) and drinks a cup of soya milk (**豆浆**);\n2. At school for lunch, he eats a bowl of beef noodles (**牛肉面**);\n3. At home for dinner, he eats cooked white rice (**米饭**) and steamed fish (**蒸鱼**).",
        hints: [
          "Place **Time** (**早上七点**) and **Place** (**在学校 / 在家**) BEFORE the meal and verb (**吃 / 喝**) — and NEVER use **给** for 'for breakfast/lunch/dinner'!",
          "Remember **两** (never **二**) before **个** (**两个包子**), plus **一杯豆浆** and **一碗牛肉面**.",
        ],
        modelAnswer:
          "1. 小明早上七点吃早饭，他吃两个包子，喝一杯豆浆。(*Xiǎomíng zǎoshang qī diǎn chī zǎofàn, tā chī liǎng gè bāozi, hē yī bēi dòujiāng.*)\n2. 他中午在学校吃午饭，吃一碗牛肉面。(*Tā zhōngwǔ zài xuéxiào chī wǔfàn, chī yī wǎn niúròumiàn.*)\n3. 他晚上在家吃晚饭，吃米饭和蒸鱼。(*Tā wǎnshang zài jiā chī wǎnfàn, chī mǐfàn hé zhēng yú.*)",
        markScheme: [
          {
            point: "States 7:00 breakfast accurately with 早上七点 before 吃/喝, 两个包子, and 喝一杯豆浆 (no 给早饭).",
            keywords: ["七点", "早饭", "包子", "豆浆", "zǎofàn", "bāozi", "dòujiāng"],
          },
          {
            point: "States school lunch in STPV order (在学校 before 吃) with 一碗牛肉面.",
            keywords: ["在学校", "午饭", "一碗", "牛肉面", "wǔfàn", "niúròumiàn"],
          },
          {
            point: "States home dinner in STPV order (在家 before 吃) with 米饭 and 蒸鱼.",
            keywords: ["在家", "晚饭", "米饭", "蒸鱼", "wǎnfàn", "mǐfàn", "zhēng yú"],
          },
        ],
        commonError:
          "Translating 'for breakfast' literally with **给** (*吃包子给早饭* ✗), using *二个包子* instead of **两个包子**, or putting **在学校** / **在家** at the end of the sentence.",
      },
      {
        id: "three-meals-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "meats-dishes",
        marks: 3,
        question:
          "**Radical Detective — Meats, Cooking Verbs & Freshness (3 marks):**\nAnswer all **three** questions in clear English, citing the relevant Mandarin characters or toned Pinyin:\n1. Explain the transparent naming pattern behind **猪肉**, **牛肉**, **鸡肉**, and **羊肉**, and translate any **two** of them.\n2. Contrast the two heat radicals **火** (in **炒**, **烤**, **炸**) and **灬** (in **煮**, **蒸**) — what type of cooking method does each group describe?\n3. Explain how the two components inside **鲜** (*xiān*, fresh) in **海鲜** create its meaning.",
        hints: [
          "For part 1, notice that every meat word ends with the same character **肉** (*ròu*, meat).",
          "For part 2, contrast direct wok/oven/oil heat (**火**) with flames underneath a water/steam pot (**灬**); for part 3, split **鲜** into left + right animals!",
        ],
        modelAnswer:
          "1. Mandarin builds meat names transparently with **Animal + 肉** (*ròu*, meat): **猪肉** (*zhūròu*, pork), **牛肉** (*niúròu*, beef), **鸡肉** (*jīròu*, chicken meat), and **羊肉** (*yángròu*, lamb/mutton).\n2. Left-side **火** (*huǒ*, fire) marks direct dry/wok/oil heat — **炒** (*chǎo*, stir-fry), **烤** (*kǎo*, roast/toast), and **炸** (*zhá*, deep-fry) — whereas bottom four-dot **灬** depicts flames beneath a pot heating water or steam — **煮** (*zhǔ*, boil) and **蒸** (*zhēng*, steam).\n3. **鲜** (*xiān*, fresh/umami) combines **鱼** (*yú*, fish) on the left and **羊** (*yáng*, sheep/lamb) on the right — ancient Chinese chefs prized the rich savoury flavour created by cooking fish and lamb together.",
        markScheme: [
          {
            point: "Identifies the Animal + 肉 (meat) pattern and accurately translates at least two of 猪肉/牛肉/鸡肉/羊肉.",
            keywords: ["animal", "肉", "ròu", "pork", "beef", "chicken", "lamb", "mutton"],
          },
          {
            point: "Contrasts 火 (direct wok/oven/oil heat: stir-fry, roast, deep-fry) with 灬 (four fire-dots under a pot: boil, steam).",
            keywords: ["火", "灬", "stir-fry", "roast", "deep-fry", "boil", "steam", "fire"],
          },
          {
            point: "Identifies 鱼 (fish) + 羊 (lamb/sheep) inside 鲜 and connects them to fresh/savoury flavour.",
            keywords: ["鱼", "羊", "fish", "lamb", "sheep", "fresh", "umami", "yú", "yáng"],
          },
        ],
        commonError:
          "Describing **灬** as 'four drops of water' instead of four fire-dots (flames under a pot), or mixing up **牛** (beef) and **羊** (lamb).",
      },
      {
        id: "three-meals-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "drinks-containers",
        marks: 4,
        question:
          "**Hawker Centre Drinks & Soup Order (4 marks):**\nYou are ordering drinks and soup for four family members at a Singapore hawker centre. Write **4 complete Mandarin phrases or sentences** (Simplified Hanzi or tone-marked Pinyin) asking for:\n1. Two glasses of iced green tea;\n2. Two bottles of iced water;\n3. One carton of milk and one glass of fresh orange juice;\n4. Two bowls of hot soup — using the **correct Mandarin verb** for having soup.",
        hints: [
          "Every time the quantity is 2 before a classifier (**杯 / 瓶 / 碗**), use **两** (*liǎng*), NEVER **二**!",
          "Watch the umlaut in **绿茶** (*lǜchá*), use **盒** for carton, and remember Mandarin always uses **喝** (*hē*) for soup (**喝汤**).",
        ],
        modelAnswer:
          "1. 请给我们两杯冰绿茶。(*Qǐng gěi wǒmen liǎng bēi bīng lǜchá.*)\n2. 我们还要两瓶冰水。(*Wǒmen hái yào liǎng píng bīngshuǐ.*)\n3. 妹妹要一盒牛奶，姐姐要一杯新鲜的橙汁。(*Mèimei yào yī hé niúnǎi, jiějie yào yī bēi xīnxiān de chéngzhī.*)\n4. 爸爸和妈妈想喝两碗热汤。(*Bàba hé māma xiǎng hē liǎng wǎn rè tāng.*)",
        markScheme: [
          {
            point: "Orders two glasses of iced green tea accurately using 两, 杯, and 冰绿茶 (or 绿茶 with ü in Pinyin).",
            keywords: ["两杯", "绿茶", "liǎng bēi", "lǜchá"],
          },
          {
            point: "Orders two bottles of iced water accurately using 两, 瓶, and 冰水.",
            keywords: ["两瓶", "冰水", "liǎng píng", "bīngshuǐ"],
          },
          {
            point: "Orders one carton of milk (一盒牛奶) and one glass of orange juice (一杯橙汁) with accurate classifiers.",
            keywords: ["一盒牛奶", "一杯", "橙汁", "hé niúnǎi", "chéngzhī"],
          },
          {
            point: "Uses 喝 (never 吃) with 两碗热汤 / 两碗汤.",
            keywords: ["喝", "两碗", "汤", "hē", "liǎng wǎn", "tāng"],
          },
        ],
        commonError:
          "Writing *二杯 / 二瓶 / 二碗* instead of **两**, writing *吃两碗汤* instead of **喝两碗汤**, or misspelling *lǜchá* without the umlaut **ü**.",
      },
      {
        id: "three-meals-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "hungry-thirsty-full",
        marks: 4,
        question:
          "**Grammar Doctor — Appetite, Soup & Tableware Traps (4 marks):**\nEach Year 8 sentence below contains **ONE** classic Mandarin error. Rewrite **all four** sentences accurately in Mandarin AND briefly state the rule you fixed:\n1. ***放学以后，妹妹是很渴。*** (*After school, younger sister is very thirsty.*)\n2. ***爸爸早上六点半有早饭。*** (*Dad has breakfast at 6:30 in the morning.*)\n3. ***弟弟吃了一碗鱼汤。*** (*Younger brother had a bowl of fish soup.*)\n4. ***我用一条筷子吃饺子。*** (*I use a pair of chopsticks to eat dumplings.*)",
        hints: [
          "Scan each sentence for the four classic Year 8 traps: **是** before an adjective, **有** with a meal, **吃** with soup, and wrong classifier for **筷子**!",
          "Make sure every answer includes BOTH the corrected Mandarin sentence AND a brief explanation of the rule.",
        ],
        modelAnswer:
          "1. **放学以后，妹妹很渴。** (*Fàngxué yǐhòu, mèimei hěn kě.*) — Remove **是** because stative adjectives (**饿 / 渴 / 饱**) link directly with **很**, never **是**.\n2. **爸爸早上六点半吃早饭。** (*Bàba zǎoshang liù diǎn bàn chī zǎofàn.*) — Replace **有** with **吃** because Mandarin never translates 'have breakfast' with **有** ('possess').\n3. **弟弟喝了一碗鱼汤。** (*Dìdi hē le yī wǎn yútāng.*) — Replace **吃** with **喝** because you always drink soup (**喝汤**) in Mandarin.\n4. **我用一双筷子吃饺子。** (*Wǒ yòng yī shuāng kuàizi chī jiǎozi.*) — Replace **条** with **双** (*shuāng*) because chopsticks are counted in pairs (**一双筷子**).",
        markScheme: [
          {
            point: "Sentence 1: deletes 是 before 很渴 (放学以后，妹妹很渴。) and notes no 是 before stative adjectives.",
            keywords: ["妹妹很渴", "很渴", "hěn kě", "adjective", "是"],
          },
          {
            point: "Sentence 2: replaces 有 with 吃 (爸爸早上六点半吃早饭。) and notes meals take 吃, not 有.",
            keywords: ["吃早饭", "chī zǎofàn", "吃", "有"],
          },
          {
            point: "Sentence 3: replaces 吃 with 喝 (弟弟喝了一碗鱼汤。) and notes Mandarin uses 喝汤 (drink soup).",
            keywords: ["喝了一碗鱼汤", "喝汤", "hē", "drink", "soup"],
          },
          {
            point: "Sentence 4: replaces 条 with pair classifier 双 (我用一双筷子吃饺子。) and notes 双 is for pairs.",
            keywords: ["一双筷子", "双", "shuāng", "pair"],
          },
        ],
        commonError:
          "Fixing the Mandarin sentence without briefly explaining the grammar rule, or accidentally writing **喝** (*hē*, mouth radical) instead of **渴** (*kě*, water radical) in Sentence 1.",
      },
      {
        id: "three-meals-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "healthy-balanced-diet",
        marks: 4,
        question:
          "**Healthy-Diet Pattern Translation (4 marks):**\nTranslate all **four** sentences into natural Mandarin (Simplified Hanzi or tone-marked Pinyin):\n1. We should eat more vegetables and fruit.\n2. We should drink less cola and bubble tea.\n3. Milk, eggs and fish are very nutritious and good for your health.\n4. Although fried chicken is delicious, it is too greasy, so I seldom eat it.",
        hints: [
          "In sentences 1 and 2, anchor **多** and **少** directly BEFORE **吃 / 喝** (**多吃……**, **少喝……**).",
          "In sentence 3, remember **很有营养** and **对身体好** (never *好给身体*); in sentence 4, use **虽然……但是……，所以……** with **炸鸡** and **油腻**.",
        ],
        modelAnswer:
          "1. 我们应该多吃蔬菜和水果。(*Wǒmen yīnggāi duō chī shūcài hé shuǐguǒ.*)\n2. 我们应该少喝可乐和奶茶。(*Wǒmen yīnggāi shǎo hē kělè hé nǎichá.*)\n3. 牛奶、鸡蛋和鱼很有营养，对身体很好。(*Niúnǎi, jīdàn hé yú hěn yǒu yíngyǎng, duì shēntǐ hěn hǎo.*)\n4. 虽然炸鸡很好吃，但是太油腻了，所以我很少吃。(*Suīrán zhájī hěn hǎochī, dànshì tài yóunì le, suǒyǐ wǒ hěn shǎo chī.*)",
        markScheme: [
          {
            point: "Sentence 1: places 多 directly before 吃 (我们应该多吃蔬菜和水果).",
            keywords: ["多吃", "蔬菜", "水果", "duō chī", "shūcài", "shuǐguǒ"],
          },
          {
            point: "Sentence 2: places 少 directly before 喝 (我们应该少喝可乐和奶茶).",
            keywords: ["少喝", "可乐", "奶茶", "shǎo hē", "kělè", "nǎichá"],
          },
          {
            point: "Sentence 3: uses 很有营养 and 对身体(很)好 with 牛奶、鸡蛋和鱼.",
            keywords: ["营养", "对身体", "牛奶", "鸡蛋", "鱼", "yíngyǎng", "duì shēntǐ"],
          },
          {
            point: "Sentence 4: links contrast and result accurately with 虽然……但是……所以, 炸鸡, and 油腻.",
            keywords: ["虽然", "但是", "炸鸡", "油腻", "suīrán", "dànshì", "zhájī", "yóunì"],
          },
        ],
        commonError:
          "Writing *吃多蔬菜* or *喝少可乐* (copying English word order), omitting **但是** after **虽然**, or writing *好给身体* instead of **对身体好**.",
      },
      {
        id: "three-meals-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "meals-staples",
        marks: 4,
        question:
          "**North Meets South — Reading Comprehension (4 marks):**\nRead the short comparison written by a student about two relatives:\n**「住在北京的爷爷早上喜欢吃馒头、肉包子和一碗热粥；住在新加坡的姑姑早上常吃两片咖椰烤面包、两个鸡蛋，喝一杯热咖啡。中午，爷爷爱吃一大碗牛肉面，姑姑最喜欢在附近的小贩中心吃一盘海南鸡饭。」**\nAnswer all four questions in clear **English**:\n1. Name **three** foods Grandad in Beijing likes to eat in the morning.\n2. What does Auntie in Singapore often eat and drink for breakfast (include exact quantities)?\n3. Compare their favourite **lunch** dishes — what does each choose, and where does Auntie eat hers?\n4. Identify **one** northern wheat staple and **one** rice-family staple mentioned in the passage.",
        hints: [
          "Check every food noun carefully: **馒头** (plain steamed bun), **肉包子** (meat stuffed bun), **热粥** (hot congee), **咖椰烤面包** (kaya toast), **海南鸡饭** (Hainanese chicken rice).",
          "In question 2, don't drop the quantities **两片** (two slices), **两个** (two), and **一杯** (one cup); in question 3, spot **附近的小贩中心** (nearby hawker centre)!",
        ],
        modelAnswer:
          "1. Grandad in Beijing likes to eat plain steamed buns (**馒头**), meat stuffed buns (**肉包子**), and a bowl of hot congee (**热粥**) in the morning.\n2. Auntie in Singapore often eats **two slices** of kaya toast (**两片咖椰烤面包**) and **two eggs** (**两个鸡蛋**), and drinks **one cup** of hot coffee (**一杯热咖啡**).\n3. For lunch, Grandad loves a big bowl of **beef noodles** (**牛肉面**), whereas Auntie prefers a plate of **Hainanese chicken rice** (**海南鸡饭**) at a **nearby hawker centre** (**附近的小贩中心**).\n4. Northern wheat staple: **plain steamed buns (馒头)**, **stuffed buns (肉包子)**, or **beef noodles (牛肉面)**; rice-family staple: **congee (粥)** or **Hainanese chicken rice (海南鸡饭)**.",
        markScheme: [
          {
            point: "Lists all three Beijing breakfast items accurately (plain steamed buns, meat stuffed buns, hot congee).",
            keywords: ["steamed bun", "bun", "congee", "porridge", "馒头", "包子", "粥"],
          },
          {
            point: "States Singapore breakfast accurately with quantities: 2 slices of kaya toast, 2 eggs, 1 cup of hot coffee.",
            keywords: ["toast", "egg", "coffee", "two", "2", "cup"],
          },
          {
            point: "Compares both lunch dishes (beef noodles vs Hainanese chicken rice) AND states Auntie eats at a nearby hawker centre.",
            keywords: ["beef noodles", "chicken rice", "hawker", "牛肉面", "鸡饭"],
          },
          {
            point: "Correctly classifies one wheat staple (noodles/buns) and one rice staple (congee/chicken rice).",
            keywords: ["wheat", "rice", "noodles", "buns", "congee", "chicken rice"],
          },
        ],
        commonError:
          "Confusing **馒头** (plain unstuffed bun) with **饺子** (dumplings), or forgetting to mention both the quantities in question 2 and the hawker centre (**小贩中心**) in question 3.",
      },
      {
        id: "three-meals-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "meats-dishes",
        marks: 4,
        question:
          "**Chinese Cooking Club — Family Dinner Menu Card (4 marks):**\nYour school's Chinese Cooking Club asks you to design a healthy two-dish home dinner menu (**家常菜**). Write **4 complete Mandarin sentences** (Simplified Hanzi or toned Pinyin) covering:\n1. One stir-fried dish (e.g. **西红柿炒鸡蛋** or **炒青菜**) and who in your family knows how to cook it (**会做**);\n2. One steamed or roasted meat/seafood dish (e.g. **一条蒸鱼** or **鸡肉**) with an accurate classifier;\n3. What staple food (**主食**) and soup (**汤**) accompany the dishes (using **吃** and **喝** accurately);\n4. One clear reason why this home-cooked dinner is healthier than deep-fried fast food (**炸鸡 / 油腻 / 营养**).",
        hints: [
          "Use **一条蒸鱼** for whole steamed fish, **一碗米饭** for rice, and **喝一碗……汤** (NEVER *吃汤*!) for soup.",
          "Contrast home-cooked food with **炸鸡 / 快餐** using **不油腻** ('not greasy'), **很有营养** ('very nutritious'), and **对身体好**.",
        ],
        modelAnswer:
          "1. 我妈妈很会做西红柿炒鸡蛋和炒青菜。(*Wǒ māma hěn huì zuò xīhóngshì chǎo jīdàn hé chǎo qīngcài.*)\n2. 今天晚饭爸爸还会做一条清蒸鱼。(*Jīntiān wǎnfàn bàba hái huì zuò yī tiáo qīngzhēng yú.*)\n3. 主食我们吃米饭，饭前每人喝一碗热鸡汤。(*Zhǔshí wǒmen chī mǐfàn, fàn qián měi rén hē yī wǎn rè jītāng.*)\n4. 因为家常菜不像炸鸡那么油腻，而且很有营养，所以对身体非常好。(*Yīnwèi jiāchángcài bù xiàng zhájī nàme yóunì, érqiě hěn yǒu yíngyǎng, suǒyǐ duì shēntǐ fēicháng hǎo.*)",
        markScheme: [
          {
            point: "Names a valid stir-fried dish (炒) and states who in the family knows how to cook it using 会做.",
            keywords: ["会做", "炒", "西红柿炒鸡蛋", "炒青菜", "huì zuò", "chǎo"],
          },
          {
            point: "Names a steamed or roasted meat/seafood dish with an idiomatic classifier (e.g. 一条蒸鱼 / 一盘烤鸭 / 鸡肉).",
            keywords: ["一条", "蒸鱼", "烤鸭", "鸡肉", "牛肉", "一盘", "zhēng yú", "kǎoyā"],
          },
          {
            point: "Names both a staple food with 吃 (米饭/面条/粥) and soup with 喝 + 碗 (喝一碗…汤).",
            keywords: ["吃", "米饭", "面条", "喝", "碗", "汤", "hē", "tāng"],
          },
          {
            point: "Justifies why the meal beats fast food using 油腻, 营养, 炸鸡/快餐, and 对身体好.",
            keywords: ["油腻", "营养", "对身体", "炸鸡", "快餐", "yóunì", "yíngyǎng"],
          },
        ],
        commonError:
          "Using generic *一个蒸鱼* instead of **一条蒸鱼**, or pairing **汤** with **吃** instead of **喝**.",
      },
      {
        id: "three-meals-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "drinks-containers",
        marks: 4,
        question:
          "**After-CCA Drinks Receipt & Health Audit (4 marks):**\nRead the drinks order placed by four Year 8 students after CCA:\n**「小明：一杯珍珠奶茶（$4.50）· 美玲：两瓶冰水（每瓶$1.50）· 大卫：两罐可乐（每罐$2.00）· 安娜：一杯无糖热绿茶（$2.50）和一盒牛奶（$2.00）」**\nAnswer all four parts as directed:\n1. Calculate the **total bill** for all four students, showing each student's subtotal.\n2. Identify the **two** students who chose the healthiest drinks, and explain why in English.\n3. Write **one complete Mandarin sentence** advising **大卫** to drink less cola and more water, giving a health reason (**太甜 / 糖太多 / 对身体不好**).\n4. Explain in English why **盒** is used for **安娜**'s milk whereas **瓶** is used for **美玲**'s water.",
        hints: [
          "Watch every **两** (= 2) paired with **每瓶 / 每罐** ('per bottle / per can'): multiply 美玲's water and 大卫's cola by 2!",
          "In part 3, put **少** and **多** BEFORE **喝** (**少喝可乐，多喝水**), and explain **盒** (carton/box) vs **瓶** (bottle) in part 4.",
        ],
        modelAnswer:
          "1. Subtotals: 小明 = $4.50; 美玲 = 2 × $1.50 = $3.00; 大卫 = 2 × $2.00 = $4.00; 安娜 = $2.50 + $2.00 = $4.50. **Total bill = $16.00**.\n2. **美玲** (two bottles of iced water — hydrating with zero sugar) and **安娜** (unsweetened hot green tea and a carton of nutritious milk) made the healthiest choices, whereas 小明's pearl milk tea and 大卫's two cans of cola are high in sugar.\n3. 大卫，可乐太甜了（糖太多了），对身体不好，你应该少喝可乐，多喝水。(*Dàwèi, kělè tài tián le, duì shēntǐ bù hǎo, nǐ yīnggāi shǎo hē kělè, duō hē shuǐ.*)\n4. Container classifiers match the serving vessel: **盒** (*hé*) means 'carton/box' (for packaged school milk), whereas **瓶** (*píng*) means 'bottle' (for bottled water).",
        markScheme: [
          {
            point: "Calculates all four subtotals ($4.50, $3.00, $4.00, $4.50) accurately and reaches $16.00 total.",
            keywords: ["16", "16.00", "3.00", "4.00", "4.50"],
          },
          {
            point: "Identifies 美玲 (water) and 安娜 (unsweetened green tea + milk) as healthiest and notes low/zero sugar or nutrition.",
            keywords: ["美玲", "安娜", "water", "green tea", "milk", "sugar", "nutritious"],
          },
          {
            point: "Writes a grammatical Mandarin advice sentence to 大卫 using 少喝可乐, 多喝水, and 太甜/糖/对身体不好.",
            keywords: ["少喝", "可乐", "多喝水", "甜", "糖", "对身体不好", "shǎo hē", "duō hē"],
          },
          {
            point: "Contrasts 盒 (carton/box for packaged milk) with 瓶 (bottle for bottled water).",
            keywords: ["盒", "瓶", "carton", "box", "bottle", "hé", "píng"],
          },
        ],
        commonError:
          "Adding the unit prices ($4.50 + $1.50 + $2.00 + $2.50 + $2.00 = $12.50) without multiplying **两瓶** and **两罐** by 2, or writing *喝少可乐* instead of **少喝可乐**.",
      },
      {
        id: "three-meals-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "hungry-thirsty-full",
        marks: 5,
        question:
          "**IGCSE 0547 Roleplay Dialogue — Dinner at a Classmate's Home (5 marks):**\nYou visit your classmate **林明** (*Lín Míng*)'s house for dinner (**吃晚饭**). Write a natural **5-part Mandarin dialogue** (or 5–6 connected sentences) showing accurate appetite and table-etiquette expressions:\n1. Greet **林明**'s mum (**阿姨**) and tell her you are **hungry and thirsty** now (NO **是** before adjectives!);\n2. Politely ask for a drink using a container classifier (**一杯水 / 绿茶 / 果汁**);\n3. Have **阿姨** welcome everyone to the table using a polite hosting phrase (**请慢用** / **菜不多，多吃一点儿**);\n4. Mention using **筷子** or **勺子** to eat one dish and **喝** a bowl of soup;\n5. Tell **阿姨** politely that you are **already full** (**我已经吃饱了**) and invite everyone else to keep enjoying the meal (**你们慢用**).",
        hints: [
          "Check **渴** (water radical **氵**, thirsty) vs **喝** (mouth radical **口**, to drink) — never mix them up in turns 1 and 2!",
          "Place **用筷子 / 用勺子** BEFORE the action verb (**吃 / 喝**), and remember **谢谢阿姨，我已经吃饱了，你们慢用！** at the close.",
        ],
        modelAnswer:
          "我：阿姨好！我刚走路过来，现在饿了，也很渴。\n我：请问，我可以喝一杯热绿茶吗？\n阿姨：当然可以！来，晚饭准备好了，菜不多，大家多吃一点儿，请慢用！\n我：谢谢阿姨！我用一双筷子吃了蒸鱼和炒青菜，还用勺子喝了一碗西红柿鸡蛋汤，真好吃！\n我：谢谢阿姨，我已经吃饱了，你们慢用！\n(*Wǒ: Āyí hǎo! Wǒ gāng zǒulù guòlái, xiànzài è le, yě hěn kě. Qǐngwèn, wǒ kěyǐ hē yī bēi rè lǜchá ma? Āyí: Dāngrán kěyǐ! Lái, wǎnfàn zhǔnbèi hǎo le, cài bù duō, dàjiā duō chī yīdiǎnr, qǐng mànyòng! Wǒ: Xièxie āyí! Wǒ yòng yī shuāng kuàizi chī le zhēng yú hé chǎo qīngcài, hái yòng sháozi hē le yī wǎn xīhóngshì jīdàn tāng, zhēn hǎochī! Xièxie āyí, wǒ yǐjīng chībǎo le, nǐmen mànyòng!*)",
        markScheme: [
          {
            point: "Greets 阿姨 politely and expresses hunger and thirst without 是 (饿了 / 很饿 and 很渴 / 渴了).",
            keywords: ["阿姨", "饿", "渴", "è", "kě"],
          },
          {
            point: "Requests a drink politely using 喝 and a container classifier (一杯 / 一瓶).",
            keywords: ["喝", "一杯", "一瓶", "水", "绿茶", "果汁", "hē", "bēi"],
          },
          {
            point: "Includes an authentic polite host invitation (请慢用 or 菜不多，多吃一点儿).",
            keywords: ["慢用", "请慢用", "菜不多", "多吃", "mànyòng"],
          },
          {
            point: "Places 用筷子 / 用勺子 BEFORE 吃 / 喝, names a dish, and pairs soup with 喝 + 碗.",
            keywords: ["用", "筷子", "勺子", "喝", "碗", "汤", "kuàizi", "sháozi"],
          },
          {
            point: "Thanks the host, states fullness with 吃饱了, and tells others 你们慢用.",
            keywords: ["谢谢", "吃饱了", "慢用", "chībǎo le", "mànyòng"],
          },
        ],
        commonError:
          "Writing *我是很饿、我是很渴*, confusing **喝** and **渴**, putting **用筷子** after **吃**, or ending abruptly with *不要吃了* instead of **谢谢阿姨，我已经吃饱了，你们慢用！**",
      },
      {
        id: "three-meals-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "healthy-balanced-diet",
        marks: 5,
        question:
          "**IGCSE 0547 Directed Writing — School Canteen Improvement Proposal (80–130 Characters, 5 marks):**\nYour Student Council is collecting ideas to make the school canteen (**学校食堂**) healthier. Write a polite Mandarin proposal (**80–130 characters**) to the Principal (**校长**) including all five points:\n1. Quote or adapt the classic Chinese proverb on three daily meals (**早饭要吃好，午饭要吃饱，晚饭要吃少**);\n2. Point out **two** unhealthy foods or drinks currently popular at school (e.g. **炸鸡 / 汉堡包 / 可乐 / 奶茶**) and explain why they are unhealthy (**太油腻 / 太甜 / 糖太多 / 对身体不好**);\n3. Propose **two** nutritious dishes and **one** healthy drink to add (with accurate classifiers and **有营养**);\n4. Link ideas smoothly using at least **two** IGCSE connectors (**虽然……但是……**, **因为……所以……**, or **不但……而且……**);\n5. Conclude by explaining how **多吃蔬菜和水果** and **营养均衡** help students stay focused and energetic in class (**上课不容易累 / 对身体很好**).",
        hints: [
          "Organise into 3 crisp parts: (1) Greeting to **校长** + the 12-character proverb; (2) Critique of greasy/sugary items (**虽然……但是……**) + your proposed healthier dishes/drink; (3) Closing recommendation using **多吃 / 少喝** and **营养均衡**.",
          "Double-check every grammar trap before finishing: **多/少** BEFORE verbs, **喝汤** (never *吃汤*), and **对身体好** (never *好给身体*)!",
        ],
        modelAnswer:
          "尊敬的校长：您好！中国有一句名言：「早饭要吃好，午饭要吃饱，晚饭要吃少。」虽然学校食堂里的炸鸡和珍珠奶茶很受同学欢迎，但是炸鸡太油腻，奶茶里的糖太多，常吃常喝对身体不好。我建议食堂多卖清蒸鱼、西红柿炒鸡蛋和一碗碗热蔬菜汤，还要多准备无糖绿茶和新鲜果汁，因为这些食物不但很有营养，而且不油腻。如果我们每天多吃蔬菜和水果、少喝可乐，做到营养均衡，大家上课就不容易累，身体也会越来越健康！\n(*Zūnjìng de xiàozhǎng: Nín hǎo! Zhōngguó yǒu yī jù míngyán: 'Zǎofàn yào chī hǎo, wǔfàn yào chī bǎo, wǎnfàn yào chī shǎo.' Suīrán xuéxiào shítáng lǐ de zhájī hé zhēnzhū nǎichá hěn shòu tóngxué huānyíng, dànshì zhájī tài yóunì, nǎichá lǐ de táng tài duō, cháng chī cháng hē duì shēntǐ bù hǎo. Wǒ jiànyì shítáng duō mài qīngzhēng yú, xīhóngshì chǎo jīdàn hé yī wǎn wǎn rè shūcài tāng, hái yào duō zhǔnbèi wútáng lǜchá hé xīnxiān guǒzhī, yīnwèi zhèxiē shíwù bùdàn hěn yǒu yíngyǎng, érqiě bù yóunì. Rúguǒ wǒmen měitiān duō chī shūcài hé shuǐguǒ, shǎo hē kělè, zuòdào yíngyǎng jūnhéng, dàjiā shàngkè jiù bù róngyì lèi, shēntǐ yě huì yuèláiyuè jiànkāng!*)",
        markScheme: [
          {
            point: "Quotes or adapts the classic proverb accurately (早饭要吃好，午饭要吃饱，晚饭要吃少).",
            keywords: ["早饭", "午饭", "晚饭", "吃好", "吃饱", "吃少", "zǎofàn", "wǔfàn", "wǎnfàn"],
          },
          {
            point: "Critiques two unhealthy items (e.g. 炸鸡/汉堡包/可乐/奶茶) with reasons (油腻/甜/糖/对身体不好).",
            keywords: ["炸鸡", "汉堡", "可乐", "奶茶", "油腻", "甜", "糖", "对身体不好"],
          },
          {
            point: "Proposes two nutritious dishes and one healthy drink using valid classifiers and 有营养.",
            keywords: ["蒸鱼", "西红柿炒鸡蛋", "青菜", "汤", "绿茶", "果汁", "牛奶", "水", "营养"],
          },
          {
            point: "Uses at least two high-level paired connectors accurately (虽然…但是 / 因为…所以 / 不但…而且).",
            keywords: ["虽然", "但是", "因为", "所以", "不但", "而且", "suīrán", "yīnwèi", "bùdàn"],
          },
          {
            point: "Concludes with 多吃/少喝 word order, 营养均衡/健康, and classroom energy/health benefit (不容易累 / 对身体好).",
            keywords: ["多吃", "少喝", "营养均衡", "健康", "累", "对身体", "yíngyǎng jūnhéng"],
          },
        ],
        commonError:
          "Listing canteen foods without giving health justifications or paired connectors, writing *吃多蔬菜* instead of **多吃蔬菜**, or addressing the Principal casually with *你好* instead of **您好**.",
      },
    ],
  },
];
