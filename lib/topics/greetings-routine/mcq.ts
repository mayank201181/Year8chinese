import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "greetings-routine-m1",
    title: "Paper 1 · Greetings, Identity & Family Foundations",
    questions: [
      {
        id: "greetings-routine-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "greetings-identity",
        question: "You meet your new Chinese teacher, Teacher Wang (**王老师**), in the school corridor at Tanglin. Which greeting is the most polite?",
        options: [
          "王老师，您好！",
          "老师王，你好！",
          "王老师，再见！",
          "王老师，不客气！",
        ],
        answerIndex: 0,
        hints: [
          "Look for the respectful form of 'you' that puts the heart radical 心 underneath 你.",
          "Remember that Chinese puts the surname BEFORE the title (王老师), never *老师王*.",
        ],
        explanation:
          "**王老师，您好！** (*Wáng lǎoshī, nín hǎo!*) places the surname before the title and uses polite **您好** (*nín hǎo*). **老师王，你好！** reverses surname and title, while **再见** means goodbye and **不客气** means you're welcome.",
      },
      {
        id: "greetings-routine-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "greetings-identity",
        question: "How is **你好** (*nǐ hǎo*) naturally pronounced in everyday spoken Mandarin due to third-tone sandhi?",
        options: [
          "nǐ hào",
          "ní hǎo",
          "nì hǎo",
          "nī hāo",
        ],
        answerIndex: 1,
        hints: [
          "Both 你 (nǐ) and 好 (hǎo) carry the dipping 3rd tone.",
          "When two 3rd tones meet side by side, what tone does the FIRST syllable change into when spoken?",
        ],
        explanation:
          "When two 3rd tones occur back-to-back, the first shifts to a rising 2nd tone in speech (**ní hǎo**), even though standard written Pinyin keeps **nǐ hǎo**. **nì hǎo** and **nǐ hào** use a falling 4th tone instead.",
      },
      {
        id: "greetings-routine-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "greetings-identity",
        question: "Someone says **谢谢你！** (*Xièxie nǐ!* — Thank you!). Which reply is natural AND shows the accurate spoken tone sandhi on **不**?",
        options: [
          "没关系 (méi guānxi)",
          "不客气 (bù kèqi)",
          "不客气 (bú kèqi)",
          "对不起 (duìbuqǐ)",
        ],
        answerIndex: 2,
        hints: [
          "First separate 'you're welcome' from 'no problem' (which replies to sorry).",
          "Before the 4th-tone syllable 客 (kè), what happens to the tone on 不?",
        ],
        explanation:
          "**不客气 (bú kèqi)** means 'you're welcome', and **不** rises to 2nd tone *bú* before 4th-tone **客** (*kè*). **没关系** replies to **对不起** (sorry), and *bù kèqi* misses the mandatory 4th-tone sandhi on **不**.",
      },
      {
        id: "greetings-routine-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "greetings-identity",
        question: "Which sentence accurately states 'I am twelve years old this year' in Mandarin?",
        options: [
          "我是十二岁今年。",
          "我今年是十二岁。",
          "今年十二岁是我。",
          "我今年十二岁。",
        ],
        answerIndex: 3,
        hints: [
          "Where do time words like 今年 (this year) sit in a Mandarin sentence?",
          "Does Mandarin ever use 是 (shì) before an age with 岁 (suì)?",
        ],
        explanation:
          "**我今年十二岁。** (*Wǒ jīnnián shí'èr suì.*) puts **今年** right after the subject and omits **是** before age. Adding **是** (**我今年是十二岁** / **我是十二岁今年**) is an English 'I am 12' interference error.",
      },
      {
        id: "greetings-routine-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "greetings-identity",
        question: "Which question is grammatically **CORRECT** for asking someone's name?",
        options: [
          "你叫什么名字？",
          "你叫什么名字吗？",
          "什么名字你叫？",
          "你是什么名字吗？",
        ],
        answerIndex: 0,
        hints: [
          "Mandarin keeps question words in-situ right where the answer belongs (我叫___).",
          "Check whether 吗 is allowed when 什么 is already inside the sentence!",
        ],
        explanation:
          "**你叫什么名字？** (*Nǐ jiào shénme míngzi?*) keeps **什么名字** in-situ after **叫** with no **吗**. **你叫什么名字吗？** wrongly stacks **吗** onto a wh-question, and **什么名字你叫？** copies English word order.",
      },
      {
        id: "greetings-routine-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "greetings-identity",
        question: "A classmate introduces himself: **我姓林，叫林天乐。** (*Wǒ xìng Lín, jiào Lín Tiānlè.*) What is his **surname**?",
        options: [
          "天乐 (Tiānlè)",
          "林 (Lín)",
          "林天 (Líntiān)",
          "乐 (Lè)",
        ],
        answerIndex: 1,
        hints: [
          "What does the verb 姓 (xìng) specifically introduce?",
          "In Chinese names, does the family name come first or last?",
        ],
        explanation:
          "**林 (Lín)** is his surname because **姓** means 'to be surnamed' and Chinese names always place the family surname before the given name (**天乐** *Tiānlè*).",
      },
      {
        id: "greetings-routine-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "greetings-identity",
        question: "Choose the right character to complete the nationality question: **你是___国人？** (*Nǐ shì nǎ guó rén?* — What nationality are you?)",
        options: [
          "那 (nà)",
          "呢 (ne)",
          "哪 (nǎ)",
          "吗 (ma)",
        ],
        answerIndex: 2,
        hints: [
          "You need 'which' (nǎ, 3rd tone), not 'that' (nà, 4th tone).",
          "Asking 'which?' uses your mouth — look for the character with the mouth radical 口 on the left of 那!",
        ],
        explanation:
          "**哪 (nǎ)** has the mouth radical **口** and means 'which' (**哪国人** = which country's person). **那 (nà)** without **口** means 'that', while **呢** and **吗** are sentence-final particles.",
      },
      {
        id: "greetings-routine-m1-q08",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "family-pets",
        question: "Which question naturally asks 'How many people are in your family?'",
        options: [
          "你家有几只人？",
          "你家有几个人吗？",
          "你家是几口人？",
          "你家有几口人？",
        ],
        answerIndex: 3,
        hints: [
          "Which verb expresses 'there are / has' for a family — 是 or 有?",
          "Which classifier counts the 'mouths' in a household?",
        ],
        explanation:
          "**你家有几口人？** (*Nǐ jiā yǒu jǐ kǒu rén?*) pairs **有** (have) with the household classifier **口** (*kǒu*). **只** is for animals, **你家有几个人吗？** illegally mixes **几** with **吗**, and **是** cannot replace **有**.",
      },
      {
        id: "greetings-routine-m1-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "family-pets",
        question: "How do you say 'I do not have a younger sister' in Mandarin?",
        options: [
          "我没有妹妹。",
          "我不有妹妹。",
          "我没是妹妹。",
          "我没有姐姐。",
        ],
        answerIndex: 0,
        hints: [
          "Remember the golden negation rule for 有 (yǒu): can 不 EVER stand in front of 有?",
          "Check the sibling character: 女 + 未 (not yet grown) = younger sister!",
        ],
        explanation:
          "**我没有妹妹。** (*Wǒ méiyǒu mèimei.*) correctly negates **有** with **没** and uses **妹妹** (younger sister). ***我不有妹妹*** is ungrammatical because **有** never takes **不**, and **姐姐** means older sister.",
      },
      {
        id: "greetings-routine-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "family-pets",
        question: "Fill in the two missing measure words: **我家有四___人，我们还养了两___猫。**",
        options: [
          "个 ， 口",
          "口 ， 只",
          "只 ， 口",
          "口 ， 个",
        ],
        answerIndex: 1,
        hints: [
          "The first blank counts total members in a family household.",
          "The second blank counts pet cats (猫 māo).",
        ],
        explanation:
          "**口 ， 只** gives **四口人** (four family members) and **两只猫** (two cats). **只** is standard for small animals like cats and dogs, whereas **个** is not used for cats.",
      },
      {
        id: "greetings-routine-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "family-pets",
        question: "Which sentence uses **和** (*hé*, and) **CORRECTLY**?",
        options: [
          "我叫大卫，和我住在新加坡。",
          "我有一个哥哥，和他上十年级。",
          "我有一个姐姐和一个弟弟。",
          "我早上六点半起床，和七点吃早饭。",
        ],
        answerIndex: 2,
        hints: [
          "Test what sits on both sides of 和 in each sentence: are they nouns or full verb clauses?",
          "Remember: Mandarin 和 can ONLY link nouns or pronouns, never two clauses!",
        ],
        explanation:
          "**我有一个姐姐和一个弟弟。** connects two noun phrases (**一个姐姐** and **一个弟弟**). Every other sentence wrongly uses **和** to join two separate verb clauses — an English 'and' trap!",
      },
      {
        id: "greetings-routine-m1-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clock-times",
        question: "How do you say **2:30 pm** in Mandarin?",
        options: [
          "下午二点半",
          "两点半下午",
          "上午两点半",
          "下午两点半",
        ],
        answerIndex: 3,
        hints: [
          "Big-to-small order: does 'afternoon' (下午) go before or after the hour?",
          "Which word for 'two' must be used before 点 (o'clock)?",
        ],
        explanation:
          "**下午两点半** (*xiàwǔ liǎng diǎn bàn*) puts **下午** (afternoon) first and uses **两点** (never ***二点***) for 2 o'clock. **两点半下午** follows English order, and **上午** means morning.",
      },
      {
        id: "greetings-routine-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clock-times",
        question: "A station clock at Orchard MRT reads **07:55**. Which Mandarin time expression matches **07:55**?",
        options: [
          "早上差五分八点",
          "早上八点零五分",
          "早上差五分七点",
          "晚上七点五十五分",
        ],
        answerIndex: 0,
        hints: [
          "07:55 is 5 minutes short of 8:00 in the early morning (早上).",
          "In 差 + minutes + 分 + hour + 点, the hour named is the UPCOMING hour!",
        ],
        explanation:
          "**早上差五分八点** (*zǎoshang chà wǔ fēn bā diǎn*) literally means 'early morning, 5 minutes short of 8 o'clock' = 07:55. **差五分七点** would be 06:55, **八点零五分** is 08:05, and **晚上** is evening.",
      },
      {
        id: "greetings-routine-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "daily-routine",
        question: "Choose the sentence with 100% natural Mandarin word order for 'I go to school at 7:15 every morning.'",
        options: [
          "我去上学在七点一刻每天早上。",
          "我每天早上七点一刻去上学。",
          "我在每天早上七点一刻去上学。",
          "我每天七点一刻早上去上学。",
        ],
        answerIndex: 1,
        hints: [
          "Time goes BEFORE the verb 去上学, ordered from biggest unit (每天) to smallest (一刻).",
          "Remember: NEVER put 在 before a clock time!",
        ],
        explanation:
          "**我每天早上七点一刻去上学。** follows **Subject + 每天 → 早上 → 七点一刻 + Verb** with no **在**. **我在每天…** wrongly adds **在** before time, and **七点一刻早上** scrambles big-to-small order.",
      },
      {
        id: "greetings-routine-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "introducing-yourself",
        question: "In a self-introduction, Meimei says: **我十二岁，你呢？** What is she asking with **你呢？**",
        options: [
          "Are you twelve years old too?",
          "Do you know me?",
          "And what about you (how old are you)?",
          "What is your surname?",
        ],
        answerIndex: 2,
        hints: [
          "Look at the statement right before 你呢: 我十二岁 (I am 12 years old).",
          "What job does the bounce-back particle 呢 (ne) perform in dialogue?",
        ],
        explanation:
          "**And what about you (how old are you)?** — **呢** (*ne*) bounces the current topic (age) straight back to the listener without repeating the full question **你今年几岁？**.",
      },
      {
        id: "greetings-routine-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "greetings-identity",
        question: "School finishes and you will see your classmate again in class tomorrow. Which Mandarin farewell literally means **'See you tomorrow!'**?",
        options: [
          "早上好！ (Zǎoshang hǎo!)",
          "晚上好！ (Wǎnshang hǎo!)",
          "不客气！ (Bú kèqi!)",
          "明天见！ (Míngtiān jiàn!)",
        ],
        answerIndex: 3,
        hints: [
          "再见 (zàijiàn) means 'see you again', where 见 (jiàn) means 'see'.",
          "Replace 再 (again) with the word for 'tomorrow' (明天 míngtiān)!",
        ],
        explanation:
          "**明天见！ (Míngtiān jiàn!)** pairs **明天** (tomorrow) with **见** (see) to mean 'See you tomorrow!'. **早上好** and **晚上好** are arrival greetings for morning and evening, while **不客气** replies to **谢谢** (thank you).",
      },
      {
        id: "greetings-routine-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "greetings-identity",
        question: "You point to a boy in your friend's family photo and want to ask **'Who is he?'** Which Mandarin question is 100% grammatical?",
        options: [
          "他是谁？ (Tā shì shéi?)",
          "他是谁吗？ (Tā shì shéi ma?)",
          "谁是他吗？ (Shéi shì tā ma?)",
          "他叫谁？ (Tā jiào shéi?)",
        ],
        answerIndex: 0,
        hints: [
          "Remember Mandarin's in-situ rule: the statement is 他是我哥哥 (He is my older brother) — swap 我哥哥 straight for 谁 (shéi)!",
          "Never tack 吗 onto a sentence that already contains a question word like 谁!",
        ],
        explanation:
          "**他是谁？ (Tā shì shéi?)** slots **谁** (*shéi*, who) directly into the answer position after **他是**. **他是谁吗？** and **谁是他吗？** fall into the classic trap of stacking **吗** onto a wh-question, and **叫** asks for a name rather than identity.",
      },
      {
        id: "greetings-routine-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "family-pets",
        question: "Which sentence uses the Chinese listing comma (**、** *dùnhào*) accurately **AND** matches its stated headcount of **五口人** (five family members)?",
        options: [
          "我家有五口人：爸爸，妈妈，哥哥，弟弟。",
          "我家有五口人：爸爸、妈妈、姐姐和妹妹。",
          "我家有五口人：爸爸、妈妈、哥哥、妹妹和我。",
          "我家有五口人：爸爸、妈妈、爷爷、奶奶、姐姐和我。",
        ],
        answerIndex: 2,
        hints: [
          "Count every single person named after the colon — remember to include 和我 ('and me')!",
          "Look for the slanted listing comma 、 between nouns rather than clause commas (，).",
        ],
        explanation:
          "**我家有五口人：爸爸、妈妈、哥哥、妹妹和我。** uses the listing comma **、** and names all 5 people including **和我**. A very common IGCSE exam mistake is forgetting **和我** (leaving only 4 people listed, as in **爸爸、妈妈、姐姐和妹妹**), while adding grandparents brings the count to 6.",
      },
      {
        id: "greetings-routine-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clock-times",
        question: "Your school holds a morning assembly at **10:15 am**. Following Mandarin's time-of-day brackets, how should you write **10:15 am**?",
        options: [
          "早上十点一刻",
          "中午十点一刻",
          "下午十点一刻",
          "上午十点一刻",
        ],
        answerIndex: 3,
        hints: [
          "早上 covers early morning (roughly 6:00–8:59 am), whereas 9:00–11:59 am has its own 'before-noon' label.",
          "Look for the word literally meaning 'upper/before noon' (上 + 午)!",
        ],
        explanation:
          "**上午十点一刻** (*shàngwǔ shí diǎn yí kè*) correctly uses **上午** (*shàngwǔ*) for late morning (~9:00–11:59 am). Many learners mistakenly stretch **早上** (early morning, ~6:00–8:59 am) all the way to 11:59 am; **中午** is noon and **下午** is afternoon.",
      },
      {
        id: "greetings-routine-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "daily-routine",
        question: "Why do native Mandarin speakers say **我早上刷牙洗脸** rather than ***我早上刷我的牙，洗我的脸***?",
        options: [
          "Because 牙 (teeth) and 脸 (face) can never be used with the particle 的 in Mandarin.",
          "Because 刷牙 and 洗脸 are idiomatic verb-object routine phrases that naturally omit 'my' (我的).",
          "Because 刷牙 already includes washing your face inside its meaning.",
          "Because 我的 is reserved strictly for family members and pets.",
        ],
        answerIndex: 1,
        hints: [
          "Think about how English says 'brush my teeth, wash my face', whereas Mandarin treats 刷牙 and 洗脸 as compact Verb+Object actions.",
          "Who else's teeth would you normally brush right after getting up?",
        ],
        explanation:
          "**刷牙 and 洗脸 are idiomatic verb-object routine phrases that naturally omit 'my' (我的).** Translating English 'my' word-for-word into ***刷我的牙，洗我的脸*** is a classic English-interference trap that sounds clunky and unnatural in Mandarin.",
      },
    ],
  },
  {
    id: "greetings-routine-m2",
    title: "Paper 2 · Clock Times, School Routine & Particles",
    questions: [
      {
        id: "greetings-routine-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clock-times",
        question: "What digital time does **下午三点一刻** (*xiàwǔ sān diǎn yí kè*) represent?",
        options: [
          "15:45",
          "03:15",
          "15:30",
          "15:15",
        ],
        answerIndex: 3,
        hints: [
          "下午 means afternoon (add 12 hours to 3 o'clock).",
          "One 刻 (kè) equals one quarter of an hour — how many minutes is that?",
        ],
        explanation:
          "**15:15** — **下午三点** is 3:00 pm (15:00) and **一刻** (*yí kè*) is one 15-minute quarter. **15:45** would be **下午三点三刻**, and **03:15** is in the middle of the night.",
      },
      {
        id: "greetings-routine-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "daily-routine",
        question: "Look at the character **睡** in **睡觉** (*shuìjiào*, to sleep). Its left-hand radical **目** (*mù*) means:",
        options: [
          "eye (drooping eyelids when you sleep)",
          "sun (daylight)",
          "bed / wood",
          "mouth (snoring)",
        ],
        answerIndex: 0,
        hints: [
          "Compare 目 (two inner strokes, shaped like an upright eye) with 日 (one inner stroke, sun).",
          "Combined with 垂 (chuí, droop), what body part droops when you fall asleep?",
        ],
        explanation:
          "**目** (*mù*) is the **eye** radical: **目** (eye) + **垂** (droop) pictures drooping eyelids when falling asleep! **日** (one inner bar) is the sun radical, **木** is wood, and **口** is mouth.",
      },
      {
        id: "greetings-routine-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "daily-routine",
        question: "Which sentence correctly says 'My older brother does homework at home at 5:00 pm'?",
        options: [
          "哥哥在家下午五点做作业。",
          "哥哥下午五点在家做作业。",
          "哥哥做作业在家下午五点。",
          "哥哥在下午五点在家做作业。",
        ],
        answerIndex: 1,
        hints: [
          "When both Time (下午五点) and Place (在家) appear before the verb, which comes first in STPV?",
          "Check that 在 appears ONLY before the place 家, not before the time!",
        ],
        explanation:
          "**哥哥下午五点在家做作业。** follows the exact **Subject + Time + Place + Verb (STPV)** order. **在家下午五点** swaps Place and Time, and **在下午五点** wrongly puts **在** before a clock time.",
      },
      {
        id: "greetings-routine-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "greetings-identity",
        question: "David says: **我是英国人，可是我住在新加坡，上八年级。** Which statement about David is **TRUE**?",
        options: [
          "He is Singaporean and lives in the UK.",
          "He is 8 years old and lives in Singapore.",
          "He is British, lives in Singapore, and is in Year 8.",
          "He is British and studies Chinese for 8 hours a day.",
        ],
        answerIndex: 2,
        hints: [
          "Break down 英国人 (nationality) vs 住在新加坡 (where he lives).",
          "Does 八年级 mean 8 years old (八岁) or Year 8 / Grade 8?",
        ],
        explanation:
          "**He is British, lives in Singapore, and is in Year 8.** **英国人** = British, **住在新加坡** = lives in Singapore, and **上八年级** = attends Year 8 (not 8 years old, which would be **八岁**).",
      },
      {
        id: "greetings-routine-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "family-pets",
        question: "Read Xiaoming's sentence: **我家有五口人：爸爸、妈妈、哥哥、妹妹和我。** How many **siblings** does Xiaoming have?",
        options: [
          "Five",
          "Three",
          "One",
          "Two",
        ],
        answerIndex: 3,
        hints: [
          "Five (五口人) is the total family size including parents and Xiaoming himself.",
          "Count only the brothers/sisters listed between 妈妈 and 我!",
        ],
        explanation:
          "**Two** — Xiaoming has one older brother (**哥哥**) and one younger sister (**妹妹**). **爸爸** and **妈妈** are his parents, and **我** is Xiaoming himself, making 5 family members in total.",
      },
      {
        id: "greetings-routine-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clock-times",
        question: "How do you write **12:05 pm** (just past noon) in Mandarin?",
        options: [
          "中午十二点零五分",
          "中午十两点五分",
          "下午十二点五十分",
          "中午两点零五分",
        ],
        answerIndex: 0,
        hints: [
          "Is the number 12 written 十二 or *十两*?",
          "For single-digit minutes (:05), remember the placeholder 零 (líng)!",
        ],
        explanation:
          "**中午十二点零五分** (*zhōngwǔ shí'èr diǎn líng wǔ fēn*) uses **中午** (noon), **十二点** (12 always uses **二**, never ***十两***!), and **零五分** (:05). **五十分** is :50.",
      },
      {
        id: "greetings-routine-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "daily-routine",
        question: "Put these morning actions into the most logical real-life chronological order:\n1. **去上学**  2. **起床**  3. **吃早饭**  4. **刷牙洗脸**",
        options: [
          "2 → 3 → 4 → 1",
          "2 → 4 → 3 → 1",
          "4 → 2 → 3 → 1",
          "1 → 2 → 4 → 3",
        ],
        answerIndex: 1,
        hints: [
          "You have to get out of bed (起床) before brushing your teeth and washing your face (刷牙洗脸)!",
          "Going to school (去上学) comes last after breakfast (吃早饭).",
        ],
        explanation:
          "**2 → 4 → 3 → 1** represents **起床** (get up) → **刷牙洗脸** (brush teeth & wash face) → **吃早饭** (eat breakfast) → **去上学** (go to school).",
      },
      {
        id: "greetings-routine-m2-q08",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "daily-routine",
        question: "Which Mandarin phrase means 'finish school for the day' (e.g. at 3:30 pm)?",
        options: [
          "上学 (shàngxué)",
          "上课 (shàngkè)",
          "放学 (fàngxué)",
          "睡觉 (shuìjiào)",
        ],
        answerIndex: 2,
        hints: [
          "上 starts school/lessons; which verb literally means 'release from school'?",
          "Check the tones: fàngxué.",
        ],
        explanation:
          "**放学 (fàngxué)** means to finish school for the day. **上学** means to go to school, **上课** means to start/attend class, and **睡觉** means to go to bed.",
      },
      {
        id: "greetings-routine-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "introducing-yourself",
        question: "How do you say '**After finishing school**, I go home at 4:00' in natural Mandarin?",
        options: [
          "以后放学，我四点回家。",
          "放学以后，我四点回在家。",
          "以后放学，我去回家四点。",
          "放学以后，我四点回家。",
        ],
        answerIndex: 3,
        hints: [
          "Does 以后 (after) stand BEFORE or AFTER the event 放学 in Mandarin?",
          "Check the verb 回家 — does it ever take 在 in the middle?",
        ],
        explanation:
          "**放学以后，我四点回家。** places **以后** *after* **放学** ('finishing-school-afterwards') and uses clean **四点回家**. ***以后放学*** copies English word order, and ***回在家*** wrongly inserts **在**.",
      },
      {
        id: "greetings-routine-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "greetings-identity",
        question: "Which sentence correctly uses the adverb **也** (*yě*, also / too)?",
        options: [
          "我姐姐也上八年级。",
          "我姐姐上八年级也。",
          "也我姐姐上八年级。",
          "我姐姐上也八年级。",
        ],
        answerIndex: 0,
        hints: [
          "Unlike English 'too' at the end of a sentence, where must Mandarin adverbs like 也 stand?",
          "Place 也 directly after the subject (我姐姐) and right BEFORE the verb (上)!",
        ],
        explanation:
          "**我姐姐也上八年级。** places **也** immediately before the verb **上**. Putting **也** at the end (**…八年级也**) or before the subject (**也我姐姐…**) breaks Mandarin adverb placement.",
      },
      {
        id: "greetings-routine-m2-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "family-pets",
        question: "Look at the spoken tone sandhi of **一** (*yī*). In which phrase is **一** pronounced in the **rising 2nd tone (*yí*)** rather than the falling 4th tone (*yì*)?",
        options: [
          "一口人 (one family member)",
          "一个哥哥 (one older brother)",
          "一只小狗 (one puppy)",
          "一起上学 (go to school together)",
        ],
        answerIndex: 1,
        hints: [
          "Rule for 一 (yī): it becomes rising 2nd tone yí BEFORE a 4th-tone syllable, and falling 4th tone yì before 1st, 2nd or 3rd tones!",
          "Check the underlying tone of 口 (kǒu, 3rd), 个 (gè, 4th), 只 (zhī, 1st), and 起 (qǐ, 3rd).",
        ],
        explanation:
          "**一个哥哥** (*yí gè gēge*) — because **个** (*gè*) originates as a 4th tone, **一** rises to **yí**. Before **只** (1st tone) and **口 / 起** (3rd tones), **一** shifts to falling 4th tone **yì** (*yì kǒu rén, yì zhī xiǎogǒu, yìqǐ*).",
      },
      {
        id: "greetings-routine-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "greetings-identity",
        question: "Why is ***我是很高兴*** considered unnatural or wrong when saying 'I am happy'?",
        options: [
          "高兴 is a verb, so it needs 了 instead of 是.",
          "很 can only be used with negative sentences.",
          "Adjectives in Mandarin link to the subject with 很 (我很高兴), not with the noun-copula 是.",
          "高兴 can only describe teachers, not students.",
        ],
        answerIndex: 2,
        hints: [
          "What part of speech is 高兴 (gāoxìng) — a noun or an adjective?",
          "Recall the rule: 是 links nouns (我是学生), while 很 links adjectives!",
        ],
        explanation:
          "**Adjectives in Mandarin link to the subject with 很 (我很高兴), not with the noun-copula 是.** Mandarin adjectives act as stative verbs, so adding **是** creates a textbook English-interference error.",
      },
      {
        id: "greetings-routine-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clock-times",
        question: "Linlin catches the school bus at **早上六点三刻** (*zǎoshang liù diǎn sān kè*), and the ride takes **20 minutes**. At what time does she reach school?",
        options: [
          "早上六点五十分 (06:50)",
          "早上七点一刻 (07:15)",
          "早上六点三十五分 (06:35)",
          "早上七点零五分 (07:05)",
        ],
        answerIndex: 3,
        hints: [
          "First convert 六点三刻 into digital time: 3 quarters (三刻) = 3 × 15 minutes = 45 minutes.",
          "Now add 20 minutes to 06:45!",
        ],
        explanation:
          "**早上七点零五分 (07:05)** — **六点三刻** is 06:45 (three 15-minute quarters). Adding 20 minutes gives 07:05, which is commonly written with **零** (*líng*) before single-digit minutes: **七点零五分**.",
      },
      {
        id: "greetings-routine-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "introducing-yourself",
        question: "Which sentence best combines 'I get up at 6:30 am' and 'first brush my teeth, then eat breakfast'?",
        options: [
          "我早上六点半起床，先刷牙，然后吃早饭。",
          "我早上六点半起床，然后刷牙，先吃早饭。",
          "我起床早上六点半，先刷我的牙，和吃早饭。",
          "我在六点半起床，先早饭，然后刷牙。",
        ],
        answerIndex: 0,
        hints: [
          "Check the sequence connector pair for 'first… then…': 先…然后….",
          "Make sure 早上六点半 precedes 起床 without 在, and 吃早饭 keeps its verb 吃!",
        ],
        explanation:
          "**我早上六点半起床，先刷牙，然后吃早饭。** uses STPV time placement and the natural sequence pair **先…然后…** (*xiān… ránhòu…*). Reversing **然后** and **先** flips the logic, and **和** cannot link verb clauses.",
      },
      {
        id: "greetings-routine-m2-q15",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "family-pets",
        question: "Which pair of family members refers to **Dad's parents** (paternal grandfather and grandmother)?",
        options: [
          "哥哥 、 姐姐",
          "爷爷 、 奶奶",
          "爸爸 、 妈妈",
          "弟弟 、 妹妹",
        ],
        answerIndex: 1,
        hints: [
          "Look for the elder generation: one has the father component 父 on top, the other has the female radical 女.",
          "哥哥/姐姐 and 弟弟/妹妹 are siblings!",
        ],
        explanation:
          "**爷爷 、 奶奶** (*yéye, nǎinai*) mean paternal grandfather and grandmother. **爸爸、妈妈** are parents, while **哥哥、姐姐** and **弟弟、妹妹** are older and younger siblings.",
      },
      {
        id: "greetings-routine-m2-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "greetings-identity",
        question: "Both characters in **认识** (*rènshi*) share the speech radical **讠** on the left. What does **认识** mean in **认识你我很高兴**?",
        options: [
          "to say goodbye to",
          "to live next door to",
          "to know / to meet (a person)",
          "to thank politely",
        ],
        answerIndex: 2,
        hints: [
          "Think about the full set phrase 认识你我很高兴 ('Pleased to ___ you!').",
          "It describes getting acquainted with a new person through speaking (讠).",
        ],
        explanation:
          "**认识 (rènshi)** means **to know / to meet (a person)**, making **认识你我很高兴** literally 'Meeting you, I am very happy.' Students sometimes confuse **认识** with **谢谢** (thank — which also has **讠**) or **再见** (goodbye).",
      },
      {
        id: "greetings-routine-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clock-times",
        question: "Why does the time character **刻** (*kè*, 15 minutes) contain the knife radical **刂** on its right-hand side?",
        options: [
          "Because clocks in ancient Beijing were shaped like miniature swords.",
          "Because 刻 splits one hour into ten equal slices of 6 minutes each.",
          "Because the knife radical warns you to subtract minutes using 差.",
          "Because water clocks marked time with notches carved (刻) on an indicator rod; after the Qing calendar reform a day had 96 刻, so each 刻 = 15 minutes.",
        ],
        answerIndex: 3,
        hints: [
          "Recall the ancient Chinese water clock (漏刻 lòukè) from the clock-time guide!",
          "How many 15-minute quarters are in a 24-hour day (24 × 4)?",
        ],
        explanation:
          "**Water clocks marked time with notches carved (刻) on an indicator rod; after the Qing calendar reform a day had 96 刻, so each 刻 = 15 minutes** (24 hours × 4 quarters = 96 **刻**). The knife radical **刂** shows 'carving' a mark. A common mistake is thinking **刻** means 10 minutes or only pairs with **差**.",
      },
      {
        id: "greetings-routine-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "family-pets",
        question: "Which Mandarin phrase accurately translates **'two older sisters and two puppies'**?",
        options: [
          "两个姐姐和两只小狗",
          "二个姐姐和二只小狗",
          "两口姐姐和两个小狗",
          "两个姐姐和两口小狗",
        ],
        answerIndex: 0,
        hints: [
          "Before any measure word (个 or 只), must standalone '2' be 两 (liǎng) or 二 (èr)?",
          "Check the two classifiers: 个 counts specific individual relatives, while 只 counts dogs and cats!",
        ],
        explanation:
          "**两个姐姐和两只小狗** (*liǎng gè jiějie hé liǎng zhī xiǎogǒu*) uses **两** before both classifiers, **个** for individual sisters, and **只** for puppies. Using ***二个 / 二只*** is a classic **二** vs **两** error, and **口** counts total household size rather than individual sisters or pets.",
      },
      {
        id: "greetings-routine-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "daily-routine",
        question: "Which sentence follows 100% accurate STPV order for **'We eat lunch at school at 12:30 pm'**?",
        options: [
          "我们中午十二点半在学校午饭。",
          "我们在中午十二点半在学校吃午饭。",
          "我们中午十二点半在学校吃午饭。",
          "我们在学校中午十二点半吃午饭。",
        ],
        answerIndex: 2,
        hints: [
          "Check the exact STPV sequence: Subject → Time (no 在!) → Place (在学校) → Verb + Object!",
          "Make sure the meal verb 吃 (chī) is NOT dropped before 午饭!",
        ],
        explanation:
          "**我们中午十二点半在学校吃午饭。** puts Subject (**我们**) → Time (**中午十二点半**, with no **在**) → Place (**在学校**) → Verb (**吃午饭**). Dropping **吃** (***在学校午饭***), putting **在** before time (***在中午…***), or putting Place before Time (***在学校中午…***) are all high-frequency exam traps.",
      },
      {
        id: "greetings-routine-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "introducing-yourself",
        question: "A Year 8 student wrote: *我早上六点半起床。我七点吃早饭。我七点半去上学。* Which revision best fixes the choppy, repetitive **我** while keeping full grammatical accuracy?",
        options: [
          "早上六点半起床，七点吃早饭，七点半去上学。",
          "我早上六点半起床，七点吃早饭，七点半去上学。",
          "我早上六点半起床，和我七点吃早饭，和我七点半去上学。",
          "我早上六点半起床，吃早饭七点，去上学七点半。",
        ],
        answerIndex: 1,
        hints: [
          "In a topic-prominent language like Mandarin, introduce the subject 我 ONCE at the start, then let commas carry it forward!",
          "Watch out for options that misuse 和 between clauses or push clock times after verbs.",
        ],
        explanation:
          "**我早上六点半起床，七点吃早饭，七点半去上学。** establishes **我** once as the topic and drops redundant **我** across comma-linked clauses. Deleting the opening **我** leaves the speaker unspecified out of context, ***和我…*** misuses **和** to link verb clauses, and **吃早饭七点** reverses Mandarin time-before-verb order.",
      },
    ],
  },
  {
    id: "greetings-routine-m3",
    title: "Paper 3 · Reading Comprehension & IGCSE Traps",
    questions: [
      {
        id: "greetings-routine-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "introducing-yourself",
        question:
          "Read this message from a penpal:\n> **你好！我叫张文博，今年十三岁，是中国人，现在跟爸爸妈妈一起住在新加坡。我是独生子，没有兄弟姐妹，可是我家养了一只可爱的小白猫。**\n\nHow many **people** live in Zhang Wenbo's household?",
        options: [
          "Four people",
          "Two people",
          "Three people",
          "Five people",
        ],
        answerIndex: 2,
        hints: [
          "Look carefully at 跟爸爸妈妈一起住 and 没有兄弟姐妹 (no brothers or sisters).",
          "Don't count the pet cat (小白猫) as a person!",
        ],
        explanation:
          "**Three people** — Wenbo lives with his dad and mum (**爸爸妈妈**), and **没有兄弟姐妹** confirms he has no siblings (**独生子** = only child). The white cat (**一只小白猫**) is a pet, not counted in **几口人**!",
      },
      {
        id: "greetings-routine-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "daily-routine",
        question:
          "Read Meimei's afternoon schedule:\n> **我们下午三点一刻放学。我四点回到家，先喝一杯牛奶，四点半开始做作业，晚上六点半跟家人一起吃晚饭。**\n\nWhat does Meimei do at **4:30 pm**?",
        options: [
          "She finishes school.",
          "She arrives home and drinks milk.",
          "She eats dinner with her family.",
          "She starts doing her homework.",
        ],
        answerIndex: 3,
        hints: [
          "Match each time marker to the action right AFTER it!",
          "Find 四点半 in the passage and read the verb phrase immediately following it.",
        ],
        explanation:
          "**She starts doing her homework** — **四点半开始做作业** means she starts homework at 4:30. She finishes school at 3:15 (**三点一刻**), gets home at 4:00 (**四点**), and eats dinner at 6:30 (**六点半**).",
      },
      {
        id: "greetings-routine-m3-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "greetings-identity",
        question: "If a classmate steps on your foot by accident and says **对不起！** (*Duìbuqǐ!*), what should you reply?",
        options: [
          "没关系！ (Méi guānxi!)",
          "不客气！ (Bú kèqi!)",
          "请问！ (Qǐngwèn!)",
          "早上好！ (Zǎoshang hǎo!)",
        ],
        answerIndex: 0,
        hints: [
          "对不起 means 'I'm sorry'.",
          "Distinguish 'It doesn't matter / No problem' from 'You're welcome'!",
        ],
        explanation:
          "**没关系！ (Méi guānxi!)** ('No problem / It doesn't matter') is the natural paired response to **对不起** (sorry). **不客气** replies to **谢谢** (thank you).",
      },
      {
        id: "greetings-routine-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "greetings-identity",
        question: "You want to write about your older sister: 'She is 15 years old this year.' Which pronoun character MUST you choose?",
        options: [
          "他今年十五岁。",
          "她今年十五岁。",
          "你今年十五岁。",
          "我今年十五岁。",
        ],
        answerIndex: 1,
        hints: [
          "Both 'he' and 'she' sound like tā in spoken Mandarin, so look closely at the left-hand radical!",
          "Which character has the female radical 女 on the left?",
        ],
        explanation:
          "**她今年十五岁。** uses **她** (*tā*, she) with the female radical **女** to refer to an older sister. **他** (*tā*) has the standing person radical **亻** and refers to 'he/him'.",
      },
      {
        id: "greetings-routine-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clock-times",
        question: "Which of these four Mandarin time expressions represents the **EARLIEST** time in a single day?",
        options: [
          "上午九点一刻",
          "早上七点半",
          "早上差一刻七点",
          "早上七点零五分",
        ],
        answerIndex: 2,
        hints: [
          "Convert all four options into 24-hour digital times first!",
          "Pay close attention to 差一刻七点: does 差 subtract 15 minutes from 7:00 or add to it?",
        ],
        explanation:
          "**早上差一刻七点** is **06:45** ('a quarter short of 7:00 am'), making it earlier than **早上七点零五分** (07:05), **早上七点半** (07:30), and **上午九点一刻** (09:15).",
      },
      {
        id: "greetings-routine-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "daily-routine",
        question: "Spot the **ONE grammatically flawless** Mandarin routine sentence below:",
        options: [
          "我每天早上七点早饭。",
          "弟弟晚上九点半在床睡觉。",
          "姐姐下午四点去回家。",
          "我们上午八点半上中文课。",
        ],
        answerIndex: 3,
        hints: [
          "Check if a meal sentence is missing its verb 吃, or if 回家 has an extra 去.",
          "Remember that 上课 is separable, allowing 中文 (Chinese) to sit neatly between 上 and 课!",
        ],
        explanation:
          "**我们上午八点半上中文课。** correctly inserts **中文** inside separable **上课** after the big-to-small time **上午八点半**. ***七点早饭*** forgets the verb **吃**, ***在床睡觉*** needs the locative **上** (**在床上睡觉**), and ***去回家*** wrongly adds **去** before **回家**.",
      },
      {
        id: "greetings-routine-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "greetings-identity",
        question: "Which question-and-answer pair is **100% grammatical**?",
        options: [
          "你是八年级的学生吗？——是的，我是。",
          "你是哪国人吗？——我是新加坡人。",
          "你今年几岁吗？——我十二岁。",
          "他是谁吗？——他是我哥哥。",
        ],
        answerIndex: 0,
        hints: [
          "Check the 吗 rule: 吗 ONLY goes on statements turned into yes/no questions!",
          "Eliminate any question that combines 吗 with 哪, 几, or 谁.",
        ],
        explanation:
          "**你是八年级的学生吗？——是的，我是。** is a genuine yes/no question, so **吗** is right at home. The other three illegally attach **吗** onto sentences that already contain wh-words (**哪国, 几, 谁**).",
      },
      {
        id: "greetings-routine-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "family-pets",
        question:
          "Examine the radical clues inside these four characters from our topic:\n- **妈** (*mā*)   **姓** (*xìng*)   **家** (*jiā*)   **问** (*wèn*)\n\nWhich explanation of a character's structure is **ACCURATE**?",
        options: [
          "问 puts 日 (sun) inside 门 (door) because people ask questions in the morning.",
          "家 puts 豕 (pig) under 宀 (roof) because keeping livestock under a roof meant a settled household.",
          "妈 uses 马 (horse) for meaning because mothers rode horses in ancient China.",
          "姓 uses 心 (heart) on the left to show family love.",
        ],
        answerIndex: 1,
        hints: [
          "Check each radical carefully: what is inside 门 in 问? Why is 马 in 妈 (sound vs meaning)?",
          "Recall what animal 豕 represents underneath the roof radical 宀 in 家!",
        ],
        explanation:
          "**家 puts 豕 (pig) under 宀 (roof)** to represent a settled home. In **问**, **口** (mouth, not sun!) sits inside **门** (door); in **妈**, **马** (*mǎ*) provides the *sound*, not the meaning; and **姓** uses **女 + 生**, not **心**.",
      },
      {
        id: "greetings-routine-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clock-times",
        question: "Why do Mandarin speakers say **两点** (*liǎng diǎn*) for 2:00, yet **十二点** (*shí'èr diǎn*) for 12:00 and **二十分** (*èrshí fēn*) for 20 minutes?",
        options: [
          "Because 点 can never appear with 二 in any number.",
          "Because 下午 requires 两 while 早上 requires 二.",
          "Because standalone 2 before a classifier/unit uses 两, whereas multi-digit numbers (12, 20, 22) keep 二.",
          "Because 十二点 is only used in written Chinese, never spoken.",
        ],
        answerIndex: 2,
        hints: [
          "Compare standalone '2' + unit (两点) with numbers like 12 (十二) and 20 (二十).",
          "Does Mandarin ever say *十两* or *两十*?",
        ],
        explanation:
          "**Standalone 2 before a classifier/unit uses 两, whereas multi-digit numbers (12, 20, 22) keep 二.** Mandarin never says ***十两*** or ***两十***, so 12:20 is **十二点二十分** while 2:00 is **两点**.",
      },
      {
        id: "greetings-routine-m3-q10",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "greetings-identity",
        question: "You want to politely ask a security uncle at Sentosa (**圣淘沙**) what time it is. How should you begin your question?",
        options: [
          "不客气，现在几点？",
          "再见，现在几点？",
          "没关系，现在几点？",
          "请问，现在几点？",
        ],
        answerIndex: 3,
        hints: [
          "Which two-character phrase literally means 'please allow me to ask / excuse me, may I ask'?",
          "Look for 请 (please) + 问 (ask).",
        ],
        explanation:
          "**请问，现在几点？** (*Qǐngwèn, xiànzài jǐ diǎn?*) opens politely with **请问** ('Excuse me, may I ask…'). **不客气** = you're welcome, **再见** = goodbye, and **没关系** = no problem.",
      },
      {
        id: "greetings-routine-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "introducing-yourself",
        question:
          "Read this excerpt from Leo's self-introduction:\n> **我爸爸是英国人，妈妈是新加坡人。我有一个哥哥，他今年十五岁，上十年级；我十二岁，上八年级。我们每天早上六点四十五分一起吃早饭。**\n\nWhich detail is **CONFIRMED** by the passage?",
        options: [
          "Leo is 3 years younger than his older brother, and they eat breakfast together at 6:45 am.",
          "Leo and his brother are in the same school grade.",
          "Both of Leo's parents are British.",
          "Leo eats breakfast alone at 6:15 am.",
        ],
        answerIndex: 0,
        hints: [
          "Compare the brother's age (十五岁 = 15) with Leo's age (十二岁 = 12).",
          "Convert 六点四十五分 into digital time and check 一起 (together).",
        ],
        explanation:
          "**Leo is 3 years younger than his older brother (15 − 12 = 3), and they eat breakfast together at 6:45 am** (**六点四十五分一起吃早饭**). His dad is British while his mum is Singaporean, and his brother is in Year 10 (**十年级**).",
      },
      {
        id: "greetings-routine-m3-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "family-pets",
        question: "Which verb specifically means 'to keep / raise' when talking about family pets (**我家___了一只小狗**)?",
        options: [
          "住 (zhù)",
          "养 (yǎng)",
          "姓 (xìng)",
          "叫 (jiào)",
        ],
        answerIndex: 1,
        hints: [
          "住 means to live/reside, 姓 is surname, and 叫 is to be called.",
          "Look for the verb with 羊 (sheep) on top, originally meaning to tend/raise animals!",
        ],
        explanation:
          "**养 (yǎng)** means to keep or raise pets/animals (**养宠物 / 养了一只小狗**). **住** means to live in a place, **姓** means to be surnamed, and **叫** means to be called.",
      },
      {
        id: "greetings-routine-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "daily-routine",
        question: "An IGCSE roleplay card asks: **你每天晚上几点睡觉？** Which reply directly and accurately answers the examiner?",
        options: [
          "我每天早上六点半睡觉。",
          "我睡觉在晚上九点半。",
          "我每天晚上九点半睡觉。",
          "我是晚上九点半起床。",
        ],
        answerIndex: 2,
        hints: [
          "Mirror the examiner's sentence frame: swap 你 → 我, and replace 几点 with a sensible bedtime!",
          "Keep 晚上九点半 BEFORE 睡觉 with no 在.",
        ],
        explanation:
          "**我每天晚上九点半睡觉。** mirrors the prompt's exact STPV frame and gives a sensible evening bedtime (9:30 pm). **早上六点半** is early morning, **睡觉在…** breaks word order, and **起床** means getting up.",
      },
      {
        id: "greetings-routine-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "introducing-yourself",
        question: "Which sentence connects two clauses smoothly **WITHOUT** falling into any English-to-Mandarin grammar trap?",
        options: [
          "我没有哥哥，和我不有弟弟。",
          "我是十三岁，可是我妹妹是十岁。",
          "在早上七点我吃早饭，以后我去上学。",
          "我没有哥哥，也没有弟弟，只有一个妹妹。",
        ],
        answerIndex: 3,
        hints: [
          "Check every sentence for classic traps: *不有*, *是 + age*, *在 + clock time*, and standalone *以后 + clause*.",
          "Look at how 没有哥哥，也没有弟弟 uses 也 before the second 没有!",
        ],
        explanation:
          "**我没有哥哥，也没有弟弟，只有一个妹妹。** ('I don't have an older brother, nor do I have a younger brother; I only have one younger sister') is 100% idiomatic. The distractors commit classic errors: ***和 / 不有***, ***是十三岁***, and ***在早上七点***.",
      },
      {
        id: "greetings-routine-m3-q15",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clock-times",
        question: "Which Mandarin word means **noon / midday** (around 12:00–1:00 pm)?",
        options: [
          "早上 (zǎoshang)",
          "中午 (zhōngwǔ)",
          "下午 (xiàwǔ)",
          "晚上 (wǎnshang)",
        ],
        answerIndex: 1,
        hints: [
          "午 (wǔ) means noon: 上午 is before noon, 下午 is after noon.",
          "Which character means 'middle'?",
        ],
        explanation:
          "**中午 (zhōngwǔ)** literally means 'middle of noon' (midday). **早上** is early morning, **下午** is afternoon, and **晚上** is evening.",
      },
      {
        id: "greetings-routine-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "greetings-identity",
        question: "At 9:45 pm, right before turning off her bedside lamp to sleep, Meimei texts a friend. Which phrase specifically means **'Goodnight'** (before bed) rather than an evening arrival greeting?",
        options: [
          "晚安！ (Wǎn'ān!)",
          "晚上好！ (Wǎnshang hǎo!)",
          "下午好！ (Xiàwǔ hǎo!)",
          "早上好！ (Zǎoshang hǎo!)",
        ],
        answerIndex: 0,
        hints: [
          "晚上好 is used when greeting someone you meet in the evening ('Good evening!').",
          "Look for the two-character phrase combining 晚 (evening/night) + 安 (peaceful/safe)!",
        ],
        explanation:
          "**晚安！ (Wǎn'ān!)** means 'Goodnight' when parting for sleep. A frequent learner trap is saying **晚上好！** ('Good evening') at bedtime, which is actually an opening greeting when meeting someone in the evening.",
      },
      {
        id: "greetings-routine-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "family-pets",
        question:
          "Read Anna's introduction carefully:\n> **大家好！我姓陈，叫陈安娜。我家有四口人：爸爸、妈妈、弟弟和我。我弟弟今年十岁，上五年级，他很喜欢我们家的两只白猫。**\n\nWhich statement is **NOT** true according to the passage?",
        options: [
          "Anna's surname is Chen (陈).",
          "Anna's younger brother is ten years old and in Year 5.",
          "Anna has an older brother as well as a younger brother.",
          "Anna's family keeps two white cats.",
        ],
        answerIndex: 2,
        hints: [
          "Check the headcount (四口人 = 4 people) and every sibling mentioned after 爸爸、妈妈.",
          "Look closely at 弟弟 (younger brother) — is 哥哥 (older brother) ever mentioned?",
        ],
        explanation:
          "**Anna has an older brother as well as a younger brother** is false — her four-person family consists of Dad, Mum, one younger brother (**弟弟**), and herself (**我**), with no older brother (**哥哥**). Students often mix up **哥哥** and **弟弟** under exam time pressure.",
      },
      {
        id: "greetings-routine-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clock-times",
        question: "A Year 8 Chinese lesson starts at **上午九点一刻** (*shàngwǔ jiǔ diǎn yí kè*) and lasts **40 minutes**. Written with **差** (*chà*), at what time does the lesson end?",
        options: [
          "上午差五分九点",
          "上午十点零五分",
          "上午九点五十分",
          "上午差五分十点",
        ],
        answerIndex: 3,
        hints: [
          "First convert 九点一刻 into digital time (09:15) and add 40 minutes.",
          "Once you have 09:55, express it as '5 minutes short of the UPCOMING hour (10:00)' using 差!",
        ],
        explanation:
          "**上午差五分十点** (*shàngwǔ chà wǔ fēn shí diǎn*) = 09:55 ('5 minutes short of 10:00 am'): 09:15 + 40 min = 09:55. The classic trap is picking **上午差五分九点** (which means 08:55, subtracting from 9 instead of 10) or **十点零五分** (10:05).",
      },
      {
        id: "greetings-routine-m3-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "daily-routine",
        question:
          "Read Xiaomei's morning timetable:\n> **小美每天早上六点半起床，先洗脸刷牙，七点吃早饭，七点二十五分坐校车去上学，八点开始上课。**\n\nWhat does Xiaomei do immediately **after** getting up (**起床**) and **before** eating breakfast (**吃早饭**)?",
        options: [
          "She washes her face and brushes her teeth.",
          "She takes the school bus to school.",
          "She starts her morning lessons.",
          "She does her homework at home.",
        ],
        answerIndex: 0,
        hints: [
          "Find 起床 (get up) and 吃早饭 (eat breakfast) in the passage and read the exact four characters between them!",
          "Look at the connector 先 (xiān, first) right after 起床.",
        ],
        explanation:
          "**She washes her face and brushes her teeth** (**先洗脸刷牙**). Watching the sequence marker **先** (*xiān*) prevents confusing her pre-breakfast routine with **坐校车去上学** (7:25 am) or **开始上课** (8:00 am).",
      },
      {
        id: "greetings-routine-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "introducing-yourself",
        question:
          "An IGCSE prompt asks Ben to include four bullets: (1) name & age, (2) nationality & where he lives, (3) family & pets, (4) what time school finishes.\nRead Ben's draft:\n> **大家好！我叫本，今年十三岁。我是英国人，住在新加坡，上八年级。我家有四口人：爸爸、妈妈、妹妹和我，我们还养了一只小狗。我每天早上六点半起床，七点半去上学。**\n\nWhich required bullet did Ben **FORGET** to cover?",
        options: [
          "His nationality and where he lives.",
          "What time he finishes school (放学).",
          "Whether his family keeps any pets.",
          "His age and school year.",
        ],
        answerIndex: 1,
        hints: [
          "Tick off each of the four prompt bullets directly against Ben's Chinese sentences!",
          "Check his last sentence carefully: he mentions 起床 (get up) and 去上学 (go to school) — what school-day event is missing?",
        ],
        explanation:
          "**What time he finishes school (放学)** is missing: Ben covered name/age (**本，十三岁**), nationality/home (**英国人，住在新加坡**), and family/pets (**四口人，一只小狗**), plus wake-up and going to school, but forgot **放学**. Skipping a single prompt bullet is one of the fastest ways to lose IGCSE Communication marks.",
      },
    ],
  },
  {
    id: "greetings-routine-m4",
    title: "Paper 4 · Polite Exchanges, Classifiers & Time",
    questions: [
      {
        id: "greetings-routine-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "greetings-identity",
        question: "In Singapore schools and neighbourhoods, people often shorten **早上好** (*zǎoshang hǎo*) to a crisp one-character morning greeting. How would you warmly greet Teacher Chen (**陈老师**) in the morning using this shortened form?",
        options: [
          "老师陈晚！ (Lǎoshī Chén wǎn!)",
          "陈老师差！ (Chén lǎoshī chà!)",
          "陈老师早！ (Chén lǎoshī zǎo!)",
          "陈老师忙！ (Chén lǎoshī máng!)",
        ],
        answerIndex: 2,
        hints: [
          "Put the surname 陈 BEFORE the title 老师.",
          "Take the very first character of 早上好 (early morning)!",
        ],
        explanation:
          "**陈老师早！ (Chén lǎoshī zǎo!)** puts the surname before the title and shortens **早上好** to **早** (*zǎo*). **老师陈晚！** both reverses surname/title order and uses **晚** (evening/late), while **差** means 'short of' and **忙** means 'busy'.",
      },
      {
        id: "greetings-routine-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "greetings-identity",
        question: "The character **姓** (*xìng*, surname) combines the female radical **女** (*nǚ*) with **生** (*shēng*, birth). What historical clue does this character structure preserve?",
        options: [
          "Ancient Chinese clan surnames were passed down through the mother's line.",
          "Only girls and mothers carried surnames in Mandarin.",
          "Chinese surnames are always written after the given name.",
          "The verb 姓 must always be followed by the particle 吗.",
        ],
        answerIndex: 0,
        hints: [
          "Look closely at the two parts of 姓: 女 (woman/mother) + 生 (born from).",
          "Recall what the guide notes about prehistoric Chinese clans!",
        ],
        explanation:
          "**Ancient Chinese clan surnames were passed down through the mother's line** (matrilineal clans — literally 'born from a woman/mother'). A common misconception is assuming Chinese surnames go at the end like English surnames, when in fact **姓** always comes first.",
      },
      {
        id: "greetings-routine-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "greetings-identity",
        question: "Which sentence accurately translates **'We are Year 8 students'** using the plural pronoun suffix **们** (*men*)?",
        options: [
          "你们是八年级的学生。",
          "他们是八年级的学生。",
          "我是八年级的学生。",
          "我们是八年级的学生。",
        ],
        answerIndex: 3,
        hints: [
          "Adding 们 (men) to 我 (I), 你 (you), or 他 (he) makes them plural.",
          "Choose the plural of 我 ('we')!",
        ],
        explanation:
          "**我们是八年级的学生。** (*Wǒmen shì bā niánjí de xuésheng.*) uses **我们** (we) and links the noun phrase **八年级的学生** cleanly with **是**. **你们** means 'you (plural)', **他们** means 'they', and **我** is singular 'I'.",
      },
      {
        id: "greetings-routine-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "greetings-identity",
        question: "How do you turn the statement **他住在新加坡。** (*He lives in Singapore.*) into a natural **yes/no question** ('Does he live in Singapore?')?",
        options: [
          "他住在哪儿新加坡？",
          "他住在新加坡吗？",
          "他住在新加坡呢？",
          "吗他住在新加坡？",
        ],
        answerIndex: 1,
        hints: [
          "Keep the statement's word order completely unchanged and add the yes/no question particle at the very end!",
          "Distinguish 吗 (yes/no question) from 呢 (bounce-back 'what about…?').",
        ],
        explanation:
          "**他住在新加坡吗？** (*Tā zhù zài Xīnjiāpō ma?*) attaches **吗** to the end of the statement without changing word order. Putting **吗** at the front copies English auxiliary-verb fronting, while **呢** asks 'And what about…?' rather than a yes/no question.",
      },
      {
        id: "greetings-routine-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "family-pets",
        question: "In reduplicated family nouns like **爸爸** (*bàba*), **妈妈** (*māma*), **哥哥** (*gēge*), and **姐姐** (*jiějie*), how is the **second** syllable pronounced in natural Mandarin speech?",
        options: [
          "Rising 2nd tone",
          "Falling 4th tone",
          "Light neutral tone (no tone mark)",
          "High flat 1st tone",
        ],
        answerIndex: 2,
        hints: [
          "Look closely at the Pinyin spelling of bàba, māma, gēge, and jiějie.",
          "Notice that only the FIRST syllable carries a tone mark!",
        ],
        explanation:
          "The second syllable is pronounced in a **light neutral tone (no tone mark)**: *bàba, māma, gēge, jiějie, dìdi, mèimei, yéye, nǎinai*. Stressing both syllables with full tones (*māmā* or *bàbà*) is a common beginner pronunciation trap.",
      },
      {
        id: "greetings-routine-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "family-pets",
        question: "How do the components inside the character **妹** (*mèi*, younger sister) help you tell **妹妹** apart from **姐姐** (*jiějie*, older sister)?",
        options: [
          "The right part 未 means 'already grown up', showing she is the oldest sibling.",
          "The right part 未 means 'male', showing she has an older brother.",
          "The right part 未 means 'pet', showing she loves small animals.",
          "The right part 未 (wèi, 'not yet') shows a shorter top branch — reminding you she is not yet grown, the younger sister.",
        ],
        answerIndex: 3,
        hints: [
          "Split 妹 into left radical 女 (female) + right component 未 (wèi).",
          "Recall the guide's mnemonic for 女 + 未!",
        ],
        explanation:
          "**The right part 未 (wèi, 'not yet') shows a shorter top branch — reminding you she is not yet grown, the younger sister.** Confusing **妹妹** and **姐姐** is a classic Year 8 error; **女 + 未** locks in 'younger sister' visually.",
      },
      {
        id: "greetings-routine-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "family-pets",
        question: "Which Mandarin sentence accurately says **'My dad is Chinese, and my mum is British'** without falling into the **和** (*hé*) clause-linking trap?",
        options: [
          "我爸爸是中国人，妈妈是英国人。",
          "我爸爸是中国人，和妈妈是英国人。",
          "我爸爸是中国人，不有英国人。",
          "我爸爸是中国人，妈妈英国人吗。",
        ],
        answerIndex: 0,
        hints: [
          "Look at the two halves: 'My dad is Chinese' and 'Mum is British' are two full verb clauses (each has 是).",
          "Can 和 (hé) EVER join two full clauses in Mandarin?",
        ],
        explanation:
          "**我爸爸是中国人，妈妈是英国人。** cleanly separates the two clauses with a comma instead of misusing **和**. Inserting **和** between clauses (***…，和妈妈是英国人***) is one of the most frequent English-to-Mandarin traps; ***不有*** is ungrammatical, and the closing **吗** turns a statement into an accidental question.",
      },
      {
        id: "greetings-routine-m4-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "family-pets",
        question:
          "Read Li Ming's statement carefully:\n> **李明说：“我家里有爸爸、妈妈、爷爷、奶奶和我，没有兄弟姐妹。我们还养了三只猫和一只狗。”**\n\nIf someone asks **李明家有几口人？**, which answer is accurate?",
        options: [
          "九口人 (nine people)",
          "五口人 (five people)",
          "四口人 (four people)",
          "六口人 (six people)",
        ],
        answerIndex: 1,
        hints: [
          "Count ONLY the people in the household: 爸爸, 妈妈, 爷爷, 奶奶, and 李明 himself (我)!",
          "Do NOT add the three cats and one dog into 口人!",
        ],
        explanation:
          "**五口人 (five people)** — Dad, Mum, Grandpa, Grandma, and Li Ming (**我**) make 5 people. Adding the 4 pets produces the trap answer **九口人**, while forgetting to count Li Ming himself gives the trap answer **四口人**.",
      },
      {
        id: "greetings-routine-m4-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clock-times",
        question: "Which 24-hour digital clock display matches **晚上十点一刻** (*wǎnshang shí diǎn yí kè*)?",
        options: [
          "10:15",
          "22:45",
          "22:30",
          "22:15",
        ],
        answerIndex: 3,
        hints: [
          "晚上 means evening/night, so 十点 is 10:00 pm (22:00 in 24-hour time).",
          "一刻 (yí kè) is one quarter of an hour (15 minutes).",
        ],
        explanation:
          "**22:15** — **晚上十点** = 22:00 and **一刻** = :15. **10:15** ignores **晚上** (making it morning), **22:30** is **晚上十点半**, and **22:45** is **晚上十点三刻**.",
      },
      {
        id: "greetings-routine-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clock-times",
        question: "Which Mandarin time phrase correctly translates **2:20 pm** without making a **两** vs **二** mistake?",
        options: [
          "下午二点二十分",
          "下午两点两十分",
          "下午两点二十分",
          "两点二十分下午",
        ],
        answerIndex: 2,
        hints: [
          "Put the time-of-day label (下午) FIRST, before the hour!",
          "Use 两 for standalone 2 o'clock (两点), but keep 二 inside multi-digit 20 (二十分)!",
        ],
        explanation:
          "**下午两点二十分** (*xiàwǔ liǎng diǎn èrshí fēn*) uses big-to-small order (**下午** first), **两点** for 2 o'clock, and **二十分** for :20. ***二点*** wrongly uses **二** for 2:00, ***两十分*** invents a non-existent word for 20, and **两点二十分下午** copies English order.",
      },
      {
        id: "greetings-routine-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clock-times",
        question: "Look at the sun radical **日** (*rì*) inside **早** (*zǎo*, early morning). Which visual memory clue from our guide matches the structure of **早**?",
        options: [
          "The sun (日) sitting right above the horizon or treetop (十) pictures early morning.",
          "The sun (日) hiding under a roof (宀) pictures bedtime.",
          "An eye (目) drooping downward (垂) pictures waking up.",
          "Two mouths (口) stacked together picture breakfast time.",
        ],
        answerIndex: 0,
        hints: [
          "Look at the two parts of 早 from top to bottom: 日 (sun) over 十 (horizon/treetop).",
          "Remember that 目 + 垂 belongs to 睡 (sleep), not 早!",
        ],
        explanation:
          "**The sun (日) sitting right above the horizon or treetop (十) pictures early morning.** Confusing **日** (sun, one middle stroke) with **目** (eye, two middle strokes, used in **睡**) is a common character-recognition trap.",
      },
      {
        id: "greetings-routine-m4-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clock-times",
        question: "Why do Mandarin speakers say **三点半** (*sān diǎn bàn*) for 3:30 instead of saying ***三点两刻***?",
        options: [
          "Because 两 can never stand in front of a clock unit.",
          "Because Mandarin always uses 半 (half) for 30 minutes past the hour rather than counting two quarters.",
          "Because 一刻 equals 30 minutes, so two quarters would mean a full hour.",
          "Because 刻 is only allowed for evening times after 6:00 pm.",
        ],
        answerIndex: 1,
        hints: [
          "Remember our clock quarters: :15 = 一刻, :30 = 半, :45 = 三刻.",
          "Does English usually say 'two quarters past three', or 'half past three'?",
        ],
        explanation:
          "**Mandarin always uses 半 (half) for 30 minutes past the hour rather than counting two quarters.** Learners who over-apply **一刻** (:15) and **三刻** (:45) sometimes invent ***两刻*** for :30, which is unnatural in spoken and written Mandarin.",
      },
      {
        id: "greetings-routine-m4-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "daily-routine",
        question: "In Singapore schools and hawker menus, you often see **吃早餐** (*chī zǎocān*) and **吃午餐** (*chī wǔcān*) alongside **吃早饭** and **吃午饭**. What does **吃午餐** mean?",
        options: [
          "to eat lunch",
          "to eat breakfast",
          "to eat dinner",
          "to finish school",
        ],
        answerIndex: 0,
        hints: [
          "Look at the middle character 午 (wǔ) — the exact same character in 中午 (noon) and 午饭!",
          "餐 (cān) simply means 'meal', just like 饭 (fàn).",
        ],
        explanation:
          "**to eat lunch** — **午** (*wǔ*) means noon/midday, so **吃午餐** is the Singapore-common equivalent of **吃午饭**. Students sometimes confuse **早** (morning, breakfast) with **午** (noon, lunch) or **晚** (evening, dinner).",
      },
      {
        id: "greetings-routine-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "daily-routine",
        question: "What does the Singapore school-day sentence **我坐校车去上学** (*Wǒ zuò xiàochē qù shàngxué*) mean?",
        options: [
          "I walk home after finishing school.",
          "I wait for my older brother at the school gate.",
          "I do homework on the school bus.",
          "I take the school bus to go to school.",
        ],
        answerIndex: 3,
        hints: [
          "Break down the two parts: 坐校车 (ride/take the school bus) + 去上学 (go to school).",
          "Look at 校 (school) + 车 (vehicle) = school bus!",
        ],
        explanation:
          "**I take the school bus to go to school.** **坐** (*zuò*) means 'to ride/take transport', **校车** (*xiàochē*) is 'school bus', and **去上学** is 'go to school'. Confusing **上学** (go to school) with **放学** (finish school) or **回家** (go home) leads to the wrong travel direction.",
      },
      {
        id: "greetings-routine-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "daily-routine",
        question: "Identify the **ONE** sentence below where **在** (*zài*) is used **grammatically**:",
        options: [
          "我在七点吃早饭。",
          "我下午四点回在家。",
          "我哥哥在新加坡上十年级。",
          "我在每天早上六点半起床。",
        ],
        answerIndex: 2,
        hints: [
          "Recall the golden rule for 在: save 在 for PLACES (在新加坡, 在家, 在学校) — NEVER before clock times!",
          "Also check whether 回家 ever allows 在 between 回 and 家.",
        ],
        explanation:
          "**我哥哥在新加坡上十年级。** ('My older brother attends Year 10 in Singapore') correctly places **在** before a location (**新加坡**) right before the verb **上**. ***在七点*** and ***在每天早上…*** commit the classic 'at + time' **在** error, and ***回在家*** wrongly splits **回家**.",
      },
      {
        id: "greetings-routine-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "daily-routine",
        question: "Read this example from our vocabulary list: **弟弟晚上九点就睡觉。** (*Dìdi wǎnshang jiǔ diǎn jiù shuìjiào.*) What extra nuance does **就** (*jiù*) express before **睡觉**?",
        options: [
          "It shows he refuses to go to sleep at 9:00 pm.",
          "It highlights that 9:00 pm is early ('as early as 9:00 pm').",
          "It turns the statement into a polite yes/no question.",
          "It means 'after waking up' instead of going to bed.",
        ],
        answerIndex: 1,
        hints: [
          "Compare a Year 8 student's bedtime with a younger brother's 9:00 pm bedtime.",
          "Placed right after a time phrase and before a verb, 就 emphasises earliness or promptness!",
        ],
        explanation:
          "**It highlights that 9:00 pm is early ('as early as 9:00 pm').** Putting **就** (*jiù*) between the time and the verb adds natural Year 8 fluency. Learners sometimes mistake **就** for a negative marker or question particle.",
      },
      {
        id: "greetings-routine-m4-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "introducing-yourself",
        question: "Which sentence puts the connector **还** (*hái*, also / in addition) in the **ONLY** grammatical slot when adding a pet to your self-introduction?",
        options: [
          "我家养了一只猫还。",
          "还我家养了一只猫。",
          "我家养还了一只猫。",
          "我家还养了一只猫。",
        ],
        answerIndex: 3,
        hints: [
          "Just like 也 (yě), 还 (hái) is an adverb — where do Mandarin adverbs sit relative to the subject and verb?",
          "Place 还 AFTER the subject (我家) and directly BEFORE the verb (养)!",
        ],
        explanation:
          "**我家还养了一只猫。** (*Wǒ jiā hái yǎng le yì zhī māo.*) puts **还** directly before the verb **养**. Putting **还** at the end (copying English 'too') or in front of the subject (copying English 'Also, my family…') breaks Mandarin adverb word order.",
      },
      {
        id: "greetings-routine-m4-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "introducing-yourself",
        question: "Choose the best connector to complete this contrast sentence: **我是英国人，___我现在住在新加坡。** (*I am British, ___ I currently live in Singapore.*)",
        options: [
          "可是 (kěshì)",
          "然后 (ránhòu)",
          "以后 (yǐhòu)",
          "请问 (qǐngwèn)",
        ],
        answerIndex: 0,
        hints: [
          "Look at the relationship between being British and living in Singapore — it is a contrast ('but / however').",
          "Separate 'but' (可是/但是) from 'then' (然后) and 'after' (以后)!",
        ],
        explanation:
          "**可是 (kěshì)** means 'but / however', contrasting British nationality with living in Singapore. **然后** means 'then/afterwards' (sequence, not contrast), **以后** goes *after* an event ('after…'), and **请问** means 'Excuse me, may I ask…'.",
      },
      {
        id: "greetings-routine-m4-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "introducing-yourself",
        question: "In Mandarin, the possessive particle **的** (*de*) is frequently omitted with close family members and one's home. Which pair sounds the most natural in a Year 8 self-introduction?",
        options: [
          "我的的爸爸 · 我的的家",
          "我爸爸 · 我家",
          "爸爸我 · 家我",
          "我的是爸爸 · 我的是家",
        ],
        answerIndex: 1,
        hints: [
          "Compare English 'my dad / my home' with natural Mandarin expressions like 我家有四口人.",
          "Keep the possessor (我) BEFORE the noun (爸爸, 家), simply dropping 的!",
        ],
        explanation:
          "**我爸爸 · 我家** (*wǒ bàba · wǒ jiā*) drops **的** cleanly while keeping the possessor before the noun. Reversing the order (**爸爸我**) breaks Chinese modifier-before-noun structure, and stacking **的** or **是** is ungrammatical.",
      },
      {
        id: "greetings-routine-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "introducing-yourself",
        question: "You finish your Year 8 self-introduction speech to a new class. Which closing line meaning **'I am very pleased to meet everyone!'** is completely accurate?",
        options: [
          "认识大家我是高兴！",
          "认识大家很高兴我！",
          "认识大家我很高兴！",
          "高兴认识我大家！",
        ],
        answerIndex: 2,
        hints: [
          "Frame the topic first: 认识大家 (meeting everyone), then Subject + 很 + Adjective!",
          "Watch out for the classic 是-before-adjective trap (*我是高兴*)!",
        ],
        explanation:
          "**认识大家我很高兴！** (*Rènshi dàjiā wǒ hěn gāoxìng!*) sets **认识大家** as the topic and links **我** to the adjective **高兴** with **很**. Writing ***我是高兴*** wrongly inserts **是** before an adjective, and **很高兴我** scrambles subject-predicate order.",
      },
    ],
  },
  {
    id: "greetings-routine-m5",
    title: "Paper 5 · Singapore School Life & Grammar Diagnosis",
    questions: [
      {
        id: "greetings-routine-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "greetings-identity",
        question: "You stand at the front of your Year 8 classroom to give a self-introduction to all your classmates at once. Which opening greeting means **'Hello, everyone!'**?",
        options: [
          "再见大家！ (Zàijiàn dàjiā!)",
          "大家好！ (Dàjiā hǎo!)",
          "大家不客气！ (Dàjiā bú kèqi!)",
          "大家请问！ (Dàjiā qǐngwèn!)",
        ],
        answerIndex: 1,
        hints: [
          "大家 (dàjiā) means 'everyone'.",
          "Just like 你好 (nǐ hǎo) puts the addressee before 好, put 大家 before 好!",
        ],
        explanation:
          "**大家好！ (Dàjiā hǎo!)** literally means 'Everyone, good!' and is the standard, warm opener for class speeches and introductions. **再见** means goodbye, **不客气** means you're welcome, and **请问** means 'Excuse me, may I ask…'.",
      },
      {
        id: "greetings-routine-m5-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "greetings-identity",
        question: "A pupil meant to ask **'What nationality is your mum?'** and wrote: ***你妈妈是那国人？*** What is the exact error in this sentence?",
        options: [
          "The verb 是 must be deleted before nationality.",
          "妈妈 should be moved to the end of the question.",
          "The sentence is missing 吗 at the end.",
          "It writes 那 (nà, that) instead of 哪 (nǎ, which — with the mouth radical 口).",
        ],
        answerIndex: 3,
        hints: [
          "Look closely at the character right before 国人: does it have the mouth radical 口 on the left?",
          "Compare 那 (nà, 4th tone, 'that') with 哪 (nǎ, 3rd tone, 'which')!",
        ],
        explanation:
          "**It writes 那 (nà, that) instead of 哪 (nǎ, which — with the mouth radical 口).** Dropping the mouth radical **口** turns 'which country?' (**哪国人**) into 'that country' (**那国人**) — a famous IGCSE exam mistake. **是** IS required before nationality nouns, and **吗** must never be added to a **哪** question.",
      },
      {
        id: "greetings-routine-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "greetings-identity",
        question: "A new exchange buddy asks you: **你上几年级？** (*Nǐ shàng jǐ niánjí?*) Which reply accurately mirrors the question frame?",
        options: [
          "我上八年级。",
          "我是八岁。",
          "我叫八年级。",
          "我有八年级。",
        ],
        answerIndex: 0,
        hints: [
          "Use the Mirror-the-Question strategy: keep the exact verb 上 (shàng, attend) and swap 几 for 八!",
          "Watch out for confusing 年级 (school year/grade) with 岁 (years old)!",
        ],
        explanation:
          "**我上八年级。** (*Wǒ shàng bā niánjí.*) keeps the verb **上** and replaces **几** in-situ with **八**. Saying ***我是八岁*** both confuses grade with age and wrongly inserts **是** before **岁**, while **叫** and **有** do not pair with **年级**.",
      },
      {
        id: "greetings-routine-m5-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "greetings-identity",
        question: "Compare the spoken pronunciation of **对不起** (*duìbuqǐ*, sorry) and **谢谢** (*xièxie*, thank you). Which statement is **ACCURATE**?",
        options: [
          "In 对不起, 不 rises to 2nd tone bú because 起 is a 3rd tone.",
          "In 谢谢, both syllables keep a full falling 4th tone (xièxiè).",
          "In 对不起, the middle 不 is a light neutral tone (duìbuqǐ), and in 谢谢 the second 谢 is also neutral tone (xièxie).",
          "Both phrases trigger third-tone sandhi on their first syllable.",
        ],
        answerIndex: 2,
        hints: [
          "Check the tone marks in our vocabulary list: duìbuqǐ and xièxie!",
          "Remember: 不 ONLY shifts to rising 2nd tone bú before a 4th tone (like 不客气 bú kèqi), and inside 对不起 it reduces to neutral tone!",
        ],
        explanation:
          "**In 对不起, the middle 不 is a light neutral tone (duìbuqǐ), and in 谢谢 the second 谢 is also neutral tone (xièxie).** Learners often over-apply **不** sandhi to **对不起** (*duìbúqǐ* ✗ — **起** is 3rd tone, not 4th!) or over-stress the second **谢**.",
      },
      {
        id: "greetings-routine-m5-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "family-pets",
        question: "Which two-character Mandarin noun means **'pet'** (literally 'pampered creature', with the roof radical **宀** on the first character)?",
        options: [
          "名字 (míngzi)",
          "宠物 (chǒngwù)",
          "作业 (zuòyè)",
          "年级 (niánjí)",
        ],
        answerIndex: 1,
        hints: [
          "Think of the question 你家养___吗？ ('Does your family keep pets?').",
          "物 (wù) means creature/thing, paired with 宠 (chǒng, pampered).",
        ],
        explanation:
          "**宠物 (chǒngwù)** means 'pet'. **名字** means name, **作业** means homework, and **年级** means school year/grade.",
      },
      {
        id: "greetings-routine-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "family-pets",
        question: "Both **狗** (*gǒu*, dog) and **猫** (*māo*, cat) share the left-hand radical **犭**. What does **犭** signal, and which classifier counts both animals?",
        options: [
          "犭 is the animal radical, and both animals take the classifier 只 (zhī).",
          "犭 is the mouth radical, and both animals take the classifier 口 (kǒu).",
          "犭 is the food radical, and both animals take the classifier 个 (gè).",
          "犭 is the standing-person radical, and both animals take the classifier 个 (gè).",
        ],
        answerIndex: 0,
        hints: [
          "Notice that 狗 and 猫 are both furry mammals — what category does the left radical 犭 represent?",
          "Recall the measure word in 一___狗 and 两___猫!",
        ],
        explanation:
          "**犭 is the animal radical, and both animals take the classifier 只 (zhī)** (**一只狗**, **两只猫**). A common beginner trap is using **个** (general people/things) or **口** (household people) for family pets.",
      },
      {
        id: "greetings-routine-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "family-pets",
        question: "How do you ask a classmate **'Does your family keep pets?'** in natural, grammatical Mandarin?",
        options: [
          "你家养什么宠物吗？",
          "你家不有宠物吗？",
          "你家住宠物吗？",
          "你家养宠物吗？",
        ],
        answerIndex: 3,
        hints: [
          "This is a yes/no question using 吗 — make sure NO question word like 什么 is hiding inside!",
          "Choose the pet-keeping verb 养 (yǎng), not 住 (reside)!",
        ],
        explanation:
          "**你家养宠物吗？** (*Nǐ jiā yǎng chǒngwù ma?*) pairs **养** (keep/raise) with **宠物** (pets) and turns the statement into a yes/no question with **吗**. **你家养什么宠物吗？** illegally mixes **什么** and **吗**, ***不有*** is ungrammatical, and **住** means to reside in a place.",
      },
      {
        id: "greetings-routine-m5-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "family-pets",
        question: "Compare **我家有三口人** (*There are three people in my family*) and **我有两个弟弟** (*I have two younger brothers*). Why do these two sentences use **口** vs **个**?",
        options: [
          "口 is used only for odd numbers, whereas 个 is used only for even numbers.",
          "口 is used when counting pets and parents, whereas 个 is used only for younger siblings.",
          "口 counts total household members ('mouths in a family'), whereas 个 counts specific individual people.",
          "口 is casual Singapore slang, whereas 个 is required in formal IGCSE writing.",
        ],
        answerIndex: 2,
        hints: [
          "Think about the ancient household-census origin of 口 ('mouths to feed under one roof').",
          "Do you say *两口弟弟* when naming specific siblings, or 两个弟弟?",
        ],
        explanation:
          "**口 counts total household members ('mouths in a family'), whereas 个 counts specific individual people** (**一个哥哥**, **两个弟弟**, **两个人**). Using **口** for specific relatives (***两口弟弟***) or assuming **口** is slang are both common misunderstandings.",
      },
      {
        id: "greetings-routine-m5-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clock-times",
        question: "The MRT platform screen at Clementi (**金文泰**) shows **09:10**. Which Mandarin time expression accurately matches **09:10**?",
        options: [
          "上午九点十分",
          "上午九点零一分",
          "晚上九点十分",
          "上午差十分九点",
        ],
        answerIndex: 0,
        hints: [
          "09:10 is in the morning (9:00–11:59 am = 上午).",
          "Ten minutes past 9 is 九点十分 — careful not to confuse 十分 (:10) with 差十分九点 (08:50)!",
        ],
        explanation:
          "**上午九点十分** (*shàngwǔ jiǔ diǎn shí fēn*) = 09:10. **上午差十分九点** means 10 minutes *before* 9 (08:50), **九点零一分** is 09:01, and **晚上九点十分** is 21:10 (9:10 pm).",
      },
      {
        id: "greetings-routine-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clock-times",
        question: "Which Mandarin time expression matches **18:45** on a 24-hour Singapore bus timetable?",
        options: [
          "下午六点一刻",
          "晚上六点三刻",
          "晚上差一刻六点",
          "早上六点四十五分",
        ],
        answerIndex: 1,
        hints: [
          "18:45 is 6:45 pm — in our guide's time brackets, 6:00–11:59 pm uses 晚上 (wǎnshang)!",
          "45 minutes past the hour equals three 15-minute quarters (三刻), NOT 差一刻六点 (5:45 pm)!",
        ],
        explanation:
          "**晚上六点三刻** (*wǎnshang liù diǎn sān kè*) = 6:45 pm (18:45). **晚上差一刻六点** is a classic trap meaning 15 minutes *short* of 6:00 pm (17:45), **六点一刻** is 6:15, and **早上** means early morning (06:45).",
      },
      {
        id: "greetings-routine-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clock-times",
        question: "A pupil wants to write **6:05 am** without the word 分 and writes ***早上六点五***. What is missing so it cannot be misread as 6:50?",
        options: [
          "The character 半 (bàn) right after 点.",
          "The preposition 在 (zài) right before 早上.",
          "The character 刻 (kè) instead of 分.",
          "The zero placeholder 零 (líng) → 早上六点零五 (or 早上六点零五分 / 六点五分).",
        ],
        answerIndex: 3,
        hints: [
          "Look at the digital display 06:05 — notice the zero in front of the single-digit minute '5'!",
          "Recall how Mandarin reads :05 in 六点___五分.",
        ],
        explanation:
          "Without **分**, single-digit minutes need **零** (**六点零五**); **六点五** sounds like 6:50. With **分**, both **六点五分** and **六点零五分** are correct. Adding **在** before time would introduce a grammar error.",
      },
      {
        id: "greetings-routine-m5-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clock-times",
        question: "Two friends plan to meet at Orchard Road (**乌节路**). Tom texts **下午两点四十五分** and Maya texts **下午差一刻三点**. Who expects to meet earlier?",
        options: [
          "Neither — both expressions mean the exact same time, 14:45.",
          "Tom expects to meet 30 minutes earlier than Maya.",
          "Maya expects to meet 15 minutes earlier than Tom.",
          "Tom expects to meet 15 minutes later than Maya.",
        ],
        answerIndex: 0,
        hints: [
          "Convert Tom's time (下午两点四十五分) into 24-hour digital time first.",
          "Now convert Maya's time (下午差一刻三点 = 15 minutes short of 3:00 pm) and compare!",
        ],
        explanation:
          "**Neither — both expressions mean 14:45 (2:45 pm).** **两点四十五分** counts forward 45 minutes past 2:00, while **差一刻三点** counts backward 15 minutes from 3:00. Students who misread **差一刻三点** as 3:15 pm fall straight into the IGCSE Listening **差** trap!",
      },
      {
        id: "greetings-routine-m5-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "daily-routine",
        question: "Notice the three-drops water radical **氵** on the left of **洗** (*xǐ*) and the food radical **饣** on the left of **饭** (*fàn*). Which pair of meanings matches **洗脸** and **吃晚饭**?",
        options: [
          "brush teeth · eat breakfast",
          "get up · eat lunch",
          "wash one's face · eat dinner",
          "do homework · go to bed",
        ],
        answerIndex: 2,
        hints: [
          "洗 uses water (氵) on your face (脸 liǎn).",
          "晚 (wǎn) means evening, paired with 饭 (meal) and 吃 (eat)!",
        ],
        explanation:
          "**wash one's face · eat dinner** — **洗脸** (*xǐ liǎn*) uses the water radical **氵**, and **吃晚饭** (*chī wǎnfàn*) pairs evening **晚** with meal **饭** (food radical **饣**). Mixing up **早饭** (breakfast), **午饭** (lunch), and **晚饭** (dinner) is an easy avoidable mistake.",
      },
      {
        id: "greetings-routine-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "daily-routine",
        question: "Which sentence accurately translates **'We start class at 8:00 in the morning'**?",
        options: [
          "我们上午八点放学。",
          "我们上午八点开始上课。",
          "我们晚上八点开始上课。",
          "我们开始上课上午八点。",
        ],
        answerIndex: 1,
        hints: [
          "Distinguish 开始上课 (start lessons) from 放学 (finish school).",
          "Keep the time phrase (上午八点) BEFORE the verb phrase (开始上课)!",
        ],
        explanation:
          "**我们上午八点开始上课。** (*Wǒmen shàngwǔ bā diǎn kāishǐ shàngkè.*) places **上午八点** before **开始上课**. **放学** means finish school, **晚上八点** is 8:00 pm, and **开始上课上午八点** puts the time at the end like English.",
      },
      {
        id: "greetings-routine-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "daily-routine",
        question: "Which pronunciation note is **TRUE** for the daily-routine verb **睡觉** (*to sleep / go to bed*)?",
        options: [
          "睡 is pronounced in a light neutral tone.",
          "觉 is pronounced jué here, just like in 觉得 (to feel).",
          "睡 shifts to rising 2nd tone before 4th-tone 觉.",
          "觉 is pronounced jiào (4th tone) in 睡觉 — NOT jué!",
        ],
        answerIndex: 3,
        hints: [
          "Say 'sleep' aloud in Pinyin: shuì___.",
          "觉 has two readings in Mandarin (jué vs jiào) — which one belongs to 睡觉?",
        ],
        explanation:
          "**觉 is pronounced jiào (4th tone) in 睡觉 (*shuìjiào*) — NOT *jué*!** Reading **觉** as *jué* (from **觉得** *juéde*, to feel) is a very common pronunciation trap when reading **睡觉** aloud in IGCSE Speaking.",
      },
      {
        id: "greetings-routine-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "daily-routine",
        question: "Spot the **ONE** routine sentence below that contains a **grammar error**:",
        options: [
          "哥哥每天早上六点半起床。",
          "我们中午十二点一刻在学校吃午饭。",
          "我妹妹每天在晚上九点睡觉。",
          "放学以后，弟弟四点一刻回家做作业。",
        ],
        answerIndex: 2,
        hints: [
          "Scan every single sentence specifically for the preposition 在 (zài)!",
          "Check what stands right after 在 in each sentence: is it a PLACE or a CLOCK TIME?",
        ],
        explanation:
          "**我妹妹每天在晚上九点睡觉。** is the broken sentence because it places **在** directly before a time phrase (**晚上九点**). **在** is valid before places like **在学校** (at school), but in everyday routine sentences a clock time goes straight before the verb without **在** — the correct version is **我妹妹每天晚上九点睡觉。**",
      },
      {
        id: "greetings-routine-m5-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "introducing-yourself",
        question: "In **我们一家人住在新加坡。** (*Our whole family lives in Singapore.*), why does **在** sit right after **住** (**住在新加坡**)?",
        options: [
          "Because 住在 + place is the standard Mandarin pattern for 'to live / reside in a location'.",
          "Because 在 must be placed after every verb in Mandarin.",
          "Because 新加坡 is treated as a clock-time phrase.",
          "Because 住 cannot be used with plural subjects without 在.",
        ],
        answerIndex: 0,
        hints: [
          "Think of our identity sentence: 我是英国人，可是我住在新加坡。",
          "What always immediately follows 住在 (zhù zài)?",
        ],
        explanation:
          "**住在 + place is the standard Mandarin pattern for 'to live / reside in a location'** (e.g. **住在新加坡**, **住在上海**). Students sometimes drop **在** (writing ***我住新加坡***) or think **在** belongs before times too.",
      },
      {
        id: "greetings-routine-m5-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "introducing-yourself",
        question: "Which sentence puts **跟…一起** (*gēn… yìqǐ*, together with…) in natural Mandarin word order for **'I eat dinner together with Dad and Mum at 7:00 pm'**?",
        options: [
          "我晚上七点吃晚饭一起跟爸爸妈妈。",
          "我一起跟爸爸妈妈晚上七点吃晚饭。",
          "我晚上七点跟一起爸爸妈妈吃晚饭。",
          "我晚上七点跟爸爸妈妈一起吃晚饭。",
        ],
        answerIndex: 3,
        hints: [
          "Follow the stage-setting order: Subject → Time → 跟 + People + 一起 → Action Verb!",
          "Keep 爸爸妈妈 sandwiched right between 跟 and 一起!",
        ],
        explanation:
          "**我晚上七点跟爸爸妈妈一起吃晚饭。** puts Subject (**我**) → Time (**晚上七点**) → Companion (**跟爸爸妈妈一起**) → Verb (**吃晚饭**). Putting **一起跟…** at the end or splitting **跟一起** breaks the fixed **跟 + Person + 一起** frame.",
      },
      {
        id: "greetings-routine-m5-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "introducing-yourself",
        question: "Read this morning sentence: **我每天早上六点一刻起床，先刷牙洗脸，然后吃早饭，七点十分去上学。** According to the connectors, what does the speaker do **right after** brushing teeth and washing their face?",
        options: [
          "Get out of bed (起床)",
          "Eat breakfast (吃早饭)",
          "Finish school (放学)",
          "Do homework (做作业)",
        ],
        answerIndex: 1,
        hints: [
          "Look at the paired sequence connectors: 先 (first) … 然后 (then) …!",
          "Find 刷牙洗脸 after 先, then read the verb phrase directly after 然后.",
        ],
        explanation:
          "**Eat breakfast (吃早饭)** follows directly after **然后** (*ránhòu*, then): **先刷牙洗脸，然后吃早饭**. Mixing up the order of **先** ('first') and **然后** ('then') reverses the whole morning timeline.",
      },
      {
        id: "greetings-routine-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "introducing-yourself",
        question:
          "Compare two student drafts for *'After eating dinner, I do homework, and then at 9:30 pm I go to bed'*:\n- Draft X: *以后吃晚饭，我做作业，和我晚上九点半睡觉。*\n- Draft Y: **吃晚饭以后，我做作业，然后晚上九点半睡觉。**\n\nWhich diagnosis accurately describes what Draft Y repaired?",
        options: [
          "Draft Y fixed one error: moving 以后 to the front of the sentence.",
          "Draft Y fixed three errors, including deleting an extra 是 before 睡觉.",
          "Draft Y fixed two classic errors: placing 以后 AFTER 吃晚饭, and replacing clause-linking 和 with 然后.",
          "Draft Y made no needed repairs because both Draft X and Draft Y are grammatical.",
        ],
        answerIndex: 2,
        hints: [
          "Inspect the start of Draft X (以后吃晚饭) and the middle of Draft X (，和我晚上九点半睡觉).",
          "Check our two golden connector rules: where does 以后 sit, and can 和 link two verb clauses?",
        ],
        explanation:
          "**Draft Y fixed two classic errors: placing 以后 AFTER 吃晚饭 (吃晚饭以后), and replacing clause-linking 和 with 然后** (while also dropping the repeated **我**!). Notice Draft X contained no **是** before **睡觉**, ruling out the three-error distractor.",
      },
    ],
  },
  {
    id: "greetings-routine-m6",
    title: "Paper 6 · IGCSE Reading, Connectors & Mastery",
    questions: [
      {
        id: "greetings-routine-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "greetings-identity",
        question: "At a Singapore hawker centre (**小贩中心** *xiǎofàn zhōngxīn*), a friendly drinks uncle warmly calls a boy **小弟** (*xiǎodì*) and a girl **小妹** (*xiǎomèi*). What do these affectionate nicknames literally mean?",
        options: [
          "Older brother and older sister",
          "Teacher and secondary student",
          "Paternal grandpa and grandma",
          "Little younger brother and little younger sister",
        ],
        answerIndex: 3,
        hints: [
          "Spot the two family characters inside 小弟 and 小妹: 弟 (from 弟弟) and 妹 (from 妹妹)!",
          "小 (xiǎo) means 'little/young'.",
        ],
        explanation:
          "**Little younger brother and little younger sister** — **弟** (*dì*) is from **弟弟** (younger brother) and **妹** (*mèi*) is from **妹妹** (younger sister). Confusing **弟/妹** (younger) with **哥/姐** (older) flips the age relationship.",
      },
      {
        id: "greetings-routine-m6-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "greetings-identity",
        question: "Which Mandarin question accurately asks **'Are you a secondary school student (**中学生** *zhōngxuéshēng*)?'**",
        options: [
          "你是中学生呢？",
          "你是中学生吗？",
          "你是什么中学生吗？",
          "你叫中学生吗？",
        ],
        answerIndex: 1,
        hints: [
          "This is a yes/no question about a noun identity (中学生), so link with 是 and close with 吗!",
          "Eliminate any choice that combines 什么 with 吗 or uses the bounce-back particle 呢.",
        ],
        explanation:
          "**你是中学生吗？** (*Nǐ shì zhōngxuéshēng ma?*) links the noun **中学生** with **是** and ends with yes/no particle **吗**. **你是中学生呢？** misuses bounce-back **呢**, **你是什么中学生吗？** wrongly stacks **什么** and **吗**, and **叫** only introduces names.",
      },
      {
        id: "greetings-routine-m6-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "greetings-identity",
        question: "Think of the famous Singapore-born singer **林俊杰** (*Lín Jùnjié*, JJ Lin) featured in our guide. Which character is his **family surname** (**姓** *xìng*)?",
        options: [
          "俊 (Jùn)",
          "杰 (Jié)",
          "林 (Lín)",
          "俊杰 (Jùnjié)",
        ],
        answerIndex: 2,
        hints: [
          "Chinese names honour family heritage first and personal given name second.",
          "Pick the very first character of 林俊杰!",
        ],
        explanation:
          "**林 (Lín)** is his family surname (**他姓林，叫林俊杰**), whereas **俊杰** (*Jùnjié*) is his two-character given name. Learners used to English name order often mistakenly pick **杰** (the last character) as the surname.",
      },
      {
        id: "greetings-routine-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "greetings-identity",
        question:
          "Read this short dialogue between two new Year 8 classmates:\n> **A：我是新加坡人，你呢？**\n> **B：我是英国人。**\n\nWhy did Speaker A end with **呢** (*ne*) instead of **吗** (*ma*)?",
        options: [
          "Because 呢 bounces the topic ('and what about your nationality?') back to Speaker B, whereas 吗 would only ask a yes/no question.",
          "Because 呢 is the polite particle reserved only for speaking with teachers and elders.",
          "Because 吗 is grammatically forbidden in sentences containing 是.",
          "Because 呢 tells Speaker B that Speaker A expects a 'no' answer.",
        ],
        answerIndex: 0,
        hints: [
          "Compare 你是新加坡人吗？ ('Are you Singaporean?') with 我是新加坡人，你呢？ ('I am Singaporean; what about you?').",
          "Notice that Speaker B answers with a different nationality (英国人) rather than 'Yes/No'!",
        ],
        explanation:
          "**呢 bounces the topic ('and what about your nationality?') back to Speaker B, whereas 吗 would only ask a yes/no question.** Learners sometimes use **吗** after **你** (***你吗？***) when they actually need the conversational bounce-back **你呢？**.",
      },
      {
        id: "greetings-routine-m6-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "family-pets",
        question: "Examine the two family characters **爸** (*bà*, dad) and **爷** (*yé*, paternal grandfather). Which top component do both characters share?",
        options: [
          "女 (female radical)",
          "父 (fù, father component)",
          "宀 (roof radical)",
          "口 (mouth radical)",
        ],
        answerIndex: 1,
        hints: [
          "Both 爸爸 (dad) and 爷爷 (dad's dad) are male elders on the father's side!",
          "Look at the top half of 爸 and 爷 — two crossed strokes beneath two short slanted strokes!",
        ],
        explanation:
          "**父 (fù, father component)** sits on top of both **爸** and **爷**, connecting dad and paternal grandfather visually. **女** appears in female relatives (**妈, 姐, 妹, 奶**), while **宀** is the roof radical in **家**.",
      },
      {
        id: "greetings-routine-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "family-pets",
        question: "Read this sentence carefully: **我有一个哥哥和一个弟弟，没有姐姐，也没有妹妹。** Which summary of the speaker's siblings is accurate?",
        options: [
          "Two sisters and no brothers",
          "One older sister and one younger brother",
          "No brothers or sisters at all (an only child)",
          "Two brothers (one older and one younger) and no sisters",
        ],
        answerIndex: 3,
        hints: [
          "Separate what follows 有 (have) from what follows 没有 (do not have)!",
          "哥哥 + 弟弟 are male siblings; 姐姐 + 妹妹 are female siblings.",
        ],
        explanation:
          "**Two brothers (one older and one younger) and no sisters** — **有一个哥哥和一个弟弟** states one older brother and one younger brother, while **没有姐姐，也没有妹妹** confirms zero sisters. Skimming past **没有** is a common reading-comprehension trap.",
      },
      {
        id: "greetings-routine-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "family-pets",
        question: "Choose the **ONE** grammatically flawless Mandarin sentence meaning **'I do not have a dog; I only have two cats.'**",
        options: [
          "我不有狗，只有两口猫。",
          "我没有狗，只有二只猫。",
          "我没有狗，只有两只猫。",
          "我没有狗，和只有两只猫。",
        ],
        answerIndex: 2,
        hints: [
          "Check three rules at once: 没有 (never *不有*), 两只 (never *二只* or *两口*), and NO 和 between clauses!",
          "Only one sentence clears all three checks cleanly.",
        ],
        explanation:
          "**我没有狗，只有两只猫。** (*Wǒ méiyǒu gǒu, zhǐ yǒu liǎng zhī māo.*) obeys every rule: **没有** negates **有**, a comma joins the two verb clauses, and **两只** counts two cats. The distractors break **没有** (***不有***), **两 vs 二** (***二只***), **只 vs 口** (***两口猫***), and **和** clause rules.",
      },
      {
        id: "greetings-routine-m6-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "family-pets",
        question:
          "Read Xiaohua's family note carefully:\n> **小华家有六口人：爷爷、奶奶、爸爸、妈妈、姐姐和小华。小华今年十三岁，姐姐比小华大两岁。**\n\nHow many **generations** live in Xiaohua's home, and how old is Xiaohua's older sister?",
        options: [
          "Three generations; her older sister is 15 years old.",
          "Two generations; her older sister is 11 years old.",
          "Three generations; her older sister is 11 years old.",
          "Four generations; her older sister is 15 years old.",
        ],
        answerIndex: 0,
        hints: [
          "Group the household by generation: (1) 爷爷、奶奶, (2) 爸爸、妈妈, (3) 姐姐、小华.",
          "姐姐 is the OLDER sister (大两岁 = 2 years older than 13)!",
        ],
        explanation:
          "**Three generations; her older sister is 15 years old** (grandparents + parents + children = 3 generations; 13 + 2 = 15). Subtracting 2 to get 11 is the trap if you confuse **姐姐** (older sister) with **妹妹** (younger sister).",
      },
      {
        id: "greetings-routine-m6-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clock-times",
        question: "Which Mandarin time phrase specifically means **8:00 am sharp** (exact on the hour)?",
        options: [
          "早上八点半",
          "早上八点一刻",
          "早上差五分八点",
          "早上八点整",
        ],
        answerIndex: 3,
        hints: [
          "Look at the top of the clock-face diagram in our guide: …点___ (:00)!",
          "Eliminate 半 (:30), 一刻 (:15), and 差五分 (:55).",
        ],
        explanation:
          "**早上八点整** (*zǎoshang bā diǎn zhěng*) uses **整** (*zhěng*, exact/sharp) for 08:00 on the dot. **八点半** is 8:30, **八点一刻** is 8:15, and **差五分八点** is 7:55.",
      },
      {
        id: "greetings-routine-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clock-times",
        question: "Read this Singapore Saturday note: **我们上午十点半去小贩中心，中午十二点十分回家。** How long does the family spend at the hawker centre before heading home?",
        options: [
          "1 hour 20 minutes",
          "1 hour 40 minutes",
          "2 hours 10 minutes",
          "40 minutes",
        ],
        answerIndex: 1,
        hints: [
          "Convert both times into digital format: 上午十点半 = 10:30, 中午十二点十分 = 12:10.",
          "Count from 10:30 → 11:30 (1 hour), then from 11:30 → 12:10 (40 minutes)!",
        ],
        explanation:
          "**1 hour 40 minutes** — from 10:30 (**上午十点半**) to 12:10 (**中午十二点十分**) is 1 hour (10:30 → 11:30) plus 40 minutes (11:30 → 12:10). Subtracting digits carelessly (12 − 10 = 2 hours) leads to the trap answer **2 hours 10 minutes**.",
      },
      {
        id: "greetings-routine-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clock-times",
        question: "Arrange these four Mandarin times from **EARLIEST** to **LATEST** in a single day:\n1. **中午十二点一刻**   2. **上午十一点三刻**   3. **下午一点零五分**   4. **早上八点半**",
        options: [
          "4 → 2 → 1 → 3",
          "4 → 1 → 2 → 3",
          "2 → 4 → 1 → 3",
          "4 → 2 → 3 → 1",
        ],
        answerIndex: 0,
        hints: [
          "Convert all four times into 24-hour HH:MM format first: 1 = 12:15, 2 = 11:45, 3 = 13:05, 4 = 08:30.",
          "Check the big-to-small progression of day parts too: 早上 → 上午 → 中午 → 下午!",
        ],
        explanation:
          "**4 → 2 → 1 → 3** orders **08:30** (**早上八点半**) → **11:45** (**上午十一点三刻**) → **12:15** (**中午十二点一刻**) → **13:05** (**下午一点零五分**). A common shortcut error is scanning only the clock numbers (1, 8, 11, 12) while ignoring **早上 / 上午 / 中午 / 下午**!",
      },
      {
        id: "greetings-routine-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clock-times",
        question: "An announcement at Orchard MRT says the next train arrives at **下午四点五十分**, and trains run every **15 minutes**. At what time does the **following** train arrive?",
        options: [
          "下午四点五十五分 (16:55)",
          "下午五点十五分 (17:15)",
          "下午五点零五分 (17:05)",
          "下午差五分五点 (16:55)",
        ],
        answerIndex: 2,
        hints: [
          "Convert 下午四点五十分 into 16:50, then add 15 minutes across the hour mark!",
          "16:50 + 10 min = 17:00; add the remaining 5 minutes and remember 零 for :05!",
        ],
        explanation:
          "**下午五点零五分 (17:05)** — 16:50 + 15 minutes crosses 17:00 to reach 17:05, which is usually written with **零** before single-digit minutes (**五点零五分**). **下午差五分五点** is 16:55 (only +5 minutes), and **五点十五分** adds 25 minutes instead of 15.",
      },
      {
        id: "greetings-routine-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "daily-routine",
        question: "Using the separable verb-object pattern **上课 → 上中文课** (*have Chinese class*) and **睡觉 → 睡午觉**, what does **妹妹中午一点睡午觉** mean?",
        options: [
          "My younger sister gets up at 1:00 pm.",
          "My younger sister eats lunch at 1:00 pm.",
          "My younger sister finishes school at 1:00 pm.",
          "My younger sister takes an afternoon/midday nap at 1:00 pm.",
        ],
        answerIndex: 3,
        hints: [
          "Look at the two outer characters 睡…觉 (sleep) with 午 (noon/midday) tucked right in the middle!",
          "Remember how 中午 means noon/midday.",
        ],
        explanation:
          "**My younger sister takes an afternoon/midday nap at 1:00 pm.** Separable **睡觉** opens up to hold **午** (*wǔ*, noon), forming **睡午觉** (*shuì wǔjiào*). Seeing **午** sometimes tricks learners into guessing **吃午饭** (eat lunch) if they miss **睡…觉**!",
      },
      {
        id: "greetings-routine-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "daily-routine",
        question:
          "Read this student diary entry:\n> **今天早上我六点四十五分起床，七点吃早饭，七点二十坐校车去上学。下午三点半放学以后，我在学校做了四十五分钟作业，四点一刻回家。**\n\nWhere did the writer do their homework today?",
        options: [
          "At school, right after school finished.",
          "At home, before eating breakfast.",
          "On the school bus at 7:20 am.",
          "At home, after eating dinner.",
        ],
        answerIndex: 0,
        hints: [
          "Find the word 作业 (homework) in the second sentence and look immediately BEFORE the verb 做!",
          "Identify the location phrase after 在: 在学校 vs 在家.",
        ],
        explanation:
          "**At school, right after school finished** — **下午三点半放学以后，我在学校做了四十五分钟作业，四点一刻回家** shows the writer stayed **在学校** (at school) from 3:30 to 4:15 before going home. Assuming homework is always **在家** (at home) without checking the text is a classic reading trap!",
      },
      {
        id: "greetings-routine-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "daily-routine",
        question: "Which sentence accurately translates **'My younger brother does/writes homework at home every afternoon at 4:30'**?",
        options: [
          "我弟弟写作业在家每天下午四点半。",
          "我弟弟每天下午四点半在家写作业。",
          "我弟弟在每天下午四点半在家写作业。",
          "我弟弟在家每天下午四点半写作业。",
        ],
        answerIndex: 1,
        hints: [
          "Follow strict STPV order: Subject (我弟弟) → Time big-to-small (每天下午四点半, no 在!) → Place (在家) → Verb (写作业).",
          "Eliminate any option that puts 在 before 每天 or puts 在家 before the time!",
        ],
        explanation:
          "**我弟弟每天下午四点半在家写作业。** follows exact **Subject + Time + Place + Verb** order (using **写作业** *xiě zuòyè*, the natural everyday alternative to **做作业**). Putting **在家** before time, adding **在** before **每天**, or moving time to the end all break Mandarin STPV rules.",
      },
      {
        id: "greetings-routine-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "daily-routine",
        question: "Why do IGCSE examiners deduct accuracy marks when a student writes ***我下午四点去回家***?",
        options: [
          "Because 回家 can only be used with evening times (晚上).",
          "Because 四点 must come after 回家 at the end of the sentence.",
          "Because 回 (return) is already a directional motion verb meaning 'go back', so adding 去 before 回家 is redundant and ungrammatical.",
          "Because 家 requires the location preposition 在 inside the verb (回在家).",
        ],
        answerIndex: 2,
        hints: [
          "Compare 去上学 ('go to attend school', where 去 adds motion) with 回家 ('return home', where 回 ALREADY means motion back!).",
          "Remember from our exam-mistakes checklist: both *去回家* and *回在家* are wrong!",
        ],
        explanation:
          "**回 (return) is already a directional motion verb meaning 'go back', so adding 去 before 回家 is redundant and ungrammatical** — just say **我下午四点回家**. Learners often copy English 'go home' by sticking **去** in front of **回家** or inserting **在** (***回在家***).",
      },
      {
        id: "greetings-routine-m6-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "introducing-yourself",
        question:
          "Read this penpal profile from Shanghai:\n> **大家好！我姓周，叫周子涵，今年十二岁，是中国人，住在上海，上七年级。我家有三口人：爸爸、妈妈和我，没有宠物。我每天早上六点半起床，七点半去上学，下午四点放学。认识新加坡的新朋友我很高兴！**\n\nWhich statement about Zhou Zihan is **TRUE**?",
        options: [
          "Zhou Zihan is 12 years old, attends Year 7 in Shanghai, and has no pets.",
          "Zhou Zihan lives in Singapore and attends Year 8.",
          "Zhou Zihan has an older brother and keeps a white cat.",
          "Zhou Zihan finishes school at 3:30 pm.",
        ],
        answerIndex: 0,
        hints: [
          "Check every detail carefully: 十二岁 (12), 住在上海 (lives in Shanghai), 上七年级 (Year 7), 没有宠物 (no pets).",
          "Notice that 新加坡 appears only in the closing line ('new friends from Singapore'), NOT where Zhou Zihan lives!",
        ],
        explanation:
          "**Zhou Zihan is 12 years old, attends Year 7 in Shanghai, and has no pets.** Seeing **新加坡** in the last line tricks careless readers into thinking Zhou Zihan lives in Singapore, whereas **住在上海** confirms Shanghai.",
      },
      {
        id: "greetings-routine-m6-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "introducing-yourself",
        question: "Using Zhou Zihan's timetable (**早上六点半起床，七点半去上学，下午四点放学**), how much time passes between **going to school** (**去上学**) and **finishing school** (**放学**)?",
        options: [
          "9 hours 30 minutes",
          "7 hours 30 minutes",
          "8 hours",
          "8 hours 30 minutes",
        ],
        answerIndex: 3,
        hints: [
          "Carefully pick the start time for 去上学 (07:30), NOT 起床 (06:30)!",
          "Calculate the duration from 07:30 to 16:00 (07:30 → 15:30 is 8 hours, plus 30 minutes)!",
        ],
        explanation:
          "**8 hours 30 minutes** — from **七点半** (07:30) to **下午四点** (16:00) is 8 hours 30 minutes. Picking **9 hours 30 minutes** is the classic trap of accidentally measuring from wake-up time (**六点半**, 06:30) instead of **去上学** (07:30).",
      },
      {
        id: "greetings-routine-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "introducing-yourself",
        question:
          "Compare two versions of a Year 8 self-introduction opener:\n- Version 1: *我叫李华。我今年十三岁。我是新加坡人。我上八年级。*\n- Version 2: **我叫李华，今年十三岁，是新加坡人，上八年级。**\n\nWhy does Version 2 earn higher IGCSE Language Quality marks?",
        options: [
          "Because Version 1 contains three serious grammar mistakes with 是 and 岁.",
          "Because Mandarin forbids using full stops (。) inside self-introductions.",
          "Because Mandarin is topic-prominent: once 我 is introduced, carrying it across commas avoids choppy, repetitive pronouns.",
          "Because Version 2 places clock times before every verb.",
        ],
        answerIndex: 2,
        hints: [
          "First check: is Version 1 actually ungrammatical, or simply repetitive?",
          "Recall the 'Why it works' rule for Mandarin as a topic-prominent language!",
        ],
        explanation:
          "**Mandarin is topic-prominent: once 我 is introduced, carrying it across commas avoids choppy, repetitive pronouns.** Version 1 has zero grammar errors (it correctly omits **是** before **十三岁**!), so assuming it is ungrammatical misses the real style upgrade.",
      },
      {
        id: "greetings-routine-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "introducing-yourself",
        question: "In an IGCSE 0547 Speaking roleplay, the examiner asks a two-part question: **你家有几口人？他们是谁？** Which response answers **BOTH** parts cleanly with zero grammar or headcount traps?",
        options: [
          "我家有四个人，和爸爸、妈妈、哥哥。",
          "我家有四口人：爸爸、妈妈、哥哥和我。",
          "我家有四口人：爸爸、妈妈和哥哥。",
          "我是四口人：爸爸、妈妈、哥哥和我。",
        ],
        answerIndex: 1,
        hints: [
          "Check four details: 我家有 (not *我是*), 四口人 (household classifier), listing comma 、, and full headcount including 和我!",
          "Count how many people are named after the colon in each option!",
        ],
        explanation:
          "**我家有四口人：爸爸、妈妈、哥哥和我。** uses **我家有** + **四口人**, punctuates the list cleanly with **、**, and includes **和我** so all 4 people are accounted for. Leaving out **和我** (listing only 3 people after claiming **四口人**) or writing ***我是四口人*** are classic IGCSE traps.",
      },
    ],
  },
];
