import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "greetings-routine-p3",
    title: "Practice Paper 3 · Extended Singapore Contexts & IGCSE Writing",
    questions: [
      {
        id: "greetings-routine-p3-q01",
        kind: "short",
        difficulty: "warmup",
        guideRef: "greetings-identity",
        question: "Translate into Mandarin (Hanzi or Pinyin): **'Good morning, teacher!'**",
        answer: {
          type: "text",
          accept: [
            "老师早上好",
            "老师早上好！",
            "老师，早上好",
            "老师，早上好！",
            "老师早",
            "老师，早",
            "Lǎoshī zǎoshang hǎo",
            "Lǎoshī, zǎoshang hǎo",
            "Lǎoshī zǎo",
          ],
          display: "老师，早上好！ (Lǎoshī, zǎoshang hǎo!)",
        },
        hints: [
          "Address the person first (老师 lǎoshī), followed by 早上好 (zǎoshang hǎo)!",
        ],
        solution: [
          "Put the addressee first: **老师，早上好！** (*Lǎoshī, zǎoshang hǎo!*).",
        ],
      },
      {
        id: "greetings-routine-p3-q02",
        kind: "short",
        difficulty: "warmup",
        guideRef: "greetings-identity",
        question: "Write the Mandarin response meaning **'No problem / It doesn't matter'** when someone says **对不起** (*sorry*):",
        answer: {
          type: "text",
          accept: [
            "没关系",
            "没关系！",
            "méi guānxi",
            "méi guānxì",
          ],
          display: "没关系 (méi guānxi)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["不客气", "bú kèqi"] },
            feedback: "不客气 replies to 谢谢 (thank you). For 对不起 (sorry), reply 没关系!",
          },
        ],
        hints: [
          "Three characters starting with 没 (méi).",
        ],
        solution: [
          "**没关系** (*méi guānxi*) is the natural polite response to **对不起**.",
        ],
      },
      {
        id: "greetings-routine-p3-q03",
        kind: "short",
        difficulty: "core",
        guideRef: "greetings-identity",
        question: "Translate into Mandarin (Hanzi or Pinyin): **'My surname is Lin.'** (Use **姓** *xìng*.)",
        answer: {
          type: "text",
          accept: [
            "我姓林",
            "我姓林。",
            "Wǒ xìng Lín",
          ],
          display: "我姓林。 (Wǒ xìng Lín.)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["我是姓林", "Wǒ shì xìng Lín"] },
            feedback: "姓 is already a verb ('to be surnamed'), so no 是 is needed: 我姓林。",
          },
        ],
        hints: [
          "姓 (xìng) works directly as a verb: Subject + 姓 + 林.",
          "Do not put 是 before 姓 — write three characters starting with 我!",
        ],
        solution: [
          "**我** (*Wǒ*) + **姓** (*xìng*, be surnamed) + **林** (*Lín*) = **我姓林。**",
        ],
      },
      {
        id: "greetings-routine-p3-q04",
        kind: "short",
        difficulty: "core",
        guideRef: "family-pets",
        question: "Complete the sentence with the right animal measure word (single Hanzi or Pinyin): **姐姐很喜欢那___小白猫。**",
        answer: {
          type: "text",
          accept: ["只", "zhī"],
          display: "只 (zhī)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["个", "gè", "口", "kǒu"] },
            feedback: "Cats and dogs take the animal classifier 只 (zhī), not 个 or 口!",
          },
        ],
        hints: [
          "Which measure word counts cats, dogs, and small birds?",
          "In Pinyin it is zhī (1st tone)!",
        ],
        solution: [
          "**那只小白猫** (*nà zhī xiǎo bái māo*, that little white cat) uses the classifier **只** (*zhī*).",
        ],
      },
      {
        id: "greetings-routine-p3-q05",
        kind: "short",
        difficulty: "core",
        guideRef: "family-pets",
        question: "Unscramble into a grammatical Mandarin sentence: **也 / 姐姐 / 八年级 / 我 / 上** (*My older sister is also in Year 8.*)",
        answer: {
          type: "text",
          accept: [
            "我姐姐也上八年级",
            "我姐姐也上八年级。",
            "Wǒ jiějie yě shàng bā niánjí",
          ],
          display: "我姐姐也上八年级。 (Wǒ jiějie yě shàng bā niánjí.)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["我姐姐上八年级也", "Wǒ jiějie shàng bā niánjí yě"] },
            feedback: "也 (also) NEVER goes at the end of a Mandarin sentence — put 也 directly BEFORE the verb 上!",
          },
        ],
        hints: [
          "Subject is 我姐姐 (my older sister).",
          "Put the adverb 也 right BEFORE the verb 上, followed by 八年级.",
        ],
        solution: [
          "**我姐姐** (Subject) + **也** (also) + **上** (attend) + **八年级** (Year 8) = **我姐姐也上八年级。**",
        ],
      },
      {
        id: "greetings-routine-p3-q06",
        kind: "short",
        difficulty: "core",
        guideRef: "clock-times",
        question: "Write **8:05 am** (early morning) in Mandarin (Hanzi or Pinyin — don't forget **零**!):",
        answer: {
          type: "text",
          accept: [
            "早上八点零五分",
            "早上八点零五",
            "上午八点零五分",
            "zǎoshang bā diǎn líng wǔ fēn",
            "shàngwǔ bā diǎn líng wǔ fēn",
          ],
          display: "早上八点零五分 (zǎoshang bā diǎn líng wǔ fēn)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["早上八点五分", "zǎoshang bā diǎn wǔ fēn"] },
            feedback: "Include 零 (líng) for ':05' on the clock: 早上八点零五分!",
          },
        ],
        hints: [
          "Put 早上 first, then 八点 (8 o'clock).",
          "For single-digit minutes (:05), say 零五分 (líng wǔ fēn).",
        ],
        solution: [
          "Big-to-small: **早上** + **八点** + **零五分** = **早上八点零五分**.",
        ],
      },
      {
        id: "greetings-routine-p3-q07",
        kind: "short",
        difficulty: "core",
        guideRef: "clock-times",
        question: "Convert **下午差一刻五点** (*xiàwǔ chà yí kè wǔ diǎn*) into 24-hour digital time **HH:MM**:",
        answer: {
          type: "text",
          accept: ["16:45", "4:45 pm", "04:45 pm"],
          display: "16:45",
        },
        traps: [
          {
            spec: { type: "text", accept: ["17:15", "5:15 pm"] },
            feedback: "差一刻五点 means a quarter (15 min) BEFORE 5:00 pm, not after!",
          },
          {
            spec: { type: "text", accept: ["04:45", "4:45"] },
            feedback: "Remember 下午 means afternoon — convert 4:45 pm into 24-hour time (16:45)!",
          },
        ],
        hints: [
          "下午五点 = 17:00 (5:00 pm).",
          "差一刻 means 15 minutes BEFORE 17:00!",
        ],
        solution: [
          "**下午五点** = 17:00; subtract **一刻** (15 minutes) → **16:45**.",
        ],
      },
      {
        id: "greetings-routine-p3-q08",
        kind: "short",
        difficulty: "warmup",
        guideRef: "daily-routine",
        question: "Translate into Mandarin (Hanzi or Pinyin): **'have Chinese class'** (4 characters, inserting **中文** inside separable **上课**):",
        answer: {
          type: "text",
          accept: [
            "上中文课",
            "shàng Zhōngwén kè",
          ],
          display: "上中文课 (shàng Zhōngwén kè)",
        },
        hints: [
          "Split 上课 open into 上 + ___ + 课 and place 中文 in the middle!",
        ],
        solution: [
          "Separable **上课** opens up around the subject: **上中文课** (*shàng Zhōngwén kè*).",
        ],
      },
      {
        id: "greetings-routine-p3-q09",
        kind: "short",
        difficulty: "core",
        guideRef: "daily-routine",
        question: "Read this Singapore school morning schedule:\n> **大卫早上六点一刻起床，六点四十分吃早饭，七点零五分坐校车去上学，七点五十分到学校。**\n\nHow many **minutes** last between David getting up (**起床**) and eating breakfast (**吃早饭**)? (Give a number.)",
        answer: {
          type: "number",
          value: 25,
        },
        hints: [
          "起床 time: 六点一刻 = 06:15.",
          "吃早饭 time: 六点四十分 = 06:40. Subtract 06:15 from 06:40!",
        ],
        solution: [
          "Gets up at **六点一刻** (06:15) and eats breakfast at **六点四十分** (06:40).",
          "40 − 15 = **25** minutes.",
        ],
      },
      {
        id: "greetings-routine-p3-q10",
        kind: "short",
        difficulty: "core",
        guideRef: "daily-routine",
        question: "Using the same passage (**七点零五分坐校车去上学，七点五十分到学校**), how many **minutes** is David's school-bus ride? (Give a number.)",
        answer: {
          type: "number",
          value: 45,
        },
        hints: [
          "Bus departure: 七点零五分 = 07:05.",
          "Arrival at school: 七点五十分 = 07:50.",
        ],
        solution: [
          "From **07:05** to **07:50** is 50 − 5 = **45** minutes.",
        ],
      },
      {
        id: "greetings-routine-p3-q11",
        kind: "short",
        difficulty: "core",
        guideRef: "greetings-identity",
        question: "Translate into Mandarin (Hanzi or Pinyin): **'Excuse me, what time is it now?'** (Use **请问** and **现在**.)",
        answer: {
          type: "text",
          accept: [
            "请问，现在几点",
            "请问，现在几点？",
            "请问现在几点",
            "请问现在几点？",
            "请问，现在几点了",
            "请问现在几点了",
            "请问，现在是几点",
            "请问现在是几点",
            "Qǐngwèn, xiànzài jǐ diǎn",
            "Qǐngwèn, xiànzài jǐ diǎn le",
            "Qǐngwèn, xiànzài shì jǐ diǎn",
          ],
          display: "请问，现在几点？ (Qǐngwèn, xiànzài jǐ diǎn?)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["请问，现在几点吗", "Qǐngwèn, xiànzài jǐ diǎn ma"] },
            feedback: "Never add 吗 when the question word 几 (jǐ) is already in the sentence!",
          },
        ],
        hints: [
          "Start with 请问 (Excuse me, may I ask), then 现在 (now) + 几点 (what time)?",
          "Remember: do NOT add 吗 because 几 is already a question word!",
        ],
        solution: [
          "**请问，现在几点？** (*Qǐngwèn, xiànzài jǐ diǎn?*).",
        ],
      },
      {
        id: "greetings-routine-p3-q12",
        kind: "short",
        difficulty: "core",
        guideRef: "introducing-yourself",
        question: "Translate into English: **放学以后，我回家做作业。**",
        answer: {
          type: "text",
          accept: [
            "After finishing school, I go home to do homework",
            "After school, I go home to do homework",
            "After school, I go home and do homework",
            "After school, I go home and do my homework",
            "After finishing school, I go home to do my homework",
            "After finishing school, I go home and do homework",
            "After finishing school, I go home and do my homework",
            "After school I go home to do my homework",
            "After school finishes, I return home to do homework",
            "After school finishes, I go home to do homework",
            "After school finishes, I go home to do my homework",
          ],
          display: "After finishing school, I go home to do homework.",
        },
        hints: [
          "放学以后 = after finishing school / after school.",
          "回家 = go home; 做作业 = do homework.",
        ],
        solution: [
          "**放学以后** (after school finishes) + **我回家做作业** (I go home to do homework).",
        ],
      },
      {
        id: "greetings-routine-p3-q13",
        kind: "written",
        difficulty: "core",
        guideRef: "clock-times",
        marks: 4,
        question:
          "**IGCSE 0547 Short Timetable Task:**\nLook at Xiaoming's Monday notes and write **4 full Mandarin sentences** describing his day in **Subject + Time + Action** order:\n- **06:30** — get up\n- **08:15** — have Chinese class (**上中文课**)\n- **12:30** — eat lunch (**吃午饭**)\n- **21:45** — go to bed",
        hints: [
          "Include the right time-of-day word (早上, 上午, 中午, 晚上) BEFORE each clock time!",
          "Use 半 for :30, 一刻 for :15, and 三刻 (or 四十五分) for :45.",
        ],
        modelAnswer:
          "1. 小明早上六点半起床。\n2. 他上午八点一刻上中文课。\n3. 他中午十二点半吃午饭。\n4. 他晚上九点三刻睡觉。",
        markScheme: [
          { point: "Writes 06:30 wake-up accurately (早上六点半起床).", keywords: ["早上", "六点半", "起床"] },
          { point: "Writes 08:15 Chinese lesson accurately (上午八点一刻/十五分上中文课).", keywords: ["八点", "中文课"] },
          { point: "Writes 12:30 lunch accurately (中午十二点半吃午饭/吃午餐).", keywords: ["中午", "十二点半", "吃午饭", "吃午餐"] },
          { point: "Writes 21:45 bedtime accurately (晚上九点三刻/四十五分睡觉).", keywords: ["晚上", "九点", "睡觉"] },
        ],
        commonError: "Writing *在早上六点半* or forgetting 吃 before 午饭.",
      },
      {
        id: "greetings-routine-p3-q14",
        kind: "written",
        difficulty: "challenge",
        guideRef: "introducing-yourself",
        marks: 5,
        question:
          "**IGCSE 0547 Speech Script (~110–150 Chinese characters) — Welcome Speech to Visiting Beijing Students:**\nA group of Year 8 students from Beijing is visiting your school in Singapore! Write a short welcome speech introducing yourself, your family, and a typical Singapore school day. Include:\n- A polite greeting to teachers and classmates (**老师们、同学们**), plus your name and age;\n- Your nationality and where your family lives in Singapore;\n- Your family members and pets;\n- Your school-day routine (when lessons start, when school finishes, and what you do after school);\n- A warm welcome to Singapore (**欢迎你们来新加坡！**).",
        hints: [
          "Open with 老师们、同学们，大家好！ to sound like a genuine assembly speaker.",
          "Link clauses smoothly with 可是, 还, 先…然后…, and 放学以后.",
        ],
        modelAnswer:
          "老师们、同学们，大家好！我姓林，叫林天乐，今年十三岁。我是新加坡人，跟家人一起住在东海岸公园附近，今年上八年级。我家有五口人：爸爸、妈妈、姐姐、弟弟和我，我们还养了一只小狗。在新加坡，我每天早上六点半起床，上午八点开始上课，下午三点半放学。放学以后，我常常回家做作业，晚上七点跟家人一起吃晚饭。欢迎你们来新加坡，认识大家我很高兴！",
        markScheme: [
          { point: "Greets teachers/students politely and gives name and age (no 是 before 岁).", keywords: ["大家好", "叫", "岁"] },
          { point: "States nationality and Singapore home + Year 8 grade.", keywords: ["新加坡", "住", "八年级"] },
          { point: "Introduces family headcount/members (口人) and pets (养/只).", keywords: ["口人", "爸爸", "妈妈", "养", "只"] },
          { point: "Describes school timetable in STPV order with at least two times + after-school detail.", keywords: ["点", "上课", "放学", "以后", "做作业"] },
          { point: "Ends with a warm welcome to Singapore and natural connectors.", keywords: ["欢迎", "高兴"] },
        ],
        commonError: "Repeating 我 at the start of every single clause instead of grouping clauses smoothly with commas.",
      },
    ],
  },
  {
    id: "greetings-routine-p4",
    title: "Practice Paper 4 · Structured Writing, Grammar Repair & IGCSE Mastery",
    questions: [
      {
        id: "greetings-routine-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "greetings-identity",
        marks: 3,
        question:
          "**Polite Corridor Dialogue (3 marks):**\nYou bump into your Chinese teacher, Teacher Chen (**陈老师**), outside the school library at 8:00 am. She says: **“你好！你叫什么名字？今年几岁？”**\nWrite a polite reply in Mandarin (Hanzi or tone-marked Pinyin) that:\n1. Greets Teacher Chen respectfully using her surname and title;\n2. States your surname (**姓**) and full name (**叫**) — use **林小宇** (*Lín Xiǎoyǔ*) or your own name;\n3. States that you are 13 years old this year without inserting **是**.",
        hints: [
          "Put the surname BEFORE the title (陈老师) and choose polite 您好 or 早上好.",
          "Remember the pattern 我姓…，叫…，今年十三岁。 — NEVER write *我是十三岁*!",
        ],
        modelAnswer:
          "陈老师，您好！（或：陈老师，早上好！）我姓林，叫林小宇，今年十三岁。\n(*Chén lǎoshī, nín hǎo! Wǒ xìng Lín, jiào Lín Xiǎoyǔ, jīnnián shísān suì.*)",
        markScheme: [
          {
            point: "Greets Teacher Chen respectfully with surname before title (陈老师，您好 / 陈老师，早上好).",
            keywords: ["陈老师", "您好", "早上好", "chén lǎoshī", "nín hǎo", "zǎoshang hǎo"],
          },
          {
            point: "States surname and/or full name accurately using 姓 and/or 叫 (我姓林，叫林小宇).",
            keywords: ["姓", "叫", "xìng", "jiào"],
          },
          {
            point: "States age accurately with 今年 and 岁 and NO 是 before age (今年十三岁).",
            keywords: ["十三岁", "岁", "shísān suì", "suì"],
          },
        ],
        commonError: "Writing *老师陈，你好* (reversing surname and title / using casual 你 with a teacher) or inserting 是 before age (*今年是十三岁*).",
      },
      {
        id: "greetings-routine-p4-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "greetings-identity",
        marks: 3,
        question:
          "**Grammar Doctor — Identity & Questions (3 marks):**\nEach Year 8 sentence below contains **ONE** classic Mandarin error. Rewrite **all three** sentences accurately in Mandarin AND briefly state the rule you fixed:\n1. ***你叫什么名字吗？*** (*What is your name?*)\n2. ***你是那国人？*** (*What nationality are you?*)\n3. ***认识你我是很高兴。*** (*Pleased to meet you.*)",
        hints: [
          "Check sentence 1 for the 吗-ban on wh-questions, and check sentence 2 for the missing mouth radical 口 on 哪!",
          "In sentence 3, remember that adjectives like 高兴 link to the subject with 很, never with the noun-copula 是!",
        ],
        modelAnswer:
          "1. **你叫什么名字？** (*Nǐ jiào shénme míngzi?*) — Remove **吗** because **什么** already makes it an in-situ wh-question.\n2. **你是哪国人？** (*Nǐ shì nǎ guó rén?*) — Change **那** (*nà*, that) to **哪** (*nǎ*, which — with the mouth radical **口**).\n3. **认识你我很高兴。** (*Rènshi nǐ wǒ hěn gāoxìng.*) — Delete **是** because Mandarin links adjectives directly with **很**, never **是**.",
        markScheme: [
          {
            point: "Deletes 吗 from sentence 1 (你叫什么名字？) because 什么 already forms the question.",
            keywords: ["你叫什么名字", "吗", "shénme", "wh"],
          },
          {
            point: "Replaces 那 (that) with 哪 (which, with mouth radical 口) in sentence 2 (你是哪国人？).",
            keywords: ["你是哪国人", "哪", "nǎ", "mouth", "口"],
          },
          {
            point: "Deletes 是 before the adjective 很高兴 in sentence 3 (认识你我很高兴。).",
            keywords: ["认识你我很高兴", "很高兴", "hěn gāoxìng", "adjective"],
          },
        ],
        commonError: "Fixing the character without stating why, or accidentally keeping 吗 on 你叫什么名字？ while removing 什么.",
      },
      {
        id: "greetings-routine-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "family-pets",
        marks: 4,
        question:
          "**Family Photo Profile (4 marks):**\nUse these notes about Maya (**玛雅** *Mǎyǎ*) to write **3–4 complete Mandarin sentences** introducing her family and pets:\n- Total household size: **5 people** (Dad, Mum, 1 older brother, 1 younger sister, and Maya)\n- Older brother: 15 years old, in Year 10 (**十年级**)\n- No younger brother (**没有**)\n- Family pets: **2 cats** and **1 puppy**",
        hints: [
          "Use 口人 for total family size, 、 (dùnhào) between listed members, and remember to include 和我 (or 和玛雅) so all 5 people are counted!",
          "Use 养 (yǎng) + 只 (zhī) for the pets, 两 (not 二) for 'two cats', and 没有 (never *不有*) for 'no younger brother'.",
        ],
        modelAnswer:
          "玛雅家有五口人：爸爸、妈妈、哥哥、妹妹和玛雅。她哥哥今年十五岁，上十年级。她没有弟弟。她家还养了两只猫和一只小狗。\n(*Mǎyǎ jiā yǒu wǔ kǒu rén: bàba, māma, gēge, mèimei hé Mǎyǎ. Tā gēge jīnnián shíwǔ suì, shàng shí niánjí. Tā méiyǒu dìdi. Tā jiā hái yǎng le liǎng zhī māo hé yì zhī xiǎogǒu.*)",
        markScheme: [
          {
            point: "States household size accurately with 五口人 and lists all 5 members using 、 and 和玛雅 / 和我.",
            keywords: ["五口人", "爸爸", "妈妈", "wǔ kǒu rén", "口人"],
          },
          {
            point: "States older brother's age (十五岁, no 是) and grade (上十年级) accurately.",
            keywords: ["哥哥", "十五岁", "十年级", "gēge", "shíwǔ"],
          },
          {
            point: "Negates having a younger brother using 没有 (never *不有*).",
            keywords: ["没有", "弟弟", "méiyǒu", "dìdi"],
          },
          {
            point: "States both pets accurately using 养 (or 有), 两, and animal classifier 只 (两只猫和一只小狗).",
            keywords: ["两只猫", "一只", "养", "只", "zhī"],
          },
        ],
        commonError: "Writing *她没有弟弟，和她家养了二只猫* — falling into both the 和 clause-linking trap and the *二只* classifier trap (or writing 他 instead of 她 for Maya).",
      },
      {
        id: "greetings-routine-p4-q04",
        kind: "written",
        difficulty: "challenge",
        guideRef: "family-pets",
        marks: 4,
        question:
          "**Explain the Family Grammar Rules (4 marks):**\nA Year 7 buddy is unsure which Mandarin phrasing is correct in each pair below. For **all four** pairs, choose the accurate form AND explain the grammar rule clearly in 1 sentence:\n1. ***我家有四个人*** vs **我家有四口人** (stating total household size)\n2. ***我不有妹妹*** vs **我没有妹妹**\n3. ***我有一个姐姐，和她十四岁*** vs **我有一个姐姐，她十四岁**\n4. ***我家养了二只猫*** vs **我家养了两只猫**",
        hints: [
          "Check classifiers (口 for household headcount vs 个 for individual people), negation of 有 (没 vs 不), and what 和 is allowed to connect.",
          "For pair 4, remember the rule for standalone '2' directly before a classifier!",
        ],
        modelAnswer:
          "1. **我家有四口人** — Mandarin uses the classifier **口** (*kǒu*, literally 'mouths to feed') to count total members of a household.\n2. **我没有妹妹** — The verb **有** (*yǒu*) is ALWAYS negated with **没** (**没有**), never with **不** (***不有*** is ungrammatical).\n3. **我有一个姐姐，她十四岁** — **和** (*hé*) only joins nouns or pronouns (e.g. **爸爸和妈妈**), NEVER two full verb/predicate clauses; use a comma instead.\n4. **我家养了两只猫** — Standalone 2 directly before a measure word/classifier (**只, 个, 点**) always uses **两** (*liǎng*), not **二** (*èr*).",
        markScheme: [
          {
            point: "Selects 我家有四口人 and explains that 口 counts total household/family members ('mouths').",
            keywords: ["四口人", "口", "household", "family", "mouth"],
          },
          {
            point: "Selects 我没有妹妹 and explains that 有 always negates with 没 (没有), never 不.",
            keywords: ["没有", "没", "méiyǒu", "never"],
          },
          {
            point: "Selects 我有一个姐姐，她十四岁 and explains that 和 joins nouns/pronouns only, never clauses.",
            keywords: ["她十四岁", "noun", "clause", "和", "hé"],
          },
          {
            point: "Selects 我家养了两只猫 and explains that standalone 2 before a classifier uses 两, not 二.",
            keywords: ["两只猫", "两", "classifier", "measure", "liǎng"],
          },
        ],
        commonError: "Choosing the right sentence without explaining *why* the alternative breaks a Mandarin rule, or saying '和 means and so it can join sentences too'.",
      },
      {
        id: "greetings-routine-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "clock-times",
        marks: 4,
        question:
          "**MRT & School Clock Conversions (4 marks):**\nConvert all **four** 24-hour digital times into natural Mandarin characters (remember big-to-small order with **早上 / 上午 / 下午 / 晚上**):\n1. **06:05** (include **零**)\n2. **10:15** (use **刻**)\n3. **14:30** (use **两** and **半**)\n4. **19:50** (use **差** — 'ten to eight')",
        hints: [
          "Put the time-of-day label FIRST: 06:05 = 早上, 10:15 = 上午, 14:30 = 下午, 19:50 = 晚上.",
          "For 14:30, 2:00 is always 两点 (never *二点*); for 19:50, count 10 minutes short of the UPCOMING hour (八点)!",
        ],
        modelAnswer:
          "1. **早上六点零五分** (*zǎoshang liù diǎn líng wǔ fēn*)\n2. **上午十点一刻** (*shàngwǔ shí diǎn yí kè*)\n3. **下午两点半** (*xiàwǔ liǎng diǎn bàn*)\n4. **晚上差十分八点** (*wǎnshang chà shí fēn bā diǎn*)",
        markScheme: [
          {
            point: "Writes 06:05 accurately with 早上 and placeholder 零 (早上六点零五分).",
            keywords: ["早上", "六点零五分", "六点零五", "líng wǔ"],
          },
          {
            point: "Writes 10:15 accurately with 上午 and 一刻 (上午十点一刻).",
            keywords: ["上午", "十点一刻", "一刻", "shàngwǔ", "yí kè"],
          },
          {
            point: "Writes 14:30 accurately with 下午, 两点 (not 二点), and 半 (下午两点半).",
            keywords: ["下午", "两点半", "两点", "liǎng diǎn bàn"],
          },
          {
            point: "Writes 19:50 accurately with 晚上 and 差十分八点 (counting to the upcoming hour 8).",
            keywords: ["晚上", "差十分八点", "差", "chà shí fēn bā diǎn"],
          },
        ],
        commonError: "Writing *晚上差十分七点* (subtracting from 7 instead of upcoming 8 = 18:50!), *下午二点半*, or omitting 零 in 六点零五分.",
      },
      {
        id: "greetings-routine-p4-q06",
        kind: "written",
        difficulty: "challenge",
        guideRef: "clock-times",
        marks: 4,
        question:
          "**Singapore Saturday MRT & Breakfast Timeline (4 marks):**\nRead Lily's Saturday morning plan carefully:\n> **莉莉早上七点三刻坐地铁从金文泰去乌节路，地铁要坐二十分钟。她在乌节路跟姐姐一起吃早饭，吃早饭用了四十分钟。吃完以后，她上午十点半跟朋友见面。**\n\nShow your steps clearly:\n1. At what time does Lily arrive at Orchard Road (**乌节路**)? Give BOTH 24-hour **HH:MM** and **Mandarin characters** (using **零**). *(2 marks)*\n2. At what time does she finish breakfast? *(1 mark)*\n3. How many **minutes** of free time does she have between finishing breakfast and meeting her friend at **上午十点半**? *(1 mark)*",
        hints: [
          "Convert 七点三刻 first: 三刻 = 3 × 15 = 45 minutes, so Lily boards the MRT at 07:45.",
          "Add 20 minutes for the MRT ride, then add 40 minutes for breakfast, then count the total minutes up to 10:30!",
        ],
        modelAnswer:
          "1. **07:45** (**早上七点三刻**) + 20 minutes = **08:05** → **早上八点零五分** (*zǎoshang bā diǎn líng wǔ fēn*).\n2. **08:05** + 40 minutes = **08:45** (**早上八点三刻** / **早上八点四十五分** / **早上差一刻九点**).\n3. From **08:45** to **10:30** (**上午十点半**) is 1 hour 45 minutes = **105 minutes**.",
        markScheme: [
          {
            point: "Converts 七点三刻 (07:45) and adds 20 minutes accurately to get 08:05.",
            keywords: ["08:05", "8:05", "07:45", "7:45"],
          },
          {
            point: "Writes 08:05 in accurate Mandarin including 零 (早上八点零五分 / 上午八点零五分).",
            keywords: ["八点零五分", "八点零五", "bā diǎn líng wǔ"],
          },
          {
            point: "Adds 40 minutes for breakfast to find 08:45 (早上八点三刻 / 八点四十五分 / 差一刻九点).",
            keywords: ["08:45", "8:45", "八点三刻", "八点四十五", "差一刻九点"],
          },
          {
            point: "Calculates the free gap from 08:45 to 10:30 as 105 minutes (1 hour 45 minutes).",
            keywords: ["105", "1 hour 45", "one hour 45", "105 minutes"],
          },
        ],
        commonError: "Misreading 七点三刻 as 07:30 instead of 07:45, or forgetting to convert 1 hour 45 minutes into 105 minutes when the question asks for minutes.",
      },
      {
        id: "greetings-routine-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "daily-routine",
        marks: 4,
        question:
          "**STPV Daily-Routine Translations (4 marks):**\nTranslate these **four** sentences into natural Mandarin following **Subject + Time (Big → Small) + (Place) + Verb** order:\n1. Every morning at 6:30, I get up, first brush my teeth and wash my face, then eat breakfast.\n2. We have Chinese class at 9:15 am.\n3. After finishing school, my younger brother goes home at 4:00 pm.\n4. My older sister does homework at home at 5:30 pm.",
        hints: [
          "Never place 在 before a clock time — save 在 ONLY for places (在家)! Use 先…然后… in sentence 1 and 放学以后 in sentence 3.",
          "Remember separable 上中文课 ('have Chinese class'), clean 回家 (no *去* or *在*), and keeping 吃 before 早饭!",
        ],
        modelAnswer:
          "1. **我每天早上六点半起床，先刷牙洗脸，然后吃早饭。** (*Wǒ měitiān zǎoshang liù diǎn bàn qǐchuáng, xiān shuā yá xǐ liǎn, ránhòu chī zǎofàn.*)\n2. **我们上午九点一刻上中文课。** (*Wǒmen shàngwǔ jiǔ diǎn yí kè shàng Zhōngwén kè.*)\n3. **放学以后，我弟弟下午四点回家。** (*Fàngxué yǐhòu, wǒ dìdi xiàwǔ sì diǎn huí jiā.*)\n4. **我姐姐下午五点半在家做作业。** (*Wǒ jiějie xiàwǔ wǔ diǎn bàn zài jiā zuò zuòyè.*)",
        markScheme: [
          {
            point: "Translates sentence 1 in STPV order with 先…然后…, 刷牙洗脸, and 吃早饭 (no 在 before time).",
            keywords: ["六点半", "起床", "先", "然后", "吃早饭"],
          },
          {
            point: "Translates sentence 2 with 上午九点一刻 (or 九点十五分) and separable 上中文课.",
            keywords: ["上午", "九点一刻", "九点十五", "上中文课"],
          },
          {
            point: "Translates sentence 3 placing 以后 AFTER 放学 (放学以后) and using clean 回家.",
            keywords: ["放学以后", "弟弟", "四点", "回家"],
          },
          {
            point: "Translates sentence 4 placing Time BEFORE Place (下午五点半在家) and 做作业/写作业.",
            keywords: ["姐姐", "五点半", "在家", "做作业", "写作业"],
          },
        ],
        commonError: "Writing *以后放学* (English word order), *去回家 / 回在家*, or swapping Place before Time (*在家下午五点半*).",
      },
      {
        id: "greetings-routine-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "daily-routine",
        marks: 4,
        question:
          "**Comparing Two Singapore School Timetables (4 marks):**\nRead David's and Anna's routines carefully:\n> **大卫每天早上六点半起床，七点吃早饭，下午三点半放学，晚上九点半睡觉。**\n> **安娜每天早上六点一刻起床，六点四十五分吃早饭，下午四点放学，晚上九点睡觉。**\n\nWrite **4 complete Mandarin sentences** reporting their schedules:\n1. State who gets up earlier and at what exact time.\n2. State when David eats breakfast and when he finishes school.\n3. State when Anna finishes school and that she goes home after finishing school (**放学以后**).\n4. State both students' bedtimes using **晚上** and **睡觉**.",
        hints: [
          "Compare 六点半 (06:30) and 六点一刻 (06:15) to identify who wakes up earlier!",
          "Keep every time phrase BEFORE its action verb, and omit repeated subjects across comma-linked clauses.",
        ],
        modelAnswer:
          "1. **安娜起床更早，她每天早上六点一刻起床。**（或：**安娜早上六点一刻起床，比大卫早。**）\n2. **大卫早上七点吃早饭，下午三点半放学。**\n3. **安娜下午四点放学，放学以后回家。**\n4. **大卫晚上九点半睡觉，安娜晚上九点睡觉。**",
        markScheme: [
          {
            point: "Identifies Anna (安娜) as getting up earlier at 早上六点一刻 (06:15).",
            keywords: ["安娜", "六点一刻", "起床", "anna"],
          },
          {
            point: "Accurately states David's breakfast (早上七点吃早饭) and school finish time (下午三点半放学).",
            keywords: ["大卫", "七点", "吃早饭", "三点半", "放学"],
          },
          {
            point: "Accurately states Anna's finish time (下午四点放学) and links going home with 放学以后 + 回家.",
            keywords: ["四点", "放学以后", "回家", "fàngxué yǐhòu"],
          },
          {
            point: "Accurately reports both bedtimes in STPV order (大卫晚上九点半睡觉，安娜晚上九点睡觉).",
            keywords: ["晚上", "九点半", "九点", "睡觉"],
          },
        ],
        commonError: "Confusing 六点一刻 (6:15) with 六点三刻 (6:45) and choosing David as waking up earlier, or dropping 吃 before 早饭.",
      },
      {
        id: "greetings-routine-p4-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "introducing-yourself",
        marks: 4,
        question:
          "**De-Chop the Self-Introduction (Style Upgrade, 4 marks):**\nRead this choppy beginner draft that repeats **我** in every sentence:\n> *我叫陈杰。我今年十二岁。我是英国人。我住在新加坡。我家有四口人：爸爸、妈妈、弟弟和我。我家养了一只猫。我下午三点半放学。我下午四点回家。*\n\nRewrite it into **one smooth, flowing Year 8 paragraph** that:\n1. Combines the opening name and age clauses without repeating **我**;\n2. Links British nationality and living in Singapore with **可是** (or **但是**);\n3. Adds the pet smoothly with **还** (*hái*, also / in addition);\n4. Merges the two afternoon clauses cleanly with **放学以后** (or one shared **下午** without repeating **我下午**).",
        hints: [
          "Establish 我 once at the beginning (我叫陈杰，今年十二岁…), then put 可是 between 英国人 and 住在新加坡.",
          "Remember adverb placement for 还 (我家还养了一只猫) and post-verb placement for 以后 (放学以后)!",
        ],
        modelAnswer:
          "我叫陈杰，今年十二岁。我是英国人，可是现在住在新加坡。我家有四口人：爸爸、妈妈、弟弟和我，我们还养了一只猫。我每天下午三点半放学，放学以后四点回家。（或：下午三点半放学以后，我四点回家。）",
        markScheme: [
          {
            point: "Combines opening identity clauses with a comma and drops redundant 我 (我叫陈杰，今年十二岁).",
            keywords: ["陈杰", "十二岁", "，"],
          },
          {
            point: "Connects British nationality and living in Singapore smoothly using 可是 or 但是.",
            keywords: ["英国人", "可是", "但是", "新加坡"],
          },
          {
            point: "Places 还 immediately before the verb 养 to link the pet detail (我们还养了一只猫 / 我家还养了一只猫).",
            keywords: ["还", "养", "一只猫", "hái"],
          },
          {
            point: "Merges the afternoon finish-school and go-home clauses cleanly using 放学以后 or one shared 下午.",
            keywords: ["三点半", "放学", "四点", "回家"],
          },
        ],
        commonError: "Connecting clauses with 和 (*…，和我住在新加坡* or *…，和我四点回家*) or placing 还 at the very end of the sentence.",
      },
      {
        id: "greetings-routine-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "introducing-yourself",
        marks: 5,
        question:
          "**IGCSE 0547 Penpal Profile Card (~110–140 Chinese characters, 5 marks):**\nYou are joining a Year 8 penpal exchange connecting students in Singapore with a partner school in Chengdu (**成都**). Write your self-introduction profile card covering **all five** bullets using natural connectors (**可是 / 还 / 先…然后… / …以后**):\n- A friendly greeting, your surname (**姓**), full name (**叫**), age, and Year 8;\n- Your nationality and where you live in Singapore;\n- Your family headcount (**口人**), family members (**、/和**), and pets (**养/只** or **没有**);\n- Both your morning and evening routine with at least **3 clock times** (including at least one **半** or **刻**);\n- A polite sign-off (**认识你们我很高兴**) plus a bounce-back question using **呢** (*ne*).",
        hints: [
          "Follow the 5-part blueprint: Greeting & Name → Profile → Family & Pets → STPV Routine → Sign-off + 你呢？",
          "Double-check your final draft against all 5 bullets and scan for zero-tolerance traps: no 是 before 岁/高兴, no *不有*, no 在 before times, and include 和我 in your family list!",
        ],
        modelAnswer:
          "大家好！我姓王，叫王安娜，今年十三岁，上八年级。我是英国人，可是现在跟家人一起住在新加坡。我家有四口人：爸爸、妈妈、弟弟和我，我们还养了一只可爱的小白猫。我每天早上六点半起床，先刷牙洗脸，然后七点吃早饭，七点一刻坐校车去上学。放学以后，我在家做作业，晚上七点跟爸爸妈妈一起吃晚饭，九点半睡觉。认识你们我很高兴！你们呢？",
        markScheme: [
          {
            point: "Greets peers and gives surname (姓), full name (叫), age (no 是 before 岁), and Year 8 (上八年级).",
            keywords: ["姓", "叫", "岁", "八年级"],
          },
          {
            point: "States nationality and living in Singapore (住在新加坡), ideally linked with 可是 or 但是.",
            keywords: ["新加坡", "住", "可是", "但是"],
          },
          {
            point: "Gives household headcount (口人), lists all members including 和我, and mentions pets (养/只 or 没有).",
            keywords: ["口人", "和我", "养", "只", "没有"],
          },
          {
            point: "Describes morning and evening routine in STPV order with 3+ clock times including 半 or 刻 and sequence connectors.",
            keywords: ["起床", "睡觉", "半", "刻", "点"],
          },
          {
            point: "Closes warmly with 认识…很高兴 and a conversational bounce-back question using 呢 (你呢？/你们呢？).",
            keywords: ["认识", "高兴", "呢"],
          },
        ],
        commonError: "Forgetting either the evening routine, the bounce-back question with 呢, or 和我 at the end of the family list — any missed bullet caps Communication marks.",
      },
    ],
  },
];
