import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "seasons-m1",
    title: "Seasons Paper 1 — Four Seasons, Climates & 穿 vs 戴 Basics",
    questions: [
      {
        id: "seasons-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "four-seasons",
        question: "Which option lists the four seasons in the standard Mandarin order **spring, summer, autumn, winter**?",
        options: [
          "春天、夏天、秋天、冬天",
          "夏天、春天、冬天、秋天",
          "秋天、冬天、春天、夏天",
          "冬天、秋天、夏天、春天",
        ],
        answerIndex: 0,
        hints: ["Think of the 4-character set phrase **春夏秋冬** (*chūn xià qiū dōng*)."],
        explanation:
          "**春天** (spring), **夏天** (summer), **秋天** (autumn), **冬天** (winter) is the universal Mandarin sequence (**春夏秋冬**).",
      },
      {
        id: "seasons-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "four-seasons",
        question: "How do you ask **'Which season do you like best?'** in Mandarin?",
        options: [
          "你喜欢什么天气吗？",
          "你最喜欢哪个季节？",
          "你的最喜欢季节谁？",
          "一年有几个春天？",
        ],
        answerIndex: 1,
        hints: ["Use **最喜欢** (*like best*) + **哪个季节** (*which season*)."],
        explanation:
          "**你最喜欢哪个季节？** (*Nǐ zuì xǐhuan nǎge jìjié?*) uses the superlative verb phrase **最喜欢** + **哪个季节** (which season). **你的最喜欢季节** unnaturally copies English adjective grammar without **的** before **季节**.",
      },
      {
        id: "seasons-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "four-seasons",
        question: "Why does the character **秋** (*qiū*, in **秋天** autumn) combine **禾** (grain stalk) and **火** (fire)?",
        options: [
          "Because autumn is when volcanoes erupt in northern China",
          "Because farmers burn ice blocks in autumn",
          "Because harvest grain ripens and leaves turn fiery gold and red",
          "Because 秋 originally meant scorching summer heat",
        ],
        answerIndex: 2,
        hints: [
          "**禾** (*hé*) depicts a ripe cereal/rice stalk bending with grain.",
          "Think of harvest colours and **红叶** (red autumn leaves)!",
        ],
        explanation:
          "**秋** combines **禾** (harvest grain) with **火** (fire/warm golden-red hues), evoking ripened crops and fiery autumn foliage! Scorching summer heat is **炎** (two fires **火 + 火**).",
      },
      {
        id: "seasons-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "four-seasons",
        question: "Which 4-character idiom (**成语**) praises **spring** for being warm with flowers in full bloom?",
        options: [
          "秋高气爽",
          "四季分明",
          "四季如夏",
          "春暖花开",
        ],
        answerIndex: 3,
        hints: [
          "Look for the idiom starting with **春** (*chūn*, spring) + **暖** (*nuǎn*, warm).",
          "**花开** (*huā kāi*) means 'flowers bloom'.",
        ],
        explanation:
          "**春暖花开** (*chūn nuǎn huā kāi*) literally means 'spring is warm and flowers bloom'. **秋高气爽** describes crisp autumn air, **四季分明** means four distinct seasons, and **四季如夏** means like summer all year round.",
      },
      {
        id: "seasons-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "singapore-vs-beijing",
        question: "Which sentence accurately describes Singapore's equatorial climate?",
        options: [
          "新加坡一年四季都很热，没有冬天。",
          "新加坡气候四季分明，冬天常下雪。",
          "新加坡都一年四季是冷。",
          "新加坡的冬天比哈尔滨冷得多。",
        ],
        answerIndex: 0,
        hints: ["Singapore sits near the equator: it has no winter and is hot all year round!"],
        explanation:
          "**新加坡一年四季都很热，没有冬天。** ('Singapore is hot all year round and has no winter') is both factually accurate and grammatically clean (with **都** placed after **一年四季**).",
      },
      {
        id: "seasons-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-vs-beijing",
        question: "How do you say **'Singapore's climate is different from Beijing's'** in Mandarin?",
        options: [
          "新加坡的气候比北京不一样。",
          "新加坡的气候跟北京不一样。",
          "新加坡不一样北京的气候。",
          "新加坡的气候是不同比北京。",
        ],
        answerIndex: 1,
        hints: [
          "Equality (**一样**) and difference (**不一样**) pair two things using **跟** (*gēn*) or **和**, NOT **比**!",
          "Use the frame **A + 跟 + B + 不一样**.",
        ],
        explanation:
          "**新加坡的气候跟北京不一样。** uses **A 跟 B 不一样** accurately. Mixing **比** with **不一样** (*比北京不一样*) is a classic learner error!",
      },
      {
        id: "seasons-m1-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clothing-chuan-dai",
        question: "Which item below MUST use the verb **戴** (*dài*) instead of **穿** (*chuān*)?",
        options: [
          "毛衣 (máoyī — jumper)",
          "牛仔裤 (niúzǎikù — jeans)",
          "帽子 (màozi — hat)",
          "运动鞋 (yùndòngxié — trainers)",
        ],
        answerIndex: 2,
        hints: ["**穿** is for core clothes and shoes; **戴** is for accessories perched on the head, face, neck or hands!"],
        explanation:
          "**帽子** (*màozi*, hat) is a head accessory, so you must say **戴帽子**! **毛衣** (jumper), **牛仔裤** (jeans) and **运动鞋** (trainers) all take **穿**.",
      },
      {
        id: "seasons-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "How do you say **'a pair of blue trousers'** in Mandarin? (Watch out for the #1 English-speaker classifier trap!)",
        options: [
          "一双蓝色的裤子",
          "一件蓝色的裤子",
          "一顶蓝色的裤子",
          "一条蓝色的裤子",
        ],
        answerIndex: 3,
        hints: [
          "Never translate English 'a pair of trousers' with **双** — **双** requires TWO separate pieces!",
          "Trousers are ONE long, flexible garment — which classifier fits?",
        ],
        explanation:
          "**一条蓝色的裤子** uses **条** (*tiáo*, long flexible item). English says 'a pair of trousers', tempting learners to write **一双裤子**, which is wrong in Mandarin because the two trouser legs are sewn into one single garment!",
      },
      {
        id: "seasons-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "Match the three classifiers in order: **一___衬衫** (shirt), **一___运动鞋** (trainers), **一___帽子** (hat):",
        options: [
          "件 、 双 、 顶",
          "条 、 双 、 件",
          "件 、 条 、 把",
          "双 、 件 、 顶",
        ],
        answerIndex: 0,
        hints: [
          "Upper-body tops like **衬衫** take **件** (*jiàn*).",
          "Two separate shoes (**运动鞋**) take **双** (*shuāng*), and a hat on the crown of your head takes **顶** (*dǐng*).",
        ],
        explanation:
          "**一件衬衫** (top → **件**), **一双运动鞋** (pair of shoes → **双**), and **一顶帽子** (hat on head peak → **顶**).",
      },
      {
        id: "seasons-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "Look carefully at **眼镜** (*yǎnjìng*) vs **眼睛** (*yǎnjing*). Which sentence is sensible?",
        options: [
          "老师戴着一副眼睛。",
          "老师戴着一副眼镜。",
          "老师穿着一双眼镜。",
          "老师戴着一顶眼睛。",
        ],
        answerIndex: 1,
        hints: [
          "**眼睛** (*yǎnjing*, with eye radical **目**) means eyeballs; **眼镜** (*yǎnjìng*, with metal/mirror **钅**) means spectacles/glasses!",
          "Glasses use verb **戴** and classifier **副** (*fù*).",
        ],
        explanation:
          "**老师戴着一副眼镜。** ('The teacher is wearing a pair of glasses') pairs **戴** + **一副** + **眼镜** (*yǎnjìng*). Writing **戴着一副眼睛** hilariously says 'wearing a pair of eyeballs'!",
      },
      {
        id: "seasons-m1-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "seasonal-activities",
        question: "Which pair of activities fits **冬天** (*winter*) in northern China?",
        options: [
          "去海边晒太阳、穿短裤",
          "去植物园看春天的花",
          "滑雪、堆雪人",
          "看秋天的红叶",
        ],
        answerIndex: 2,
        hints: ["Look for snow (**雪**) in both activities!"],
        explanation:
          "**滑雪** (*huá xuě*, skiing) and **堆雪人** (*duī xuěrén*, building a snowman) are classic snowy **冬天** activities.",
      },
      {
        id: "seasons-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "seasonal-activities",
        question: "You are packing in Singapore for a trip to Beijing: **我正在收拾行李箱，要___一件羽绒服。** Which character completes the blank?",
        options: [
          "穿",
          "戴",
          "待",
          "带",
        ],
        answerIndex: 3,
        hints: [
          "At 31°C in your Singapore bedroom while packing a suitcase (**收拾行李箱**), are you *wearing* the puffer jacket or *bringing/packing* it?",
          "Pick the character meaning 'to bring / pack along'.",
        ],
        explanation:
          "**带** (*dài*, bring/pack along) completes **要带一件羽绒服** ('need to pack/bring a puffer jacket'). **戴** is only for wearing accessories on your body, and **待** (*dāi*) means 'stay'.",
      },
      {
        id: "seasons-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-vs-beijing",
        question: "Translate: **'Beijing's winter is much colder than Singapore's.'**",
        options: [
          "北京的冬天比新加坡冷得多。",
          "北京的冬天比新加坡很冷。",
          "北京的冬天冷得多比新加坡。",
          "新加坡比北京的冬天冷得多。",
        ],
        answerIndex: 0,
        hints: [
          "Use **A + 比 + B + Adjective + 得多**.",
          "Remember **很** is banned before the adjective in a **比** sentence!",
        ],
        explanation:
          "**北京的冬天比新加坡冷得多。** puts **北京的冬天** first, **比新加坡** second, and **冷得多** (*much colder*) at the end without **很**.",
      },
      {
        id: "seasons-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clothing-chuan-dai",
        question: "Inspect the left-hand radical of **衬衫**, **裤子**, **裙子** and **袜子**. Why must you write **衤** (5 strokes, two small strokes on the right) instead of **礻** (4 strokes, one small stroke on the right)?",
        options: [
          "Because 礻 means ice and snow",
          "Because 衤 is compressed from 衣 (clothing), whereas 礻 means altar/ritual (示)",
          "Because 衤 means silk thread 纟",
          "They are interchangeable variants of the exact same radical",
        ],
        answerIndex: 1,
        hints: [
          "Count the strokes of **衣** (*yī*, clothing) vs **示** (*shì*, altar/show).",
          "Which radical appears in **祝** (wish) and **神** (spirit) versus **裤 / 裙 / 衫**?",
        ],
        explanation:
          "**衤** (*yīzìpáng*, 5 strokes) is the side form of **衣** (clothing), used in **衬衫, 裤, 裙, 袜**. **礻** (*shìzìpáng*, 4 strokes) comes from **示** (altar/blessing) — swapping them creates a non-existent or wrong character in exams!",
      },
      {
        id: "seasons-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "describing-favourite-season",
        question: "Choose the **100% grammatical** IGCSE sentence using **虽然…但是…** (*Although…*):",
        options: [
          "虽然新加坡没有冬天，我最喜欢滑雪。",
          "虽然新加坡没有冬天，所以我最喜欢冬天。",
          "虽然新加坡没有冬天，但是我最喜欢冬天，因为十二月可以去日本滑雪。",
          "新加坡虽然没有冬天，但是因为冬天比夏天很凉快。",
        ],
        answerIndex: 2,
        hints: [
          "**虽然** ('although') MUST pair with **但是** or **可是** ('but') in the second clause — never leave it solo and never pair it with **所以**!",
          "Also check that no option sneaks **比…很** in at the end.",
        ],
        explanation:
          "**虽然新加坡没有冬天，但是我最喜欢冬天，因为十二月可以去日本滑雪。** pairs **虽然…但是…** cleanly and follows up with a clear **因为** reason! Leaving out **但是**, pairing **虽然** with **所以**, or writing **比夏天很凉快** are all grammar errors.",
      },
      {
        id: "seasons-m1-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "four-seasons",
        question: "Look at the bottom component of **春** (*chūn*, spring) and **冬** (*dōng*, winter). What natural clues do **日** and **冫** give you?",
        options: [
          "日 means rain clouds in spring, and 冫 means two blooming flowers in winter",
          "日 means scorching desert fire, and 冫 means autumn harvest grain",
          "日 means moonlit winter nights, and 冫 means spring breezes",
          "日 means the warm sun returning in spring, and 冫 means two ice crystals freezing the winter ground",
        ],
        answerIndex: 3,
        hints: [
          "Think about what **日** (*rì*) literally depicts in Chinese characters (sun/day).",
          "Recall that the two-dot component **冫** also appears in **冰** (ice) and **冷** (cold)!",
        ],
        explanation:
          "In **春**, the warm sun (**日**) sits beneath sprouting greenery to signal spring warmth; in **冬**, two ice drops (**冫**) represent frozen winter ground. A common trap is confusing two-dot ice **冫** with three-dot water **氵** or mistaking **日** for rain.",
      },
      {
        id: "seasons-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "Why does Mandarin use **穿** (*chuān*) for shirts, trousers and shoes, but **戴** (*dài*) for hats, glasses and watches?",
        options: [
          "穿 literally pictures passing limbs through an opening into core clothes/footwear, while 戴 means perching or wrapping an accessory on the outside",
          "穿 is only used in summer, whereas 戴 is only used in winter",
          "穿 is reserved for expensive clothes, whereas 戴 is used for cheap everyday items",
          "穿 is only for upper-body items, whereas 戴 is for all lower-body items",
        ],
        answerIndex: 0,
        hints: [
          "Break **穿** into its two parts: **穴** (cave/opening) on top and **牙** (tooth boring through) below.",
          "Think about how you put on trousers or trainers versus resting a hat on your head or glasses on your nose!",
        ],
        explanation:
          "**穿** (*chuān*, **穴 + 牙**) pictures pushing arms, legs or feet through an opening into core clothes and footwear, whereas **戴** (*dài*) historically means carrying or perching an accessory on top of your head, face, neck, hands or wrist. Students often mistakenly think **穿** only covers upper-body clothes and wrongly say *戴鞋* or *戴袜子*.",
      },
      {
        id: "seasons-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-vs-beijing",
        question: "Complete this natural description of Singapore's tropical climate: **新加坡一年四季都很热，没有冬天，也___秋天。**",
        options: [
          "不有",
          "不是",
          "没有",
          "不会",
        ],
        answerIndex: 2,
        hints: [
          "Look at the first negative clause (**没有冬天**, 'has no winter') for a parallel structure.",
          "In Mandarin, which negative word MUST negate **有** (*have*)?",
        ],
        explanation:
          "**没有冬天，也没有秋天** ('has no winter, and also has no autumn') repeats **没有** symmetrically. Writing **不有** is one of the most frequent learner traps — Mandarin NEVER negates **有** with **不**!",
      },
      {
        id: "seasons-m1-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "seasonal-activities",
        question: "Following Mandarin's chronological serial-verb order, how do you say **'In winter I wear a puffer jacket to go skiing'**?",
        options: [
          "我去滑雪冬天穿羽绒服。",
          "冬天我去滑雪穿一件羽绒服。",
          "冬天我戴羽绒服去滑雪。",
          "冬天我穿羽绒服去滑雪。",
        ],
        answerIndex: 3,
        hints: [
          "Mandarin narrates actions in the exact real-world order they happen: dress first (**穿…**) → travel to the slope (**去…**) → ski (**滑雪**)!",
          "Double-check the verb for **羽绒服** (puffer jacket): core outer garments take **穿**, never **戴**.",
        ],
        explanation:
          "**冬天我穿羽绒服去滑雪。** places the time (**冬天**) first and chains the verbs chronologically: put on the puffer jacket (**穿羽绒服**) → go (**去**) → ski (**滑雪**). Learners who copy English word order (*去滑雪穿羽绒服*) or swap in **戴羽绒服** lose accuracy marks.",
      },
      {
        id: "seasons-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "describing-favourite-season",
        question: "Which sentence accurately translates **'My older sister wears a red jumper and a pair of blue jeans'** with proper colours, **的**, and classifiers?",
        options: [
          "姐姐穿一件红色的毛衣和一双蓝色的牛仔裤。",
          "姐姐穿一件红色的毛衣和一条蓝色的牛仔裤。",
          "姐姐戴一件红色毛衣和一条蓝色牛仔裤。",
          "姐姐穿一条红色的毛衣和一件蓝色的牛仔裤。",
        ],
        answerIndex: 1,
        hints: [
          "Check the classifiers: **毛衣** (jumper) is an upper-body top (**件**), and **牛仔裤** (jeans) is one connected lower-body garment (**条**).",
          "Keep **的** after two-character colours (**红色的**, **蓝色的**), and use **穿** for both items!",
        ],
        explanation:
          "**姐姐穿一件红色的毛衣和一条蓝色的牛仔裤。** uses **穿**, links two-character colours with **的**, and matches **件** to **毛衣** and **条** to **牛仔裤**. Watch out for the classic trap of writing **一双蓝色的牛仔裤** from English 'a pair of jeans' or swapping **件** and **条**.",
      },
    ],
  },

  {
    id: "seasons-m2",
    title: "Seasons Paper 2 — Classifiers, Outfits & Climate Comparisons",
    questions: [
      {
        id: "seasons-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "four-seasons",
        question: "Which adjective pair best describes **夏天** (summer) vs **冬天** (winter) in northern China?",
        options: [
          "夏天寒冷，冬天炎热",
          "夏天凉快，冬天暖和",
          "夏天干燥，冬天四季如夏",
          "夏天炎热，冬天寒冷",
        ],
        answerIndex: 3,
        hints: ["**炎** has two fires (**火+火** = scorching); **寒** has ice (**冫** = freezing)."],
        explanation:
          "**夏天炎热，冬天寒冷** matches scorching summer (**炎热**) with bitterly cold winter (**寒冷**).",
      },
      {
        id: "seasons-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "four-seasons",
        question: "What does **北京的秋天不冷也不热，秋高气爽** mean?",
        options: [
          "Beijing's autumn is neither cold nor hot, with clear skies and crisp air.",
          "Beijing's autumn is both freezing and snowy every day.",
          "Beijing's spring is neither rainy nor dry.",
          "Beijing's autumn is hotter and more humid than summer.",
        ],
        answerIndex: 0,
        hints: [
          "**不 + A + 也不 + B** means 'neither A nor B'.",
          "**秋高气爽** is the classic autumn idiom!",
        ],
        explanation:
          "**不冷也不热** means 'neither cold nor hot', and **秋高气爽** means 'high clear autumn skies and crisp, refreshing air'.",
      },
      {
        id: "seasons-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "singapore-vs-beijing",
        question: "What does the 4-character phrase **四季分明** (*sìjì fēnmíng*) mean when describing Beijing or London?",
        options: [
          "Hot like summer in all four seasons",
          "Having four clearly distinct seasons",
          "Raining every afternoon of the year",
          "Having four winters in one year",
        ],
        answerIndex: 1,
        hints: ["**四季** = four seasons, **分明** = clearly separated / distinct."],
        explanation:
          "**四季分明** means 'having four clearly distinct seasons', contrasting with tropical Singapore's **四季如夏** ('like summer all year round').",
      },
      {
        id: "seasons-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-vs-beijing",
        question: "In July, Beijing hits 33°C and Singapore is 32°C. How do you say **'Beijing's summer is almost as hot as Singapore's'**?",
        options: [
          "北京的夏天比新加坡差不多一样热。",
          "北京的夏天没有新加坡冷。",
          "北京的夏天跟新加坡差不多一样热。",
          "北京的夏天一样新加坡很热。",
        ],
        answerIndex: 2,
        hints: [
          "Use **A + 跟 + B + (差不多)一样 + Adjective**.",
          "Never use **比** with **一样**!",
        ],
        explanation:
          "**北京的夏天跟新加坡差不多一样热。** uses **A 跟 B (差不多)一样 + Adjective** smoothly! **比…一样** mixes two incompatible comparison structures.",
      },
      {
        id: "seasons-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "Which sentence uses **BOTH** **穿** and **戴** with 100% accuracy?",
        options: [
          "妹妹穿一条红色的裙子，戴一双白色的袜子。",
          "妹妹戴一件毛衣，穿一条围巾。",
          "妹妹穿一顶黄色的帽子，戴一双运动鞋。",
          "妹妹穿一条红色的连衣裙，戴一副太阳镜。",
        ],
        answerIndex: 3,
        hints: [
          "Check every noun: dresses (**连衣裙**), jumpers (**毛衣**), socks (**袜子**) and shoes (**运动鞋**) all take **穿**!",
          "Sunglasses (**太阳镜**), scarves (**围巾**) and hats (**帽子**) all take **戴**!",
        ],
        explanation:
          "**妹妹穿一条红色的连衣裙，戴一副太阳镜。** ('My younger sister wears a red dress and wears a pair of sunglasses') gets both verbs AND both classifiers (**条** and **副**) right! Socks (**袜子**) and shoes (**运动鞋**) must use **穿**, never **戴**.",
      },
      {
        id: "seasons-m2-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clothing-chuan-dai",
        question: "Which item shares the exact same measure word **条** (*tiáo*) as **裤子** (trousers) and **裙子** (skirt)?",
        options: [
          "围巾 (wéijīn — scarf)",
          "毛衣 (máoyī — jumper)",
          "手套 (shǒutào — gloves)",
          "皮鞋 (píxié — leather shoes)",
        ],
        answerIndex: 0,
        hints: ["Look for the long, narrow, flexible strip of cloth wrapped around your neck!"],
        explanation:
          "**围巾** (*wéijīn*, scarf) is long and flexible, so it uses **一条围巾** — just like **一条裤子** and **一条裙子**! **毛衣** uses **件**, while **手套** and **皮鞋** use **双**.",
      },
      {
        id: "seasons-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "How do you say **'two white T-shirts'** in Mandarin?",
        options: [
          "二件白色的T恤衫",
          "两件白色的T恤衫",
          "两条白色的T恤衫",
          "两双白T恤衫",
        ],
        answerIndex: 1,
        hints: [
          "Before a measure word, 2 MUST be **两** (*liǎng*), never **二**!",
          "T-shirts are upper-body tops, so choose **件** (*jiàn*).",
        ],
        explanation:
          "**两件白色的T恤衫** uses **两** before a classifier (**两件**, never *二件*!) and **件** for an upper-body garment.",
      },
      {
        id: "seasons-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "What does **牛仔裤** (*niúzǎikù*) mean in English, and what is its literal origin?",
        options: [
          "Leather boots — literally 'cattle-hide footwear'",
          "Woollen jumper — literally 'calf-hair coat'",
          "Jeans — literally 'cowboy trousers'",
          "Shorts — literally 'running trousers'",
        ],
        answerIndex: 2,
        hints: [
          "**牛仔** (*niúzǎi*) means 'cowboy' in Cantonese/Mandarin.",
          "**裤** (*kù*) means 'trousers'.",
        ],
        explanation:
          "**牛仔裤** means **jeans** — coined from **牛仔** (cowboy) + **裤** (trousers)! Its classifier is **条** (**一条牛仔裤**).",
      },
      {
        id: "seasons-m2-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clothing-chuan-dai",
        question: "After coming home from school in sweaty 32°C Singapore weather, what does **我回家先脱校服和袜子** mean?",
        options: [
          "When I get home, I buy a new school uniform and socks first.",
          "When I get home, I wash my jacket and trainers first.",
          "When I get home, I pack my uniform into a suitcase first.",
          "When I get home, I take off my school uniform and socks first.",
        ],
        answerIndex: 3,
        hints: ["**脱** (*tuō*) is the direct antonym of **穿** (*chuān*, put on/wear)!"],
        explanation:
          "**脱** (*tuō*) means 'to take off (clothes/footwear)', and **校服** (*xiàofú*) means 'school uniform'.",
      },
      {
        id: "seasons-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "seasonal-activities",
        question: "Put these words into correct Mandarin **STPV** order: **去 / 秋天 / 爬山 / 我们 / 常常**",
        options: [
          "秋天我们常常去爬山。",
          "我们去爬山常常在秋天。",
          "常常秋天去我们爬山。",
          "我们爬山去秋天常常。",
        ],
        answerIndex: 0,
        hints: [
          "Season/Time goes at the start (**秋天我们…** or **我们秋天…**).",
          "Frequency adverb **常常** (*often*) MUST sit directly before **去爬山**!",
        ],
        explanation:
          "**秋天我们常常去爬山。** ('In autumn we often go hiking') follows clean Mandarin order: Season (**秋天**) + Subject (**我们**) + Frequency Adverb (**常常**) + Verb (**去爬山**).",
      },
      {
        id: "seasons-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "seasonal-activities",
        question: "Your cousin in Shanghai writes: **四月我们全家去公园野餐、看花。** Which season is April in Shanghai?",
        options: [
          "冬天 (winter)",
          "春天 (spring)",
          "秋天 (autumn)",
          "夏天 (summer)",
        ],
        answerIndex: 1,
        hints: [
          "Shanghai is in the Northern Hemisphere (**四月** = April).",
          "Check the clues: **野餐** (picnic) and **看花** (viewing blooming flowers)!",
        ],
        explanation:
          "April (**四月**) in Shanghai is **春天** (*chūntiān*, spring), when families have picnics (**野餐**) and admire spring blossoms (**看花**).",
      },
      {
        id: "seasons-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "Why do many Singaporeans carry **一件外套** when going to a cinema or library even though outside is 32°C?",
        options: [
          "因为外面正在下大雪。",
          "因为新加坡冬天零下十度。",
          "因为电影院和图书馆里的空调太冷了！",
          "因为新加坡人最讨厌穿T恤衫。",
        ],
        answerIndex: 2,
        hints: [
          "Singapore never snows or drops below zero outdoors!",
          "Think about indoor **空调** (*kōngtiáo*, air-conditioning).",
        ],
        explanation:
          "**因为电影院和图书馆里的空调太冷了！** ('Because the air-conditioning inside cinemas and libraries is way too cold!') is a classic real-life Singapore survival tip!",
      },
      {
        id: "seasons-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "singapore-vs-beijing",
        question: "Check the position of **都** (*dōu*, all) in these four sentences. Which one is **100% grammatical**?",
        options: [
          "都新加坡一年四季很热。",
          "新加坡都一年四季很热。",
          "新加坡一年四季很热都。",
          "新加坡一年四季都很热。",
        ],
        answerIndex: 3,
        hints: [
          "In Mandarin, **都** ('all / every') MUST sit **after** the 'every/all' noun phrase it summarises (**一年四季**, all four seasons) and **before** the predicate (**很热**)!",
          "Test where **一年四季** ends and **很热** begins.",
        ],
        explanation:
          "**新加坡一年四季都很热。** places **都** right after **一年四季** ('all four seasons of the year') and directly before **很热**.",
      },
      {
        id: "seasons-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "seasonal-activities",
        question: "Meimei lives in Singapore. In **June (六月)** she flies to **Sydney (悉尼)**, and in **December (十二月)** she flies to **Harbin (哈尔滨)**. What clothes should she pack for **BOTH** trips?",
        options: [
          "Warm/winter clothes (毛衣 / 大衣 / 羽绒服) for BOTH trips, because June is winter in Sydney and December is winter in Harbin!",
          "T-shirts and swimsuits (T恤衫 / 泳衣) for BOTH trips, because June and December are summer everywhere",
          "Swimsuits for Harbin in December and puffer jackets for Sydney in December",
          "Shorts only, because neither Sydney nor Harbin has seasons",
        ],
        answerIndex: 0,
        hints: [
          "Sydney (**悉尼**) is in the Southern Hemisphere — what season is **六月** (June) in Australia?",
          "Harbin (**哈尔滨**) is in Northeast China — what season is **十二月** (December) there?",
        ],
        explanation:
          "**六月** (June) is **冬天** in Southern Hemisphere Sydney (cool/chilly, needing **毛衣 / 外套**), and **十二月** (December) is freezing **冬天** in Northern Hemisphere Harbin (needing **羽绒服 / 手套**)! So Meimei packs cold-weather layers on both holidays!",
      },
      {
        id: "seasons-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "describing-favourite-season",
        question: "Read Xiaoming's outfit description:\n> **今天哥哥穿一件白衬衫、一条黑裤子和一双皮鞋，还系了一条蓝色的领带。**\nCount how many **distinct items** (not counting individual left/right shoes separately) Xiaoming's brother has on:",
        options: [
          "3 items",
          "4 items",
          "5 items",
          "6 items",
        ],
        answerIndex: 1,
        hints: [
          "Count each classified phrase: **一件白衬衫**, **一条黑裤子**, **一双皮鞋**, and **一条蓝色的领带**.",
          "How many items are listed across the two clauses?",
        ],
        explanation:
          "He wears **4 items**: 1 white shirt (**一件白衬衫**), 1 pair of black trousers (**一条黑裤子**), 1 pair of leather shoes (**一双皮鞋**), plus 1 blue necktie (**一条蓝色的领带**)!",
      },
      {
        id: "seasons-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "Both **袜子** (*wàzi*, socks) and **手套** (*shǒutào*, gloves) use the classifier **双** (*shuāng*), yet they take **different** verbs! Which pair is 100% accurate?",
        options: [
          "戴一双袜子，穿一双手套",
          "穿一双袜子，穿一双手套",
          "穿一双袜子，戴一双手套",
          "戴一双袜子，戴一双手套",
        ],
        answerIndex: 2,
        hints: [
          "Socks (**袜子**) clothe your feet alongside shoes — they belong to base garments (**穿**).",
          "Gloves (**手套**) are outer cold-weather accessories like hats and scarves — they take **戴**!",
        ],
        explanation:
          "You say **穿一双袜子** (wear a pair of socks — base footwear clothing) and **戴一双手套** (wear a pair of gloves — outer hand accessory). Because both come in pairs (**双**), students frequently overgeneralise and write *穿手套* or *戴袜子*.",
      },
      {
        id: "seasons-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "four-seasons",
        question: "Mandarin distinguishes **天气** (*tiānqì*, day-to-day weather) from **气候** (*qìhòu*, long-term climate). Which sentence uses **气候** most naturally?",
        options: [
          "今天下午三点的气候会突然下大雨。",
          "你看窗外，现在的气候刮大风了！",
          "明天的气候比今天的气候冷两度。",
          "北京的气候四季分明，跟新加坡很不一样。",
        ],
        answerIndex: 3,
        hints: [
          "Ask whether each sentence talks about one specific afternoon/day or a city's year-round seasonal pattern.",
          "**气候** pairs naturally with **四季分明**, **热带** (tropical), and city-to-city comparisons.",
        ],
        explanation:
          "**北京的气候四季分明，跟新加坡很不一样。** describes long-term regional patterns, where **气候** (*qìhòu*) is exact. Talking about 3 pm today, outside right now, or tomorrow's 2°C shift requires **天气** (*tiānqì*) — confusing the two is a common IGCSE vocabulary slip.",
      },
      {
        id: "seasons-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-vs-beijing",
        question: "In July, Beijing is 34°C and Singapore is 32°C. How do you say **'Today Beijing is a little hotter than Singapore'**?",
        options: [
          "今天北京比新加坡热一点儿。",
          "今天北京比新加坡一点儿热。",
          "今天北京比新加坡很热一点儿。",
          "今天新加坡比北京热一点儿。",
        ],
        answerIndex: 0,
        hints: [
          "In **A + 比 + B + Adjective + 一点儿**, the small-degree phrase **一点儿** sits **after** the adjective!",
          "Make sure **很** does not sneak in before **热**, and check which city is hotter (34°C vs 32°C).",
        ],
        explanation:
          "**今天北京比新加坡热一点儿。** places **一点儿** directly after **热** with no **很**. Putting **一点儿** before the adjective (*一点儿热*) or inserting **很** (*很热一点儿*) are two of the most common **比**-sentence errors.",
      },
      {
        id: "seasons-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "seasonal-activities",
        question: "Your friend texts from Singapore: **我下个星期去北京旅行，正在收拾行李箱呢。** What does the frame **正在…呢** show?",
        options: [
          "They already finished travelling in Beijing last week.",
          "They never pack a suitcase when travelling to China.",
          "They are right in the middle of packing their suitcase at this very moment.",
          "They plan to buy a new suitcase after arriving in Beijing.",
        ],
        answerIndex: 2,
        hints: [
          "**收拾行李箱** (*shōushi xínglǐxiāng*) means 'to pack a suitcase'.",
          "Recall that **正在 + Verb + 呢** expresses an action currently in progress ('be doing right now').",
        ],
        explanation:
          "**正在收拾行李箱呢** means 'am right in the middle of packing my suitcase'. Students sometimes misread **下个星期** ('next week') and assume the packing is in the future, overlooking **正在…呢** which anchors the packing to right now!",
      },
      {
        id: "seasons-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "describing-favourite-season",
        question: "Which sentence best upgrades the choppy Band 3 line *新加坡很热。我穿T恤衫。* into a smooth IGCSE **因为…所以…** sentence?",
        options: [
          "虽然新加坡四季如夏，所以我平常穿一件T恤衫和一条短裤。",
          "因为新加坡一年四季如夏，每天都很热，所以我平常穿一件T恤衫、一条短裤和一双运动鞋。",
          "因为新加坡一年四季如夏，所以我平常戴一件T恤衫和一双短裤。",
          "新加坡因为很热，但是我每天穿一条T恤衫。",
        ],
        answerIndex: 1,
        hints: [
          "Check the paired connectors first: **因为** ('because') must partner with **所以** ('therefore'), NOT **虽然** or **但是**!",
          "Then verify every verb (**穿**) and classifier (**一件T恤衫**, **一条短裤**, **一双运动鞋**).",
        ],
        explanation:
          "**因为新加坡一年四季如夏，每天都很热，所以我平常穿一件T恤衫、一条短裤和一双运动鞋。** combines **因为…所以…**, the idiom **四季如夏**, and three accurate classifiers (**件, 条, 双**). Pairing **虽然** with **所以**, using **戴** for a T-shirt, or writing **一双短裤** / **一条T恤衫** all cost grammar marks.",
      },
    ],
  },

  {
    id: "seasons-m3",
    title: "Seasons Paper 3 — IGCSE Reading, Suitcase Logic & Style",
    questions: [
      {
        id: "seasons-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clothing-chuan-dai",
        question: "Which word means **'green'** in Mandarin — and requires the **ü** vowel in Pinyin?",
        options: [
          "蓝色 (lánsè)",
          "黄色 (huángsè)",
          "绿色 (lǜsè)",
          "黑色 (hēisè)",
        ],
        answerIndex: 2,
        hints: ["Think of green tea (**绿茶** *lǜchá*) — starts with **lǜ-**!"],
        explanation:
          "**绿色** (*lǜsè*) means green (typed `lv4 se4` on keyboards because of the umlaut **ü**). **蓝色** is blue, **黄色** is yellow, and **黑色** is black.",
      },
      {
        id: "seasons-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "seasonal-activities",
        question: "What is the difference between **滑雪** (*huá xuě*) and **滑冰** (*huá bīng*)?",
        options: [
          "滑雪 means swimming; 滑冰 means surfing.",
          "滑雪 means hiking; 滑冰 means picnicking.",
          "滑雪 means building a snowman; 滑冰 means drinking iced tea.",
          "滑雪 means skiing (on snow 雪); 滑冰 means ice-skating (on ice 冰).",
        ],
        answerIndex: 3,
        hints: ["**滑** means glide/slide — check **雪** (snow) vs **冰** (ice)!"],
        explanation:
          "**滑雪** = glide on snow (**skiing**), while **滑冰** = glide on ice (**ice-skating**). You can **滑冰** at an indoor rink in Singapore, whereas **滑雪** usually needs snowy mountains!",
      },
      {
        id: "seasons-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "You lose ONE sock in the washing machine! Which measure word describes **one single sock** (*one odd sock*) instead of a pair?",
        options: [
          "一只袜子 (yì zhī wàzi)",
          "一双袜子 (yì shuāng wàzi)",
          "一条袜子 (yì tiáo wàzi)",
          "一顶袜子 (yì dǐng wàzi)",
        ],
        answerIndex: 0,
        hints: [
          "**双** (*shuāng*) always means a matching pair (2 socks).",
          "Which classifier is used for one single shoe, sock, hand or small animal?",
        ],
        explanation:
          "**一只袜子** (*yì zhī wàzi*) means **one single sock**, whereas **一双袜子** means a pair of two socks! That same **只** vs **双** distinction applies to shoes (**一只鞋** vs **一双鞋**).",
      },
      {
        id: "seasons-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "At a clothing shop on Orchard Road (**乌节路**), you try on a jumper and say: **这件毛衣不大不小，很合适！** What are you telling the shop assistant?",
        options: [
          "This jumper is way too expensive and ugly!",
          "This jumper is neither too big nor too small — it fits really well!",
          "This jumper is too thick for Singapore's weather!",
          "Do you have this jumper in another colour?",
        ],
        answerIndex: 1,
        hints: [
          "**不大不小** = neither too big nor too small.",
          "**合适** (*héshì*) = suitable / right fit!",
        ],
        explanation:
          "**不大不小，很合适！** means 'Neither too big nor too small — it fits very well!'. Notice how **不 + Adj + 不 + Adj** expresses the ideal 'just right' middle ground.",
      },
      {
        id: "seasons-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "four-seasons",
        question: "Which city in southwest China is nicknamed **春城** (*Spring City*) because its climate is **四季如春** (18–22°C all year)?",
        options: [
          "哈尔滨 (Harbin)",
          "北京 (Beijing)",
          "昆明 (Kunming)",
          "伦敦 (London)",
        ],
        answerIndex: 2,
        hints: [
          "Harbin is the Ice City (**冰城**), and Beijing has hot summers and freezing winters (**四季分明**).",
          "Look for the Yunnan capital famous for **四季如春**!",
        ],
        explanation:
          "**昆明** (*Kūnmíng*) in Yunnan sits on a mild plateau where flowers bloom all year (**四季如春**, like spring in all four seasons), earning the title **春城**!",
      },
      {
        id: "seasons-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-vs-beijing",
        question: "How do you say **'Autumn in Shanghai is cooler than Singapore'** without any grammar slips?",
        options: [
          "上海的秋天比新加坡很凉快。",
          "上海的秋天凉快比新加坡。",
          "新加坡比上海的秋天凉快。",
          "上海的秋天比新加坡凉快。",
        ],
        answerIndex: 3,
        hints: [
          "Put **上海的秋天** as A, **新加坡** as B, and **凉快** as the bare adjective.",
          "Check that **很** is NOT present!",
        ],
        explanation:
          "**上海的秋天比新加坡凉快。** follows **A + 比 + B + Adjective** cleanly and states the right factual direction.",
      },
      {
        id: "seasons-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "Which word refers specifically to the **thick down / puffer jacket** essential for −15°C winters in Beijing or Harbin?",
        options: [
          "羽绒服 (yǔróngfú)",
          "衬衫 (chènshān)",
          "泳衣 (yǒngyī)",
          "短裤 (duǎnkù)",
        ],
        answerIndex: 0,
        hints: [
          "**羽** (*yǔ*) means feather and **绒** (*róng*) means soft down fluff!",
          "Classifier is **件**.",
        ],
        explanation:
          "**羽绒服** (*yǔróngfú*, feather-down garment) means **down / puffer jacket**. **衬衫** is a light buttoned shirt, **泳衣** is a swimsuit, and **短裤** is shorts.",
      },
      {
        id: "seasons-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "seasonal-activities",
        question: "Read Dad's packing note:\n> **下个星期去北京开会。北京现在十月，秋高气爽，白天十八度，晚上八度。**\nWhich suitcase list makes the most sense for Dad?",
        options: [
          "三条短裤、两件泳衣、一双拖鞋",
          "两件衬衫、一件毛衣、一件外套、两条长裤和一双皮鞋",
          "三件厚羽绒服、两双手套去堆雪人",
          "只带一把雨伞，不带任何衣服",
        ],
        answerIndex: 1,
        hints: [
          "October (**十月**) in Beijing is crisp autumn (**秋高气爽**): 18 degrees by day, 8 degrees at night, and Dad is going for work meetings (**开会**).",
          "Pick smart layering clothes suitable for 8–18 degrees!",
        ],
        explanation:
          "At 8–18 degrees for business meetings (**开会**), **两件衬衫、一件毛衣、一件外套、两条长裤和一双皮鞋** (shirts, a jumper, a jacket, trousers and leather shoes) is spot-on!",
      },
      {
        id: "seasons-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clothing-chuan-dai",
        question: "Check the tone sandhi of **手表** (*shǒubiǎo*, wristwatch) and its verb + classifier. Which sentence is completely accurate?",
        options: [
          "爸爸穿着一条手表 (spoken shǒubiǎo).",
          "爸爸带着一顶手表 (spoken shòubiào).",
          "爸爸戴着一块手表 (where shǒu + biǎo is spoken shóubiǎo).",
          "爸爸穿了一双手表 (spoken shōubiāo).",
        ],
        answerIndex: 2,
        hints: [
          "Watches are wrist accessories → verb **戴** (*dài*), classifier **块** (*kuài*) or **只** (*zhī*).",
          "Both **手** (*shǒu*) and **表** (*biǎo*) are 3rd-tone characters — apply the 3rd + 3rd tone sandhi rule!",
        ],
        explanation:
          "**爸爸戴着一块手表** uses the accessory verb **戴** and classifier **块**, and because **手** (3rd) + **表** (3rd) stand together, **手** shifts to 2nd tone in speech (**shóubiǎo**).",
      },
      {
        id: "seasons-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "describing-favourite-season",
        question: "Read Linlin's IGCSE paragraph carefully:\n> **我从小住在新加坡，从来没见过真正的雪。虽然我很怕冷，但是我最想去哈尔滨看冬天的冰灯！如果今年十二月我们去哈尔滨，我一定要买一件红色的羽绒服和一双厚靴子。**\nWhich statement about Linlin is **TRUE**?",
        options: [
          "She grew up in Harbin and skis every winter.",
          "She loves freezing weather and never feels cold.",
          "She already owns three red puffer jackets in Singapore.",
          "She has never seen real snow before, feels the cold easily, yet dreams of seeing Harbin's winter ice lanterns.",
        ],
        answerIndex: 3,
        hints: [
          "Check **从来没见过真正的雪** (*has never seen real snow*) — note **过** for life experience!",
          "Check **虽然我很怕冷，但是…** (*although I am very afraid of the cold, …*).",
        ],
        explanation:
          "**从来没见过真正的雪** proves she has never seen real snow, **很怕冷** means she feels the cold easily, and **最想去哈尔滨看冬天的冰灯** shows she still wants to visit Harbin's ice lanterns!",
      },
      {
        id: "seasons-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "describing-favourite-season",
        question: "Why is **我最喜欢季节是夏天** slightly ungrammatical, and how do you fix it?",
        options: [
          "Add 的 after 最喜欢 → 我最喜欢的季节是夏天。 (or drop 是季节 and say 我最喜欢夏天。)",
          "Change 是 to 很 → 我最喜欢季节很夏天。",
          "Put 最 after 喜欢 → 我喜欢最季节是夏天。",
          "Change 夏天 to 热 → 我最喜欢季节是热。",
        ],
        answerIndex: 0,
        hints: [
          "In **我最喜欢___季节**, the clause **我最喜欢** ('that I like best') modifies the noun **季节** ('season').",
          "What particle connects a multi-character modifier to a noun in Mandarin?",
        ],
        explanation:
          "When **我最喜欢** modifies the noun **季节**, Mandarin requires **的**: **我最喜欢的季节是夏天。** Alternatively, use **最喜欢** directly as the main verb: **我最喜欢夏天。**",
      },
      {
        id: "seasons-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clothing-chuan-dai",
        question: "Look at these four items: **① 雨伞  ② 围巾  ③ 太阳镜  ④ 羽绒服**. Match their classifiers in order ① → ② → ③ → ④:",
        options: [
          "顶 、 条 、 双 、 件",
          "把 、 条 、 副 、 件",
          "把 、 件 、 副 、 条",
          "件 、 条 、 把 、 双",
        ],
        answerIndex: 1,
        hints: [
          "① **雨伞** (umbrella handle) = **把**; ② **围巾** (long scarf) = **条**.",
          "③ **太阳镜** (sunglasses) = **副**; ④ **羽绒服** (puffer jacket) = **件**.",
        ],
        explanation:
          "**一把雨伞** (handle → **把**), **一条围巾** (long strip → **条**), **一副太阳镜** (glasses set → **副**), and **一件羽绒服** (upper-body coat → **件**).",
      },
      {
        id: "seasons-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "seasonal-activities",
        question: "In heartland Singapore, what footwear does **去巴刹买菜的时候，叔叔常常穿一双拖鞋** describe?",
        options: [
          "Winter snow boots",
          "Formal black leather shoes",
          "Slippers / flip-flops",
          "Ice skates",
        ],
        answerIndex: 2,
        hints: [
          "**巴刹** (*bāshā*) is a Singapore wet market.",
          "**拖鞋** (*tuōxié*) are casual open shoes you slip your feet into!",
        ],
        explanation:
          "**拖鞋** (*tuōxié*) means **slippers / flip-flops** — everyday casual footwear across Singapore neighbourhoods!",
      },
      {
        id: "seasons-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "singapore-vs-beijing",
        question: "Spot the **ONLY** sentence below with **100% accurate Mandarin grammar**:",
        options: [
          "伦敦的春天没有新加坡那么很热。",
          "哈尔滨的冬天比北京很冷得多。",
          "新加坡的气候跟马来西亚差不多一样。",
          "北京的秋天比上海一点儿凉快。",
        ],
        answerIndex: 2,
        hints: [
          "Check each distractor for classic traps: **那么 + 很** (illegal!), **比 + 很** (illegal!), and **一点儿** placed *before* the adjective (illegal!).",
          "Verify **A 跟 B 差不多一样**.",
        ],
        explanation:
          "**新加坡的气候跟马来西亚差不多一样。** ('Singapore's climate is almost the same as Malaysia's') is completely natural! Never combine **那么很**, never use **比…很**, and always put **一点儿** *after* the adjective (**凉快一点儿**).",
      },
      {
        id: "seasons-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "describing-favourite-season",
        question: "Choose the strongest IGCSE conclusion sentence combining **season preference**, **clothes/accessories** AND **activity**:",
        options: [
          "我喜欢秋天，秋天好，我穿衣服去公园。",
          "我最喜欢的季节是秋天，因为秋天秋高气爽，我可以穿一件舒服的毛衣和一双运动鞋，跟家人一起去香山爬山、看红叶！",
          "虽然我最喜欢秋天，所以我戴一件毛衣和一双牛仔裤去爬山。",
          "秋天比夏天很凉快，我穿帽子去滑雪。",
        ],
        answerIndex: 1,
        hints: [
          "Eliminate sentences that say *戴毛衣*, *一双牛仔裤*, *穿帽子* or *比夏天很凉快*.",
          "Look for **我最喜欢的季节是…**, **秋高气爽**, accurate **穿 + 件/双**, and **跟家人一起去…**!",
        ],
        explanation:
          "**我最喜欢的季节是秋天，因为秋天秋高气爽，我可以穿一件舒服的毛衣和一双运动鞋，跟家人一起去香山爬山、看红叶！** hits every top-band IGCSE criterion with zero classifier or verb errors!",
      },
      {
        id: "seasons-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "four-seasons",
        question: "Which 4-character idiom (**成语**) vividly describes a freezing northern Chinese winter landscape as a **'world of ice and snow'**?",
        options: [
          "春暖花开",
          "秋高气爽",
          "烈日炎炎",
          "冰天雪地",
        ],
        answerIndex: 3,
        hints: [
          "Look for the characters **冰** (*bīng*, ice) and **雪** (*xuě*, snow) inside the idiom.",
          "Eliminate the idioms containing **春** (spring), **秋** (autumn) and **炎** (scorching heat).",
        ],
        explanation:
          "**冰天雪地** (*bīngtiān xuědì*, literally 'ice sky, snow ground') pictures a frozen winter world of ice and snow. A common distraction is **烈日炎炎**, which actually describes scorching summer sunshine (**日** + **炎**).",
      },
      {
        id: "seasons-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "Decode the literal characters of **凉鞋** (*liángxié*) and **外套** (*wàitào*). What two items do they name?",
        options: [
          "Sandals ('cool shoes') and jacket/outer coat ('outer cover')",
          "Snow boots ('cold shoes') and swimsuit ('water cover')",
          "Slippers ('pull shoes') and gloves ('hand covers')",
          "Leather shoes ('skin shoes') and school uniform ('school clothes')",
        ],
        answerIndex: 0,
        hints: [
          "**凉** (*liáng*, as in **凉快**) means 'cool', paired with **鞋** (shoes)!",
          "**外** (*wài*) means 'outside/outer', paired with **套** (*tào*, cover/layer).",
        ],
        explanation:
          "**凉鞋** (*liángxié*, 'cool shoes') means **sandals**, and **外套** (*wàitào*, 'outer cover') means **jacket / outer coat**. Watch out for **手套** (*shǒutào*, 'hand covers' = gloves), which shares **套** with **外套** but uses **戴** instead of **穿**!",
      },
      {
        id: "seasons-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "seasonal-activities",
        question: "You visit a Chinese family in Beijing in winter and your host says: **进屋以后请脱外套和鞋。** What should you do?",
        options: [
          "Put on an extra overcoat and boots before stepping inside.",
          "Take off your jacket and shoes after coming into the house.",
          "Pack your coat and shoes into your suitcase before leaving.",
          "Keep your hat, scarf and shoes on inside the living room.",
        ],
        answerIndex: 1,
        hints: [
          "**进屋以后** (*jìn wū yǐhòu*) means 'after entering the room/house'.",
          "Recall that **脱** (*tuō*) is the opposite of **穿** (*chuān*).",
        ],
        explanation:
          "**进屋以后请脱外套和鞋。** politely asks you to **take off your jacket and shoes after entering the house**. Learners who confuse **脱** (*tuō*, take off) with **穿** (*chuān*, put on) or **换** (*huàn*, change) reverse the meaning completely.",
      },
      {
        id: "seasons-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "singapore-vs-beijing",
        question: "Compare these climate facts from the guide:\n- **新加坡**: 26–33°C all year, humid (**潮湿**), never snows.\n- **北京**: Summer up to 35°C, winter around −10°C, dry (**干燥**), often snows.\n\nWhich Mandarin summary is **BOTH** factually accurate and grammatically flawless?",
        options: [
          "北京的气候一年四季都比新加坡冷得多。",
          "新加坡的冬天跟北京一样干燥，常常下雪。",
          "北京的冬天比新加坡很冷，而且很潮湿。",
          "虽然北京的夏天跟新加坡一样热，但是北京的冬天比新加坡冷得多。",
        ],
        answerIndex: 3,
        hints: [
          "Check July in Beijing (35°C) — is Beijing colder than Singapore *all four seasons*?",
          "Eliminate any option that uses **比…很…** or swaps **干燥** (dry) with **潮湿** (humid).",
        ],
        explanation:
          "**虽然北京的夏天跟新加坡一样热，但是北京的冬天比新加坡冷得多。** captures both climate facts accurately with **虽然…但是…**, **跟…一样热**, and **比…冷得多**. Claiming Beijing is colder *all year round* overlooks its 35°C summers, and writing *比新加坡很冷* breaks the no-**很** rule for **比**.",
      },
      {
        id: "seasons-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "describing-favourite-season",
        question: "Which paragraph order follows the guide's **4-Step Top-Band IGCSE Blueprint** for writing about seasons, climate and outfits?",
        options: [
          "Home climate & daily outfit → Contrast with a four-season city → Justify favourite season & outfit → Memorable trip or future plan",
          "List twenty random colour words → Copy the same 穿 sentence five times → End without a reason",
          "Start with a winter ski trip → Never mention Singapore → Omit all clothing classifiers",
          "Give only today's temperature → Avoid using 因为 or 虽然 → End with 你好",
        ],
        answerIndex: 0,
        hints: [
          "Start from what you know daily (**我住在新加坡…平常穿…**), then broaden to a contrast (**北京四季分明…**).",
          "Follow the contrast with your personal preference (**我最喜欢…**) and wrap up with a forward-looking holiday plan (**十二月打算去…**).",
        ],
        explanation:
          "The 4-Step Blueprint flows logically from **Home climate & daily outfit** → **Contrast with a four-season city** → **Justify favourite season & outfit (穿 + 戴)** → **Memorable trip or future plan**. Skipping contrasts, classifiers or reasons caps essays in lower IGCSE bands even if the characters are neat.",
      },
    ],
  },

  {
    id: "seasons-m4",
    title: "Seasons Paper 4 — Radicals, Tones & Everyday Wardrobes",
    questions: [
      {
        id: "seasons-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "four-seasons",
        question: "Which pair of adjectives accurately contrasts Singapore's humid air with Beijing's dry autumn/winter air?",
        options: [
          "干燥 (gānzào) for Singapore; 潮湿 (cháoshī) for Beijing",
          "潮湿 (cháoshī) for Singapore; 干燥 (gānzào) for Beijing",
          "寒冷 (hánlěng) for Singapore; 炎热 (yánrè) for Beijing's winter",
          "凉快 (liángkuai) for Singapore's midday; 暖和 (nuǎnhuo) for Harbin's winter",
        ],
        answerIndex: 1,
        hints: ["Look for the three-dot water radical **氵** in both characters of **潮湿** (*humid*)!"],
        explanation:
          "**潮湿** (*cháoshī*, humid — notice **氵** water in both characters) describes Singapore's tropical air, whereas **干燥** (*gānzào*, dry — notice **火** fire in **燥**) describes northern China's dry autumn and winter air. Swapping the two reverses the real climates.",
      },
      {
        id: "seasons-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clothing-chuan-dai",
        question: "What does the verb **换** (*huàn*) mean in **放学回家以后，我先换衣服**?",
        options: [
          "To wash clothes in the laundry",
          "To buy new clothes at the mall",
          "To pack clothes into a suitcase",
          "To change clothes (into a different outfit)",
        ],
        answerIndex: 3,
        hints: ["After school, you take off your school uniform and switch into comfy home clothes!"],
        explanation:
          "**换** (*huàn*) means **to change (clothes)** — so **我先换衣服** means 'I change my clothes first'. Students sometimes confuse **换** (*huàn*, change) with **脱** (*tuō*, take off) or **收拾** (*shōushi*, pack/tidy up).",
      },
      {
        id: "seasons-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "seasonal-activities",
        question: "What does the summer sentence **天气热的时候，我最喜欢吃冰淇淋** mean?",
        options: [
          "When the weather is hot, I like eating ice cream best.",
          "When the weather is cold, I like ice-skating best.",
          "When the weather is cool, I like going hiking best.",
          "When it rains heavily, I like having a picnic best.",
        ],
        answerIndex: 0,
        hints: ["Spot **冰** (*bīng*, ice) + **淇淋** (*qílín*, phonetic 'cream') right after **吃** (*eat*)!"],
        explanation:
          "**吃冰淇淋** (*chī bīngqílín*) means **to eat ice cream**, and **天气热的时候** means 'when the weather is hot'. Watch out for **冰** (*ice*): seeing **冰** sometimes tricks learners into thinking of **滑冰** (ice-skating) even though the verb here is **吃** (eat)!",
      },
      {
        id: "seasons-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clothing-chuan-dai",
        question: "What everyday accessory is named in **戴口罩** (*dài kǒuzhào*)?",
        options: [
          "A pair of winter gloves",
          "A woollen scarf",
          "A face mask",
          "A wristwatch",
        ],
        answerIndex: 2,
        hints: ["Look at the first character **口** (*kǒu*, mouth) plus **罩** (*zhào*, cover)!"],
        explanation:
          "**口罩** (*kǒuzhào*, literally 'mouth cover') means **face mask**, and because it clips onto your face as an accessory, it takes the verb **戴** (**戴口罩**). Learners sometimes guess **手套** (gloves, with **手** hand) if they miss **口** (mouth).",
      },
      {
        id: "seasons-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "singapore-vs-beijing",
        question: "Which city in the guide has a **热带气候** (*rèdài qìhòu*, tropical climate) sitting just 1° north of the equator with 26–33°C temperatures all year?",
        options: [
          "新加坡 (Xīnjiāpō — Singapore)",
          "北京 (Běijīng — Beijing)",
          "哈尔滨 (Hā'ěrbīn — Harbin)",
          "伦敦 (Lúndūn — London)",
        ],
        answerIndex: 0,
        hints: ["**热带** (*rèdài*) literally means 'hot belt / tropics' — think of the equatorial city with **四季如夏**!"],
        explanation:
          "**新加坡** (*Xīnjiāpō*) sits 1° north of the equator with a year-round **热带气候** (26–33°C). **北京** (40° north), **哈尔滨** and **伦敦** all experience distinct winters rather than a tropical climate.",
      },
      {
        id: "seasons-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "four-seasons",
        question: "In natural spoken Mandarin, which pair of seasonal weather adjectives BOTH end in a **neutral tone** (light, unstressed second syllable)?",
        options: [
          "炎热 (yánrè) and 寒冷 (hánlěng)",
          "干燥 (gānzào) and 潮湿 (cháoshī)",
          "春天 (chūntiān) and 冬天 (dōngtiān)",
          "暖和 (nuǎnhuo) and 凉快 (liángkuai)",
        ],
        answerIndex: 3,
        hints: [
          "Check the Pinyin from the guide's season table for 'warm' (spring) and 'cool' (autumn).",
          "Both words drop the dictionary tone on their second character (**和** → *huo*, **快** → *kuai*)!",
        ],
        explanation:
          "**暖和** (*nuǎnhuo*, warm) and **凉快** (*liángkuai*, cool) both pronounce their second syllable in the neutral tone in standard Putonghua. Many learners mispronounce **暖和** as *nuǎnhé* or stress **快** as a full 4th tone *liángkuài*.",
      },
      {
        id: "seasons-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "Look at the left-hand radical of **鞋** (*xié*, shoes) and **靴** (*xuē*, boots). What does the radical **革** (*gé*) signify?",
        options: [
          "Woven cotton cloth",
          "Leather / animal hide",
          "Silk thread",
          "Waterproof bamboo",
        ],
        answerIndex: 1,
        hints: [
          "Think about the traditional tough material used to craft sturdy footwear like **皮鞋** and **靴子**.",
          "Compare **革** (*gé*) against **衤** (cloth garments in **衬衫/裤子**) and **纟** (silk in **绿/红**).",
        ],
        explanation:
          "**革** (*gé*) is the **leather / tanned hide** radical, appearing on the left of **鞋** (shoes) and **靴** (boots) because traditional footwear was stitched from leather. A common misconception is expecting the clothing radical **衤** on **鞋** as well.",
      },
      {
        id: "seasons-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "Your school handout says: **新学期开始前，每个学生要买两套校服。** What does the classifier **套** (*tào*) mean here?",
        options: [
          "Two individual pairs of socks",
          "Two single neckties",
          "Two complete matching sets of school uniform",
          "Two hats worn on sports day",
        ],
        answerIndex: 2,
        hints: [
          "**校服** (*xiàofú*) means 'school uniform' (shirt plus shorts or skirt together).",
          "Look up the classifier **套** (*tào*) in the vocab notes for **衣服** and **校服**: **一套校服**!",
        ],
        explanation:
          "**套** (*tào*) counts a **matching set / full outfit** — so **两套校服** means two complete sets of school uniform! Learners who only remember **套** inside **外套** (jacket) or **手套** (gloves) sometimes forget its separate role as the 'set' classifier.",
      },
      {
        id: "seasons-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "seasonal-activities",
        question: "In **游泳** (*yóuyǒng*, swim), both characters hold the water radical **氵**. In **堆雪人** (*duī xuěrén*, build a snowman), which character holds the **earth / mound radical 土** to picture piling snow up?",
        options: [
          "雪 (xuě)",
          "人 (rén)",
          "冰 (bīng)",
          "堆 (duī)",
        ],
        answerIndex: 3,
        hints: [
          "Look at the left-hand side of each of the three characters in **堆雪人**.",
          "**堆** (*duī*) literally means 'to pile / heap up' — just like piling up earth or snow!",
        ],
        explanation:
          "**堆** (*duī*, pile up) has the earth radical **土** on the left, capturing the action of heaping snow into a snowman (**堆雪人**). **雪** uses the rain radical **雨** on top, not **土**.",
      },
      {
        id: "seasons-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-vs-beijing",
        question: "Why does Mandarin structure **新加坡的气候跟伦敦很不一样** using **跟** (*gēn*, 'with') instead of translating English 'different *from*' with **从** or **比**?",
        options: [
          "Mandarin places the two items side by side first using 跟 or 和 ('with'), then states the verdict on the pair (一样 or 不一样)",
          "Because 跟 literally means 'colder than' in climate comparisons",
          "Because 不一样 can only be used with European cities like London",
          "Because 和 is forbidden in Mandarin comparison sentences",
        ],
        answerIndex: 0,
        hints: [
          "Translate **A 跟 B 不一样** word by word: 'A + with + B + not one-appearance'.",
          "Notice that **跟** and **和** are both completely valid in **A 跟/和 B (不)一样**!",
        ],
        explanation:
          "Mandarin groups the two items together first with **跟** or **和** ('A with B'), then delivers the verdict on the pair: **一样** (identical) or **不一样** (different). Trying to mirror English with *比…不一样* or *从…不一样* is a classic transfer trap!",
      },
      {
        id: "seasons-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "Mum checks the forecast before school in Beijing and says: **今天很冷，你要多穿一件毛衣。** What is she telling you to do?",
        options: [
          "Take off your jumper because the classroom is warm.",
          "Buy many jumpers after school today.",
          "Put on one extra jumper because it is cold today.",
          "Pack two jumpers into your backpack for next month.",
        ],
        answerIndex: 2,
        hints: [
          "Notice **多** (*duō*, more/extra) placed right **before** the verb **穿** (*wear*).",
          "**多 + Verb** gives advice meaning 'do more / add an extra…' (**多穿一件** = wear one more)!",
        ],
        explanation:
          "**多穿一件毛衣** uses **多 + Verb** to mean **put on one extra jumper**. Students who only know **多** as 'many' (*很多毛衣*) sometimes misread **多穿一件** as 'buy many jumpers' instead of adding one extra layer.",
      },
      {
        id: "seasons-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "seasonal-activities",
        question: "Which holiday verb from this topic requires the umlaut vowel **ü** in Pinyin — just like **绿色** (*lǜsè*, green)?",
        options: [
          "滑雪 (huá xuě — ski)",
          "旅行 (lǚxíng — travel)",
          "游泳 (yóuyǒng — swim)",
          "爬山 (pá shān — hike)",
        ],
        answerIndex: 1,
        hints: [
          "Remember that after **l** and **n**, Mandarin keeps the two dots on **ü** to distinguish it from **u**!",
          "Pronounce the first syllable of 'to travel' (**旅**): is it *lǔ* or *lǚ*?",
        ],
        explanation:
          "**旅行** (*lǚxíng*, travel) requires **ü** on **lǚ** (typed with `v` on Chinese keyboards, never confused with *lǔ*!). In **滑雪** (*huá xuě*), the **u** after **x** is actually **ü** in sound, but Pinyin drops the two dots after **j, q, x** — keeping them ONLY after **l** and **n**.",
      },
      {
        id: "seasons-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "four-seasons",
        question: "Which compact 5-character phrase from the guide best expresses **'both hot and humid'** for summer or Singapore?",
        options: [
          "又热又潮湿",
          "不热也不潮湿",
          "比热比潮湿",
          "一边热一边潮湿",
        ],
        answerIndex: 0,
        hints: [
          "Which Mandarin frame joins TWO simultaneous adjectives meaning 'both A and B'?",
          "Contrast **又 + Adj 1 + 又 + Adj 2** ('both… and…') with **不 + Adj 1 + 也不 + Adj 2** ('neither… nor…')!",
        ],
        explanation:
          "**又热又潮湿** (*yòu rè yòu cháoshī*, 'both hot and humid') uses **又…又…** to link two adjectives at once. **不热也不潮湿** means the exact opposite ('neither hot nor humid'), and **一边…一边…** only connects simultaneous **verbs/actions**, never adjectives!",
      },
      {
        id: "seasons-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "describing-favourite-season",
        question: "Why does Mandarin express **'favourite season'** using **我最喜欢春天** rather than putting a single adjective before **季节** like English *'my favourite season'*?",
        options: [
          "Because Mandarin has no word for 'season' (季节)",
          "Because 喜欢 is a noun that cannot take any adverbs",
          "Because 最 must always stand at the very end of a sentence",
          "Because 喜欢 is a psychological verb and the superlative adverb 最 scales it directly ('most like')",
        ],
        answerIndex: 3,
        hints: [
          "Translate **最** (*zuì*) + **喜欢** (*xǐhuan*) literally: 'most' + 'to like'.",
          "Think of how **最** scales both verbs (**最喜欢**) and adjectives (**最凉快**, **最热**) directly!",
        ],
        explanation:
          "**喜欢** (*xǐhuan*) is a psychological verb, and **最** (*zuì*, most) is a superlative adverb placed directly before it (**最喜欢** = 'like the most'). Treating **最喜欢** like an English adjective causes the classic error *我的最喜欢季节*, instead of **我最喜欢的季节** or **我最喜欢春天**.",
      },
      {
        id: "seasons-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "Apply the **一** (*yī*) tone sandhi rule to clothing classifiers! In which phrase is **一** spoken in the **2nd tone (*yí*)**?",
        options: [
          "一条围巾 (before 2nd tone tiáo)",
          "一双运动鞋 (before 1st tone shuāng)",
          "一件毛衣 (before 4th tone jiàn)",
          "一顶帽子 (before 3rd tone dǐng)",
        ],
        answerIndex: 2,
        hints: [
          "Recall the **一** tone sandhi rule: **一** turns 2nd tone (**yí**) ONLY directly before a **4th-tone** syllable!",
          "Before 1st, 2nd or 3rd tones, **一** turns 4th tone (**yì**): check the tone of **件**, **条**, **双** and **顶**.",
        ],
        explanation:
          "**一件毛衣** is spoken **yí jiàn máoyī** because **件** (*jiàn*) is 4th tone, causing **一** to rise to 2nd tone (**yí**) — just like **一副眼镜** (*yí fù*) and **一块手表** (*yí kuài*). Before **条** (2nd), **双** (1st) and **顶** (3rd), **一** is pronounced 4th tone (**yì**).",
      },
      {
        id: "seasons-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "singapore-vs-beijing",
        question: "In January, Beijing is −5°C and Harbin is −25°C (a 20°C gap). Which sentence expresses **'Harbin's winter is 20°C colder than Beijing's'** with 100% accurate word order?",
        options: [
          "哈尔滨的冬天比北京二十度冷。",
          "哈尔滨的冬天比北京冷二十度。",
          "哈尔滨的冬天比北京很冷二十度。",
          "北京的冬天比哈尔滨冷二十度。",
        ],
        answerIndex: 1,
        hints: [
          "Exact degree complements (**得多**, **一点儿**, or a specific number like **二十度**) ALWAYS follow **after** the adjective in a **比** sentence!",
          "Check which city is colder (−25°C vs −5°C) and make sure **很** is absent.",
        ],
        explanation:
          "**哈尔滨的冬天比北京冷二十度。** puts the colder city first and places the exact difference (**二十度**) right **after** the adjective **冷**, with zero **很**. Learners often mirror English ('20 degrees colder') and mistakenly write *二十度冷* before the adjective!",
      },
      {
        id: "seasons-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clothing-chuan-dai",
        question: "Match the character-building clues hidden inside three outfit colours from the vocab list: **蓝色** (blue), **黑色** (black) and **绿色** (green):",
        options: [
          "蓝 has water 氵, 黑 has ice 冫, and 绿 has clothing 衤",
          "蓝 has bamboo 竹, 黑 has earth 土, and 绿 has metal 钅",
          "蓝 has fire 火, 黑 has grass 艹, and 绿 has leather 革",
          "蓝 has grass 艹 (indigo dye plant), 黑 has four fire dots 灬 (soot), and 绿 has silk 纟 (dyed thread)",
        ],
        answerIndex: 3,
        hints: [
          "Look at the top of **蓝** (**艹**), the bottom of **黑** (**灬**), and the left of **绿** (**纟**).",
          "Ancient Chinese dye colours come straight from nature and textiles: plants, fire soot, and silk!",
        ],
        explanation:
          "**蓝** has **艹** (grass/plant, from the indigo dye plant), **黑** has **灬** (four fire dots representing black soot), and **绿** has **纟** (silk thread, just like **红** red). Confusing **艹** (grass) with **竹** (bamboo, as in **箱**) is a common character-writing slip.",
      },
      {
        id: "seasons-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "seasonal-activities",
        question: "Read the school PE notice carefully:\n> **明天上午上体育课，请穿校服T恤衫、短裤和一双白色的运动鞋，还要戴一顶帽子，因为操场太阳很大。**\nWhich item is **NOT** mentioned for tomorrow's PE lesson?",
        options: [
          "一双黑色的皮鞋 (black leather shoes)",
          "一双白色的运动鞋 (white trainers)",
          "一顶帽子 (a cap/hat)",
          "校服T恤衫和短裤 (PE uniform T-shirt and shorts)",
        ],
        answerIndex: 0,
        hints: [
          "Scan the notice for every clothing and footwear word after **穿** and **戴**.",
          "Notice that formal school leather shoes (**皮鞋**) are worn on normal days, not for **体育课** (PE)!",
        ],
        explanation:
          "The notice asks for **校服T恤衫**, **短裤**, **一双白色的运动鞋** (white trainers) and **一顶帽子** (hat for the bright sun) — it does **NOT** ask for **黑色的皮鞋** (black leather shoes). Students who skim too fast sometimes confuse **皮鞋** and **运动鞋** because both end in **鞋**.",
      },
      {
        id: "seasons-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "describing-favourite-season",
        question: "Compare **适合** (*shìhé*) and **合适** (*héshì*) in these two sentences:\n① **秋天天气凉快，很___去爬山。**\n② **这件外套不大不小，很___。**\nWhich pair fills ① → ② accurately?",
        options: [
          "合适 → 适合",
          "适合 → 合适",
          "合适 → 合适",
          "适合 → 适合",
        ],
        answerIndex: 1,
        hints: [
          "**适合** (*shìhé*) is a **verb** that takes an object or activity after it (**适合 + 去爬山** = 'suitable for hiking').",
          "**合适** (*héshì*) is a **predicate adjective** describing fit/suitability with NO object after it (**很合适** = 'fits well / is suitable')!",
        ],
        explanation:
          "Sentence ① needs the verb **适合** before the activity **去爬山** (**很适合去爬山**), whereas Sentence ② needs the predicate adjective **合适** at the end (**很合适**). Swapping **适合** and **合适** is a classic upper-Year 8 / IGCSE trap because their characters are simply reversed!",
      },
      {
        id: "seasons-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "describing-favourite-season",
        question: "Choose the **ONLY** sentence that uses **虽然…，但是…** accurately when the two clauses have **different subjects** (Singapore vs I):",
        options: [
          "新加坡虽然一年四季如夏，但是我最喜欢冬天，所以我买一双短裤。",
          "虽然新加坡一年四季如夏，所以我最喜欢寒冷的冬天。",
          "虽然新加坡一年四季如夏，但是我最喜欢寒冷的冬天。",
          "虽然新加坡没有冬天，我也最喜欢冬天去滑雪。",
        ],
        answerIndex: 2,
        hints: [
          "When the two clauses have DIFFERENT subjects (**新加坡** vs **我**), put **虽然** right at the very start BEFORE the first subject!",
          "Check that the second clause begins with **但是** (or **可是**) — never **所以** or bare **也** — and has zero classifier errors.",
        ],
        explanation:
          "**虽然新加坡一年四季如夏，但是我最喜欢寒冷的冬天。** places **虽然** before the first subject (**新加坡**) and pairs it cleanly with **但是** before the second subject (**我**). Pairing **虽然** with **所以**, leaving out **但是**, or slipping in *一双短裤* all break IGCSE accuracy rules.",
      },
    ],
  },

  {
    id: "seasons-m5",
    title: "Seasons Paper 5 — Travel Dialogues, Comparisons & Packing Logic",
    questions: [
      {
        id: "seasons-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clothing-chuan-dai",
        question: "The clothing noun **夹克** (*jiákè*) is a phonetic loanword from English. Which garment is it?",
        options: [
          "Woollen jumper",
          "Buttoned formal shirt",
          "Casual / zip-up jacket",
          "Swimsuit",
        ],
        answerIndex: 2,
        hints: ["Say **jiákè** aloud quickly — which English clothing word does it sound like?"],
        explanation:
          "**夹克** (*jiákè*) sounds just like English **jacket** (a casual or zip-up jacket, classifier **件**). Don't confuse it with **毛衣** (woollen jumper) or **衬衫** (buttoned shirt).",
      },
      {
        id: "seasons-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "seasonal-activities",
        question: "What weekend activity does **周末我们全家去植物园野餐** describe?",
        options: [
          "Having a picnic at the Botanic Gardens",
          "Swimming at Sentosa Beach",
          "Skiing in the northern mountains",
          "Shopping for winter coats on Orchard Road",
        ],
        answerIndex: 0,
        hints: ["**植物园** (*Zhíwùyuán*) is the Botanic Gardens, and **野餐** (*yěcān*) means 'outdoor meal / picnic'!"],
        explanation:
          "**去植物园野餐** means **to have a picnic at the Botanic Gardens** — a signature spring/pleasant-weather activity in the guide. **野** (wild/outdoors) + **餐** (meal) distinguishes **野餐** from **散步** (stroll) or **游泳** (swim).",
      },
      {
        id: "seasons-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "four-seasons",
        question: "According to the guide's Four Seasons table, which weather description matches **春天** (*chūntiān*, spring)?",
        options: [
          "炎热，常下大雨",
          "寒冷，常下雪",
          "凉快，干燥",
          "暖和，常下小雨",
        ],
        answerIndex: 3,
        hints: ["Spring is gently warm (**暖和**) with light showers (**小雨**), not scorching downpours or snow!"],
        explanation:
          "**春天** (*chūntiān*) is **暖和，常下小雨** ('warm, often with light rain'). Learners sometimes mix up spring (**暖和**, warm) with autumn (**凉快**, cool) or confuse **小雨** (light rain) with summer's **大雨** (heavy rain).",
      },
      {
        id: "seasons-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clothing-chuan-dai",
        question: "Besides **太阳镜** (*tàiyángjìng*), what other common 2-character Mandarin word from the vocab list means **'sunglasses'**?",
        options: [
          "眼镜 (yǎnjìng)",
          "墨镜 (mòjìng)",
          "眼睛 (yǎnjing)",
          "冰灯 (bīngdēng)",
        ],
        answerIndex: 1,
        hints: ["**墨** (*mò*) means 'dark ink', describing tinted dark lenses!"],
        explanation:
          "**墨镜** (*mòjìng*, literally 'ink-dark glasses') is the everyday synonym for **太阳镜** (*tàiyángjìng*, sunglasses), and also takes **戴** + **副**. Be careful not to mix it up with **眼镜** (regular prescription glasses) or **眼睛** (eyes).",
      },
      {
        id: "seasons-m5-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "singapore-vs-beijing",
        question: "Which city in the guide lies at **40° north**, reaching around 35°C in summer and dropping to −10°C in dry, snowy winter?",
        options: [
          "新加坡 (Singapore)",
          "昆明 (Kunming)",
          "悉尼 (Sydney)",
          "北京 (Beijing)",
        ],
        answerIndex: 3,
        hints: ["Look for China's capital city with **四季分明** contrasted directly with equatorial Singapore (1° north)!"],
        explanation:
          "**北京** (*Běijīng*) sits at 40° north with four sharply distinct seasons (**四季分明**): scorching summers around 35°C and freezing dry winters around −10°C. **新加坡** stays 26–33°C all year, while **昆明** stays mild (~18–22°C, **四季如春**).",
      },
      {
        id: "seasons-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "Look at the structure of the measure word **双** (*shuāng*): it writes **又 + 又** (two right hands side by side). Which list contains **ONLY** items that properly use **双**?",
        options: [
          "裤子、牛仔裤、短裤、裙子",
          "衬衫、毛衣、大衣、外套",
          "靴子、皮鞋、袜子、手套",
          "帽子、围巾、眼镜、手表",
        ],
        answerIndex: 2,
        hints: [
          "**双** ONLY counts **two physically separate matching items** (left + right pieces).",
          "Eliminate any list containing trousers/shorts (**条**), tops (**件**), or hats/glasses (**顶 / 副**)!",
        ],
        explanation:
          "**靴子** (boots), **皮鞋** (leather shoes), **袜子** (socks) and **手套** (gloves) all come as two physically separate left/right items, so every single one uses **双**. Including **裤子 / 牛仔裤 / 短裤** under **双** is the #1 English-translation trap — they all take **条**!",
      },
      {
        id: "seasons-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "seasonal-activities",
        question: "Check the placement of the time clause **…的时候** (*when…*) for **'When building a snowman, you definitely must wear a pair of gloves'**:",
        options: [
          "堆雪人的时候，一定要戴一双手套。",
          "一定要戴一双手套堆雪人的时候。",
          "的时候堆雪人，一定要穿一双手套。",
          "堆雪人的时候，一定要穿一双裤子和手套。",
        ],
        answerIndex: 0,
        hints: [
          "In Mandarin, **Action + 的时候** ('when doing…') comes **before** the main advice, and **的时候** follows *after* **堆雪人**!",
          "Double-check the verb for **手套** (gloves): accessories take **戴**, never **穿**.",
        ],
        explanation:
          "**堆雪人的时候，一定要戴一双手套。** puts the time frame **堆雪人的时候** upfront and uses **戴** + **一双** for gloves. Putting **的时候** before the verb (*的时候堆雪人*) or tacking the time clause onto the end copies English syntax and loses marks.",
      },
      {
        id: "seasons-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-vs-beijing",
        question: "How do you translate **'Singapore's climate is very different from Britain's'** into natural Mandarin?",
        options: [
          "新加坡的气候比英国很不一样。",
          "新加坡的气候跟英国很不一样。",
          "新加坡的气候不一样很跟英国。",
          "新加坡跟英国的天气很一样。",
        ],
        answerIndex: 1,
        hints: [
          "Use the frame **A + 跟 + B + 很不一样**.",
          "Remember **比** can NEVER partner with **不一样**, and **很** stands directly before **不一样**!",
        ],
        explanation:
          "**新加坡的气候跟英国很不一样。** places **新加坡的气候** and **英国** on either side of **跟**, followed by **很不一样**. Writing *比英国很不一样* is a frequent double trap (wrong connector **比** + illegal **比…很** combination).",
      },
      {
        id: "seasons-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "What does **连衣裙** (*liányīqún*) literally mean character-by-character, and which classifier is standard for it in IGCSE Mandarin?",
        options: [
          "Literally 'joined-top-skirt' (a one-piece dress); standard classifier 条 (一条连衣裙)",
          "Literally 'rain-coat-skirt' (a raincoat); standard classifier 把 (一把连衣裙)",
          "Literally 'winter-long-trousers' (ski trousers); standard classifier 双 (一双连衣裙)",
          "Literally 'school-shirt-tie' (school uniform); standard classifier 顶 (一顶连衣裙)",
        ],
        answerIndex: 0,
        hints: [
          "Split **连衣裙** into **连** (connected/joined) + **衣** (top) + **裙** (skirt).",
          "It shares its standard IGCSE classifier with **裙子** (*qúnzi*, skirt)!",
        ],
        explanation:
          "**连衣裙** literally means 'connected-top-skirt' (**one-piece dress**) and uses the classifier **条** (**一条连衣裙**), just like **一条裙子**. Students often misread **衣** and confuse **连衣裙** with **大衣** (overcoat) or **泳衣** (swimsuit).",
      },
      {
        id: "seasons-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "four-seasons",
        question: "Decode the 4-character summer phrase **烈日炎炎** (*lièrì yányán*) from the guide. Which visual clues reveal that it describes scorching **夏天**?",
        options: [
          "It contains the ice radical 冫 and snow 雪",
          "It contains harvest grain 禾 and red leaves 叶",
          "It contains blooming flowers 花 and warm spring 春",
          "It combines blazing sun 日 with repeated double-fire 炎 (火 + 火)",
        ],
        answerIndex: 3,
        hints: [
          "Look closely at the middle character **日** (*rì*, sun) and the last two characters **炎炎** (*yányán*).",
          "Remember **炎** stacks **火 + 火** (two fires)!",
        ],
        explanation:
          "**烈日炎炎** (*lièrì yányán*) pairs **日** (fierce sun) with doubled **炎** (**火 + 火**, scorching heat) to describe blazing summer sun. Students who overlook the sun and fire components sometimes confuse it with autumn's **秋高气爽**.",
      },
      {
        id: "seasons-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "seasonal-activities",
        question: "Read this beach sentence carefully: **去海边的时候，妈妈戴着一副太阳镜，还带了一件泳衣。** Why does it switch from **戴** to **带**?",
        options: [
          "Because 戴 is past tense and 带 is present tense",
          "Because 戴 means wearing sunglasses on her face, whereas 带 means bringing/packing a swimsuit in her bag",
          "Because 戴 is for summer items and 带 is for winter items",
          "Because 戴 and 带 are identical spelling variants of the same verb",
        ],
        answerIndex: 1,
        hints: [
          "Both characters share the exact same Pinyin *dài*, so check what Mum is doing with her sunglasses vs her swimsuit!",
          "Is she wearing the swimsuit on her head/face, or carrying it along to the beach?",
        ],
        explanation:
          "**戴着一副太阳镜** uses **戴** (*wear an accessory on the body/face*), while **带了一件泳衣** uses **带** (*bring / carry along in a bag*). Treating the homophones **戴** and **带** as interchangeable is a frequent exam mistake in reading and writing.",
      },
      {
        id: "seasons-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "In **背包** (*bēibāo*, backpack), what tone is **背** when it means **'to carry on one's back'**?",
        options: [
          "4th tone (bèibāo)",
          "3rd tone (běibāo)",
          "1st tone (bēibāo)",
          "2nd tone (béibāo)",
        ],
        answerIndex: 2,
        hints: [
          "Check the vocab note for **背包**: **背** changes tone depending on whether it's the noun 'back (of body)' (*bèi*) or the action 'carry on the back'!",
          "In **背包** (rucksack/backpack), **背** is pronounced in the high, flat tone.",
        ],
        explanation:
          "**背** is **1st tone (*bēi*)** when meaning 'to carry on one's back', so backpack is **bēibāo**! Pronouncing it 4th tone (*bèibāo*) is a classic trap because the noun 'back' (and 'memorise') is 4th tone *bèi*.",
      },
      {
        id: "seasons-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "describing-favourite-season",
        question: "In the top-band sentence **十月的北京秋高气爽，舒服极了！**, what meaning does **…极了** (*jí le*) add after **舒服**?",
        options: [
          "It turns 舒服 into a negative ('not comfortable at all').",
          "It turns 舒服 into a comparison ('more comfortable than Singapore').",
          "It makes 舒服 milder ('only a tiny bit comfortable').",
          "It intensifies 舒服 to the extreme ('wonderfully / extremely comfortable').",
        ],
        answerIndex: 3,
        hints: [
          "Look at the position of **极了** right *after* an adjective (**舒服极了**, **美极了**).",
          "**极** (*jí*) literally means 'utmost / extreme'!",
        ],
        explanation:
          "**Adjective + 极了** (*jí le*) expresses 'extremely / wonderfully + Adjective' (**舒服极了** = wonderfully comfortable, **美极了** = breathtakingly beautiful) and elevates IGCSE writing above repetitive **很 + Adj**. Don't confuse **极了** with **一点儿也不** ('not at all').",
      },
      {
        id: "seasons-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-vs-beijing",
        question: "A classmate says: *'Beijing is in northern China, so it must ALWAYS be cooler than Singapore!'* Using the guide's July temperatures (Beijing up to 35–37°C vs Singapore 32°C), which Mandarin reply corrects them accurately?",
        options: [
          "对，北京一年四季都比新加坡冷得多。",
          "不对！北京的夏天跟新加坡一样热，七月有时候甚至比新加坡还热！",
          "不对！北京没有夏天，只有冬天和秋天。",
          "不对！北京的夏天比新加坡很冷一点儿。",
        ],
        answerIndex: 1,
        hints: [
          "Remember from the guide that July in Beijing regularly reaches 35–37°C — hotter than Singapore's 32°C!",
          "Eliminate any reply claiming Beijing has no summer or breaking **比** grammar with **很**.",
        ],
        explanation:
          "**不对！北京的夏天跟新加坡一样热，七月有时候甚至比新加坡还热！** accurately uses **跟…一样热** and **比…还热** ('even hotter than…', without **很**). Many students wrongly assume northern cities are always cool, forgetting how scorching (**炎热**) Beijing's summer gets!",
      },
      {
        id: "seasons-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "four-seasons",
        question: "Read this short dialogue:\n> **A：你最喜欢哪个季节？**\n> **B：我最喜欢秋天，因为秋天不冷也不热，我还可以跟朋友一起骑自行车。**\nWhy does Speaker B choose autumn?",
        options: [
          "Because the temperature is mild (neither cold nor hot) and they can go cycling with friends.",
          "Because it snows heavily and they can ski with their family.",
          "Because spring blossoms open and they can picnic in the park.",
          "Because autumn is scorching hot and ideal for eating ice cream.",
        ],
        answerIndex: 0,
        hints: [
          "Decode **不冷也不热** ('neither cold nor hot').",
          "Check the activity **骑自行车** (*qí zìxíngchē*) listed under autumn in the guide!",
        ],
        explanation:
          "Speaker B likes **秋天** (autumn) because it is **不冷也不热** (neither cold nor hot) and great for **骑自行车** (cycling) with friends. Students sometimes mix up **骑自行车** (cycling) with **爬山** (hiking) when skimming autumn passages.",
      },
      {
        id: "seasons-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clothing-chuan-dai",
        question: "Spot the **ONLY** wardrobe sentence below with **ZERO** errors in **穿 / 戴 / 带**, classifiers, or **两 / 二**:",
        options: [
          "妈妈买了二条黄色的连衣裙和一双蓝色的牛仔裤。",
          "爸爸戴着一块黑色的手表，穿着一顶白色的帽子。",
          "弟弟穿着一件绿色的夹克、一条黑色的短裤和一双运动鞋，还戴着一副太阳镜。",
          "姐姐带了一条红色的围巾在脖子上，穿着两件白鞋。",
        ],
        answerIndex: 2,
        hints: [
          "Audit every single sentence for 4 traps: **二** before a classifier, **一双** with jeans, **穿** with a hat, and **带** (bring) instead of **戴** (wear)!",
          "Verify that every garment in the winning sentence pairs **穿** with **件 / 条 / 双**, and accessories pair **戴** with **副**.",
        ],
        explanation:
          "**弟弟穿着一件绿色的夹克、一条黑色的短裤和一双运动鞋，还戴着一副太阳镜。** nails every verb and classifier (**穿 + 件/条/双**; **戴 + 副**). The distractors fail on **二条 / 一双牛仔裤**, **穿帽子**, and **带围巾 / 两件白鞋**.",
      },
      {
        id: "seasons-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "seasonal-activities",
        question: "Read Xiaohua's message from London in April:\n> **伦敦的四月是春天，虽然花都开了，但是常常下小雨，白天只有十二度。**\nWhich outfit and item list is the smartest choice for Xiaohua to go strolling outdoors today?",
        options: [
          "一件泳衣、一条短裤、一双拖鞋和一副太阳镜",
          "一件毛衣、一件外套、一条长裤、一双运动鞋和一把雨伞",
          "三件厚羽绒服和一双滑雪靴去堆雪人",
          "只穿一件T恤衫，什么也不用带",
        ],
        answerIndex: 1,
        hints: [
          "Notice the two key weather clues: **常常下小雨** (frequent light rain → umbrella!) and **白天只有十二度** (only 12°C → warm spring layers, not snow gear or shorts!).",
          "Match every item to 12°C rainy spring weather.",
        ],
        explanation:
          "At 12°C with light spring rain (**下小雨**), **一件毛衣、一件外套、一条长裤、一双运动鞋和一把雨伞** (jumper, jacket, long trousers, trainers, umbrella) is ideal. Packing snow gear for 12°C or wearing flip-flops in cool rain ignores the temperature clues.",
      },
      {
        id: "seasons-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "describing-favourite-season",
        question: "Which student's sentence accurately describes wearing school uniform on weekdays in Singapore with **ZERO** grammar or classifier mistakes?",
        options: [
          "我们星期一到星期五都要戴一套校服和一双黑色的皮鞋。",
          "我们星期一到星期五都要穿一件白色的衬衫、一双黑色的短裤和两只皮鞋。",
          "星期一到星期五我们都穿一件白衬衫，但是我最喜欢穿校服因为学校空调比外面很冷。",
          "我们星期一到星期五都要穿校服：一件白色的衬衫、一条短裤和一双黑色的皮鞋。",
        ],
        answerIndex: 3,
        hints: [
          "Check every verb (**穿校服**, never *戴校服*), every classifier (**一条短裤**, never *一双短裤*), and any **比** clause (no **很**!).",
          "Remember **一双皮鞋** is a matching pair, whereas *两只皮鞋* sounds oddly like two mismatched individual shoes!",
        ],
        explanation:
          "**我们星期一到星期五都要穿校服：一件白色的衬衫、一条短裤和一双黑色的皮鞋。** uses **穿** accurately, matches **件 / 条 / 双** cleanly, and connects two-character colours with **的**. Watch out for traps like *戴校服*, *一双短裤*, or *比外面很冷*.",
      },
      {
        id: "seasons-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "singapore-vs-beijing",
        question: "How do you express **'Beijing's winter is not as warm as Singapore's'** using the **没有…那么…** comparison frame cleanly?",
        options: [
          "北京的冬天没有新加坡那么很暖和。",
          "新加坡的冬天没有北京那么暖和。",
          "北京的冬天没有新加坡那么暖和。",
          "北京的冬天不比新加坡很暖和。",
        ],
        answerIndex: 2,
        hints: [
          "In **A + 没有 + B + 那么 + Adjective**, the less-warm item (Beijing's winter) comes FIRST as A!",
          "Just like **比**, NEVER place **很** directly after **那么** (*那么很暖和* is ungrammatical)!",
        ],
        explanation:
          "**北京的冬天没有新加坡那么暖和。** follows **A + 没有 + B + 那么 + Adj** cleanly with the right factual direction (Beijing's winter is colder, so it is less warm than Singapore). Inserting **很** after **那么** (*那么很暖和*) or reversing A and B are the two biggest learner traps.",
      },
      {
        id: "seasons-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "describing-favourite-season",
        question: "Read this December chat between Li Ming (in Beijing) and Wei Jie (in Singapore):\n> **李明：下周我飞新加坡看姑姑，我终于不用穿厚羽绒服了！我带了三件T恤衫、两条短裤和一件泳衣。**\n> **伟杰：真巧！我十二月放假要跟全家去日本滑雪，正在收拾行李箱，买了一件新羽绒服和一双手套！**\nWhich summary is **TRUE**?",
        options: [
          "Li Ming is flying to warm Singapore with summer clothes, while Wei Jie is packing winter ski gear to fly from Singapore to Japan.",
          "Both Li Ming and Wei Jie are travelling to Harbin together to build snowmen.",
          "Wei Jie is packing T-shirts and a swimsuit for Japan, while Li Ming is packing a puffer jacket for Singapore.",
          "Neither boy is leaving his home city during the December holidays.",
        ],
        answerIndex: 0,
        hints: [
          "Track each boy's destination: Li Ming says **飞新加坡** (flying to Singapore), while Wei Jie says **去日本滑雪** (going to Japan to ski).",
          "Verify what each boy is packing: **T恤衫、短裤、泳衣** vs **新羽绒服、手套**!",
        ],
        explanation:
          "The boys are heading in opposite climate directions: **李明** leaves freezing Beijing for tropical **新加坡** (packing T-shirts, shorts and a swimsuit), while **伟杰** leaves Singapore for winter **日本** (packing a puffer jacket and gloves to ski). Students who mix up the two speakers reverse their suitcase lists!",
      },
    ],
  },

  {
    id: "seasons-m6",
    title: "Seasons Paper 6 — IGCSE Mastery, Nuance & Comprehension",
    questions: [
      {
        id: "seasons-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "four-seasons",
        question: "Which measure word correctly completes **一年有四___季节** (*A year has four seasons*)?",
        options: [
          "个 (ge)",
          "件 (jiàn)",
          "条 (tiáo)",
          "双 (shuāng)",
        ],
        answerIndex: 0,
        hints: ["Think of the opening sentence of the guide: **一年有四个季节**!"],
        explanation:
          "**季节** (*jìjié*, season) takes the general classifier **个** (**四个季节**, **哪个季节**). Classifiers like **件**, **条** and **双** belong to clothing items, never seasons.",
      },
      {
        id: "seasons-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clothing-chuan-dai",
        question: "According to the vocabulary notes, which outfit colour is traditionally worn as an auspicious festive colour for **农历新年** (Chinese New Year)?",
        options: [
          "白色 (báisè — white)",
          "黑色 (hēisè — black)",
          "红色 (hóngsè — red)",
          "蓝色 (lánsè — blue)",
        ],
        answerIndex: 2,
        hints: ["Think of festive lanterns, red packets (**红包**) and New Year tops!"],
        explanation:
          "**红色** (*hóngsè*, red) is the auspicious festive colour traditionally worn for **农历新年** (Chinese New Year). **白色** (white) and **黑色** (black) are traditionally avoided for festive New Year celebrations in Chinese culture.",
      },
      {
        id: "seasons-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "seasonal-activities",
        question: "Every October (**十月**), what classic autumn outing draws crowds to Beijing's **香山** (*Xiāngshān*, Fragrant Hills)?",
        options: [
          "去海边游泳、吃冰淇淋",
          "去爬山、看红叶",
          "在院子里堆雪人、看冰灯",
          "去公园看春天的花",
        ],
        answerIndex: 1,
        hints: ["**香山** is a famous scenic hill outside Beijing known for fiery crimson autumn foliage!"],
        explanation:
          "In October, Beijing's **香山** (*Fragrant Hills*) is famous for **爬山** (hiking) and **看红叶** (viewing red autumn leaves). Confusing **看红叶** (autumn red leaves) with **看花** (spring blossoms) mixes up spring and autumn activities.",
      },
      {
        id: "seasons-m6-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clothing-chuan-dai",
        question: "Which type of footwear is **靴子** (*xuēzi*) — worn with warm socks in snowy winters?",
        options: [
          "Flip-flops / slippers",
          "Summer sandals",
          "White PE trainers",
          "Boots",
        ],
        answerIndex: 3,
        hints: ["Compare **拖鞋** (slippers), **凉鞋** (sandals), **运动鞋** (trainers) and **靴子** (tall winter footwear)!"],
        explanation:
          "**靴子** (*xuēzi*) means **boots** (verb **穿**, classifier **双**: **穿一双靴子**). Students sometimes confuse **靴子** with **袜子** (socks) because both end in **子** (*zi*), but **靴** has leather radical **革** while **袜** has clothing radical **衤**!",
      },
      {
        id: "seasons-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-vs-beijing",
        question: "In **新加坡从来不下雪**, what exact meaning does **从来不** (*cónglái bù*) add before **下雪**?",
        options: [
          "It sometimes snows lightly in December.",
          "It has not snowed yet today, but might snow tonight.",
          "It never snows (never at any time, as a general fact).",
          "It snows less often than in Harbin.",
        ],
        answerIndex: 2,
        hints: [
          "**从来** (*cónglái*) literally means 'from the beginning until now / ever'.",
          "Paired with **不** (for general habits/facts) or **没** (for past experience, **从来没见过雪**), it means 'never'!",
        ],
        explanation:
          "**从来不下雪** means **it never snows** (a permanent tropical fact about Singapore). Learners sometimes confuse **从来不** ('never') with **常常不** ('often doesn't') or **还没** ('not yet'), missing the absolute 'never' force.",
      },
      {
        id: "seasons-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "Inspect the second character of **围巾** (*wéijīn*, scarf). What does **巾** (*jīn*) mean, and which verb + classifier pair accurately with **围巾**?",
        options: [
          "巾 means cloth/towel; pair with 戴 + 条 (戴一条围巾)",
          "巾 means wool/fur; pair with 穿 + 件 (穿一件围巾)",
          "巾 means leather; pair with 戴 + 顶 (戴一顶围巾)",
          "巾 means pair of hands; pair with 穿 + 双 (穿一双围巾)",
        ],
        answerIndex: 0,
        hints: [
          "**围** (*wéi*) means 'to wrap around', and **巾** (*jīn*) means 'cloth / kerchief / towel' (as in **毛巾**).",
          "A scarf is a long flexible neck accessory → remember its accessory verb (**戴**) and long-item classifier (**条**)!",
        ],
        explanation:
          "**巾** means **cloth / towel**, and **围巾** ('wrap-around cloth' = scarf) takes **戴** (accessory) and **条** (long flexible strip): **戴一条围巾**. Students frequently slip into *穿围巾* or *一件围巾* because scarves keep you warm like a coat.",
      },
      {
        id: "seasons-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "four-seasons",
        question: "Look closely at the character **寒** (*hán*, in **寒冷** freezing cold). Which visual story built into **寒** helps you remember its meaning?",
        options: [
          "Two blazing fires 火 + 火 stacked on top of each other",
          "A bright sun 日 rising over green bamboo 竹",
          "Harvest grain 禾 standing beside a warm campfire 火",
          "A person sheltering under a roof 宀 packed with straw above two ice crystals 冫",
        ],
        answerIndex: 3,
        hints: [
          "Check the top (**宀** roof) and bottom (**冫** two-dot ice) of **寒**!",
          "Remember that **冬** (winter) and **冷** (cold) also share that same two-dot ice radical **冫**!",
        ],
        explanation:
          "**寒** pictures a person under a roof (**宀**) insulated with straw over two ice strokes (**冫**) — capturing bitter winter cold (**寒冷**). Two stacked fires (**火 + 火**) belong to **炎** (scorching summer heat), not **寒**!",
      },
      {
        id: "seasons-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "seasonal-activities",
        question: "Which sentence puts **每个周末** (*every weekend*) and **都** (*all*) in the **100% grammatical** Mandarin order for **'In summer I go swimming every weekend'**?",
        options: [
          "夏天我都每个周末去游泳。",
          "夏天我每个周末都去游泳。",
          "我每个周末去游泳都在夏天。",
          "都夏天我每个周末去游泳。",
        ],
        answerIndex: 1,
        hints: [
          "Just like **一年四季都…**, the adverb **都** MUST come **after** the 'every…' phrase (**每个周末**) and directly before the verb (**去游泳**)!",
          "Keep the season (**夏天**) at the front before the action.",
        ],
        explanation:
          "**夏天我每个周末都去游泳。** places **都** immediately after **每个周末** ('every weekend') and right before **去游泳**. Placing **都** *before* **每个周末** (*我都每个周末*) mirrors English 'all every weekend' and breaks Mandarin adverb order.",
      },
      {
        id: "seasons-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "Why are **一件白色的衬衫** and **一件白衬衫** both natural in Mandarin, whereas *一件白色衬衫* (dropping **的** after two-character **白色**) is flagged as an exam mistake?",
        options: [
          "Because 衬衫 cannot be white in Chinese grammar",
          "Because 的 is only allowed with shoes and trousers, never shirts",
          "Because two-character colour words (白色 / 红色 / 蓝色) require 的 before a clothing noun, whereas a single-character colour (白 / 红 / 蓝) can attach directly",
          "Because 一件 can only precede a one-character colour word",
        ],
        answerIndex: 2,
        hints: [
          "Count the characters in **白色** (2 characters) versus **白** (1 character).",
          "Check the guide's Exam Mistakes list: *Forgetting **的** between a two-character colour and a clothing noun*!",
        ],
        explanation:
          "Two-character colour modifiers (**白色的, 红色的, 蓝色的**) require **的** before the clothing noun (**一件白色的衬衫**), while single-character colours can attach directly (**一件白衬衫**, **一条黑裤子**). Dropping **的** after a two-character colour (*一件白色衬衫*) sounds clipped and loses accuracy marks.",
      },
      {
        id: "seasons-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "describing-favourite-season",
        question: "A Tanglin student visiting Beijing in October writes: **北京的秋天很干燥，一点儿也不潮湿。** What does **一点儿也不潮湿** mean?",
        options: [
          "Not humid at all",
          "A tiny bit humid",
          "Much more humid than Singapore",
          "Both humid and freezing cold",
        ],
        answerIndex: 0,
        hints: [
          "Break down the high-scoring negative frame **一点儿 + 也 + 不 + Adjective**!",
          "Literally: 'not even a tiny bit + humid'!",
        ],
        explanation:
          "**一点儿也不 + Adjective** means **not [Adj] at all** — so **一点儿也不潮湿** means 'not humid at all'. Don't confuse **一点儿也不潮湿** ('not humid at all') with **有点儿潮湿** ('a bit humid'), which is its opposite!",
      },
      {
        id: "seasons-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-vs-beijing",
        question: "Read this 4-city December weather bulletin:\n- **新加坡**：32°C，下大雨\n- **昆明**：20°C，晴天，很暖和\n- **北京**：−2°C，晴天，干燥\n- **哈尔滨**：−18°C，下大雪\n\nWhich two cities best match the idioms **四季如春** (*like spring all year*) and **冰天雪地** (*world of ice and snow*) respectively?",
        options: [
          "新加坡 (四季如春) and 北京 (冰天雪地)",
          "北京 (四季如春) and 新加坡 (冰天雪地)",
          "哈尔滨 (四季如春) and 昆明 (冰天雪地)",
          "昆明 (四季如春) and 哈尔滨 (冰天雪地)",
        ],
        answerIndex: 3,
        hints: [
          "Find the mild 20°C 'Spring City' (**春城**) for **四季如春**.",
          "Find the sub-zero −18°C city with heavy snow (**下大雪**) for **冰天雪地**!",
        ],
        explanation:
          "**昆明** (20°C, sunny and warm even in December) matches **四季如春**, while **哈尔滨** (−18°C, heavy snow) matches **冰天雪地**. **新加坡** matches **四季如夏** (never **四季如春**!), a common mix-up when skimming the four-character idioms.",
      },
      {
        id: "seasons-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "seasonal-activities",
        question: "Why does the vocabulary note say students in tropical Singapore can easily enjoy **滑冰** (*huá bīng*) locally, even though they have to fly abroad for **滑雪** (*huá xuě*)?",
        options: [
          "Because 滑冰 means swimming at Sentosa Beach",
          "Because 滑冰 means hiking in Bukit Timah hills",
          "Because 滑冰 is ice-skating on an indoor ice rink in a shopping mall, whereas 滑雪 requires snowy mountain slopes",
          "Because 滑冰 is played with a bicycle in the park",
        ],
        answerIndex: 2,
        hints: [
          "Compare the second character in each verb: **冰** (*bīng*, ice) vs **雪** (*xuě*, snow).",
          "Where can you find frozen **冰** indoors in a 32°C equatorial city?",
        ],
        explanation:
          "**滑冰** (*ice-skating*) takes place on ice (**冰**), which exists indoors in Singapore malls, whereas **滑雪** (*skiing*) requires snow (**雪**) on wintry slopes such as in Japan or northern China. Treating **滑冰** and **滑雪** as synonyms misses the **冰 vs 雪** contrast!",
      },
      {
        id: "seasons-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "Spot the ONE wearable item below that does **NOT** contain the 5-stroke clothing radical **衤** (*yīzìpáng*):",
        options: [
          "衬衫 (chènshān — shirt)",
          "帽子 (màozi — hat)",
          "裤子 (kùzi — trousers)",
          "袜子 (wàzi — socks)",
        ],
        answerIndex: 1,
        hints: [
          "Inspect the left-hand side of the first character in all four words.",
          "Three start with **衤** (clothing); one starts with **巾** (cloth/headgear, just like **围巾**)!",
        ],
        explanation:
          "**帽子** (*màozi*, hat) starts with the cloth radical **巾** on the left (not **衤**!), whereas **衬衫**, **裤子** and **袜子** all use the 5-stroke clothing radical **衤**. Checking radicals carefully helps you avoid writing fake hybrid characters in Paper 4.",
      },
      {
        id: "seasons-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "describing-favourite-season",
        question: "In the holiday planning sentence **如果今年十二月我们去哈尔滨，我就买一件厚羽绒服**, how do **如果** (*rúguǒ*) and **就** (*jiù*) work together?",
        options: [
          "如果 introduces the 'if' condition, and 就 connects smoothly to the resulting action ('then I will…')",
          "如果 means 'although', and 就 means 'however'",
          "如果 means 'because', and 就 means 'never'",
          "如果 marks past tense, and 就 marks a question",
        ],
        answerIndex: 0,
        hints: [
          "Translate **如果…，就…** into English: 'If…, then…'.",
          "Notice that **就** sits directly **after** the subject **我** in the second clause (**我就买…**, never *就我买*)!",
        ],
        explanation:
          "**如果…，(主语) + 就…** expresses a clear 'if…, then…' conditional (**If we go to Harbin this December, then I will buy a thick puffer jacket**). Students often confuse **如果…就…** with **虽然…但是…** ('although… but…') or place **就** before the subject **我**.",
      },
      {
        id: "seasons-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "four-seasons",
        question: "In everyday speech we say **春天、夏天、秋天、冬天**, yet in **春夏秋冬**, **春暖花开**, **秋高气爽** and **四季如夏** the character **天** disappears. Why?",
        options: [
          "Because 天 is only used in Singapore and never in Beijing",
          "Because dropping 天 makes the seasons mean 'yesterday' instead",
          "Because 天 is forbidden whenever you write about weather",
          "Because 4-character idioms (成语) and set compounds compress each season to its single core character (春 / 夏 / 秋 / 冬)",
        ],
        answerIndex: 3,
        hints: [
          "Count the total number of characters in **春夏秋冬**, **春暖花开**, **秋高气爽** and **四季如夏**.",
          "Think about how Mandarin **成语** pack rich imagery into a tight 4-character rhythm!",
        ],
        explanation:
          "Mandarin 4-character set phrases and **成语** condense each season to one character (**春、夏、秋、冬**) to maintain crisp 4-syllable balance, whereas standalone everyday nouns add **天** (**春天、夏天、秋天、冬天**). Mixing both — such as writing *春天暖花开* — breaks the idiom!",
      },
      {
        id: "seasons-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "singapore-vs-beijing",
        question: "Audit this flawed IGCSE sentence: *北京比新加坡的冬天冷得多，而且新加坡的气候比北京不一样。* Which revision fixes **BOTH** grammar and logic errors completely?",
        options: [
          "北京的冬天比新加坡很冷得多，而且新加坡的气候跟北京不一样。",
          "北京的冬天比新加坡冷得多，而且新加坡的气候跟北京不一样。",
          "新加坡的冬天比北京冷得多，而且新加坡的气候比北京很不一样。",
          "北京比新加坡的冬天冷得多，而且新加坡的气候和北京一样。",
        ],
        answerIndex: 1,
        hints: [
          "Error 1: Singapore has NO winter (**新加坡没有冬天**), and you should compare **北京的冬天** against **新加坡** (not all of Beijing vs 'Singapore's winter')!",
          "Error 2: **不一样** requires **跟 / 和**, NEVER **比**, and **比…冷得多** must NOT contain **很**!",
        ],
        explanation:
          "**北京的冬天比新加坡冷得多，而且新加坡的气候跟北京不一样。** repairs both errors: it compares **北京的冬天** cleanly against **新加坡** (with no **很**!) and replaces the illegal *比…不一样* with **跟…不一样**.",
      },
      {
        id: "seasons-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clothing-chuan-dai",
        question: "Read this Lost & Found notice at school:\n> **谁丢了一只蓝色的运动鞋、一块黑色的手表和一副眼镜？请来老师办公室拿。**\nWhich exact items are waiting in the teacher's office?",
        options: [
          "One single blue trainer (not a pair), a black wristwatch, and a pair of glasses",
          "A matching pair of blue trainers, a black belt, and sunglasses",
          "One blue sock, a black school bag, and a white hat",
          "Two pairs of blue leather shoes, a black jumper, and a scarf",
        ],
        answerIndex: 0,
        hints: [
          "Look closely at the classifier before **蓝色的运动鞋**: is it **双** (a pair) or **只** (one single odd shoe)?",
          "Verify **一块黑色的手表** (a black wristwatch) and **一副眼镜** (a pair of spectacles/glasses)!",
        ],
        explanation:
          "**一只蓝色的运动鞋** means **one single blue trainer** (using **只**, NOT **双**!), alongside **一块黑色的手表** (a black wristwatch) and **一副眼镜** (a pair of glasses). Skimming past **只** and assuming 'a pair of trainers' is a classic reading-comprehension trap!",
      },
      {
        id: "seasons-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "seasonal-activities",
        question: "A family of four in Singapore checks their suitcase for a December ski trip to Japan:\n> **行李箱里有四件羽绒服、四条围巾、四顶帽子、四双手套和四双靴子。**\nWhich statement correctly explains which verbs to use when **packing** vs **wearing** all five items?",
        options: [
          "Use 戴 to pack all five items, and use 穿 to wear all five on the ski slope.",
          "Use 穿 to pack all five items, and use 带 to wear all five on the ski slope.",
          "Use 带 when packing all five items into the suitcase; on the ski slope, use 穿 for 羽绒服 and 靴子, and 戴 for 围巾, 帽子 and 手套.",
          "Use 带 for 羽绒服 only; on the ski slope, use 穿 for 围巾 and 手套 and 戴 for 靴子.",
        ],
        answerIndex: 2,
        hints: [
          "Inside a suitcase (**行李箱**), one single verb covers *bringing/packing* everything regardless of garment vs accessory: **带**!",
          "Once dressed on the slope, split core clothes/footwear (**羽绒服, 靴子** → **穿**) from accessories (**围巾, 帽子, 手套** → **戴**)!",
        ],
        explanation:
          "When packing luggage, **带** (*bring/pack*) covers all five items cleanly. Once putting them on, core outerwear and boots (**羽绒服、靴子**) take **穿**, whereas scarves, hats and gloves (**围巾、帽子、手套**) take **戴**. Using **穿** for gloves/scarves or **戴** for boots is a high-frequency error.",
      },
      {
        id: "seasons-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "describing-favourite-season",
        question: "Read Anna's travel blog excerpt carefully:\n> **我住在新加坡，这里一年四季如夏，出门常常穿T恤衫和短裤。可是上个月我第一次去北京看秋天！北京的十月不冷也不热，香山的红叶美极了。虽然我很喜欢新加坡的美食，但是气候上我更喜欢北京的秋天。**\nWhich statement about Anna is **TRUE**?",
        options: [
          "She visits Beijing every autumn and dislikes Singapore's food.",
          "She thinks Beijing's October weather is freezing and snowy.",
          "She lives in Beijing and flew to Singapore for the first time last month.",
          "Last month was her first time experiencing autumn in Beijing; she loves Singapore's food, yet prefers Beijing's autumn climate.",
        ],
        answerIndex: 3,
        hints: [
          "Check **上个月我第一次去北京看秋天** (*last month I went to Beijing for the first time to see autumn*).",
          "Trace the contrast inside **虽然我很喜欢新加坡的美食，但是气候上我更喜欢北京的秋天**!",
        ],
        explanation:
          "Anna lives in Singapore, visited Beijing's autumn **for the first time** (**第一次**) last month, loved the mild **不冷也不热** October weather and Fragrant Hills red leaves (**美极了**), and states that although she loves Singapore's food, she prefers Beijing's autumn climate. Misreading **虽然…但是…** causes students to think she dislikes Singapore's food.",
      },
      {
        id: "seasons-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "describing-favourite-season",
        question: "An IGCSE speaking examiner asks: **你为什么周末穿得跟上学不一样？** (*Why do you dress differently at weekends from school days?*) Which answer earns the highest Language Range & Accuracy marks?",
        options: [
          "我上学穿衣服，周末也穿衣服，一样不一样我都喜欢。",
          "星期一到星期五上学都要穿校服和一双黑色的皮鞋，可是周末去乌节路或者海边的时候，因为天气又热又潮湿，所以我喜欢穿一件T恤衫、一条短裤和一双运动鞋，再戴一副太阳镜，舒服极了！",
          "虽然星期一到星期五我戴校服和一双短裤，所以周末我穿帽子去海边。",
          "周末比上学很舒服，我每天穿两二件白色的T恤衫和戴运动鞋。",
        ],
        answerIndex: 1,
        hints: [
          "Eliminate any answer with **戴校服**, **一双短裤**, **虽然…所以…**, **比…很…**, **两二件**, or **戴运动鞋**!",
          "Look for clear weekday vs weekend contrast, accurate **穿 + 件/条/双** and **戴 + 副**, **因为…所以…**, and **舒服极了**.",
        ],
        explanation:
          "The winning response contrasts weekday uniform (**穿校服和一双黑色的皮鞋**) with weekend casual wear (**一件T恤衫、一条短裤、一双运动鞋、戴一副太阳镜**), justifies it with **因为天气又热又潮湿，所以…**, and finishes with **舒服极了** — zero classifier, verb, or connector traps!",
      },
    ],
  },
];
