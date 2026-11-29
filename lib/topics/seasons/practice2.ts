import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "seasons-p3",
    title: "Seasons Practice Paper 3 — IGCSE Synthesis, Outfits & World Climates",
    questions: [
      {
        id: "seasons-p3-q01",
        kind: "short",
        difficulty: "warmup",
        guideRef: "four-seasons",
        question: "Write **'season'** in Mandarin (2 characters, as in **四个______**):",
        answer: {
          type: "text",
          accept: ["季节", "jìjié", "jì jié"],
          display: "季节 (jìjié)",
        },
        hints: ["Starts with **季** (*jì*) + **节** (*jié*)."],
        solution: ["'Season' is **季节** (*jìjié*)."],
      },
      {
        id: "seasons-p3-q02",
        kind: "short",
        difficulty: "warmup",
        guideRef: "clothing-chuan-dai",
        question: "Write **'take off'** (clothes/shoes — the opposite of **穿**) in Mandarin (1 character):",
        answer: {
          type: "text",
          accept: ["脱", "tuō"],
          display: "脱 (tuō)",
        },
        hints: ["Pronounced **tuō** (1st tone), with **月** on the left."],
        solution: ["'To take off (clothes/shoes)' is **脱** (*tuō*)."],
      },
      {
        id: "seasons-p3-q03",
        kind: "short",
        difficulty: "core",
        guideRef: "four-seasons",
        question: "Write the 4-character idiom meaning **'like summer in all four seasons'** (used for Singapore's climate):",
        answer: {
          type: "text",
          accept: ["四季如夏", "sìjì rú xià", "sìjìrúxià"],
          display: "四季如夏 (sìjì rú xià)",
        },
        hints: [
          "Starts with **四季** (*four seasons*).",
          "Ends with **如夏** (*like summer*).",
        ],
        solution: ["**四季如夏** (*sìjì rú xià*)."],
      },
      {
        id: "seasons-p3-q04",
        kind: "short",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "Write **'a white shirt'** in Mandarin (7 characters, using **件** and **白色的**):",
        answer: {
          type: "text",
          accept: [
            "一件白色的衬衫",
            "一件白色的衬衣",
            "一件白衬衫",
            "一件白衬衣",
            "yí jiàn báisè de chènshān",
            "yījiàn báisè de chènshān",
            "yí jiàn báisè de chènyī",
          ],
          display: "一件白色的衬衫 (yí jiàn báisè de chènshān)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["一条白色的衬衫"] },
            feedback: "Shirts (衬衫) are upper-body garments, so use 件 (jiàn), not 条!",
          },
        ],
        hints: [
          "Classifier for shirts: **件** (*jiàn*).",
          "Combine **一件** + **白色的** + **衬衫** (both characters of **衬衫** have 5-stroke **衤**!).",
        ],
        solution: ["**一件白色的衬衫** (*yí jiàn báisè de chènshān*)."],
      },
      {
        id: "seasons-p3-q05",
        kind: "short",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "Write **'wear a wristwatch'** in Mandarin using the accessory verb and **块** (or **只**) (5 characters: ___一___手表):",
        answer: {
          type: "text",
          accept: [
            "戴一块手表",
            "戴一只手表",
            "dài yí kuài shǒubiǎo",
            "dài yī kuài shǒubiǎo",
            "dài yì zhī shǒubiǎo",
            "dài yī zhī shǒubiǎo",
          ],
          display: "戴一块手表 (dài yí kuài shǒubiǎo)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["穿一块手表", "穿一只手表"] },
            feedback: "Watches are wrist accessories — use 戴 (dài), never 穿!",
          },
        ],
        hints: [
          "Wristwatches are accessories → verb **戴** (*dài*).",
          "Use classifier **块** (*kuài*) or **只** (*zhī*).",
        ],
        solution: ["**戴一块手表** (*dài yí kuài shǒubiǎo*)."],
      },
      {
        id: "seasons-p3-q06",
        kind: "short",
        difficulty: "core",
        guideRef: "seasonal-activities",
        question: "Write **'view red autumn leaves'** in Mandarin (3 characters):",
        answer: {
          type: "text",
          accept: ["看红叶", "kàn hóngyè", "kànhóngyè"],
          display: "看红叶 (kàn hóngyè)",
        },
        hints: [
          "**看** (*kàn*, look at/view) + **红** (*hóng*, red) + **叶** (*yè*, leaves).",
          "Famous October activity at Beijing's Fragrant Hills (**香山**)!",
        ],
        solution: ["'View red leaves' is **看红叶** (*kàn hóngyè*)."],
      },
      {
        id: "seasons-p3-q07",
        kind: "short",
        difficulty: "core",
        guideRef: "seasonal-activities",
        question: "Translate into Mandarin: **'In spring our whole family goes to the park to see flowers.'** (Use **春天**, **我们全家**, and **去公园看花**.)",
        answer: {
          type: "text",
          accept: [
            "春天我们全家去公园看花",
            "我们全家春天去公园看花",
            "春天我们全家一起去公园看花",
            "Chūntiān wǒmen quánjiā qù gōngyuán kàn huā",
          ],
          display: "春天我们全家去公园看花。 (Chūntiān wǒmen quánjiā qù gōngyuán kàn huā.)",
        },
        hints: [
          "Keep STPV word order: **春天** + **我们全家** + **去公园** + **看花**.",
          "Never put **春天** or **在公园** at the end of the sentence!",
        ],
        solution: ["**春天我们全家去公园看花。**"],
      },
      {
        id: "seasons-p3-q08",
        kind: "short",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "Translate into Mandarin: **'This jacket fits very well / is very suitable.'** → **这件外套很______。** (Fill in the 2-character adjective.)",
        answer: {
          type: "text",
          accept: ["合适", "合身", "héshì", "hé shì", "héshēn"],
          display: "合适 (héshì)",
        },
        hints: [
          "Starts with **合** (*hé*, match/fit together) + **适** (*shì*, suitable).",
          "Used when trying on clothes that are **不大不小**!",
        ],
        solution: ["'Suitable / fitting well' is **合适** (*héshì*)."],
      },
      {
        id: "seasons-p3-q09",
        kind: "short",
        difficulty: "core",
        guideRef: "singapore-vs-beijing",
        question: "Unscramble into a natural Mandarin sentence: **凉快 / 比 / 秋天 / 夏天 / 得多**",
        answer: {
          type: "text",
          accept: [
            "秋天比夏天凉快得多",
            "Qiūtiān bǐ xiàtiān liángkuai de duō",
          ],
          display: "秋天比夏天凉快得多。 (Qiūtiān bǐ xiàtiān liángkuai de duō.)",
        },
        hints: [
          "Which season is cooler — **秋天** (autumn) or **夏天** (summer)? Put **秋天** first!",
          "Place **得多** right *after* **凉快**.",
        ],
        solution: ["**秋天比夏天凉快得多。** (*Autumn is much cooler than summer.*)."],
      },
      {
        id: "seasons-p3-q10",
        kind: "short",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        question: "Read: **姐姐买了两件衬衫（一件八十元）和一条裙子（一百四十元）。** How much did she spend in total in RMB (**元**)? (Type a number.)",
        answer: {
          type: "number",
          value: 300,
          display: "300",
        },
        traps: [
          {
            spec: { type: "number", value: 220 },
            feedback: "Look closely at 两件衬衫! She bought TWO shirts at 80 RMB each (2 × 80 = 160 RMB), plus 140 RMB for the skirt = 300!",
          },
        ],
        hints: [
          "**两件衬衫（一件八十元）** = 2 shirts × 80 RMB = 160 RMB.",
          "Add **一条裙子（一百四十元）** = 140 RMB!",
        ],
        solution: [
          "2 shirts × 80 元 = 160 元.",
          "160 元 + 140 元 = **300** 元.",
        ],
      },
      {
        id: "seasons-p3-q11",
        kind: "short",
        difficulty: "challenge",
        guideRef: "clothing-chuan-dai",
        question: "Translate into Mandarin: **'two pairs of black leather shoes'** (7 characters, using **两**, **双**, and **黑色的**):",
        answer: {
          type: "text",
          accept: [
            "两双黑色的皮鞋",
            "两双黑皮鞋",
            "liǎng shuāng hēisè de píxié",
          ],
          display: "两双黑色的皮鞋 (liǎng shuāng hēisè de píxié)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["二双黑色的皮鞋", "二双黑皮鞋"] },
            feedback: "Always use 两 (liǎng), NEVER 二, before a measure word like 双!",
          },
        ],
        hints: [
          "Use **两** before the pair classifier **双**: **两双**.",
          "Follow with **黑色的** + **皮鞋** (*leather shoes*).",
        ],
        solution: ["**两双黑色的皮鞋** (*liǎng shuāng hēisè de píxié*)."],
      },
      {
        id: "seasons-p3-q12",
        kind: "short",
        difficulty: "challenge",
        guideRef: "describing-favourite-season",
        question: "Translate into Mandarin: **'My favourite season is spring.'** (Include **的** in the right place!)",
        answer: {
          type: "text",
          accept: [
            "我最喜欢的季节是春天",
            "Wǒ zuì xǐhuan de jìjié shì chūntiān",
          ],
          display: "我最喜欢的季节是春天。 (Wǒ zuì xǐhuan de jìjié shì chūntiān.)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["我最喜欢季节是春天", "我的最喜欢季节是春天"] },
            feedback: "Place 的 right after 我最喜欢 to modify 季节: 我最喜欢的季节是春天!",
          },
        ],
        hints: [
          "The modifier **我最喜欢** ('that I like best') needs **的** right before **季节**!",
          "Finish with **是春天**.",
        ],
        solution: ["**我最喜欢的季节是春天。** (*Wǒ zuì xǐhuan de jìjié shì chūntiān.*)."],
      },
      {
        id: "seasons-p3-q13",
        kind: "written",
        difficulty: "core",
        guideRef: "four-seasons",
        marks: 5,
        question:
          "**IGCSE 0547 Postcard from Beijing in Autumn (约50–70字):**\nImagine you are on a Tanglin school exchange trip in **北京** in October (**十月**)! Write a message home to your parents in Singapore covering ALL FIVE points:\n1. What season it is in Beijing right now and how the air/sky feels (**秋天 / 秋高气爽 / 凉快**).\n2. Compare Beijing's weather right now with Singapore's (**比新加坡…**).\n3. What clothes & accessories you are wearing today (**穿…戴…** + classifiers).\n4. Where you went today and what you saw (**去香山爬山 / 看红叶**).\n5. How you feel about this season!",
        hints: [
          "Use **北京现在是秋天，秋高气爽，比新加坡凉快得多** to cover Points 1 and 2 cleanly!",
          "Describe your outfit with **穿一件毛衣、一条牛仔裤和一双运动鞋，戴一条围巾**, then add **去爬山看红叶**.",
        ],
        modelAnswer:
          "爸爸妈妈好！我现在在北京。十月的北京是秋天，秋高气爽，白天十八度，比新加坡凉快得多，一点儿也不潮湿。今天我穿了一件蓝色的毛衣、一条牛仔裤和一双运动鞋，还戴了一条围巾。上午我们跟老师一起去香山爬山、看红叶，风景美极了！我太喜欢北京的秋天了！",
        markScheme: [
          {
            point: "Identifies Beijing's autumn season and pleasant cool climate (秋天 / 秋高气爽 / 凉快).",
            keywords: ["北京", "秋天", "秋高气爽", "凉快", "十月"],
          },
          {
            point: "Compares Beijing accurately with Singapore using 比 (without 很).",
            keywords: ["比", "新加坡", "得多", "一点儿"],
          },
          {
            point: "Describes outfit accurately using 穿 and 戴 with classifiers.",
            keywords: ["穿", "戴", "件", "条", "双", "毛衣", "围巾"],
          },
          {
            point: "Describes hiking / viewing red leaves in STPV order.",
            keywords: ["爬山", "看红叶", "红叶", "公园", "山"],
          },
          {
            point: "Expresses clear enthusiasm/feeling about autumn.",
            keywords: ["喜欢", "舒服", "高兴", "开心", "美"],
          },
        ],
        commonError:
          "Writing *我们去爬山在香山今天* (English end-heavy order) instead of **今天我们去香山爬山**.",
      },
      {
        id: "seasons-p3-q14",
        kind: "written",
        difficulty: "challenge",
        guideRef: "describing-favourite-season",
        marks: 6,
        question:
          "**IGCSE 0547 Comparative Speech Script (90–130 characters):**\nWrite a speech for your Mandarin class titled **《新加坡与中国的四季和穿着》** (*Seasons & Clothing in Singapore vs China*). Include:\n- Why Singapore's wardrobe stays nearly the same all year (**一年四季如夏**)\n- How people in northern China change outfits across **春夏秋冬**\n- Accurate contrast of **穿**, **戴** and **带**, plus at least **three different classifiers** (**件, 条, 双, 顶, 副**)\n- Which climate you prefer living or holidaying in, using **虽然…但是…** and **因为…所以…**!",
        hints: [
          "Organise into two crisp paragraphs: Paragraph 1 on Singapore (**穿T恤衫、短裤，戴太阳镜，带雨伞**), Paragraph 2 on China's four seasons (**四季分明：春天…冬天穿羽绒服、戴帽子和手套**).",
          "Close with **虽然…但是…** and **因为…所以…** to state your personal verdict!",
        ],
        modelAnswer:
          "大家好！新加坡的气候跟中国北方很不一样。因为新加坡一年四季如夏，每天都很热，所以我们平常只穿一件T恤衫、一条短裤和一双凉鞋，出门戴一副太阳镜，书包里带一把雨伞。可是北京四季分明：春天春暖花开，人们穿衬衫和外套；冬天非常寒冷，常常下雪，大家都要穿厚羽绒服和靴子，还要戴一顶帽子和一双手套。虽然住在新加坡不用买很多厚衣服很方便，但是我放假的时候最喜欢去中国看雪、滑雪！",
        markScheme: [
          {
            point: "Contrasts Singapore and China's climates using 不一样, 四季如夏 and 四季分明.",
            keywords: ["新加坡", "不一样", "四季如夏", "四季分明", "气候"],
          },
          {
            point: "Uses 穿, 戴 and 带 accurately without mixing them up.",
            keywords: ["穿", "戴", "带"],
          },
          {
            point: "Demonstrates at least three distinct classifiers accurately (件 / 条 / 双 / 顶 / 副 / 把).",
            keywords: ["件", "条", "双", "顶", "副", "把"],
          },
          {
            point: "Describes seasonal wardrobe changes across China's seasons.",
            keywords: ["春天", "冬天", "羽绒服", "衬衫", "外套", "手套", "帽子"],
          },
          {
            point: "Uses paired 因为…所以… accurately.",
            keywords: ["因为", "所以"],
          },
          {
            point: "Uses paired 虽然…但是… to justify personal preference.",
            keywords: ["虽然", "但是", "喜欢"],
          },
        ],
        commonError:
          "Using **双** for trousers/shorts (*一双短裤*) or forgetting **但是** in **虽然…但是…**.",
      },
    ],
  },

  {
    id: "seasons-p4",
    title: "Seasons Practice Paper 4 — Written Translation, Error Surgery & IGCSE Composition",
    questions: [
      {
        id: "seasons-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "four-seasons",
        marks: 2,
        question:
          "**Describe & Upgrade (2 marks):**\nWrite **two** natural Simplified Chinese sentences describing **spring** (**春天**) and **autumn** (**秋天**) in Beijing. Include the core feeling adjectives (**暖和** and **凉快**) AND upgrade at least one sentence with a 4-character idiom (**春暖花开** or **秋高气爽**).",
        hints: [
          "For spring, pair **北京的春天** with **很暖和** and **春暖花开** (spring is warm and flowers bloom).",
          "For autumn, pair **北京的秋天** with **不冷也不热**, **非常凉快**, and **秋高气爽** (clear skies and crisp air).",
        ],
        modelAnswer:
          "1. 北京的春天非常暖和，春暖花开，常常下小雨。 (Běijīng de chūntiān fēicháng nuǎnhuo, chūn nuǎn huā kāi, chángcháng xià xiǎoyǔ.)\n2. 北京的秋天不冷也不热，非常凉快，秋高气爽。 (Běijīng de qiūtiān bù lěng yě bú rè, fēicháng liángkuai, qiū gāo qì shuǎng.)",
        markScheme: [
          {
            point: "Accurately describes spring in Beijing using 春天 + 暖和 (and/or 春暖花开).",
            keywords: ["春天", "暖和", "春暖花开", "chūntiān", "nuǎnhuo", "spring", "warm"],
          },
          {
            point: "Accurately describes autumn in Beijing using 秋天 + 凉快 (and/or 秋高气爽 / 不冷也不热).",
            keywords: ["秋天", "凉快", "秋高气爽", "不冷也不热", "qiūtiān", "liángkuai", "autumn", "cool"],
          },
        ],
        commonError:
          "Swapping **暖和** (spring warmth) and **凉快** (autumn coolness), or accidentally inserting **天** into a 4-character idiom (*春天暖花开* instead of **春暖花开**).",
      },
      {
        id: "seasons-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "clothing-chuan-dai",
        marks: 2,
        question:
          "**Explain the Grammar Rules (2 marks):**\nA younger student keeps writing *一双裤子* and *穿帽子*. In clear English (with correct Mandarin examples), explain:\n1. Why trousers take **条** (*tiáo*) instead of **双** (*shuāng*).\n2. Why hats take **戴** (*dài*) instead of **穿** (*chuān*).",
        hints: [
          "Compare the physical shape of trousers (ONE sewn garment) against shoes or socks (TWO separate matching pieces).",
          "Compare the literal core idea of **穿** (passing limbs through an opening into clothes/footwear) against **戴** (perching or clipping an accessory onto the head, face, neck, hands or wrist).",
        ],
        modelAnswer:
          "1. Although English says 'a pair of trousers', Mandarin reserves **双** (*shuāng*) strictly for TWO physically separate items (like **一双鞋** or **一双袜子**). Trousers are sewn into ONE long, flexible garment, so they take **条** (*tiáo*): **一条裤子** (*yì tiáo kùzi*).\n2. **穿** (*chuān*, literally passing limbs through an opening) is for core clothing and footwear (**穿衬衫、穿运动鞋**), whereas **戴** (*dài*) is for accessories perched on the head, face, neck, hands or wrist — so hats take **戴** and **顶**: **戴一顶帽子** (*dài yì dǐng màozi*).",
        markScheme: [
          {
            point: "Explains that 双 requires two separate pieces while trousers are one connected long garment taking 条, with a correct Mandarin example (一条裤子 / 一条牛仔裤).",
            keywords: ["条", "双", "一条裤子", "一条牛仔裤", "tiáo", "shuāng", "separate", "one", "long"],
          },
          {
            point: "Explains 穿 (core garments/footwear through an opening) vs 戴 (accessories on head/face/neck/hands/wrist), with a correct Mandarin example (戴帽子 / 戴一顶帽子).",
            keywords: ["穿", "戴", "戴帽子", "戴一顶帽子", "chuān", "dài", "accessory", "accessories", "head"],
          },
        ],
        commonError:
          "Claiming **穿** is only for tops and **戴** is for shoes/socks — remember footwear and socks (**运动鞋、皮鞋、袜子**) ALWAYS take **穿**!",
      },
      {
        id: "seasons-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "singapore-vs-beijing",
        marks: 3,
        question:
          "**Climate Comparison Translation (3 marks):**\nTranslate all **three** sentences into accurate Simplified Chinese:\n1. Singapore is like summer all year round, with neither winter nor autumn.\n2. Beijing's summer is just as hot as Singapore's.\n3. London's climate is very different from Singapore's.",
        hints: [
          "Sentence 1: pair **一年四季如夏** with **没有冬天，也没有秋天** (never *不有*!).",
          "Sentences 2 & 3: use **A + 跟 + B + 一样热** and **A + 跟 + B + 很不一样** — NEVER use **比** with **一样 / 不一样**!",
        ],
        modelAnswer:
          "1. 新加坡一年四季如夏，没有冬天，也没有秋天。 (Xīnjiāpō yìnián sìjì rú xià, méiyǒu dōngtiān, yě méiyǒu qiūtiān.)\n2. 北京的夏天跟新加坡一样热。 (Běijīng de xiàtiān gēn Xīnjiāpō yíyàng rè.)\n3. 伦敦的气候跟新加坡很不一样。 (Lúndūn de qìhòu gēn Xīnjiāpō hěn bù yíyàng.)",
        markScheme: [
          {
            point: "Translates Sentence 1 cleanly with 一年四季如夏 (or 一年四季都很热) and 没有冬天，也没有秋天.",
            keywords: ["新加坡", "四季如夏", "没有冬天", "没有秋天", "sìjì rú xià", "méiyǒu"],
          },
          {
            point: "Translates Sentence 2 using A 跟/和 B 一样热 (no 比).",
            keywords: ["北京", "夏天", "跟", "和", "一样热", "yíyàng rè"],
          },
          {
            point: "Translates Sentence 3 using 伦敦的气候跟/和新加坡很不一样 (no 比).",
            keywords: ["伦敦", "气候", "跟", "和", "很不一样", "不一样", "qìhòu", "bù yíyàng"],
          },
        ],
        commonError:
          "Mixing **比** into equality/difference frames (*北京的夏天比新加坡一样热* or *伦敦的气候比新加坡不一样*), or writing *不有冬天* instead of **没有冬天**.",
      },
      {
        id: "seasons-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "clothing-chuan-dai",
        marks: 3,
        question:
          "**Describe Two Winter Outfits (3 marks):**\nWrite **two** complete Simplified Chinese sentences describing what Dad and Older Sister wear in winter. Include **穿**, **戴**, two-character colours with **的**, and exact classifiers:\n- **爸爸 (Dad):** a black overcoat, a white shirt, and a black wristwatch.\n- **姐姐 (Older sister):** a red jumper, a pair of blue jeans, and a yellow scarf.",
        hints: [
          "Group each person's **穿** items first (**一件黑色的大衣、一件白色的衬衫**; **一件红色的毛衣、一条蓝色的牛仔裤**).",
          "Switch verb to **戴** for the wristwatch (**一块黑色的手表** or **一只…**) and the scarf (**一条黄色的围巾**)!",
        ],
        modelAnswer:
          "1. 冬天爸爸穿一件黑色的大衣和一件白色的衬衫，戴一块黑色的手表。 (Dōngtiān bàba chuān yí jiàn hēisè de dàyī hé yí jiàn báisè de chènshān, dài yí kuài hēisè de shǒubiǎo.)\n2. 冬天姐姐穿一件红色的毛衣和一条蓝色的牛仔裤，戴一条黄色的围巾。 (Dōngtiān jiějie chuān yí jiàn hóngsè de máoyī hé yì tiáo lánsè de niúzǎikù, dài yì tiáo huángsè de wéijīn.)",
        markScheme: [
          {
            point: "Accurately renders Dad's core garments using 穿, 件, colours + 的 (一件黑色的大衣、一件白色的衬衫).",
            keywords: ["爸爸", "穿", "件", "黑色的", "大衣", "白色的", "衬衫", "dàyī", "chènshān"],
          },
          {
            point: "Accurately renders Sister's core garments using 穿, 件 for 毛衣 and 条 (NOT 双) for 牛仔裤 with colours + 的.",
            keywords: ["姐姐", "穿", "件", "红色的", "毛衣", "条", "蓝色的", "牛仔裤", "máoyī", "niúzǎikù"],
          },
          {
            point: "Switches cleanly to 戴 for both accessories with accurate classifiers (一块/一只黑色的手表 and 一条黄色的围巾).",
            keywords: ["戴", "块", "只", "手表", "条", "黄色的", "围巾", "shǒubiǎo", "wéijīn"],
          },
        ],
        commonError:
          "Keeping **穿** for the watch and scarf (*穿手表 / 穿围巾*), writing *一双蓝色的牛仔裤*, or forgetting **的** after two-character colours (*黑色大衣*).",
      },
      {
        id: "seasons-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "seasonal-activities",
        marks: 3,
        question:
          "**Error Surgery — Find & Fix 3 Traps (3 marks):**\nA Year 8 student wrote the travel note below, which contains **THREE** serious grammar/vocabulary errors. Rewrite the full paragraph in 100% accurate Simplified Chinese:\n> *下个星期我们全家去哈尔滨旅行，我正在收拾行李箱。我穿了一件羽绒服在行李箱里，因为哈尔滨比新加坡很冷。到了哈尔滨，我们去滑雪在十二月！*",
        hints: [
          "Error 1: Are you *wearing* (**穿**) a puffer jacket inside a suitcase, or *packing/bringing* (**带**) it?",
          "Errors 2 & 3: Check the **比** clause for an illegal **很**, and check STPV word order in the final sentence (**十二月** time phrase belongs BEFORE the verb!).",
        ],
        modelAnswer:
          "下个星期我们全家去哈尔滨旅行，我正在收拾行李箱。我在行李箱里带了一件羽绒服，因为哈尔滨比新加坡冷得多。十二月到了哈尔滨，我们去滑雪！（或：到了哈尔滨以后，十二月我们一起去滑雪！）",
        markScheme: [
          {
            point: "Replaces 穿…在行李箱里 with 带 (我在行李箱里带了一件羽绒服 / 我带了一件羽绒服) — packing takes 带, not 穿.",
            keywords: ["带", "行李箱", "羽绒服", "dài", "pack", "bring"],
          },
          {
            point: "Removes illegal 很 from the 比 clause and upgrades cleanly (哈尔滨比新加坡冷得多 / 冷).",
            keywords: ["比", "冷得多", "比新加坡冷", "lěng de duō", "no 很"],
          },
          {
            point: "Fixes STPV word order by placing the time phrase 十二月 BEFORE the verb 去滑雪 (十二月我们去滑雪).",
            keywords: ["十二月", "去滑雪", "滑雪", "stpv", "shí'èryuè", "huá xuě"],
          },
        ],
        commonError:
          "Correcting **比新加坡很冷** while overlooking **在十二月** stuck at the end of the sentence, or swapping **穿** to **戴** (wear accessory) instead of **带** (pack in luggage).",
      },
      {
        id: "seasons-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "four-seasons",
        marks: 4,
        question:
          "**IGCSE Speaking Role-Play Script — 《四季与气候》 (4 marks):**\nWrite a natural **4-line Mandarin dialogue** between **小明** (from Singapore) and **安娜** (from Beijing) covering all four turns:\n1. **小明** asks which season Anna likes best and why.\n2. **安娜** answers **秋天**, using **不冷也不热** and **秋高气爽** plus one autumn activity.\n3. **安娜** asks Xiaoming what Singapore's climate is like.\n4. **小明** explains Singapore is **一年四季都很热 / 又热又潮湿**, and adds one local activity or indoor air-conditioning tip!",
        hints: [
          "Turn 1 uses the exact question frame **你最喜欢哪个季节？为什么？**; Turn 2 uses **我最喜欢秋天，因为秋天不冷也不热，秋高气爽，可以去爬山、看红叶**.",
          "Turn 4: make sure **都** sits AFTER **一年四季** (**新加坡一年四季都很热**), then mention **去圣淘沙游泳 / 吃冰淇淋** or **电影院里空调很冷，要带外套**!",
        ],
        modelAnswer:
          "小明：安娜，你最喜欢哪个季节？为什么？\n安娜：我最喜欢秋天，因为北京的秋天不冷也不热，秋高气爽，我常常跟家人去香山爬山、看红叶。新加坡的气候怎么样？\n小明：新加坡的气候跟北京很不一样，我们这里没有冬天，一年四季都很热、又热又潮湿！不过天气热的时候我可以去圣淘沙游泳、吃冰淇淋；去电影院的时候因为空调太冷，我们还要带一件外套呢！",
        markScheme: [
          {
            point: "Turn 1 asks accurately for favourite season and reason (你最喜欢哪个季节？为什么？).",
            keywords: ["最喜欢", "哪个季节", "为什么", "jìjié", "wèishénme"],
          },
          {
            point: "Turn 2 chooses 秋天 and justifies it using 不冷也不热, 秋高气爽, and a fitting autumn activity (爬山 / 看红叶 / 骑自行车).",
            keywords: ["秋天", "不冷也不热", "秋高气爽", "爬山", "看红叶", "骑自行车", "qiūtiān"],
          },
          {
            point: "Turn 3 asks naturally about Singapore's climate (新加坡的气候怎么样 / 新加坡有冬天吗).",
            keywords: ["新加坡", "气候", "怎么样", "qìhòu"],
          },
          {
            point: "Turn 4 describes Singapore accurately with 一年四季都很热 / 又热又潮湿 (correct 都 placement) plus a realistic summer activity or air-con jacket tip.",
            keywords: ["一年四季都很热", "又热又潮湿", "四季如夏", "游泳", "冰淇淋", "外套", "空调"],
          },
        ],
        commonError:
          "Writing *新加坡都一年四季很热* (placing **都** before **一年四季**) or asking *你的最喜欢季节是什么* without **的** after **最喜欢**.",
      },
      {
        id: "seasons-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "seasonal-activities",
        marks: 4,
        question:
          "**Suitcase Contrast — Twin June Holidays (约50–70字, 4 marks):**\nIn **六月** (June), your two cousins fly out of Singapore on the same day: **表哥** flies to **北京** (35°C, blazing summer) while **表姐** flies to **悉尼** (Sydney, 9°C Southern Hemisphere winter). Write a short Mandarin paragraph comparing:\n1. The opposite June seasons/weather in Beijing and Sydney.\n2. What **表哥** should pack (**带**) and wear (**穿 / 戴**) in Beijing.\n3. What **表姐** should pack (**带**) and wear (**穿 / 戴**) in Sydney.\n4. One fitting activity for at least one cousin (using accurate STPV order and classifiers).",
        hints: [
          "Open with **六月北京是夏天，非常炎热；可是悉尼是冬天，很冷** (highlighting the hemisphere contrast!).",
          "Use **带** for packing the suitcase (**收拾行李箱**), then match **穿** (**T恤衫 / 短裤 / 毛衣 / 大衣 / 运动鞋**) and **戴** (**太阳镜 / 帽子 / 围巾**) with exact classifiers (**件 / 条 / 双 / 顶 / 副**).",
        ],
        modelAnswer:
          "六月放假的时候，表哥去北京旅行，表姐去悉尼旅行，两个地方的天气很不一样！六月北京是夏天，非常炎热，跟新加坡一样热，所以表哥行李箱里带了三件T恤衫、两条短裤和一副太阳镜，打算去公园吃冰淇淋。可是六月悉尼是冬天，比新加坡冷得多，所以表姐带了一件大衣、一件毛衣、两条牛仔裤和一条围巾，穿暖和以后去海边散步！",
        markScheme: [
          {
            point: "Clearly contrasts June summer heat in Beijing (夏天 / 炎热) with June winter chill in Sydney (冬天 / 冷).",
            keywords: ["六月", "北京", "夏天", "炎热", "悉尼", "冬天", "冷", "summer", "winter"],
          },
          {
            point: "Lists sensible summer clothes/accessories for Beijing using 带 / 穿 / 戴 and accurate classifiers (件 / 条 / 副).",
            keywords: ["带", "t恤衫", "短裤", "太阳镜", "帽子", "凉鞋", "泳衣", "件", "条", "副"],
          },
          {
            point: "Lists sensible winter clothes/accessories for Sydney using 带 / 穿 / 戴 and accurate classifiers (件 / 条 / 双 / 顶).",
            keywords: ["毛衣", "大衣", "外套", "羽绒服", "牛仔裤", "围巾", "手套", "靴子", "戴"],
          },
          {
            point: "Includes at least one logical seasonal activity in clean STPV order.",
            keywords: ["游泳", "吃冰淇淋", "散步", "看风景", "滑雪", "公园", "海边"],
          },
        ],
        commonError:
          "Assuming June is summer everywhere (packing shorts for Sydney!), or forgetting to use **条** for **短裤 / 牛仔裤 / 围巾**.",
      },
      {
        id: "seasons-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "singapore-vs-beijing",
        marks: 4,
        question:
          "**Weather Bulletin Reading & Synthesis (4 marks):**\nRead this December broadcast carefully and answer ALL FOUR questions:\n> **大家好！今天是十二月二十号。新加坡今天三十二度，下午会下大雨，又热又潮湿；昆明今天二十度，晴天，四季如春；北京今天零下五度，十分寒冷、干燥，晚上可能下雪。**\n1. Why should someone going out in Singapore this afternoon pack **一把雨伞**?\n2. Which city matches **四季如春**, and what is its temperature today?\n3. Name **two** climate/weather adjectives describing Beijing today (in English or Mandarin).\n4. Write **ONE** 100% grammatical Mandarin **比** sentence comparing Beijing's temperature with Singapore's today.",
        hints: [
          "Scan the broadcast carefully for **下午会下大雨** (afternoon heavy rain), **二十度** (20°C), and **寒冷、干燥** (freezing cold, dry).",
          "For Q4, write **今天北京比新加坡冷得多** or calculate the exact gap: 32 − (−5) = **三十七度** (**今天北京比新加坡冷三十七度**), with NO **很**!",
        ],
        modelAnswer:
          "1. Because it will rain heavily in Singapore this afternoon (**下午会下大雨**).\n2. **昆明** (*Kunming*) matches **四季如春** (*like spring all year*), and today it is **20°C** (**二十度**).\n3. Freezing/bitterly cold (**寒冷** *hánlěng*) and dry (**干燥** *gānzào*).\n4. **今天北京比新加坡冷得多。** *(Or exact: **今天北京比新加坡冷三十七度。**)*",
        markScheme: [
          {
            point: "Q1: Identifies heavy afternoon rain in Singapore (下午会下大雨 / heavy rain this afternoon).",
            keywords: ["大雨", "下雨", "下午", "rain", "heavy rain", "downpour"],
          },
          {
            point: "Q2: Identifies Kunming (昆明) AND 20°C (二十度 / 20).",
            keywords: ["昆明", "kunming", "kūnmíng", "二十度", "20"],
          },
          {
            point: "Q3: Gives BOTH adjectives for Beijing: 寒冷 (freezing/bitterly cold) AND 干燥 (dry).",
            keywords: ["寒冷", "干燥", "hánlěng", "gānzào", "cold", "freezing", "dry"],
          },
          {
            point: "Q4: Writes an accurate Mandarin 比 sentence comparing Beijing and Singapore with NO 很 (e.g. 今天北京比新加坡冷得多 / 今天新加坡比北京热得多).",
            keywords: ["比", "冷得多", "热得多", "冷三十七度", "冷", "热", "bǐ"],
          },
        ],
        commonError:
          "Writing *今天北京比新加坡很冷* in Q4 (inserting illegal **很** with **比**), or miscalculating 32°C vs −5°C as a 27°C gap instead of 37°C!",
      },
      {
        id: "seasons-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "describing-favourite-season",
        marks: 5,
        question:
          "**IGCSE 0547 Guided Writing — Shopping on Orchard Road for a Ski Trip (约65–85字, 5 marks):**\nYour family plans to fly to **日本** (*Japan*) to ski in December, so today you went shopping on **乌节路** (*Orchard Road*). Write a diary entry or message in Simplified Chinese covering ALL FIVE points:\n1. Why you went to **乌节路** to buy winter clothes (mention Singapore has no winter and your December Japan ski plan).\n2. Describe trying on a winter garment using **不大不小，很合适** plus a colour + **的**.\n3. List at least **two garments** (**件 / 条 / 双**) and **one accessory** (**戴** + **顶 / 条 / 双 / 副**).\n4. Make one **比** comparison (e.g. warmth, thickness, or price — without **很**!).\n5. Close with a **虽然…，但是…** sentence reflecting on your shopping trip!",
        hints: [
          "Cover Points 1 & 2 with: **因为新加坡没有冬天，十二月我们全家打算去日本滑雪，所以我今天去乌节路买冬天的衣服。我试了一件红色的羽绒服，不大不小，很合适！**",
          "For Points 3–5, add **一条蓝色的牛仔裤、一双靴子** plus **戴一顶帽子和一条围巾**, compare warmth with **羽绒服比毛衣暖和得多**, and finish with **虽然冬天的衣服有点儿贵，但是我非常高兴！**",
        ],
        modelAnswer:
          "因为新加坡一年四季如夏，没有冬天，而今年十二月我们全家打算去日本滑雪，所以我今天跟妈妈一起去乌节路买冬天的衣服。在商店里，我先试了一件红色的羽绒服，不大不小，很合适！羽绒服比普通的外套暖和得多。我们还买了两条蓝色的牛仔裤、一双厚靴子，也买了冬天出门戴的一顶帽子、一条围巾和一双手套。虽然这些冬天的衣服有点儿贵，但是我很开心，真想快点儿去日本滑雪、堆雪人！",
        markScheme: [
          {
            point: "Explains the trip to Orchard Road (乌节路) linked to Singapore's lack of winter and the December Japan ski plan.",
            keywords: ["乌节路", "新加坡", "没有冬天", "十二月", "日本", "滑雪", "wūjiélù"],
          },
          {
            point: "Describes trying on a coloured garment using 不大不小，很合适 and colour + 的.",
            keywords: ["不大不小", "合适", "红色的", "蓝色的", "黑色的", "白色的", "héshì"],
          },
          {
            point: "Accurately lists at least two core garments (件 / 条 / 双) and at least one accessory paired with 戴 (顶 / 条 / 双 / 副).",
            keywords: ["戴", "羽绒服", "毛衣", "牛仔裤", "靴子", "帽子", "围巾", "手套", "件", "条", "双", "顶"],
          },
          {
            point: "Includes an accurate 比 comparison without 很 (e.g. 羽绒服比外套暖和得多 / 日本的冬天比新加坡冷得多).",
            keywords: ["比", "得多", "一点儿", "暖和", "冷", "贵", "bǐ"],
          },
          {
            point: "Concludes with a fully paired 虽然…，但是/可是… sentence expressing personal feeling.",
            keywords: ["虽然", "但是", "可是", "高兴", "开心", "喜欢", "suīrán", "dànshì"],
          },
        ],
        commonError:
          "Writing *虽然这些衣服很贵，所以我很开心* (mixing **虽然** with **所以** instead of **但是**), or omitting **的** in *一件红色羽绒服*.",
      },
      {
        id: "seasons-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "describing-favourite-season",
        marks: 6,
        question:
          "**IGCSE 0547 Extended Creative Blog — 《如果新加坡有四季》 (*If Singapore Had Four Seasons*, 100–130 characters, 6 marks):**\nImagine waking up to discover Singapore suddenly has four distinct seasons (**四季分明**)! Write a creative Mandarin blog post covering:\n1. Contrast real Singapore (**一年四季都很热，从来不下雪**) with your imagined four-season Singapore.\n2. Describe **spring** and **autumn** using at least one 4-character idiom (**春暖花开 / 秋高气爽**) and matching activities (**去植物园野餐、看花 / 爬山、看红叶**).\n3. Describe your winter outfit using BOTH **穿** and **戴** with at least **three distinct classifiers** (**件 / 条 / 双 / 顶 / 副**).\n4. Include **如果…，就…** AND **虽然…，但是…** to share whether you truly wish Singapore's climate would change!",
        hints: [
          "Structure with the 4-Step Blueprint: Real SG (**一年四季如夏，每天穿T恤衫和短裤**) → Imagined Spring & Autumn (**春暖花开去植物园野餐；秋高气爽去爬山看红叶**) → Imagined Winter (**穿大衣/毛衣/牛仔裤/靴子，戴帽子/围巾/手套，去院子里堆雪人**) → Verdict!",
          "Audit your draft before finishing: check **都** after **一年四季**, check **一条牛仔裤** (never *双*), check **戴** on accessories, and verify BOTH halves of **如果…就…** and **虽然…但是…**!",
        ],
        modelAnswer:
          "大家知道，新加坡一年四季都很热，从来不下雪，所以我们每天只穿一件T恤衫、一条短裤和一双运动鞋。如果新加坡气候四季分明，生活就会很不一样！春天春暖花开，不冷也不热，我们全家可以去植物园野餐、看花；秋天秋高气爽，一点儿也不潮湿，最适合跟朋友一起骑自行车、看红叶。到了冬天，如果新加坡下大雪，我就穿一件红色的羽绒服、一条蓝色的牛仔裤和一双厚靴子，戴一顶帽子、一条围巾和一双手套，在公园里堆雪人！虽然我很想在新加坡看见真正的雪，但是冬天太冷了，出门穿那么多衣服不太方便，所以我还是更喜欢一年四季如夏的新加坡，放假的时候再去北京或者哈尔滨旅行滑雪吧！",
        markScheme: [
          {
            point: "Contrasts real Singapore's tropical climate (一年四季都很热 / 四季如夏 / 从来不下雪) with imagined 四季分明.",
            keywords: ["新加坡", "一年四季", "四季分明", "不下雪", "四季如夏", "sìjì fēnmíng"],
          },
          {
            point: "Describes spring and/or autumn using at least one 4-character idiom (春暖花开 / 秋高气爽) and fitting activities.",
            keywords: ["春暖花开", "秋高气爽", "野餐", "看花", "爬山", "看红叶", "骑自行车"],
          },
          {
            point: "Contrasts 穿 (core garments & footwear) and 戴 (accessories) accurately in describing the winter outfit.",
            keywords: ["穿", "戴", "羽绒服", "大衣", "毛衣", "靴子", "帽子", "围巾", "手套"],
          },
          {
            point: "Uses at least three different clothing classifiers accurately (件 / 条 / 双 / 顶 / 副) without falling into 一双裤子.",
            keywords: ["件", "条", "双", "顶", "副"],
          },
          {
            point: "Uses 如果…，就… accurately to express conditional imagination/actions.",
            keywords: ["如果", "就", "rúguǒ", "jiù"],
          },
          {
            point: "Uses paired 虽然…，但是/可是… to deliver a thoughtful personal conclusion.",
            keywords: ["虽然", "但是", "可是", "喜欢", "旅行", "滑雪", "suīrán", "dànshì"],
          },
        ],
        commonError:
          "Placing **就** before the subject (*如果下雪，就我穿羽绒服* instead of **我就穿羽绒服**), writing *戴靴子 / 穿围巾*, or leaving **虽然** without **但是 / 可是**.",
      },
    ],
  },
];
