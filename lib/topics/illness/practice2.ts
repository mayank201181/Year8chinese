import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "illness-p3",
    title: "Practice Paper 3 · Clinic Comprehensions & IGCSE Writing",
    questions: [
      {
        id: "illness-p3-q01",
        kind: "short",
        difficulty: "warmup",
        guideRef: "body-parts",
        question: "Write the Mandarin word for **tooth / teeth** (either the 1-character or 2-character form).",
        answer: {
          type: "text",
          accept: ["牙", "牙齿", "yá", "yáchǐ"],
          display: "牙齿 (yáchǐ) / 牙 (yá)",
        },
        hints: ["Appears in 刷牙 (brush teeth) and 牙疼 (toothache)."],
        solution: ["**牙齿** (*yáchǐ*) or **牙** (*yá*) = tooth / teeth."],
      },
      {
        id: "illness-p3-q02",
        kind: "short",
        difficulty: "warmup",
        guideRef: "symptoms-illness",
        question: "Write the two-character Mandarin verb meaning **to cough**.",
        answer: {
          type: "text",
          accept: ["咳嗽", "késou"],
          display: "咳嗽 (késou)",
        },
        hints: ["Both characters start with the 口 (mouth) radical; Pinyin is késou."],
        solution: ["**咳嗽** (*késou*) = to cough."],
      },
      {
        id: "illness-p3-q03",
        kind: "short",
        difficulty: "core",
        guideRef: "body-parts",
        question: "Translate into Mandarin: **both legs** / **two legs** (remember **两** vs **二** and the classifier for legs!).",
        answer: {
          type: "text",
          accept: ["两条腿", "liǎng tiáo tuǐ"],
          display: "两条腿 (liǎng tiáo tuǐ)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["二条腿", "èr tiáo tuǐ"] },
            feedback: "Before a measure word, always use 两 (liǎng), NEVER 二: 两条腿!",
          },
          {
            spec: { type: "text", accept: ["两个腿", "liǎng gè tuǐ"] },
            feedback: "Legs are long and slender, so use the classifier 条 (tiáo) rather than 个: 两条腿!",
          },
        ],
        hints: [
          "Use 两 (liǎng) before measure words.",
          "Classifier for long limbs/trousers is 条 (tiáo).",
        ],
        solution: ["**两** + **条** + **腿** → **两条腿** (*liǎng tiáo tuǐ*)."],
      },
      {
        id: "illness-p3-q04",
        kind: "short",
        difficulty: "core",
        guideRef: "symptoms-illness",
        question: "Translate into Mandarin: **I caught a cold today.** (Put time **今天** in the right place!)",
        answer: {
          type: "text",
          accept: ["我今天感冒了", "今天我感冒了", "Wǒ jīntiān gǎnmào le", "Jīntiān wǒ gǎnmào le"],
          display: "我今天感冒了。 (Wǒ jīntiān gǎnmào le.)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["我今天有感冒", "今天我有感冒"] },
            feedback: "Drop 有! 感冒 acts directly as a verb: 我今天感冒了.",
          },
        ],
        hints: [
          "Put 今天 before the verb (never at the end of the sentence!).",
          "Add 了 after 感冒 to show the new state of catching a cold.",
        ],
        solution: ["**我今天** + **感冒了** → **我今天感冒了。**"],
      },
      {
        id: "illness-p3-q05",
        kind: "short",
        difficulty: "core",
        guideRef: "at-the-clinic",
        question: "Write the two-character Mandarin verb meaning **to have (or give) an injection**.",
        answer: {
          type: "text",
          accept: ["打针", "dǎzhēn", "dǎ zhēn"],
          display: "打针 (dǎzhēn)",
        },
        hints: [
          "Uses action verb 打 + 针 (zhēn, needle with metal 钅 radical).",
          "Little children are often scared of this at the clinic!",
        ],
        solution: ["**打针** (*dǎzhēn*) = to have/give an injection."],
      },
      {
        id: "illness-p3-q06",
        kind: "short",
        difficulty: "core",
        guideRef: "at-the-clinic",
        question: "Translate into English: **请饭前吃药，一次一片。**",
        answer: {
          type: "text",
          accept: [
            "please take the medicine before meals one tablet each time",
            "please take medicine before meals one tablet each time",
            "please take the medicine before meals, one tablet at a time",
            "please take medicine before meals, one tablet at a time",
            "please take medicine before meals, one pill at a time",
            "please take the medicine before meals, one pill at a time",
            "please take medicine before meals, one tablet per dose",
            "please take the medicine before meals, one tablet per dose",
            "take the medicine before meals please, one tablet per dose",
          ],
          display: "Please take the medicine before meals, one tablet each time.",
        },
        hints: [
          "饭前 = before meals (contrast with 饭后 = after meals).",
          "一次一片 = one tablet each time.",
        ],
        solution: [
          "**请饭前吃药** (Please take the medicine before meals), **一次一片** (one tablet each time).",
        ],
      },
      {
        id: "illness-p3-q07",
        kind: "short",
        difficulty: "core",
        guideRef: "modal-advice",
        question: "Unscramble into a natural Mandarin health-habit sentence:\n**糖 / 我们 / 吃 / 应该 / 少 / 。**",
        answer: {
          type: "text",
          accept: ["我们应该少吃糖", "Wǒmen yīnggāi shǎo chī táng"],
          display: "我们应该少吃糖。 (Wǒmen yīnggāi shǎo chī táng.)",
        },
        hints: [
          "Subject + Modal: 我们应该...",
          "Pre-verbal 少 ('less/fewer') goes right in front of 吃!",
        ],
        solution: ["**我们应该** + **少吃糖** → **我们应该少吃糖。**"],
      },
      {
        id: "illness-p3-q08",
        kind: "short",
        difficulty: "core",
        guideRef: "modal-advice",
        question: "How do you negate **你得打针** ('You have to have an injection') to say **'You don't need to have an injection'**? (Use **不用**.)",
        answer: {
          type: "text",
          accept: ["你不用打针", "您不用打针", "Nǐ búyòng dǎzhēn", "Nǐ bùyòng dǎzhēn"],
          display: "你不用打针。 (Nǐ búyòng dǎzhēn.)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["你不得打针", "nǐ bùdé dǎzhēn"] },
            feedback: "Never negate modal 得 (děi) as *不得*! Use 不用 (búyòng, 'no need to'): 你不用打针.",
          },
        ],
        hints: [
          "Replace 得 (děi) directly with 不用 (búyòng).",
          "Keep 打针 at the end!",
        ],
        solution: [
          "Negative of **得** (*děi*) is **不用**: **你不用打针。**",
        ],
      },
      {
        id: "illness-p3-q09",
        kind: "short",
        difficulty: "core",
        guideRef: "at-the-clinic",
        question: "Read: **姐姐每天早上八点、中午一点和晚上七点都要吃药，每次吃三片。** How many tablets does older sister take in **one day**? (Type a number.)",
        answer: {
          type: "number",
          value: 9,
          display: "9 (九片)",
        },
        hints: [
          "Count how many times per day she takes medicine: 早上八点 (8am), 中午一点 (1pm), 晚上七点 (7pm) = 3 times!",
          "Multiply 3 times × 每次吃三片 (3 tablets each time).",
        ],
        solution: [
          "8 a.m., 1 p.m., and 7 p.m. = **3 doses** per day.",
          "Each dose is **三片** (3 tablets) → 3 × 3 = 9 tablets per day.",
        ],
      },
      {
        id: "illness-p3-q10",
        kind: "short",
        difficulty: "core",
        guideRef: "symptoms-illness",
        question: "Write the single-character Mandarin adjective meaning **sleepy / drowsy** (hint: a tree **木** enclosed inside **囗**!).",
        answer: {
          type: "text",
          accept: ["困", "很困", "kùn", "hěn kùn"],
          display: "困 (kùn)",
        },
        hints: [
          "Cold tablets often make you feel this way: 觉得很 ___.",
          "Single character 困 (kùn), or 很困.",
        ],
        solution: ["**困** (*kùn*) = sleepy / drowsy."],
      },
      {
        id: "illness-p3-q11",
        kind: "short",
        difficulty: "core",
        guideRef: "sick-leave-note",
        question: "Translate into Mandarin: **Dr Chen** (using surname **陈** *Chén* and **医生** in the right order!).",
        answer: {
          type: "text",
          accept: ["陈医生", "Chén yīshēng"],
          display: "陈医生 (Chén yīshēng)",
        },
        traps: [
          {
            spec: { type: "text", accept: ["医生陈", "yīshēng chén"] },
            feedback: "In Mandarin, surname ALWAYS comes before title: 陈医生, never *医生陈*!",
          },
        ],
        hints: [
          "Put surname 陈 first, followed by title 医生.",
          "Just like 王老师!",
        ],
        solution: ["Surname **陈** + title **医生** → **陈医生** (*Chén yīshēng*)."],
      },
      {
        id: "illness-p3-q12",
        kind: "short",
        difficulty: "core",
        guideRef: "sick-leave-note",
        question: "Unscramble into a causal sick-leave clause:\n**发烧了 / 因为 / 我 / 所以 / 上学 / 不能 / ， / 。**",
        answer: {
          type: "text",
          accept: [
            "因为我发烧了，所以不能上学",
            "因为我发烧了所以不能上学",
            "因为发烧了，所以我不能上学",
            "因为发烧了所以我不能上学",
            "我因为发烧了，所以不能上学",
            "因为我发烧了，所以我不能上学",
            "Yīnwèi wǒ fāshāo le, suǒyǐ bù néng shàngxué",
            "Yīnwèi fāshāo le, suǒyǐ wǒ bù néng shàngxué",
            "Wǒ yīnwèi fāshāo le, suǒyǐ bù néng shàngxué",
          ],
          display: "因为我发烧了，所以不能上学。",
        },
        hints: [
          "First half: 因为我发烧了 ('Because I have a fever').",
          "Second half: 所以不能上学 ('therefore I cannot go to school').",
        ],
        solution: [
          "**因为我发烧了，所以不能上学。**",
        ],
      },
      {
        id: "illness-p3-q13",
        kind: "written",
        difficulty: "core",
        guideRef: "modal-advice",
        marks: 5,
        question:
          "**School Health Poster — Staying Healthy in Year 8 (健康生活小贴士 · 80–110 characters):**\nYour school's Chinese Society at Tanglin is making a bilingual poster on how Year 8 students can stay healthy and avoid falling ill during exam week. Write **five** clear Mandarin tips covering:\n1. Sleep habits;\n2. Drinking water;\n3. Healthy eating (what to eat MORE of and LESS of);\n4. Daily sport/exercise;\n5. What to bring or wear in cold air-conditioned classrooms.",
        hints: [
          "Use 应该, 要, 多 + Verb, 少 + Verb, and 别/不要 across your five points!",
          "Mention 外套 (jacket) for cold 空调 (air-conditioning) rooms.",
        ],
        modelAnswer:
          "八年级健康生活小贴士：\n1. 我们每天晚上应该早点儿睡觉，别熬夜。\n2. 在学校要多喝温水，少喝冰可乐。\n3. 每天应该多吃新鲜的蔬菜和水果，少吃糖和快餐。\n4. 放学以后要常常运动，比如跑步或者打羽毛球。\n5. 教室里的空调很冷，大家记得带一件外套，别感冒了！",
        markScheme: [
          {
            point: "Gives clear sleep advice (早点睡觉 / 早睡 / 别熬夜).",
            keywords: ["睡觉", "早睡", "熬夜", "休息"],
          },
          {
            point: "Advises drinking more water using pre-verbal 多 (多喝水 / 多喝温水).",
            keywords: ["多喝水", "多喝温水", "喝水"],
          },
          {
            point: "Contrasts eating more healthy food vs less junk/sweets (多吃蔬菜/水果 + 少吃糖/快餐).",
            keywords: ["多吃", "少吃", "蔬菜", "水果"],
          },
          {
            point: "Recommends regular exercise/sport (运动 / 跑步 / 打球 / 游泳).",
            keywords: ["运动", "跑步", "打", "游泳"],
          },
          {
            point: "Mentions bringing/wearing a jacket in cold air-con to prevent colds (空调 + 外套/毛衣 + 感冒).",
            keywords: ["空调", "外套", "衣服", "感冒"],
          },
        ],
        commonError:
          "Placing 多/少 after the verb (*吃多蔬菜*) instead of before the verb (多吃蔬菜).",
      },
      {
        id: "illness-p3-q14",
        kind: "written",
        difficulty: "challenge",
        guideRef: "at-the-clinic",
        marks: 5,
        question:
          "**IGCSE 0547 Article — Helping a Family Member Who Fell Ill (照顾生病的家人 · 100–140 characters):**\nWrite a short article in Mandarin about a time when someone in your family (e.g. **妈妈**, **爸爸**, or **妹妹**) fell ill and how you looked after them. Include:\n- Who fell ill and what symptoms they had;\n- Going to the clinic/hospital and what the doctor advised;\n- Two helpful things **you** did at home to care for them;\n- How long it took them to recover and how you felt.",
        hints: [
          "Show off action phrases like 倒温水 ('pour warm water'), 做面条/粥 ('cook noodles/porridge'), and 提醒他/她按时吃药.",
          "Use connectors like 因为…所以…, 先…然后…, and 最后!",
        ],
        modelAnswer:
          "上个星期六，妈妈因为工作太累感冒了，不但头疼，而且发烧三十八度五。爸爸先开车带妈妈去诊所看医生，医生给她开了感冒药，让她在家多休息。回到家以后，我先给妈妈倒了一杯温水，提醒她饭后吃药，然后还在厨房给她煮了一碗热粥。休息了两天以后，妈妈的病终于好了。虽然我有一点儿累，但是能照顾妈妈，我心里非常开心！",
        markScheme: [
          {
            point: "Identifies the family member and describes at least two symptoms (妈妈/爸爸/妹妹 + 感冒/发烧/头疼/咳嗽).",
            keywords: ["妈妈", "爸爸", "妹妹", "弟弟", "发烧", "感冒", "疼"],
          },
          {
            point: "Describes the doctor/clinic visit and medical advice (诊所/医院 + 看医生 + 开药/多休息).",
            keywords: ["诊所", "医院", "医生", "药", "休息"],
          },
          {
            point: "Details two caring actions performed at home (温水 / 吃药 / 煮粥 / 做饭 / 照顾).",
            keywords: ["水", "吃药", "粥", "面", "做饭", "照顾"],
          },
          {
            point: "States recovery outcome with duration (两天 / 好多了 / 好了).",
            keywords: ["天", "好了", "好多了", "康复"],
          },
          {
            point: "Expresses personal reflection/feeling using a connector like 虽然…但是… (累 + 开心/高兴).",
            keywords: ["虽然", "但是", "开心", "高兴"],
          },
        ],
        commonError:
          "Forgetting to include personal reflection/feelings at the end of an IGCSE narrative task.",
      },
    ],
  },
  {
    id: "illness-p4",
    title: "Practice Paper 4 · Written Mastery, Roleplays & IGCSE Tasks",
    questions: [
      {
        id: "illness-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "body-parts",
        marks: 3,
        question:
          "**Radical Detective (部首小侦探):**\nLook at these three groups of body-part words from the guide:\n(a) **眼睛**\n(b) **脸、肚子、腿、脚**\n(c) **嘴、嗓子、喉咙**\nIn clear English (with Mandarin characters or Pinyin), identify the shared semantic radical in each group and explain what meaning clue it gives.",
        hints: [
          "Inspect the left side of the characters in each group: one means eye/vision, one comes from flesh (not the moon!), and one means mouth/throat.",
          "Remember that 月 on the left of body words comes from 肉 (ròu).",
        ],
        modelAnswer:
          "(a) **眼睛** (*yǎnjing*, eyes) shares the **目** (*mù*) radical on the left, which means 'eye' or vision.\n(b) **脸** (face), **肚子** (tummy), **腿** (leg), and **脚** (foot) share the **月** radical on the left — a compressed form of **肉** (*ròu*, flesh/body), not the moon!\n(c) **嘴** (mouth), **嗓子** and **喉咙** (throat) share the **口** (*kǒu*) radical, which points to the mouth or vocal tract.",
        markScheme: [
          {
            point: "Identifies 目 (mù) as the eye/vision radical in 眼睛.",
            keywords: ["目", "eye", "vision", "mù", "mu"],
          },
          {
            point: "Identifies 月 as coming from 肉 (ròu, flesh/body) rather than the moon in 脸/肚子/腿/脚.",
            keywords: ["肉", "flesh", "body", "ròu", "rou", "ròuyuèpáng"],
          },
          {
            point: "Identifies 口 (kǒu) as the mouth/vocal tract radical in 嘴/嗓子/喉咙.",
            keywords: ["口", "mouth", "vocal", "throat", "kǒu", "kou"],
          },
        ],
        commonError:
          "Calling the left-hand 月 radical in 脸, 肚子, 腿, and 脚 'the moon radical' instead of explaining that it comes from 肉 (flesh).",
      },
      {
        id: "illness-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "body-parts",
        marks: 3,
        question:
          "**Describing a Pet Without 是 (描写宠物):**\nWrite **three** short Mandarin sentences describing a cat or dog (**小猫** or **小狗**) using body-part classifiers (**双**, **只**, **条**, **张**) and **很 + Adjective** (NEVER **是** before an adjective!). You must describe:\n1. Its eyes;\n2. Its two ears (remember **两** vs **二**!);\n3. Its four legs.",
        hints: [
          "Use 一双眼睛 or 眼睛很大 (no 是!), 两只耳朵 (two ears), and 四条腿 (four legs).",
          "Keep classifiers matched: 双 for a pair, 只 for individual ears, and 条 for long limbs!",
        ],
        modelAnswer:
          "我的小猫有一双大眼睛，它的眼睛很亮。它还有两只小小的耳朵，非常可爱。另外，它有四条长腿，跑得很快！",
        markScheme: [
          {
            point: "Describes eyes accurately with classifier 双 or 只 and without 是 before adjectives (一双大眼睛 / 眼睛很大).",
            keywords: ["一双", "眼睛", "yǎnjing", "yanjing", "shuang"],
          },
          {
            point: "Describes two ears accurately using 两 (not 二) and classifier 只 (两只…耳朵).",
            keywords: ["两只", "耳朵", "ěrduo", "erduo", "liang zhi"],
          },
          {
            point: "Describes four legs accurately using classifier 条 (四条…腿).",
            keywords: ["四条", "腿", "tuǐ", "tui", "si tiao"],
          },
        ],
        commonError:
          "Writing *二只耳朵* instead of 两只耳朵, using 个 instead of 条 for legs, or inserting 是 before an adjective (*眼睛是很大*).",
      },
      {
        id: "illness-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "symptoms-illness",
        marks: 4,
        question:
          "**Grammar Clinic — Repair Four Broken Sentences (病句修改):**\nEach sentence below contains a classic English-to-Mandarin illness mistake. Rewrite **all four** into natural, grammatical Mandarin:\n1. *我有感冒，也有发烧。*\n2. *我嗓子疼有点儿。*\n3. *我跟海鲜过敏。*\n4. *我昨天没去了学校。*",
        hints: [
          "In sentences 1 and 2: drop 有 before symptoms (use 了 for state change) and move 有点儿 directly BEFORE 疼.",
          "In sentences 3 and 4: check the exact allergy preposition (对…过敏) and remember past negative 没 NEVER pairs with completed-action 了!",
        ],
        modelAnswer:
          "1. 我感冒了，也发烧了。\n2. 我嗓子有点儿疼。（或：我有点儿嗓子疼。）\n3. 我对海鲜过敏。\n4. 我昨天没去学校。",
        markScheme: [
          {
            point: "Drops 有 and treats 感冒/发烧 directly as verbs with 了 (我感冒了，也发烧了).",
            keywords: ["感冒了", "发烧了", "gǎnmào le", "ganmao le", "fashao le"],
          },
          {
            point: "Moves 有点儿 directly BEFORE 疼 (我嗓子有点儿疼 / 我有点儿嗓子疼).",
            keywords: ["有点儿疼", "有点疼", "有点儿嗓子", "yǒudiǎnr téng", "youdianr teng"],
          },
          {
            point: "Replaces 跟 with the allergy preposition 对 (我对海鲜过敏).",
            keywords: ["对海鲜过敏", "duì hǎixiān guòmǐn", "dui haixian guomin"],
          },
          {
            point: "Deletes completed-action 了 after past negative 没 (我昨天没去学校).",
            keywords: ["没去学校", "méi qù xuéxiào", "mei qu xuexiao"],
          },
        ],
        commonError:
          "Keeping 了 inside a past negative (*没去了学校*) or translating English 'have a cold' literally with 有 (*我有感冒*).",
      },
      {
        id: "illness-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "symptoms-illness",
        marks: 4,
        question:
          "**School Medical Room Dialogue (校医室对话):**\nYou visit the school nurse (**校医**) during lunchtime at Tanglin. Write **four** complete Mandarin sentences that:\n1. Say you feel a bit dizzy because the sun outside is too strong;\n2. Say your tummy also hurts badly;\n3. Explain that you are allergic to peanuts and cannot eat peanut snacks;\n4. Politely ask if you may rest in the medical room for a little while.",
        hints: [
          "Use 外面太阳太大了 + 有点儿头晕 (putting 有点儿 BEFORE 头晕!) and 肚子很疼 (no 有!).",
          "Use the allergy frame 我对花生过敏, and ask politely with 请问我可以…休息一会儿吗？",
        ],
        modelAnswer:
          "1. 外面太阳太大了，我有点儿头晕。\n2. 而且我的肚子很疼。\n3. 我对花生过敏，不能吃带花生的食物。\n4. 请问我可以在这里休息一会儿吗？",
        markScheme: [
          {
            point: "Explains feeling a bit dizzy from the strong sun with 有点儿 before 头晕.",
            keywords: ["有点儿头晕", "有点头晕", "头晕", "tóuyūn", "touyun"],
          },
          {
            point: "States strong tummy ache naturally without 有 (肚子很疼 / 肚子痛).",
            keywords: ["肚子很疼", "肚子疼", "肚子痛", "dùzi", "duzi"],
          },
          {
            point: "Uses the exact allergy frame 对花生过敏.",
            keywords: ["对花生过敏", "花生过敏", "guòmǐn", "guomin"],
          },
          {
            point: "Politely asks permission to rest (请问 / 可以 + 休息).",
            keywords: ["休息", "请问", "可以", "xiūxi", "xiuxi"],
          },
        ],
        commonError:
          "Putting 有点儿 after 头晕 (*头晕有点儿*), adding 有 before 肚子疼, or using 跟 instead of 对 for allergies.",
      },
      {
        id: "illness-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "at-the-clinic",
        marks: 4,
        question:
          "**Decoding a Cough-Medicine Bottle & Dosage Maths (读懂药瓶说明):**\nRead this clinic bottle label carefully:\n**止咳药（一瓶三十片）：饭前用温水吃药，一天两次，一次三片。注意：吃药期间别喝冰水，也不要熬夜。**\nAnswer all four parts in English or Mandarin (show your arithmetic for parts 2 and 3):\n1. When and with what liquid should the patient take the tablets?\n2. How many tablets does the patient take in ONE single day?\n3. For how many full days will one bottle (**三十片**) last?\n4. Name the **two** things the label warns the patient NOT to do while taking this medicine.",
        hints: [
          "Check 饭前 (before meals) vs 饭后 (after meals), and 温水 (warm water).",
          "Multiply 一天两次 × 一次三片 for the daily total, then divide 三十 (30) by that daily total!",
          "Read the warning after 注意: 别喝冰水 and 不要熬夜.",
        ],
        modelAnswer:
          "1. Take the tablets before meals (**饭前**) with warm water (**用温水**).\n2. **一天两次，一次三片** means 2 × 3 = 6 tablets per day (**六片**).\n3. One bottle holds 30 tablets (**三十片**), so 30 ÷ 6 = 5 full days (**五天**).\n4. While taking this medicine, do not drink iced water (**别喝冰水**) and do not stay up late (**不要熬夜**).",
        markScheme: [
          {
            point: "States taking the medicine before meals (饭前) and with warm water (温水).",
            keywords: ["before meals", "warm water", "饭前", "温水", "fànqián", "wenshui"],
          },
          {
            point: "Calculates 6 tablets per day (2 × 3 = 6 / 六片).",
            keywords: ["6", "six", "六片", "六"],
          },
          {
            point: "Calculates 5 full days for a 30-tablet bottle (30 ÷ 6 = 5 / 五天).",
            keywords: ["5", "five", "五天", "5 days"],
          },
          {
            point: "Identifies both warnings: no iced water (别喝冰水) and no staying up late (不要熬夜).",
            keywords: ["iced water", "cold water", "stay up", "冰水", "熬夜"],
          },
        ],
        commonError:
          "Reporting 2 or 3 tablets per day instead of multiplying 2 × 3 = 6, or misreading 饭前 (before meals) as after meals.",
      },
      {
        id: "illness-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "modal-advice",
        marks: 4,
        question:
          "**Modal & Pre-Verbal Modifier Mastery — 得 (děi), 不用 & 多/少:**\nComplete all four parts:\n1. In Mandarin, tell a feverish friend they **must** take medicine now using **得** (*děi*).\n2. Negate **明天还得吃药** to say **'Tomorrow you don't need to take medicine anymore'** using **不用**.\n3. In Mandarin, advise a coughing classmate to **drink more warm water** and **eat fewer sweets** (put **多** and **少** in the exact right slots!).\n4. Briefly explain in English why *明天不得吃药* is wrong for 'don't have to take medicine'.",
        hints: [
          "Put 得 (děi) directly before 吃药, and replace 得 with 不用 to express 'don't need to'.",
          "Put 多 right before 喝 and 少 right before 吃 — NEVER at the end!",
          "Remember what formal legal 不得 (bùdé) means on official signs!",
        ],
        modelAnswer:
          "1. 你发烧了，现在得吃药了。\n2. 明天不用吃药了。\n3. 你咳嗽了，应该多喝温水，少吃糖。\n4. **不得** (*bùdé*) is formal written legal language meaning 'strictly prohibited', whereas the everyday negative of modal **得** (*děi*, must) is **不用** (*búyòng*, don't need to / no need to).",
        markScheme: [
          {
            point: "Uses modal 得 (děi) directly before 吃药 (得吃药 / 现在得吃药了).",
            keywords: ["得吃药", "děi chī yào", "dei chi yao"],
          },
          {
            point: "Negates obligation accurately with 不用吃药(了).",
            keywords: ["不用吃药", "búyòng chī yào", "buyong chi yao"],
          },
          {
            point: "Places pre-verbal 多 before 喝 and 少 before 吃 (多喝温水 + 少吃糖).",
            keywords: ["多喝", "少吃", "duō hē", "shǎo chī", "duo he", "shao chi"],
          },
          {
            point: "Explains that 不得 means 'prohibited/forbidden' (formal), whereas 不用 means 'no need / don't have to'.",
            keywords: ["prohibit", "forbidden", "formal", "legal", "no need", "don't need"],
          },
        ],
        commonError:
          "Negating 得 (děi) as *不得*, or placing 多/少 after the verb (*喝温水多*, *吃糖少*).",
      },
      {
        id: "illness-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "at-the-clinic",
        marks: 5,
        question:
          "**Chronological Clinic Narrative (诊所看病记 · 70–100 characters):**\nWrite a short paragraph in Mandarin narrating a visit to a Singapore neighbourhood GP clinic (**诊所**) with **爸爸** or **妈妈**. Use **Golden STPV word order** and sequence markers (**先…然后…最后…**) to cover all five steps:\n1. When and with whom you went to the clinic;\n2. Wearing a face mask (**戴口罩**) before entering;\n3. The nurse taking your temperature (**量体温**) first;\n4. The doctor examining you (**检查**) and prescribing medicine (**开药**) — with no injection (**不用打针**);\n5. Collecting the medicine (**拿药**) and returning home to rest.",
        hints: [
          "Start with Golden STPV order: 今天上午爸爸带我去家附近的诊所看病 (Time BEFORE action!).",
          "Use 戴 (NEVER 穿!) for 口罩, and distinguish 拿药 (collecting at pharmacy) from 吃药 (swallowing pills).",
        ],
        modelAnswer:
          "今天上午爸爸带我去家附近的诊所看病。进诊所以前，我先戴好了口罩。到了诊所，护士先帮我量体温，发现我发烧三十八度。然后，陈医生仔细检查了我的嗓子，说不用打针，只给我开了三天的感冒药。最后，爸爸去拿药，我们就回家好好休息了。",
        markScheme: [
          {
            point: "Narrates going to the clinic with a parent using correct STPV order (Time before Verb + 诊所 + 看病/看医生).",
            keywords: ["诊所", "看病", "看医生", "zhěnsuǒ", "zhensuo"],
          },
          {
            point: "Uses the accessory verb 戴 with 口罩 (戴口罩 / 戴好口罩, not 穿).",
            keywords: ["戴", "口罩", "dài kǒuzhào", "dai kouzhao"],
          },
          {
            point: "Uses sequence marker 先 with the nurse taking temperature (先 + 护士 + 量体温).",
            keywords: ["量体温", "体温", "liáng tǐwēn", "liang tiwen"],
          },
          {
            point: "Uses 然后 with doctor examination, prescription, and no injection (然后 + 检查 + 开药 / 不用打针).",
            keywords: ["检查", "开药", "不用打针", "jiǎnchá", "kāi yào"],
          },
          {
            point: "Uses 最后 to conclude with collecting medicine (拿药) and resting at home (回家休息).",
            keywords: ["最后", "拿药", "回家", "休息", "zuìhòu", "xiuxi"],
          },
        ],
        commonError:
          "Putting time at the end (*带我去诊所看病今天上午*), writing *穿口罩* instead of 戴口罩, or mixing up 拿药 and 吃药.",
      },
      {
        id: "illness-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "modal-advice",
        marks: 5,
        question:
          "**Health Coach Reply — Toothache & Phone Neck (给表弟的健康建议 · 80–110 characters):**\nYour cousin **小乐** (*Xiaole*) messages you saying he eats lots of sweets and fast food, stays up late looking down at his phone, never exercises, and now has a bad toothache (**牙疼**) and an aching neck (**脖子很酸**). Write a supportive Mandarin reply giving him **five** clear recommendations:\n1. Tell him he must go see a dentist (**牙医**) quickly (using **得** *děi* or **应该**);\n2. Advise him to eat fewer sweets and less fast food (using **少 + Verb**);\n3. Advise him to eat more vegetables and fruit (using **多 + Verb**);\n4. Warn him NOT to stay up late and to spend less time on his phone (using **别** / **不要** + **少玩手机**);\n5. Encourage him to exercise regularly so he stays healthy (**锻炼身体 / 少生病**).",
        hints: [
          "Keep every pre-verbal modifier glued directly in front of its verb: 少吃糖, 多吃蔬菜和水果, 少玩手机, 别熬夜.",
          "Remind him to brush his teeth morning and night (早晚刷牙) and exercise daily (每天锻炼身体)!",
        ],
        modelAnswer:
          "小乐，听到你牙疼、脖子也很酸，我很担心！你现在得马上去看牙医，还要记得每天早晚刷牙。为了保护牙齿和身体，你以后应该少吃糖和快餐，多吃新鲜的蔬菜和水果。晚上别熬夜，平时也要少玩手机，这样脖子才不会酸。另外，每天多锻炼身体，才能少生病、越来越健康！",
        markScheme: [
          {
            point: "Advises seeing a dentist promptly with modal 得 or 应该 (看牙医 + 得/应该).",
            keywords: ["看牙医", "牙医", "yáyī", "yayi"],
          },
          {
            point: "Uses pre-verbal 少 to advise eating fewer sweets and less fast food (少吃糖 / 少吃快餐).",
            keywords: ["少吃糖", "少吃快餐", "少吃", "shǎo chī", "shao chi"],
          },
          {
            point: "Uses pre-verbal 多 to advise eating more vegetables and fruit (多吃蔬菜 / 水果).",
            keywords: ["多吃", "蔬菜", "水果", "duō chī", "shūcài", "shucai"],
          },
          {
            point: "Warns against staying up late and excessive phone use (别熬夜 / 不要熬夜 + 少玩手机).",
            keywords: ["别熬夜", "不要熬夜", "熬夜", "少玩手机", "aoye", "shouji"],
          },
          {
            point: "Encourages regular exercise for good health (锻炼身体 / 多运动 + 健康 / 少生病).",
            keywords: ["锻炼", "运动", "健康", "少生病", "jiànkāng", "yundong"],
          },
        ],
        commonError:
          "Placing 多/少 after the verb (*吃糖少*, *玩手机少*) or combining modals ungrammatically (*应该别熬夜* instead of 不应该熬夜 / 别熬夜).",
      },
      {
        id: "illness-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "sick-leave-note",
        marks: 5,
        question:
          "**IGCSE 0547 Formal Sick-Leave Note — Sports Injury & MC (运动受伤请假条 · 100–140 characters):**\nYesterday afternoon during school football training, you fell over and injured your knee (**膝盖受伤**), so you cannot walk properly or attend classes today. Write a formal **请假条** to your Chinese form tutor **张老师** (*Teacher Zhang*) that includes:\n1. A respectful salutation using surname before title and polite **您**;\n2. What happened yesterday and why you cannot come to school today (using **因为…所以…**);\n3. Going to a clinic this morning, receiving an official MC (**病假单**), and what the doctor advised;\n4. Politely requesting **one day's sick leave** using the separable phrase **向您请一天病假**;\n5. Thanking Teacher Zhang for understanding (**谢谢您的理解**), plus a formal sign-off and Chinese date (Month before Day).",
        hints: [
          "Follow the 4-part IGCSE 请假条 structure: 尊敬的张老师，您好！ → 因为…所以… → 诊所 + 病假单 + 医嘱 → 向您请一天病假 + 谢谢您的理解！ + 日期.",
          "Remember Chinese dates put Month BEFORE Day (e.g. 十月十五日), and use 您 throughout!",
        ],
        modelAnswer:
          "尊敬的张老师，您好！因为昨天下午踢足球的时候我摔倒了，右腿膝盖受伤，今天走路非常疼，所以我不能来学校上课。今天早上妈妈带我去家附近的诊所看病，医生检查了我的膝盖，给我开了药和病假单，说我得在家好好休息，不要运动。我想向您请一天病假，明天会把病假单交给您。谢谢您的理解！祝好！\n您的学生：子轩\n十月十五日",
        markScheme: [
          {
            point: "Opens with respectful salutation putting surname before title and using 您 (尊敬的张老师，您好).",
            keywords: ["张老师", "您好", "您", "zhāng lǎoshī", "nin hao"],
          },
          {
            point: "Explains the football fall and knee/leg pain causing absence with 因为…所以….",
            keywords: ["因为", "所以", "摔倒", "腿", "疼", "yinwei", "suoyi"],
          },
          {
            point: "Describes the clinic visit, doctor's MC (病假单), and rest/no-sport advice.",
            keywords: ["诊所", "医院", "检查", "病假单", "休息", "bingjiadan"],
          },
          {
            point: "Requests one day's sick leave cleanly using the separable frame (向您请一天病假 / 请一天假).",
            keywords: ["请一天病假", "请一天假", "向您请", "qing yi tian"],
          },
          {
            point: "Closes with thanks for understanding, formal sign-off, and Chinese Month-before-Day date.",
            keywords: ["理解", "谢谢", "祝好", "月", "日", "lǐjiě", "xiexie"],
          },
        ],
        commonError:
          "Writing *向您请假一天病* instead of splitting the separable verb (向您请一天病假), using casual 你 to a teacher, or putting Day before Month in the date.",
      },
      {
        id: "illness-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "sick-leave-note",
        marks: 6,
        question:
          "**IGCSE 0547 Extended Magazine Article — Staying Healthy & Seeing Doctors in Singapore (新加坡看病体验 · 150–200 characters):**\nWrite a short Mandarin article for your school magazine about catching a cold in Singapore and comparing GP clinics with Traditional Chinese Medicine (**中医**). You must include:\n1. The Singapore heat-vs-air-con contrast (32°C outside vs 18°C mall **空调**) causing multiple symptoms (using **不但…而且…**);\n2. Visiting a neighbourhood GP clinic (**诊所**) for Western medicine (**西药**) and stating the exact dosage (**一天…次，一次…片**);\n3. Visiting a Chinatown TCM hall (**中药行**), where the **中医** inspects your tongue (**看舌头**) or pulse and mentions heatiness (**上火**);\n4. A balanced comparison of **中药** and **西药** using **虽然…但是…**;\n5. Two practical everyday tips for staying healthy in Singapore (e.g. bringing a jacket **带外套**, drinking warm water, avoiding iced drinks);\n6. A warm closing blessing wishing all readers good health.",
        hints: [
          "Plan 3 tight paragraphs: (1) Orchard Road 32°C vs 18°C cold + 不但…而且… symptoms; (2) GP clinic 西药 dosage vs Chinatown 中药行 中医看舌头 + 虽然…但是…; (3) Everyday tips with 应该 + 多/少 + Verb + 祝大家身体健康！",
          "Remember: solid Western pills use 吃药, whereas brewed liquid herbal medicine naturally uses 喝中药!",
        ],
        modelAnswer:
          "新加坡外面常常有三十二度，可是乌节路商场里的空调只有十八度，一冷一热很容易感冒！上个月我忘带外套，回家以后不但头疼、流鼻涕，而且嗓子也很疼。我先去家附近的诊所看医生，医生给我开了西药，让我饭后吃，一天三次，一次两片。周末奶奶还带我去牛车水的中药行看中医。中医先看我的舌头，说天气太热我有点儿上火，让我喝中药、多喝温水。虽然中药有点儿苦，但是对身体很有帮助。在新加坡生活，大家出门应该带一件外套，平时多喝温水、少喝冰水。祝大家身体健康！",
        markScheme: [
          {
            point: "Contrasts Singapore outdoor heat vs cold mall air-con and links multiple symptoms with 不但…而且….",
            keywords: ["不但", "而且", "三十二", "十八", "头疼", "流鼻涕", "budan", "erqie"],
          },
          {
            point: "Describes visiting a neighbourhood GP clinic for Western medicine (西药) with accurate dosage (一天…次，一次…片).",
            keywords: ["诊所", "西药", "一天", "次", "片", "xīyào", "xiyao"],
          },
          {
            point: "Describes a Chinatown TCM visit (中药行 / 中医) mentioning tongue/pulse check and 上火.",
            keywords: ["中医", "舌头", "把脉", "上火", "牛车水", "zhongyi", "shetou"],
          },
          {
            point: "Uses 虽然…但是… cleanly to evaluate Chinese herbal medicine (中药) vs taste/effectiveness.",
            keywords: ["虽然", "但是", "中药", "suīrán", "dànshì", "zhongyao"],
          },
          {
            point: "Gives two practical Singapore health habits using pre-verbal 多/少 or 带外套.",
            keywords: ["外套", "多喝温水", "少喝冰水", "多喝水", "waitao", "wenshui"],
          },
          {
            point: "Concludes with an idiomatic health blessing (祝大家身体健康 / 祝你身体健康).",
            keywords: ["身体健康", "祝大家", "祝你", "shēntǐ jiànkāng", "shenti jiankang"],
          },
        ],
        commonError:
          "Mixing paired connectors (*虽然…所以…* or *不但…但是…*), reversing dosage order, or writing *二片* instead of 两片.",
      },
    ],
  },
];
