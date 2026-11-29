import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "hobbies-p3",
    title: "Practice Paper 3 · Club Notices, Translations & IGCSE Writing",
    questions: [
      {
        id: "hobbies-p3-q01",
        kind: "short",
        difficulty: "warmup",
        guideRef: "sports-verbs",
        question: "Translate into Mandarin (3 characters): **play tennis**.",
        answer: {
          type: "text",
          accept: ["打网球", "dǎ wǎngqiú"],
          display: "打网球 (dǎ wǎngqiú)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["玩网球", "踢网球"] },
            feedback: "Tennis is a racket sport played with your hand, so use 打 (dǎ): 打网球!",
          },
        ],
        hints: ["Use 打 (dǎ) + 网球 (wǎngqiú — 网 looks like a net!)."],
        solution: ["**打网球** (*dǎ wǎngqiú*) = play tennis."],
      },
      {
        id: "hobbies-p3-q02",
        kind: "short",
        difficulty: "warmup",
        guideRef: "creative-music-hobbies",
        question: "Write the two-character Mandarin verb meaning **to take photos / photography**.",
        answer: {
          type: "text",
          accept: ["拍照", "照相", "pāizhào", "zhàoxiàng"],
          display: "拍照 (pāizhào)",
        },
        hints: ["Starts with 拍 (pāi, tap/shoot) + 照 (zhào)."],
        solution: ["**拍照** (*pāizhào*) = to take photos."],
      },
      {
        id: "hobbies-p3-q03",
        kind: "short",
        difficulty: "core",
        guideRef: "creative-music-hobbies",
        question: "Translate into Mandarin (3 characters): **play the piano**.",
        answer: {
          type: "text",
          accept: ["弹钢琴", "tán gāngqín"],
          display: "弹钢琴 (tán gāngqín)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["玩钢琴", "打钢琴", "拉钢琴"] },
            feedback: "Piano keys are pressed/struck with fingers — use 弹 (tán): 弹钢琴!",
          },
        ],
        hints: [
          "Keyboard instruments take 弹 (tán, 2nd tone).",
          "'Piano' = 钢琴 (gāngqín).",
        ],
        solution: ["**弹** (*tán*) + **钢琴** (*gāngqín*) → **弹钢琴**."],
      },
      {
        id: "hobbies-p3-q04",
        kind: "short",
        difficulty: "core",
        guideRef: "sports-verbs",
        question: "Translate into Mandarin (2 characters): **go skiing**.",
        answer: {
          type: "text",
          accept: ["滑雪", "huáxuě", "huá xuě"],
          display: "滑雪 (huáxuě)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["滑冰", "huábīng"] },
            feedback: "滑冰 is ice-skating (冰 = ice)! For skiing on snow, use 雪 (xuě): 滑雪.",
          },
        ],
        hints: [
          "滑 (huá, glide) + 雪 (xuě, snow).",
          "Do not confuse with 滑冰 (ice-skating)!",
        ],
        solution: ["**滑雪** (*huáxuě*) = to ski."],
      },
      {
        id: "hobbies-p3-q05",
        kind: "short",
        difficulty: "core",
        guideRef: "likes-degrees",
        question: "Translate into Mandarin: **My younger brother hates rainy days.** (Use **弟弟**, **讨厌**, and **下雨天**.)",
        answer: {
          type: "text",
          accept: [
            "弟弟讨厌下雨天",
            "我弟弟讨厌下雨天",
            "我的弟弟讨厌下雨天",
            "Dìdi tǎoyàn xiàyǔtiān",
            "Wǒ dìdi tǎoyàn xiàyǔtiān",
            "Wǒ de dìdi tǎoyàn xiàyǔtiān",
          ],
          display: "弟弟讨厌下雨天。 (Dìdi tǎoyàn xiàyǔtiān.)",
        },
        hints: [
          "Subject: 弟弟.",
          "Verb 'hate/dislike strongly': 讨厌 (tǎoyàn) + 下雨天.",
        ],
        solution: ["**弟弟** + **讨厌** + **下雨天** → **弟弟讨厌下雨天。**"],
      },
      {
        id: "hobbies-p3-q06",
        kind: "short",
        difficulty: "core",
        guideRef: "likes-degrees",
        question: "Translate into English: **我对摄影一点儿也不感兴趣。**",
        answer: {
          type: "text",
          accept: [
            "i am not interested in photography at all",
            "i am not at all interested in photography",
            "im not interested in photography at all",
            "i have no interest in photography at all",
            "i have no interest at all in photography",
          ],
          display: "I am not interested in photography at all.",
        },
        hints: [
          "摄影 = photography; 对…感兴趣 = interested in…",
          "一点儿也不… = 'not at all…'!",
        ],
        solution: [
          "**我对摄影** (towards photography) + **一点儿也不感兴趣** (am not at all interested).",
        ],
      },
      {
        id: "hobbies-p3-q07",
        kind: "short",
        difficulty: "core",
        guideRef: "ability-hui-neng",
        question: "Translate into Mandarin: **I don't know how to ice-skate.** (Use **不会**.)",
        answer: {
          type: "text",
          accept: ["我不会滑冰", "我不会溜冰", "Wǒ bú huì huábīng", "Wǒ bù huì huábīng", "Wǒ bú huì liūbīng", "Wǒ bù huì liūbīng"],
          display: "我不会滑冰。 (Wǒ bú huì huábīng.)",
        },
        hints: [
          "Lack of a learned skill uses 不会 (bú huì).",
          "'Ice-skate' = 滑冰 (huábīng).",
        ],
        solution: ["**我不会** + **滑冰** → **我不会滑冰。**"],
      },
      {
        id: "hobbies-p3-q08",
        kind: "short",
        difficulty: "core",
        guideRef: "ability-hui-neng",
        question: "Unscramble into a grammatical Mandarin sentence:\n**打得 / 哥哥 / 很好 / 乒乓球 / 。**",
        answer: {
          type: "text",
          accept: ["哥哥乒乓球打得很好", "Gēge pīngpāngqiú dǎ de hěn hǎo"],
          display: "哥哥乒乓球打得很好。",
        },
        hints: [
          "Front the object 乒乓球 right after 哥哥 so 得 stays glued to 打!",
          "Order: 哥哥 + 乒乓球 + 打得 + 很好.",
        ],
        solution: ["**哥哥乒乓球打得很好。**"],
      },
      {
        id: "hobbies-p3-q09",
        kind: "short",
        difficulty: "core",
        guideRef: "cca-hobby-profile",
        question: "Read the community club poster:\n**青少年网球班：一节课二十五新币；如果一次报名十节课，一共只要二百二十新币！**\nHow many Singapore dollars (**新币**) do you **save** on 10 lessons if you sign up for all 10 lessons at once? (Type a number.)",
        answer: {
          type: "number",
          value: 30,
          display: "30 (省三十新币)",
        },
        hints: [
          "Paying lesson-by-lesson for 10 lessons: 10 × 25 (二十五) = 250 SGD.",
          "Package price for 10 lessons: 二百二十 = 220 SGD. Subtract 250 − 220!",
        ],
        solution: [
          "10 individual lessons: 10 × 25 = 250 SGD.",
          "10-lesson bundle (**二百二十新币**): 220 SGD.",
          "Amount saved: 250 − 220 = **30 SGD**.",
        ],
      },
      {
        id: "hobbies-p3-q10",
        kind: "short",
        difficulty: "core",
        guideRef: "cca-hobby-profile",
        question: "Write the Mandarin verb meaning **to win** (a match or competition).",
        answer: {
          type: "text",
          accept: ["赢", "赢了", "yíng", "yíng le"],
          display: "赢 (yíng)",
        },
        hints: [
          "Antonym of 输 (shū, to lose).",
          "Appears in 我们校队赢了比赛！; Pinyin is yíng.",
        ],
        solution: ["**赢** (*yíng*) = to win."],
      },
      {
        id: "hobbies-p3-q11",
        kind: "short",
        difficulty: "core",
        guideRef: "cca-hobby-profile",
        question: "Translate into Mandarin: **practise the piano for one hour** (using **练习**, **一个小时**, and **钢琴** in the right order!).",
        answer: {
          type: "text",
          accept: ["练习一个小时钢琴", "练习一个小时的钢琴", "liànxí yí gè xiǎoshí gāngqín", "liànxí yī gè xiǎoshí gāngqín"],
          display: "练习一个小时钢琴 (liànxí yí gè xiǎoshí gāngqín)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["一个小时练习钢琴"] },
            feedback: "Duration ('for one hour') MUST go AFTER the verb 练习 and before the noun 钢琴: 练习一个小时钢琴!",
          },
        ],
        hints: [
          "Put the verb 练习 first!",
          "Duration 一个小时 goes right between 练习 and 钢琴.",
        ],
        solution: ["Verb **练习** + duration **一个小时** + object **钢琴** → **练习一个小时钢琴**."],
      },
      {
        id: "hobbies-p3-q12",
        kind: "short",
        difficulty: "core",
        guideRef: "creative-music-hobbies",
        question: "Write the two-character Mandarin noun for **musical instrument** (remember Pinyin *yuèqì*!).",
        answer: {
          type: "text",
          accept: ["乐器", "yuèqì"],
          display: "乐器 (yuèqì)",
        },
        hints: [
          "First character is 乐 (read yuè, as in 音乐).",
          "Second character is 器 (qì, device/instrument).",
        ],
        solution: ["**乐器** (*yuèqì*) = musical instrument."],
      },
      {
        id: "hobbies-p3-q13",
        kind: "written",
        difficulty: "core",
        guideRef: "sports-verbs",
          marks: 5,
        question:
          "**Weekend Sport Diary — A Morning at East Coast Park (东海岸公园运动记 · 80–120 characters):**\nWrite a short diary entry in Mandarin about going to **东海岸公园** (*East Coast Park*) last Sunday with your family or friends to do sports. Include:\n1. When you went and who went with you (**跟…一起**);\n2. How the weather was that morning;\n3. At least **two** sports/activities you did there (using accurate verbs like **骑自行车, 跑步, 打沙滩排球, 散步**);\n4. How long you exercised for;\n5. How you felt afterwards.",
        hints: [
          "Remember completed-action 了 for last Sunday (上个星期天)!",
          "Show off a separable verb duration like 跑了半个小时步 or 骑了一个小时自行车.",
        ],
        modelAnswer:
          "上个星期天早上天气晴朗，也很凉快，我跟爸爸妈妈一起去东海岸公园做运动。我们先沿着海边骑了一个小时自行车，然后我和爸爸还在沙滩上打了半个小时排球，妈妈在一边拍照和散步。运动完以后，我们喝了冰凉的椰子水。虽然有一点儿累，但是我觉得非常开心，也很放松！",
        markScheme: [
          {
            point: "States time and companions accurately using 跟/和…一起 before 去东海岸公园.",
            keywords: ["星期天", "周日", "一起", "东海岸公园"],
          },
          {
            point: "Describes the morning weather briefly (晴天/晴朗/凉快/好).",
            keywords: ["天气", "晴", "凉快", "热"],
          },
          {
            point: "Names at least two accurate outdoor activities (骑自行车, 跑步, 打排球, 散步, 游泳).",
            keywords: ["骑", "跑", "打", "散步", "游泳"],
          },
          {
            point: "Includes an accurate post-verbal duration (一个小时 / 半个小时 / 分钟).",
            keywords: ["小时", "分钟"],
          },
          {
            point: "Concludes with feelings/reflection using connectors such as 虽然…但是… (累 + 开心/高兴/放松).",
            keywords: ["累", "开心", "高兴", "放松"],
          },
        ],
        commonError:
          "Forgetting completed-action 了 in a past-weekend diary or misusing *玩排球* instead of 打排球.",
      },
      {
        id: "hobbies-p3-q14",
        kind: "written",
        difficulty: "challenge",
        guideRef: "likes-degrees",
        marks: 5,
        question:
          "**IGCSE 0547 Opinion Essay — Sports vs Quiet Hobbies (运动爱好与安静的爱好 · 100–140 characters):**\nYour Mandarin teacher asks the class: *Should Year 8 students spend their free time only on active sports, or also have quiet hobbies like music and reading?* Write a balanced short essay in Mandarin that:\n- Explains why **sports** (**运动**) are important for teenagers;\n- Explains why **quiet/creative hobbies** (**听音乐、弹琴、看书、画画**) also matter;\n- Gives **your own** personal combination of one active hobby and one quiet hobby;\n- Uses **不但…而且…** AND **对…感兴趣**;\n- Sums up your advice for classmates.",
        hints: [
          "Balance both sides cleanly: 一方面，运动…；另一方面，安静的爱好…",
          "Make sure both 不但…而且… and 对…感兴趣 appear naturally!",
        ],
        modelAnswer:
          "我觉得八年级的学生既需要运动爱好，也需要安静的爱好。一方面，打篮球、游泳等运动不但能锻炼身体，而且可以让我们交很多好朋友；另一方面，看书、画画或者听音乐能让我们在考试以后放松心情。我自己最喜欢踢足球，同时也对弹吉他非常感兴趣。所以我建议同学们动静结合，每天既多运动，也抽时间培养一个安静的爱好！",
        markScheme: [
          {
            point: "Explains the benefits of active sports (运动 + 锻炼身体 / 对身体好 / 健康 / 交朋友).",
            keywords: ["运动", "身体", "健康", "朋友"],
          },
          {
            point: "Explains the value of quiet/creative hobbies (看书/音乐/画画 + 放松 / 安静 / 有意思).",
            keywords: ["音乐", "看书", "画画", "放松"],
          },
          {
            point: "Shares personal active + quiet hobbies with accurate collocations.",
            keywords: ["我自己", "我喜欢", "最喜欢", "喜欢", "打", "踢", "游泳", "弹", "拉"],
          },
          {
            point: "Uses BOTH 不但…而且… and 对…感兴趣 accurately.",
            keywords: ["不但", "而且", "感兴趣"],
          },
          {
            point: "Gives a clear concluding recommendation for classmates (建议 / 应该 / 同学们).",
            keywords: ["建议", "应该", "同学"],
          },
        ],
        commonError:
          "Writing only about one hobby instead of addressing both active and quiet hobbies as asked.",
      },
    ],
  },
  {
    id: "hobbies-p4",
    title: "Practice Paper 4 · Structured Responses, Grammar Repair & IGCSE Writing",
    questions: [
      {
        id: "hobbies-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "sports-verbs",
        marks: 2,
        question:
          "**Explain & Apply — Sport Verbs vs 玩 (2 marks):**\nAn English-speaking classmate translates *'play volleyball, play football, and ride a horse'* as *玩排球、玩足球、玩马*.\n1. Write the **three correct Mandarin phrases** (characters + toned Pinyin if you can).\n2. Briefly explain in English **why** Mandarin chooses those three different verbs instead of **玩**.",
        hints: [
          "Match each sport to the exact body motion and left-hand radical: 扌 (hand), 足 (foot), and 马 (horse/straddle)!",
          "Remember 玩 (wán) is reserved for games like 玩电脑游戏, never for sports.",
        ],
        modelAnswer:
          "1. **打排球** (*dǎ páiqiú*), **踢足球** (*tī zúqiú*), **骑马** (*qímǎ*).\n2. Mandarin picks sport verbs by the physical body action rather than one umbrella verb like English *play*: **打** (扌 hand radical) is for hitting/throwing with the hands, **踢** (足 foot radical) is for kicking with the feet, and **骑** (马 horse radical) is for straddling an animal or bicycle, whereas **玩** is only for casual play or video games (**玩电脑游戏**).",
        markScheme: [
          {
            point: "Provides all three accurate sport phrases: 打排球 (dǎ páiqiú), 踢足球 (tī zúqiú), and 骑马 (qímǎ).",
            keywords: ["打排球", "踢足球", "骑马", "dǎ páiqiú", "tī zúqiú", "qímǎ"],
          },
          {
            point: "Explains the physical-action/radical logic behind 打 (hand), 踢 (foot/kick), and 骑 (straddle), noting why 玩 is wrong for sports.",
            keywords: ["hand", "foot", "kick", "straddle", "radical", "扌", "足", "马", "play"],
          },
        ],
        commonError:
          "Correcting 打排球 and 踢足球 accurately but writing *坐马* or *玩马* instead of **骑马**, or omitting the physical-motion explanation.",
      },
      {
        id: "hobbies-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "creative-music-hobbies",
        marks: 3,
        question:
          "**Instrument Verbs & Polyphone Check (3 marks):**\nTranslate both sentences into Mandarin, AND give the exact tone-marked Pinyin for the two polyphone words **音乐** and **快乐**:\n1. 'My older sister likes playing the guzheng (**古筝**), and my younger brother likes playing the drums (**鼓**).'\n2. 'Listening to music makes me feel very happy (**快乐**).'",
        hints: [
          "Plucked strings take 弹 (tán) and percussion takes 打 (dǎ) — and NEVER join two full clauses with 和!",
          "Watch the polyphone 乐: music words read yuè, whereas 'happy' reads lè.",
        ],
        modelAnswer:
          "1. **姐姐喜欢弹古筝，弟弟喜欢打鼓。** (*Jiějie xǐhuan tán gǔzhēng, dìdi xǐhuan dǎgǔ.*)\n2. **听音乐让我觉得很快乐。** (*Tīng yīnyuè ràng wǒ juéde hěn kuàilè.*)\nPolyphone Pinyin: **音乐** = *yīnyuè* (**yuè**); **快乐** = *kuàilè* (**lè**).",
        markScheme: [
          {
            point: "Translates sentence 1 accurately using 弹古筝 and 打鼓 with a comma (NO clause-level 和).",
            keywords: ["弹古筝", "打鼓", "姐姐", "弟弟", "tán gǔzhēng", "dǎgǔ"],
          },
          {
            point: "Translates sentence 2 accurately using 听音乐 and 快乐 (听音乐让我觉得很快乐 / 听音乐使我很快乐).",
            keywords: ["听音乐", "快乐", "觉得", "让"],
          },
          {
            point: "Gives accurate tone-marked Pinyin distinguishing 音乐 (yīnyuè) from 快乐 (kuàilè).",
            keywords: ["yīnyuè", "yuè", "kuàilè", "lè"],
          },
        ],
        commonError:
          "Joining the two siblings' clauses with *和* (*姐姐喜欢弹古筝，和弟弟喜欢打鼓* ✗), using *拉古筝* instead of **弹古筝**, or reading **音乐** as *yīnlè*.",
      },
      {
        id: "hobbies-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "likes-degrees",
        marks: 3,
        question:
          "**Grammar Doctor — Fix Three Preference & Interest Errors (3 marks):**\nEach sentence below contains **one** classic IGCSE mistake. Rewrite **all three** sentences accurately in Simplified Chinese:\n1. *我很最喜欢在周末看书。*\n2. *哥哥很感兴趣对摄影。*\n3. *我觉得一个人玩电脑游戏真不意思。*",
        hints: [
          "Sentence 1: check the stacked degree adverbs before 喜欢!",
          "Sentence 2: move the prepositional coverb phrase (对 + Topic) BEFORE 很感兴趣.",
          "Sentence 3: 有意思 starts with 有 — how do you ALWAYS negate 有 in Mandarin?",
        ],
        modelAnswer:
          "1. **我最喜欢在周末看书。** *(or: 我周末最喜欢看书。 — remove 很 before superlative 最!)*\n2. **哥哥对摄影很感兴趣。** *(move 对摄影 before 很感兴趣!)*\n3. **我觉得一个人玩电脑游戏真没意思。** *(negate 有意思 with 没 → 没意思!)*",
        markScheme: [
          {
            point: "Removes 很 before superlative 最: 我最喜欢在周末看书 (or 我周末最喜欢看书).",
            keywords: ["最喜欢", "看书", "zuì xǐhuan"],
          },
          {
            point: "Places 对摄影 directly before 很感兴趣: 哥哥对摄影很感兴趣.",
            keywords: ["对摄影", "很感兴趣", "感兴趣", "duì shèyǐng"],
          },
          {
            point: "Replaces *不意思* with 没意思: 我觉得一个人玩电脑游戏真没意思.",
            keywords: ["没意思", "电脑游戏", "méi yìsi"],
          },
        ],
        commonError:
          "Keeping *很最喜欢* intact, leaving **对摄影** at the end after **感兴趣**, or writing *不有意思* instead of **没意思**.",
      },
      {
        id: "hobbies-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "ability-hui-neng",
        marks: 3,
        question:
          "**Cracking the Three 'Cans': 会 vs 能 vs 可以 (3 marks):**\nWrite **three** complete Mandarin sentences — one for each scenario below — selecting the exact modal (**会/不会**, **能/不能**, or **可以/不可以**) each time:\n1. Tell a classmate that you know how to play the guitar (**吉他**), but you do not know how to play the cello (**大提琴**).\n2. Explain that although you know how to swim, today you have a cold (**感冒了**) so you cannot go to the swimming pool (**游泳池**).\n3. Ask your music teacher politely whether you may practise in the school music room (**学校音乐室**) after school.",
        hints: [
          "Scenario 1 = learned skills (会 / 不会) + check the instrument verbs (弹吉他 vs 拉大提琴)!",
          "Scenario 2 = permanent skill (会) vs temporary illness circumstance today (不能).",
          "Scenario 3 = asking permission from a teacher (可以…吗？) + STPV word order!",
        ],
        modelAnswer:
          "1. **我会弹吉他，但是不会拉大提琴。** (*Wǒ huì tán jítā, dànshì bú huì lā dàtíqín.*)\n2. **虽然我会游泳，但是今天感冒了，不能去游泳池。** (*Suīrán wǒ huì yóuyǒng, dànshì jīntiān gǎnmào le, bù néng qù yóuyǒngchí.*)\n3. **老师，请问放学以后我可以在学校音乐室练习吗？** (*Lǎoshī, qǐngwèn fàngxué yǐhòu wǒ kěyǐ zài xuéxiào yīnyuèshì liànxí ma?*)",
        markScheme: [
          {
            point: "Uses 会 and 不会 for learned instrument skills with accurate verbs (弹吉他 and 拉大提琴).",
            keywords: ["会弹吉他", "不会拉大提琴", "弹吉他", "拉大提琴", "会", "不会"],
          },
          {
            point: "Contrasts learned skill (会游泳) with circumstantial inability (不能去游泳池) due to having a cold (感冒了).",
            keywords: ["会游泳", "感冒", "不能", "游泳池"],
          },
          {
            point: "Uses 可以…吗？ politely in STPV order to ask permission to practise in the music room after school.",
            keywords: ["可以", "音乐室", "练习", "放学以后", "吗"],
          },
        ],
        commonError:
          "Writing *今天感冒了，不会去游泳池* (confusing circumstantial **不能** with lack of skill **不会**) or pairing cello with *弹大提琴* instead of **拉大提琴**.",
      },
      {
        id: "hobbies-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "sports-verbs",
        marks: 3,
        question:
          "**STPV & Separable-Verb Translations (3 marks):**\nTranslate all three sentences into natural Mandarin, obeying **STPV** word order and splitting **separable verb-object** compounds cleanly around durations:\n1. 'Yesterday morning I jogged in the park for forty minutes.' *(Use **跑步** and **四十分钟**.)*\n2. 'Last Saturday afternoon my family went to Bukit Timah Hill (**武吉知马山**) to hike.'\n3. 'Before going to sleep every night, I read books for half an hour.' *(Split **看书** around **半个小时**.)*",
        hints: [
          "Sentence 1: put Time (昨天早上) + Place (在公园) before the verb, then split 跑 + 了四十分钟 + 步!",
          "Sentence 2: hiking/climbing a hill is 爬山 (páshān).",
          "Sentence 3: daily habit takes NO 了 — split 看书 into 看半个小时书!",
        ],
        modelAnswer:
          "1. **昨天早上我在公园跑了四十分钟步。** (*Zuótiān zǎoshang wǒ zài gōngyuán pǎo le sìshí fēnzhōng bù.*)\n2. **上个星期六下午我们一家人去武吉知马山爬山。** (*Shàng gè xīngqīliù xiàwǔ wǒmen yìjiārén qù Wǔjí Zhīmǎ Shān páshān.*)\n3. **每天晚上睡觉以前，我看半个小时书。** (*Měitiān wǎnshang shuìjiào yǐqián, wǒ kàn bàn gè xiǎoshí shū.*)",
        markScheme: [
          {
            point: "Follows STPV (昨天早上 + 我 + 在公园) and splits separable 跑步 around 了四十分钟 (跑了四十分钟步).",
            keywords: ["昨天早上", "在公园", "跑了", "四十分钟", "步"],
          },
          {
            point: "Translates sentence 2 accurately in STPV order with 爬山 for hiking at Bukit Timah Hill.",
            keywords: ["星期六", "武吉知马山", "爬山", "一家人", "家人"],
          },
          {
            point: "Places pre-verbal time 每天晚上睡觉以前 and splits 看书 cleanly into 看半个小时书.",
            keywords: ["睡觉以前", "看", "半个小时", "书"],
          },
        ],
        commonError:
          "Writing *跑步了四十分钟* or *半个小时看书* instead of inserting the duration inside separable **跑…步** and **看…书**, or placing **在公园** after the verb.",
      },
      {
        id: "hobbies-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "ability-hui-neng",
        marks: 4,
        question:
          "**Degree Complement (得) Dual-Form Workshop (4 marks):**\nA classmate tries to write: *'My older brother plays table tennis really well, and he runs faster than me.'* They produce:\n*我哥哥打乒乓球得非常好，而且他跑步得比我快。*\n1. Explain in English what is grammatically wrong with **BOTH** uses of **得** in this sentence.\n2. Rewrite the first clause ('plays table tennis really well') in **BOTH** valid Mandarin ways (verb repetition AND object fronting).\n3. Rewrite the second clause ('runs faster than me') accurately.",
        hints: [
          "What part of speech MUST stand directly before neutral-tone 得 (de)? Check what 乒乓球 and 步 (in 跑步) are!",
          "For table tennis: repeat 打 (打乒乓球打得…) OR front 乒乓球 (乒乓球打得…).",
          "For running faster than me: keep 得 right after 跑, and remember NEVER to put 很 inside a 比 comparison!",
        ],
        modelAnswer:
          "1. Neutral-tone degree particle **得** (*de*) must follow a **verb** directly, never a noun object. In *打乒乓球得非常好*, **得** wrongly follows the object noun **乒乓球**; in *跑步得比我快*, **跑步** is a verb-object compound (**跑** = verb + **步** = object 'steps'), so **得** wrongly follows the noun **步**.\n2. Verb repetition: **我哥哥打乒乓球打得非常好。** Object fronting: **我哥哥乒乓球打得非常好。**\n3. **而且他跑得比我快。** *(or: 而且他跑步跑得比我快。)*",
        markScheme: [
          {
            point: "Explains that 得 (de) must attach directly to a verb rather than a noun object (identifying both 乒乓球 and 步 in separable 跑步).",
            keywords: ["verb", "noun", "object", "得", "乒乓球", "步", "separable"],
          },
          {
            point: "Writes the accurate verb-repetition form: 我哥哥打乒乓球打得非常好.",
            keywords: ["打乒乓球打得", "非常好", "很好"],
          },
          {
            point: "Writes the accurate object-fronting form: 我哥哥乒乓球打得非常好.",
            keywords: ["乒乓球打得", "非常好", "很好"],
          },
          {
            point: "Rewrites the comparison accurately with 跑得比我快 (or 跑步跑得比我快) and NO 很 before 快.",
            keywords: ["跑得比我快", "跑步跑得比我快", "比我快"],
          },
        ],
        commonError:
          "Fixing table tennis but leaving *跑步得比我快* unchanged (forgetting **步** is an object!), or slipping **很** into the comparison (*跑得比我很快* ✗).",
      },
      {
        id: "hobbies-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "cca-hobby-profile",
        marks: 4,
        question:
          "**Singapore CCA Noticeboard Comprehension (4 marks):**\nRead the recruitment notice for a school Chinese Orchestra (**华乐团**) and answer the four questions in English (or Mandarin):\n> **华乐团招新通知**\n> 你对中国传统音乐感兴趣吗？欢迎参加学校华乐团！我们每周三下午三点半到五点在学校音乐室练习。不管你以前学没学过乐器，都可以报名学拉二胡、弹古筝或者吹笛子。下个月我们将参加一场新加坡校际音乐比赛，希望你加入我们！\n\n1. When and where does the Chinese Orchestra practise every week?\n2. Name the **three** traditional instruments students can learn in this CCA.\n3. Can a complete beginner who has **never** learned an instrument before join? Quote or explain the Mandarin evidence.\n4. What special event is the orchestra entering next month?",
        hints: [
          "Question 1: decode 每周三下午三点半到五点 and 学校音乐室.",
          "Question 2: spot the three instrument phrases after 可以报名学…",
          "Question 3 & 4: check 不管你以前学没学过乐器，都可以报名 and 下个月我们将参加…!",
        ],
        modelAnswer:
          "1. Every **Wednesday afternoon from 3:30 to 5:00 p.m.** (**每周三下午三点半到五点**) in the **school music room** (**学校音乐室**).\n2. The **erhu** (**二胡**), the **guzheng** (**古筝**), and the **bamboo flute** (**笛子**).\n3. **Yes** — the notice explicitly states **不管你以前学没学过乐器，都可以报名** ('no matter whether or not you have learned a musical instrument before, you can sign up').\n4. A **Singapore inter-school music competition** (**一场新加坡校际音乐比赛**) next month.",
        markScheme: [
          {
            point: "Gives exact practice time (Wednesday afternoons 3:30–5:00 p.m.) and venue (school music room / 学校音乐室).",
            keywords: ["wednesday", "3:30", "5:00", "music room", "周三", "星期三", "音乐室"],
          },
          {
            point: "Names all three instruments accurately: erhu (二胡), guzheng (古筝), and bamboo flute (笛子).",
            keywords: ["erhu", "guzheng", "flute", "二胡", "古筝", "笛子"],
          },
          {
            point: "Confirms beginners can join (Yes) and cites or explains 不管你以前学没学过乐器，都可以报名.",
            keywords: ["yes", "beginner", "never", "不管", "都可以报名", "can join", "sign up"],
          },
          {
            point: "Identifies next month's Singapore inter-school music competition (一场新加坡校际音乐比赛).",
            keywords: ["competition", "inter-school", "next month", "校际", "音乐比赛"],
          },
        ],
        commonError:
          "Translating **笛子** as 'violin' or 'piano', giving only the day without the exact 3:30–5:00 time, or missing **校际** ('inter-school').",
      },
      {
        id: "hobbies-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "creative-music-hobbies",
        marks: 4,
        question:
          "**Multitasking & Comparative Hobby Paragraph (4 marks · 80–110 characters):**\nWrite a cohesive short paragraph in Mandarin comparing **your** favourite quiet or creative hobby with a **friend's** hobby. You MUST include:\n1. One **一边…一边…** sentence describing two simultaneous leisure actions (e.g. listening to music while drawing, reading, or cooking);\n2. One **比** comparison or **没有…那么…** sentence comparing preferences or skill;\n3. One **不但…而且…** justification explaining why your hobby is worthwhile;\n4. Accurate collocations and **zero** clause-level **和** errors.",
        hints: [
          "Open with your multitasking sentence: 我空的时候喜欢一边听音乐，一边画画。",
          "Compare smoothly without adding 很 to 比: 我的好朋友比我更喜欢看书 / 我没有他那么喜欢下棋。",
          "Finish with a two-part reason: 画画不但很有意思，而且可以让我放松心情。",
        ],
        modelAnswer:
          "我空的时候最喜欢一边听流行音乐，一边画画。我的好朋友小明没有我那么喜欢画画，他比我更喜欢阅读中文故事书。我觉得画画不但非常有意思，而且在考试以后可以让我放松心情。星期六下午我常常跟他一起去图书馆，我画画，他看书，大家都很开心！",
        markScheme: [
          {
            point: "Uses 一边 + Verb 1，一边 + Verb 2 naturally for two simultaneous ongoing leisure activities.",
            keywords: ["一边", "听音乐", "流行音乐", "画画", "看书", "做饭"],
          },
          {
            point: "Includes an accurate 比 or 没有…那么… comparison (with 更 if needed, and NEVER 很 with 比).",
            keywords: ["比", "没有", "那么", "更"],
          },
          {
            point: "Justifies a hobby cleanly using 不但…而且… (e.g. 有意思 / 放松心情 / 交朋友).",
            keywords: ["不但", "而且", "放松", "有意思", "朋友"],
          },
          {
            point: "Uses accurate Mandarin hobby verbs and punctuation cleanly without joining two full clauses with 和.",
            keywords: ["喜欢", "最喜欢", "感兴趣", "画画", "看书", "阅读", "弹", "拉", "下棋"],
          },
        ],
        commonError:
          "Writing *他比我很喜欢看书* (illegally using **很** instead of **更** in a **比** comparison) or connecting two separate clauses with **和**.",
      },
      {
        id: "hobbies-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "likes-degrees",
        marks: 5,
        question:
          "**IGCSE 0547 Blog Post — A Hobby I Used to Dislike (以前不喜欢，现在很喜欢 · 110–140 characters):**\nWrite a short blog post in Mandarin about a sport or creative hobby that you **used to dislike or find boring**, yet **now really enjoy**. Make sure you include:\n1. Which hobby you used to dislike (**以前不太喜欢 / 讨厌**) and why (**没意思 / 又热又累 / 太难**);\n2. Who introduced you to it or how your attitude changed (**后来 / 自从…以后 / 跟…一起**);\n3. How long you have been doing it up to now (**已经学了 / 练了…了**);\n4. How well you perform it now using an accurate **得** (*de*) complement;\n5. Why you are now very interested in it (**对…很感兴趣** + **因为…**).",
        hints: [
          "Contrast past and present cleanly: 以前我很讨厌…，觉得…；后来 / 自从…以后，我现在越来越喜欢…了！",
          "Show off double 了 for ongoing duration: 我从十二岁开始学…，到现在已经学了两年了。",
          "Double-check your 得 complement: repeat the verb or front the object (e.g. 羽毛球打得不错 / 游得很快)!",
        ],
        modelAnswer:
          "以前我不太喜欢打羽毛球，觉得在体育馆练习又热又累，真没意思。后来，我的好朋友邀请我跟她一起参加学校的羽毛球俱乐部。我从两年前开始认真练习，到现在已经练了两年了！现在我的羽毛球打得越来越好，上个月还跟队友一起参加了一场比赛。我现在对羽毛球非常感兴趣，因为这项运动不但能锻炼身体，而且让我交了很多好朋友！",
        markScheme: [
          {
            point: "Contrasts past dislike clearly using 以前 + 讨厌 / 不太喜欢 with a specific reason (没意思 / 累 / 热 / 难).",
            keywords: ["以前", "讨厌", "不太喜欢", "没意思", "累", "热", "难"],
          },
          {
            point: "Explains the turning point clearly (who encouraged them or how they started with 跟…一起 / 后来 / 自从).",
            keywords: ["后来", "自从", "一起", "开始", "朋友", "老师", "爸爸", "妈妈"],
          },
          {
            point: "Uses double-了 ongoing duration accurately (已经学了 / 练了 / 打了…了).",
            keywords: ["已经", "了", "年", "个月"],
          },
          {
            point: "Includes an accurate Verb + 得 (de) + Adjective complement (with object fronting or verb repetition if needed).",
            keywords: ["得", "很好", "不错", "越来越好", "很快", "好听"],
          },
          {
            point: "Expresses current enthusiasm with 对…感兴趣 and a 因为 reason (health, relaxation, or friendships).",
            keywords: ["感兴趣", "因为", "锻炼", "身体", "放松", "朋友", "有意思"],
          },
        ],
        commonError:
          "Negating **有意思** as *不意思*, omitting the second **了** in an ongoing duration, or putting **得** immediately after a noun object (*打羽毛球得很好* ✗).",
      },
      {
        id: "hobbies-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "cca-hobby-profile",
        marks: 5,
        question:
          "**IGCSE 0547 School Newsletter Report — An Unforgettable CCA Event (难忘的课外活动经历 · 130–180 characters):**\nWrite a short report in Mandarin for your school newsletter about an unforgettable inter-school sports match (**一场校际比赛**) OR Chinese Orchestra / band concert (**一场音乐会**). You MUST include:\n1. When and where the event happened (obeying **STPV** word order and using the classifier **场**);\n2. How your team or orchestra prepared beforehand (including a **post-verbal duration** like **练习两个小时**);\n3. What happened during the match or concert and the result (**虽然…但是…**, **赢了 / 演得非常好**);\n4. At least one accurate use of **会 / 能 / 可以** in context;\n5. What you gained from the CCA experience using **不但…而且…**.",
        hints: [
          "Open cleanly with STPV + classifier 场: 上个月的一个星期五下午，我们校队在学校体育馆参加了一场精彩的校际篮球比赛。",
          "Keep practice duration AFTER 练习: 比赛以前，我跟队友每个星期二和星期四都练习两个小时篮球。",
          "Weave in 会/能/可以 naturally (e.g. 虽然我以前不太会配合，可是现在能跟队友打得很好) and wrap up with 不但…而且…!",
        ],
        modelAnswer:
          "上个月的一个星期五下午，我们校队在学校体育馆参加了一场精彩的校际羽毛球比赛。为了准备这场比赛，我跟队友每个星期二和星期四放学以后都在体育馆练习两个小时羽毛球。比赛的时候对手非常强，虽然一开始我很紧张，但是大家互相鼓励，最后我们得了第一名！以前我不太会打双打，可是认真训练以后，现在能跟队友配合得很好。参加校队不但锻炼了我的身体，而且让我明白了团队合作的重要性，真是太难忘了！",
        markScheme: [
          {
            point: "Sets time, venue, and event cleanly in STPV order using classifier 场 (一场…比赛 / 音乐会).",
            keywords: ["场", "比赛", "音乐会", "体育馆", "运动场", "音乐厅", "上个月", "星期"],
          },
          {
            point: "Describes preparation with an accurate post-verbal duration (练习…小时 / 分钟) and companions (跟队友一起).",
            keywords: ["练习", "小时", "分钟", "队友"],
          },
          {
            point: "Recounts the event and outcome vividly using 虽然…但是… (对手 / 紧张 / 赢了 / 很好 / 第一名).",
            keywords: ["虽然", "但是", "赢", "精彩", "紧张", "很好", "第一名"],
          },
          {
            point: "Uses 会, 能, or 可以 accurately in context to describe skill, capability, or permission.",
            keywords: ["会", "能", "可以"],
          },
          {
            point: "Summarises the personal value of the CCA using 不但…而且… (fitness, friendships, or teamwork).",
            keywords: ["不但", "而且", "身体", "朋友", "难忘", "开心"],
          },
        ],
        commonError:
          "Using *一个比赛* instead of **一场比赛**, putting the duration before **练习** (*两个小时练习羽毛球* ✗), or forgetting **了** for completed past actions.",
      },
    ],
  },
];
