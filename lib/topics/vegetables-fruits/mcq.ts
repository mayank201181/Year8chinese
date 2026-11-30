import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "vegetables-fruits-m1",
    title: "Paper 1 · Fruits, Vegetables, Weights & Prices Foundations",
    questions: [
      {
        id: "vegetables-fruits-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "fruits-vocab",
        question: "Which tropical fruit — famous in Singapore as the 'King of Fruits' — is **榴莲** (*liúlián*)?",
        options: ["durian", "mango", "watermelon", "strawberry"],
        answerIndex: 0,
        hints: ["It has a spiky shell, strong aroma, and is banned on Singapore's MRT!"],
        explanation:
          "**榴莲** (*liúlián*) is **durian**. 'Mango' is **芒果** (*mángguǒ*), 'watermelon' is **西瓜** (*xīguā*), and 'strawberry' is **草莓** (*cǎoméi*).",
      },
      {
        id: "vegetables-fruits-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "fruits-vocab",
        question: "What does **草莓** (*cǎoméi*) mean in English?",
        options: ["grape", "strawberry", "banana", "orange"],
        answerIndex: 1,
        hints: ["Both characters share the plant/grass top radical **艹** (*cǎo* = grass/herb, *méi* = berry)."],
        explanation:
          "**草莓** (*cǎoméi*) means **strawberry**. 'Grape' is **葡萄** (*pútao*), 'banana' is **香蕉** (*xiāngjiāo*), and 'orange' is **橙子** (*chéngzi*).",
      },
      {
        id: "vegetables-fruits-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "vegetables-vocab",
        question: "Which Mandarin word means **'potato'** (literally 'earth-bean')?",
        options: ["豆腐", "洋葱", "土豆", "蘑菇"],
        answerIndex: 2,
        hints: ["Look for **土** (*tǔ*, soil/earth) + **豆** (*dòu*, bean)!"],
        explanation:
          "**土豆** (*tǔdòu*, literally 'earth-bean') means **potato**. **豆腐** (*dòufu*) is tofu, **洋葱** (*yángcōng*) is onion, and **蘑菇** (*mógu*) is mushroom.",
      },
      {
        id: "vegetables-fruits-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "vegetables-vocab",
        question: "Both **西红柿** (*xīhóngshì*) and **番茄** (*fānqié*) mean which kitchen ingredient?",
        options: ["cucumber", "carrot", "Chinese cabbage", "tomato"],
        answerIndex: 3,
        hints: ["Think of the classic Chinese home-cooked dish **西红柿炒鸡蛋** (or **番茄酱** ketchup in Singapore)!"],
        explanation:
          "Both **西红柿** (common in Northern China) and **番茄** (common in Singapore & Southern China) mean **tomato**.",
      },
      {
        id: "vegetables-fruits-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "money-weights",
        question: "In standard Chinese market weights, how many **斤** (*jīn*) equal **1 公斤** (*gōngjīn*, 1 kilogram)?",
        options: ["2 斤 (两斤)", "5 斤 (五斤)", "10 斤 (十斤)", "0.5 斤 (半斤)"],
        answerIndex: 0,
        hints: ["**1 斤** = 500 grams, and **1 公斤** = 1,000 grams."],
        explanation:
          "Because **1 斤 = 500 g** and **1 公斤 = 1,000 g (1 kg)**, **1 公斤 = 2 斤 (两斤)**.",
      },
      {
        id: "vegetables-fruits-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fruits-vocab",
        question: "Choose the ONLY grammatical sentence for *'These mangoes are both fragrant and sweet'*:",
        options: [
          "这些芒果是又香又甜。",
          "这些芒果又香又甜。",
          "这些芒果又香和甜。",
          "这些芒果是香和甜。",
        ],
        answerIndex: 1,
        hints: [
          "Mandarin stative adjectives NEVER take **是** before them!",
          "Which paired structure means 'both [Adj 1] and [Adj 2]'?",
        ],
        explanation:
          "**这些芒果又香又甜。** links two adjectives cleanly with **又…又…** and no **是**. Adding **是** before adjectives or joining two adjectives with **和** breaks Mandarin grammar.",
      },
      {
        id: "vegetables-fruits-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fruits-vocab",
        question: "Match the three fruits to their most natural shape/container measure words: **___葡萄**, **___草莓**, **___香蕉**.",
        options: [
          "条 · 本 · 件",
          "块 · 双 · 张",
          "串 · 盒 · 根",
          "口 · 碗 · 顶",
        ],
        answerIndex: 2,
        hints: [
          "Grapes come in a cluster/bunch (**串**), strawberries in a punnet/box (**盒**), and a single banana is long and stick-like (**根**).",
          "Look at the character **串** — items strung together on a stem!",
        ],
        explanation:
          "**一串葡萄** (a bunch of grapes), **一盒草莓** (a punnet of strawberries), and **一根香蕉** (a single banana) match each fruit's exact physical form.",
      },
      {
        id: "vegetables-fruits-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "vegetables-vocab",
        question: "How do you say *'We should eat plenty of fresh vegetables'* in idiomatic Mandarin?",
        options: [
          "我们应该吃多新鲜的蔬菜。",
          "我们应该新鲜的蔬菜吃多。",
          "多我们应该吃新鲜的蔬菜。",
          "我们应该多吃新鲜的蔬菜。",
        ],
        answerIndex: 3,
        hints: [
          "In health advice ('eat more / eat plenty of'), does **多** stand BEFORE or AFTER **吃**?",
          "**应该** ('should') precedes **多吃**.",
        ],
        explanation:
          "**我们应该多吃新鲜的蔬菜。** places adverbial **多** directly before **吃** (**多吃** = eat plenty of). Writing *吃多* copies English word order.",
      },
      {
        id: "vegetables-fruits-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "money-weights",
        question: "A stallholder says: **青菜三块五一斤！** How much does **1 斤** of greens cost?",
        options: [
          "3.50 yuan/dollars",
          "3.05 yuan/dollars",
          "35.00 yuan/dollars",
          "0.35 yuan/dollars",
        ],
        answerIndex: 0,
        hints: [
          "In spoken Chinese money, when the unit after **块** is omitted, it always stands for the **next unit down** (**毛** = 0.10)!",
          "How would 3.05 have to be said instead (using **零**)?",
        ],
        explanation:
          "**三块五** is spoken shorthand for **三块五毛** = **3.50**. To say 3.05, you MUST insert **零**: **三块零五分**.",
      },
      {
        id: "vegetables-fruits-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "money-weights",
        question: "What is the accurate tone-marked Pinyin distinction between **买** (to buy) and **卖** (to sell)?",
        options: [
          "买 is mài (4th tone); 卖 is mǎi (3rd tone).",
          "买 is mǎi (3rd tone); 卖 is mài (4th tone).",
          "Both are pronounced mǎi (3rd tone).",
          "买 is mǎi; 卖 is māi (1st tone).",
        ],
        answerIndex: 1,
        hints: [
          "Recall the stallholder memory hook: **卖** has extra stock **十** on top, shouted in a falling tone!",
          "**买** dips low like an empty basket ready to buy.",
        ],
        explanation:
          "**买** ('to buy') is 3rd tone **mǎi**, while **卖** ('to sell', with **十** on top) is 4th tone **mài**.",
      },
      {
        id: "vegetables-fruits-m1-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "bargaining-tai-le",
        question: "What is the correct Pinyin for **便宜** ('cheap / inexpensive')?",
        options: ["biànyí", "fāngbiàn", "piányi", "piànyí"],
        answerIndex: 2,
        hints: ["Watch out! **便** is *biàn* in **方便** ('convenient'), but changes initial consonant AND tone when it means 'cheap'!"],
        explanation:
          "When meaning 'cheap', **便宜** is pronounced **piányi** (2nd tone *pián* + neutral *yi*), NEVER *biànyí*!",
      },
      {
        id: "vegetables-fruits-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bargaining-tai-le",
        question: "Which sentence politely asks a market seller to **make the price a bit cheaper**?",
        options: [
          "老板，有点儿便宜吧！",
          "老板，一点儿贵吧！",
          "老板，太便宜了！",
          "老板，可以便宜一点儿吗？",
        ],
        answerIndex: 3,
        hints: [
          "Does a polite request for adjustment put **一点儿** BEFORE or AFTER the adjective **便宜**?",
          "Why does *有点儿便宜* sound strange?",
        ],
        explanation:
          "**老板，可以便宜一点儿吗？** ('Boss, could you make it a little cheaper?') places **一点儿** AFTER the adjective **便宜**. **有点儿** before an adjective expresses a mild complaint (**有点儿贵**), never a bargaining request.",
      },
      {
        id: "vegetables-fruits-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bargaining-tai-le",
        question: "At checkout, the fruit seller says: **一共十六块，您给二十，找您四块。** What does **找您四块** mean?",
        options: [
          "Here is 4 yuan/dollars change for you.",
          "You still owe me 4 yuan/dollars.",
          "Please look on the floor for 4 yuan/dollars.",
          "I am giving you a 4-yuan discount.",
        ],
        answerIndex: 0,
        hints: [
          "Check the arithmetic: total (**一共**) = 16, customer paid (**您给**) = 20.",
          "20 − 16 = 4! What does **找(钱)** mean at a shop till?",
        ],
        explanation:
          "In shopping contexts, **找钱** / **找您…** means **to give change**: total is 16, you handed over 20, so **找您四块** = 'Here is 4 yuan/dollars change for you.'",
      },
      {
        id: "vegetables-fruits-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-dialogue",
        question: "What is a **巴刹** (*bāshā*) in Singapore Mandarin?",
        options: [
          "an MRT train ticket",
          "a traditional wet market / fresh food market",
          "a cinema screen",
          "a sweet fruit dessert",
        ],
        answerIndex: 1,
        hints: [
          "Borrowed from Malay *pasar* (equivalent to Mainland China's **菜市场**).",
          "Where Grandma goes early on Sunday morning to buy fresh **青菜** and **鱼**!",
        ],
        explanation:
          "In Singapore & Malaysian Mandarin, **巴刹** (*bāshā*) means a **wet market** (fresh food market), corresponding to **菜市场** (*càishìchǎng*) in China.",
      },
      {
        id: "vegetables-fruits-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "market-dialogue",
        question: "Read this market purchase carefully:\n**苹果八块钱一斤。妈妈买了一公斤苹果，还有一盒十二块钱的草莓。她给老板三十块钱，老板应该找她多少钱？**",
        options: [
          "10 块钱",
          "6 块钱",
          "2 块钱",
          "28 块钱",
        ],
        answerIndex: 2,
        hints: [
          "Trap 1: Apples are **8 yuan per 斤**, and Mum bought **一公斤 (1 kg = 2 斤)**!",
          "Trap 2: Calculate **一共** (16 + 12 = 28), then subtract from **30** to find **找她多少钱** (change)!",
        ],
        explanation:
          "**一公斤苹果** = 2 斤 × 8 = **16 yuan**. Plus strawberries (**12 yuan**) = **28 yuan** total (**一共二十八块**). She pays **30 yuan**, so the seller gives her 30 − 28 = **2 块钱 (两块钱)** change!",
      },
      {
        id: "vegetables-fruits-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "fruits-vocab",
        question: "Mandarin calls fruit **水果** (*shuǐguǒ*). What is the literal meaning of the two characters **水** and **果**, and what quality of fresh fruit does it celebrate?",
        options: [
          "dry-fruit, celebrating sun-dried market snacks",
          "tree-fruit, celebrating tall orchard trees",
          "sweet-fruit, celebrating natural sugar content",
          "water-fruit, celebrating how juicy fresh fruit is",
        ],
        answerIndex: 3,
        hints: ["Think of the everyday meaning of **水** (*shuǐ*) — what do you drink every day?"],
        explanation:
          "**水果** (*shuǐguǒ*) literally means **'water-fruit'** (**水** = water + **果** = fruit), celebrating how juicy fresh fruit is. A common student trap is guessing 'sweet-fruit' (**甜**) or 'tree-fruit' (**木**) instead of reading **水** literally.",
      },
      {
        id: "vegetables-fruits-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "vegetables-vocab",
        question: "Which Mandarin sentence correctly advises someone to **eat less sugar and drink less cola**?",
        options: [
          "我们应该吃少糖，喝少可乐。",
          "我们应该少吃糖，少喝可乐。",
          "我们应该糖少吃，可乐少喝少。",
          "我们少应该吃糖，少应该喝可乐。",
        ],
        answerIndex: 1,
        hints: [
          "Just like **多吃** ('eat more'), adverbial **少** ('less') must stand directly BEFORE the verb!",
          "Keep **应该** ('should') before the verb phrases **少吃…，少喝…**.",
        ],
        explanation:
          "**我们应该少吃糖，少喝可乐。** places adverbial **少** directly before **吃** and **喝**. Writing *吃少糖，喝少可乐* is the classic English-order trap ('eat less / drink less'), while moving **少** before **应该** breaks Mandarin word order.",
      },
      {
        id: "vegetables-fruits-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "money-weights",
        question: "A supermarket sign reads: **橙子：九元八角 / 公斤**. How much does **1 斤** (500 g) of these oranges cost?",
        options: [
          "4.90 元 (四块九)",
          "19.60 元 (十九块六)",
          "9.80 元 (九块八)",
          "4.40 元 (四块四)",
        ],
        answerIndex: 0,
        hints: [
          "Check the unit on the sign carefully: **九元八角** (9.80) is per **公斤** (1 kg = **2 斤**)!",
          "If 2 斤 cost 9.80, divide by 2 to find the cost of **1 斤**.",
        ],
        explanation:
          "Because **1 公斤 = 2 斤**, a sign quoting **九元八角 / 公斤** (9.80 per kg) means **1 斤** costs half as much: 9.80 ÷ 2 = **4.90 元 (四块九)**. A classic exam trap is multiplying by 2 (19.60) by habit without checking whether the sign says **斤** or **公斤**!",
      },
      {
        id: "vegetables-fruits-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bargaining-tai-le",
        question: "Which exclamation uses **太…了** enthusiastically to praise a ripe mango as *'So delicious!'*?",
        options: [
          "这个芒果是太好吃了！",
          "这个芒果太了好吃！",
          "这个芒果很太好吃了！",
          "这个芒果太好吃了！",
        ],
        answerIndex: 3,
        hints: [
          "Wrap **太** before the adjective and **了** right after the adjective: **太 + Adj + 了**.",
          "Never insert **是** or stack **很** alongside **太**!",
        ],
        explanation:
          "**这个芒果太好吃了！** wraps **太…了** cleanly around **好吃** to express enthusiastic 'so delicious!'. Adding **是** (*是太好吃了*) copies English 'is', and stacking **很** before **太** (*很太好吃了*) is ungrammatical.",
      },
      {
        id: "vegetables-fruits-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "market-dialogue",
        question: "Read this quick exchange at a morning wet-market stall:\n- 顾客：**阿姨，请问豆腐怎么卖？**\n- 阿姨：**两块五一盒，买两盒四块钱！**\n- 顾客：**太好了！我要两盒豆腐，再来一斤六块钱的蘑菇。给您二十块钱。**\nHow much change (**找多少钱**) should Auntie give the customer?",
        options: [
          "9 块钱",
          "11 块钱",
          "10 块钱",
          "14 块钱",
        ],
        answerIndex: 2,
        hints: [
          "Watch the bundle deal: two tubs of tofu cost **四块钱** (4 yuan), NOT 2 × 2.50 = 5 yuan!",
          "Add **一斤蘑菇** (6 yuan) to find **一共**, then subtract from **二十块钱** (20 yuan).",
        ],
        explanation:
          "Under the bundle deal (**买两盒四块钱**), 2 tubs of tofu cost **4 yuan**, plus 1 jin of mushrooms (**6 yuan**) = **10 yuan** total (**一共十块**). Paying 20 yuan yields 20 − 10 = **10 块钱** change (**找您十块**). Students who miss the bundle price compute 2 × 2.50 + 6 = 11 and fall for the **9 块钱** trap!",
      },
    ],
  },

  {
    id: "vegetables-fruits-m2",
    title: "Paper 2 · Radicals, Classifiers, Discounts & Market Calculations",
    questions: [
      {
        id: "vegetables-fruits-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "fruits-vocab",
        question: "Look at the character **鲜** in **新鲜** (*xīnxiān*, fresh). Which two animal characters sit side by side inside **鲜**?",
        options: [
          "牛 (ox) + 马 (horse)",
          "鸟 (bird) + 虫 (insect)",
          "狗 (dog) + 猫 (cat)",
          "鱼 (fish) + 羊 (sheep/lamb)",
        ],
        answerIndex: 3,
        hints: ["Left side swims in water (**鱼**); right side has horns (**羊**)!"],
        explanation:
          "**鲜** combines **鱼** (*yú*, fish) + **羊** (*yáng*, lamb) — two ingredients prized in ancient Chinese cuisine for fresh, delicate umami flavour!",
      },
      {
        id: "vegetables-fruits-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "vegetables-vocab",
        question: "Which vegetable is **胡萝卜** (*húluóbo*)?",
        options: ["carrot", "cucumber", "sweetcorn", "aubergine"],
        answerIndex: 0,
        hints: ["Rabbits love it! Plain **萝卜** is white radish, and adding **胡** makes it orange."],
        explanation:
          "**胡萝卜** (*húluóbo*) is **carrot**. 'Cucumber' is **黄瓜**, 'sweetcorn' is **玉米**, and 'aubergine' is **茄子**.",
      },
      {
        id: "vegetables-fruits-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "fruits-vocab",
        question: "If a green mango tastes **酸** (*suān*), how does it taste?",
        options: ["sweet", "sour / tangy", "spicy", "salty"],
        answerIndex: 1,
        hints: ["Think of lemons (**柠檬很酸**)!"],
        explanation:
          "**酸** (*suān*) means **sour / tangy** (like lemons or unripe mangoes). 'Sweet' is **甜** (*tián*), 'spicy' is **辣** (*là*), and 'salty' is **咸** (*xián*).",
      },
      {
        id: "vegetables-fruits-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "vegetables-vocab",
        question: "Complete the healthy-eating sentence: **每天吃蔬菜和水果____身体很好。**",
        options: ["跟", "在", "对", "去"],
        answerIndex: 2,
        hints: [
          "Recall the IGCSE health frame meaning *'is very good FOR one's body/health'*.",
          "**A + ___ + 身体好**.",
        ],
        explanation:
          "The idiomatic structure is **A + 对 + 身体(很)好** (*A duì shēntǐ hěn hǎo* — 'A is very good for your health').",
      },
      {
        id: "vegetables-fruits-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "money-weights",
        question: "Compare **半斤** (*bàn jīn*) and **一斤半** (*yì jīn bàn*). How many grams is each (given 1 斤 = 500 g)?",
        options: [
          "半斤 = 500 g; 一斤半 = 1,500 g",
          "半斤 = 150 g; 一斤半 = 500 g",
          "Both equal 750 g",
          "半斤 = 250 g; 一斤半 = 750 g",
        ],
        answerIndex: 3,
        hints: [
          "**半斤** = 0.5 斤 (half of 500 g).",
          "**一斤半** = 1 斤 + 0.5 斤 = 1.5 斤!",
        ],
        explanation:
          "**半斤** is half a jin (0.5 × 500 g = **250 g**), whereas **一斤半** is one-and-a-half jin (1.5 × 500 g = **750 g**). Notice **半** stands *before* **斤** for 0.5, and *after* **斤** when added to a whole number!",
      },
      {
        id: "vegetables-fruits-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "money-weights",
        question: "How is a supermarket price tag reading **14.60 元** spoken naturally in everyday Mandarin?",
        options: [
          "十四块六 (or 十四块六毛)",
          "十四块零六",
          "一四元六分",
          "十四毛六块",
        ],
        answerIndex: 0,
        hints: [
          "**14 元** in speech is **十四块**.",
          "**6 角 (0.60)** in speech is **六毛**, or shortened to **六** right after **十四块**!",
        ],
        explanation:
          "**14.60 元** (**十四元六角**) is spoken naturally as **十四块六** or **十四块六毛(钱)**.",
      },
      {
        id: "vegetables-fruits-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "money-weights",
        question: "Which of these spoken money expressions is **UNGRAMMATICAL**?",
        options: [
          "两块五毛钱",
          "两块五钱",
          "两块五",
          "两元五角",
        ],
        answerIndex: 1,
        hints: [
          "Check the rule about dropping **毛** when the noun **钱** is still attached at the end!",
          "Can you drop **毛** if **钱** follows immediately?",
        ],
        explanation:
          "**两块五钱** is ungrammatical! You can drop **毛** ONLY at the very end of the price phrase (**两块五**). If you keep the noun **钱**, you MUST keep **毛** too: **两块五毛钱**.",
      },
      {
        id: "vegetables-fruits-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bargaining-tai-le",
        question: "A Singapore supermarket sign says: **今天进口苹果打八折！** If a bag of imported apples normally costs **S$10**, how much do you pay today?",
        options: ["S$2", "S$80", "S$8", "S$9.20"],
        answerIndex: 2,
        hints: [
          "Remember the golden Chinese discount rule: **打八折** states the fraction you **PAY**, not the fraction taken off!",
          "8 out of 10 of S$10 = ?",
        ],
        explanation:
          "In Mandarin, **打八折** (*dǎ bā zhé*) means you pay **80%** of the original price (20% off): 10 × 0.8 = **S$8** (**八块新币**).",
      },
      {
        id: "vegetables-fruits-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bargaining-tai-le",
        question: "Fill in the two blanks accurately:\n**这个榴莲_______贵，老板，可以便宜_______吗？**",
        options: [
          "一点儿 … 有点儿",
          "有点儿 … 有点儿",
          "一点儿 … 一点儿",
          "有点儿 … 一点儿",
        ],
        answerIndex: 3,
        hints: [
          "Blank 1 stands **BEFORE** the adjective **贵** (a mild complaint).",
          "Blank 2 stands **AFTER** the adjective **便宜** (a polite bargaining request).",
        ],
        explanation:
          "**有点儿** goes BEFORE an adjective to express a mild complaint (**有点儿贵** = a bit pricey), while **一点儿** goes AFTER an adjective in comparisons/requests (**便宜一点儿** = a bit cheaper).",
      },
      {
        id: "vegetables-fruits-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bargaining-tai-le",
        question: "After putting two punnets of strawberries into a bag, the stallholder asks: **还要别的吗？** What is she asking?",
        options: [
          "Would you like anything else?",
          "Are you paying by card or cash?",
          "Do you have a shopping bag?",
          "Are these strawberries sweet enough?",
        ],
        answerIndex: 0,
        hints: [
          "**还** = still/also, **要** = want, **别的** = other things.",
          "Think of what a shopkeeper asks right before adding up your final bill!",
        ],
        explanation:
          "**还要别的吗？** (*Hái yào bié de ma?*) means **'Would you like anything else?'** — to which a shopper replies **再来…** (if buying more) or **不要了，够了** ('Nothing else, that's enough').",
      },
      {
        id: "vegetables-fruits-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fruits-vocab",
        question: "Why is it wrong to say *西瓜很好喝* when eating slices of watermelon?",
        options: [
          "西瓜 can only be described as 贵 or 便宜.",
          "好喝 is for drinks/liquids (like 西瓜汁 watermelon juice), whereas solid fruit slices use 好吃!",
          "西瓜 must use 好玩 instead.",
          "很 can never precede 好喝.",
        ],
        answerIndex: 1,
        hints: [
          "Look at the second character of **好吃** (**吃** = eat) vs **好喝** (**喝** = drink).",
          "Do you **吃西瓜** or *喝西瓜*?",
        ],
        explanation:
          "Because you **eat** solid fruit (**吃西瓜**), watermelon slices are **好吃** (*hǎochī*, delicious to eat) and **多汁** (*duōzhī*, juicy). **好喝** (*hǎohē*) is reserved for beverages and soups like **西瓜汁很好喝**!",
      },
      {
        id: "vegetables-fruits-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "money-weights",
        question: "Look at the spoken price **两块二** (*liǎng kuài èr* = ¥2.20). Why is the first '2' **两** while the second '2' is **二**?",
        options: [
          "Mandarin forbids repeating the same character twice in one price.",
          "两 is used for yuan and 二 is always required before 毛.",
          "The first '2' sits directly before the classifier 块 (requiring 两块), whereas 毛 was dropped at the end, leaving a bare numeral 二!",
          "两块二 actually means ¥2.02.",
        ],
        answerIndex: 2,
        hints: [
          "Test what happens if you do NOT drop **毛**: you say **两块两毛**!",
          "Why did **两毛** switch to **二** once **毛** vanished?",
        ],
        explanation:
          "Before an explicit measure word (**块** or **毛**), '2' becomes **两** (**两块两毛**). When **毛** is omitted in shorthand, the trailing '2' has no measure word after it, so it reverts to bare counting numeral **二**: **两块二** (¥2.20).",
      },
      {
        id: "vegetables-fruits-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "vegetables-vocab",
        question: "A Tanglin student writes: **我妈妈买了一斤萝卜和两根黄瓜做沙拉，因为胡萝卜是橙色的！** What vocabulary slip did the student make in the first clause?",
        options: [
          "黄瓜 cannot take the classifier 根.",
          "沙拉 cannot contain vegetables.",
          "一斤 cannot be used with root vegetables.",
          "They wrote 萝卜 (white radish) in the first clause when they meant orange 胡萝卜 (carrot)!",
        ],
        answerIndex: 3,
        hints: [
          "Compare **萝卜** in the first clause with **因为胡萝卜是橙色的** ('because carrots are orange') in the second clause!",
          "What colour is plain **萝卜** vs **胡萝卜**?",
        ],
        explanation:
          "Plain **萝卜** (*luóbo*) refers to white radish (daikon), NOT orange carrot! To mean orange carrot consistently, you must keep **胡**: **一斤胡萝卜**.",
      },
      {
        id: "vegetables-fruits-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "market-dialogue",
        question: "Read this supermarket vs wet-market comparison:\n**奶奶每天早上都去巴刹买菜，因为她觉得巴刹的青菜和豆腐比超市新鲜，而且可以跟老板聊天。妈妈平时工作很忙，所以周末常常去超市买一整个星期的水果和蔬菜。**\nWhich statement matches the passage?",
        options: [
          "Grandma goes to the wet market every morning because she finds the greens and tofu fresher than the supermarket's and enjoys chatting with stallholders.",
          "Mum goes to the wet market every morning before work.",
          "Grandma prefers the supermarket because it has air-conditioning.",
          "Mum never buys fruit at the supermarket.",
        ],
        answerIndex: 0,
        hints: [
          "Check **奶奶**'s sentence first: **巴刹的青菜和豆腐比超市新鲜，而且可以跟老板聊天**.",
          "Contrast that with **妈妈** (busy on weekdays, shops at **超市** at weekends).",
        ],
        explanation:
          "Grandma visits the **巴刹** every morning because she thinks its greens and tofu are fresher than the supermarket's (**比超市新鲜**) and she can chat with the stallholders (**跟老板聊天**), whereas busy Mum stocks up weekly at the **超市**.",
      },
      {
        id: "vegetables-fruits-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "bargaining-tai-le",
        question: "At a weekend fruit fair:\n- **芒果**：原价 (original price) **二十块钱一公斤**，今天**打七五折**。\n- **葡萄**：**十八块钱一串**，买两串**便宜四块** (¥4 off the pair)。\nIf Dad buys **1 公斤 of mangoes** and **2 bunches of grapes**, how much does he pay altogether?",
        options: [
          "51 块钱",
          "47 块钱",
          "49 块钱",
          "37 块钱",
        ],
        answerIndex: 1,
        hints: [
          "**打七五折** = pay **75%** (0.75 × 20 = 15).",
          "Grapes: 2 bunches = 2 × 18 = 36, minus **便宜四块** (36 − 4 = 32). Add the two subtotals!",
        ],
        explanation:
          "Mangoes at **打七五折** (75% of 20) cost **15 块**. Two bunches of grapes cost 2 × 18 − 4 = **32 块**. Altogether (**一共**), Dad pays 15 + 32 = **47 块钱**!",
      },
      {
        id: "vegetables-fruits-m2-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "vegetables-vocab",
        question: "Which Mandarin vegetable name means **'Chinese cabbage'** and is the historical source of the English word *bok choy*?",
        options: [
          "青菜 (qīngcài)",
          "洋葱 (yángcōng)",
          "白菜 (báicài)",
          "黄瓜 (huángguā)",
        ],
        answerIndex: 2,
        hints: ["Literally 'white vegetable' — its Cantonese pronunciation gave English the loanword *bok choy*!"],
        explanation:
          "**白菜** (*báicài*, literally 'white vegetable') means **Chinese cabbage** and entered English via Cantonese as *bok choy*. Students often confuse it with **青菜** (*qīngcài*, green leafy vegetables/greens).",
      },
      {
        id: "vegetables-fruits-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fruits-vocab",
        question: "Why do Mandarin speakers normally say **西瓜很甜** (*Watermelon is sweet*) using soft **很**, even when they do NOT intend to emphasise *'very'*?",
        options: [
          "Without a degree word like 很, a bare adjective (西瓜甜) sounds comparative ('Watermelon is sweeter [than another fruit]').",
          "Because 很 is Mandarin's direct translation of the English verb 'is'.",
          "Because 甜 is a noun that cannot stand at the end of a sentence on its own.",
          "Because omitting 很 turns 西瓜甜 into a yes/no question.",
        ],
        answerIndex: 0,
        hints: [
          "Remember what a bare Subject + Adjective sentence like **西瓜甜** implies to a native ear!",
          "Mandarin adjectives are already stative predicates, so **很** does NOT translate 'is' — it neutralises an implied contrast.",
        ],
        explanation:
          "In Mandarin, a bare adjective predicate (**西瓜甜**) carries an implied comparison ('Watermelon is sweeter [than the other fruit]'). Adding unstressed **很** (**西瓜很甜**) neutralises that contrast to give a plain description. A frequent misconception is thinking **很** simply replaces English 'is' (**是**).",
      },
      {
        id: "vegetables-fruits-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "money-weights",
        question: "Look closely at the character **钱** (*qián*, money). Why does it carry the **钅** radical on the left?",
        options: [
          "钅 represents folded paper banknotes.",
          "钅 represents wooden market scales.",
          "钅 represents cowrie sea shells.",
          "钅 is the gold/metal radical, recalling that traditional Chinese coins were cast in metal.",
        ],
        answerIndex: 3,
        hints: [
          "**钅** is the compressed left-hand form of **金** (*jīn*, gold/metal).",
          "Don't mix it up with **贝** (cowrie shell), which sits at the bottom of **贵**!",
        ],
        explanation:
          "**钅** is the **gold/metal radical** (from **金**), reflecting ancient metal coins cast in bronze, copper, and silver. A common trap is confusing **钅** in **钱** with the cowrie-shell radical **贝** found at the bottom of **贵** (*guì*, expensive).",
      },
      {
        id: "vegetables-fruits-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bargaining-tai-le",
        question: "When a customer bargains with **老板，便宜一点儿吧！**, what is the grammatical function of the final particle **吧** (*ba*)?",
        options: [
          "It turns the request into a strict command.",
          "It shows that the discount already happened in the past.",
          "It softens the bargaining request into a warm, coaxing suggestion ('go on, make it a bit cheaper!').",
          "It turns the sentence into a neutral yes/no question identical to 吗.",
        ],
        answerIndex: 2,
        hints: [
          "Compare asking **可以便宜一点儿吗？** with coaxing **便宜一点儿吧！**.",
          "Think of how **吧** sounds polite and friendly at a wet-market stall.",
        ],
        explanation:
          "Final particle **吧** (*ba*) softens a request into a warm, coaxing suggestion ('make it a bit cheaper, go on!'), ideal for friendly wet-market bargaining. Learners sometimes confuse **吧** with neutral question particle **吗** or change-of-state/past particle **了**.",
      },
      {
        id: "vegetables-fruits-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "market-dialogue",
        question: "Read this exchange at a Beijing **菜市场**:\n- 爷爷：**老板，土豆怎么卖？**\n- 老板：**三块钱一斤。**\n- 爷爷：**我要一公斤土豆，再来半斤十块钱一斤的草莓。**\n- 老板：**好！一共……**\nWhat total (**一共**) does the stallholder announce?",
        options: [
          "8 块钱",
          "11 块钱",
          "16 块钱",
          "21 块钱",
        ],
        answerIndex: 1,
        hints: [
          "Potatoes: **一公斤** = **2 斤** × 3 块/斤 = ?",
          "Strawberries: **半斤** = **0.5 斤** (half a jin) × 10 块/斤 = ? Add both amounts!",
        ],
        explanation:
          "**一公斤土豆** = 2 斤 × 3 = **6 yuan**. **半斤草莓** = 0.5 斤 × 10 = **5 yuan**. Together (**一共**), Grandpa pays 6 + 5 = **11 块钱**. Common traps are forgetting to double **一公斤** (3 + 5 = **8 块钱**) or confusing **半斤** (0.5 jin) with **一斤** (6 + 10 = **16 块钱**) or **一斤半** (6 + 15 = **21 块钱**)!",
      },
    ],
  },

  {
    id: "vegetables-fruits-m3",
    title: "Paper 3 · IGCSE Listening/Reading Traps & Cultural Context",
    questions: [
      {
        id: "vegetables-fruits-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "vegetables-vocab",
        question: "What ingredient is **豆腐** (*dòufu*)?",
        options: ["potato", "mushroom", "tofu / bean curd", "sweetcorn"],
        answerIndex: 2,
        hints: ["Made from soya beans (**豆**) and sounds right like its English loanword!"],
        explanation:
          "**豆腐** (*dòufu*) is **tofu / bean curd** (in fact, English 'tofu' comes via Japanese from Chinese **豆腐**!).",
      },
      {
        id: "vegetables-fruits-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "fruits-vocab",
        question: "What does **多汁** (*duōzhī*) mean when describing an orange (**橙子**)?",
        options: ["seedless", "expensive", "sour", "juicy"],
        answerIndex: 3,
        hints: ["**多** = lots of, **汁** (*zhī*, with water radical **氵**) = juice!"],
        explanation:
          "**多汁** (*duōzhī*, literally 'many-juices') means **juicy**.",
      },
      {
        id: "vegetables-fruits-m3-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "money-weights",
        question: "What question is a shopper asking when they point at mangoes and say **老板，芒果怎么卖？**",
        options: [
          "How are the mangoes sold / what is the price per unit?",
          "Where were these mangoes grown?",
          "Why are you selling mangoes today?",
          "Have all the mangoes sold out?",
        ],
        answerIndex: 0,
        hints: ["**怎么卖** literally asks 'how sold?' — prompting an answer like **八块钱一斤**!"],
        explanation:
          "**怎么卖？** (*zěnme mài?*) is the most natural market question for asking **both the price and the unit** (e.g. per jin, per kilo, or per box).",
      },
      {
        id: "vegetables-fruits-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fruits-vocab",
        question: "Read: **妹妹不喜欢吃柠檬，因为太酸了；她最喜欢吃熟了的香蕉和芒果，因为又香又甜。** Which fruits does the younger sister love most?",
        options: [
          "Lemons and green apples",
          "Ripe bananas and mangoes",
          "Watermelons and durians",
          "Strawberries and grapes",
        ],
        answerIndex: 1,
        hints: [
          "Skip what she dislikes (**柠檬** = lemon).",
          "Look after **她最喜欢吃…**: what does **熟了的香蕉和芒果** mean?",
        ],
        explanation:
          "**熟了的香蕉和芒果** means **ripe bananas and mangoes**, which she loves because they are both fragrant and sweet (**又香又甜**).",
      },
      {
        id: "vegetables-fruits-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "vegetables-vocab",
        question: "Which group contains **ONLY vegetables** (no fruits)?",
        options: [
          "西红柿 · 草莓 · 黄瓜 · 青菜",
          "土豆 · 菠萝 · 洋葱 · 白菜",
          "黄瓜 · 胡萝卜 · 洋葱 · 白菜",
          "蘑菇 · 桃子 · 茄子 · 辣椒",
        ],
        answerIndex: 2,
        hints: [
          "Spot the sneaky fruit hiding in three of the groups: **草莓** (strawberry), **菠萝** (pineapple), **桃子** (peach)!",
          "Verify all four items in the remaining list.",
        ],
        explanation:
          "**黄瓜** (cucumber), **胡萝卜** (carrot), **洋葱** (onion), and **白菜** (Chinese cabbage) are all culinary vegetables. The other lists sneak in **草莓** (strawberry), **菠萝** (pineapple), or **桃子** (peach).",
      },
      {
        id: "vegetables-fruits-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "money-weights",
        question: "How do you write **¥5.08** (*five yuan and eight cents — zero dimes!*) accurately in Mandarin?",
        options: [
          "五块八",
          "五元八角",
          "五十八分",
          "五块零八分 (or 五元零八分)",
        ],
        answerIndex: 3,
        hints: [
          "Remember **五块八** means **5.80**, NOT 5.08!",
          "When the **角/毛** (tenths) place is empty (0), you MUST say **零** (*líng*) and include **分**!",
        ],
        explanation:
          "Because the tenths (**角/毛**) column is zero, ¥5.08 must include **零** and end with **分**: **五块零八分** (spoken) or **五元零八分** (written). **五块八** is ¥5.80!",
      },
      {
        id: "vegetables-fruits-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bargaining-tai-le",
        question: "Choose the sentence that uses **比** (*bǐ*, comparison) **correctly** to compare fruit prices:",
        options: [
          "榴莲比香蕉贵得多。",
          "榴莲比香蕉很贵。",
          "榴莲很比香蕉贵。",
          "榴莲比香蕉太贵了。",
        ],
        answerIndex: 0,
        hints: [
          "Golden **比** rule: NEVER use **很** or **太** before the adjective in an **A 比 B + Adj** sentence!",
          "To say 'much more expensive', put **得多** *after* **贵**.",
        ],
        explanation:
          "**榴莲比香蕉贵得多。** ('Durians are much more expensive than bananas') is 100% grammatical. Degree adverbs like **很** and **太** are strictly forbidden before the adjective in **比** comparisons!",
      },
      {
        id: "vegetables-fruits-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bargaining-tai-le",
        question: "A stallholder says: **对不起，今天的草莓已经卖完了，明天早上再来买吧！** Why can't you buy strawberries right now?",
        options: [
          "The strawberries are too sour today.",
          "Today's strawberries have already sold out.",
          "The shop only accepts cash today.",
          "Strawberries are too expensive today.",
        ],
        answerIndex: 1,
        hints: [
          "Look at **已经卖完了** (*yǐjīng màiwán le*).",
          "**卖** (*mài*) = sell, **完** (*wán*) = finished!",
        ],
        explanation:
          "**已经卖完了** means **have already sold out**, so the seller invites you to come back tomorrow morning (**明天早上再来买吧**).",
      },
      {
        id: "vegetables-fruits-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-dialogue",
        question: "In the buyer's line **老板，再来两块豆腐吧！**, what does **再来…** mean?",
        options: [
          "Please come back to my house twice.",
          "I will return to the shop later.",
          "Please give me / I'll also take (two pieces of tofu)!",
          "Tofu arrived at the market again.",
        ],
        answerIndex: 2,
        hints: [
          "At a market stall or restaurant, **来 + Quantity + Item** is a lively way to order/request an item!",
          "**再** here means 'in addition / also'.",
        ],
        explanation:
          "At food stalls and restaurants, **来** acts as a brisk ordering verb ('bring / give me'), so **再来两块豆腐吧！** means **'I'll also take / please add two pieces of tofu!'**",
      },
      {
        id: "vegetables-fruits-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "vegetables-vocab",
        question: "Look at the radicals of **蔬, 菜, 苹, 草, 莓, 葡, 萄, 蘑, 菇**. Every single one shares **艹** at the top because **艹** is the semantic radical for:",
        options: [
          "water and juice",
          "metal coins and trade",
          "cooking over fire",
          "grass, herbs, and plants",
        ],
        answerIndex: 3,
        hints: [
          "Think of **草** (*cǎo*, grass) — **艹** is its compressed top-radical form!",
          "Notice that every character in the list names a berry, vine, mushroom, or leafy vegetable.",
        ],
        explanation:
          "**艹** (*cǎozìtóu*, 'grass-character top') is the semantic radical for **grass, herbs, berries, vines, and plants**, appearing across dozens of fruit and vegetable characters.",
      },
      {
        id: "vegetables-fruits-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "money-weights",
        question: "Compare **新币** (*Xīnbì*) and **人民币** (*Rénmínbì*). Where is each currency used?",
        options: [
          "新币 is Singapore dollars (SGD); 人民币 is Chinese yuan (RMB).",
          "新币 is brand-new coins; 人民币 is old banknotes.",
          "Both are used only in Beijing.",
          "新币 is Malaysian ringgit; 人民币 is Hong Kong dollars.",
        ],
        answerIndex: 0,
        hints: [
          "**新** stands for **新加坡** (Singapore)!",
          "**人民币** literally means 'People's Currency', the official currency of China.",
        ],
        explanation:
          "**新币** (*Xīnbì*, short for 新加坡元) is the **Singapore dollar (SGD)**, while **人民币** (*Rénmínbì*, 'People's Currency') is **China's currency (RMB)**.",
      },
      {
        id: "vegetables-fruits-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "market-dialogue",
        question: "Read this dialogue at a neighbourhood **巴刹**:\n- 阿姨：**小妹妹，今天想买什么？西瓜两块钱一斤，很甜！**\n- 小丽：**阿姨，这个西瓜多重？**\n- 阿姨：**正好六斤半！**\n- 小丽：**好，我要这个西瓜，再来两斤三块五一斤的青菜。**\nHow much is Xiaoli's **entire bill** before any bargaining?",
        options: [
          "16.50 块",
          "20 块",
          "13 块",
          "23.50 块",
        ],
        answerIndex: 1,
        hints: [
          "Watermelon: **六斤半** (6.5 jin) × **两块** (2.00/jin) = ?",
          "Greens: **两斤** (2 jin) × **三块五** (3.50/jin) = ? Add both items!",
        ],
        explanation:
          "Watermelon: 6.5 斤 × 2 = **13 块**. Greens: 2 斤 × 3.50 = **7 块**. Total (**一共**) = 13 + 7 = **20 块** (**二十块钱**).",
      },
      {
        id: "vegetables-fruits-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "bargaining-tai-le",
        question: "Two supermarkets sell the exact same box of cherries (original price **¥60**):\n- **超市甲 (Supermarket A)**: **打八折** (*dǎ bā zhé*)\n- **超市乙 (Supermarket B)**: **买两盒减三十块** (*buy 2 boxes, get ¥30 off total*)\nIf you need **2 boxes** of cherries, which shop is cheaper and by how much?",
        options: [
          "Supermarket A is cheaper by ¥6.",
          "Both supermarkets cost the exact same (¥96).",
          "Supermarket B is cheaper by ¥6 (¥90 vs ¥96).",
          "Supermarket A is cheaper by ¥66.",
        ],
        answerIndex: 2,
        hints: [
          "Supermarket A (**打八折** = pay 80%): 2 boxes = 2 × 60 × 0.8 = ?",
          "Supermarket B: 2 × 60 − 30 = ? Compare the two totals!",
        ],
        explanation:
          "At Supermarket A (**打八折**), one box is 60 × 0.8 = ¥48, so 2 boxes cost **¥96**. At Supermarket B, 2 boxes cost 120 − 30 = **¥90**. Therefore **Supermarket B is cheaper by ¥6**!",
      },
      {
        id: "vegetables-fruits-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "vegetables-vocab",
        question: "Compare these two sentences with **多** and **吃**:\n1. **妈妈让我多吃蔬菜。**\n2. **昨天晚上我吃多了，肚子有点儿疼！**\nWhy does moving **多** from before **吃** to after **吃** change the meaning completely?",
        options: [
          "多吃 is past tense; 吃多 is future tense.",
          "They mean the exact same thing.",
          "多吃 is only for fruit; 吃多 is only for meat.",
          "Pre-verbal 多吃 advises 'eat more / plenty of' as a healthy habit, whereas post-verbal resultative 吃多了 means 'overate / ate too much'!",
        ],
        answerIndex: 3,
        hints: [
          "Look at the consequence in Sentence 2: **肚子有点儿疼** ('my tummy hurts a bit')!",
          "Pre-verbal modifier = intended manner/habit; post-verbal complement = unintended excess result.",
        ],
        explanation:
          "**多吃蔬菜** ('eat plenty of vegetables') places **多** before the verb as positive advice. Putting **多** *after* the verb (**吃多了**) turns it into a resultative complement meaning **'ate too much / overate'**!",
      },
      {
        id: "vegetables-fruits-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "fruits-vocab",
        question: "Read this Singapore cultural note:\n**在新加坡，人们把榴莲叫做“水果之王”，把山竹叫做“水果之后”。老一辈的人常说，吃太多榴莲容易“上火”（嗓子疼），所以吃完榴莲以后应该吃几个山竹！**\nWhy do older Singaporeans recommend eating mangosteens (**山竹**) after durian (**榴莲**)?",
        options: [
          "Because eating too much durian can make you 'heaty' (sore throat), and cooling mangosteens balance it out.",
          "Because mangosteens are much more expensive than durians.",
          "Because durians are sour and need sweet mangosteens.",
          "Because you are allowed to eat durians on the MRT if you bring mangosteens.",
        ],
        answerIndex: 0,
        hints: [
          "Look at **吃太多榴莲容易“上火”（嗓子疼），所以吃完榴莲以后应该吃几个山竹**.",
          "Recall from Illness vocab that **嗓子疼** means 'sore throat'!",
        ],
        explanation:
          "In traditional Chinese & Southeast Asian food wisdom, rich durian is 'heaty' (**上火**, causing **嗓子疼** sore throat if you eat too much), so people eat cooling 'Queen of Fruits' mangosteens (**山竹**) afterwards to restore balance!",
      },
      {
        id: "vegetables-fruits-m3-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "fruits-vocab",
        question: "The character **甜** (*tián*, sweet) combines two vivid semantic components side by side. What are they?",
        options: [
          "水 (water) + 果 (fruit)",
          "舌 (tongue) + 甘 (sweet)",
          "木 (tree) + 口 (mouth)",
          "鱼 (fish) + 羊 (lamb)",
        ],
        answerIndex: 1,
        hints: ["Picture tasting something sweet (**甘**) right on your tongue (**舌**)!"],
        explanation:
          "**甜** (*tián*) combines **舌** (*shé*, tongue) + **甘** (*gān*, sweet) — literally sweetness on the tongue! A frequent trap is mixing it up with **鲜** (*xiān*, fresh), which combines **鱼** (fish) + **羊** (lamb).",
      },
      {
        id: "vegetables-fruits-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "vegetables-vocab",
        question: "On Singapore supermarket labels, you often see **马铃薯** (*mǎlíngshǔ*) alongside or instead of textbook **土豆** (*tǔdòu*). Which vegetable is **马铃薯**?",
        options: [
          "sweetcorn",
          "carrot",
          "onion",
          "potato",
        ],
        answerIndex: 3,
        hints: [
          "Just like **番茄 = 西红柿** ('tomato'), this is a Singapore vs Northern China synonym pair!",
          "Recall what **土豆** ('earth-bean') means.",
        ],
        explanation:
          "Both **马铃薯** (*mǎlíngshǔ*, common on Singapore packaging) and **土豆** (*tǔdòu*, Northern Mandarin) mean **potato**. Knowing regional pairs prevents students from mistaking **马铃薯** for an unfamiliar vegetable like sweetcorn (**玉米**) or onion (**洋葱**).",
      },
      {
        id: "vegetables-fruits-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "money-weights",
        question: "Which Mandarin phrase accurately translates *'two bags of potatoes and two punnets of strawberries'*?",
        options: [
          "二袋土豆和二盒草莓",
          "两袋土豆和两盒草莓",
          "两袋土豆和二盒草莓",
          "二个土豆和两个草莓",
        ],
        answerIndex: 1,
        hints: [
          "Before any measure word or container classifier (**袋** bag, **盒** punnet), should '2' be **两** or **二**?",
          "Check BOTH items in the phrase so you don't slip back to **二** on the second one!",
        ],
        explanation:
          "**两袋土豆和两盒草莓** uses **两** (*liǎng*) directly before both container classifiers **袋** (bag) and **盒** (punnet). Using **二** before classifiers (*二袋*, *二盒*) is a classic learner error, and using **个** loses the meaning of 'bags' and 'punnets'.",
      },
      {
        id: "vegetables-fruits-m3-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bargaining-tai-le",
        question: "Why does *这个西瓜有点儿便宜* sound unnatural to a native Mandarin speaker in everyday shopping?",
        options: [
          "Because 有点儿 before an adjective signals a mild complaint or unwanted shortcoming — and being cheap is normally desirable, not a complaint.",
          "Because 便宜 can never describe watermelons or fruit.",
          "Because 有点儿 is only allowed after an adjective, never before it.",
          "Because 便宜 is a verb rather than an adjective.",
        ],
        answerIndex: 0,
        hints: [
          "Think about what **有点儿贵** ('a bit too pricey') and **有点儿酸** ('a bit too sour') share in common.",
          "Would a shopper complain that a good watermelon is 'unfortunately a bit cheap'?",
        ],
        explanation:
          "**有点儿 + Adjective** carries an inbuilt complaining nuance ('slightly too … / falling short of what I want'), so it fits **有点儿贵** or **有点儿酸**, NOT desirable **便宜**. Students often treat **有点儿** as a neutral match for English 'a bit' and overlook this nuance.",
      },
      {
        id: "vegetables-fruits-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "market-dialogue",
        question: "Read this paragraph from a Year 8 student's essay:\n**虽然巴刹没有冷气，早上也有点儿热，但是那里的青菜和水果不但很新鲜，而且比超市便宜得多。所以我每个星期六早上都喜欢跟外婆一起去巴刹买菜。**\nWhich statement is **NOT** supported by the paragraph?",
        options: [
          "The wet market has no air-conditioning and feels a little warm in the morning.",
          "The writer believes the wet market's greens and fruit are both fresh and much cheaper than the supermarket's.",
          "The writer prefers shopping at the air-conditioned supermarket with Grandma on Saturdays.",
          "The writer enjoys going to the wet market with Grandma every Saturday morning.",
        ],
        answerIndex: 2,
        hints: [
          "Pay close attention to the **虽然…但是…** ('Although…, yet…') turn — which half states the writer's actual preference?",
          "Check the conclusion introduced by **所以** ('Therefore…').",
        ],
        explanation:
          "The conclusion (**所以我每个星期六早上都喜欢跟外婆一起去巴刹买菜**) clearly shows the writer prefers the **巴刹**, NOT the air-conditioned **超市**. A frequent reading trap is latching onto **没有冷气，有点儿热** inside the **虽然** clause and assuming the writer avoids the wet market.",
      },
    ],
  },

  {
    id: "vegetables-fruits-m4",
    title: "Paper 4 · Botanical Radicals, Produce Vocab & Healthy Diet",
    questions: [
      {
        id: "vegetables-fruits-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "fruits-vocab",
        question: "Look at the three fruit characters **橙** (*chéng*, orange), **桃** (*táo*, peach), and **榴** (*liú*, in durian). Which shared radical on the left tells you these fruits grow on woody trees?",
        options: [
          "艹 (grass / vine)",
          "氵 (water / juice)",
          "木 (tree / wood)",
          "贝 (cowrie shell)",
        ],
        answerIndex: 2,
        hints: ["Compare the left side of **橙, 桃, 榴** with the standalone character for 'tree / wood'."],
        explanation:
          "All three characters share the left-hand **木** (*mù*, tree/wood) radical because oranges, peaches, and durians grow on woody fruit trees. Students often confuse it with **艹**, which sits on top of herbaceous berries and vines like **草, 莓, 葡, 萄**.",
      },
      {
        id: "vegetables-fruits-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "fruits-vocab",
        question: "In Singapore Mandarin, pineapples used in Chinese New Year tarts are often called **黄梨** (*huánglí*). What is the standard textbook Mandarin noun for **pineapple**?",
        options: [
          "菠萝 (bōluó)",
          "木瓜 (mùguā)",
          "山竹 (shānzhú)",
          "柠檬 (níngméng)",
        ],
        answerIndex: 0,
        hints: ["Both characters wear the **艹** plant radical, and in Taiwan it is also called **凤梨** (*fènglí*)."],
        explanation:
          "**菠萝** (*bōluó*) is the standard Mandarin word for **pineapple** (also called **黄梨** in Singapore and **凤梨** in Taiwan). Learners often mix up tropical fruits like **木瓜** (papaya), **山竹** (mangosteen), and **柠檬** (lemon).",
      },
      {
        id: "vegetables-fruits-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "vegetables-vocab",
        question: "Which vegetable is literally named **'jade rice'** (**玉** *yù* + **米** *mǐ*) in Mandarin?",
        options: [
          "aubergine (茄子)",
          "garlic (大蒜)",
          "chilli pepper (辣椒)",
          "sweetcorn (玉米)",
        ],
        answerIndex: 3,
        hints: ["Picture gleaming kernels packed neatly on a cob like tiny grains of rice (**米**)!"],
        explanation:
          "**玉米** (*yùmǐ*, literally 'jade rice') means **sweetcorn / maize**. Confusing it with other vegetables like **茄子** (aubergine) or **大蒜** (garlic) happens when learners skip looking at the vivid clue **米** (rice grains).",
      },
      {
        id: "vegetables-fruits-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "fruits-vocab",
        question: "Which fruit name literally means **'tree-melon'** (**木** + **瓜**) because it hangs directly off a tropical tree trunk?",
        options: [
          "西瓜 (xīguā)",
          "木瓜 (mùguā)",
          "黄瓜 (huángguā)",
          "芒果 (mángguǒ)",
        ],
        answerIndex: 1,
        hints: ["Look for the character **木** (*mù*, tree) paired directly with **瓜** (*guā*, melon/gourd)."],
        explanation:
          "**木瓜** (*mùguā*, literally 'tree-melon') is **papaya**. Students frequently mix up Mandarin's three **瓜** produce words: **西瓜** ('western melon' = watermelon), **黄瓜** ('yellow melon' = cucumber), and **木瓜** ('tree melon' = papaya).",
      },
      {
        id: "vegetables-fruits-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "vegetables-vocab",
        question: "Why do Mandarin speakers often shout **茄子！** (*Qiézi!*, aubergine) instead of English *'Cheese!'* when posing for group photos?",
        options: [
          "Because 茄子 literally translates as 'big smile'.",
          "Because aubergines are a traditional symbol of birthdays.",
          "Because saying the rising syllable qié stretches your mouth into a wide, natural grin.",
          "Because 茄子 is a loanword from the English word 'camera'.",
        ],
        answerIndex: 2,
        hints: [
          "Try pronouncing *qié* aloud and notice what shape your lips make!",
          "Just like English 'Cheese!' has nothing to do with smiling literally, **茄子** works by mouth shape.",
        ],
        explanation:
          "Mandarin speakers shout **茄子！** (*Qiézi!*, aubergine/eggplant) for photos because the wide vowel in *qié* naturally stretches the lips into a smile. A common guess is that **茄子** literally means 'smile', when it is simply a playful phonetic trick.",
      },
      {
        id: "vegetables-fruits-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fruits-vocab",
        question: "Which fruit word is pronounced with a **neutral tone** on its second syllable in standard Mandarin?",
        options: [
          "苹果 (píngguǒ)",
          "葡萄 (pútao)",
          "草莓 (cǎoméi)",
          "榴莲 (liúlián)",
        ],
        answerIndex: 1,
        hints: [
          "Check the guide's fruit table: one fruit carries a special alert about its light second syllable!",
          "Notice that **苹果**, **草莓**, and **榴莲** all keep full tones on both syllables.",
        ],
        explanation:
          "**葡萄** (*pútao*, grape) takes a **neutral tone** on **萄** (*tao*). A frequent pronunciation slip is forcing a full 2nd tone (*pútáo*) or misremembering full-toned words like **草莓** (*cǎoméi*) as neutral.",
      },
      {
        id: "vegetables-fruits-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "vegetables-vocab",
        question: "Why is cucumber called **黄瓜** (*huángguā*, literally 'yellow melon') even though supermarket cucumbers are bright green?",
        options: [
          "Because Classical Chinese had no character for green.",
          "Because cucumbers were traditionally cooked only in yellow sauces.",
          "Because 黄 means 'crisp and crunchy' in vegetable names.",
          "Because if a cucumber stays on the vine until fully ripe with mature seeds, its skin turns golden yellow.",
        ],
        answerIndex: 3,
        hints: [
          "Think about *when* farmers harvest cucumbers for eating — ripe or unripe?",
          "What colour does a cucumber turn if left on the vine until full maturity?",
        ],
        explanation:
          "We pick and eat cucumbers unripe while tender and green, but left on the vine to ripen fully, a cucumber's skin turns **golden yellow** — hence **黄瓜** (*huángguā*, yellow melon). Learners often assume **黄** is an irregular colour label rather than a botanical fact.",
      },
      {
        id: "vegetables-fruits-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fruits-vocab",
        question: "Look at the adjective **熟** (*shú*) in **黄色的香蕉已经熟了，可以吃了。** What does **熟** mean here, and what radical sits at the bottom of the character?",
        options: [
          "ripe (ready to eat); the four-dot fire radical 灬",
          "sour (unripe); the three-drop water radical 氵",
          "fragrant; the plant top radical 艹",
          "expensive; the cowrie-shell radical 贝",
        ],
        answerIndex: 0,
        hints: [
          "Read the context: yellow bananas are **已经熟了**, so you **可以吃了** ('can eat them now')!",
          "Inspect the four little dots along the base of **熟** — the same fire radical seen in **热** (hot).",
        ],
        explanation:
          "**熟** (*shú*) means **ripe** (for fruit) or **cooked through** (for food), and carries the four-dot fire radical **灬** at the bottom. Students sometimes confuse it with **酸** (sour) or **香** (fragrant) when reading unfamiliar fruit descriptions.",
      },
      {
        id: "vegetables-fruits-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fruits-vocab",
        question: "Choose the **ONLY** natural Mandarin sentence for *'This bunch of purple grapes is not sour at all'*:",
        options: [
          "这串紫葡萄有点儿也不酸。",
          "这串紫葡萄一点儿也不酸。",
          "这串紫葡萄不酸一点儿也。",
          "这串紫葡萄是一点儿不酸。",
        ],
        answerIndex: 1,
        hints: [
          "Use the emphatic negation frame **一点儿也不 + Adjective** ('not … at all').",
          "Never replace **一点儿** with **有点儿**, and never insert **是** before **酸**!",
        ],
        explanation:
          "**这串紫葡萄一点儿也不酸。** follows the exact emphatic pattern **一点儿也不 + Adjective** ('not sour at all'). Swapping in **有点儿** (*有点儿也不酸*) or adding **是** (*是一点儿不酸*) are classic grammar errors.",
      },
      {
        id: "vegetables-fruits-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "vegetables-vocab",
        question: "Look at the prefixes in **胡萝卜** (*carrot*), **洋葱** (*onion*), and **番茄** (*tomato*). What historical story do **胡**, **洋**, and **番** share?",
        options: [
          "They label whether the plant grows underground or above ground.",
          "They mark which season each vegetable grows best in.",
          "They mark crops originally introduced to China via ancient Silk Road or overseas sea trade.",
          "They indicate that all three ingredients have a spicy flavour.",
        ],
        answerIndex: 2,
        hints: [
          "**胡** referred to Central/Western Asia along the Silk Road, while **洋** ('ocean') and **番** marked maritime trade imports.",
          "Contrast them with native colour names like **青菜** and **白菜**!",
        ],
        explanation:
          "Prefixes **胡** (Silk Road / Central Asia), **洋** (overseas/ocean), and **番** (foreign maritime trade) record how carrots, onions, and tomatoes entered China via trade routes — 'edible history'. Guessing flavour or soil depth misses this key etymological clue.",
      },
      {
        id: "vegetables-fruits-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "vegetables-vocab",
        question: "A student writes *豆腐和鸡蛋很营养* to say *'Tofu and eggs are very nutritious'*. Why is this ungrammatical, and how should it be fixed?",
        options: [
          "营养 ('nutrition') is a noun, so you must add 有: 豆腐和鸡蛋很有营养。",
          "营养 is a verb, so it requires 了: 豆腐和鸡蛋营养了。",
          "豆腐 and 鸡蛋 cannot be joined with 和.",
          "很 must stand after 营养: 豆腐和鸡蛋营养很。",
        ],
        answerIndex: 0,
        hints: [
          "What part of speech is **营养** (*yíngyǎng*, 'nutrition') in Mandarin?",
          "Think literally: to be 'very nutritious' in Mandarin is to '**have** lots of nutrition'!",
        ],
        explanation:
          "Because **营养** (*yíngyǎng*, nutrition) is a **noun**, Mandarin expresses 'very nutritious' as **很有营养** ('literally: have much nutrition'). Dropping **有** (*很营养*) is a direct English translation trap.",
      },
      {
        id: "vegetables-fruits-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fruits-vocab",
        question: "Which single measure word accurately fills **BOTH** blanks in this sentence?\n**天热的时候，我喜欢吃一___冰西瓜，晚上妈妈还买了一___豆腐做麻婆豆腐。**",
        options: [
          "串 (chuàn)",
          "根 (gēn)",
          "颗 (kē)",
          "块 (kuài)",
        ],
        answerIndex: 3,
        hints: [
          "Think of a chunky **slice** of watermelon and a square **block** of tofu!",
          "This versatile classifier also pulls double duty as spoken yuan/dollars.",
        ],
        explanation:
          "**块** (*kuài*) fits both **一块冰西瓜** (a slice of chilled watermelon) and **一块豆腐** (a block of tofu). Choosing **根** (long thin sticks like bananas/cucumbers) or **颗** (tiny berries) mismatches the chunky shape.",
      },
      {
        id: "vegetables-fruits-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fruits-vocab",
        question: "Which sentence uses **又…又…** (*both … and …*) **accurately** to describe strawberries?",
        options: [
          "这些草莓又是红又是甜。",
          "这些草莓又甜又贵。",
          "这些草莓又红又甜。",
          "这些草莓很又红又甜。",
        ],
        answerIndex: 2,
        hints: [
          "**又…又…** pairs two compatible positive (or two negative) adjectives — NEVER mix a positive trait with a negative complaint!",
          "Watch out for forbidden **是** or **很** sneaking into **又…又…**.",
        ],
        explanation:
          "**这些草莓又红又甜。** pairs two positive adjectives cleanly without **是** or **很**. Mixing positive **甜** with negative **贵** (*又甜又贵* — which needs **虽然…但是…** instead) or inserting **是 / 很** are classic IGCSE grammar slips.",
      },
      {
        id: "vegetables-fruits-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "vegetables-vocab",
        question: "Which pair of ingredients **BOTH** carry a **neutral tone** on their second syllable?",
        options: [
          "蘑菇 (mógu) and 豆腐 (dòufu)",
          "土豆 (tǔdòu) and 青菜 (qīngcài)",
          "白菜 (báicài) and 黄瓜 (huángguā)",
          "洋葱 (yángcōng) and 辣椒 (làjiāo)",
        ],
        answerIndex: 0,
        hints: [
          "Say each word aloud carefully and check which endings drop softly without a tone mark.",
          "Check **蘑菇** (*mógu*) and **豆腐** (*dòufu*) against full-toned words like **土豆** (*tǔdòu*).",
        ],
        explanation:
          "Both **蘑菇** (*mógu*, mushroom) and **豆腐** (*dòufu*, tofu) take a neutral second syllable. Learners frequently pronounce **腐** as 3rd tone (*dòufǔ*) or wrongly treat full-toned **土豆** (*tǔdòu*) and **黄瓜** (*huángguā*) as neutral.",
      },
      {
        id: "vegetables-fruits-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fruits-vocab",
        question: "Choose the right measure word for **'kinds / varieties'** in **这家水果店有很多___热带水果** (*This fruit shop has many kinds of tropical fruit*):",
        options: [
          "袋 (dài)",
          "种 (zhǒng)",
          "斤 (jīn)",
          "颗 (kē)",
        ],
        answerIndex: 1,
        hints: [
          "You are counting *types / varieties* of tropical fruit, not bags, weight, or single berries.",
          "Think of the measure word pronounced *zhǒng*.",
        ],
        explanation:
          "**种** (*zhǒng*) is the classifier for **kind / type / variety** (**很多种热带水果**). Picking container **袋** (bag) or weight unit **斤** (500 g) changes the meaning completely.",
      },
      {
        id: "vegetables-fruits-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "vegetables-vocab",
        question: "Read this short kitchen diary entry:\n**切洋葱的时候我的眼睛会流泪，可是放一点儿大蒜和辣椒炒青菜的时候，厨房里非常香！**\nWhich statement matches the diary entry accurately?",
        options: [
          "Chopping garlic makes the writer's eyes water.",
          "The writer dislikes stir-fried greens because they are too spicy.",
          "The writer refuses to cook with onions, garlic, or chilli.",
          "Chopping onions makes the writer's eyes water, while stir-frying greens with a little garlic and chilli makes the kitchen smell very fragrant.",
        ],
        answerIndex: 3,
        hints: [
          "Match each ingredient carefully: **洋葱** = onion, **大蒜** = garlic, **辣椒** = chilli pepper, **青菜** = greens.",
          "Notice the positive turn after **可是**: **厨房里非常香！** ('the kitchen smells super fragrant!').",
        ],
        explanation:
          "**切洋葱** (chopping onions) causes watering eyes (**眼睛会流泪**), while stir-frying greens with a little **大蒜** (garlic) and **辣椒** (chilli) fills the kitchen with a wonderful aroma (**非常香**). A common trap is mixing up **洋葱** and **大蒜**, or assuming **辣椒** means the writer dislikes the dish.",
      },
      {
        id: "vegetables-fruits-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "fruits-vocab",
        question: "Compare **一根香蕉** vs **一串香蕉**, and **一颗草莓** vs **一盒草莓**. What exact distinction do these classifier pairs show?",
        options: [
          "根 and 颗 count a single individual piece (one banana / one berry), whereas 串 and 盒 count a whole bunch or punnet.",
          "根 and 颗 are formal written classifiers, whereas 串 and 盒 are spoken only.",
          "根 and 颗 are used only in Beijing, whereas 串 and 盒 are used only in Singapore.",
          "根 and 颗 measure weight in grams, whereas 串 and 盒 measure price.",
        ],
        answerIndex: 0,
        hints: [
          "Picture holding ONE single banana (**一根香蕉**) vs buying a whole cluster (**一串香蕉**).",
          "Now picture eating ONE single strawberry (**一颗草莓**) vs buying a whole box (**一盒草莓**)!",
        ],
        explanation:
          "**根** (single long stick-like banana) and **颗** (single tiny berry) count **one individual piece**, while **串** (bunch) and **盒** (punnet/box) count a **group or container**. Learners sometimes confuse classifier pairs with formal/spoken splits like **元/块**.",
      },
      {
        id: "vegetables-fruits-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "vegetables-vocab",
        question: "Read this school-doctor notice:\n**医生说：“橙子有很多维生素，胡萝卜和青菜也很有营养。同学们每天都应该多吃蔬菜和水果，少吃糖，少喝可乐，这样身体才健康。”**\nWhich statement is **NOT** mentioned in the doctor's notice?",
        options: [
          "Oranges contain plenty of vitamins.",
          "Carrots and greens are very nutritious.",
          "Students should drink warm pear water whenever they have a sore throat.",
          "Students should eat more veg and fruit, eat less sugar, and drink less cola to stay healthy.",
        ],
        answerIndex: 2,
        hints: [
          "Check every single noun in the Chinese quote: **橙子, 维生素, 胡萝卜, 青菜, 蔬菜, 水果, 糖, 可乐**.",
          "One option states a true cultural fact from the vocab list that NEVER appears in this notice!",
        ],
        explanation:
          "Although drinking warm pear water (**热梨水**) for a sore throat is a real tip in the vocab notes, the doctor's notice NEVER mentions pears or sore throats! In IGCSE Reading, importing true outside facts not stated in the passage is a classic trap.",
      },
      {
        id: "vegetables-fruits-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "fruits-vocab",
        question: "Read this family fruit-tasting note:\n**爸爸很喜欢吃榴莲，觉得它又香又甜；可是妹妹觉得榴莲的味道太重了，一块也不想吃，她只喜欢吃酸酸甜甜的山竹。**\nWhy does the younger sister refuse to eat durian?",
        options: [
          "Because she finds durian far too sour.",
          "Because she thinks durian is too expensive in Singapore.",
          "Because she ate too much durian yesterday and got a sore throat.",
          "Because she thinks durian's smell/flavour is too strong, and she only wants sweet-and-tangy mangosteens.",
        ],
        answerIndex: 3,
        hints: [
          "Look closely at **妹妹觉得榴莲的味道太重了** (*wèidào tài zhòng le*).",
          "What does **酸酸甜甜的山竹** describe at the end?",
        ],
        explanation:
          "**味道太重了** means the **smell/flavour is too strong**, so the sister won't touch even one piece (**一块也不想吃**) and sticks to sweet-and-tangy mangosteens (**酸酸甜甜的山竹**). Students often confuse **味道太重** with **太酸了** ('too sour') or assume a sore-throat story that isn't in the text.",
      },
      {
        id: "vegetables-fruits-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "vegetables-vocab",
        question: "Four Year 8 students wrote sentences about healthy eating and cooking. Which **ONE** is 100% grammatical and idiomatic?",
        options: [
          "冬天喝热白菜豆腐汤是很暖和，而且很营养。",
          "每天多吃胡萝卜和青菜，少吃糖，对身体很好。",
          "妈妈买了二根黄瓜和一盒草莓，我们吃多了健康蔬菜。",
          "哥哥很喜欢吃番茄酱，但是他应该吃多西红柿和黄瓜。",
        ],
        answerIndex: 1,
        hints: [
          "Check each sentence for four classic traps: **是** before an adjective, missing **有** before **营养**, **二** before a classifier, and **吃多** instead of **多吃**!",
          "Only one sentence avoids ALL four errors.",
        ],
        explanation:
          "**每天多吃胡萝卜和青菜，少吃糖，对身体很好。** uses pre-verbal **多吃 / 少吃** and **对身体很好** flawlessly. The other sentences fall into classic traps: *是很暖和 + 很营养* (inserts **是** and drops **有**), *二根 + 吃多了* (uses **二** before **根** and post-verbal **吃多了** = 'overate'), and *吃多* (English word order).",
      },
    ],
  },

  {
    id: "vegetables-fruits-m5",
    title: "Paper 5 · Weights, Money Shorthand, 两 vs 二 & Discounts",
    questions: [
      {
        id: "vegetables-fruits-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "money-weights",
        question: "Supermarket price tags use formal **元** (*yuán*) and **角** (*jiǎo*). What are their direct **spoken** counterparts in everyday Mandarin?",
        options: [
          "斤 (jīn) and 公斤 (gōngjīn)",
          "块 (kuài) and 毛 (máo)",
          "分 (fēn) and 钱 (qián)",
          "折 (zhé) and 块 (kuài)",
        ],
        answerIndex: 1,
        hints: ["Think of how a stallholder says **三元五角** out loud at a market stall!"],
        explanation:
          "Written **元** and **角** correspond directly to spoken **块** (*kuài*) and **毛** (*máo*), so written **三元五角** becomes spoken **三块五毛** (or **三块五**). Learners sometimes confuse currency units with weight units (**斤 / 公斤**) or discount character **折**.",
      },
      {
        id: "vegetables-fruits-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "money-weights",
        question: "In Chinese currency, how many **角** (*jiǎo*) equal **1 元** (*yuán*), and how many **分** (*fēn*) equal **1 元**?",
        options: [
          "100 角 and 10 分",
          "5 角 and 50 分",
          "2 角 and 20 分",
          "10 角 and 100 分",
        ],
        answerIndex: 3,
        hints: ["**角/毛** is the tenths place (0.10 yuan), and **分** is the hundredths/cent place (0.01 yuan)!"],
        explanation:
          "**1 元 = 10 角 = 100 分** (just like 1 dollar = 10 dimes = 100 cents). Reversing tenths (**角**) and hundredths (**分**) is a common early slip when converting written prices to decimals.",
      },
      {
        id: "vegetables-fruits-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "money-weights",
        question: "How many grams are in **三斤** (*sān jīn*) according to standard Chinese market weights (given 1 斤 = 500 g)?",
        options: [
          "1,500 g (1.5 kg)",
          "3,000 g (3 kg)",
          "750 g (0.75 kg)",
          "300 g (0.3 kg)",
        ],
        answerIndex: 0,
        hints: ["Multiply 3 × 500 g — remember **1 斤** is HALF a kilogram, not a whole kilogram!"],
        explanation:
          "Because **1 斤 = 500 g**, **三斤** = 3 × 500 g = **1,500 g (1.5 kg)**. Treating **斤** as 1 kg leads straight to the **3,000 g** trap!",
      },
      {
        id: "vegetables-fruits-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "money-weights",
        question: "A stall sign reads **苹果：7.20元 / 斤**. How does the seller announce **7.20** aloud in natural three-character **spoken shorthand**?",
        options: [
          "七块零二分",
          "七元两角",
          "七块二",
          "七块二钱",
        ],
        answerIndex: 2,
        hints: ["Use spoken **块**, drop **毛** at the end, and check whether **钱** is allowed when **毛** is dropped!"],
        explanation:
          "In everyday speech, **7.20** (**七元两角 / 七块两毛**) shortens naturally to **七块二** (with bare numeral **二** because **毛** is dropped). Saying *七块二钱* breaks the rule forbidding **钱** after a dropped **毛**, while **七块零二分** means 7.02!",
      },
      {
        id: "vegetables-fruits-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "money-weights",
        question: "Which weight equals **半公斤** (*bàn gōngjīn*, half a kilogram)?",
        options: [
          "一斤 (500 g)",
          "半斤 (250 g)",
          "两斤 (1,000 g)",
          "一斤半 (750 g)",
        ],
        answerIndex: 0,
        hints: [
          "First convert **1 公斤** into grams: **1,000 g** (= **2 斤**).",
          "Now take **半** (half) of 1,000 g — how many **斤** is 500 g?",
        ],
        explanation:
          "Since **1 公斤 = 1,000 g = 2 斤**, half a kilogram (**半公斤**) equals **500 g = 一斤**! A classic listening trap is hearing **半** in **半公斤** and jumping blindly to **半斤** (which is only 250 g).",
      },
      {
        id: "vegetables-fruits-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "money-weights",
        question: "Compare **四块八** (*sì kuài bā*) and **四块零八分** (*sì kuài líng bā fēn*). What exact decimal prices do they represent?",
        options: [
          "四块八 = 4.08; 四块零八分 = 4.80",
          "Both represent 4.80",
          "四块八 = 4.80; 四块零八分 = 40.80",
          "四块八 = 4.80; 四块零八分 = 4.08",
        ],
        answerIndex: 3,
        hints: [
          "When **毛** is omitted after **块**, the trailing digit ALWAYS fills the tenths (**毛**) column!",
          "When the tenths column is zero, Mandarin inserts **零** (*líng*) and specifies **分** (cents).",
        ],
        explanation:
          "**四块八** is shorthand for **四块八毛 = 4.80**, whereas **四块零八分** fills the zero tenths place with **零** to give **4.08**. Reversing 4.80 and 4.08 is one of the highest-frequency IGCSE listening traps.",
      },
      {
        id: "vegetables-fruits-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "money-weights",
        question: "How do you say **3.5 jin** (1,750 g) of potatoes accurately in Mandarin?",
        options: [
          "半三斤土豆",
          "三斤半土豆",
          "三半斤土豆",
          "半斤三土豆",
        ],
        answerIndex: 1,
        hints: [
          "Remember the **半** (*bàn*) position rule: 0.5 jin is **半斤**, while 1.5 jin is **一斤半**!",
          "When adding half to any whole number ≥ 1, **半** MUST stand *after* the measure word **斤**.",
        ],
        explanation:
          "For any quantity greater than 1, **半** follows the measure word: **三斤半土豆** (3.5 jin of potatoes). Writing *三半斤* copies English 'three-and-a-half jin' word order and is ungrammatical.",
      },
      {
        id: "vegetables-fruits-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "money-weights",
        question: "Which sentence follows **EVERY** rule for **两** (*liǎng*) vs **二** (*èr*) in weights and Chinese money?",
        options: [
          "我买二斤苹果，一共十二块两毛，给了两十块钱。",
          "我买两斤苹果，一共十两块二，给了二十块钱。",
          "我买两斤苹果，一共十二块二，给了二十块钱。",
          "我买两斤苹果，一共十二块两，给了二十块钱。",
        ],
        answerIndex: 2,
        hints: [
          "Check three slots: before **斤** (**两斤**), inside teens/tens (**十二**, **二十**), and at the bare trailing end when **毛** is dropped (**十二块二**)!",
          "Remember **两** can NEVER appear inside **十二** or **二十**, nor as a bare trailing digit without **毛**.",
        ],
        explanation:
          "**我买两斤苹果，一共十二块二，给了二十块钱。** uses **两** before measure word **斤**, keeps **二** inside **十二** and **二十**, and uses bare numeral **二** after dropped **毛** (**十二块二** = 12.20). Writing *二斤*, *十两块*, *两十块*, or *十二块两* breaks the **两/二** rules.",
      },
      {
        id: "vegetables-fruits-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "money-weights",
        question: "At a Singapore fruit stall, a sign reads **一块西瓜三块半** (*yí kuài xīguā sān kuài bàn*). What are the **two different roles** of **块** in this phrase?",
        options: [
          "Both 块 mean 'dollar / yuan'.",
          "The earlier 块 means 'kilogram'; the later 块 means 'ten cents'.",
          "The earlier 块 means 'dollar'; the later 块 means 'watermelon slice'.",
          "The earlier 块 is the classifier 'slice/piece' (for watermelon); the later 块 is spoken currency 'dollar/yuan' ($3.50).",
        ],
        answerIndex: 3,
        hints: [
          "Split the phrase into two chunks: **[一块西瓜]** (the item) + **[三块半]** (the price)!",
          "Recall how Singaporeans say **三块半** for $3.50 in everyday Mandarin.",
        ],
        explanation:
          "**块** (*kuài*) pulls double duty: **一块西瓜** means 'one slice of watermelon', and **三块半** means '$3.50 / ¥3.50'. Learners who forget the food-slice classifier often get confused seeing **块** twice in one price line.",
      },
      {
        id: "vegetables-fruits-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bargaining-tai-le",
        question: "A supermarket banner reads **本周进口葡萄打九折！** (*This week imported grapes are 打九折!*). What percentage **off** the original price is **打九折**?",
        options: [
          "10% off (you pay 90%)",
          "90% off (you pay 10%)",
          "9% off (you pay 91%)",
          "19% off (you pay 81%)",
        ],
        answerIndex: 0,
        hints: [
          "In Chinese discounts, the number before **折** (*zhé*) tells you the tenths you **PAY**!",
          "**打九折** = pay 9/10 (90%) → how much percent is taken OFF?",
        ],
        explanation:
          "**打九折** (*dǎ jiǔ zhé*) means you pay **90%** of the original price, which equals **10% off**. Reading **打九折** as '90% off' is the single biggest English-to-Chinese shopping trap!",
      },
      {
        id: "vegetables-fruits-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "money-weights",
        question: "A formal supermarket receipt prints **二十元零五分** (*èrshí yuán líng wǔ fēn*). What exact amount is this in figures?",
        options: [
          "20.50 元",
          "25.00 元",
          "20.05 元",
          "2.05 元",
        ],
        answerIndex: 2,
        hints: [
          "**二十元** = 20 yuan.",
          "**零五分** = zero dimes (**零**) + 5 cents (**五分**)!",
        ],
        explanation:
          "**二十元零五分** equals **20.05 元** (20 yuan, 0 jiao, 5 fen). Skipping **零** leads straight to the **20.50 元** trap (which would be **二十元五角**).",
      },
      {
        id: "vegetables-fruits-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bargaining-tai-le",
        question: "A gift box of organic tofu and mushrooms has an original price of **¥50**. During an evening clearance it is **打六折** (*dǎ liù zhé*). How much do you **pay**?",
        options: [
          "¥20",
          "¥30",
          "¥44",
          "¥36",
        ],
        answerIndex: 1,
        hints: [
          "**打六折** means multiply the original price by **0.6** (you pay 60%!).",
          "Calculate 50 × 0.6 — make sure you report what you PAY, not what you save!",
        ],
        explanation:
          "At **打六折** (pay 60% = 40% off), you pay 50 × 0.6 = **¥30**. Choosing **¥20** gives the amount saved (40%) instead of the sale price, and choosing **¥44** mistakenly subtracts ¥6 from ¥50.",
      },
      {
        id: "vegetables-fruits-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "money-weights",
        question: "Which sentence uses **买** (*mǎi*, to buy) and **卖** (*mài*, to sell) accurately in both clauses?",
        options: [
          "老板在巴刹卖新鲜的青菜，奶奶每天去那里买菜。",
          "老板在巴刹买新鲜的青菜，奶奶每天去那里卖菜。",
          "奶奶问老板：“请问，这个西瓜怎么买？”",
          "老板说：“对不起，今天的草莓已经买完了！”",
        ],
        answerIndex: 0,
        hints: [
          "Remember the visual hook: **卖** (has **十** on top) = SELL; **买** (empty basket on top) = BUY!",
          "Check who is selling (**老板**) and who is buying (**奶奶**), plus idioms **怎么卖** and **卖完了**.",
        ],
        explanation:
          "The stallholder **卖** (*mài*, sells) fresh greens at the wet market and Grandma goes there to **买菜** (*mǎi cài*, buy groceries). Saying *怎么买* instead of **怎么卖** or *买完了* instead of **卖完了** ('sold out') is a classic lookalike-character error.",
      },
      {
        id: "vegetables-fruits-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "money-weights",
        question: "Examine these four attempts to express **8.50**: **八块五毛钱**, **八块五**, **八元五角**, and **八块五钱**. Which statement is accurate?",
        options: [
          "All four expressions are completely grammatical.",
          "Only 八元五角 and 八块五 are grammatical.",
          "Only 八元五角 is grammatical in standard Mandarin.",
          "Three are grammatical — only 八块五钱 is wrong because 毛 cannot be omitted when 钱 follows.",
        ],
        answerIndex: 3,
        hints: [
          "Formal written **八元五角**, full spoken **八块五毛钱**, and short spoken **八块五** are all valid!",
          "Check what happens when **毛** is dropped while **钱** is still attached at the end.",
        ],
        explanation:
          "**八元五角** (written), **八块五毛钱** (full spoken), and **八块五** (shorthand spoken) are all 100% grammatical. Only *八块五钱* is ungrammatical because you can drop **毛** ONLY at the very end of the price phrase when **钱** is also omitted.",
      },
      {
        id: "vegetables-fruits-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "money-weights",
        question: "A stallholder calls out **一斤半西红柿六块钱！** (*1.5 jin of tomatoes for 6 yuan!*). At this exact rate, how much does **1 公斤** (1 kg) of those tomatoes cost?",
        options: [
          "4 块钱",
          "9 块钱",
          "8 块钱",
          "12 块钱",
        ],
        answerIndex: 2,
        hints: [
          "First find the price of **1 斤**: divide 6 yuan by **1.5** (**一斤半**) = ?",
          "Then multiply the 1-jin price by **2** because **1 公斤 = 2 斤**!",
        ],
        explanation:
          "If **一斤半** (1.5 jin) costs 6 yuan, then 1 jin costs 6 ÷ 1.5 = **4 yuan**. Since **1 公斤 = 2 斤**, 1 kg costs 2 × 4 = **8 块钱**. Stopping at **4 块钱** forgets to double for 1 kg, while **12 块钱** wrongly doubles 6 yuan as if 6 yuan were per 1 jin!",
      },
      {
        id: "vegetables-fruits-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "bargaining-tai-le",
        question: "After a **打八折** (*dǎ bā zhé*) supermarket promotion, a punnet of strawberries sells for **S$12**. What was its **original price (原价)** before the discount?",
        options: [
          "S$14.40",
          "S$15.00",
          "S$20.00",
          "S$9.60",
        ],
        answerIndex: 1,
        hints: [
          "**打八折** means the sale price (S$12) equals **80%** (0.8) of the original price!",
          "Work backwards: Original × 0.8 = 12 → Original = 12 ÷ 0.8.",
        ],
        explanation:
          "Because **打八折** means paying 80% of the original price, `Original × 0.8 = 12`, so `Original = 12 ÷ 0.8 =` **S$15.00** (check: 15 × 0.8 = 12). Adding 20% to S$12 gives the classic reverse-percentage trap **S$14.40**, while multiplying 12 × 0.8 gives **S$9.60**!",
      },
      {
        id: "vegetables-fruits-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "money-weights",
        question: "At a morning market:\n- **白菜**：**两块二一斤**\n- **土豆**：**四块钱一公斤** *(watch the unit!)*\nUncle Li buys **两斤半白菜** and **一斤半土豆**. How much is his total bill (**一共多少钱**)?",
        options: [
          "11.50 元 (十一块五)",
          "10.50 元 (十块五)",
          "7.50 元 (七块五)",
          "8.50 元 (八块五)",
        ],
        answerIndex: 3,
        hints: [
          "Chinese cabbage: **两斤半** (2.5 jin) × **两块二** (2.20/jin) = 5.50 yuan.",
          "Potatoes: **四块钱一公斤** means **2.00 yuan per 斤**! Multiply 2.00 × **1.5 斤** (**一斤半**) = 3.00 yuan.",
        ],
        explanation:
          "Cabbage = 2.5 × 2.20 = **5.50 元**. Potatoes are 4.00 per **公斤** (= 2.00 per **斤**), so **一斤半** (1.5 jin) costs 1.5 × 2.00 = **3.00 元**. Total = 5.50 + 3.00 = **8.50 元 (八块五)**. Forgetting to halve the per-公斤 potato price gives 5.50 + 6.00 = **11.50 元**!",
      },
      {
        id: "vegetables-fruits-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "bargaining-tai-le",
        question: "A fruit gift basket has an original price of **¥100**.\n- **水果店甲 (Shop A)** marks it **打七五折** (*dǎ qīwǔ zhé*).\n- **水果店乙 (Shop B)** offers **减二十块** (¥20 off) plus an extra **两块钱** voucher.\nWhich shop is cheaper and by how much?",
        options: [
          "Shop A is cheaper by ¥3 (¥75 vs ¥78).",
          "Shop B is cheaper by ¥3 (¥75 vs ¥78).",
          "Shop A is cheaper by ¥53 (¥25 vs ¥78).",
          "Both shops cost the exact same (¥78).",
        ],
        answerIndex: 0,
        hints: [
          "Shop A (**打七五折** = pay 75%): 100 × 0.75 = ?",
          "Shop B: 100 − 20 − 2 = ? Compare the two final prices!",
        ],
        explanation:
          "Shop A charges 100 × 0.75 = **¥75**, whereas Shop B charges 100 − 20 − 2 = **¥78**. Thus **Shop A is cheaper by ¥3**. Students who misread **打七五折** as '75% off' compute ¥25 and fall for the **¥53** difference trap!",
      },
      {
        id: "vegetables-fruits-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "money-weights",
        question: "Compare two friends buying grapes at different stalls:\n- **小华**：买了 **两公斤** 葡萄，一共付了 **三十二块钱**。\n- **小丽**：买了 **一斤半** 葡萄，一共付了 **十三块五**。\nWhose grapes were **cheaper per 斤**, and by how much per 斤?",
        options: [
          "Xiaoli's were cheaper by ¥7 per 斤 (¥9 vs ¥16).",
          "Xiaohua's were cheaper by ¥1 per 斤 (¥8 vs ¥9).",
          "Xiaoli's were cheaper by ¥2.50 per 斤 (¥13.50 vs ¥16).",
          "Both paid the exact same unit price (¥8 per 斤).",
        ],
        answerIndex: 1,
        hints: [
          "Convert Xiaohua's **两公斤** into **斤** first: 2 kg = **4 斤**! Then divide 32 by 4.",
          "For Xiaoli, divide **十三块五** (13.50) by **一斤半** (1.5 jin) to get her per-斤 price.",
        ],
        explanation:
          "Xiaohua bought **两公斤** = **4 斤** for ¥32 → 32 ÷ 4 = **¥8 per 斤**. Xiaoli bought **一斤半** (1.5 jin) for ¥13.50 → 13.50 ÷ 1.5 = **¥9 per 斤**. So **Xiaohua's were cheaper by ¥1 per 斤**! Dividing ¥32 by 2 instead of 4 produces the classic **¥16 vs ¥9** trap.",
      },
      {
        id: "vegetables-fruits-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "money-weights",
        question: "Read this market budget puzzle:\n**小明的口袋里只有三十块钱。他想买一公斤七块五一斤的橙子，还有两盒八块钱一盒的草莓。**\nDoes Xiaoming have enough money (**够不够**)?",
        options: [
          "Yes — the total is ¥23.50, leaving ¥6.50 in change.",
          "Yes — the total comes to exactly ¥30.00.",
          "No — the total is ¥31.00, so he is ¥1 short.",
          "No — the total is ¥38.00, so he is ¥8 short.",
        ],
        answerIndex: 2,
        hints: [
          "Oranges: **一公斤** = **2 斤** × **七块五** (7.50/jin) = ?",
          "Strawberries: **两盒** × 8 = 16 yuan. Add both subtotals and compare with **三十块钱** (¥30)!",
        ],
        explanation:
          "Oranges cost 2 斤 × 7.50 = **¥15.00**, and 2 punnets of strawberries cost 2 × 8 = **¥16.00**, giving **¥31.00** altogether. With only ¥30, Xiaoming is **¥1 short**. Forgetting to double 7.50 for **一公斤** yields the tempting **¥23.50** trap!",
      },
    ],
  },

  {
    id: "vegetables-fruits-m6",
    title: "Paper 6 · Wet-Market Bargaining, Singapore 巴刹 & IGCSE Mastery",
    questions: [
      {
        id: "vegetables-fruits-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "bargaining-tai-le",
        question: "Look at the bottom component **贝** (*bèi*) inside **贵** (*guì*, expensive). What ancient form of currency does **贝** originally depict?",
        options: [
          "a pair of wooden weighing scales",
          "a sack of white rice",
          "a bronze coin with a square hole",
          "a rare cowrie sea shell used as money in ancient China",
        ],
        answerIndex: 3,
        hints: ["Think back 3,000 years to Shang-dynasty China — **贝** appears in **贵** (expensive), **财** (wealth), and **货** (goods)!"],
        explanation:
          "**贝** (*bèi*) depicts a **cowrie shell**, used as currency in ancient China — so anything costing lots of shells was **贵** (*guì*, expensive). Learners often confuse **贝** (shell) with **钅** (metal, found in **钱**).",
      },
      {
        id: "vegetables-fruits-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "market-dialogue",
        question: "In Mainland China, what is the everyday Mandarin equivalent to Singapore's **巴刹** (*bāshā*, traditional wet market)?",
        options: [
          "水果店 (shuǐguǒdiàn)",
          "菜市场 (càishìchǎng)",
          "超市 (chāoshì)",
          "饭馆 (fànguǎn)",
        ],
        answerIndex: 1,
        hints: ["Literally 'vegetable/grocery market' (**菜** + **市场**)!"],
        explanation:
          "**菜市场** (*càishìchǎng*) is Mainland China's standard term for a traditional wet/fresh-produce market, corresponding to Singapore's **巴刹** (*bāshā*). Students sometimes pick **超市** (supermarket) or **水果店** (fruit shop), which are different types of venues.",
      },
      {
        id: "vegetables-fruits-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "market-dialogue",
        question: "When greeting a stallholder politely at a wet market (**巴刹** or **菜市场**), which forms of address are most natural in Mandarin?",
        options: [
          "老师 (teacher) or 同学 (classmate)",
          "医生 (doctor) or 护士 (nurse)",
          "老板 (boss) or 阿姨 / 叔叔 (auntie / uncle), paired with 您",
          "服务员 (waiter) paired only with 你",
        ],
        answerIndex: 2,
        hints: ["Picture addressing a friendly stall owner in Tiong Bahru or Beijing with respectful **您** (*nín*)!"],
        explanation:
          "**老板** (*lǎobǎn*, boss/stallholder) and **阿姨 / 叔叔** (*āyí / shūshu*, auntie / uncle) paired with respectful **您** (*nín*) are the natural, polite market forms of address. Using restaurant-specific **服务员** (waiter) sounds out of place at a street produce stall.",
      },
      {
        id: "vegetables-fruits-m6-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "bargaining-tai-le",
        question: "In **找钱** (*zhǎo qián*, **'to give change'**), which sense of **找** is being used?",
        options: [
          "A separate sense, 'to make up a difference' (as in 找补): the seller hands back the balance owed.",
          "The everyday sense 'to look for': shoppers search for coins dropped beneath market stalls.",
          "A short form of 打折 (discount): the seller takes some money off the marked price.",
          "A polite word for 'to hide': supermarkets keep the change behind the price sign.",
        ],
        answerIndex: 0,
        hints: ["**找** (*zhǎo*) has two dictionary senses: 'to look for' and 'to make up a shortfall'. Which one fits handing money back?"],
        explanation:
          "Here **找** has a separate sense, 'to make up a difference / balance an account' (as in **找补** *zhǎobu*), so **找钱** means handing back the difference owed to the customer — a different sense from **找** 'to look for'. Forgetting this shopping meaning causes learners to misread **找您两块** as 'look for 2 yuan'!",
      },
      {
        id: "vegetables-fruits-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bargaining-tai-le",
        question: "Which common Mandarin word shares the **exact same character 便** as **便宜** (*piányi*, cheap), yet reads **便** differently as *biàn* (4th tone)?",
        options: [
          "苹果 (píngguǒ, apple)",
          "方便 (fāngbiàn, convenient)",
          "新鲜 (xīnxiān, fresh)",
          "健康 (jiànkāng, healthy)",
        ],
        answerIndex: 1,
        hints: [
          "Scan the four words for the character **便**!",
          "This word explains why IGCSE Speaking candidates accidentally mispronounce **便宜** as *biànyí*!",
        ],
        explanation:
          "**便** is a polyphone: it reads **biàn** in **方便** (*fāngbiàn*, convenient), but switches initial consonant AND tone to **pián** in **便宜** (*piányi*, cheap). Carrying *biàn* from **方便** over to **便宜** is one of the most frequent IGCSE Speaking pronunciation slips.",
      },
      {
        id: "vegetables-fruits-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bargaining-tai-le",
        question: "Look at this polished bargaining line from the guide: **您的草莓真新鲜！我买两盒，便宜一点儿吧！** What three smart elements does the shopper combine?",
        options: [
          "A complaint about sourness + a request for a receipt + cash payment",
          "A weight conversion to 公斤 + a comparison with a supermarket + farewell",
          "A warm compliment on freshness + a multi-item quantity + a softened bargaining request with 吧",
          "A refusal to buy + a question about tomorrow's stock + thanks",
        ],
        answerIndex: 2,
        hints: [
          "Break the line into its three clauses: **您的草莓真新鲜！** / **我买两盒** / **便宜一点儿吧！**.",
          "Notice how praising the fruit first makes the seller much happier to lower the price!",
        ],
        explanation:
          "The shopper pairs a warm compliment (**您的草莓真新鲜！**), a bulk-buy incentive (**我买两盒**), and a gentle bargaining request softened by **吧** (**便宜一点儿吧！**). Misreading **真新鲜** as a complaint misses the friendly politeness strategy.",
      },
      {
        id: "vegetables-fruits-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-dialogue",
        question: "Arrange these four checkout turns into the **ONLY** logical order:\n1. **一共十八块，找您两块！**\n2. **不要了，够了。一共多少钱？**\n3. **给您二十块钱。**\n4. **还要别的吗？**",
        options: [
          "4 → 2 → 3 → 1",
          "2 → 4 → 1 → 3",
          "4 → 3 → 2 → 1",
          "1 → 3 → 2 → 4",
        ],
        answerIndex: 0,
        hints: [
          "Which line does the seller ask right before wrapping up the order (**还要别的吗？**)?",
          "The buyer must hand over payment (**给您二十块钱**) BEFORE the seller hands back change (**找您两块**)!",
        ],
        explanation:
          "The natural checkout loop runs: Seller asks **还要别的吗？** (4) → Buyer replies **不要了，够了。一共多少钱？** (2) → Buyer pays **给您二十块钱** (3) → Seller gives total and change **一共十八块，找您两块！** (1). Putting **找您两块** before **给您二十块钱** reverses cause and effect!",
      },
      {
        id: "vegetables-fruits-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-dialogue",
        question: "How did the word **巴刹** (*bāshā*) enter Singapore and Malaysian Mandarin?",
        options: [
          "It was borrowed from Japanese department-store signs in the 1990s.",
          "It was invented in Beijing as an abbreviation for 蔬菜市场.",
          "It was adapted directly from the English word 'basket'.",
          "Early Hokkien, Teochew, and Cantonese settlers borrowed Malay pasar (itself originally from Persian bāzār, 'bazaar').",
        ],
        answerIndex: 3,
        hints: [
          "Say **巴刹** (*bāshā*) aloud — notice how closely it echoes Malay *pasar* (and English *bazaar*)!",
          "This etymology highlights Southeast Asia's historic Persian–Malay–Chinese trade crossroads.",
        ],
        explanation:
          "Early Hokkien, Teochew, and Cantonese speakers in Singapore and Malaysia borrowed Malay *pasar* (derived from Persian *bāzār*, 'bazaar') as **巴刹** (*bāshā*). Guessing English 'basket' or a Beijing abbreviation misses its multicultural origin.",
      },
      {
        id: "vegetables-fruits-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bargaining-tai-le",
        question: "A seller offers a friendly discount: **橙子六块钱一斤，三斤十八块，给您便宜两块，算十六块吧！** What does **算十六块吧** mean here?",
        options: [
          "Please count out sixteen oranges for me.",
          "Each single orange costs sixteen yuan.",
          "Let's call it / charge you 16 yuan (as the discounted total)!",
          "You still owe me sixteen yuan more.",
        ],
        answerIndex: 2,
        hints: [
          "Track the maths: 3 × 6 = **十八块** (18), minus **便宜两块** (2 yuan off) = **十六块** (16)!",
          "In market Mandarin, **算 + [Price] + 吧** is the seller's idiomatic way to seal a deal.",
        ],
        explanation:
          "In market bargaining, **算十六块吧！** means **'Let's call it / make it 16 yuan!'** (after knocking 2 yuan off 18 yuan). Translating **算** literally as 'count 16 oranges' ignores the price-calculation context.",
      },
      {
        id: "vegetables-fruits-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bargaining-tai-le",
        question: "Which sentence uses the paired connector **不但…而且…** (*not only … but also …*) accurately to praise a wet-market stall?",
        options: [
          "巴刹的草莓虽然新鲜，而且便宜。",
          "巴刹的草莓不但又大又新鲜，而且比超市便宜得多。",
          "虽然巴刹的草莓不但很甜，但是很便宜。",
          "巴刹的草莓不但很贵，而且很便宜。",
        ],
        answerIndex: 1,
        hints: [
          "Check that **不但** pairs strictly with **而且** (NOT **虽然…而且**!), and that both halves reinforce the same positive direction!",
          "Check the **比** comparison inside the second clause as well.",
        ],
        explanation:
          "**巴刹的草莓不但又大又新鲜，而且比超市便宜得多。** pairs **不但…而且…** cleanly to stack two positive points and uses **比…便宜得多** grammatically. Mixing **虽然** with **而且** or combining contradictory adjectives (*很贵 + 很便宜*) breaks connector logic.",
      },
      {
        id: "vegetables-fruits-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-dialogue",
        question: "In modern China (e.g. Beijing or Chengdu vegetable stalls), how do shoppers commonly pay exact prices like **八块六毛** (¥8.60) without needing loose **毛** coins?",
        options: [
          "Only with paper cheques signed at the stall.",
          "By trading other vegetables instead of money.",
          "Only with Singapore dollar bills.",
          "By scanning WeChat Pay (green) or Alipay (blue) QR codes on their smartphones.",
        ],
        answerIndex: 3,
        hints: [
          "Think of the colourful square codes hanging right beside the price cards at even tiny street stalls in China!",
          "This explains why **毛** coins are rarely seen in everyday Mainland markets today.",
        ],
        explanation:
          "Even tiny produce stalls in Beijing and Chengdu hang WeChat Pay (green) and Alipay (blue) QR codes so shoppers pay exact totals like **八块六毛** (¥8.60) in seconds without fumbling for small coins. Assuming small street markets are strictly cash-only misses modern Chinese daily life.",
      },
      {
        id: "vegetables-fruits-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bargaining-tai-le",
        question: "Only **ONE** of these four **比** (*bǐ*) comparison sentences contains a **grammar mistake**. Spot the broken sentence!",
        options: [
          "这个红色的苹果比那个绿色的很甜。",
          "巴刹的豆腐比超市的新鲜一点儿。",
          "今天的西瓜比昨天的便宜两块钱。",
          "山竹比柠檬甜得多。",
        ],
        answerIndex: 0,
        hints: [
          "Remember what is strictly FORBIDDEN directly before the adjective in an **A 比 B + Adj** comparison!",
          "Modifiers like **一点儿**, **两块钱**, and **得多** are all 100% legal *after* the adjective.",
        ],
        explanation:
          "**这个红色的苹果比那个绿色的很甜** is ungrammatical because degree adverb **很** is strictly forbidden before the adjective in a **比** comparison! Meanwhile, placing **一点儿** ('a bit more'), **两块钱** ('by 2 yuan'), or **得多** ('much more') *after* the adjective is completely idiomatic.",
      },
      {
        id: "vegetables-fruits-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-dialogue",
        question: "Why does the guide recommend saying **再来两根黄瓜吧！** instead of repeating **我要买…** on every single turn of a shopping dialogue?",
        options: [
          "Because 我要买 is ungrammatical after the first item.",
          "Because 来 acts as a brisk, idiomatic ordering verb ('I'll also take / please add…') at stalls and restaurants.",
          "Because 再来 asks the seller to give the cucumbers for free.",
          "Because 黄瓜 cannot follow the verb 买.",
        ],
        answerIndex: 1,
        hints: [
          "Notice how **来** literally means 'come', yet in shops and restaurants **再来 + Quantity + Item** has a special brisk meaning!",
          "Using varied verbs boosts IGCSE Speaking & Writing marks.",
        ],
        explanation:
          "In stalls and restaurants, **来** works as a lively ordering verb, so **再来两根黄瓜吧！** ('Let's add two cucumbers as well!') sounds far more authentic than repeating **我要买** every turn. Misreading **再来** as 'come back another day' or 'free gift' distorts the dialogue.",
      },
      {
        id: "vegetables-fruits-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bargaining-tai-le",
        question: "Compare these two buyer reactions at a fruit stall:\n1. **老板，这个西瓜太贵了！**\n2. **老板，这个西瓜有点儿贵。**\nHow do they differ in tone?",
        options: [
          "Sentence 1 is a polite compliment; Sentence 2 is rude.",
          "Sentence 1 means 'not expensive at all'; Sentence 2 means 'free'.",
          "Sentence 1 exclaims strongly 'Way too expensive!', whereas Sentence 2 voices a milder, softer complaint 'a bit pricey'.",
          "Sentence 1 is used only in supermarkets; Sentence 2 is used only in wet markets.",
        ],
        answerIndex: 2,
        hints: [
          "Compare the intensity of **太 + Adj + 了** ('too …!') vs **有点儿 + Adj** ('a little bit …').",
          "Both express dissatisfaction with the price, but at very different volumes!",
        ],
        explanation:
          "**太贵了！** is a strong exclamation ('Way too expensive!'), whereas **有点儿贵** is a gentle, mild complaint ('a bit pricey') that keeps bargaining friendly. Treating both as identical misses an important pragmatic nuance in IGCSE roleplays.",
      },
      {
        id: "vegetables-fruits-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-dialogue",
        question: "Choose the **ONLY** sentence that uses **虽然…但是…** (*although … yet …*) accurately to compare a supermarket (**超市**) and a wet market (**巴刹**):",
        options: [
          "虽然超市的水果比巴刹贵一点儿，但是那里有冷气，而且常常打折。",
          "虽然超市的水果比巴刹贵一点儿，而且那里有冷气。",
          "超市的水果比巴刹贵一点儿，虽然那里有冷气，但是常常打折。",
          "虽然超市有冷气，但是那里很舒服，也很方便。",
        ],
        answerIndex: 0,
        hints: [
          "Make sure **虽然** is paired with **但是** (NOT **而且** alone!) AND links two *contrasting* ideas (a drawback vs an advantage)!",
          "Check why linking 'has air-con' with 'is comfortable and convenient' does NOT form a contrast.",
        ],
        explanation:
          "**虽然超市的水果比巴刹贵一点儿，但是那里有冷气，而且常常打折。** cleanly contrasts a drawback (slightly pricier) with advantages (air-con and frequent discounts) using both halves of **虽然…但是…**. Omitting **但是** or linking two matching positives (*有冷气 + 很舒服*) misuses the concessive frame.",
      },
      {
        id: "vegetables-fruits-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "market-dialogue",
        question: "Read this 6-turn dialogue at Tiong Bahru **巴刹**:\n- 哥哥：**阿姨，请问葡萄怎么卖？**\n- 阿姨：**十六块钱一串，又甜又多汁！**\n- 哥哥：**十六块有点儿贵！我买两串，可以便宜一点儿吗？**\n- 阿姨：**好吧，两串算你二十八块！还要别的吗？**\n- 哥哥：**再来一公斤四块钱一斤的西红柿吧。一共多少钱？**\n- 阿姨：**一共……您给五十块，找您……**\nHow much change (**找多少钱**) should Auntie hand back to the older brother?",
        options: [
          "18 块",
          "10 块",
          "36 块",
          "14 块",
        ],
        answerIndex: 3,
        hints: [
          "Use the **bargained** price for 2 bunches of grapes: **二十八块** (28), NOT 2 × 16 = 32!",
          "Tomatoes: **一公斤** = **2 斤** × 4 块/斤 = **8 块**. Add 28 + 8 = **36 块**, then subtract from **50 块**!",
        ],
        explanation:
          "Bargained grapes (2 bunches) = **28 块**. Tomatoes (**一公斤** = 2 斤 × 4) = **8 块**. Total = 28 + 8 = **36 块**. Paying 50 块 yields 50 − 36 = **14 块** change (**找您十四块**). Watch the three classic traps: forgetting to double **一公斤** (**18 块**), ignoring the grape bargain (**10 块**), or writing the total bill (**36 块**) instead of the change!",
      },
      {
        id: "vegetables-fruits-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "bargaining-tai-le",
        question: "Read this late-afternoon market conversation carefully:\n- 妈妈：**老板，今天的草莓多少钱一盒？**\n- 老板：**原来十八块一盒，因为快收摊了（closing soon），今天打七五折！**\n- 妈妈：**太好了！我要两盒。**\n- 老板：**好！您给三十块，找您……**\nHow much change (**找多少钱**) does Mum receive?",
        options: [
          "21 块钱",
          "27 块钱",
          "3 块钱",
          "9 块钱",
        ],
        answerIndex: 2,
        hints: [
          "One punnet at **打七五折** (pay **75%**) = 18 × 0.75 = **13.50 块**!",
          "Multiply 13.50 × 2 punnets = **27 块**, then subtract from **三十块** (30) to find the change!",
        ],
        explanation:
          "Each punnet at **打七五折** costs 18 × 0.75 = **13.50 块**, so 2 punnets cost **27 块**. Handing over 30 块 leaves 30 − 27 = **3 块钱** change! Misreading **打七五折** as '75% off' (paying 4.50 each → 9 total → **21 块钱** change) or reporting the bill (**27 块钱**) are the two classic traps.",
      },
      {
        id: "vegetables-fruits-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "market-dialogue",
        question: "Read this IGCSE-style Sunday diary entry:\n**星期天早上七点，我跟爸爸去家附近的巴刹买东西。我们先买了一斤半白菜、两块豆腐和三斤土豆。接着我们去水果摊，爸爸想买榴莲，可是阿姨说今天的猫山王榴莲已经卖完了！最后我们买了一个十斤的大西瓜，两块钱一斤，阿姨便宜了两块。**\nHow much did they pay for the **watermelon**, and why didn't they buy **durian**?",
        options: [
          "20 块; because the durians were too expensive.",
          "18 块; because today's Mao Shan Wang durians had already sold out.",
          "18 块; because Dad thought the durian smelled too strong.",
          "22 块; because the fruit stall had already closed.",
        ],
        answerIndex: 1,
        hints: [
          "Check the durian clause: **今天的猫山王榴莲已经卖完了** — watch **卖** (*mài*, sell) + **完** (finished)!",
          "Watermelon: **十斤** (10 jin) × **两块** (2/jin) = 20, then apply **阿姨便宜了两块** (−2)!",
        ],
        explanation:
          "The 10-jin watermelon at 2 yuan/jin originally came to 20 yuan, and Auntie knocked 2 yuan off (**便宜了两块**), leaving **18 块**. They couldn't buy durian because today's Mao Shan Wang durians had **already sold out** (**已经卖完了**). Forgetting the 2-yuan discount (**20 块**) or misreading **卖完了** are classic comprehension traps.",
      },
      {
        id: "vegetables-fruits-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "bargaining-tai-le",
        question: "Translate this IGCSE Speaking roleplay line into 100% accurate Mandarin: *'These oranges are a bit sour, and too expensive! Boss, make them 2 yuan cheaper per jin, please!'*",
        options: [
          "这些橙子有点儿酸，而且太贵了！老板，一斤便宜两块钱吧！",
          "这些橙子一点儿酸，和太贵了！老板，一斤有点儿便宜两块吧！",
          "这些橙子是有点儿酸，太贵了！老板，二块钱便宜一点儿吧！",
          "这些橙子有点儿太酸，便宜二块一斤吧！",
        ],
        answerIndex: 0,
        hints: [
          "Check four grammar locks: **有点儿酸** (complaint BEFORE adj), **而且** (never clause-level **和**!), NO **是** before adjectives, and **两块** (NEVER *二块*)!",
          "Verify that the bargaining amount (**两块钱**) follows **便宜** cleanly: **一斤便宜两块钱吧！**.",
        ],
        explanation:
          "**这些橙子有点儿酸，而且太贵了！老板，一斤便宜两块钱吧！** nails every single rule: **有点儿** before **酸**, **而且** joining two adjective clauses, no **是**, and **两块钱** after **便宜**. The other options fall into classic traps: *一点儿酸*, clause-level *和*, *是有点儿酸*, and *二块*!",
      },
      {
        id: "vegetables-fruits-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "market-dialogue",
        question: "Read these contrasting shopping notes by two Singaporean sisters:\n- **姐姐**：**我喜欢去 FairPrice 超市买水果，因为不但有冷气很舒服，而且牌子上写着清楚的公斤价格，不用讲价，周末还常常打八折。**\n- **妹妹**：**虽然超市很方便，但是我更喜欢跟奶奶去巴刹。巴刹早上的青菜和芒果又新鲜又便宜，买得多的时候叔叔阿姨还会送我们两根葱或者便宜一两块！**\nWhich summary accurately captures **BOTH** sisters' views?",
        options: [
          "Both sisters avoid supermarkets because prices are never discounted.",
          "The older sister enjoys bargaining with stallholders, while the younger sister prefers fixed per-kg labels.",
          "Both sisters go to the wet market with Grandma every morning.",
          "The older sister likes supermarkets for air-con, clear per-kg price tags, no bargaining, and frequent 20% off sales; the younger sister prefers the wet market for fresh, cheap produce and friendly stallholders who give small extras or discounts.",
        ],
        answerIndex: 3,
        hints: [
          "Check **姐姐**'s four reasons: **冷气**, **清楚的公斤价格**, **不用讲价** ('no need to bargain'), and **打八折** (20% off).",
          "Contrast with **妹妹**'s **但是我更喜欢跟奶奶去巴刹**: **又新鲜又便宜** plus stallholders gifting spring onions (**送两根葱**) or knocking S$1–2 off (**便宜一两块**)!",
        ],
        explanation:
          "The older sister favours the **超市** for air-con, clear per-kg signs, no bargaining (**不用讲价**), and regular 20% off sales (**打八折**), whereas the younger sister prefers the **巴刹** with Grandma for fresh, cheap produce and warm stallholders who add freebies or small discounts. Swapping the sisters or misreading **不用讲价** as 'loves bargaining' are classic IGCSE comprehension traps.",
      },
    ],
  },
];
