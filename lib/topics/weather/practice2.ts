import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "weather-p3",
    title: "Weather Practice Paper 3 — IGCSE Synthesis & World Forecasts",
    questions: [
      {
        id: "weather-p3-q01",
        kind: "short",
        difficulty: "warmup",
        guideRef: "weather-conditions",
        question: "Write **'cloudy / partly cloudy'** ('many clouds') in Mandarin (2 characters):",
        answer: {
          type: "text",
          accept: ["多云", "duōyún", "duō yún"],
          display: "多云 (duōyún)",
        },
        hints: ["Combine **多** (*duō*, many) + **云** (*yún*, cloud)."],
        solution: ["'Cloudy' is **多云** (*duōyún*)."],
      },
      {
        id: "weather-p3-q02",
        kind: "short",
        difficulty: "warmup",
        guideRef: "weather-conditions",
        question: "Write **'light rain / drizzle'** in Mandarin by inserting **小** into **下雨**:",
        answer: {
          type: "text",
          accept: ["下小雨", "xià xiǎo yǔ", "xiàxiǎoyǔ"],
          display: "下小雨 (xià xiǎo yǔ)",
        },
        hints: ["Place **小** directly before the noun **雨**."],
        solution: ["Split **下** + **雨** → **下小雨** (*xià xiǎo yǔ*)."],
      },
      {
        id: "weather-p3-q03",
        kind: "short",
        difficulty: "warmup",
        guideRef: "temperature-degree",
        question: "Write **'zero degrees (0°C)'** in Mandarin (2 characters):",
        answer: {
          type: "text",
          accept: ["零度", "líng dù", "língdù"],
          display: "零度 (líng dù)",
        },
        hints: ["Use **零** (*líng*, zero with the rain roof **雨**) + **度** (*dù*)."],
        solution: ["0°C = **零度** (*líng dù*)."],
      },
      {
        id: "weather-p3-q04",
        kind: "short",
        difficulty: "core",
        guideRef: "temperature-degree",
        question: "Write **'comfortable'** in Mandarin (2 characters, e.g. **二十四度的天气很______**):",
        answer: {
          type: "text",
          accept: ["舒服", "shūfu", "shūfú"],
          display: "舒服 (shūfu)",
        },
        hints: [
          "Think of how an air-conditioned room at 24°C feels after coming in from the heat.",
          "Starts with **舒** (*shū*) + **服** (*fu*, neutral tone).",
        ],
        solution: ["'Comfortable' is **舒服** (*shūfu*)."],
      },
      {
        id: "weather-p3-q05",
        kind: "short",
        difficulty: "core",
        guideRef: "temperature-degree",
        question: "Translate into Mandarin: **'Beijing's autumn is very dry.'** → **北京的秋天很______。** (Fill in the 2-character adjective for 'dry'.)",
        answer: {
          type: "text",
          accept: ["干燥", "gānzào", "gān zào"],
          display: "干燥 (gānzào)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["潮湿", "cháoshī"] },
            feedback: "潮湿 means humid/wet (Singapore's climate) — Beijing's autumn is the exact opposite: 干燥 (dry)!",
          },
        ],
        hints: [
          "Opposite of **潮湿** (*cháoshī*, humid).",
          "Second character **燥** has the fire radical **火** on the left!",
        ],
        solution: ["'Dry' is **干燥** (*gānzào*)."],
      },
      {
        id: "weather-p3-q06",
        kind: "short",
        difficulty: "core",
        guideRef: "time-weather-forecasts",
        question: "Translate into Mandarin: **'Yesterday it did not snow.'** (Use **昨天**, **没**, and **下雪**.)",
        answer: {
          type: "text",
          accept: [
            "昨天没下雪",
            "昨天没有下雪",
            "Zuótiān méi xià xuě",
            "Zuótiān méiyǒu xià xuě",
          ],
          display: "昨天没下雪。 (Zuótiān méi xià xuě.)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["昨天没下雪了", "昨天没有下雪了"] },
            feedback: "Drop 了! Never combine 没(有) with 了 in negated past events.",
          },
        ],
        hints: [
          "Time first: **昨天**.",
          "Negate past action with **没** + **下雪** (no **了**!).",
        ],
        solution: ["**昨天没下雪。** (*Zuótiān méi xià xuě.*)."],
      },
      {
        id: "weather-p3-q07",
        kind: "short",
        difficulty: "core",
        guideRef: "time-weather-forecasts",
        question: "Unscramble into a natural Mandarin sentence: **要 / 看 / 下雨 / 快 / 了** (*Look, it's about to rain!*)",
        answer: {
          type: "text",
          accept: [
            "看快要下雨了",
            "看，快要下雨了",
            "Kàn, kuài yào xià yǔ le",
          ],
          display: "看，快要下雨了！ (Kàn, kuài yào xià yǔ le!)",
        },
        hints: [
          "Start with **看，** (*Look,*).",
          "Use the imminent-action frame **快要 + Verb + 了**!",
        ],
        solution: [
          "Opening call: **看，**",
          "Imminent weather frame: **快要下雨了！**",
        ],
      },
      {
        id: "weather-p3-q08",
        kind: "short",
        difficulty: "core",
        guideRef: "weather-activities",
        question: "Write **'wear a raincoat'** in Mandarin using the top/coat classifier **件** (*jiàn*) (5 characters: **穿一___雨衣**):",
        answer: {
          type: "text",
          accept: ["穿一件雨衣", "chuān yí jiàn yǔyī", "chuān yījiàn yǔyī"],
          display: "穿一件雨衣 (chuān yí jiàn yǔyī)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["穿一把雨衣"] },
            feedback: "把 is for umbrellas (雨伞) with handles! Raincoats (雨衣) are upper-body garments, so use 件 (jiàn).",
          },
        ],
        hints: [
          "Verb 'to wear clothes': **穿** (*chuān*).",
          "Raincoats use **件** (*jiàn*): **一件雨衣**.",
        ],
        solution: ["**穿一件雨衣** (*chuān yí jiàn yǔyī*)."],
      },
      {
        id: "weather-p3-q09",
        kind: "short",
        difficulty: "core",
        guideRef: "weather-activities",
        question: "Translate into Mandarin: **'If tomorrow is windy, we will not go to the beach.'** (Use **刮风** and **如果…就…**.)",
        answer: {
          type: "text",
          accept: [
            "如果明天刮风，我们就不去海边",
            "如果明天刮风，我们就不去海边了",
            "Rúguǒ míngtiān guā fēng, wǒmen jiù bú qù hǎibiān",
            "Rúguǒ míngtiān guā fēng, wǒmen jiù bù qù hǎibiān",
            "Rúguǒ míngtiān guā fēng, wǒmen jiù bú qù hǎibiān le",
          ],
          display: "如果明天刮风，我们就不去海边。 (Rúguǒ míngtiān guā fēng, wǒmen jiù bú qù hǎibiān.)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["如果明天刮风，就我们不去海边"] },
            feedback: "Remember: put the subject 我们 BEFORE the adverb 就 → 我们就不去海边!",
          },
        ],
        hints: [
          "Clause 1: **如果明天刮风，** (no **是** before **刮风**!).",
          "Clause 2: **我们** + **就** + **不去海边**.",
        ],
        solution: ["**如果明天刮风，我们就不去海边。**"],
      },
      {
        id: "weather-p3-q10",
        kind: "short",
        difficulty: "core",
        guideRef: "reading-weather-reports",
        question: "Read: **伦敦今天早上有雾，中午十二度，下午下雨以后气温下降了三度。** What was London's temperature in °C **after** the afternoon rain? (Type a number.)",
        answer: {
          type: "number",
          value: 9,
          display: "9",
        },
        traps: [
          {
            spec: { type: "number", value: 15 },
            feedback: "下降 (xiàjiàng) means 'dropped/fell', not rose! Subtract 3 from 12: 12 − 3 = 9.",
          },
        ],
        hints: [
          "Midday (**中午**) = **十二度** (12°C).",
          "**下降了三度** = dropped by 3 degrees → 12 − 3!",
        ],
        solution: ["12°C − 3°C = **9**°C (**九度**)."],
      },
      {
        id: "weather-p3-q11",
        kind: "short",
        difficulty: "challenge",
        guideRef: "reading-weather-reports",
        question: "Translate into Mandarin: **'Today's temperature is roughly the same as yesterday's.'** (Use **跟…差不多**.)",
        answer: {
          type: "text",
          accept: [
            "今天的温度跟昨天差不多",
            "今天的气温跟昨天差不多",
            "今天的温度跟昨天的差不多",
            "今天的气温跟昨天的差不多",
            "Jīntiān de wēndù gēn zuótiān chàbuduō",
            "Jīntiān de qìwēn gēn zuótiān chàbuduō",
            "Jīntiān de wēndù gēn zuótiān de chàbuduō",
            "Jīntiān de qìwēn gēn zuótiān de chàbuduō",
          ],
          display: "今天的温度跟昨天差不多。 (Jīntiān de wēndù gēn zuótiān chàbuduō.)",
        },
        hints: [
          "Subject: **今天的温度** (or **今天的气温**).",
          "Comparison of similarity: **跟昨天差不多** (*gēn zuótiān chàbuduō*).",
        ],
        solution: ["**今天的温度跟昨天差不多。**"],
      },
      {
        id: "weather-p3-q12",
        kind: "short",
        difficulty: "challenge",
        guideRef: "time-weather-forecasts",
        question: "Translate into Mandarin: **'Today is not as hot as yesterday.'** (Use the negative comparison **没有…那么…**.)",
        answer: {
          type: "text",
          accept: [
            "今天没有昨天那么热",
            "今天没有昨天热",
            "今天没昨天那么热",
            "今天没昨天热",
            "Jīntiān méiyǒu zuótiān nàme rè",
            "Jīntiān méiyǒu zuótiān rè",
          ],
          display: "今天没有昨天那么热。 (Jīntiān méiyǒu zuótiān nàme rè.)",
        },
        hints: [
          "Negative comparison frame: **A + 没有 + B + (那么) + Adjective**.",
          "Here A = **今天**, B = **昨天**, Adjective = **热**.",
        ],
        solution: ["**今天没有昨天那么热。** (*Jīntiān méiyǒu zuótiān nàme rè.*)."],
      },
      {
        id: "weather-p3-q13",
        kind: "written",
        difficulty: "core",
        guideRef: "weather-conditions",
        marks: 5,
        question:
          "**IGCSE 0547 School Notice / CCA Message (约50–70字):**\nYou are the student captain of Tanglin's football team. A sudden tropical thunderstorm hits at 3:30 pm! Write a message to your teammates in Simplified Chinese covering ALL FIVE points:\n1. What the weather outside is doing right now (**正在下大雨 / 打雷**).\n2. Today's temperature or how it feels outside.\n3. Why today's football practice/match is cancelled (**因为…所以…取消了**).\n4. What teammates should do right now (e.g. **待在教室 / 回家带雨伞**).\n5. Tomorrow afternoon's sunny/cool forecast and rescheduling practice.",
        hints: [
          "Use **正在…呢** for the storm happening right now (**外面正在下大雨呢**) and **因为…所以…取消了** for cancelling training.",
          "Remind players to **待在教室** and **带一把雨伞**, then give tomorrow's **晴天** forecast.",
        ],
        modelAnswer:
          "同学们好！现在外面正在下大雨呢，而且打雷、刮大风，很不安全。因为今天的天气太不好了，所以我们下午的足球训练取消了。大家现在请待在教室里做作业，回家的时候别忘了带一把雨伞。天气预报说明天下午是晴天，二十八度，很凉快，我们明天下午再踢足球吧！",
        markScheme: [
          {
            point: "Describes ongoing stormy weather using 正在 + 下大雨 / 打雷 / 刮大风.",
            keywords: ["正在", "下大雨", "下雨", "打雷", "刮"],
          },
          {
            point: "Uses 因为…所以… to announce cancellation (取消) or inability to play.",
            keywords: ["因为", "所以", "取消", "不能"],
          },
          {
            point: "Gives sensible immediate advice (待在… / 带一把雨伞).",
            keywords: ["待", "教室", "家", "雨伞"],
          },
          {
            point: "States tomorrow afternoon's forecast and temperature in 度.",
            keywords: ["明天", "下午", "晴天", "多云", "度", "凉快"],
          },
          {
            point: "Proposes rescheduling football clearly and politely.",
            keywords: ["踢足球", "训练", "比赛", "吧"],
          },
        ],
        commonError:
          "Writing *现在外面正在下了大雨* (combining 正在 with 了) or *带一个雨伞* instead of **一把雨伞**.",
      },
      {
        id: "weather-p3-q14",
        kind: "written",
        difficulty: "challenge",
        guideRef: "reading-weather-reports",
        marks: 6,
        question:
          "**IGCSE 0547 Magazine Article (90–130 characters):**\nWrite an article for the school Chinese magazine titled **《新加坡的天气》** (*Singapore's Weather*). Cover:\n- Typical daily temperatures (**…度左右**) and feelings (**又热又潮湿**)\n- Why Singapore's afternoons often bring surprises (**常常下大雨 / 打雷**)\n- Why indoor places like the MRT (**地铁**) or cinemas feel like a different climate (**空调太冷了**)\n- How Singapore's weather compares with a city you have visited (**比…**) and your personal opinion!",
        hints: [
          "Use **三十度左右** and **又热又潮湿** for daily outdoor weather, then **虽然…但是…** to contrast with **地铁里的空调太冷了**!",
          "Compare Singapore with another city using **比…冷得多 / 热得多** and finish with **我觉得…**.",
        ],
        modelAnswer:
          "新加坡每天的气温都在三十度左右，天气又热又潮湿。早上常常是晴天，可是下午突然会下大雨，有时候还会打雷，所以我每天书包里都带一把雨伞。虽然外面太热了，但是新加坡地铁和电影院里的空调太冷了，只有二十度左右！去年十二月我去过伦敦，伦敦比新加坡冷得多，也常常有雾。我觉得新加坡下完雨以后的晚上最凉快、最舒服！",
        markScheme: [
          {
            point: "Describes Singapore's typical temperature (度 / 左右) and heat/humidity (热 / 潮湿).",
            keywords: ["新加坡", "度", "热", "潮湿", "左右"],
          },
          {
            point: "Explains afternoon weather changes (下午 / 下大雨 / 打雷) and carrying an umbrella (一把雨伞).",
            keywords: ["下午", "下大雨", "下雨", "打雷", "一把雨伞", "雨伞"],
          },
          {
            point: "Contrasts outdoor heat with indoor air-con cold using 虽然…但是… or 太冷了.",
            keywords: ["虽然", "但是", "空调", "地铁", "太冷了"],
          },
          {
            point: "Compares Singapore accurately with another city using 比.",
            keywords: ["比", "伦敦", "北京", "哈尔滨", "悉尼", "得多"],
          },
          {
            point: "Expresses a clear personal opinion with 我觉得 / 最喜欢 and supporting reason.",
            keywords: ["我觉得", "舒服", "凉快", "喜欢"],
          },
          {
            point: "Demonstrates rich IGCSE range (又…又…, 去过, connectors, accurate classifiers).",
            keywords: ["又", "而且", "常常", "因为", "所以"],
          },
        ],
        commonError:
          "Using English clause-joining *和* between sentences instead of **而且 / 可是 / 所以**.",
      },
    ],
  },
  {
    id: "weather-p4",
    title: "Weather Practice Paper 4 — Written Explanations, Error Surgery & IGCSE Tasks",
    questions: [
      {
        id: "weather-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "weather-conditions",
        marks: 3,
        question:
          "**Explain & Demonstrate (Three Weather Grammar Families):**\nExplain why Mandarin uses **是** (*shì*) in **今天是晴天**, forbids **是** in **今天下雨**, and inserts **大** in the middle for **下大雨**. Give **one** correct Mandarin example sentence for a sky noun and **one** for a separable Verb + Object weather action.",
        hints: [
          "Check what part of speech **晴天** (*qíngtiān*, ending in **天** 'day') belongs to versus **下雨** (*xià yǔ*, 'fall + rain').",
          "Because **雨** (*yǔ*) is a noun object inside **下雨**, where must an intensity adjective like **大** or **小** sit?",
        ],
        modelAnswer:
          "**晴天** (*qíngtiān*, sunny day) and **阴天** (*yīntiān*, overcast day) are **nouns** ending in **天** (day), so Mandarin links them with **是**: **今天是晴天。** By contrast, **下雨** (*xià yǔ*), **下雪** (*xià xuě*), and **刮风** (*guā fēng*) are **Verb + Object** actions (literally 'fall + rain', 'blow + wind'), so they NEVER take **是**. Because **雨** and **风** are noun objects, describing words like **大** or **小** sit right before the noun inside the pair: **今天新加坡下大雨，也刮大风。**",
        markScheme: [
          {
            point: "Explains that sky nouns (晴天 / 阴天) take 是 because they are nouns ending in 天, with a valid Mandarin example.",
            keywords: ["晴天", "阴天", "noun", "是", "qíngtiān", "yīntiān"],
          },
          {
            point: "Explains that 下雨 / 下雪 / 刮风 are Verb + Object phrases and therefore forbid 是.",
            keywords: ["verb", "object", "下雨", "下雪", "刮风", "xià yǔ", "guā fēng"],
          },
          {
            point: "Explains that 大 / 小 modifies the noun (雨 / 风) inside the pair, with a valid example (下大雨 / 下小雨 / 刮大风).",
            keywords: ["下大雨", "下小雨", "刮大风", "middle", "雨", "风", "xià dà yǔ", "guā dà fēng"],
          },
        ],
        commonError:
          "Translating English 'It is raining heavily' word-for-word as *今天是下大雨* or *今天大下雨*.",
      },
      {
        id: "weather-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "temperature-degree",
        marks: 3,
        question:
          "**Radical Detective & Sentence Fix:**\nA Year 7 student mixes up the radicals of **冷** (*lěng*), **潮湿** (*cháoshī*), and **热** (*rè*), and writes *今天是热* to describe Singapore.\n1. Explain how the stroke count of the temperature radical in each of the three words (**冫**, **氵**, **灬**) gives a clue to its meaning.\n2. Rewrite *今天是热* into a natural Mandarin sentence describing Singapore's afternoon heat and humidity.",
        hints: [
          "Count the dots from coldest to hottest: 2 dots (**冫**), 3 dots (**氵**), and 4 dots (**灬**).",
          "Swap out **是** before weather adjectives for **很**, **非常**, **太…了**, or **又…又…**!",
        ],
        modelAnswer:
          "1. **冷** (*lěng*, cold) has **2-dot ice 冫** on the left depicting cracked ice crystals; **潮湿** (*cháoshī*, humid) has **3-dot water 氵** on both characters depicting liquid moisture; **热** (*rè*, hot) has **4-dot fire 灬** at the bottom depicting roaring flames.\n2. Mandarin weather adjectives do not take **是** — rewrite as: **今天新加坡下午很热，也很潮湿。** (or **今天新加坡下午又热又潮湿。** / **今天太热了！**).",
        markScheme: [
          {
            point: "Correctly explains 2-dot ice 冫 in 冷 (ice/cold) and 3-dot water 氵 in 潮湿 (water/moisture).",
            keywords: ["冫", "ice", "冷", "氵", "water", "潮湿", "lěng", "cháoshī"],
          },
          {
            point: "Correctly explains 4-dot fire 灬 at the bottom of 热 (fire/flames/heat).",
            keywords: ["灬", "fire", "flame", "热", "rè", "heat"],
          },
          {
            point: "Rewrites the sentence without 是, linking 热 (and 潮湿) with 很 / 非常 / 太…了 / 又…又….",
            keywords: ["很热", "太热了", "非常热", "又热又潮湿", "潮湿", "hěn rè", "tài rè le"],
          },
        ],
        commonError:
          "Writing 3-dot water **氵** on **冷** instead of 2-dot ice **冫**, or keeping **是** before **很热** (*今天是很热*).",
      },
      {
        id: "weather-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "weather-conditions",
        marks: 3,
        question:
          "**Translate Three Storm & Sky Sentences:**\nTranslate ALL THREE sentences into Simplified Chinese (watch out for **有雾**, **正在…呢**, and separable weather verbs!):\n1. *Early this morning London was foggy.*\n2. *Look! It is snowing heavily in Harbin right now.*\n3. *I saw lightning and immediately heard thunder.*",
        hints: [
          "Sentence 1: Put **今天早上** first, and use **有雾** (NEVER *下雾* or *是雾*!).",
          "Sentence 2: Use **正在 + 下大雪 + 呢** (NO **了** with **正在**!). Sentence 3: Pair **看见** with **闪电** and **听见** with **打雷**.",
        ],
        modelAnswer:
          "1. **今天早上伦敦有雾。** (*Jīntiān zǎoshang Lúndūn yǒu wù.*)\n2. **看！哈尔滨现在正在下大雪呢。** (*Kàn! Hā'ěrbīn xiànzài zhèngzài xià dà xuě ne.*)\n3. **我看见了闪电，马上就听见打雷。** (*Wǒ kànjiàn le shǎndiàn, mǎshàng jiù tīngjiàn dǎ léi.*)",
        markScheme: [
          {
            point: "Accurately translates Sentence 1 with time near the start and 有雾 (no 下雾 / 是雾).",
            keywords: ["伦敦", "早上", "有雾", "lúndūn", "yǒu wù"],
          },
          {
            point: "Accurately translates Sentence 2 using 正在…(呢) and separable 下大雪 (without 了).",
            keywords: ["哈尔滨", "正在", "下大雪", "呢", "zhèngzài", "xià dà xuě"],
          },
          {
            point: "Accurately translates Sentence 3 with 闪电 (lightning) and 打雷 (thunder) paired with 看见 / 听见.",
            keywords: ["闪电", "打雷", "看见", "听见", "shǎndiàn", "dǎ léi"],
          },
        ],
        commonError:
          "Writing *下雾* instead of **有雾**, or combining **正在** with completed **了** (*正在下了大雪*).",
      },
      {
        id: "weather-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "temperature-degree",
        marks: 3,
        question:
          "**Temperature Error Surgery (Spot & Fix Three Classic Traps):**\nEach sentence below contains **one** common Year 8 temperature mistake. Rewrite all three sentences accurately in Simplified Chinese and state the rule for each fix:\n1. *今天新加坡的气温很大，三十三度。*\n2. *今天二十四度，没太热，很舒服。*\n3. *哈尔滨今天的气温在左右零下八度。*",
        hints: [
          "Check sentence 1: does Mandarin describe **气温** (air temperature) as *大 / 小* or **高 / 低**?",
          "Check sentence 2: what happens to **了** when **太 + Adjective** is negated as **不太…**? Check sentence 3: does **左右** sit BEFORE or AFTER **零下八度**?",
        ],
        modelAnswer:
          "1. **今天新加坡的气温很高，三十三度。** — Temperatures (**气温 / 温度**) are described as **高** (high) or **低** (low), never *大 / 小*.\n2. **今天二十四度，不太热，很舒服。** — Adjectives (and 不太 + Adjective) are negated with **不**, never **没**.\n3. **哈尔滨今天的气温在零下八度左右。** — **左右** ('around / approximately') always sits **after** the complete number + **度** phrase.",
        markScheme: [
          {
            point: "Replaces 很大 with 很高 and notes that 气温 / 温度 takes 高 / 低 rather than 大 / 小.",
            keywords: ["很高", "高", "低", "气温", "hěn gāo", "qìwēn"],
          },
          {
            point: "Replaces 没太热 with 不太热 and explains that adjectives are negated with 不, never 没.",
            keywords: ["不太热", "不", "没", "bú tài rè", "adjective"],
          },
          {
            point: "Moves 左右 directly after 零下八度 (零下八度左右) and explains 左右 follows number + 度.",
            keywords: ["零下八度左右", "度左右", "左右", "after", "zuǒyòu"],
          },
        ],
        commonError:
          "Keeping **了** inside *不太热了* or splitting **零下** from **八度** to write *零下左右八度*.",
      },
      {
        id: "weather-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "time-weather-forecasts",
        marks: 4,
        question:
          "**Three-Day Weather Timeline (Past → Present → Future → Comparison):**\nUsing the wind phrase **刮大风** (*strong wind*) and temperatures **28°C (昨天)**, **25°C (今天)**, and **31°C (明天)**, write **four** clear Mandarin sentences:\n1. Yesterday strong winds did NOT blow (past negative).\n2. Right now strong winds are blowing outside (ongoing present).\n3. Tomorrow afternoon strong winds might blow (uncertain future forecast).\n4. One accurate **比** comparison between **今天** (25°C) and **明天** (31°C) — with **得多** or exact degrees and NO **很**!",
        hints: [
          "Check your timeframe markers: past negative = **没(有)** (drop **了**!), right now = **正在…呢**, uncertain future = **可能会**.",
          "Remember big-to-small time order (**明天下午**) and ban **很** from your **比** sentence (**明天比今天热得多** or **明天的气温比今天高六度**).",
        ],
        modelAnswer:
          "1. **昨天没刮大风。** (*Zuótiān méi guā dà fēng.*)\n2. **现在外面正在刮大风呢。** (*Xiànzài wàimiàn zhèngzài guā dà fēng ne.*)\n3. **天气预报说明天下午可能会刮大风。** (*Tiānqì yùbào shuō míngtiān xiàwǔ kěnéng huì guā dà fēng.*)\n4. **明天比今天热得多。** / **明天的气温比今天高六度。** (*Míngtiān bǐ jīntiān rè de duō.* / *Míngtiān de qìwēn bǐ jīntiān gāo liù dù.*)",
        markScheme: [
          {
            point: "Correct past negative using 昨天 + 没(有)刮(大)风 with NO 了.",
            keywords: ["昨天", "没刮", "没有刮", "刮大风", "zuótiān", "méi guā"],
          },
          {
            point: "Correct ongoing present using 现在 + 正在刮大风(呢) with NO 了.",
            keywords: ["现在", "正在", "刮大风", "呢", "zhèngzài"],
          },
          {
            point: "Correct big-to-small future forecast using 明天下午 + (可能)会刮大风.",
            keywords: ["明天下午", "可能会", "会", "刮大风", "míngtiān xiàwǔ", "kěnéng"],
          },
          {
            point: "Factually accurate 比 comparison between 今天 (25°C) and 明天 (31°C) without 很 (e.g. 明天比今天热得多 / 高六度 or 今天比明天凉快).",
            keywords: ["比", "热得多", "高六度", "凉快", "低六度", "bǐ"],
          },
        ],
        commonError:
          "Writing *昨天没刮大风了* (keeping **了** with **没**), reversing to *下午明天*, or inserting **很** in *明天比今天很热*.",
      },
      {
        id: "weather-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "weather-activities",
        marks: 4,
        question:
          "**Grammar & Measure-Word Surgery (Weekend Plans):**\nA student drafted two flawed sentences about weekend plans in Singapore:\n- Draft 1: *因为明天下午会下大雨，我们不能去圣淘沙，我出门穿一把雨衣或者带一个雨伞。*\n- Draft 2: *如果星期天没有下雨了，就我们去东海岸公园骑自行车，也可以散散步。*\nRewrite **BOTH** sentences in clean, accurate Simplified Chinese, fixing all **four** errors (paired connectors, rain-gear classifiers, conditional negation, and **就** position).",
        hints: [
          "In Draft 1, check the missing partner for **因为**, and check the exact classifiers for **雨衣** (**件**) and **雨伞** (**把**).",
          "In Draft 2, replace contradictory *没有下雨了* with future conditional **不下雨 / 不会下雨**, and move **我们** BEFORE **就**!",
        ],
        modelAnswer:
          "- Corrected 1: **因为明天下午会下大雨，所以我们不能去圣淘沙；我出门穿一件雨衣，或者带一把雨伞。** *(Added paired **所以**, fixed **一件雨衣** and **一把雨伞**.)*\n- Corrected 2: **如果星期天不下雨，我们就去东海岸公园骑自行车，也可以散散步。** *(Changed *没有下雨了* to future negative **不下雨**, and placed subject **我们** strictly before adverb **就** → **我们就去**.)*",
        markScheme: [
          {
            point: "Restores the paired cause-effect connector 所以 in Draft 1 (所以我们不能去圣淘沙).",
            keywords: ["因为", "所以", "yīnwèi", "suǒyǐ"],
          },
          {
            point: "Uses both exact rain-gear classifiers: 一件雨衣 (garment) and 一把雨伞 (handle object).",
            keywords: ["一件雨衣", "一把雨伞", "件", "把", "yí jiàn", "yì bǎ"],
          },
          {
            point: "Replaces contradictory 没有下雨了 with clean conditional negative 不下雨 or 不会下雨.",
            keywords: ["不下雨", "不会下雨", "bú xià yǔ", "bú huì", "了"],
          },
          {
            point: "Fixes adverb word order by placing subject 我们 before 就 (我们就去).",
            keywords: ["我们就", "wǒmen jiù", "subject", "before", "就"],
          },
        ],
        commonError:
          "Leaving **就** in front of **我们** (*就我们去*) or keeping *没有…了* inside an **如果** future condition.",
      },
      {
        id: "weather-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "reading-weather-reports",
        marks: 4,
        question:
          "**IGCSE 0547 Multi-City Reading Table & Data Deduction:**\nRead these four forecast lines carefully and answer ALL FOUR questions in English (or Simplified Chinese with complete detail):\n- **新加坡**：上午多云，下午有雷阵雨，26–32度，又热又潮湿。\n- **北京**：全天晴天，刮大风，零下五度到三度，很干燥。\n- **伦敦**：早上有雾，中午阴转小雨，5–10度，有点儿冷。\n- **悉尼**：上午晴转多云，22–28度，暖和舒服。\n\n1. Which city has the **widest** temperature gap between its low and high, and how many degrees is that gap?\n2. Describe the **two** weather conditions forecast for **伦敦** across early morning and midday.\n3. Give **two** details about **北京**'s weather besides its temperature.\n4. Which city is best suited for a dry, comfortable outdoor afternoon walk? Justify with **two** facts from the bulletin.",
        hints: [
          "Calculate all four spans carefully — remember Beijing crosses zero from **零下五度** (−5°C) up to **三度** (+3°C)!",
          "Decode **早上有雾** and **中午阴转小雨** for London, and check which city has **暖和舒服** with zero rain.",
        ],
        modelAnswer:
          "1. **Beijing (北京)** has the widest temperature gap: **8 degrees** (from −5°C to +3°C: 3 − (−5) = 8°C; Singapore and Sydney are 6°C, London is 5°C).\n2. In **London**, there is **fog in the early morning** (**早上有雾**), and at midday it is **overcast turning to light rain / drizzle** (**阴转小雨**).\n3. Beijing is **sunny all day** (**全天晴天**), has **strong winds** (**刮大风**), and is **very dry** (**很干燥**) *(any two)*.\n4. **Sydney (悉尼)** is best because there is **no rain or strong wind** (sunny turning cloudy, **晴转多云**) and the air is **22–28°C, pleasantly warm and comfortable** (**暖和舒服**).",
        markScheme: [
          {
            point: "Identifies Beijing (北京) as having the widest range with the exact gap of 8 degrees (8°C / 八度).",
            keywords: ["beijing", "北京", "8", "eight", "八"],
          },
          {
            point: "Accurately identifies London's early-morning fog (有雾) and midday overcast turning to light rain/drizzle (阴转小雨).",
            keywords: ["fog", "有雾", "overcast", "light rain", "drizzle", "阴转小雨", "小雨"],
          },
          {
            point: "Lists two valid non-temperature details for Beijing (sunny 全天晴天, strong wind 刮大风, or dry 很干燥).",
            keywords: ["sunny", "wind", "dry", "晴天", "刮大风", "干燥"],
          },
          {
            point: "Selects Sydney (悉尼) and supports with two accurate facts from the table (22–28°C, warm/comfortable 暖和舒服, sunny turning cloudy / no rain).",
            keywords: ["sydney", "悉尼", "warm", "comfortable", "22", "28", "暖和", "舒服", "晴转多云"],
          },
        ],
        commonError:
          "Computing Beijing's temperature span as 5 − 3 = 2°C instead of crossing zero from −5°C to +3°C (**8°C**).",
      },
      {
        id: "weather-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "time-weather-forecasts",
        marks: 5,
        question:
          "**IGCSE 0547 WeChat Travel Advice — Visiting Harbin (约60–85字):**\nYour friend in Singapore is flying to **哈尔滨** (*Hā'ěrbīn*) tomorrow for the Ice and Snow Festival and texts you: *“明天哈尔滨天气怎么样？跟新加坡差不多吗？我应该带什么？”*\nWrite a helpful reply in Simplified Chinese covering ALL FIVE points:\n1. Contrast Harbin with Singapore using **比…冷得多** or **没有…那么热** / **一点儿也不一样**.\n2. Give tomorrow's Harbin forecast (**会下大雪 / 刮大风**) and a sub-zero temperature range (**零下…度到零下…度**).\n3. Describe how the climate feels (**非常冷 / 冷极了**, **很干燥** vs Singapore's **潮湿**).\n4. Give practical advice using **应该** or **别忘了** (e.g. thick clothes, drinking plenty of water).\n5. Add a conditional warning using **如果…，你/我们就…** (subject BEFORE **就**!).",
        hints: [
          "Open by directly answering *跟新加坡差不多吗？*: **哈尔滨的天气跟新加坡完全不一样，比新加坡冷得多！**",
          "Include **明天会下大雪**, **零下…度**, **干燥**, **应该多穿衣服 / 多喝水**, and finish with **如果太冷了，你就…**!",
        ],
        modelAnswer:
          "哈尔滨的天气跟新加坡一点儿也不一样，比新加坡冷得多！天气预报说明天哈尔滨会下大雪，也刮大风，气温是零下二十度到零下十二度，冷极了。而且哈尔滨非常干燥，没有新加坡那么潮湿。你出门应该多穿厚衣服、多喝水，别忘了戴帽子。如果外面下大雪或者太冷了，你就待在室内喝热茶，千万小心别生病！",
        markScheme: [
          {
            point: "Contrasts Harbin and Singapore accurately using 比…冷得多, 没有…那么…, or 跟…不一样.",
            keywords: ["哈尔滨", "新加坡", "比", "冷得多", "没有", "不一样"],
          },
          {
            point: "Gives tomorrow's Harbin forecast with 会 + 下雪 / 下大雪 / 刮大风 and sub-zero temperature using 零下…度.",
            keywords: ["明天", "会", "下雪", "下大雪", "零下", "度"],
          },
          {
            point: "Describes how the air feels (冷 / 冷极了 / 非常冷 and 干燥 / 潮湿 contrast).",
            keywords: ["冷", "干燥", "潮湿", "非常", "冷极了", "太冷了"],
          },
          {
            point: "Gives sensible packing or health advice using 应该 or 别忘了.",
            keywords: ["应该", "别忘了", "衣服", "水", "戴", "带"],
          },
          {
            point: "Includes a correctly ordered 如果…，Subject + 就… conditional warning (subject before 就).",
            keywords: ["如果", "你就", "我们就", "就", "待"],
          },
        ],
        commonError:
          "Writing *比新加坡很冷* (inserting **很** inside **比**), omitting **零下** for Harbin's sub-zero temperatures, or putting **就** before **你** (*就你待在室内*).",
      },
      {
        id: "weather-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "weather-activities",
        marks: 5,
        question:
          "**IGCSE 0547 Roleplay Dialogue — Re-planning a Sentosa Outing (约65–90字):**\nWrite a lively **4-turn dialogue** in Simplified Chinese between **我 (You)** and **妈妈 (Mum)** on Friday evening about Saturday's family trip to **圣淘沙** (*Sentosa*). Include ALL FIVE points:\n1. Ask about tomorrow's weather using **天气怎么样？**\n2. Report tomorrow's mixed forecast using **上午…，下午…** or **转**, including a temperature range (**…到…度**) and afternoon storm (**雷阵雨 / 下大雨 / 打雷**).\n3. Use **因为…，所以…** to explain why going to the beach in the afternoon is unsafe or unpleasant (e.g. **淋雨 / 打雷**).\n4. Agree on a backup plan using **如果…，我们就…** (subject BEFORE **就**!).\n5. Remind each other to pack rain gear using the exact right classifier (**一把雨伞** or **一件雨衣**).",
        hints: [
          "Structure cleanly across 4 turns: Turn 1 asks **明天新加坡的天气怎么样？**; Turn 2 reports **上午晴天，下午多云转雷阵雨，26到32度**.",
          "Turn 3 explains with **因为…所以…** (e.g. **怕淋雨 / 打雷不安全**); Turn 4 proposes **如果明天上午是晴天，我们就…** + **别忘了带一把雨伞**!",
        ],
        modelAnswer:
          "**我**：妈妈，明天新加坡的天气怎么样？我们还能去圣淘沙吗？\n**妈妈**：我刚看了天气预报。明天二十六到三十二度，上午是晴天，可是下午多云转雷阵雨，会下大雨，还会打雷。\n**我**：因为下午会打雷、下大雨，去海边容易淋雨，也很不安全，所以我们下午不能去圣淘沙。\n**妈妈**：对！如果明天上午是晴天，我们就早点儿去海边散步，下午待在家看电影。出门的时候，别忘了带一把雨伞！",
        markScheme: [
          {
            point: "Asks about tomorrow's weather accurately with 天气怎么样？.",
            keywords: ["天气怎么样", "明天", "圣淘沙", "tiānqì zěnmeyàng"],
          },
          {
            point: "Reports a realistic mixed Singapore forecast with 上午 / 下午 or 转, temperature in 度, and afternoon storm (雷阵雨 / 下大雨 / 打雷).",
            keywords: ["上午", "下午", "转", "度", "雷阵雨", "下大雨", "晴天"],
          },
          {
            point: "Uses paired 因为…所以… to explain why afternoon beach plans must change.",
            keywords: ["因为", "所以", "淋雨", "打雷", "不能", "不去"],
          },
          {
            point: "Uses correctly ordered 如果…，我们就… (subject before 就) to propose a backup plan.",
            keywords: ["如果", "我们就", "就", "待在家", "散步", "看电影"],
          },
          {
            point: "Includes rain-gear reminder with the exact required measure word (一把雨伞 or 一件雨衣).",
            keywords: ["一把雨伞", "一件雨衣", "雨伞", "雨衣", "带", "把", "件"],
          },
        ],
        commonError:
          "Dropping **所以** after **因为**, writing *带一个雨伞*, or misplacing **就** before **我们** (*如果明天上午是晴天，就我们去海边*).",
      },
      {
        id: "weather-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "reading-weather-reports",
        marks: 6,
        question:
          "**IGCSE 0547 Extended Comparison Essay — 《两个城市的十二月》 (*December in Two Cities*, 100–140 characters):**\nWrite an essay for your school Chinese newsletter comparing **December weather** in **伦敦 (London)** and **悉尼 (Sydney)** — showcasing the Northern vs Southern Hemisphere contrast! Cover ALL SIX requirements:\n1. Describe London's December conditions (**有雾 / 阴转小雨 / 刮风**) and temperature range (**…到…度**).\n2. State how London feels (**有点儿冷 / 很冷**) and what people should wear or bring (**穿外套 / 带一把雨伞**).\n3. Contrast with Sydney's warm December weather (**晴天 / 晴转多云**, 21–28°C, **又暖和又舒服**).\n4. Include **BOTH** a positive comparison (**比…暖和得多 / 高…度**) AND a negative comparison (**没有…那么冷** or **跟…不一样**).\n5. Connect weather to December activities using **BOTH** **因为…，所以…** and **如果…，我就…**.\n6. Conclude with your personal preference (**我觉得 / 我最喜欢…**) and a clear reason!",
        hints: [
          "Paragraph 1: Contrast **十二月的伦敦** (4–9°C, **早上有雾，下午阴转小雨，有点儿冷**, **应该穿厚外套、带一把雨伞**) with **悉尼** (**晴转多云，21–28度，又暖和又舒服**).",
          "Paragraph 2: Add **悉尼比伦敦暖和得多** + **悉尼没有伦敦那么冷**, connect to beach activities via **因为…所以…**, and finish with **如果我十二月放假，我就想去…，因为我觉得…**!",
        ],
        modelAnswer:
          "十二月伦敦和悉尼的天气完全不一样！伦敦的十二月常常早上有雾，下午阴转小雨，也常常刮风，气温只有四到九度，有点儿冷。因为伦敦又冷又容易下雨，所以人们出门应该穿厚外套，也别忘了带一把雨伞。可是十二月的悉尼是晴转多云，气温在二十一到二十八度左右，又暖和又舒服！悉尼比伦敦暖和得多，一点儿也没有伦敦那么冷。因为悉尼的天气太舒服了，所以大家每天都可以去海边散步、游泳。如果我十二月放假，我就想去悉尼旅游，因为我觉得暖和的晴天比又冷又有雾的阴天舒服多了！",
        markScheme: [
          {
            point: "Accurately describes London's December weather (有雾 / 阴转小雨 / 刮风) and low temperature range in 度.",
            keywords: ["伦敦", "十二月", "有雾", "小雨", "阴", "度"],
          },
          {
            point: "Describes how London feels (冷 / 有点儿冷) and gives appropriate gear/clothing advice (外套 / 一把雨伞 / 应该 / 别忘了).",
            keywords: ["冷", "雨伞", "外套", "应该", "别忘了", "带"],
          },
          {
            point: "Accurately depicts Sydney's warm Southern Hemisphere December weather (悉尼, 晴 / 多云, 20+度, 暖和 / 舒服).",
            keywords: ["悉尼", "晴", "多云", "暖和", "舒服", "二十"],
          },
          {
            point: "Includes both a 比 comparison (without 很) and a negative comparison (没有…那么… or 跟…不一样).",
            keywords: ["比", "得多", "没有", "那么", "不一样"],
          },
          {
            point: "Links weather to real December activities using BOTH 因为…所以… and correctly ordered 如果…Subject+就….",
            keywords: ["因为", "所以", "如果", "我就", "海边", "散步", "游泳"],
          },
          {
            point: "Concludes with a clear personal opinion (我觉得 / 最喜欢) backed by reason and cohesive IGCSE language (可是 / 又…又… / 左右).",
            keywords: ["我觉得", "喜欢", "可是", "又", "左右"],
          },
        ],
        commonError:
          "Falling for the Southern Hemisphere trap by calling **悉尼** cold/snowy in December, inserting **很** in *比伦敦很暖和*, or putting **就** before **我** (*就我去悉尼*).",
      },
    ],
  },
];
