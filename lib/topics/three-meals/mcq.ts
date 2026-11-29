import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "three-meals-m1",
    title: "Paper 1 · Three Meals, Staples & Drinks Foundations",
    questions: [
      {
        id: "three-meals-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "meals-staples",
        question: "What does **午饭** (*wǔfàn*) mean in English?",
        options: ["breakfast", "lunch", "dinner", "late-night snack"],
        answerIndex: 1,
        hints: ["Remember **午** (*wǔ*) means 'noon' (as in **中午**, midday)."],
        explanation:
          "**午饭** (*wǔfàn*) means 'lunch' because **午** refers to midday. **早饭** is breakfast, **晚饭** is dinner, and **夜宵** is a late-night snack.",
      },
      {
        id: "three-meals-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "meals-staples",
        question: "Which Mandarin word means 'dumplings'?",
        options: ["面条 (miàntiáo)", "面包 (miànbāo)", "饺子 (jiǎozi)", "米饭 (mǐfàn)"],
        answerIndex: 2,
        hints: ["Look for the food radical **饣** on the first character and **子** (*zi*) on the second."],
        explanation:
          "**饺子** (*jiǎozi*) means 'dumplings'. **面条** is noodles, **面包** is bread, and **米饭** is cooked rice.",
      },
      {
        id: "three-meals-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "meats-dishes",
        question: "Following Mandarin's **Animal + 肉** pattern, what is **牛肉** (*niúròu*)?",
        options: ["牛肉 = beef", "牛肉 = pork", "牛肉 = lamb", "牛肉 = chicken"],
        answerIndex: 0,
        hints: ["**牛** (*niú*) means cow/ox, and **肉** (*ròu*) means meat."],
        explanation:
          "**牛** (cow/ox) + **肉** (meat) = **牛肉** (beef). Pork is **猪肉**, lamb is **羊肉**, and chicken is **鸡肉**.",
      },
      {
        id: "three-meals-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "drinks-containers",
        question: "Which verb MUST pair with **汤** (*tāng*, soup) in Mandarin?",
        options: ["吃 (chī)", "穿 (chuān)", "打 (dǎ)", "喝 (hē)"],
        answerIndex: 3,
        hints: ["In Mandarin you sip soup like a drink rather than 'eating' it!"],
        explanation:
          "Mandarin always uses **喝** (*hē*, to drink) with soup: **喝汤** (*hē tāng*). Saying *吃汤* is an English-transfer mistake.",
      },
      {
        id: "three-meals-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "hungry-thirsty-full",
        question: "Look at the left-hand radicals of **喝** and **渴**. Which pair is completely accurate?",
        options: [
          "喝 = thirsty; 渴 = to drink",
          "喝 = hungry; 渴 = full",
          "喝 = to drink (mouth 口); 渴 = thirsty (water 氵)",
          "喝 = to eat (mouth 口); 渴 = soup (water 氵)",
        ],
        answerIndex: 2,
        hints: ["**口** is a mouth; **氵** is three drops of water."],
        explanation:
          "**喝** (*hē*) has the mouth radical **口** because you drink with your mouth, whereas **渴** (*kě*) has the water radical **氵** because when you are thirsty you need water.",
      },
      {
        id: "three-meals-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meals-staples",
        question: "Which sentence naturally translates *'I eat bread and an egg for breakfast'*?",
        options: [
          "我早饭吃面包和一个鸡蛋。",
          "我吃面包和一个鸡蛋给早饭。",
          "我有早饭面包和一个鸡蛋。",
          "我早饭喝面包和一个鸡蛋。",
        ],
        answerIndex: 0,
        hints: [
          "Mandarin does NOT translate 'for' with **给** (*gěi*) when naming a meal.",
          "Place the mealtime noun right before the verb **吃**: Subject + **早饭** + **吃** + Food.",
        ],
        explanation:
          "**我早饭吃面包和一个鸡蛋。** follows natural Mandarin order (Subject + Meal + **吃** + Object). *给早饭* translates English 'for' literally, *有早饭* misuses **有** for 'have a meal', and **喝** means 'to drink'.",
      },
      {
        id: "three-meals-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meats-dishes",
        question: "Mum bought one whole fish at the market to steam for dinner. How do you say 'one fish'?",
        options: ["一个鱼", "一只鱼", "一条鱼", "一件鱼"],
        answerIndex: 2,
        hints: [
          "Think about the long, flexible shape of a fish.",
          "Which classifier is shared by fish, trousers, rivers and roads?",
        ],
        explanation:
          "Whole fish take the long, flexible classifier **条** (*tiáo*): **一条鱼** (*yī tiáo yú*). **个** is generic, **只** is for small animals/birds/prawns, and **件** is for tops/matters.",
      },
      {
        id: "three-meals-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "drinks-containers",
        question: "How do you say 'two glasses of green tea' in accurate Mandarin and Pinyin?",
        options: [
          "二杯绿茶 (èr bēi lǜchá)",
          "两碗绿茶 (liǎng wǎn lùchá)",
          "两瓶绿茶 (liǎng píng lǜchá)",
          "两杯绿茶 (liǎng bēi lǜchá)",
        ],
        answerIndex: 3,
        hints: [
          "Before a measure word, '2' must be **两** (*liǎng*), never **二**.",
          "'Glass/cup' is **杯** (*bēi*), and **绿** has the **ü** fourth-tone vowel *lǜ*.",
        ],
        explanation:
          "**两杯绿茶** (*liǎng bēi lǜchá*) uses **两** before the cup/glass classifier **杯** and spells *lǜchá* with **ü**. *二杯* breaks the **两** rule, **瓶** means 'bottle', and **碗** means 'bowl'.",
      },
      {
        id: "three-meals-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hungry-thirsty-full",
        question: "Grandma offers you a third bowl of rice, but you cannot eat another bite. What is the politest, most natural reply?",
        options: [
          "谢谢奶奶，我已经吃饱了！",
          "谢谢奶奶，我是很饱！",
          "奶奶，我很饿了！",
          "奶奶，不要米饭！",
        ],
        answerIndex: 0,
        hints: [
          "You want to thank Grandma first (**谢谢奶奶**) and say you are already full.",
          "Remember 'full from eating' is **吃饱了** (*chībǎo le*), never *是饱*.",
        ],
        explanation:
          "**谢谢奶奶，我已经吃饱了！** ('Thank you Grandma, I am already full!') is warm and grammatically spot-on. *我是很饱* wrongly puts **是** before an adjective, **我很饿了** means 'hungry', and *不要米饭* sounds abrupt.",
      },
      {
        id: "three-meals-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "healthy-balanced-diet",
        question: "Which sentence gives grammatically natural healthy-diet advice in Mandarin?",
        options: [
          "我们应该吃多水果，喝少可乐。",
          "我们应该多吃水果，少喝可乐。",
          "我们应该水果多吃，可乐少喝了。",
          "我们应该多喝水果，少吃可乐。",
        ],
        answerIndex: 1,
        hints: [
          "Where do **多** (*duō*, more) and **少** (*shǎo*, less) sit relative to the verb?",
          "Check that **吃** pairs with solid fruit and **喝** pairs with liquid cola!",
        ],
        explanation:
          "**我们应该多吃水果，少喝可乐。** places **多** and **少** right BEFORE the verbs **吃** and **喝**. *吃多水果 / 喝少可乐* copies English word order, and *多喝水果* mixes up eat vs drink.",
      },
      {
        id: "three-meals-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meats-dishes",
        question: "What do the four dots **灬** at the bottom of **煮** (*zhǔ*, boil) and **蒸** (*zhēng*, steam) represent?",
        options: [
          "Four drops of cold rain",
          "Four grains of uncooked rice",
          "Fire / flames underneath a cooking pot",
          "Four pairs of chopsticks on a table",
        ],
        answerIndex: 2,
        hints: [
          "Think about what heats water inside a pot to boil noodles or steam fish.",
          "**灬** is the compressed bottom form of the character **火** (*huǒ*).",
        ],
        explanation:
          "The four-dot radical **灬** (*sìdiǎndǐ*) is a variant of **火** (fire), picturing flames burning underneath a pot to boil (**煮**) or steam (**蒸**) food.",
      },
      {
        id: "three-meals-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "drinks-containers",
        question: "Match the three items to their most natural container measure words: **__炒饭**, **__汤**, **__牛奶 (carton)**.",
        options: [
          "一盘炒饭 · 一碗汤 · 一盒牛奶",
          "一瓶炒饭 · 一杯汤 · 一双牛奶",
          "一盒炒饭 · 一盘汤 · 一条牛奶",
          "一碗炒饭 · 一瓶汤 · 一盘牛奶",
        ],
        answerIndex: 0,
        hints: [
          "Fried rice is served on a flat plate (**盘**), soup in a deep bowl (**碗**), and school milk in a carton (**盒**).",
          "Eliminate any option that puts soup on a plate (**盘**) or in a bottle (**瓶**).",
        ],
        explanation:
          "**一盘炒饭** (a plate of fried rice), **一碗汤** (a bowl of soup), and **一盒牛奶** (a carton of milk) match each food or drink with its real-life container.",
      },
      {
        id: "three-meals-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meals-staples",
        question: "In Singapore, families and teens often head to a hawker centre at 10:30 p.m. for a late-night meal. What is this meal called?",
        options: ["早餐 (zǎocān)", "午餐 (wǔcān)", "甜点 (tiándiǎn)", "夜宵 (yèxiāo)"],
        answerIndex: 3,
        hints: [
          "Look for the character **夜** (*yè*), which means 'night'.",
          "**甜点** means dessert, regardless of the time of day.",
        ],
        explanation:
          "**夜宵** (*yèxiāo*) means a late-night snack or supper (**夜** = night). **早餐** is breakfast, **午餐** is lunch, and **甜点** is dessert.",
      },
      {
        id: "three-meals-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "healthy-balanced-diet",
        question: "Read Mei Ling's diary: **「我以前每天都喝一杯珍珠奶茶，妈妈说奶茶里的糖太多了，对身体不好。现在我每天带一瓶水去学校，一个星期只喝一次奶茶。」** How many times a week does Mei Ling drink bubble tea NOW?",
        options: [
          "Every day (7 times a week)",
          "Once a week",
          "Never — she stopped completely",
          "Twice a week",
        ],
        answerIndex: 1,
        hints: [
          "Distinguish **以前** (*yǐqián*, previously/before) from **现在** (*xiànzài*, now).",
          "Read the final clause carefully: **一个星期只喝一次奶茶**.",
        ],
        explanation:
          "**以前** ('previously') she drank bubble tea every day, but **现在** ('now') **一个星期只喝一次奶茶** means she only (**只**) drinks bubble tea **once a week** (**一次**).",
      },
      {
        id: "three-meals-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hungry-thirsty-full",
        question: "Which sentence contains NO grammar or vocabulary errors?",
        options: [
          "弟弟踢完足球以后，他是很渴，想喝二瓶冰水。",
          "姐姐用一双筷子吃了一碗牛肉面。",
          "爸爸今天早上在七点有了早饭。",
          "奶奶做了一条蒸鸡肉和两碗吃汤。",
        ],
        answerIndex: 1,
        hints: [
          "Check every sentence for classic traps: *是 + adjective*, *二 + classifier*, *有 + meal*, and wrong classifiers/verbs!",
          "**筷子** takes **双**, and **牛肉面** takes **碗**.",
        ],
        explanation:
          "**姐姐用一双筷子吃了一碗牛肉面。** is 100% natural: **一双筷子** (a pair of chopsticks) and **一碗牛肉面** (a bowl of beef noodles). The other choices fail on *是很渴* + *二瓶*, *有了早饭* + *在七点*, and *一条蒸鸡肉* + *吃汤*.",
      },
      {
        id: "three-meals-m1-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meats-dishes",
        question:
          "At a northern Chinese food stall, the menu sign reads **烤羊肉串** (*kǎo yángròuchuàn*). Using the **Animal + 肉** rule and heat-radical patterns, what meat and cooking method does **烤羊肉** describe?",
        options: [
          "steamed beef",
          "boiled pork",
          "deep-fried chicken",
          "roasted lamb / mutton",
        ],
        answerIndex: 3,
        hints: [
          "Split **烤羊肉** into the cooking verb **烤** (*kǎo*, fire radical **火**) and the meat **羊肉** (*yángròu*).",
          "**羊** (*yáng*) means sheep/lamb, and **烤** appears in **北京烤鸭** (roast duck).",
        ],
        explanation:
          "**烤** (*kǎo*, left-side **火** radical) means 'to roast', and **羊** (sheep) + **肉** (meat) = **羊肉** (lamb/mutton), so **烤羊肉** means roasted lamb/mutton. A common trap is confusing **羊** (*yáng*, sheep) with **牛** (*niú*, cow/beef) or mixing up **烤** (roast) with **蒸** (steam).",
      },
      {
        id: "three-meals-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "drinks-containers",
        question:
          "It is 34°C after PE in Singapore, and you want to buy **two bottles of iced water** from the vending machine. Which Mandarin phrase is completely accurate?",
        options: [
          "两瓶冰水 (liǎng píng bīngshuǐ)",
          "二瓶冰水 (èr píng bīngshuǐ)",
          "两碗冰水 (liǎng wǎn bīngshuǐ)",
          "两瓶热水 (liǎng píng rèshuǐ)",
        ],
        answerIndex: 0,
        hints: [
          "Check the number '2' right in front of a measure word — should it be **二** or **两**?",
          "'Bottle' is **瓶** (*píng*), and 'iced water' uses **冰** (*bīng*, two-dot ice radical **冫**).",
        ],
        explanation:
          "**两瓶冰水** (*liǎng píng bīngshuǐ*) pairs **两** (always required for '2' before a classifier) with **瓶** (bottle) and **冰水** (iced water). A classic student trap is writing *二瓶冰水* (using **二** before a measure word) or choosing **热水** (hot water) instead of **冰水**.",
      },
      {
        id: "three-meals-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "healthy-balanced-diet",
        question:
          "In the high-value IGCSE phrase **健康饮食** (*jiànkāng yǐnshí*, healthy diet), what do the two characters **饮** (*yǐn*) and **食** (*shí*) literally mean?",
        options: [
          "morning and evening",
          "meat and vegetables",
          "drink and food",
          "sugar and cooking oil",
        ],
        answerIndex: 2,
        hints: [
          "Think of **饮料** (*yǐnliào*, beverage) for **饮** and **零食** (*língshí*, snacks) or **主食** (*zhǔshí*, staple food) for **食**.",
          "Notice that both characters connect to the food-and-drink radical family **饣 / 食**.",
        ],
        explanation:
          "**饮食** (*yǐnshí*) literally fuses **饮** (drink, as in **饮料**) + **食** (food, as in **主食** and **零食**) to mean 'diet / food and drink'. Learners often confuse **饮食** with **早晚** (morning and evening) or **蔬菜和肉** (vegetables and meat), which name specific times or food groups rather than overall diet.",
      },
      {
        id: "three-meals-m1-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hungry-thirsty-full",
        question:
          "A Year 8 student wants to write *'Yesterday at 12:15 I had lunch in the canteen'* and writes: ***昨天十二点一刻我在食堂有了午饭。*** Which single edit fixes the grammar mistake?",
        options: [
          "Move **昨天十二点一刻** to the very end of the sentence",
          "Insert **是** directly before **在食堂**",
          "Replace **午饭** with **米饭**",
          "Replace **有了** with **吃了**",
        ],
        answerIndex: 3,
        hints: [
          "Check the time (**昨天十二点一刻**) and place (**在食堂**) — both already stand BEFORE the verb in good STPV order!",
          "Look at the verb **有了** before **午饭** — what does *有午饭* literally mean in Mandarin?",
        ],
        explanation:
          "In Mandarin, *有午饭* means 'to possess/own a lunch' — a direct English-transfer trap from 'have lunch'. Replacing **有了** with **吃了** produces the natural sentence **昨天十二点一刻我在食堂吃了午饭。** Moving the time to the end would break Mandarin STPV order.",
      },
      {
        id: "three-meals-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "healthy-balanced-diet",
        question:
          "According to the traditional fifteen-character Chinese saying **早饭要吃好，午饭要吃饱，晚饭要吃少**, how should you eat **dinner** compared with **lunch**?",
        options: [
          "Eat dinner until completely stuffed, just like lunch",
          "Keep dinner relatively light and modest in portion",
          "Skip dinner altogether whenever you eat a nutritious breakfast",
          "Eat only sweet desserts and snacks instead of a proper dinner",
        ],
        answerIndex: 1,
        hints: [
          "Compare the final adjective in the second clause (**午饭要吃饱**) with the final adjective in the third clause (**晚饭要吃少**).",
          "**饱** (*bǎo*) = full, whereas **少** (*shǎo*) = little / modest in amount.",
        ],
        explanation:
          "The proverb advises eating breakfast well (**吃好**), eating lunch until full (**吃饱**), and eating a light, modest dinner (**晚饭要吃少**). A common misreading is confusing **吃少** ('eat a smaller portion') with **不吃** ('skip completely') or assuming dinner should be as heavy as lunch.",
      },
    ],
  },
  {
    id: "three-meals-m2",
    title: "Paper 2 · Dishes, Classifiers & Mealtime Dialogues",
    questions: [
      {
        id: "three-meals-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "meals-staples",
        question: "What is **粥** (*zhōu*)?",
        options: [
          "congee / rice porridge",
          "egg fried rice",
          "steamed stuffed bun",
          "sandwich",
        ],
        answerIndex: 0,
        hints: ["Look inside **粥** — the character **米** (rice) sits right in the middle!"],
        explanation:
          "**粥** (*zhōu*) is congee / rice porridge. Egg fried rice is **蛋炒饭**, steamed stuffed bun is **包子**, and sandwich is **三明治**.",
      },
      {
        id: "three-meals-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "meats-dishes",
        question: "Which famous Singaporean hawker dish is **海南鸡饭** (*Hǎinán jīfàn*)?",
        options: [
          "Peking roast duck",
          "Shanghai soup dumplings",
          "Stir-fried tomato and eggs",
          "Hainanese chicken rice",
        ],
        answerIndex: 3,
        hints: ["**鸡** = chicken, **饭** = rice."],
        explanation:
          "**海南鸡饭** (*Hǎinán jīfàn*) is Hainanese chicken rice. Peking roast duck is **北京烤鸭**, Shanghai soup dumplings are **小笼包**, and tomato-egg stir-fry is **西红柿炒鸡蛋**.",
      },
      {
        id: "three-meals-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "drinks-containers",
        question: "If **苹果** (*píngguǒ*) is 'apple' and **橙子** (*chéngzi*) is 'orange', what does **汁** (*zhī*) mean in **苹果汁** and **橙汁**?",
        options: ["milk", "tea", "juice", "ice"],
        answerIndex: 2,
        hints: ["Notice the three-dot water radical **氵** on the left of **汁**!"],
        explanation:
          "**汁** (*zhī*) means 'juice' — combine any fruit with **汁** to make its juice (**果汁**, **苹果汁**, **橙汁**). Milk is **奶**, tea is **茶**, and ice is **冰**.",
      },
      {
        id: "three-meals-m2-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "hungry-thirsty-full",
        question: "Which classifier goes with **筷子** (*kuàizi*, chopsticks)?",
        options: ["一把 (yī bǎ)", "一双 (yī shuāng)", "一条 (yī tiáo)", "一张 (yī zhāng)"],
        answerIndex: 1,
        hints: ["Chopsticks always come as a matching pair of two!"],
        explanation:
          "**双** (*shuāng*) is the classifier for pairs (**一双筷子**, **一双鞋**, **一双袜子**). **把** is for objects with handles (like a spoon **一把勺子**), **条** is for long flexible things, and **张** is for flat surfaces.",
      },
      {
        id: "three-meals-m2-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "healthy-balanced-diet",
        question: "What does **对身体好** (*duì shēntǐ hǎo*) mean?",
        options: [
          "very delicious",
          "already full",
          "too greasy",
          "good for one's health",
        ],
        answerIndex: 3,
        hints: ["**身体** (*shēntǐ*) means 'body / health', and **好** means 'good'."],
        explanation:
          "**对身体好** literally means 'towards the body good' — i.e. 'good for your health'. 'Very delicious' is **很好吃**, 'already full' is **已经吃饱了**, and 'too greasy' is **太油腻了**.",
      },
      {
        id: "three-meals-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meals-staples",
        question: "What is the key difference between **包子** (*bāozi*) and **馒头** (*mántou*)?",
        options: [
          "包子 has a meat or vegetable/sweet filling inside, whereas 馒头 is a plain unstuffed steamed bun",
          "包子 is deep-fried in oil, whereas 馒头 is baked in an oven",
          "包子 is made from rice grains, whereas 馒头 is made from potatoes",
          "包子 is a cold drink, whereas 馒头 is a hot soup",
        ],
        answerIndex: 0,
        hints: [
          "**包** literally means 'to wrap' — think about wrapping a filling inside dough!",
          "Both are steamed wheat buns popular across China.",
        ],
        explanation:
          "Both are steamed wheat-flour buns, but **包子** wraps a savoury or sweet filling inside (**肉包子**, **菜包子**), while **馒头** is soft, plain steamed bread without filling.",
      },
      {
        id: "three-meals-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meats-dishes",
        question: "Look at the dish name **西红柿炒鸡蛋**. Which cooking method is used to prepare it?",
        options: [
          "Steaming over boiling water (蒸)",
          "Roasting in an oven (烤)",
          "Stir-frying in a hot wok (炒)",
          "Deep-frying in oil (炸)",
        ],
        answerIndex: 2,
        hints: [
          "Spot the verb sitting right between **西红柿** (tomato) and **鸡蛋** (egg).",
          "**炒** (*chǎo*) appears in **炒饭** (*chǎofàn*, fried rice) too!",
        ],
        explanation:
          "The verb **炒** (*chǎo*) means 'to stir-fry' over high heat in a wok, so **西红柿炒鸡蛋** is stir-fried tomato and scrambled eggs.",
      },
      {
        id: "three-meals-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "drinks-containers",
        question: "Complete the dialogue naturally:\n— **你想喝什么饮料？**\n— **________。**",
        options: [
          "我想吃一盘蛋炒饭",
          "我想要一杯冰苹果汁",
          "我已经吃饱了，慢用",
          "我早饭吃了两个包子",
        ],
        answerIndex: 1,
        hints: [
          "The question asks **你想喝什么饮料？** ('What drink would you like to drink?').",
          "Pick the only response that names a **drink** (*饮料*)!",
        ],
        explanation:
          "Since the question asks what **饮料** (beverage) you want to **喝** (drink), **我想要一杯冰苹果汁** ('I would like a glass of iced apple juice') is the only logical answer; **蛋炒饭** and **包子** are solid foods.",
      },
      {
        id: "three-meals-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hungry-thirsty-full",
        question: "Compare **我很饿** (*Wǒ hěn è*) and **我饿了** (*Wǒ è le*). What extra nuance does sentence-final **了** add in **我饿了**?",
        options: [
          "It means 'I was hungry last year'",
          "It means 'I am NEVER hungry'",
          "It marks a change of state: 'I've got hungry now!'",
          "It turns the statement into a yes/no question",
        ],
        answerIndex: 2,
        hints: [
          "Think of **下雨了！** ('It has started raining!').",
          "Sentence-final **了** signals a new situation that wasn't true earlier.",
        ],
        explanation:
          "Sentence-final **了** marks a **change of state** (**我饿了** = 'I'm hungry now / I've become hungry!'), whereas **我很饿** simply describes your current state ('I am very hungry'). Yes/no questions use **吗**, not **了**.",
      },
      {
        id: "three-meals-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "healthy-balanced-diet",
        question: "Fill in the paired connector: **________ 炸鸡很好吃，________ 太油腻了，所以我很少吃。**",
        options: [
          "因为 …… 所以 ……",
          "虽然 …… 但是 ……",
          "不但 …… 而且 ……",
          "一边 …… 一边 ……",
        ],
        answerIndex: 1,
        hints: [
          "'Fried chicken is tasty' is positive (+), while 'it is too greasy' is negative (−).",
          "Which connector pair expresses contrast ('Although…, however…')?",
        ],
        explanation:
          "**虽然……但是……** ('Although…, however…') contrasts a positive point (**很好吃**, tasty) with a drawback (**太油腻了**, too greasy). **因为……所以……** expresses cause, **不但……而且……** adds matching points, and **一边……一边……** describes simultaneous actions.",
      },
      {
        id: "three-meals-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meals-staples",
        question: "Put these segments into correct Mandarin STPV order: **① 吃午饭  ② 每天中午十二点半  ③ 我跟同学  ④ 在学校食堂**",
        options: [
          "③ ② ④ ① (我跟同学每天中午十二点半在学校食堂吃午饭。)",
          "③ ① ④ ② (我跟同学吃午饭在学校食堂每天中午十二点半。)",
          "② ① ③ ④ (每天中午十二点半吃午饭我跟同学在学校食堂。)",
          "③ ④ ① ② (我跟同学在学校食堂吃午饭每天中午十二点半。)",
        ],
        answerIndex: 0,
        hints: [
          "Follow the Golden STPV Rule: **Subject + Time + Place + Verb-Object**.",
          "Neither Place (**在学校食堂**) nor Time (**每天中午十二点半**) can go after **吃午饭**!",
        ],
        explanation:
          "Mandarin strictly follows **Subject (我跟同学) + Time (每天中午十二点半) + Place (在学校食堂) + Verb (吃午饭)**. Putting place or time at the end copies English word order.",
      },
      {
        id: "three-meals-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meats-dishes",
        question: "Look at the character **鲜** (*xiān*, fresh / umami) in **海鲜** (*hǎixiān*, seafood). Which two animal characters are fused inside **鲜**?",
        options: [
          "猪 (pig) + 鸡 (chicken)",
          "牛 (cow) + 马 (horse)",
          "鸟 (bird) + 虫 (insect)",
          "鱼 (fish) + 羊 (sheep/lamb)",
        ],
        answerIndex: 3,
        hints: [
          "Split **鲜** vertically into its left half and right half.",
          "One swims in water; the other grazes on land!",
        ],
        explanation:
          "**鲜** combines **鱼** (*yú*, fish) on the left and **羊** (*yáng*, sheep/lamb) on the right — two prized fresh ingredients in ancient Chinese cuisine.",
      },
      {
        id: "three-meals-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "drinks-containers",
        question: "Xiao Ming buys breakfast for his family: **两碗粥** (\$3 each), **四个包子** (\$1.50 each), and **三杯豆浆** (\$2 each). How much does he spend altogether?",
        options: ["\$14", "\$16", "\$18", "\$20"],
        answerIndex: 2,
        hints: [
          "Translate the Chinese numbers carefully: **两** = 2, **四** = 4, **三** = 3.",
          "Calculate each item's subtotal: (2 × \$3) + (4 × \$1.50) + (3 × \$2).",
        ],
        explanation:
          "**两碗粥** = 2 × \$3 = \$6; **四个包子** = 4 × \$1.50 = \$6; **三杯豆浆** = 3 × \$2 = \$6. Adding \$6 + \$6 + \$6 gives **\$18**.",
      },
      {
        id: "three-meals-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "healthy-balanced-diet",
        question: "Read the school nutrition poster:\n**「早饭要吃好，午饭要吃饱，晚饭要吃少。不吃早饭的学生上课容易累。」**\nAccording to the poster, what happens to students who skip breakfast?",
        options: [
          "They get thirsty during PE lessons",
          "They easily feel tired in class",
          "They eat too many snacks at lunch",
          "They cannot fall asleep at night",
        ],
        answerIndex: 1,
        hints: [
          "Focus on the second sentence: **不吃早饭的学生上课容易累**.",
          "**上课** = in class / attending lessons; **容易** = easily; **累** = tired.",
        ],
        explanation:
          "**不吃早饭的学生** (students who don't eat breakfast) **上课容易累** (easily get tired during class). **累** (*lèi*) means 'tired', not thirsty (**渴**) or hungry (**饿**).",
      },
      {
        id: "three-meals-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hungry-thirsty-full",
        question: "Your British exchange partner eats Western steak with a knife and fork, while you eat dumplings with chopsticks. Which Mandarin sentence expresses this accurately?",
        options: [
          "他用刀叉吃牛排，我用筷子吃饺子。",
          "他吃刀叉用牛排，我吃筷子用饺子。",
          "他穿刀叉吃牛排，我戴筷子吃饺子。",
          "他用一双刀叉喝牛排，我用一条筷子吃饺子。",
        ],
        answerIndex: 0,
        hints: [
          "In Mandarin, tool phrases (**用 + tool**, 'using…') MUST come BEFORE the main action verb!",
          "Eliminate choices that use clothing verbs (**穿/戴**) or wrong verbs/classifiers.",
        ],
        explanation:
          "Mandarin places **用 + instrument** BEFORE the verb (**用刀叉吃牛排**, **用筷子吃饺子** — 'use knife-and-fork to eat steak, use chopsticks to eat dumplings'). Putting **用** after **吃** copies English word order.",
      },
      {
        id: "three-meals-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meals-staples",
        question:
          "Across China's historic Qinling–Huaihe agricultural divide, which group lists staple foods (**主食**) traditionally associated with **wheat-growing northern China**?",
        options: [
          "米饭、炒饭、粥 (cooked rice, fried rice, congee)",
          "海南鸡饭、蛋炒饭、鱼汤 (chicken rice, egg fried rice, fish soup)",
          "绿茶、豆浆、苹果汁 (green tea, soya milk, apple juice)",
          "面条、包子、饺子、馒头 (noodles, stuffed buns, dumplings, plain buns)",
        ],
        answerIndex: 3,
        hints: [
          "Recall the classic north-vs-south pattern: wheat flour (**面**) thrives in the north, whereas paddy rice (**米**) thrives in the south.",
          "Eliminate lists dominated by **米饭**, **炒饭**, **粥**, or drinks.",
        ],
        explanation:
          "**面条、包子、饺子、馒头** are classic wheat-based staple foods of northern China, whereas **米饭、炒饭、粥** belong to rice-growing southern China. A common trap is reversing north and south because rice dishes like **鸡饭** are so familiar in Singapore.",
      },
      {
        id: "three-meals-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meats-dishes",
        question:
          "At a seafood restaurant, how do you contrast **a single prawn** with **a plate of prawns** in idiomatic Mandarin?",
        options: [
          "一条虾 vs 一杯虾",
          "一双虾 vs 一碗虾",
          "一只虾 vs 一盘虾",
          "一盒虾 vs 一瓶虾",
        ],
        answerIndex: 2,
        hints: [
          "Individual small animals and crustaceans take the classifier **只** (*zhī*).",
          "A flat serving plate of seafood takes the container classifier **盘** (*pán*).",
        ],
        explanation:
          "An individual prawn takes **只** (**一只虾**, *yī zhī xiā*), while a plated dish of prawns takes **盘** (**一盘虾**, *yī pán xiā*). Students often over-apply **条** (used for whole fish, **一条鱼**) to prawns or confuse **盘** (plate) with **碗** (bowl).",
      },
      {
        id: "three-meals-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "drinks-containers",
        question:
          "Your form teacher asks what drink you packed inside your schoolbag (**书包里**) for recess. Which phrase naturally describes a **packaged carton of milk**?",
        options: [
          "一盒牛奶 (yī hé niúnǎi)",
          "一碗牛奶 (yī wǎn niúnǎi)",
          "一盘牛奶 (yī pán niúnǎi)",
          "一条牛奶 (yī tiáo niúnǎi)",
        ],
        answerIndex: 0,
        hints: [
          "Picture the rectangular box/carton container you slip into a backpack.",
          "**碗** is a bowl and **盘** is a flat plate — which classifier means 'box / carton'?",
        ],
        explanation:
          "**一盒牛奶** (*yī hé niúnǎi*) uses **盒** (*hé*, box/carton) for packaged school milk, contrasting with **一杯牛奶** (a glass of milk at the breakfast table). Choosing **碗** (bowl) or **盘** (plate) mismatches the real-world container.",
      },
      {
        id: "three-meals-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hungry-thirsty-full",
        question:
          "You finish dinner at a Chinese restaurant ten minutes before your classmates finish theirs. What is the politest, most idiomatic Mandarin phrase to say as you set down your chopsticks?",
        options: [
          "我吃饱了，你们快点儿吃！",
          "我吃饱了，你们慢用！",
          "我很饿，请给我菜单！",
          "你们吃饱了吗？我要回家！",
        ],
        answerIndex: 1,
        hints: [
          "First announce politely that you have eaten your fill (**我吃饱了**).",
          "Then invite the rest of the table to keep enjoying their meal at their own pace (**慢用**).",
        ],
        explanation:
          "**我吃饱了，你们慢用！** ('I'm full — please take your time and enjoy your meal!') is classic Chinese table etiquette when finishing first. Saying *你们快点儿吃！* ('hurry up and eat!') rushes your friends and sounds impolite, even though it contains **我吃饱了**.",
      },
      {
        id: "three-meals-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "healthy-balanced-diet",
        question:
          "Which Mandarin sentence translates *'Cola is too sweet, so it is bad for your health'* without falling into ANY English-transfer grammar trap?",
        options: [
          "可乐太甜了，所以不好给身体。",
          "可乐是很甜，所以对身体是不好。",
          "可乐太油腻了，所以好给身体。",
          "可乐太甜了，所以对身体不好。",
        ],
        answerIndex: 3,
        hints: [
          "'Too sweet' uses the **太 + Adj + 了** frame (**太甜了**), NOT *是很甜*.",
          "Check the fixed health frame: **对身体不好** — never translate English 'for' with **给** or insert **是** before **不好**!",
        ],
        explanation:
          "**可乐太甜了，所以对身体不好。** combines **太甜了** ('too sweet') with **所以** ('so') and the fixed frame **对身体不好** ('bad for one's health'). The traps are translating 'for the body' word-for-word as *不好给身体*, inserting **是** before adjectives (*是很甜* / *是不好*), or mixing up **甜** (sweet) with **油腻** (greasy).",
      },
    ],
  },
  {
    id: "three-meals-m3",
    title: "Paper 3 · IGCSE Reading, Radicals & Healthy Diet Mastery",
    questions: [
      {
        id: "three-meals-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "meals-staples",
        question: "Which word is the formal/written equivalent of **早饭** (*zǎofàn*)?",
        options: ["午餐 (wǔcān)", "晚餐 (wǎncān)", "早餐 (zǎocān)", "快餐 (kuàicān)"],
        answerIndex: 2,
        hints: ["Keep **早** (morning) and swap **饭** for **餐** (*cān*)."],
        explanation:
          "**早餐** (*zǎocān*) is the formal/menu word for breakfast (**早饭**). **午餐** is lunch, **晚餐** is dinner, and **快餐** is fast food.",
      },
      {
        id: "three-meals-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "drinks-containers",
        question: "What does **豆浆** (*dòujiāng*) mean?",
        options: ["cow's milk", "soya milk", "coffee", "bubble tea"],
        answerIndex: 1,
        hints: ["**豆** (*dòu*) means 'bean / soya bean' (just like **豆腐** *dòufu*, tofu!)."],
        explanation:
          "**豆浆** (*dòujiāng*) is soya milk (**豆** = soya bean). Cow's milk is **牛奶**, coffee is **咖啡**, and bubble/milk tea is **奶茶**.",
      },
      {
        id: "three-meals-m3-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "meats-dishes",
        question: "Which item below is NOT a type of meat or seafood?",
        options: ["羊肉 (yángròu)", "虾 (xiā)", "烤鸭 (kǎoyā)", "三明治 (sānmíngzhì)"],
        answerIndex: 3,
        hints: ["Three of these come from sheep, prawns, and duck; one is a bread lunch item!"],
        explanation:
          "**三明治** (*sānmíngzhì*) is a 'sandwich' (a phonetic loanword from English). **羊肉** is lamb, **虾** is prawn, and **烤鸭** is roast duck.",
      },
      {
        id: "three-meals-m3-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "hungry-thirsty-full",
        question: "When a host or waiter sets dishes on your table and says **「请慢用！」** (*Qǐng mànyòng!*), what do they mean?",
        options: [
          "Please hurry up and leave!",
          "Please enjoy your meal!",
          "Please wash the bowls!",
          "Please pay the bill now!",
        ],
        answerIndex: 1,
        hints: ["Literally 'please eat/use slowly' — the polite Chinese equivalent of *Bon appétit*!"],
        explanation:
          "**请慢用！** literally means 'please eat slowly' and is the standard polite Mandarin expression for 'Enjoy your meal!'",
      },
      {
        id: "three-meals-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "healthy-balanced-diet",
        question: "Which phrase best describes a diet with the right mix of vegetables, fruit, protein and grains?",
        options: [
          "营养均衡 (yíngyǎng jūnhéng)",
          "非常油腻 (fēicháng yóunì)",
          "太多零食 (tài duō língshí)",
          "一日一餐 (yī rì yī cān)",
        ],
        answerIndex: 0,
        hints: [
          "**营养** (*yíngyǎng*) means 'nutrition'.",
          "**均衡** (*jūnhéng*) means 'balanced' — eliminate choices about grease or snacks!",
        ],
        explanation:
          "**营养均衡** (*yíngyǎng jūnhéng*) means 'nutritionally balanced'. **非常油腻** means 'very greasy', **太多零食** means 'too many snacks', and *一日一餐* would mean 'one meal a day'.",
      },
      {
        id: "three-meals-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meals-staples",
        question: "Look at the four characters **饭**, **饺**, **馒**, **饿**. What semantic radical do ALL four share on the left, and what does it signal?",
        options: [
          "氵 (water radical — liquids and rain)",
          "饣 (food radical — eating, cooked food and hunger)",
          "火 (fire radical — high-heat cooking)",
          "口 (mouth radical — speaking and shouting)",
        ],
        answerIndex: 1,
        hints: [
          "All four words relate to meals (**饭**), dumplings (**饺**), steamed buns (**馒**) and hunger (**饿**).",
          "**饣** is the simplified side-form of **食** (*shí*, food/eat).",
        ],
        explanation:
          "All four characters carry **饣** (*shízìpáng*, the food radical derived from **食**), signalling cooked grain foods, pastries, or appetite states like **饿** (hungry) and **饱** (full).",
      },
      {
        id: "three-meals-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "drinks-containers",
        question: "Look closely at **冰水** (*bīngshuǐ*, iced water) vs **汤** (*tāng*, soup). Why does **冰** have TWO dots (**冫**) on the left while **汤** has THREE dots (**氵**)?",
        options: [
          "冫 is the ice/cold radical, whereas 氵 is the liquid water radical",
          "冫 means sweet drinks, whereas 氵 means salty drinks",
          "冫 is only used for foreign loanwords, whereas 氵 is native Chinese",
          "冫 means two cups, whereas 氵 means three cups",
        ],
        answerIndex: 0,
        hints: [
          "Remember **冷** (*lěng*, cold) and **凉** (*liáng*, cool) also have **冫**!",
          "**氵** comes from **水** (liquid water).",
        ],
        explanation:
          "The two-dot radical **冫** (*liǎngdiǎnshuǐ*) marks ice, freezing or coldness (**冰**, **冷**, **凉**), whereas the three-dot radical **氵** (*sāndiǎnshuǐ*) marks flowing liquids (**汤**, **汁**, **渴**).",
      },
      {
        id: "three-meals-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meats-dishes",
        question: "Read the dinner menu note: **「大明不吃猪肉，也不吃羊肉，但是他很喜欢吃海鲜。」** Which two dishes can Da Ming happily eat?",
        options: [
          "猪肉饺子和烤羊肉 (pork dumplings and roast lamb)",
          "猪肉包子和牛肉面 (pork buns and beef noodles)",
          "羊肉汤和蒸鱼 (lamb soup and steamed fish)",
          "蒸鱼和炒虾 (steamed fish and stir-fried prawns)",
        ],
        answerIndex: 3,
        hints: [
          "Da Ming does NOT eat **猪肉** (pork) or **羊肉** (lamb), so rule out any option containing either!",
          "He loves **海鲜** (*hǎixiān*, seafood) — look for fish and prawns.",
        ],
        explanation:
          "Since Da Ming avoids both **猪肉** and **羊肉** and loves **海鲜** (seafood), **蒸鱼和炒虾** (steamed fish and stir-fried prawns) fits his diet completely.",
      },
      {
        id: "three-meals-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hungry-thirsty-full",
        question: "Why does **筷子** (*kuàizi*, chopsticks) have the radical **⺮** at the very top?",
        options: [
          "Because chopsticks were invented only for eating grass vegetables (艹)",
          "Because chopsticks look like two eyebrows on a face",
          "Because chopsticks are traditionally made from bamboo (竹)",
          "Because ⺮ represents steam rising from a hot bowl",
        ],
        answerIndex: 2,
        hints: [
          "Compare **⺮** (six strokes) carefully with the grass radical **艹** (three strokes) — they are different radicals!",
          "**⺮** is the compressed top form of **竹** (*zhú*, bamboo).",
        ],
        explanation:
          "**⺮** (*zhúzìtóu*) is the bamboo radical (from **竹**, bamboo), reflecting that traditional Chinese chopsticks have been crafted from bamboo for thousands of years.",
      },
      {
        id: "three-meals-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "drinks-containers",
        question: "In English we call standard Western tea *'black tea'*. What is it called in Mandarin, and why?",
        options: [
          "黑茶 — translated word-for-word from English 'black'",
          "红茶 (hóngchá, 'red tea') — named after the reddish-amber colour of the brewed tea",
          "白茶 (báichá, 'white tea') — because milk is always added",
          "蓝茶 (lánchá, 'blue tea') — named after porcelain teacups",
        ],
        answerIndex: 1,
        hints: [
          "Look inside a clear glass mug of English Breakfast tea held up to the light — what colour is the liquid?",
          "Recall our Discovery note in Section 3!",
        ],
        explanation:
          "Standard 'black tea' in Mandarin is **红茶** (*hóngchá*, literally 'red tea'), named after the warm reddish-copper colour of the brewed infusion rather than the dark dried leaves.",
      },
      {
        id: "three-meals-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "meals-staples",
        question: "Read the comparison of two cousins' breakfasts:\n**「住在北京的表哥早饭常常吃包子和热粥；住在新加坡的表妹早饭喜欢吃烤面包、两个鸡蛋，还喝一杯热奶茶。」**\nWhich statement is TRUE according to the passage?",
        options: [
          "Both cousins drink hot milk tea every morning",
          "The cousin in Beijing eats toast and eggs, while the cousin in Singapore eats congee",
          "The cousin in Beijing eats steamed buns and hot congee, while the cousin in Singapore has toast, two eggs and hot milk tea",
          "Neither cousin eats breakfast before going to school",
        ],
        answerIndex: 2,
        hints: [
          "Match each location carefully: **住在北京的表哥** (older male cousin living in Beijing) vs **住在新加坡的表妹** (younger female cousin living in Singapore).",
          "**烤面包** = toast; **热粥** = hot congee.",
        ],
        explanation:
          "The passage states that the cousin in Beijing (**表哥**) often eats **包子和热粥** (buns and hot congee), while the cousin in Singapore (**表妹**) likes **烤面包、两个鸡蛋** and **一杯热奶茶** (toast, two eggs and a cup of hot milk tea).",
      },
      {
        id: "three-meals-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "healthy-balanced-diet",
        question: "A doctor checks Leo's daily food log: **早饭：没吃 · 午饭：两个汉堡包、一大杯可乐 · 晚饭：炸鸡、薯条 · 夜宵：比萨饼**. Which piece of advice from the doctor matches Leo's log best?",
        options: [
          "你的饮食非常健康，请继续多吃快餐！",
          "你每天吃太多蔬菜和水果了，应该多吃一点儿肉。",
          "你一定要吃早饭，还要少吃油腻的快餐，少喝可乐，多吃蔬菜和水果。",
          "你每天喝太多绿茶和白开水了，应该多喝甜的饮料。",
        ],
        answerIndex: 2,
        hints: [
          "Leo skipped breakfast (**早饭：没吃**) and ate only greasy fast food (**汉堡包, 炸鸡, 比萨饼**) plus sugary **可乐**.",
          "Pick the advice that addresses skipping breakfast AND cutting down on fast food & cola.",
        ],
        explanation:
          "Leo skipped breakfast and ate greasy fast food all day, so the doctor rightly advises: **你一定要吃早饭，还要少吃油腻的快餐，少喝可乐，多吃蔬菜和水果。**",
      },
      {
        id: "three-meals-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "meats-dishes",
        question: "Which group contains ONLY dishes or foods cooked using **direct dry/oil heat** (**火** radical methods) rather than boiling/steaming?",
        options: [
          "蒸鱼 · 煮面条 · 蒸包子",
          "白米饭 · 鸡蛋汤 · 热粥",
          "冰水 · 苹果汁 · 牛奶",
          "北京烤鸭 · 蛋炒饭 · 烤面包",
        ],
        answerIndex: 3,
        hints: [
          "Look for characters containing the left-side **火** radical (**烤** roast/toast and **炒** stir-fry).",
          "**蒸** and **煮** use boiling water/steam (**灬**).",
        ],
        explanation:
          "**北京烤鸭** (**烤** roast), **蛋炒饭** (**炒** stir-fry), and **烤面包** (**烤** toast) all use **火**-radical dry/wok heat methods, whereas **蒸** and **煮** cook with steam or boiling water.",
      },
      {
        id: "three-meals-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "drinks-containers",
        question: "Choose the sentence where EVERY measure word (**碗**, **盘**, **条**, **双**, **盒**) is used idiomatically:",
        options: [
          "妈妈做了一双炒饭、一盒蒸鱼和一条鸡蛋汤，给我拿了一盘筷子和一碗牛奶。",
          "妈妈做了一瓶炒饭、一杯蒸鱼和一双鸡蛋汤，给我拿了一条筷子和一盘牛奶。",
          "妈妈做了一盒炒饭、一双蒸鱼和一盘鸡蛋汤，给我拿了一碗筷子和一条牛奶。",
          "妈妈做了一盘炒饭、一条蒸鱼和一碗鸡蛋汤，给我拿了一双筷子和一盒牛奶。",
        ],
        answerIndex: 3,
        hints: [
          "Start by checking **蒸鱼** (whole fish → **条**) and **筷子** (pair → **双**).",
          "Then verify the vessels: **炒饭** → plate (**盘**), **汤** → bowl (**碗**), **牛奶** → carton (**盒**).",
        ],
        explanation:
          "**一盘炒饭** (plate of fried rice), **一条蒸鱼** (one steamed fish), **一碗鸡蛋汤** (bowl of egg soup), **一双筷子** (pair of chopsticks), and **一盒牛奶** (carton of milk) are all 100% idiomatic pairings.",
      },
      {
        id: "three-meals-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "healthy-balanced-diet",
        question: "Which sentence best translates: *'Not only is fish very nutritious, it is also not greasy, so eating fish often is good for your health'*?",
        options: [
          "鱼虽然很有营养，但是不油腻，因为常吃鱼给身体好。",
          "鱼不但很有营养，而且不油腻，所以常吃鱼对身体好。",
          "鱼不但太油腻了，而且没有营养，所以少吃鱼对身体好。",
          "鱼一边很有营养，一边不油腻，所以吃多鱼是好身体。",
        ],
        answerIndex: 1,
        hints: [
          "'Not only… but also…' is **不但……而且……**, followed by **所以** ('therefore/so').",
          "Remember 'good for health' is **对身体好**, never *给身体好* or *是好身体*!",
        ],
        explanation:
          "**鱼不但很有营养，而且不油腻，所以常吃鱼对身体好。** links two positive qualities cleanly with **不但……而且……**, places **常** before **吃鱼**, and closes with idiomatic **对身体好**.",
      },
      {
        id: "three-meals-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meals-staples",
        question:
          "When an elderly neighbour in China or Singapore smiles at 6:30 p.m. and asks **「你吃饭了吗？」** (*Nǐ chīfàn le ma?*), what social role does this question usually play?",
        options: [
          "A warm everyday greeting similar to 'How are you doing?'",
          "A formal warning that dinner at home will be cancelled",
          "A restaurant server asking whether you have paid the bill",
          "A doctor telling you not to eat cooked white rice",
        ],
        answerIndex: 0,
        hints: [
          "Food sits right at the heart of Chinese daily hospitality — think about what caring neighbours ask around mealtime.",
          "Literally 'Have you eaten yet?', it expresses warmth rather than an interrogation!",
        ],
        explanation:
          "**你吃饭了吗？** (*Nǐ chīfàn le ma?*) literally asks 'Have you eaten yet?' and traditionally serves as a friendly everyday greeting showing care, rather than a formal restaurant bill check or a literal complaint.",
      },
      {
        id: "three-meals-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meats-dishes",
        question:
          "A hawker stall advertises **煮鸡蛋** (*zhǔ jīdàn*) alongside **炸鸡** (*zhájī*). Which pair of cooking methods prepares these two items?",
        options: [
          "stir-fried eggs and steamed chicken",
          "roasted eggs and boiled chicken",
          "boiled eggs and deep-fried chicken",
          "steamed eggs and stir-fried chicken",
        ],
        answerIndex: 2,
        hints: [
          "**煮** (*zhǔ*) has the four fire-dots **灬** underneath for boiling in water (just like **煮面条**).",
          "**炸** (*zhá*, 2nd tone) has the left-side fire radical **火** and describes crispy deep-frying in oil.",
        ],
        explanation:
          "**煮** (*zhǔ*) means 'to boil in water' (**煮鸡蛋** = boiled eggs), and **炸** (*zhá*) means 'to deep-fry' (**炸鸡** = deep-fried chicken). A frequent trap is mixing up **煮** (boil) with **蒸** (steam) because both share the bottom **灬** radical, or confusing **炸** (deep-fry) with **炒** (stir-fry).",
      },
      {
        id: "three-meals-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hungry-thirsty-full",
        question:
          "Both **饿** (*è*, hungry) and **饱** (*bǎo*, full) begin with the food radical **饣** (*shí*). Which pair correctly identifies their right-hand components and memory links?",
        options: [
          "**我** (*wǒ*, me — 'food for me') in **饿**, and **包** (*bāo*, wrap/stuffed) in **饱**",
          "**水** (*shuǐ*, water) in **饿**, and **火** (*huǒ*, fire) in **饱**",
          "**口** (*kǒu*, mouth) in **饿**, and **米** (*mǐ*, rice) in **饱**",
          "**早** (*zǎo*, morning) in **饿**, and **晚** (*wǎn*, evening) in **饱**",
        ],
        answerIndex: 0,
        hints: [
          "Cover the left **饣** on **饿** and **饱** — both right-hand halves are familiar Year 8 characters!",
          "**包** also appears in **包子** (stuffed bun) and **面包** (bread).",
        ],
        explanation:
          "**饿** pairs **饣** (food) + **我** (*wǒ*, me — 'food for me!'), while **饱** pairs **饣** + **包** (*bāo*, wrap/stuffed full). Students sometimes mix up **饿** with water-radical **渴** (*kě*, thirsty), which uses **氵** instead of **饣**.",
      },
      {
        id: "three-meals-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hungry-thirsty-full",
        question:
          "Read the family dinner note: **「爸爸用一双筷子吃米饭，妹妹还小，她用一把勺子喝鱼汤、吃米饭，来新加坡玩的英国叔叔用刀叉吃烤鸡。」** Which summary matches EVERY person to the right tableware?",
        options: [
          "Dad uses a spoon, younger sister uses chopsticks, and the British uncle uses chopsticks",
          "Dad uses a knife and fork, younger sister uses chopsticks, and the British uncle uses a spoon",
          "Everyone at the table uses a spoon for fish soup and cooked white rice",
          "Dad uses chopsticks, younger sister uses a spoon, and the British uncle uses a knife and fork",
        ],
        answerIndex: 3,
        hints: [
          "Match each person right before **用**: **爸爸用一双筷子**, **妹妹……用一把勺子**, **英国叔叔用刀叉**.",
          "Recall: **筷子** = chopsticks, **勺子** = spoon, **刀叉** = knife and fork.",
        ],
        explanation:
          "The passage explicitly pairs **爸爸** with **一双筷子** (chopsticks), **妹妹** with **一把勺子** (a spoon), and **英国叔叔** with **刀叉** (knife and fork). A tempting distractor swaps **筷子** and **勺子**, or overlooks that only the younger sister uses a spoon.",
      },
      {
        id: "three-meals-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "healthy-balanced-diet",
        question:
          "At a Singapore bubble-tea shop, a student checks the Nutri-Grade label and orders **无糖绿茶** (*wútáng lǜchá*, unsweetened green tea) instead of sugary pearl milk tea. Which Mandarin sentence best explains this healthy choice?",
        options: [
          "因为珍珠奶茶里的糖太多了，所以我点了一杯无糖绿茶，少吃糖对身体好。",
          "因为珍珠奶茶太油腻了，所以我喝了一碗无糖绿茶，对身体不好。",
          "因为绿茶里的糖太多了，所以我应该喝多珍珠奶茶，好给身体。",
          "虽然无糖绿茶很有营养，但是我点二杯全糖奶茶，因为糖对身体好。",
        ],
        answerIndex: 0,
        hints: [
          "Check the reason: pearl milk tea has too much sugar (**糖太多了**), NOT grease (**油腻**).",
          "Check every grammar rule: **一杯** (not *一碗* for tea), **少吃糖** (not *喝多*), **对身体好** (not *好给身体*), and **两杯** (not *二杯*).",
        ],
        explanation:
          "**因为珍珠奶茶里的糖太多了，所以我点了一杯无糖绿茶，少吃糖对身体好。** links cause and effect cleanly with **因为……所以……**, uses **一杯** for tea, places **少** before **吃糖**, and ends with **对身体好**. The traps mix up sugar with **油腻** (greasy), misuse *喝多* / *好给身体*, or write *二杯* instead of **两杯**.",
      },
    ],
  },
  {
    id: "three-meals-m4",
    title: "Paper 4 · Hawker Menus, Cooking Verbs & Measure Words",
    questions: [
      {
        id: "three-meals-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "meals-staples",
        question: "What does **晚饭** (*wǎnfàn*) mean in English?",
        options: ["breakfast", "dinner", "snack", "lunch"],
        answerIndex: 1,
        hints: ["**晚** (*wǎn*) means 'evening' (as in **晚上**, evening)."],
        explanation:
          "**晚饭** (*wǎnfàn*) means 'dinner / evening meal' (**晚** = evening + **饭** = meal). A common mistake is confusing **晚饭** with **午饭** (lunch) or **早饭** (breakfast); snacks are **零食**.",
      },
      {
        id: "three-meals-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "meats-dishes",
        question: "On a hawker stall menu, which Mandarin word specifically means **prawn / shrimp**?",
        options: ["鱼 (yú)", "鸡肉 (jīròu)", "烤鸭 (kǎoyā)", "虾 (xiā)"],
        answerIndex: 3,
        hints: ["Look for the single-character seafood word pronounced *xiā* (1st tone)."],
        explanation:
          "**虾** (*xiā*) means 'prawn / shrimp'. Students sometimes confuse it with **鱼** (*yú*, fish) because both belong to **海鲜** (seafood); **鸡肉** is chicken meat and **烤鸭** is roast duck.",
      },
      {
        id: "three-meals-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "drinks-containers",
        question: "Which Mandarin word means **orange juice**?",
        options: [
          "橙汁 (chéngzhī)",
          "苹果汁 (píngguǒzhī)",
          "豆浆 (dòujiāng)",
          "牛奶 (niúnǎi)",
        ],
        answerIndex: 0,
        hints: ["Combine **橙** (from **橙子**, orange) + **汁** (*zhī*, juice)."],
        explanation:
          "**橙汁** (*chéngzhī*) is orange juice (**橙** orange + **汁** juice). Don't confuse it with **苹果汁** (apple juice), **豆浆** (soya milk), or **牛奶** (cow's milk).",
      },
      {
        id: "three-meals-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "hungry-thirsty-full",
        question: "What does **勺子** (*sháozi*) mean in English?",
        options: ["chopsticks", "knife and fork", "spoon", "plate"],
        answerIndex: 2,
        hints: ["You use this utensil to scoop hot soup (**汤**) or rice."],
        explanation:
          "**勺子** (*sháozi*) means 'spoon'. Learners sometimes mix up tableware nouns: chopsticks are **筷子**, knife and fork are **刀叉**, and a plate is **盘** (or **盘子**).",
      },
      {
        id: "three-meals-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "healthy-balanced-diet",
        question: "What does **糖** (*táng*) mean in the sentence **奶茶里的糖太多了**?",
        options: ["ice", "sugar", "cooking oil", "cooked rice"],
        answerIndex: 1,
        hints: ["Think of why bubble tea (**奶茶**) tastes too sweet (**太甜了**)!"],
        explanation:
          "**糖** (*táng*) means 'sugar / sweets', so **奶茶里的糖太多了** means 'there is too much sugar in bubble tea'. Do not mistake **糖** (*táng*, 2nd tone) for **汤** (*tāng*, 1st tone, soup) or **米** (rice, which is merely its left radical).",
      },
      {
        id: "three-meals-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meals-staples",
        question: "How do **米饭** (*mǐfàn*) and **大米** (*dàmǐ*) differ in Mandarin?",
        options: [
          "米饭 is cooked white rice ready to eat, whereas 大米 is uncooked raw rice grains",
          "米饭 is egg fried rice, whereas 大米 is wheat noodles",
          "米饭 is rice porridge, whereas 大米 is steamed stuffed buns",
          "米饭 is formal restaurant Chinese, whereas 大米 is casual slang",
        ],
        answerIndex: 0,
        hints: [
          "Think about what you buy in a heavy bag at the supermarket (**一包大米**) versus what you scoop into a bowl at dinner (**一碗米饭**).",
          "**饭** marks cooked food ready to eat!",
        ],
        explanation:
          "**米饭** (*mǐfàn*) is cooked white rice served in a bowl (**一碗米饭**), whereas **大米** (*dàmǐ*) refers to uncooked raw rice grains sold in bags at the supermarket. Learners sometimes assume *大米* means 'a big bowl of cooked rice' because of the character **大**.",
      },
      {
        id: "three-meals-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meats-dishes",
        question:
          "Look closely at the two characters in **烤鸭** (*kǎoyā*, roast duck). What clues do **火** (on the left of **烤**) and **鸟** (on the right of **鸭**) provide?",
        options: [
          "火 signals boiling water and 鸟 signals seafood",
          "火 signals wheat flour and 鸟 signals rice grains",
          "火 signals roasting over heat and 鸟 signals a bird",
          "火 signals coldness and 鸟 signals a farm mammal",
        ],
        answerIndex: 2,
        hints: [
          "**火** (*huǒ*) is the fire radical shared by **炒**, **烤**, and **炸**.",
          "**鸟** (*niǎo*) means 'bird' — you also see it inside **鸡** (*jī*, chicken)!",
        ],
        explanation:
          "In **烤鸭**, **火** marks direct heat/roasting (**烤**), and **鸟** marks a bird (**鸭**, duck — just like **鸡**, chicken). A common slip is confusing **鸟** (bird) with **鱼** (fish) or thinking **烤** means boiling in water (**煮**).",
      },
      {
        id: "three-meals-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "drinks-containers",
        question:
          "Look at the structure of the character **茶** (*chá*, tea). Which two nature components sit at its top and bottom to reveal its origin?",
        options: [
          "氵 (water) and 口 (mouth)",
          "饣 (food) and 米 (rice)",
          "火 (fire) and 皿 (dish)",
          "艹 (grass/leaves) on top and 木 (woody plant) at the bottom",
        ],
        answerIndex: 3,
        hints: [
          "Tea is brewed from leaves picked off a woody tea bush.",
          "Spot the three-stroke grass/plant radical **艹** right at the very top of **茶**!",
        ],
        explanation:
          "**茶** (*chá*) has the grass/leaf radical **艹** on top (young tea leaves) and **木** (woody plant/tree) at the bottom — literally 'leaves from a woody plant'. Students sometimes confuse **艹** (grass, 3 strokes) with **⺮** (bamboo, 6 strokes, as in **筷子**) or expect a water radical **氵** because tea is a drink.",
      },
      {
        id: "three-meals-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hungry-thirsty-full",
        question:
          "Which Mandarin sentence accurately translates *'After school finishes, my stomach is very hungry'*?",
        options: [
          "放学以后，我的肚子是很饿。",
          "放学以后，我的肚子很饿。",
          "放学以后，我的肚子有饿。",
          "放学以后，我的肚子很渴。",
        ],
        answerIndex: 1,
        hints: [
          "Remember that **饿** (*è*, hungry) is a stative adjective — it links directly with **很**, NEVER with **是** or **有**!",
          "Check the final character carefully: hungry (**饿**, **饣**) vs thirsty (**渴**, **氵**).",
        ],
        explanation:
          "**放学以后，我的肚子很饿。** links the subject (**我的肚子**, my stomach) directly to **很饿** with no **是**. Putting *是很饿* or *有饿* copies English 'is/have', while **很渴** means 'very thirsty' rather than hungry.",
      },
      {
        id: "three-meals-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "healthy-balanced-diet",
        question:
          "Which radical stands on the left side of **糖** (*táng*, sugar), and what historical food connection does it show?",
        options: [
          "米 (rice/grain radical), because traditional Chinese maltose sugar was made from grain",
          "氵 (water radical), because sugar only dissolves in cold drinks",
          "火 (fire radical), because sugar is always deep-fried in a wok",
          "⺮ (bamboo radical), because sugar was stored inside chopsticks",
        ],
        answerIndex: 0,
        hints: [
          "Look closely at the left side of **糖**: you already know this character from **米饭** and **粥**!",
          "Eliminate choices naming water (**氵**), fire (**火**), or bamboo (**⺮**).",
        ],
        explanation:
          "**糖** (*táng*) carries the grain/rice radical **米** on the left because traditional Chinese maltose sugar (**麦芽糖**) was produced from fermented grains. Learners often misremember it with **氵** because of its near-homophone **汤** (*tāng*, soup).",
      },
      {
        id: "three-meals-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meals-staples",
        question:
          "Which pairing accurately matches a Chinese cultural occasion or everyday situation to its classic food from this topic?",
        options: [
          "Chinese New Year (**春节**) → 比萨饼 (pizza)",
          "Feeling unwell (**生病**) → 炸鸡和冰可乐 (fried chicken and iced cola)",
          "Late-night hawker supper (**夜宵**) → 早餐套餐 (breakfast set)",
          "Feeling unwell (**生病**) → 一碗热粥 (a bowl of hot congee)",
        ],
        answerIndex: 3,
        hints: [
          "Think about what gentle, warming rice dish Chinese families serve when someone is ill (**生病的时候**).",
          "In Chinese tradition, **春节** (Chinese New Year) is famous for **饺子** (dumplings), not pizza!",
        ],
        explanation:
          "**生病的时候，喝一碗热粥很舒服** — warm congee (**热粥**) is easy to digest and comforting when someone is unwell. Deep-fried **炸鸡** and iced **可乐** are avoided when sick, and **春节** traditionally pairs with **饺子**, not pizza.",
      },
      {
        id: "three-meals-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meats-dishes",
        question:
          "Which Mandarin sentence correctly translates *'Mum made a steamed fish tonight'* with accurate verb and measure word?",
        options: [
          "妈妈今天晚上做了一个蒸鱼。",
          "妈妈今天晚上喝了一条蒸鱼。",
          "妈妈今天晚上做了一条蒸鱼。",
          "妈妈今天晚上有了两条蒸鱼。",
        ],
        answerIndex: 2,
        hints: [
          "Whole fish requires the long, flexible classifier **条** (*tiáo*), NOT generic **个**.",
          "'Made/cooked' is **做了** (*zuò le*) — check the verb and the quantity ('a' = **一**) carefully!",
        ],
        explanation:
          "**妈妈今天晚上做了一条蒸鱼。** uses **做了** (cooked/made) and the exact fish classifier **条** (**一条蒸鱼**). The traps are using generic *一个蒸鱼*, using the drink verb **喝** with solid fish, or writing *有了两条* (wrong verb and wrong quantity).",
      },
      {
        id: "three-meals-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "drinks-containers",
        question:
          "At dinner you have **一碗西红柿鸡蛋汤** (a bowl of tomato-egg soup) and **一杯冰豆浆** (a glass of iced soya milk). Which SINGLE Mandarin verb pairs naturally with BOTH items?",
        options: ["喝 (hē)", "吃 (chī)", "炒 (chǎo)", "蒸 (zhēng)"],
        answerIndex: 0,
        hints: [
          "**豆浆** is a liquid beverage, and how does Mandarin treat **汤** (*tāng*, soup)?",
          "Never fall for the English 'eat soup' trap!",
        ],
        explanation:
          "Mandarin uses **喝** (*hē*, to drink) for BOTH beverages (**喝豆浆**) and soups (**喝汤**). The classic English-transfer trap is choosing **吃** (*chī*) because English speakers say 'eat soup'.",
      },
      {
        id: "three-meals-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hungry-thirsty-full",
        question:
          "Choose the exact character pair that completes BOTH blanks naturally: **打完篮球以后，我很 ____，马上 ____ 了一瓶水。**",
        options: ["喝 …… 渴", "渴 …… 喝", "饿 …… 吃", "饱 …… 喝"],
        answerIndex: 1,
        hints: [
          "The first blank follows **很** (needs an adjective: 'very thirsty'), and the second blank precedes **了一瓶水** (needs a verb: 'drank a bottle of water').",
          "Water radical **氵** = thirsty (**渴**); mouth radical **口** = to drink (**喝**).",
        ],
        explanation:
          "After **很** you need the adjective **渴** (*kě*, thirsty — water radical **氵**), and before **了一瓶水** you need the verb **喝** (*hē*, drink — mouth radical **口**): **我很渴，马上喝了一瓶水。** Swapping **喝** and **渴** is one of the top Year 8 exam errors, and **饿……吃** mismatches **一瓶水**.",
      },
      {
        id: "three-meals-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "healthy-balanced-diet",
        question: "Which Mandarin phrase naturally translates **'very nutritious'**?",
        options: [
          "很油腻 (hěn yóunì)",
          "太甜了 (tài tián le)",
          "吃饱了 (chībǎo le)",
          "很有营养 (hěn yǒu yíngyǎng)",
        ],
        answerIndex: 3,
        hints: [
          "In Mandarin, **营养** (*yíngyǎng*, nutrition) is a noun, so 'nutritious' literally means 'has nutrition' (**有营养**).",
          "Eliminate words meaning greasy (**油腻**), sweet (**甜**), or full (**饱**).",
        ],
        explanation:
          "**很有营养** (*hěn yǒu yíngyǎng*, literally 'very much has nutrition') is the idiomatic Mandarin way to say 'very nutritious'. Students sometimes drop **有** (writing unnatural *很营养*) or confuse **营养** with negative diet adjectives like **油腻** (greasy) and **甜** (sweet).",
      },
      {
        id: "three-meals-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "meals-staples",
        question:
          "Read the Singapore kopitiam breakfast board:\n**「早点套餐：$4.50 — 两片咖椰烤面包 + 两个鸡蛋 + 一杯热咖啡或热茶」**\nUncle Tan buys **两份** (two sets) for himself and Auntie. What is on their tray and how much does he pay?",
        options: [
          "2 slices of kaya toast, 2 eggs, 1 hot drink — $4.50",
          "2 slices of kaya toast, 4 eggs, 2 glasses of juice — $8.50",
          "4 slices of kaya toast, 4 eggs, 2 hot drinks (coffee or tea) — $9.00",
          "4 steamed buns, 4 eggs, 2 bowls of congee — $9.00",
        ],
        answerIndex: 2,
        hints: [
          "**两份** means TWO complete sets, so double every single item AND double the price $4.50!",
          "Check the food words carefully: **咖椰烤面包** = kaya toast, **鸡蛋** = eggs, **热咖啡或热茶** = hot coffee or hot tea.",
        ],
        explanation:
          "One set includes 2 slices of kaya toast (**两片咖椰烤面包**), 2 eggs (**两个鸡蛋**), and 1 hot coffee or tea for $4.50. Doubling for **两份** gives **4 slices of kaya toast, 4 eggs, 2 hot drinks** and 2 × $4.50 = **$9.00**. A common mistake is forgetting to double the toast slices or misreading **烤面包** as steamed buns (**包子**).",
      },
      {
        id: "three-meals-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "meats-dishes",
        question:
          "Compare the two classic dish names **牛肉面** (*niúròumiàn*, beef noodles) and **鸡饭** (*jīfàn*, chicken rice). Which linguistic observation is accurate?",
        options: [
          "**牛肉面** keeps **肉** between **牛** and **面**, whereas **鸡饭** drops **肉** naturally while still naming a chicken dish",
          "Both dish names drop **肉** because Mandarin never includes **肉** inside compound dish names",
          "**鸡饭** is a vegetarian egg-rice dish containing no chicken meat at all",
          "**牛肉面** always uses the flat-plate classifier **盘** (*一盘牛肉面*) rather than **碗**",
        ],
        answerIndex: 0,
        hints: [
          "Look character by character at **牛-肉-面** (3 characters) vs **鸡-饭** (2 characters).",
          "Also check how **牛肉面** is actually served — in a deep soup bowl (**碗**), not a flat plate!",
        ],
        explanation:
          "In everyday menus, **牛肉面** keeps **肉** (dropping it to *牛面* sounds unnatural), while Singapore's **鸡饭** (**海南鸡饭**) compactly pairs **鸡 + 饭** without **肉**. Saying *牛肉面* takes **盘** is a classifier trap — noodles in broth always take **碗** (**一碗牛肉面**).",
      },
      {
        id: "three-meals-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "drinks-containers",
        question:
          "At a family restaurant, four diners order: **两瓶冰水** ($2.50 each), **一杯绿茶** ($2.00), **两杯珍珠奶茶** ($4.50 each), and **一碗鸡汤** ($6.00). What is the total cost of their drinks and soup?",
        options: ["$15.00", "$18.00", "$20.00", "$22.00"],
        answerIndex: 3,
        hints: [
          "Watch every **两** (= 2): there are 2 bottles of iced water AND 2 cups of pearl milk tea!",
          "Calculate (2 × $2.50) + $2.00 + (2 × $4.50) + $6.00.",
        ],
        explanation:
          "Subtotals: **两瓶冰水** = 2 × $2.50 = $5.00; **一杯绿茶** = $2.00; **两杯珍珠奶茶** = 2 × $4.50 = $9.00; **一碗鸡汤** = $6.00. Total = $5 + $2 + $9 + $6 = **$22.00**. The $15.00 distractor traps learners who add the unit prices ($2.50 + $2 + $4.50 + $6) without multiplying by **两**.",
      },
      {
        id: "three-meals-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hungry-thirsty-full",
        question:
          "Read the dinner-table exchange:\n— **小丽，菜不多，多吃一点儿！再来一碗米饭吧！**\n— **谢谢阿姨，菜真好吃！可是我已经吃饱了，实在吃不下了。**\nWhat is happening in this conversation?",
        options: [
          "Xiao Li complains that there are too few dishes on the table",
          "The aunt modestly encourages Xiao Li to eat more, and Xiao Li praises the food while politely declining another bowl because she is full",
          "The aunt asks Xiao Li to go to the kitchen and cook another pot of rice",
          "Xiao Li says she is still hungry and requests noodles instead of white rice",
        ],
        answerIndex: 1,
        hints: [
          "In Chinese hospitality, hosts modestly say **菜不多，多吃一点儿！** even when the table is loaded with dishes.",
          "Look at Xiao Li's reply: **谢谢阿姨，菜真好吃！可是我已经吃饱了**.",
        ],
        explanation:
          "The host uses the traditional modest hospitality line **菜不多，多吃一点儿！** ('There aren't many dishes — eat plenty!') and offers another bowl of rice; Xiao Li warmly compliments the dishes (**菜真好吃**) and politely declines because she is already full (**我已经吃饱了**). Taking **菜不多** literally as a complaint from Xiao Li is a classic cultural trap.",
      },
      {
        id: "three-meals-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "healthy-balanced-diet",
        question:
          "Read the school canteen announcement:\n**「本周起，学校食堂把炸薯条换成炒青菜，把甜可乐换成新鲜橙汁和温水，帮助学生做到营养均衡。」**\nWhat change is the canteen introducing this week?",
        options: [
          "Adding extra deep-fried chips and sweet cola to every lunch tray",
          "Closing the canteen so students must buy fast food outside school",
          "Replacing deep-fried chips and sweet cola with stir-fried greens, fresh orange juice and warm water for a balanced diet",
          "Serving only plain congee and bread with no fruit or vegetables",
        ],
        answerIndex: 2,
        hints: [
          "**把 A 换成 B** means 'replace A with B'.",
          "Decode the swaps: **炸薯条** (fries) → **炒青菜** (stir-fried greens); **甜可乐** (sweet cola) → **新鲜橙汁和温水** (fresh orange juice and warm water).",
        ],
        explanation:
          "The pattern **把 A 换成 B** explains that the canteen is replacing deep-fried chips (**炸薯条**) and sweet cola (**甜可乐**) with stir-fried greens (**炒青菜**), fresh orange juice (**新鲜橙汁**), and warm water (**温水**) to promote **营养均衡** (a nutritionally balanced diet). A frequent trap is reversing A and B and thinking chips and cola are being added.",
      },
    ],
  },
  {
    id: "three-meals-m5",
    title: "Paper 5 · School Canteen Life, Appetite & Grammar Diagnosis",
    questions: [
      {
        id: "three-meals-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "meals-staples",
        question: "Which Mandarin word means **fast food** (literally 'fast meal')?",
        options: [
          "零食 (língshí)",
          "甜点 (tiándiǎn)",
          "快餐 (kuàicān)",
          "主食 (zhǔshí)",
        ],
        answerIndex: 2,
        hints: ["Combine **快** (*kuài*, fast) + **餐** (*cān*, meal)."],
        explanation:
          "**快餐** (*kuàicān*) literally means 'fast meal' — i.e. fast food. Don't mix it up with **零食** (between-meal snacks), **甜点** (dessert), or **主食** (staple food).",
      },
      {
        id: "three-meals-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "meats-dishes",
        question: "What does the cooking verb **蒸** (*zhēng*) mean in **蒸鱼** and **蒸包子**?",
        options: ["to steam", "to deep-fry", "to roast", "to stir-fry"],
        answerIndex: 0,
        hints: ["Notice the four fire-dots **灬** at the bottom heating water into rising vapour."],
        explanation:
          "**蒸** (*zhēng*) means 'to steam' (**蒸鱼** steamed fish, **蒸包子** steamed buns). Students sometimes mix up **蒸** with **炸** (deep-fry), **烤** (roast), or **炒** (stir-fry), which all use left-side **火** for dry or oil heat.",
      },
      {
        id: "three-meals-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "drinks-containers",
        question: "Which container classifier is used for **a bottle of** water or cola?",
        options: ["碗 (wǎn)", "盘 (pán)", "盒 (hé)", "瓶 (píng)"],
        answerIndex: 3,
        hints: ["Picture a capped plastic or glass bottle (**一__水**, **两__可乐**)."],
        explanation:
          "**瓶** (*píng*) means 'bottle' (**一瓶水**, **两瓶可乐**). A common slip is swapping it with **盒** (carton/box), **碗** (bowl), or **盘** (plate).",
      },
      {
        id: "three-meals-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "hungry-thirsty-full",
        question: "What does **饱** (*bǎo*) mean inside the phrase **我吃饱了**?",
        options: ["hungry", "full (after eating)", "thirsty", "tired"],
        answerIndex: 1,
        hints: ["Look at the food radical **饣** + **包** (wrap/stuffed full)."],
        explanation:
          "**饱** (*bǎo*) means 'full after eating', so **我吃饱了** means 'I am full!'. Learners sometimes confuse **饱** with its opposite **饿** (*è*, hungry) because both begin with the food radical **饣**.",
      },
      {
        id: "three-meals-m5-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "healthy-balanced-diet",
        question: "What does **零食** (*língshí*) mean in the advice **少吃零食，多吃水果**?",
        options: ["vegetables", "staple foods", "snacks (between meals)", "clear soup"],
        answerIndex: 2,
        hints: ["You are advised to eat LESS (**少吃**) of these between main meals, and MORE fruit!"],
        explanation:
          "**零食** (*língshí*) means 'snacks eaten between meals'. Don't confuse **零食** with **主食** (*zhǔshí*, main staple food) even though both end in **食** (*shí*, food).",
      },
      {
        id: "three-meals-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meals-staples",
        question:
          "Look at the final character in **比萨饼** (*bǐsàbǐng*, pizza). Why does **饼** (*bǐng*) carry the left-hand radical **饣**?",
        options: [
          "Because pizza is traditionally eaten only for breakfast",
          "Because **饣** marks all European loanwords in Mandarin",
          "Because **饣** represents melted cheese and tomato sauce",
          "Because **饣** is the food radical used in cooked flour and flatbread words like **饼**",
        ],
        answerIndex: 3,
        hints: [
          "Recall what **饣** (*shí*) signifies across **饭**, **饺**, **馒**, and **饼**.",
          "**比萨** borrows the sound of 'pizza', while **饼** tells you the food category ('flatbread/pie').",
        ],
        explanation:
          "**饼** (*bǐng*, flatbread/cake/pie) carries the food radical **饣** (from **食**), signalling cooked grain/flour foods — just like **饭**, **饺**, and **馒**. It is not a special radical for foreign loanwords (that role is commonly played by **口**, as in **咖啡**).",
      },
      {
        id: "three-meals-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meats-dishes",
        question:
          "Which cooking verb is pronounced in the **2nd tone** (*zhá*) and names the method used to cook **炸鸡** (crispy fried chicken)?",
        options: ["煮 (zhǔ)", "炸 (zhá)", "蒸 (zhēng)", "烤 (kǎo)"],
        answerIndex: 1,
        hints: [
          "Match the Pinyin tone carefully: *zhǔ* is 3rd tone, *zhēng* is 1st tone, *kǎo* is 3rd tone.",
          "Look for the left-side fire radical **火** used for deep-frying in oil.",
        ],
        explanation:
          "**炸** (*zhá*, 2nd tone in cooking) means 'to deep-fry', giving **炸鸡** (fried chicken) and **炸薯条** (chips/fries). Students frequently confuse **炸** (*zhá*) with **煮** (*zhǔ*, boil) or **蒸** (*zhēng*, steam) because all three start with the *zh-* initial.",
      },
      {
        id: "three-meals-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "drinks-containers",
        question:
          "Look at the bottom component **皿** (*mǐn*) of the classifier **盘** (*pán*, plate, as in **一盘饺子**). What does **皿** depict?",
        options: [
          "A shallow dish or serving vessel",
          "Three drops of flowing liquid water",
          "Tall green bamboo shoots",
          "Flames burning underneath a pot",
        ],
        answerIndex: 0,
        hints: [
          "Picture the shape of a flat serving plate holding fried rice or dumplings.",
          "Contrast **皿** (dish) with **氵** (water), **⺮** (bamboo), and **灬** (fire-dots).",
        ],
        explanation:
          "**皿** (*mǐn*) is the traditional dish/vessel radical at the base of **盘** (*pán*, plate), making it easy to remember that **盘** counts plated dishes (**一盘炒饭**, **一盘饺子**, **一盘鸡饭**). Learners sometimes confuse it with **灬** (fire-dots) because both sit at the bottom of a character.",
      },
      {
        id: "three-meals-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hungry-thirsty-full",
        question:
          "Which sentence uses **用** (*yòng*, to use) with **筷子** (*kuàizi*, chopsticks) in completely natural Mandarin word order?",
        options: [
          "我的英国朋友吃面条用筷子。",
          "我的英国朋友很会筷子用。",
          "我的英国朋友很会用筷子。",
          "我的英国朋友是用筷子。",
        ],
        answerIndex: 2,
        hints: [
          "In Mandarin, **很会 + Verb + Object** means 'very good at doing something' (**很会用筷子**).",
          "Eliminate sentences that put **用筷子** AFTER **吃面条**, reverse **用** and **筷子**, or insert **是** before **用**.",
        ],
        explanation:
          "**我的英国朋友很会用筷子。** ('My British friend is very good at using chopsticks') puts **用** directly before its object **筷子** and uses **很会** cleanly. Putting *用筷子* after *吃面条* copies English 'eat noodles with chopsticks', and inserting *是* before *用* is ungrammatical.",
      },
      {
        id: "three-meals-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "healthy-balanced-diet",
        question:
          "The school nurse puts up a banner reading **「一日三餐都要按时吃。」** (*Yī rì sān cān dōu yào ànshí chī.*) What advice is she giving students?",
        options: [
          "Eat only sweet snacks between morning lessons",
          "Drink strong coffee alongside every single meal",
          "Skip dinner completely whenever lunch is big",
          "Eat all three daily meals regularly on time",
        ],
        answerIndex: 3,
        hints: [
          "**一日三餐** = three meals a day; **都要** = all should; **按时** (*ànshí*) = on time.",
          "Look for the answer covering ALL three meals rather than skipping one.",
        ],
        explanation:
          "**一日三餐都要按时吃。** advises students to eat all three daily meals (**一日三餐**) on time (**按时吃**). Skipping meals or replacing meals with snacks contradicts both **都** ('all') and **按时** ('on time').",
      },
      {
        id: "three-meals-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meals-staples",
        question:
          "Which formal/menu pair correctly means **lunch** and **dinner** on a hotel restaurant sign?",
        options: [
          "午餐 (wǔcān) and 晚餐 (wǎncān)",
          "早饭 (zǎofàn) and 夜宵 (yèxiāo)",
          "炒饭 (chǎofàn) and 鸡饭 (jīfàn)",
          "零食 (língshí) and 甜点 (tiándiǎn)",
        ],
        answerIndex: 0,
        hints: [
          "Formal written/menu meal words pair **午** (noon) and **晚** (evening) with **餐** (*cān*).",
          "Rule out everyday dish names (**炒饭 / 鸡饭**) and snack words (**零食 / 甜点**).",
        ],
        explanation:
          "**午餐** (*wǔcān*, lunch) and **晚餐** (*wǎncān*, dinner) are the formal/menu counterparts of spoken **午饭** and **晚饭**. A common trap is picking **炒饭** and **鸡饭** just because they end in **饭**, even though they name rice dishes rather than mealtimes.",
      },
      {
        id: "three-meals-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meats-dishes",
        question:
          "Break down the popular hawker dish **蛋炒饭** (*dànchǎofàn*) character by character. What does each character mean?",
        options: [
          "蛋 (wheat flour) + 炒 (steam) + 饭 (noodles)",
          "蛋 (egg) + 炒 (stir-fry) + 饭 (cooked rice)",
          "蛋 (chicken) + 炒 (boil) + 饭 (soup)",
          "蛋 (prawn) + 炒 (roast) + 饭 (bread)",
        ],
        answerIndex: 1,
        hints: [
          "**蛋** comes from **鸡蛋** (*jīdàn*, chicken egg).",
          "**炒** (*chǎo*, fire radical **火**) means stir-fry, and **饭** (*fàn*) means cooked rice.",
        ],
        explanation:
          "**蛋** (egg) + **炒** (stir-fry) + **饭** (cooked rice) = **蛋炒饭** (egg fried rice). Students occasionally confuse **饭** (cooked rice) with **面** (noodles/wheat) or mix up **炒** (stir-fry) with **蒸** (steam).",
      },
      {
        id: "three-meals-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "drinks-containers",
        question:
          "Why do BOTH characters in **咖啡** (*kāfēi*, coffee) carry the mouth radical **口** on the left?",
        options: [
          "Because coffee is always eaten using a spoon",
          "Because coffee beans only grow next to rivers",
          "Because coffee is always served iced in China",
          "Because Mandarin frequently adds **口** to signal phonetic loanwords borrowed from foreign sounds",
        ],
        answerIndex: 3,
        hints: [
          "Say *kāfēi* aloud and compare it with English 'coffee'!",
          "Mandarin uses **口** on many sound-borrowed words so readers know to read the syllable phonetically rather than literally.",
        ],
        explanation:
          "Both **咖** and **啡** carry the mouth radical **口** because **咖啡** (*kāfēi*) is a phonetic loanword approximating the sound of 'coffee'. Learners sometimes mistakenly think **口** here means 'to chew' or confuse it with the water radical **氵** found in liquid words like **汤** and **汁**.",
      },
      {
        id: "three-meals-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hungry-thirsty-full",
        question: "Read the four sentences carefully. Which SINGLE sentence contains a grammar error?",
        options: [
          "我早上七点吃了早饭。",
          "弟弟踢完足球以后非常渴。",
          "妈妈中午在公司有午饭。",
          "请大家慢用！",
        ],
        answerIndex: 2,
        hints: [
          "Check every meal verb carefully: do you **吃** or **有** lunch in Mandarin?",
          "Verify that time (**早上七点**, **中午**) and place (**在公司**) come before the verb.",
        ],
        explanation:
          "*妈妈中午在公司有午饭。* is ungrammatical because Mandarin never translates 'have lunch' with **有** (*yǒu*, possess); it must be **妈妈中午在公司吃午饭。** All three other sentences use **吃了早饭**, **非常渴** (no **是**), and **请大家慢用！** cleanly.",
      },
      {
        id: "three-meals-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "healthy-balanced-diet",
        question:
          "Choose the best connector pair to complete the sentence: **________ 牛奶、鸡蛋和鱼很有营养，________ 我们应该经常吃。**",
        options: [
          "因为 …… 所以 ……",
          "虽然 …… 但是 ……",
          "还是 …… 或者 ……",
          "一边 …… 一边 ……",
        ],
        answerIndex: 0,
        hints: [
          "Clause 1 gives the REASON ('milk, eggs and fish are very nutritious'), and Clause 2 gives the RESULT ('we should eat them often').",
          "Does this sentence show cause-and-effect or contrast?",
        ],
        explanation:
          "**因为……所以……** ('because…, therefore…') links a positive reason (**很有营养**) to its logical action (**我们应该经常吃**). A tempting distractor is **虽然……但是……** ('although…, however…'), which is reserved for contrasting ideas like 'tasty, *yet* too greasy'.",
      },
      {
        id: "three-meals-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "meals-staples",
        question:
          "Read the passage about family staple foods (**主食**):\n**「我们家很特别：爸爸是北方人，晚饭最爱吃面条和饺子；妈妈是南方人，晚饭一定要吃米饭和热汤；我最喜欢吃蛋炒饭！」**\nWhich statement is TRUE according to the passage?",
        options: [
          "Dad is from southern China and insists on white rice every night",
          "Dad prefers northern wheat staples like noodles and dumplings, while Mum insists on cooked rice and hot soup",
          "Mum refuses to drink soup at dinner and only eats plain steamed buns",
          "Everyone in the family eats the exact same staple food every evening",
        ],
        answerIndex: 1,
        hints: [
          "Match **北方人** (northerner → **爸爸**) with **面条和饺子**, and **南方人** (southerner → **妈妈**) with **米饭和热汤**.",
          "Notice the writer prefers **蛋炒饭** (egg fried rice), so they do NOT all choose the same staple!",
        ],
        explanation:
          "The passage states that Dad is from northern China (**北方人**) and loves **面条和饺子** (noodles and dumplings), while Mum is from southern China (**南方人**) and always wants **米饭和热汤** (cooked rice and hot soup). Reversing Dad's and Mum's regions is the main reading-comprehension trap.",
      },
      {
        id: "three-meals-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "meats-dishes",
        question:
          "At a Beijing restaurant, four friends check the menu:\n**北京烤鸭：$38 · 清蒸鱼：$24 · 西红柿炒鸡蛋：$12 · 一盘炒青菜：$10 · 米饭：每碗$1.50**\nIf they order ONE of each dish plus **四碗米饭**, how much is the total bill?",
        options: ["$84.00", "$85.50", "$90.00", "$96.00"],
        answerIndex: 2,
        hints: [
          "First sum the four main dishes: $38 + $24 + $12 + $10.",
          "Then calculate **四碗米饭** (4 bowls of rice) at $1.50 per bowl (**每碗$1.50**) and add it on!",
        ],
        explanation:
          "The four dishes total $38 + $24 + $12 + $10 = $84.00, and **四碗米饭** = 4 × $1.50 = $6.00, giving $84.00 + $6.00 = **$90.00**. Choosing $85.50 traps students who add only one bowl of rice ($1.50) instead of multiplying by **四** (4), while $84.00 forgets the rice completely.",
      },
      {
        id: "three-meals-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "drinks-containers",
        question:
          "Read the café dialogue carefully:\n— **请问，你们有西瓜汁吗？**\n— **不好意思，今天没有西瓜汁，不过有新鲜的苹果汁和橙汁，还有冰绿茶。**\n— **那给我一杯苹果汁和两瓶冰水吧。**\nWhat will the customer actually be served?",
        options: [
          "One glass of apple juice and two bottles of iced water",
          "One glass of watermelon juice and two cups of iced green tea",
          "Two glasses of fresh orange juice and one bottle of iced water",
          "One carton of apple juice and two bowls of hot soup",
        ],
        answerIndex: 0,
        hints: [
          "The café does NOT have **西瓜汁** (watermelon juice) today — read the customer's FINAL line!",
          "Translate **一杯苹果汁** and **两瓶冰水** carefully, checking both quantities and containers.",
        ],
        explanation:
          "Because watermelon juice (**西瓜汁**) is unavailable today (**今天没有**), the customer orders **一杯苹果汁和两瓶冰水** — one glass of apple juice and two bottles of iced water. Picking watermelon juice or green tea falls into the classic listening/reading distractor trap of grabbing an item mentioned earlier rather than what was finally ordered.",
      },
      {
        id: "three-meals-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hungry-thirsty-full",
        question:
          "A student writes two sentences in an exam journal:\n**「今天中午十二点我吃饱了在食堂。晚上六点半我是很饿。」**\nHow many grammar errors appear across BOTH sentences, and what are they?",
        options: [
          "Zero errors — both sentences are completely idiomatic Mandarin",
          "One error — **吃饱了** can only be used after dinner, not lunch",
          "One error — **晚上六点半** must be placed at the very end after **很饿**",
          "Two errors — **在食堂** must stand BEFORE **吃饱了** (STPV), and **是** must be removed before **很饿**",
        ],
        answerIndex: 3,
        hints: [
          "Inspect Sentence 1 for STPV word order: where is the place phrase **在食堂** sitting?",
          "Inspect Sentence 2 right before the stative adjective **很饿**: which banned copula verb sneaked in?",
        ],
        explanation:
          "There are TWO classic errors: (1) in Sentence 1, place (**在食堂**) sits after the verb instead of before it (**今天中午十二点我在食堂吃饱了。**); (2) in Sentence 2, **是** is wrongly placed before the adjective **很饿** (**晚上六点半我很饿。**). Spotting only one of the two traps is a frequent IGCSE editing slip.",
      },
      {
        id: "three-meals-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "healthy-balanced-diet",
        question:
          "Read the Year 8 health survey report:\n**「班里三十个同学中，二十个人每天都吃早饭，六个人有时候不吃早饭，四个人从来不吃早饭。老师说，不吃早饭不但容易累，而且上课不能专心。」**\nHow many students in the class do NOT eat breakfast every single day?",
        options: ["4 students", "10 students", "20 students", "26 students"],
        answerIndex: 1,
        hints: [
          "Two groups do NOT eat breakfast every single day: those who skip it sometimes (**六个人有时候不吃早饭**) AND those who never eat it (**四个人从来不吃早饭**).",
          "Check with the total of **三十个同学** (30): 30 − 20 = ?",
        ],
        explanation:
          "Out of **三十个** (30) classmates, **二十个** (20) eat breakfast every day, leaving **六个** (6 who sometimes skip) + **四个** (4 who never eat breakfast) = **10 students** who do not eat breakfast daily. Picking 4 catches learners who only count **从来不吃** ('never eat') and overlook **有时候不吃** ('sometimes skip').",
      },
    ],
  },
  {
    id: "three-meals-m6",
    title: "Paper 6 · IGCSE Reading, Diet Evaluation & Mastery",
    questions: [
      {
        id: "three-meals-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "meals-staples",
        question:
          "What does **甜点** (*tiándiǎn*) mean in the sentence **吃完晚饭以后，我想吃一点儿甜点**?",
        options: ["dessert", "fried rice", "clear soup", "breakfast"],
        answerIndex: 0,
        hints: ["**甜** (*tián*) means 'sweet' — what sweet course comes after dinner?"],
        explanation:
          "**甜点** (*tiándiǎn*) means 'dessert / sweet treat' (**甜** = sweet). Don't confuse it with **早点** (breakfast snacks) or **炒饭** (fried rice).",
      },
      {
        id: "three-meals-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "meats-dishes",
        question: "Which Mandarin word means **seafood**?",
        options: [
          "牛肉 (niúròu)",
          "鸡饭 (jīfàn)",
          "海鲜 (hǎixiān)",
          "青菜 (qīngcài)",
        ],
        answerIndex: 2,
        hints: ["Combine **海** (*hǎi*, sea) + **鲜** (*xiān*, fresh)."],
        explanation:
          "**海鲜** (*hǎixiān*, literally 'sea fresh') means 'seafood'. **牛肉** is beef, **鸡饭** is chicken rice, and **青菜** is green vegetables.",
      },
      {
        id: "three-meals-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "drinks-containers",
        question:
          "Which container measure word is standard for **a bowl of** rice, noodles, soup, or congee?",
        options: ["盘 (pán)", "碗 (wǎn)", "瓶 (píng)", "盒 (hé)"],
        answerIndex: 1,
        hints: ["Think of **一__米饭**, **一__面条**, **一__汤**, and **一__粥**."],
        explanation:
          "**碗** (*wǎn*) is the container classifier for deep bowls (**一碗米饭**, **一碗面条**, **一碗汤**, **一碗粥**). A frequent mix-up is choosing **盘** (*pán*, flat plate), which suits fried rice (**一盘炒饭**) or dumplings (**一盘饺子**) rather than soup or noodles.",
      },
      {
        id: "three-meals-m6-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "hungry-thirsty-full",
        question:
          "How do you say **'I am thirsty (now)!'** (expressing a new feeling) in natural Mandarin?",
        options: ["我是渴了。", "我很喝了。", "我有渴了。", "我渴了。"],
        answerIndex: 3,
        hints: ["Pair **我** + **渴** (water radical **氵**) + sentence-final **了** — with NO **是** or **有**!"],
        explanation:
          "**我渴了。** (*Wǒ kě le.*) uses **渴** (water radical **氵** = thirsty) plus change-of-state **了** without **是** or **有**. Traps include inserting **是** (*我是渴了*) or choosing the verb **喝** (mouth radical **口**, to drink).",
      },
      {
        id: "three-meals-m6-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "healthy-balanced-diet",
        question: "What is the exact opposite of **对身体好** (*duì shēntǐ hǎo*, good for one's health)?",
        options: [
          "对身体不好 (duì shēntǐ bù hǎo)",
          "很有营养 (hěn yǒu yíngyǎng)",
          "营养均衡 (yíngyǎng jūnhéng)",
          "吃饱了 (chībǎo le)",
        ],
        answerIndex: 0,
        hints: ["Negate **好** (*hǎo*) directly with **不** (*bù*) inside the same fixed frame!"],
        explanation:
          "**对身体不好** (*duì shēntǐ bù hǎo*) means 'bad for one's health' — simply place **不** directly before **好**. **很有营养** ('very nutritious') and **营养均衡** ('nutritionally balanced') are positive health expressions.",
      },
      {
        id: "three-meals-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meals-staples",
        question:
          "In the words **面条** (*miàntiáo*, noodles) and **面包** (*miànbāo*, bread), what core ingredient does the shared first character **面** (*miàn*) point to?",
        options: [
          "Cooked white rice grains",
          "Wheat flour or dough",
          "Fresh sea fish and prawns",
          "Clear boiling vegetable broth",
        ],
        answerIndex: 1,
        hints: [
          "Compare the **米** family (**米饭**, **粥**) with the **面** family (**面条**, **面包**).",
          "Both noodles and bread are made by kneading flour into dough!",
        ],
        explanation:
          "**面** (*miàn*) signifies wheat flour/dough — combining with **条** (long strips) for **面条** (noodles) and with **包** (bun/loaf) for **面包** (bread). Mixing up **面** (wheat flour) with **米** (rice) causes learners to confuse **米饭**, **面条**, and **面包**.",
      },
      {
        id: "three-meals-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meats-dishes",
        question:
          "Which Mandarin sentence accurately translates *'Going to East Coast Park, you can eat delicious seafood'*?",
        options: [
          "去东海岸公园可以喝美味的海鲜。",
          "去东海岸公园可以有美味的海鲜。",
          "去东海岸公园可以吃美味的一条海鲜。",
          "去东海岸公园可以吃美味的海鲜。",
        ],
        answerIndex: 3,
        hints: [
          "Solid food like **海鲜** (seafood) pairs with the verb **吃**, NOT **喝** or **有**.",
          "Also check whether **海鲜** (a collective noun for seafood) can take **一条**!",
        ],
        explanation:
          "**去东海岸公园可以吃美味的海鲜。** pairs **吃** cleanly with **美味的海鲜** (delicious seafood). Using **喝** (drink) or **有** (possess) is a verb error, and *一条海鲜* misuses **条** (which applies to a whole individual fish, **一条鱼**, not the category noun **海鲜**).",
      },
      {
        id: "three-meals-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "drinks-containers",
        question:
          "Why MUST the Pinyin for **绿茶** (green tea) keep the umlaut vowel **ü** (*lǜchá*) instead of dropping the two dots to write *lùchá*?",
        options: [
          "Because every tea word in Mandarin must be spelled with **ü**",
          "Because **ü** only marks a polite request at a restaurant table",
          "Because *lǜ* (**绿**, green) and *lù* (**路**, road) are completely different Mandarin syllables with different meanings",
          "Because *lǜ* is a borrowed English spelling rule for cold beverages",
        ],
        answerIndex: 2,
        hints: [
          "In Mandarin phonology, **u** and **ü** are two separate vowels, not decorative marks!",
          "Think about what happens when you type `lu` instead of `lǜ` on a Pinyin keyboard.",
        ],
        explanation:
          "In Mandarin, **ü** and **u** are distinct vowels: *lǜ* means **绿** (green), whereas *lù* means **路** (road) or **陆** (land). Dropping the umlaut dots is one of the most common Year 8 Pinyin mistakes and produces completely wrong characters.",
      },
      {
        id: "three-meals-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hungry-thirsty-full",
        question:
          "Which measure-word pairing matches **勺子** (*sháozi*, spoon) and **筷子** (*kuàizi*, chopsticks) accurately?",
        options: [
          "一把勺子 · 一双筷子",
          "一双勺子 · 一把筷子",
          "一条勺子 · 一碗筷子",
          "一盘勺子 · 一盒筷子",
        ],
        answerIndex: 0,
        hints: [
          "Objects you grasp by a handle (spoons, umbrellas, knives) take **把** (*bǎ*).",
          "Items that come in matching pairs (chopsticks, shoes, socks) take **双** (*shuāng*).",
        ],
        explanation:
          "**一把勺子** (*yī bǎ sháozi*, a spoon — **把** for handled tools) and **一双筷子** (*yī shuāng kuàizi*, a pair of chopsticks — **双** for pairs) are the exact idiomatic classifiers. Swapping **把** and **双** or defaulting to container words (**碗 / 盘**) is a classic measure-word trap.",
      },
      {
        id: "three-meals-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "healthy-balanced-diet",
        question:
          "Why does an IGCSE 0547 examiner award higher marks to **「我很少吃汉堡包，因为虽然很好吃，但是太油腻了，对身体不好。」** than to **「我吃面包、鸡蛋、米饭、鸡肉、牛肉和面条。」**?",
        options: [
          "Because the first sentence lists a longer catalogue of staple foods",
          "Because the first sentence evaluates food using connectors (**因为 / 虽然……但是**) and health reasons (**太油腻 / 对身体不好**) instead of merely listing nouns",
          "Because the second sentence uses **吃** ungrammatically with rice and noodles",
          "Because IGCSE 0547 rubrics forbid writing about **米饭** and **鸡蛋**",
        ],
        answerIndex: 1,
        hints: [
          "Compare what each sentence *does*: one gives a reasoned opinion, while the other is just a shopping list!",
          "Recall our IGCSE Exam Mistakes checklist in the guide.",
        ],
        explanation:
          "IGCSE examiners reward developed opinions, connectors (**因为**, **虽然……但是**), and health justifications (**太油腻了**, **对身体不好**) far above bare food lists. Listing six food nouns accurately is grammatically valid, yet stays at a basic band without reasons or evaluation.",
      },
      {
        id: "three-meals-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meals-staples",
        question:
          "Which Mandarin sentence correctly translates *'My older sister brought a sandwich to school'*?",
        options: [
          "姐姐带了一碗三明治去学校。",
          "姐姐喝了一个三明治去学校。",
          "姐姐带了一个三明治去学校。",
          "姐姐带了一双三明治去学校。",
        ],
        answerIndex: 2,
        hints: [
          "'Brought' = **带了** (*dài le*), NOT **喝了** (drank).",
          "A sandwich (**三明治**) takes the individual-item classifier **个** (*gè*), not **碗** (bowl) or **双** (pair).",
        ],
        explanation:
          "**姐姐带了一个三明治去学校。** pairs **带了** (brought) with **一个三明治** (a sandwich). Over-applying container classifiers like **碗** (bowl) or pair classifiers like **双** (chopsticks/shoes) to solid items like sandwiches is a common distractor trap.",
      },
      {
        id: "three-meals-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "meats-dishes",
        question:
          "Using the cooking verbs and seafood vocabulary in this topic, decode the restaurant dish **清蒸虾** (*qīngzhēng xiā*). What dish is it?",
        options: [
          "deep-fried chicken wings",
          "stir-fried beef noodles",
          "roasted duck slices",
          "lightly steamed prawns",
        ],
        answerIndex: 3,
        hints: [
          "Spot the two core characters you know inside **清蒸虾**: **蒸** (*zhēng*, four fire-dots **灬**) and **虾** (*xiā*).",
          "**清蒸** also appears in **清蒸鱼** (lightly steamed fish)!",
        ],
        explanation:
          "**清蒸** means 'lightly steamed' (**蒸** = steam) and **虾** (*xiā*) means 'prawns/shrimp', so **清蒸虾** is lightly steamed prawns. Students who miss the **灬** radical on **蒸** often confuse it with deep-frying (**炸**) or roasting (**烤**).",
      },
      {
        id: "three-meals-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "drinks-containers",
        question:
          "Compare the two drink orders **两碗热豆浆** and **两杯冰可乐**. Which English translation matches EVERY temperature, container, and drink accurately?",
        options: [
          "Two plates of iced soya milk and two bottles of hot cola",
          "Two bowls of hot soya milk and two cups/glasses of iced cola",
          "Two cups of warm cow's milk and two cartons of iced green tea",
          "Two bottles of hot soya milk and two bowls of iced cola",
        ],
        answerIndex: 1,
        hints: [
          "Check each container: **碗** = bowl, **杯** = cup/glass.",
          "Check each temperature and drink: **热豆浆** = hot soya milk, **冰可乐** = iced cola.",
        ],
        explanation:
          "**两碗热豆浆** = two bowls (**碗**) of hot (**热**) soya milk (**豆浆**), and **两杯冰可乐** = two cups/glasses (**杯**) of iced (**冰**) cola (**可乐**). Mixing up **豆浆** (soya milk) with **牛奶** (cow's milk) or swapping **碗** and **杯** are the main traps.",
      },
      {
        id: "three-meals-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hungry-thirsty-full",
        question:
          "Which sentence accurately translates *'Before dinner, I first had a bowl of tomato and egg soup'*?",
        options: [
          "晚饭前我先喝了一碗西红柿鸡蛋汤。",
          "晚饭前我先吃了一盘西红柿鸡蛋汤。",
          "我先喝了一碗西红柿鸡蛋汤在晚饭前。",
          "晚饭前我先有了一碗西红柿鸡蛋汤。",
        ],
        answerIndex: 0,
        hints: [
          "Check ALL three rules at once: time (**晚饭前**) BEFORE the verb, verb **喝** (never **吃** or **有**) for soup, and container **碗** (bowl)!",
          "Eliminate any choice with *吃汤*, *有汤*, *一盘汤*, or *在晚饭前* placed at the end.",
        ],
        explanation:
          "**晚饭前我先喝了一碗西红柿鸡蛋汤。** places time (**晚饭前**, before dinner) at the front, pairs soup with **喝** (*hē*), and uses **一碗** (a bowl). The distractors trigger the three biggest Year 8 traps: *吃汤*, *有汤*, and English-order time at the end (*在晚饭前*).",
      },
      {
        id: "three-meals-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "healthy-balanced-diet",
        question:
          "Look at the healthy-diet pyramid tiers from the study guide:\n**「少吃：糖、炸鸡 · 适量：鱼、鸡肉、牛奶、鸡蛋 · 多吃：蔬菜、水果、米饭、多喝水」**\nWhich food group belongs in the **适量** (*shìliàng*, moderate amount) middle tier?",
        options: [
          "Cola, bubble tea and sweet desserts",
          "Deep-fried fast food, chips and burgers",
          "Fish, chicken, milk and eggs",
          "Late-night pizza and between-meal snacks",
        ],
        answerIndex: 2,
        hints: [
          "Read directly after **适量：** in the pyramid summary.",
          "Translate **鱼、鸡肉、牛奶、鸡蛋** accurately into English.",
        ],
        explanation:
          "The middle **适量** (moderate amount) tier lists protein- and calcium-rich foods: **鱼** (fish), **鸡肉** (chicken), **牛奶** (milk), and **鸡蛋** (eggs). Sugary drinks and deep-fried fast food sit in the tiny top **少吃 / 少喝** ('eat/drink less') peak.",
      },
      {
        id: "three-meals-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "meals-staples",
        question:
          "Read Wei Jie's Saturday diary:\n**「星期六早上我九点才起床，所以早饭和午饭一起吃了——我吃了一笼上海小笼包和一碗热粥。晚上全家人去外婆家吃晚饭，吃得非常开心！」**\nWhy did Wei Jie combine breakfast and lunch on Saturday?",
        options: [
          "Because his whole family went to Grandma's house at 7 a.m.",
          "Because the school canteen does not open on Saturday mornings",
          "Because he was still too full from Friday's late-night supper",
          "Because he did not wake up until 9 a.m. (**九点才起床**)",
        ],
        answerIndex: 3,
        hints: [
          "Look right before **所以** ('therefore/so') to find the exact cause!",
          "**九点才起床** uses **才** (*cái*) to stress 'only woke up at 9 o'clock (late)'.",
        ],
        explanation:
          "**九点才起床** ('only got up at 9 a.m.') directly precedes **所以早饭和午饭一起吃了** ('so I ate breakfast and lunch together'). Mentioning Grandma's house (**外婆家**) is a reading distractor — the family went there for dinner (**晚上**), not morning.",
      },
      {
        id: "three-meals-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "meats-dishes",
        question:
          "Read four Singapore food-blog comments:\n- **小明**：「海南鸡饭又香又好吃！」\n- **安娜**：「清蒸鱼一点儿也不油腻，很有营养。」\n- **大卫**：「炸鸡太油腻了，我吃两块就觉得不舒服。」\n- **美美**：「西红柿炒鸡蛋很简单，我十岁就会做了。」\nWhich TWO bloggers specifically discuss a **health or nutrition quality** (greasy or nutritious) rather than only flavour or ease of cooking?",
        options: [
          "小明 and 美美",
          "安娜 and 大卫",
          "小明 and 大卫",
          "安娜 and 美美",
        ],
        answerIndex: 1,
        hints: [
          "Scan all four quotes for the health vocabulary **油腻** (greasy) and **有营养** (nutritious).",
          "**又香又好吃** describes taste/aroma, and **很简单……就会做了** describes how easy a dish is to cook.",
        ],
        explanation:
          "**安娜** evaluates steamed fish as **不油腻** (not greasy) and **很有营养** (very nutritious), and **大卫** critiques fried chicken as **太油腻了** (too greasy). **小明** only comments on delicious flavour and **美美** only comments on cooking simplicity — tempting distractors if you skim without checking health terms.",
      },
      {
        id: "three-meals-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "drinks-containers",
        question:
          "Read the Sports Day drinks report for Class 8B:\n**「班长买了两箱饮料：里面有十五瓶冰水、十盒苹果汁和五盒牛奶。比赛后，同学们喝了十二瓶冰水、七盒苹果汁和全部牛奶。」**\nHow many drinks are LEFT over altogether?",
        options: ["3 drinks", "5 drinks", "6 drinks", "11 drinks"],
        answerIndex: 2,
        hints: [
          "Find the leftover amount for each drink: **冰水** (15 − 12), **苹果汁** (10 − 7), and **牛奶** (5 − **全部**).",
          "**全部** (*quánbù*) means 'all / the entire lot'!",
        ],
        explanation:
          "Leftovers: **冰水** = 15 − 12 = 3 bottles; **苹果汁** = 10 − 7 = 3 cartons; **牛奶** = 5 − 5 (**全部**, all) = 0 cartons. Total left = 3 + 3 + 0 = **6 drinks**. Picking 11 traps students who miss **全部** ('all') and mistakenly add all 5 cartons of milk as untouched.",
      },
      {
        id: "three-meals-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hungry-thirsty-full",
        question:
          "Choose the short diary paragraph that contains **ZERO** grammar, verb, or classifier mistakes:",
        options: [
          "昨天晚上六点半，我饿了，就跟家人在餐厅吃晚饭。我们点了一条蒸鱼、一盘炒青菜和两碗鸡汤。大家用筷子和勺子吃得很开心，最后都吃饱了！",
          "昨天晚上六点半，我是饿了，就跟家人在餐厅有晚饭。我们点了一个蒸鱼、一盘炒青菜和二碗鸡汤。大家吃筷子和勺子很开心，最后都吃饱了！",
          "昨天晚上六点半，我饿了，就跟家人在餐厅吃晚饭。我们点了一条蒸鱼、一瓶炒青菜和两碗吃鸡汤。大家用一条筷子吃得很开心，最后都是饱了！",
          "昨天晚上六点半，我渴了，就跟家人在餐厅喝晚饭。我们点了一双蒸鱼、一盒炒青菜和二杯鸡汤。大家用刀叉喝鱼很开心，最后都饿饱了！",
        ],
        answerIndex: 0,
        hints: [
          "Audit every trap across the four paragraphs: **我饿了** (no **是**), **吃晚饭** (no **有/喝**), **一条蒸鱼** (no **个/双**), **一盘炒青菜**, **两碗鸡汤** (no **二**), and **用筷子和勺子**.",
          "Even ONE broken classifier like *一瓶炒青菜* or *二碗鸡汤* eliminates the entire paragraph!",
        ],
        explanation:
          "**昨天晚上六点半，我饿了，就跟家人在餐厅吃晚饭。我们点了一条蒸鱼、一盘炒青菜和两碗鸡汤。大家用筷子和勺子吃得很开心，最后都吃饱了！** passes every rule: no **是** before **饿/饱**, **吃晚饭**, **一条蒸鱼**, **一盘炒青菜**, **两碗鸡汤**, and **用** before tableware. The other paragraphs fail on traps such as *我是饿了 / 有晚饭 / 一个蒸鱼 / 二碗*, *一瓶炒青菜 / 一条筷子 / 都是饱了*, and *喝晚饭 / 一双蒸鱼 / 喝鱼*.",
      },
      {
        id: "three-meals-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "healthy-balanced-diet",
        question:
          "Read the IGCSE-style lifestyle reflection:\n**「以前我常常一边玩电脑，一边吃零食、喝可乐，早饭也常常不吃。后来我发现这样不但容易累，而且对身体很不好。从这个月开始，我每天早上七点吃鸡蛋、烤面包，喝一杯热豆浆；午饭和晚饭多吃蔬菜、鱼和鸡肉，少吃油腻的快餐。现在我觉得精力很充沛！」**\nWhich summary best captures the writer's change in eating habits?",
        options: [
          "The writer switched from home-cooked fish and vegetables to snacks and cola for convenience",
          "The writer still skips breakfast every morning but drinks two cups of strong coffee instead",
          "The writer gave up lunch and dinner completely and only drinks hot soya milk all day",
          "The writer stopped skipping breakfast and snacking on cola, switching to a regular nutritious breakfast and balanced meals with vegetables, fish and chicken",
        ],
        answerIndex: 3,
        hints: [
          "Contrast **以前** ('previously': snacks, cola, skipping breakfast) with **从这个月开始 / 现在** ('starting this month / now': 7 a.m. breakfast, more vegetables/fish/chicken, less greasy fast food).",
          "Check which direction the change goes: unhealthy → healthy!",
        ],
        explanation:
          "The writer contrasts **以前** (previously eating snacks, drinking cola, and skipping breakfast) with **从这个月开始** (starting this month: eating eggs, toast, and hot soya milk at 7 a.m., plus eating more vegetables, fish, and chicken and less greasy fast food). Reversing **以前** and **现在** is a classic IGCSE reading trap.",
      },
    ],
  },
];
