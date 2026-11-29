import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "hobbies-m1",
    title: "Paper 1 · Sport Verbs, Instruments & Preferences",
    questions: [
      {
        id: "hobbies-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sports-verbs",
        question: "Which verb completes **___ 篮球** ('play basketball')?",
        options: ["打 (dǎ)", "踢 (tī)", "玩 (wán)", "骑 (qí)"],
        answerIndex: 0,
        hints: ["Basketball is played with your hands — look for the verb with the 扌(hand) radical!"],
        explanation:
          "Hand and racket ball sports always use **打** (*dǎ*): **打篮球**. **踢** is for foot sports (**踢足球**), **骑** is for cycling/horses, and **玩** is never used for ball sports.",
      },
      {
        id: "hobbies-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sports-verbs",
        question: "Which sport MUST use the verb **踢** (*tī*, to kick) rather than **打**?",
        options: ["网球 (tennis)", "足球 (football)", "羽毛球 (badminton)", "乒乓球 (table tennis)"],
        answerIndex: 1,
        hints: ["Notice the 足 (foot) radical in both 踢 and the correct sport!"],
        explanation:
          "**足球** (*zúqiú*, football) is kicked with the feet, so it pairs with **踢**: **踢足球**. Tennis, badminton, and table tennis are racket/paddle sports played with the hands (**打**).",
      },
      {
        id: "hobbies-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sports-verbs",
        question: "At East Coast Park in Singapore, families love **骑自行车** (*qí zìxíngchē*). What activity is this?",
        options: ["Rollerblading", "Swimming in the sea", "Riding a bicycle / cycling", "Playing beach volleyball"],
        answerIndex: 2,
        hints: ["骑 (with 马 horse radical) means straddling and riding; 自行车 means 'self-moving vehicle'."],
        explanation:
          "**骑自行车** (*qí zìxíngchē*) means 'riding a bicycle / cycling'. Swimming is **游泳**, and beach volleyball is **打沙滩排球**.",
      },
      {
        id: "hobbies-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "creative-music-hobbies",
        question: "Choose the correct verb for **___ 钢琴** ('play the piano').",
        options: ["拉 (lā)", "吹 (chuī)", "玩 (wán)", "弹 (tán)"],
        answerIndex: 3,
        hints: ["Piano keys are struck/pressed with the fingers, just like guitar strings are plucked."],
        explanation:
          "Keyboard and plucked-string instruments take **弹** (*tán*): **弹钢琴** (and **弹吉他**). **拉** is for bowed strings (**拉小提琴**), and **吹** is for wind instruments (**吹笛子**).",
      },
      {
        id: "hobbies-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "creative-music-hobbies",
        question: "Why does Mandarin say **拉小提琴** (*lā xiǎotíqín*) for 'play the violin' instead of *弹小提琴*?",
        options: [
          "Because playing the violin involves pulling a bow back and forth across strings",
          "Because the violin is larger than a piano",
          "Because 拉 has the 口 (mouth) radical for blowing air",
          "Because 小提琴 is a percussion instrument",
        ],
        answerIndex: 0,
        hints: [
          "拉 literally means 'to pull' (notice the 扌 hand radical).",
          "Picture what a violinist's right hand holds and pulls!",
        ],
        explanation:
          "**拉** (*lā*, 'pull') describes the physical motion of drawing a horsehair bow across strings — used for **拉小提琴** (violin), **拉大提琴** (cello), and **拉二胡** (erhu).",
      },
      {
        id: "hobbies-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "creative-music-hobbies",
        question: "In which hobby is the verb **玩** (*wán*) **100% natural and correct**?",
        options: ["玩网球", "玩电脑游戏", "玩小提琴", "玩中国象棋"],
        answerIndex: 1,
        hints: ["玩 is used for video/computer games and toys — NOT sports, instruments, or board games!"],
        explanation:
          "**玩电脑游戏** (*wán diànnǎo yóuxì*, play computer games) is the proper home for **玩**! Tennis uses **打网球**, violin uses **拉小提琴**, and Chinese chess uses **下中国象棋**.",
      },
      {
        id: "hobbies-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "likes-degrees",
        question: "Which sentence correctly translates **'My favourite sport is swimming'**?",
        options: [
          "我很最喜欢的运动是游泳。",
          "我喜欢的运动最是游泳。",
          "我最喜欢的运动是游泳。",
          "我是最喜欢运动游泳。",
        ],
        answerIndex: 2,
        hints: [
          "Never stack 很 and 最 together!",
          "Use the noun-modifying frame: 我最喜欢的运动 + 是 + 游泳.",
        ],
        explanation:
          "**我最喜欢的运动是游泳。** uses superlative **最喜欢** to modify **运动** via **的**. Saying **很最喜欢** illegally stacks two degree adverbs.",
      },
      {
        id: "hobbies-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "likes-degrees",
        question: "Choose the ONLY grammatical sentence meaning **'I am very interested in Chinese calligraphy'**.",
        options: [
          "我很感兴趣对中国书法。",
          "我对中国书法感兴趣很。",
          "我跟中国书法很感兴趣。",
          "我对中国书法很感兴趣。",
        ],
        answerIndex: 3,
        hints: [
          "Where must prepositional phrases (对 + Topic) stand in Mandarin?",
          "Put 对中国书法 BEFORE 很感兴趣!",
        ],
        explanation:
          "**我对中国书法很感兴趣。** follows **Subject + 对 + Topic + 很 + 感兴趣**. Putting **对中国书法** at the end copies English 'interested in…' word order, and **跟** means 'with', not 'towards/in'.",
      },
      {
        id: "hobbies-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ability-hui-neng",
        question: "How do you say **'My younger sister knows how to swim'** (she learned the skill)?",
        options: ["妹妹会游泳。", "妹妹可以游泳。", "妹妹得游泳。", "妹妹在游泳。"],
        answerIndex: 0,
        hints: [
          "Which modal verb expresses a learned skill (languages, instruments, swimming, cycling)?",
          "可以 is permission, 得 is 'must', and 在 marks ongoing action right now.",
        ],
        explanation:
          "**妹妹会游泳。** (*Mèimei huì yóuyǒng.*) uses **会** (*huì*) for a learned skill. **在游泳** means 'is swimming right now', and **可以** asks or grants permission.",
      },
      {
        id: "hobbies-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ability-hui-neng",
        question: "Daming is on the school football team, yet today he says: **“我今天脚疼，___ 去踢足球。”** Which word fits the blank?",
        options: ["不会 (bú huì)", "不能 (bù néng)", "不有 (bù yǒu)", "没会 (méi huì)"],
        answerIndex: 1,
        hints: [
          "Daming hasn't forgotten *how* to play football — his sore foot stops him today!",
          "Choose the modal negative for circumstantial/physical inability.",
        ],
        explanation:
          "**不能** (*bù néng*) expresses circumstantial or physical inability today ('cannot go because my foot hurts'). Saying **不会踢足球** would mean he doesn't know how to play football at all!",
      },
      {
        id: "hobbies-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ability-hui-neng",
        question: "Inside the National Gallery in Singapore, you want to ask a staff member: **'Excuse me, may I take photos here?'** What do you say?",
        options: [
          "请问，这里会拍照吗？",
          "请问，这里得拍照吗？",
          "请问，这里可以拍照吗？",
          "请问，这里最拍照吗？",
        ],
        answerIndex: 2,
        hints: [
          "You are asking about museum rules / permission.",
          "Pick the two-character modal verb for 'may / be allowed to'!",
        ],
        explanation:
          "**请问，这里可以拍照吗？** uses **可以** (*kěyǐ*) to ask politely for permission. **会拍照吗** would bizarrely ask whether the room knows how to operate a camera!",
      },
      {
        id: "hobbies-m1-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "likes-degrees",
        question: "What is the correct tone-marked Pinyin for **爱好** ('hobby') and **音乐** ('music')?",
        options: [
          "àihǎo & yīnlè",
          "àihǎo & yīnyuè",
          "àihào & yīnlè",
          "àihào & yīnyuè",
        ],
        answerIndex: 3,
        hints: ["Watch both polyphones: 好 = 'fond of' (4th tone) and 乐 = 'music' (yuè)!"],
        explanation:
          "In **爱好**, **好** means 'to like / be fond of' and takes the 4th tone (**àihào**). In **音乐**, **乐** means 'music' and is read **yuè** (**yīnyuè**), unlike **快乐** (*kuàilè*).",
      },
      {
        id: "hobbies-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ability-hui-neng",
        question: "Which sentence correctly says **'Older brother plays badminton very well'**?",
        options: [
          "哥哥打羽毛球打得很好。",
          "哥哥打羽毛球得很好。",
          "哥哥很打羽毛球好。",
          "哥哥得打羽毛球很好。",
        ],
        answerIndex: 0,
        hints: [
          "Neutral-tone 得 (de) MUST attach directly to a verb, never to a noun like 羽毛球!",
          "Repeat the verb 打 before 得很好.",
        ],
        explanation:
          "**哥哥打羽毛球打得很好。** repeats the verb **打** so that **得** sits immediately after a verb (**打得很好**). **打羽毛球得很好** wrongly attaches **得** to the noun **羽毛球**.",
      },
      {
        id: "hobbies-m1-q14",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cca-hobby-profile",
        question: "In Singapore schools, every student joins **课外活动** (*kèwài huódòng*). What does this mean?",
        options: [
          "Final-year examinations",
          "Co-curricular activities (CCAs)",
          "School canteen lunch menus",
          "Morning assembly speeches",
        ],
        answerIndex: 1,
        hints: ["课外 = outside classroom lessons; 活动 = activities."],
        explanation:
          "**课外活动** (*kèwài huódòng*) means 'co-curricular / extracurricular activities' (Singapore's school CCAs).",
      },
      {
        id: "hobbies-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cca-hobby-profile",
        question: "Choose the correct measure word for a sports match: **下个星期五我们有一 ___ 篮球比赛。**",
        options: ["本 (běn)", "双 (shuāng)", "场 (chǎng)", "件 (jiàn)"],
        answerIndex: 2,
        hints: [
          "Sports matches, concerts, films, and heavy rainstorms all share this event classifier!",
          "Same character as the second syllable of 运动场.",
        ],
        explanation:
          "Matches, performances, and films use the event classifier **场** (*chǎng*): **一场篮球比赛**. **本** is for books, **双** is for pairs, and **件** is for tops/matters.",
      },
      {
        id: "hobbies-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sports-verbs",
        question: "On a sunny weekend at Sentosa Beach (**圣淘沙海边**), Year 8 classmates set up a net and hit a volleyball over it with their hands. Which Mandarin phrase describes this sport?",
        options: ["踢排球 (tī páiqiú)", "骑排球 (qí páiqiú)", "玩排球 (wán páiqiú)", "打排球 (dǎ páiqiú)"],
        answerIndex: 3,
        hints: ["Volleyball is struck with your hands — look for the verb with the 扌 (hand) radical!"],
        explanation:
          "**打排球** (*dǎ páiqiú*) uses **打** because volleyball is played by striking the ball with your hands. A common trap is translating English 'play' as *玩排球*, or using **踢** (which is strictly for foot sports like **踢足球**).",
      },
      {
        id: "hobbies-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "creative-music-hobbies",
        question: "In the school rock band, Ethan plays the drums (**鼓**, *gǔ*) by striking them with drumsticks. Which verb completes **___ 鼓**?",
        options: ["吹 (chuī)", "打 (dǎ)", "拉 (lā)", "骑 (qí)"],
        answerIndex: 1,
        hints: [
          "Drums are percussion instruments — think about the physical motion of hitting a drum!",
          "It uses the exact same hand-strike verb (扌 radical) as hand-played ball sports.",
        ],
        explanation:
          "Percussion instruments struck with hands or drumsticks use **打** (*dǎ*): **打鼓** (*dǎgǔ*). Students often get trapped by **拉** (pulling a bow on strings) or **吹** (blowing wind instruments) simply because drums are musical instruments.",
      },
      {
        id: "hobbies-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "creative-music-hobbies",
        question: "During a cultural showcase, Linlin plays the traditional Chinese **古筝** (*gǔzhēng*, guzheng) by plucking its stretched strings with finger picks. Which phrase is correct?",
        options: ["弹古筝 (tán gǔzhēng)", "拉古筝 (lā gǔzhēng)", "吹古筝 (chuī gǔzhēng)", "下古筝 (xià gǔzhēng)"],
        answerIndex: 0,
        hints: [
          "Focus on how the musician makes sound: plucking strings with fingers!",
          "Plucked-string instruments share the same verb as piano (弹钢琴) and guitar (弹吉他).",
        ],
        explanation:
          "**弹古筝** (*tán gǔzhēng*) uses **弹** (*tán*) because the guzheng's strings are plucked with the fingers. A frequent misconception is picking **拉** just because **古筝** is a traditional Chinese stringed instrument like **二胡** — remember **拉** is only for bowed strings (**拉二胡**).",
      },
      {
        id: "hobbies-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "likes-degrees",
        question: "Your friend asks if you enjoy waking up at 5 a.m. to jog, and you want to reply politely that you **don't really like** it (without sounding as harsh as 'hate'). Which phrase fits best?",
        options: ["最讨厌跑步", "非常喜欢跑步", "最喜欢跑步", "不太喜欢跑步"],
        answerIndex: 3,
        hints: [
          "Look on the Preference Thermometer for the polite, softened negative expression!",
          "讨厌 means 'hate / strongly dislike', which is too blunt here.",
        ],
        explanation:
          "**不太喜欢跑步** (*bú tài xǐhuan pǎobù*) politely softens dislike to 'don't really like running'. Choosing **最讨厌跑步** ('hate running most') is a common register trap when a polite, mild negative is intended.",
      },
      {
        id: "hobbies-m1-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-verbs",
        question: "A classmate wants to say **'I go swimming on Saturdays'** and drafts four versions. Which sentence avoids the redundant-verb mistake?",
        options: [
          "我星期六去做游泳。",
          "我星期六去打游泳。",
          "我星期六去游泳。",
          "我星期六去玩游泳。",
        ],
        answerIndex: 2,
        hints: [
          "游泳 (yóuyǒng) is ALREADY a complete Verb + Object pair (游 = swim + 泳 = a swim)!",
          "Never stack an extra verb like 做, 打, or 玩 in front of 游泳.",
        ],
        explanation:
          "**我星期六去游泳。** is clean and natural because **游泳** already contains its own verb (**游**). Adding *做游泳* ('do swimming'), *打游泳*, or *玩游泳* is a classic English-interference trap.",
      },
    ],
  },
  {
    id: "hobbies-m2",
    title: "Paper 2 · Word Order, Separable Verbs & Hobby Reasons",
    questions: [
      {
        id: "hobbies-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "creative-music-hobbies",
        question: "Grandpa sits at a stone table under his HDB block moving carved pieces on a board. What is his hobby?",
        options: ["爬山 (páshān)", "集邮 (jíyóu)", "滑冰 (huábīng)", "下棋 (xiàqí)"],
        answerIndex: 3,
        hints: ["Board games and chess use the verb 下 ('place pieces down')."],
        explanation:
          "**下棋** (*xiàqí*) means 'playing chess / board games' (such as **下中国象棋**). **爬山** is hiking, **集邮** is stamp collecting, and **滑冰** is ice-skating.",
      },
      {
        id: "hobbies-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-verbs",
        question: "Which sentence follows Mandarin's **Golden STPV (Subject + Time + Place + Verb)** rule?",
        options: [
          "我星期六下午在学校体育馆打羽毛球。",
          "我打羽毛球在学校体育馆星期六下午。",
          "我在学校体育馆打羽毛球星期六下午。",
          "星期六下午打羽毛球我学校体育馆在。",
        ],
        answerIndex: 0,
        hints: [
          "Both Time (星期六下午) and Place (在学校体育馆) MUST come BEFORE the verb 打羽毛球!",
          "Check the order: Subject → Time → Place → Verb.",
        ],
        explanation:
          "**我星期六下午在学校体育馆打羽毛球。** puts Subject (**我**) + Time (**星期六下午**) + Place (**在学校体育馆**) before the action (**打羽毛球**). Putting place or time after the verb copies English word order.",
      },
      {
        id: "hobbies-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-verbs",
        question: "**游泳** (*yóuyǒng*) is a separable verb-object compound. How do you correctly say **'I swam for one hour yesterday'**?",
        options: [
          "我昨天游泳了一个小时。",
          "我昨天游了一个小时泳。",
          "我昨天一个小时游泳了。",
          "我昨天做了一个小时游泳。",
        ],
        answerIndex: 1,
        hints: [
          "Split 游 (verb) and 泳 (object)!",
          "Insert 了 + duration (一个小时) right between 游 and 泳.",
        ],
        explanation:
          "Because **游泳** is a separable **Verb + Object** compound (**游** + **泳**), **了** and the duration **一个小时** slot right between them: **游了一个小时泳**! Saying *游泳了一个小时* treats a verb-object phrase like a single verb.",
      },
      {
        id: "hobbies-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "creative-music-hobbies",
        question: "Which instrument belongs to a Singapore school's **华乐团** (*Huáyuètuán*, Chinese Orchestra) and uses the verb **吹** (*chuī*, to blow)?",
        options: ["钢琴 (gāngqín)", "小提琴 (xiǎotíqín)", "笛子 (dízi)", "二胡 (èrhú)"],
        answerIndex: 2,
        hints: [
          "吹 has the 口 (mouth) radical — you need a wind instrument!",
          "Notice the 竹 (bamboo) radical at the top of the correct instrument.",
        ],
        explanation:
          "**笛子** (*dízi*, Chinese bamboo flute) is a wind instrument played by blowing (**吹笛子**). **二胡** is also in the Chinese Orchestra, but it is a bowed two-stringed fiddle (**拉二胡**).",
      },
      {
        id: "hobbies-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "creative-music-hobbies",
        question: "How do you naturally say **'I like listening to music while drawing'**?",
        options: [
          "我喜欢不但听音乐，而且画画。",
          "我喜欢虽然听音乐，但是画画。",
          "我喜欢因为听音乐，所以画画。",
          "我喜欢一边听音乐，一边画画。",
        ],
        answerIndex: 3,
        hints: [
          "Which paired pattern expresses doing two ongoing actions at the exact same time?",
          "Look for the repeated two-character word meaning 'on one side… on the other side…'.",
        ],
        explanation:
          "**一边…一边…** (*yìbiān … yìbiān …*) expresses two simultaneous actions: **一边听音乐，一边画画** ('listening to music while drawing'). **不但…而且…** means 'not only… but also…'.",
      },
      {
        id: "hobbies-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "likes-degrees",
        question: "Someone asks why you never watch soap operas on TV. Which reply means **'Because watching TV is really boring'**?",
        options: [
          "因为看电视真没意思。",
          "因为看电视真不意思。",
          "因为看电视真没有意思了不。",
          "因为看电视真好意思。",
        ],
        answerIndex: 0,
        hints: [
          "'Interesting' is 有意思 (literally 'has meaning/fun').",
          "How do you ALWAYS negate 有 in Mandarin — 不 or 没?",
        ],
        explanation:
          "Since **有意思** starts with **有**, its negative MUST use **没**: **没意思** (*méi yìsi*, boring). **有** is never negated with **不** (*不意思* is ungrammatical), and **不好意思** means 'excuse me / embarrassed'!",
      },
      {
        id: "hobbies-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "likes-degrees",
        question: "Which sentence contains the classic **clause-level 和 error** that IGCSE examiners penalise?",
        options: [
          "我喜欢打网球和游泳。",
          "姐姐喜欢唱歌，和弟弟喜欢踢足球。",
          "我和好朋友一起去体育馆。",
          "爸爸喜欢看书和听音乐。",
        ],
        answerIndex: 1,
        hints: [
          "和 can join two nouns/pronouns (我和朋友) or two short verb phrases sharing ONE subject (喜欢唱歌和跳舞).",
          "和 can NEVER join two full clauses with different subjects ('Sister likes X, AND Brother likes Y')!",
        ],
        explanation:
          "**姐姐喜欢唱歌，和弟弟喜欢踢足球** is wrong because **和** NEVER connects two separate clauses in Mandarin! Simply use a comma (**姐姐喜欢唱歌，弟弟喜欢踢足球**). The other three sentences join words/phrases under one subject.",
      },
      {
        id: "hobbies-m2-q08",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "likes-degrees",
        question: "Put these three preference expressions in order from **MOST positive** to **MOST negative**:\n1. **不太喜欢**   2. **最喜欢**   3. **讨厌**",
        options: ["1 → 2 → 3", "3 → 1 → 2", "2 → 1 → 3", "2 → 3 → 1"],
        answerIndex: 2,
        hints: ["最喜欢 = favourite; 不太喜欢 = don't really like; 讨厌 = hate/dislike strongly."],
        explanation:
          "**最喜欢** (2, like best) → **不太喜欢** (1, don't really like) → **讨厌** (3, strongly dislike/hate) gives **2 → 1 → 3**.",
      },
      {
        id: "hobbies-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ability-hui-neng",
        question: "Which sentence is an **alternative grammatical way** to say **美美弹钢琴弹得非常好** ('Meimei plays the piano really well')?",
        options: [
          "美美弹得钢琴非常好。",
          "美美弹钢琴非常好得。",
          "美美得弹钢琴非常好。",
          "美美钢琴弹得非常好。",
        ],
        answerIndex: 3,
        hints: [
          "Keep 得 (de) glued right after the verb 弹!",
          "Instead of repeating 弹, move the object 钢琴 BEFORE 弹.",
        ],
        explanation:
          "Fronting the object **钢琴** gives **美美钢琴弹得非常好**, keeping **得** directly attached to the verb **弹** (**弹得非常好**). Splitting **弹得钢琴** or putting **得** at the end is ungrammatical.",
      },
      {
        id: "hobbies-m2-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cca-hobby-profile",
        question: "Read carefully: **我今年十三岁，从八岁开始学打羽毛球，到现在已经学了五年了。** Which statement is **TRUE**?",
        options: [
          "The speaker still plays badminton now and has learned it for 5 years",
          "The speaker learned badminton for 8 years and has now quit",
          "The speaker will start learning badminton at age 15",
          "The speaker only played badminton for 5 months in primary school",
        ],
        answerIndex: 0,
        hints: [
          "十三岁 (13 years old) minus 八岁 (started at age 8) = 五年 (5 years).",
          "What does 到现在已经学了五年了 (with double 了) tell you about whether they still play?",
        ],
        explanation:
          "Starting at age 8 (**从八岁开始**) and being 13 now (**今年十三岁**) equals 5 years (**五年**), and **到现在已经学了五年了** (double **了**) confirms the speaker is **still** learning/playing badminton up to the present!",
      },
      {
        id: "hobbies-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cca-hobby-profile",
        question: "Translate: **'After school I go to the sports field with my friends to play football.'**",
        options: [
          "放学以后我去运动场踢足球跟朋友一起。",
          "放学以后我跟朋友一起去运动场踢足球。",
          "我踢足球在运动场跟朋友一起放学以后。",
          "放学以后我跟朋友去运动场打足球一起。",
        ],
        answerIndex: 1,
        hints: [
          "With-phrases (跟朋友一起) MUST stand BEFORE the verb 去运动场踢足球!",
          "Check the verb for 足球: 踢, never 打!",
        ],
        explanation:
          "**放学以后我跟朋友一起去运动场踢足球。** places Time (**放学以后**), Subject (**我**), and With-phrase (**跟朋友一起**) before **去运动场踢足球**. Putting **跟朋友一起** at the end or saying *打足球* are classic errors.",
      },
      {
        id: "hobbies-m2-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sports-verbs",
        question: "Look at the radicals in **滑冰** (*huábīng*) and **滑雪** (*huáxuě*). Which one do you do on a frozen rink and which on a snowy mountain?",
        options: [
          "滑冰 = skiing; 滑雪 = ice-skating",
          "Both mean swimming indoors",
          "滑冰 = ice-skating; 滑雪 = skiing",
          "滑冰 = rollerblading; 滑雪 = hiking",
        ],
        answerIndex: 2,
        hints: ["冰 = ice (冫two-drop ice radical); 雪 = snow (雨 rain top)!"],
        explanation:
          "**冰** (*bīng*) means 'ice' (**滑冰** = ice-skating) and **雪** (*xuě*) means 'snow' (**滑雪** = skiing).",
      },
      {
        id: "hobbies-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ability-hui-neng",
        question: "Fill in the three blanks in order using **会**, **能**, and **可以**:\n**小丽很 ___ 唱歌，一分钟 ___ 唱完这首快歌。老师，晚会的时候她 ___ 唱这首歌吗？**",
        options: [
          "可以 / 会 / 能",
          "可以 / 能 / 会",
          "能 / 会 / 可以",
          "会 / 能 / 可以",
        ],
        answerIndex: 3,
        hints: [
          "Blank 1: 很 ___ 唱歌 ('really good at / skilled at singing') — only ONE of these modals can take 很!",
          "Blank 2: measurable physical speed/capability ('can finish singing this fast song in 1 minute') = 能; Blank 3: asking the teacher permission = 可以.",
        ],
        explanation:
          "**很会唱歌** = skilled at singing (**会** is the modal that pairs naturally with **很** to mean 'good at'!), **一分钟能唱完** = measurable capability (**能**), and **她可以唱…吗？** = asking the teacher's permission (**可以**).",
      },
      {
        id: "hobbies-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cca-hobby-profile",
        question: "Read: **昨天的校际网球比赛非常精彩，虽然对手很强，但是我们校队最后赢了！** What was the result of yesterday's tennis match?",
        options: [
          "Our school team won in the end despite strong opponents",
          "Our school team lost because it rained heavily",
          "The tennis match was cancelled until next week",
          "Nobody watched the match because it was boring",
        ],
        answerIndex: 0,
        hints: [
          "虽然对手很强 = although the opponents were strong.",
          "赢了 (yíng le) = won!",
        ],
        explanation:
          "**虽然对手很强，但是我们校队最后赢了！** means 'Although the opponents were strong, our school team won (**赢了**) in the end!'",
      },
      {
        id: "hobbies-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "likes-degrees",
        question: "Compare these two sentences:\n- A: **爸爸比妈妈更喜欢做饭。**\n- B: **爸爸没有妈妈那么喜欢拍照。**\nWho likes photography (**拍照**) MORE?",
        options: ["Dad (爸爸)", "Mum (妈妈)", "Both equally", "Neither of them likes photography"],
        answerIndex: 1,
        hints: [
          "Sentence A is about cooking (做饭); Sentence B is about photography (拍照).",
          "Decode A 没有 B 那么… ('A is not as … as B')!",
        ],
        explanation:
          "In Sentence B, **爸爸没有妈妈那么喜欢拍照** means 'Dad does not like taking photos as much as Mum does' — so **Mum (妈妈)** likes photography more!",
      },
      {
        id: "hobbies-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "likes-degrees",
        question: "You meet a new classmate from Shanghai and want to ask: **'What do you like doing in your free time?'** Which Mandarin question is most natural?",
        options: [
          "你什么时候空喜欢运动？",
          "你喜欢做什么空的时候？",
          "你空的时候喜欢做什么？",
          "你的空是什么时候喜欢？",
        ],
        answerIndex: 2,
        hints: [
          "Where must a time phrase like 空的时候 ('when you have free time') stand in Mandarin?",
          "Follow Subject (你) + Time (空的时候) + Verb (喜欢做什么)!",
        ],
        explanation:
          "**你空的时候喜欢做什么？** (*Nǐ kòng de shíhou xǐhuan zuò shénme?*) puts the time phrase **空的时候** right after the subject **你** and before **喜欢做什么**. Placing **空的时候** at the end copies English '...in your free time?' word order.",
      },
      {
        id: "hobbies-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-verbs",
        question: "During the December school holidays in Australia, Maya learned horse-riding (**马**, *mǎ*). Why does Mandarin say **骑马** (*qímǎ*) instead of *坐马* or *玩马*?",
        options: [
          "Because 骑 (with the 马 horse radical) is used whenever you straddle an animal or two-wheeled vehicle",
          "Because 骑 is the standard verb for every holiday sport played outdoors",
          "Because 坐 can only describe sitting on chairs inside a house",
          "Because 马 is a separable verb-object compound just like 游泳",
        ],
        answerIndex: 0,
        hints: [
          "Look at the left radical of 骑 (qí): it is 马 (horse)!",
          "Compare straddling a bike or horse (骑自行车, 骑马) with sitting inside a bus or MRT (坐地铁).",
        ],
        explanation:
          "**骑** (*qí*, with the **马** radical) encodes straddling a mount or two wheels (**骑马**, **骑自行车**). A common trap is using **坐** (which is for sitting inside enclosed transport like buses or trains) or English-style *玩马*.",
      },
      {
        id: "hobbies-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "likes-degrees",
        question: "After a demanding week of Year 8 exams, Sofia tells her teacher: **“放学以后听音乐可以放松心情。”** What reason is she giving for listening to music?",
        options: [
          "Because listening to music helps her win school competitions",
          "Because listening to music builds physical fitness and strength",
          "Because listening to music helps her cook dinner faster",
          "Because listening to music helps her relax and unwind",
        ],
        answerIndex: 3,
        hints: [
          "放松 (fàngsōng) = relax; 心情 (xīnqíng) = mood/mind.",
          "Think about what students most need right after a tough exam week!",
        ],
        explanation:
          "**可以放松心情** (*kěyǐ fàngsōng xīnqíng*) means 'helps relax one's mood / unwind' — one of the top IGCSE justifications for quiet hobbies. Students sometimes confuse **放松心情** with **锻炼身体** ('build physical fitness').",
      },
      {
        id: "hobbies-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "creative-music-hobbies",
        question: "Before bedtime, Leo reads for half an hour every night. Because **看书** (*kànshū*) is a separable verb-object compound, which sentence places **半个小时** ('half an hour') accurately?",
        options: [
          "睡觉以前我常常半个小时看书。",
          "睡觉以前我常常看书在半个小时。",
          "睡觉以前我常常看半个小时书。",
          "睡觉以前我常常做半个小时看书。",
        ],
        answerIndex: 2,
        hints: [
          "Split 看 (verb: read/look at) and 书 (object: book)!",
          "Slot the duration 半个小时 directly between 看 and 书, just like 跑半个小时步.",
        ],
        explanation:
          "**睡觉以前我常常看半个小时书。** splits the separable verb-object **看书** so the duration **半个小时** sits after the verb **看** and before the noun **书**. Putting **半个小时** before the verb (*半个小时看书*) confuses duration ('how long') with point-in-time ('when').",
      },
      {
        id: "hobbies-m2-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cca-hobby-profile",
        question: "Look at the two time phrases in **我下午四点练习一个小时小提琴。** Why does **下午四点** stand before **练习**, whereas **一个小时** comes after **练习**?",
        options: [
          "Because numbers bigger than one must always sit before the verb",
          "Because point-in-time ('when': 4 p.m.) goes BEFORE the verb, while duration ('how long': 1 hour) goes AFTER the verb",
          "Because musical instruments reverse normal Mandarin time word order",
          "Because 练习 is a modal verb like 会 and 可以",
        ],
        answerIndex: 1,
        hints: [
          "Ask two separate questions: WHEN does he start practising, and HOW LONG does he practise?",
          "Recall our CCA guide's rule separating point-in-time slots from duration slots!",
        ],
        explanation:
          "Mandarin strictly separates **when** an action happens (point-in-time BEFORE the verb: **下午四点练习**) from **how long** it lasts (duration AFTER the verb: **练习一个小时小提琴**). Confusing these two slots produces the classic exam mistake *我一个小时练习小提琴*.",
      },
    ],
  },
  {
    id: "hobbies-m3",
    title: "Paper 3 · IGCSE Club Notices, Timetables & Comprehension",
    questions: [
      {
        id: "hobbies-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sports-verbs",
        question: "Grandma goes to the Singapore Botanic Gardens at 7 a.m. every day to practise **太极拳** (*tàijíquán*, Tai Chi). Which verb precedes **太极拳**?",
        options: ["踢 (tī)", "骑 (qí)", "打 (dǎ)", "弹 (tán)"],
        answerIndex: 2,
        hints: ["Hand-form martial arts use the exact same hand-radical verb as basketball and badminton!"],
        explanation:
          "Tai Chi uses hand forms and movements, so Mandarin says **打太极拳** (*dǎ tàijíquán*).",
      },
      {
        id: "hobbies-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cca-hobby-profile",
        question: "Read the Tanglin CCA noticeboard:\n- **羽毛球队：星期二、星期四下午 3:30–5:00（体育馆）**\n- **华乐团：星期三下午 3:30–5:30（音乐室）**\n- **摄影俱乐部：星期五下午 3:30–4:30（美术室）**\nHow many hours per week does a student in the **羽毛球队** (Badminton Team) train **in total**?",
        options: ["1.5 hours", "2 hours", "2.5 hours", "3 hours"],
        answerIndex: 3,
        hints: [
          "3:30 to 5:00 p.m. is 1.5 hours per session.",
          "Notice the days listed for 羽毛球队: 星期二、星期四 (BOTH Tuesday AND Thursday)!",
        ],
        explanation:
          "Each badminton session (**3:30–5:00**) lasts 1.5 hours, and the team trains twice a week (**星期二、星期四**), giving 1.5 × 2 = **3 hours** per week in total!",
      },
      {
        id: "hobbies-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "likes-degrees",
        question: "Read Anni's message:\n**以前我很讨厌跑步，觉得又热又累；可是自从跟好朋友一起在东海岸公园跑步以后，我现在越来越喜欢跑步了！**\nHow has Anni's attitude towards running changed?",
        options: [
          "She used to hate running, but now likes it more and more after running with her good friend",
          "She used to love running, but quit because East Coast Park is too hot",
          "She prefers cycling alone rather than running with friends",
          "She only runs indoors on a treadmill now",
        ],
        answerIndex: 0,
        hints: [
          "以前我很讨厌跑步 = in the past I hated running.",
          "越来越喜欢 = like it more and more!",
        ],
        explanation:
          "**以前…讨厌…；可是现在越来越喜欢跑步了** contrasts her past dislike (**以前讨厌**) with growing enjoyment now (**越来越喜欢**) since running at East Coast Park with her friend.",
      },
      {
        id: "hobbies-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "creative-music-hobbies",
        question: "Read: **哥哥周末很少出门，总是待在房间里玩电脑游戏。妈妈说这样对眼睛不好，让他多去户外运动。** Why is Mum worried about older brother?",
        options: [
          "He spends too much money buying sports shoes",
          "Staying indoors playing computer games all weekend is bad for his eyes",
          "He practises the guitar too loudly at night",
          "He hurt his knee playing football outdoors",
        ],
        answerIndex: 1,
        hints: [
          "很少出门 = rarely goes out; 玩电脑游戏 = plays computer games.",
          "对眼睛不好 = bad for one's eyes!",
        ],
        explanation:
          "Older brother rarely goes out at weekends and always plays computer games in his room (**总是待在房间里玩电脑游戏**), which Mum warns is bad for his eyes (**对眼睛不好**).",
      },
      {
        id: "hobbies-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ability-hui-neng",
        question: "Spot the **ONLY** sentence where **得** is used **100% accurately**:",
        options: [
          "弟弟游泳得比我快。",
          "弟弟游得泳比我快。",
          "弟弟游泳游得比我快。",
          "弟弟得游泳比我快。",
        ],
        answerIndex: 2,
        hints: [
          "游泳 is a Verb + Object compound (游 = verb, 泳 = object).",
          "Degree particle 得 must follow the verb 游 — repeat 游 after 游泳!",
        ],
        explanation:
          "Because **游泳** is a Verb + Object compound, you repeat the verb **游** before **得**: **弟弟游泳游得比我快** ('Little brother swims faster than me'). *游泳得…* puts **得** after the noun **泳**, and *游得泳* splits the complement inside the object.",
      },
      {
        id: "hobbies-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cca-hobby-profile",
        question: "Read this club poster:\n**欢迎参加中文戏剧社！不管你会不会演戏，只要你对说中文和表演感兴趣，都可以报名！**\nWho is allowed to sign up (**报名**) for the Chinese Drama Club?",
        options: [
          "Only students who already know how to act professionally",
          "Only students who play an instrument in the orchestra",
          "Only Year 9 and Year 10 students",
          "Anyone interested in speaking Mandarin and performing, whether or not they know how to act yet",
        ],
        answerIndex: 3,
        hints: [
          "不管你会不会演戏 = regardless of whether you know how to act or not.",
          "只要…都… = as long as…, everyone can…!",
        ],
        explanation:
          "**不管你会不会演戏** ('no matter whether you know how to act or not') + **只要你对说中文和表演感兴趣，都可以报名** welcomes anyone interested in speaking Mandarin and performing!",
      },
      {
        id: "hobbies-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-verbs",
        question: "Which pair of activities **BOTH** contain the **足** (foot) radical in their first character because your legs/feet power the motion?",
        options: [
          "跑步 & 跳舞 (running & dancing)",
          "画画 & 看书 (drawing & reading)",
          "唱歌 & 吹笛子 (singing & playing flute)",
          "做饭 & 拍照 (cooking & photography)",
        ],
        answerIndex: 0,
        hints: [
          "Look closely at the left side of 跑 (pǎo) and 跳 (tiào)!",
          "Compare with 踢 (tī) in 踢足球.",
        ],
        explanation:
          "Both **跑** (*pǎo*, run) in **跑步** and **跳** (*tiào*, jump/leap) in **跳舞** start with the **足** (foot) radical on the left!",
      },
      {
        id: "hobbies-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cca-hobby-profile",
        question: "Read this survey of 40 Year 8 students' favourite sports:\n**喜欢打篮球的有十二个人，喜欢游泳的比喜欢打篮球的多三个人，剩下的学生最喜欢打羽毛球和踢足球。**\nHow many students chose **swimming (游泳)** as their favourite?",
        options: ["9 students", "15 students", "25 students", "27 students"],
        answerIndex: 1,
        hints: [
          "喜欢打篮球的有十二个人 = 12 students like basketball.",
          "喜欢游泳的比喜欢打篮球的多三个人 = 'those who like swimming are 3 MORE than those who like basketball'!",
        ],
        explanation:
          "12 students like basketball (**十二个人**), and swimming has **3 more than basketball** (**比喜欢打篮球的多三个人**): 12 + 3 = **15 students**!",
      },
      {
        id: "hobbies-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "creative-music-hobbies",
        question: "Read: **妹妹觉得看英文小说很有意思，可是我觉得看电影比看书更有意思。** What is the narrator's opinion?",
        options: [
          "Reading books is much more interesting than watching films",
          "Both reading books and watching films are boring",
          "Watching films is even more interesting than reading books",
          "Only younger sister likes watching films",
        ],
        answerIndex: 2,
        hints: [
          "Focus on the second clause after 可是我觉得…",
          "A 比 B 更有意思 = 'A is even more interesting than B'.",
        ],
        explanation:
          "**我觉得看电影比看书更有意思** means 'I think watching films (**看电影**) is even more interesting than reading books (**看书**).' ",
      },
      {
        id: "hobbies-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "likes-degrees",
        question: "Which sentence uses **不但…而且…** accurately to justify a hobby?",
        options: [
          "打网球不但可以锻炼身体，但是能交新朋友。",
          "打网球不但可以锻炼身体，所以能交新朋友。",
          "打网球可以锻炼身体不但，而且交新朋友。",
          "打网球不但可以锻炼身体，而且能交很多新朋友。",
        ],
        answerIndex: 3,
        hints: [
          "Pair 不但 with 而且 (never 但是 or 所以).",
          "Place 不但 right after the shared topic/subject 打网球!",
        ],
        explanation:
          "**打网球不但可以锻炼身体，而且能交很多新朋友。** places **不但** after the shared subject **打网球** and completes the pair with **而且**.",
      },
      {
        id: "hobbies-m3-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cca-hobby-profile",
        question: "When it pours with tropical rain in Singapore, students move from the outdoor **运动场** (*yùndòngchǎng*) into the indoor **体育馆** (*tǐyùguǎn*). What is a **体育馆**?",
        options: [
          "Indoor sports hall / gymnasium",
          "School library",
          "Science laboratory",
          "Outdoor running track",
        ],
        answerIndex: 0,
        hints: ["体育 = physical education / sports; 馆 = indoor hall/building."],
        explanation:
          "**体育馆** (*tǐyùguǎn*) is an indoor sports hall / gymnasium, contrasting with the open-air **运动场** / **操场** (sports field).",
      },
      {
        id: "hobbies-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "creative-music-hobbies",
        question: "Four friends introduce their musical hobbies:\n- 小明：我会**弹**一种西洋乐器，有黑白琴键。\n- 小华：我会**拉**一种只有两根弦的中国乐器。\n- 小丽：我会**吹**一种竹子做的中国乐器。\n- 小文：我会**拉**一种西洋管弦乐器。\nWhat instrument does **Xiaohua (小华)** play?",
        options: ["钢琴 (piano)", "二胡 (erhu)", "笛子 (bamboo flute)", "小提琴 (violin)"],
        answerIndex: 1,
        hints: [
          "Xiaohua uses the verb 拉 (bowed instrument) — that narrows it to 二胡 or 小提琴.",
          "Read Xiaohua's clue: 只有两根弦的中国乐器 ('a Chinese instrument with only TWO strings')!",
        ],
        explanation:
          "**拉** + **两根弦的中国乐器** ('two-stringed Chinese instrument') uniquely identifies **二胡** (*èrhú* — notice **二** = two!). Xiaoming plays **钢琴** (black-and-white keys), Xiaoli plays **笛子** (bamboo wind), and Xiaowen plays **小提琴** (Western bowed string).",
      },
      {
        id: "hobbies-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ability-hui-neng",
        question: "A swimming-pool sign reads: **水深两米，不会游泳的人不可以下水！** Who is prohibited from entering this pool?",
        options: [
          "Anyone under two metres tall",
          "Swimmers wearing goggles",
          "People who do not know how to swim",
          "School swimming-team members",
        ],
        answerIndex: 2,
        hints: [
          "水深两米 = water depth 2 metres.",
          "不会游泳的人 = people who don't know how to swim; 不可以下水 = must not enter the water.",
        ],
        explanation:
          "Because the water is 2 metres deep (**水深两米**), **不会游泳的人不可以下水** warns that people who do not know how to swim (**不会游泳的人**) are not allowed into the water.",
      },
      {
        id: "hobbies-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sports-verbs",
        question: "Which sentence correctly expresses **'Every morning Dad jogs in the park for half an hour'**?",
        options: [
          "爸爸每天早上在公园跑步半个小时了。",
          "爸爸在公园跑半个小时步每天早上。",
          "爸爸每天早上半个小时在公园跑步。",
          "爸爸每天早上在公园跑半个小时步。",
        ],
        answerIndex: 3,
        hints: [
          "First check STPV: 爸爸 (S) + 每天早上 (T) + 在公园 (P) before the verb!",
          "Second check separable verb 跑步: insert duration 半个小时 BETWEEN 跑 and 步!",
        ],
        explanation:
          "**爸爸每天早上在公园跑半个小时步。** nails both rules at once: STPV (**爸爸每天早上在公园…**) AND splitting separable **跑步** round the duration (**跑半个小时步**).",
      },
      {
        id: "hobbies-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cca-hobby-profile",
        question: "Which paragraph opening has **ZERO** Mandarin grammar mistakes?",
        options: [
          "我对学校的课外活动很感兴趣，今年我参加了羽毛球队，每个星期四跟朋友一起练习。",
          "我很感兴趣对学校的课外活动，今年我参加了羽毛球队，和每个星期四练习。",
          "我对学校的课外活动很最喜欢，今年参加了玩羽毛球队每个星期四。",
          "我参加学校的课外活动今年，每个星期四练习羽毛球跟朋友一起在体育馆。",
        ],
        answerIndex: 0,
        hints: [
          "Check 对…很感兴趣 word order (prepositional phrase BEFORE 很感兴趣).",
          "Check there is NO clause-level 和, NO 很最, NO 玩羽毛球, and STPV is respected!",
        ],
        explanation:
          "**我对学校的课外活动很感兴趣，今年我参加了羽毛球队，每个星期四跟朋友一起练习。** follows every Mandarin grammar rule cleanly, while the other three contain *感兴趣对…*, clause-level *和*, *很最*, *玩羽毛球*, or English-order trailing modifiers.",
      },
      {
        id: "hobbies-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cca-hobby-profile",
        question: "Read these two CCA announcements:\n- **华乐团：欢迎会拉二胡、弹古筝或者吹笛子的同学加入！**\n- **摄影俱乐部：每周五下午去学校花园练习拍照，不需要自己带相机。**\nWho meets the requirement to join the **摄影俱乐部** (Photography Club)?",
        options: [
          "Only students who already own an expensive camera",
          "Any student free on Friday afternoons, even without bringing their own camera",
          "Only students who can already play the erhu or bamboo flute",
          "Only students already selected for the school badminton team",
        ],
        answerIndex: 1,
        hints: [
          "每周五下午 = every Friday afternoon; 练习拍照 = practise taking photos.",
          "Check the negation in 不需要自己带相机 ('do NOT need to bring your own camera')!",
        ],
        explanation:
          "**不需要自己带相机** explicitly states you do **not** need to bring your own camera, and sessions run every Friday afternoon (**每周五下午**). A common reading trap is skipping the **不** in **不需要** and thinking students must bring their own camera.",
      },
      {
        id: "hobbies-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "creative-music-hobbies",
        question: "Read Xiaowen's note: **我参加了学校的摄影俱乐部，虽然每天练习拍照很累，但是我觉得很快乐。** How is the character **乐** pronounced in **俱乐部** and **快乐**?",
        options: [
          "Both are pronounced yuè",
          "yuè in 俱乐部, and lè in 快乐",
          "lè in 俱乐部, and yuè in 快乐",
          "Both are pronounced lè",
        ],
        answerIndex: 3,
        hints: [
          "乐 is pronounced yuè ONLY in music words (音乐, 乐器, 华乐团, 乐队).",
          "俱乐部 (jùlèbù) literally means 'together-happy-department' — same meaning of 乐 as 快乐!",
        ],
        explanation:
          "Both **俱乐部** (*jùlèbù*, club) and **快乐** (*kuàilè*, happy) use **lè**! Students often misread **俱乐部** as *jùyuèbù* because they associate school clubs with music words like **音乐** (*yīnyuè*) and **乐器** (*yuèqì*).",
      },
      {
        id: "hobbies-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ability-hui-neng",
        question: "Read the PE teacher's note to Amir:\n**阿米尔，我知道你会打排球，而且打得很好。可是你昨天摔伤了手臂，所以这个星期五的校际比赛你不能上场，可以在场边帮队友加油！**\nWhy is Amir sitting on the sidelines (**场边**) this Friday?",
        options: [
          "Because he has never learned how to play volleyball",
          "Because he forgot to register for the volleyball CCA this term",
          "Because he injured his arm yesterday, so he cannot play on court even though he is skilled",
          "Because the teacher banned him from attending the match altogether",
        ],
        answerIndex: 2,
        hints: [
          "Notice the contrast between 你会打排球，而且打得很好 and 你昨天摔伤了手臂…不能上场!",
          "可以在场边帮队友加油 = you may cheer for your teammates from the sidelines.",
        ],
        explanation:
          "The teacher confirms Amir knows how to play well (**会打排球，而且打得很好**), yet because he injured his arm (**摔伤了手臂**), he is circumstantially unable to play on court (**不能上场**). Confusing **不能** with **不会** leads to the trap of thinking he lacks the skill.",
      },
      {
        id: "hobbies-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cca-hobby-profile",
        question: "Read Kai's profile: **我今年十四岁。我从九岁开始学游泳，从十一岁开始学弹吉他。到现在两样爱好我都还在坚持！** How many **more** years has Kai been learning swimming than guitar?",
        options: ["1 year more", "2 years more", "3 years more", "5 years more"],
        answerIndex: 1,
        hints: [
          "Calculate each duration separately from Kai's current age (十四岁 = 14): swimming = 14 − 9; guitar = 14 − 11.",
          "Remember the question asks how many MORE years (the difference between the two durations)!",
        ],
        explanation:
          "Kai is 14 now (**十四岁**): swimming from age 9 (**九岁**) = 5 years, and guitar from age 11 (**十一岁**) = 3 years, so he has learned swimming for 5 − 3 = **2 years more**. Stopping early at 5 years (swimming total) or 3 years (guitar total) is the classic comprehension trap.",
      },
      {
        id: "hobbies-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "likes-degrees",
        question: "Read Nadia's blog post:\n**哥哥对看书和画画都不感兴趣，他最喜欢周末去武吉知马山爬山；妹妹却既喜欢画画，又喜欢阅读中文故事书。**\nWhich summary of the siblings is **TRUE**?",
        options: [
          "Older brother prefers outdoor hiking to quiet hobbies, while younger sister enjoys both drawing and reading Chinese storybooks",
          "Both older brother and younger sister love hiking up Bukit Timah Hill every weekend",
          "Younger sister dislikes reading Chinese storybooks and only likes drawing",
          "Older brother is deeply interested in reading and painting indoors",
        ],
        answerIndex: 0,
        hints: [
          "Check 都不感兴趣 ('interested in neither') for 哥哥, and 最喜欢…爬山 ('likes hiking best').",
          "Decode 既…又… ('both… and…') and 阅读 ('reading') for 妹妹!",
        ],
        explanation:
          "Older brother is uninterested in both reading and drawing (**都不感兴趣**) and loves hiking up Bukit Timah Hill (**爬山**), whereas younger sister likes **both** drawing and reading Chinese storybooks (**既喜欢画画，又喜欢阅读中文故事书**). Missing the negation **都不** or misreading **阅读** ('reading') triggers the wrong interpretations.",
      },
    ],
  },
  {
    id: "hobbies-m4",
    title: "Paper 4 · Sport & Music Collocations, Radicals & Polyphones",
    questions: [
      {
        id: "hobbies-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sports-verbs",
        question: "Your cousin swings a wooden bat (**棒**, *bàng*) to hit a ball in **棒球** (*bàngqiú*, baseball). Which verb completes **___ 棒球**?",
        options: ["踢 (tī)", "骑 (qí)", "打 (dǎ)", "滑 (huá)"],
        answerIndex: 2,
        hints: ["Swinging a bat and throwing the ball both use your hands — pick the 扌 (hand) radical verb!"],
        explanation:
          "**打棒球** (*dǎ bàngqiú*) takes **打** (*dǎ*) because baseball is played by hitting and throwing with the hands. **踢** is only for foot sports (**踢足球**), **骑** is for riding/straddling, and **滑** is for gliding (**滑冰/滑雪**).",
      },
      {
        id: "hobbies-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "creative-music-hobbies",
        question: "In the school orchestra, Priya sits down and pulls a long bow across the strings of a **大提琴** (*dàtíqín*, cello). Which phrase accurately names what she does?",
        options: [
          "拉大提琴 (lā dàtíqín)",
          "弹大提琴 (tán dàtíqín)",
          "吹大提琴 (chuī dàtíqín)",
          "打大提琴 (dǎ dàtíqín)",
        ],
        answerIndex: 0,
        hints: ["Just like a violin (小提琴), a cello is played by pulling a horsehair bow across its strings!"],
        explanation:
          "All bowed string instruments use **拉** (*lā*, 'pull'): **拉大提琴** (cello), **拉小提琴** (violin), and **拉二胡** (erhu). A frequent student trap is using **弹** (reserved for plucked strings like guitar or keyboard keys like piano).",
      },
      {
        id: "hobbies-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sports-verbs",
        question: "After dinner, Grandma likes a gentle evening walk in the park: **吃晚饭以后，奶奶喜欢去公园 ___。** Which verb best fits a relaxing stroll (not fast jogging)?",
        options: ["爬山 (páshān)", "滑雪 (huáxuě)", "跑步 (pǎobù)", "散步 (sànbù)"],
        answerIndex: 3,
        hints: ["Look for the verb ending in 步 (steps) that means a leisurely stroll rather than running!"],
        explanation:
          "**散步** (*sànbù*) means 'to take a gentle walk / stroll', contrasting with faster **跑步** (*pǎobù*, 'to run / jog'). Learners often confuse **跑步** and **散步** because both end with **步** (steps).",
      },
      {
        id: "hobbies-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "creative-music-hobbies",
        question: "Every Wednesday afternoon, Ravi dips a brush in ink to practise Chinese calligraphy (**书法**, *shūfǎ*). Which verb pairs naturally with **书法**?",
        options: ["弹书法 (tán shūfǎ)", "写书法 (xiě shūfǎ)", "打书法 (dǎ shūfǎ)", "踢书法 (tī shūfǎ)"],
        answerIndex: 1,
        hints: ["Calligraphy is the art of writing characters with a brush — pick the verb meaning 'to write'!"],
        explanation:
          "**写书法** (*xiě shūfǎ*, 'practise / write calligraphy') uses **写** ('write'). Using catch-all verbs like **打** or **弹** ignores the concrete physical action of writing.",
      },
      {
        id: "hobbies-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-verbs",
        question: "Look at the shared left-hand radical **氵** in **游泳** (*yóuyǒng*) and **滑冰** (*huábīng*). What physical clue does **氵** give about both activities?",
        options: [
          "It marks water or smooth fluid gliding motion",
          "It marks sports played with a wooden bat or racket",
          "It marks ball games kicked with the feet",
          "It marks instruments blown with the mouth",
        ],
        answerIndex: 0,
        hints: [
          "Count the three little strokes on the left side of 游, 泳, and 滑: that is the three-drop water radical 氵!",
          "Swimming happens in water, and ice-skating/skiing involve gliding smoothly over frozen water.",
        ],
        explanation:
          "The **氵** (three-drop water) radical appears in both characters of **游泳** (swimming in water) and in **滑** (*huá*, gliding smoothly in **滑冰** and **滑雪**). Students sometimes mix up **氵** (water) with **扌** (hand, found in **打** and **拉**).",
      },
      {
        id: "hobbies-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "creative-music-hobbies",
        question: "Notice that **钢琴** (piano), **小提琴** (violin), and **大提琴** (cello) all end with **琴** (*qín*). What did **琴** originally represent in ancient China?",
        options: [
          "A bamboo wind flute blown with the mouth",
          "A round leather drum struck with sticks",
          "A stringed zither with stretched strings over a soundboard",
          "A carved stone chessboard under a pavilion",
        ],
        answerIndex: 2,
        hints: [
          "Look at the two matching parts (王王) at the top of 琴 — our guide explains their visual symbolism!",
          "All three modern instruments (piano, violin, cello) produce sound from stretched strings.",
        ],
        explanation:
          "In ancient China, **琴** (*qín*) represented stringed zithers with stretched strings over a soundboard — which is why modern Mandarin named pianos (**钢琴**, 'steel-*qín*'), violins (**小提琴**), and cellos (**大提琴**) with **琴**. Assuming **琴** means 'only piano' misses why bowed strings share it too.",
      },
      {
        id: "hobbies-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-verbs",
        question: "Why is **乒乓球** (*pīngpāngqiú*, table tennis) famous as one of Mandarin's cleverest word creations?",
        options: [
          "Because 乒 and 乓 mean 'fast' and 'slow' in classical Chinese",
          "Because 乒 and 乓 visually mimic a ball bouncing left and right off a table and sound like 'ping-pong'",
          "Because 乒 and 乓 both contain the 足 (foot) radical for quick footwork",
          "Because 乒 and 乓 literally translate to 'feather shuttlecock ball'",
        ],
        answerIndex: 1,
        hints: [
          "Compare the bottom strokes of 乒 (left leg) and 乓 (right leg) — picture a ball bouncing across a table!",
          "Say pīng-pāng aloud and listen to the sound effect.",
        ],
        explanation:
          "**乒** (*pīng*) and **乓** (*pāng*) are built symmetrically like a ping-pong table with a ball bouncing left and right, and their pronunciation imitates 'ping-pong'! A common slip is confusing **乒乓球** with **羽毛球** ('feather ball' = badminton).",
      },
      {
        id: "hobbies-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-verbs",
        question: "Each Mandarin ball-sport name gives a visual clue to its equipment or body part. Which match is **100% accurate**?",
        options: [
          "羽毛 ('feathers') → 网球 (tennis)",
          "网 ('net') → 篮球 (basketball)",
          "足 ('foot') → 排球 (volleyball)",
          "羽毛 ('feathers') → 羽毛球 (badminton), and 网 ('net') → 网球 (tennis)",
        ],
        answerIndex: 3,
        hints: [
          "Picture a shuttlecock's feathers (羽毛) vs the criss-cross mesh inside the character 网!",
          "Check which sport actually uses the character 足 ('foot') — it is 足球, not 排球.",
        ],
        explanation:
          "**羽毛** ('feathers') names the feathered shuttlecock in **羽毛球** (badminton), and **网** ('net') visually pictures the mesh of a tennis court in **网球** (tennis). Mixing up **羽毛球** and **网球** under exam pressure is a frequent vocabulary trap.",
      },
      {
        id: "hobbies-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "creative-music-hobbies",
        question: "In three of the words below, the character **乐** is pronounced **yuè** ('music'). Which word is the **ONLY** one where **乐** is pronounced **lè** ('happy')?",
        options: [
          "音乐 (music)",
          "乐器 (musical instrument)",
          "快乐 (happy)",
          "华乐团 (Chinese Orchestra)",
        ],
        answerIndex: 2,
        hints: [
          "Group every word tied to playing or listening to music under yuè.",
          "Pick the adjective describing a joyful feeling!",
        ],
        explanation:
          "**快乐** (*kuàilè*, happy) uses **lè**, whereas **音乐** (*yīnyuè*), **乐器** (*yuèqì*), and **华乐团** (*Huáyuètuán*) all belong to the music family (**yuè**). Misreading **音乐** as *yīnlè* or **乐器** as *lèqì* is a top oral-exam mistake.",
      },
      {
        id: "hobbies-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "creative-music-hobbies",
        question: "In an IGCSE essay, you have already written **看书** (*kànshū*) twice and want a higher-register two-character synonym meaning **to read / reading**. Which word fits best?",
        options: ["阅读 (yuèdú)", "集邮 (jíyóu)", "锻炼 (duànliàn)", "上网 (shàngwǎng)"],
        answerIndex: 0,
        hints: [
          "Recall the formal reading verb paired with 看书 in our guide's quiet hobbies list!",
          "Its second character 读 (dú) means 'read aloud / study'.",
        ],
        explanation:
          "**阅读** (*yuèdú*, e.g. **阅读中文故事书**) is the formal, high-scoring synonym for **看书** in IGCSE writing. Picking **上网** ('surf the internet') or **集邮** ('collect stamps') changes the hobby altogether.",
      },
      {
        id: "hobbies-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-verbs",
        question: "While cycling at East Coast Park, a Singapore uncle says: **“你的脚踏车很漂亮！”** What does **脚踏车** (*jiǎotàchē*) mean in everyday Singapore Mandarin?",
        options: [
          "Running shoes",
          "A badminton racket",
          "A swimming pool",
          "A bicycle (same as 自行车)",
        ],
        answerIndex: 3,
        hints: [
          "Break down the three characters: 脚 (foot) + 踏 (pedal/step on) + 车 (vehicle)!",
          "Think about what two-wheeled vehicle people ride at East Coast Park.",
        ],
        explanation:
          "**脚踏车** (*jiǎotàchē*, literally 'foot-pedal vehicle') is the everyday Singapore Mandarin term for **自行车** ('bicycle'). Students who spot only **脚** ('foot') sometimes guess running shoes by mistake.",
      },
      {
        id: "hobbies-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "creative-music-hobbies",
        question: "A student created a revision card of four musical instruments. Which verb-instrument pair contains a **verb error**?",
        options: [
          "弹吉他 (play the guitar)",
          "弹二胡 (play the erhu)",
          "吹笛子 (play the bamboo flute)",
          "打鼓 (play the drums)",
        ],
        answerIndex: 1,
        hints: [
          "Mime how each instrument is played: plucking, pulling a bow, blowing air, or striking!",
          "Remember the 二胡 (Chinese two-stringed fiddle) uses a horsehair bow.",
        ],
        explanation:
          "*弹二胡* is wrong because the **二胡** is played by **pulling a bow**, so it MUST be **拉二胡** (*lā èrhú*). Students often overgeneralise **弹** to every stringed instrument instead of separating plucked strings (**弹吉他**, **弹古筝**) from bowed strings (**拉二胡**, **拉小提琴**).",
      },
      {
        id: "hobbies-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-verbs",
        question: "In **每天锻炼身体**, the verb **锻炼** (*duànliàn*) originally meant forging metal in fire (notice the **钅** metal and **火** fire radicals). What does **锻炼身体** mean?",
        options: [
          "To cook healthy meals at home",
          "To collect sports stamps with classmates",
          "To take an afternoon nap after school",
          "To work out and strengthen one's body",
        ],
        answerIndex: 3,
        hints: [
          "身体 (shēntǐ) = body; forging metal makes it stronger and tougher!",
          "We use 锻炼身体 in IGCSE essays as a key benefit of sports and CCAs.",
        ],
        explanation:
          "**锻炼身体** (*duànliàn shēntǐ*) means 'to work out / exercise and toughen up one's body'. Seeing the **火** (fire) radical in **炼** sometimes tricks students into guessing 'cooking meals'.",
      },
      {
        id: "hobbies-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "creative-music-hobbies",
        question: "Uncle Lim keeps tidy albums full of rare old postage stamps from Singapore and China. Which two-character hobby verb from our topic describes his hobby?",
        options: ["下棋 (xiàqí)", "画画 (huàhuà)", "集邮 (jíyóu)", "拍照 (pāizhào)"],
        answerIndex: 2,
        hints: [
          "集 (jí) means 'collect / gather' and 邮 (yóu) comes from 邮票 ('postage stamps')!",
          "Eliminate chess (下棋), drawing (画画), and photography (拍照).",
        ],
        explanation:
          "**集邮** (*jíyóu*, literally 'collect postage stamps') means 'stamp collecting'. Students occasionally confuse it with **拍照** ('taking photos') because both involve keeping albums.",
      },
      {
        id: "hobbies-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "likes-degrees",
        question: "What is the exact toned Pinyin of **兴趣** ('interest'), and how do you correctly say **'to have no interest'**?",
        options: [
          "xìngqù — 没兴趣 (méi xìngqù)",
          "xīngqù — 不兴趣 (bù xìngqù)",
          "xìngqù — 不有兴趣 (bù yǒu xìngqù)",
          "xǐngqù — 没不兴趣 (méi bù xìngqù)",
        ],
        answerIndex: 0,
        hints: [
          "In 兴趣 and 感兴趣, 兴 takes the falling 4th tone (xìng)!",
          "Negating 有兴趣 ('have interest') must follow Mandarin's universal rule for negating 有.",
        ],
        explanation:
          "**兴趣** is read **xìngqù** (both 4th tone!), and the opposite of **有兴趣** is **没兴趣** (*méi xìngqù*) because **有** is ALWAYS negated with **没**, never **不** (*不有兴趣* and *不兴趣* are both ungrammatical).",
      },
      {
        id: "hobbies-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "creative-music-hobbies",
        question: "Choose the sequence of four verbs that completes ALL four hobbies accurately:\n**① ___ 排球   ② ___ 小提琴   ③ ___ 象棋   ④ ___ 电脑游戏**",
        options: [
          "玩 / 弹 / 下 / 打",
          "打 / 拉 / 下 / 玩",
          "打 / 弹 / 玩 / 下",
          "踢 / 拉 / 打 / 玩",
        ],
        answerIndex: 1,
        hints: [
          "Check each physical motion one by one: hand ball sport → bowed string → board game → video game!",
          "Only computer/video games belong with 玩; chess takes 下 and violin takes 拉.",
        ],
        explanation:
          "**打排球** (hand sport), **拉小提琴** (bowed string), **下象棋** (placing chess pieces on a board), and **玩电脑游戏** (computer games) give **打 / 拉 / 下 / 玩**. The classic traps are slipping **弹** onto **小提琴** or swapping **下** and **玩**.",
      },
      {
        id: "hobbies-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sports-verbs",
        question: "Which pair consists **exclusively** of self-contained separable verb-object hobbies (never taking *打* or *做* in front, and splitting around durations like **半个小时**)?",
        options: [
          "游泳 & 跑步 (swim & run)",
          "篮球 & 网球 (basketball & tennis)",
          "钢琴 & 笛子 (piano & flute)",
          "排球 & 足球 (volleyball & football)",
        ],
        answerIndex: 0,
        hints: [
          "Ask: which two words are ALREADY complete verbs on their own without needing 打, 踢, 弹, or 吹?",
          "Check which pair splits as 游了半个小时泳 and 跑了半个小时步!",
        ],
        explanation:
          "**游泳** (**游** + **泳**) and **跑步** (**跑** + **步**) are self-contained separable verb-object compounds, so they never take *做* or *打* and split around durations. **篮球, 网球, 钢琴, 笛子, 排球**, and **足球** are pure nouns that require action verbs (**打/踢/弹/吹**).",
      },
      {
        id: "hobbies-m4-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "likes-degrees",
        question: "It has been pouring with rain all afternoon, and Ben sighs: **“在家待了一天，我觉得很无聊！”** How does Ben feel?",
        options: [
          "Relaxed and refreshed",
          "Healthy and energetic",
          "Excited and thrilled",
          "Bored",
        ],
        answerIndex: 3,
        hints: [
          "Context clue: stuck indoors at home all day in the rain (在家待了一天)!",
          "无聊 (wúliáo) is a close partner of 没意思.",
        ],
        explanation:
          "**无聊** (*wúliáo*) means 'bored / boring' (**觉得很无聊** = 'feel very bored'). Learners sometimes confuse **无聊** with **放松** ('relaxed') because both can describe staying quietly at home.",
      },
      {
        id: "hobbies-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "creative-music-hobbies",
        question: "Read this sentence aloud carefully: **我最喜欢的爱好是下棋，因为下棋很好玩！** What are the exact tones of the two **好** characters (first in **爱好**, second in **好玩**)?",
        options: [
          "Both are 3rd tone: hǎo and hǎo",
          "Both are 4th tone: hào and hào",
          "First is 4th tone (àihào), second is 3rd tone (hǎowán)",
          "First is 3rd tone (àihǎo), second is 4th tone (hàowán)",
        ],
        answerIndex: 2,
        hints: [
          "好 is a polyphone: 3rd tone hǎo = 'good / nice / fun'; 4th tone hào = 'to love / be fond of'!",
          "Check which meaning applies in 爱好 ('hobby') vs 好玩 ('fun to play').",
        ],
        explanation:
          "In **爱好** (*àihào*), **好** means 'to be fond of' (4th tone **hào**), whereas in **好玩** (*hǎowán*, 'fun'), **好** means 'good/enjoyable' (3rd tone **hǎo**). Reading both as *hǎo* (*àihǎo*) is one of the most frequent oral-exam errors.",
      },
      {
        id: "hobbies-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sports-verbs",
        question: "Match each place to the exact Mandarin hobby phrase that fits it best:\n**① 武吉知马山 (Bukit Timah Hill)   ② 北京冬天的冰场 (Beijing winter ice rink)   ③ 圣淘沙海边 (Sentosa beach)**",
        options: [
          "① 滑雪  ② 爬山  ③ 骑马",
          "① 爬山  ② 滑冰  ③ 打沙滩排球",
          "① 滑冰  ② 滑雪  ③ 踢足球",
          "① 散步  ② 游泳  ③ 写书法",
        ],
        answerIndex: 1,
        hints: [
          "武吉知马山 ends with 山 (hill/mountain) → which sport climbs a hill?",
          "Look at 冰场 ('ice rink' — 冰 = ice!) vs 沙滩 ('sandy beach')!",
        ],
        explanation:
          "Bukit Timah Hill pairs with **爬山** ('hiking'), a winter ice rink (**冰场**) pairs with **滑冰** ('ice-skating'), and Sentosa beach pairs with **打沙滩排球** ('beach volleyball'). Swapping **滑冰** (ice) and **滑雪** (snow) is the classic trap here.",
      },
    ],
  },
  {
    id: "hobbies-m5",
    title: "Paper 5 · Modals (会/能/可以), 得 Complements & Sentence Frames",
    questions: [
      {
        id: "hobbies-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ability-hui-neng",
        question: "Complete the sentence about winter-sport skills: **我会滑冰，但是 ___ 滑雪。** ('I know how to ice-skate, but I don't know how to ski.')",
        options: ["不能 (bù néng)", "不会 (bú huì)", "不可以 (bù kěyǐ)", "没会 (méi huì)"],
        answerIndex: 1,
        hints: ["Skiing is a learned skill — pick the direct negative of 会 (huì)!"],
        explanation:
          "**不会** (*bú huì*) is the exact negative of learned-skill **会**. Saying *没会* is ungrammatical, and **不能** implies circumstances block you today rather than never having learned how to ski.",
      },
      {
        id: "hobbies-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ability-hui-neng",
        question: "A student asks the art teacher: **“老师，这里可以喝饮料吗？”** ('Teacher, may I drink beverages here?'). How does the teacher reply **'No, you may not'**?",
        options: ["不会！", "没可以！", "不感兴趣！", "不可以！"],
        answerIndex: 3,
        hints: ["Match the permission modal 可以 (kěyǐ) with its direct negative!"],
        explanation:
          "**不可以！** (*bù kěyǐ!*) directly refuses permission ('not allowed'). Learners sometimes invent *没可以* (negating with **没** instead of **不**) or reply *不会* ('don't know how to').",
      },
      {
        id: "hobbies-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ability-hui-neng",
        question: "Olympic champion swimmer Joseph Schooling wakes up with a high fever today. Which sentence accurately describes his situation?",
        options: [
          "他会游泳，可是今天发烧了，不能去游泳。",
          "他今天发烧了，所以今天不会游泳。",
          "他不可以游泳，因为他从来没学过游泳。",
          "他游泳得很好，可是今天不游泳会。",
        ],
        answerIndex: 0,
        hints: [
          "Has an Olympic swimmer forgotten HOW to swim because of a fever, or do today's health circumstances stop him?",
          "Use 会 for the skill he still possesses, and 不能 for today's illness barrier!",
        ],
        explanation:
          "**他会游泳，可是今天发烧了，不能去游泳。** separates permanent learned skill (**会**) from temporary circumstantial inability (**不能**). Writing *发烧了，所以不会游泳* is the classic Joseph Schooling misconception!",
      },
      {
        id: "hobbies-m5-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ability-hui-neng",
        question: "During swimming squad trials, the coach times each swimmer's speed: **小华一分钟 ___ 游五十米！** ('Xiaohua can swim 50 metres in one minute!'). Which word expresses this measurable physical capability?",
        options: ["最 (zuì)", "对 (duì)", "能 (néng)", "得 (de)"],
        answerIndex: 2,
        hints: [
          "We are measuring physical performance/capability (50 metres in 1 minute).",
          "Recall which of the three 'cans' handles measurable physical capability!",
        ],
        explanation:
          "**能** (*néng*) expresses measurable physical capability or performance (**一分钟能游五十米**). Picking **得** (degree particle after a verb) or **对** (coverb 'towards') breaks the modal slot before **游**.",
      },
      {
        id: "hobbies-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ability-hui-neng",
        question: "Your teammate texts you to shoot hoops after school, but you have piles of homework tonight: **“对不起，今天功课太多，我 ___ 去打球。”** Choose the best word for the blank.",
        options: ["不会 (bú huì)", "没能 (méi néng)", "讨厌 (tǎoyàn)", "不能 (bù néng)"],
        answerIndex: 3,
        hints: [
          "You know how to play basketball — your busy schedule tonight is what stops you!",
          "Choose the present/future negative of circumstantial 能.",
        ],
        explanation:
          "**不能** (*bù néng*) tells your friend that today's homework load stops you from going (**今天功课太多，我不能去打球**). Saying **不会** would falsely mean you do not know how to play basketball, while **没能** refers to an already-past failed attempt.",
      },
      {
        id: "hobbies-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ability-hui-neng",
        question: "Which sentence uses the neutral-tone degree particle **得** (*de*) correctly to say **'Younger sister dances really well'**?",
        options: [
          "妹妹跳舞得非常好。",
          "妹妹跳得非常好。",
          "妹妹得跳非常好。",
          "妹妹非常好跳得。",
        ],
        answerIndex: 1,
        hints: [
          "跳舞 (tiàowǔ) is a Verb + Object compound: 跳 (verb: dance/leap) + 舞 (object: dance).",
          "Degree particle 得 must touch the verb 跳 directly — NEVER follow the noun 舞!",
        ],
        explanation:
          "**妹妹跳得非常好。** attaches **得** immediately to the verb **跳** (you could also repeat the verb as **妹妹跳舞跳得非常好**). *妹妹跳舞得非常好* falls into the classic trap of putting **得** after the noun **舞**.",
      },
      {
        id: "hobbies-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ability-hui-neng",
        question: "Why is *他打篮球得很好* ungrammatical, whereas **他打篮球打得很好** and **他篮球打得很好** are both correct?",
        options: [
          "Because a Mandarin verb can hold only ONE right-hand attachment at a time — either an object (篮球) or a complement (得很好), never both side-by-side",
          "Because 篮球 is an adjective and must always stand before the verb",
          "Because 得 can only appear after sports played with feet",
          "Because 很好 must always be placed before the subject in Mandarin",
        ],
        answerIndex: 0,
        hints: [
          "Look at what sits directly to the right of the verb 打 in both valid sentences.",
          "Remember the 'one right-hand attachment' rule from our guide's Why It Works!",
        ],
        explanation:
          "A Mandarin verb can take only **one** right-hand attachment — either its object (**打篮球**) OR its degree complement (**打得很好**), never both back-to-back. Repeating **打** or fronting **篮球** gives **得** direct contact with the verb, preventing the *打篮球得很好* mistake.",
      },
      {
        id: "hobbies-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "likes-degrees",
        question: "Compare how Mandarin negates **感兴趣** and **有兴趣**. Which pair of negative sentences is **100% grammatical**?",
        options: [
          "我对下棋没感兴趣。 / 我对下棋不有兴趣。",
          "我对下棋不有兴趣。 / 我对下棋没不感兴趣。",
          "我对下棋不感兴趣。 / 我对下棋没兴趣。",
          "我感兴趣不下棋。 / 我兴趣没下棋。",
        ],
        answerIndex: 2,
        hints: [
          "Look at the first character of each expression: 感兴趣 starts with 感 (feel), whereas 有兴趣 starts with 有 (have)!",
          "How is 有 ALWAYS negated in Mandarin?",
        ],
        explanation:
          "**感兴趣** negates with **不** (**对下棋不感兴趣**), while **有兴趣** starts with **有** so it MUST negate with **没** (**对下棋没兴趣**). Writing *不有兴趣* or *没感兴趣* mixes up the two negation systems.",
      },
      {
        id: "hobbies-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "likes-degrees",
        question: "A Year 8 student writes four sentences about weekend hobbies. Which one contains an **illegal degree-adverb error**?",
        options: [
          "我非常喜欢跟朋友一起去骑自行车。",
          "我哥哥很最喜欢在体育馆打排球。",
          "弟弟不太喜欢在家一个人看电视。",
          "妹妹最讨厌又热又湿的下雨天。",
        ],
        answerIndex: 1,
        hints: [
          "Scan the degree words in front of 喜欢 and 讨厌 in every sentence!",
          "Spot two degree adverbs illegally stacked right next to each other.",
        ],
        explanation:
          "*很最喜欢* is ungrammatical because **最** ('most') is already a superlative and can NEVER be combined with **很** (**我哥哥最喜欢在体育馆打排球**). **非常喜欢**, **不太喜欢**, and **最讨厌** are all completely natural.",
      },
      {
        id: "hobbies-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "likes-degrees",
        question: "Translate into natural Mandarin: **'Doing sport every day is very good for your health.'**",
        options: [
          "每天做运动对身体很好。",
          "每天做运动很好对身体。",
          "每天做运动在身体很好。",
          "对每天做运动身体很好。",
        ],
        answerIndex: 0,
        hints: [
          "Use the coverb frame: 对 + Noun (身体) + 很好.",
          "Remember coverb phrases (对身体) come BEFORE the adjective 很好!",
        ],
        explanation:
          "**每天做运动对身体很好。** follows **Subject + 对 + 身体 + 很好**. Putting **对身体** at the end copies English '...good for your health', and replacing **对** with **在** confuses 'towards/for' with location 'at'.",
      },
      {
        id: "hobbies-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "creative-music-hobbies",
        question: "Which sentence uses **一边…一边…** naturally to describe two hobbies or actions happening at the **exact same time**?",
        options: [
          "我一边先吃早饭，一边明天去打网球。",
          "弟弟一边会弹钢琴，一边不会拉小提琴。",
          "姐姐喜欢一边画画，因为一边很放松。",
          "我喜欢一边坐地铁，一边听流行音乐。",
        ],
        answerIndex: 3,
        hints: [
          "Both slots after 一边 must be ongoing actions that genuinely happen simultaneously!",
          "Check which two actions one person can physically do at the same moment.",
        ],
        explanation:
          "**我喜欢一边坐地铁，一边听流行音乐。** pairs two genuinely simultaneous ongoing actions (riding the MRT while listening to pop music). Using **一边…一边…** for different days, contrasting skills (**会/不会**), or reasons (**因为**) is a common grammar misconception.",
      },
      {
        id: "hobbies-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cca-hobby-profile",
        question: "Unscramble these four parts into the **ONLY** natural Mandarin sentence:\n**① 在学校音乐室   ② 每个星期三放学以后   ③ 练习拉二胡   ④ 我跟华乐团的同学一起**",
        options: [
          "④ → ③ → ① → ②",
          "② → ③ → ④ → ①",
          "② → ④ → ① → ③",
          "① → ③ → ② → ④",
        ],
        answerIndex: 2,
        hints: [
          "Follow the Golden CCA Word Order: Time → Subject + 跟…一起 → 在 + Place → Main Verb!",
          "The main action 练习拉二胡 MUST land at the very end.",
        ],
        explanation:
          "**② 每个星期三放学以后，④ 我跟华乐团的同学一起 ① 在学校音乐室 ③ 练习拉二胡。** places Time, Subject + companion, and Place all before the verb **练习拉二胡**. Putting **在学校音乐室** or **每个星期三放学以后** after the verb is the classic English word-order trap.",
      },
      {
        id: "hobbies-m5-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ability-hui-neng",
        question: "Rewrite **姐姐写书法写得非常好。** ('Older sister writes calligraphy really well.') using **object-fronting** instead of verb repetition.",
        options: [
          "姐姐书法写得非常好。",
          "姐姐写书法得非常好。",
          "姐姐非常好写得书法。",
          "书法姐姐得写非常好。",
        ],
        answerIndex: 0,
        hints: [
          "Keep 得 glued right after the verb 写 (写得非常好)!",
          "Move the object 书法 directly in front of 写.",
        ],
        explanation:
          "**姐姐书法写得非常好。** fronts the object **书法** before **写得非常好**, keeping **得** touching the verb **写**. Simply deleting the second **写** (*姐姐写书法得非常好*) traps **得** after the noun **书法**.",
      },
      {
        id: "hobbies-m5-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cca-hobby-profile",
        question: "How do you accurately say **'Every evening I practise the guitar for forty-five minutes'** in Mandarin?",
        options: [
          "我每天晚上四十五分钟练习吉他。",
          "我每天晚上练习四十五分钟吉他。",
          "我每天晚上练习吉他四十五分钟了。",
          "我练习吉他每天晚上四十五分钟。",
        ],
        answerIndex: 1,
        hints: [
          "Point-in-time (每天晚上) goes BEFORE the verb 练习.",
          "Duration (四十五分钟) slots AFTER the verb 练习 and BEFORE the noun object 吉他!",
        ],
        explanation:
          "**我每天晚上练习四十五分钟吉他。** puts 'when' (**每天晚上**) before **练习** and 'how long' (**四十五分钟**) between **练习** and **吉他** (no completed-action **了** for a daily habit!). Placing **四十五分钟** before **练习** is a classic duration-order error.",
      },
      {
        id: "hobbies-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "likes-degrees",
        question: "You want to translate: **'Grandpa likes practising Tai Chi, and Grandma likes going for a stroll.'** Which sentence is **100% free of the IGCSE 和 error**?",
        options: [
          "爷爷喜欢打太极拳，和奶奶喜欢散步。",
          "爷爷喜欢打太极拳和奶奶喜欢散步。",
          "爷爷和喜欢打太极拳，奶奶喜欢散步。",
          "爷爷喜欢打太极拳，奶奶喜欢散步。",
        ],
        answerIndex: 3,
        hints: [
          "How many separate subjects and full clauses are there? Two: 爷爷… and 奶奶…!",
          "Can Mandarin 和 EVER join two full clauses?",
        ],
        explanation:
          "**爷爷喜欢打太极拳，奶奶喜欢散步。** connects two separate subject-verb clauses with a clean comma. Using **和** to translate English 'and' between two full clauses (*…，和奶奶喜欢散步*) is one of the most heavily penalised IGCSE writing errors.",
      },
      {
        id: "hobbies-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ability-hui-neng",
        question: "How do you politely say **'I don't play tennis very well'** using a negative **得** (*de*) complement?",
        options: [
          "我打网球不打得很好。",
          "我不网球打得很好。",
          "我网球打得不太好。",
          "我网球没打得好。",
        ],
        answerIndex: 2,
        hints: [
          "In a Verb + 得 + Adjective sentence, negation goes inside the complement AFTER 得 — NOT before the verb!",
          "Use polite softened negative 不太 right before 好.",
        ],
        explanation:
          "**我网球打得不太好。** negates the complement after **得** (**打得不太好**). Putting **不** or **没** before the verb **打** (*不打得很好* / *没打得好*) is a classic learner trap when forming negative degree complements.",
      },
      {
        id: "hobbies-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cca-hobby-profile",
        question: "Which sentence accurately says **'I have been learning tennis for four years (and I am still learning it now)'**?",
        options: [
          "我以前学了四年网球。",
          "我学了网球四年了。",
          "我四年学了网球了。",
          "我已经学了四年网球了。",
        ],
        answerIndex: 3,
        hints: [
          "Place the duration (四年) right after 学了 and before 网球!",
          "To guarantee the speaker STILL plays today, look for DOUBLE 了 (学了…了)!",
        ],
        explanation:
          "**我已经学了四年网球了。** nails both rules: duration **四年** sits between **学了** and **网球**, and **double 了** confirms the action continues into the present! Single **了** with **以前** implies a finished past period, while *学了网球四年了* and *四年学了网球了* misplace the duration.",
      },
      {
        id: "hobbies-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sports-verbs",
        question: "A student wrote the broken sentence: *我玩乒乓球在体育馆星期五下午。* Which correction fixes **BOTH** the verb error AND the word-order error?",
        options: [
          "我星期五下午在体育馆打乒乓球。",
          "我星期五下午在体育馆玩乒乓球。",
          "我打乒乓球星期五下午在体育馆。",
          "我在体育馆星期五下午踢乒乓球。",
        ],
        answerIndex: 0,
        hints: [
          "First fix the verb for table tennis (paddle in hand → 打, NEVER 玩 or 踢)!",
          "Second enforce STPV order: Subject (我) + Time (星期五下午) + Place (在体育馆) + Verb.",
        ],
        explanation:
          "**我星期五下午在体育馆打乒乓球。** fixes both errors simultaneously — replacing *玩* with **打** and moving Time (**星期五下午**) + Place (**在体育馆**) before the verb in STPV order. The traps leave *玩* unchanged, leave Time/Place at the end, or put Place before Time with wrong verb **踢**.",
      },
      {
        id: "hobbies-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ability-hui-neng",
        question: "You hear that your new classmate plays the guzheng, and you want to ask **'How well does she play the guzheng?'** Which question uses **得** (*de*) accurately?",
        options: [
          "她弹古筝得怎么样？",
          "她古筝弹得怎么样？",
          "她怎么样弹得古筝？",
          "她古筝得弹怎么样？",
        ],
        answerIndex: 1,
        hints: [
          "Even in a question (得怎么样？), neutral-tone 得 MUST stay glued to the verb 弹!",
          "Front the object 古筝 before 弹得怎么样.",
        ],
        explanation:
          "**她古筝弹得怎么样？** fronts **古筝** so **得** attaches directly to the verb **弹** (**弹得怎么样**, 'how well does she play?'). Writing *她弹古筝得怎么样* wrongly places **得** after the noun **古筝**.",
      },
      {
        id: "hobbies-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "likes-degrees",
        question: "Which sentence uses the correlative pair **既…又…** (*jì … yòu …*, 'both… and…') accurately to describe two hobbies?",
        options: [
          "妹妹既喜欢唱歌，但是喜欢跳舞。",
          "妹妹喜欢既唱歌，所以跳舞。",
          "妹妹既喜欢唱歌，又喜欢跳舞。",
          "既妹妹喜欢唱歌，而且又跳舞。",
        ],
        answerIndex: 2,
        hints: [
          "Always pair 既 (jì) with 又 (yòu) — never mix it with 但是 or 所以!",
          "Place 既 right after the shared subject 妹妹.",
        ],
        explanation:
          "**妹妹既喜欢唱歌，又喜欢跳舞。** places **既** after the shared subject **妹妹** and completes the frame cleanly with **又**. Mixing mismatched connectors like *既…但是…* or *既…所以…* is a classic IGCSE connector trap.",
      },
    ],
  },
  {
    id: "hobbies-m6",
    title: "Paper 6 · Singapore CCAs, Extended Reading & IGCSE Synthesis",
    questions: [
      {
        id: "hobbies-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cca-hobby-profile",
        question: "In Jiawei's CCA profile, he writes: **我今年进了学校的游泳校队，每个星期跟队友一起练习。** What do **校队** and **队友** mean?",
        options: [
          "School canteen & classmates",
          "School library & teachers",
          "Music room & instruments",
          "School varsity team & teammates",
        ],
        answerIndex: 3,
        hints: ["队 (duì) means 'team/squad'; 校 = school, 友 = friend!"],
        explanation:
          "**校队** (*xiàoduì*) means 'school varsity team' and **队友** (*duìyǒu*) means 'teammates'. Students sometimes mistake **校队** for **乐队** ('orchestra/band') or **同学** ('classmates').",
      },
      {
        id: "hobbies-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cca-hobby-profile",
        question: "At Tanglin Trust School, Chloe plays the violin in the **管弦乐队** (*guǎnxián yuèduì*), while her cousin plays the erhu in the **华乐团** (*Huáyuètuán*). What is the difference between these two CCAs?",
        options: [
          "管弦乐队 is a sports squad; 华乐团 is a photography club",
          "管弦乐队 is a Western symphony/wind-and-string orchestra; 华乐团 is a Chinese Orchestra",
          "Both are drama clubs that perform Chinese plays on stage",
          "管弦乐队 is only for singers; 华乐团 is only for pianists",
        ],
        answerIndex: 1,
        hints: ["Look at the clue characters: 管弦 (wind & string) + 乐队 (orchestra) vs 华 (Chinese) + 乐团 (orchestra)!"],
        explanation:
          "**管弦乐队** is a Western symphony (wind-and-string) orchestra, while **华乐团** is Singapore's iconic Chinese Orchestra (**华** = Chinese) featuring erhu, guzheng, and bamboo flute. Confusing **华乐团** with **戏剧社** (drama club) is a common CCA vocabulary slip.",
      },
      {
        id: "hobbies-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cca-hobby-profile",
        question: "Read the match update: **今天的校际排球比赛我们虽然输了，但是大家都很努力，下次一定会赢！** What happened in today's volleyball match?",
        options: [
          "The team won first place easily",
          "The match was rained off and moved indoors",
          "The team lost today, even though everyone tried very hard",
          "The team cancelled the match against strong opponents",
        ],
        answerIndex: 2,
        hints: ["Check BOTH verbs carefully: 今天…输了 (lost today) vs 下次一定会赢 (will definitely win next time)!"],
        explanation:
          "**今天…虽然输了** confirms the team **lost** (**输**, *shū*) today's match, while **下次一定会赢** expresses determination to win next time. Spotting **赢** ('win') at the end without reading **下次** ('next time') is a classic speed-reading trap!",
      },
      {
        id: "hobbies-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cca-hobby-profile",
        question: "Read Ryan's message: **星期六下午我常常跟爸爸去家附近的民众俱乐部体育馆打羽毛球。** Where do Ryan and his dad play badminton?",
        options: [
          "At the indoor sports hall of a community club near their home",
          "On the outdoor grass pitch at their school",
          "At an overseas winter resort during the holidays",
          "At the stone tables underneath their HDB block",
        ],
        answerIndex: 0,
        hints: [
          "家附近的 = near home; 民众俱乐部 = Singapore Community Club!",
          "体育馆 = indoor sports hall / gymnasium.",
        ],
        explanation:
          "**家附近的民众俱乐部体育馆** means 'the indoor sports hall (**体育馆**) at the community club (**民众俱乐部**) near home'. Confusing **民众俱乐部** with a school campus or HDB void deck (**组屋楼下**) misses the Singapore setting.",
      },
      {
        id: "hobbies-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cca-hobby-profile",
        question: "Read: **我哥哥对摄影非常感兴趣，今年当上了学校摄影俱乐部的会长。** What role does older brother hold in the photography club?",
        options: [
          "First-time beginner member",
          "Club president / leader",
          "PE sports coach",
          "Orchestra conductor",
        ],
        answerIndex: 1,
        hints: [
          "Look at the final two characters: 会长 (huìzhǎng).",
          "长 (zhǎng) means 'head / leader' (compare 校长 school principal)!",
        ],
        explanation:
          "**会长** (*huìzhǎng*) means 'club president / head of a society'. Students who confuse **会长** with **教练** ('coach') or guess 'new member' overlook the leadership character **长**.",
      },
      {
        id: "hobbies-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-verbs",
        question: "Read this passage:\n**妈妈每天早上六点半去新加坡植物园散步和打太极拳，通常运动四十五分钟。她说早晨空气好，也不太热，每天锻炼对身体很有帮助。**\nWhy does Mum choose 6:30 a.m. at the Botanic Gardens?",
        options: [
          "Because the Botanic Gardens closes to visitors at 7:00 a.m.",
          "Because she has a badminton match there with her school teammates",
          "Because she dislikes strolling indoors in shopping malls",
          "Because the morning air is fresh, it is not too hot, and daily exercise helps her health",
        ],
        answerIndex: 3,
        hints: [
          "Read Mum's exact explanation starting with 她说… ('She says…').",
          "早晨空气好 = morning air is good; 也不太热 = and not too hot; 对身体很有帮助 = very helpful for health.",
        ],
        explanation:
          "Mum explains **早晨空气好，也不太热，每天锻炼对身体很有帮助** ('the morning air is fresh, it isn't too hot, and daily exercise helps her health'). Picking plausible-sounding details not stated in the Chinese text is a classic IGCSE reading trap.",
      },
      {
        id: "hobbies-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "creative-music-hobbies",
        question: "Read: **上个周末，妈妈带我去滨海湾花园拍了很多漂亮的照片。虽然走了两个小时有点儿累，可是看到照片的时候，我们都开心极了！** What made them feel thrilled (**开心极了**)?",
        options: [
          "Winning first prize in a school photography competition",
          "Buying a brand-new camera at Orchard Road",
          "Looking at all the beautiful photos they had taken at Gardens by the Bay",
          "Riding bicycles along East Coast Park afterwards",
        ],
        answerIndex: 2,
        hints: [
          "滨海湾花园 = Gardens by the Bay; 拍了很多漂亮的照片 = took many beautiful photos.",
          "Look right before 我们都开心极了: 看到照片的时候 ('when seeing the photos')!",
        ],
        explanation:
          "**看到照片的时候，我们都开心极了** states they were thrilled when viewing the beautiful photos they took at Gardens by the Bay (**滨海湾花园**). Confusing **滨海湾花园** with **东海岸公园** (East Coast Park) or inventing a competition misreads the passage.",
      },
      {
        id: "hobbies-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "likes-degrees",
        question: "Read: **爸爸最大的爱好是做饭，周末常常在厨房一边听老歌，一边做海南鸡饭。大家都说他做的鸡饭最好吃！** Which two facts are **BOTH** true about Dad?",
        options: [
          "Cooking is his favourite hobby, and he listens to old songs while cooking Hainanese chicken rice",
          "He refuses to listen to music while cooking because it distracts him",
          "He only cooks chicken rice at the community club on Fridays",
          "Nobody in the family likes the chicken rice he cooks",
        ],
        answerIndex: 0,
        hints: [
          "最大的爱好是做饭 = biggest hobby is cooking.",
          "Spot 一边听老歌，一边做海南鸡饭 ('while listening to old songs, cooks Hainanese chicken rice') and 最好吃 ('most delicious')!",
        ],
        explanation:
          "Cooking is Dad's top hobby (**最大的爱好是做饭**), he multitasks with **一边听老歌，一边做海南鸡饭**, and everyone praises his chicken rice as the most delicious (**最好吃**). Missing **一边…一边…** causes learners to pick the wrong music statement.",
      },
      {
        id: "hobbies-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cca-hobby-profile",
        question: "Read Daniel's weekly hobby plan:\n- **星期一、星期三、星期五：每天晚上练习四十分钟钢琴。**\n- **星期六上午：去游泳池游一个小时泳。**\nHow many **hours** in total does Daniel spend on piano **and** swimming in one week?",
        options: ["2 hours", "2.5 hours", "3.5 hours", "3 hours"],
        answerIndex: 3,
        hints: [
          "Count how many days Daniel practises piano: 星期一, 星期三, 星期五 = 3 days × 40 minutes = 120 minutes (2 hours)!",
          "Don't forget to ADD Saturday morning's 1 hour of swimming (游一个小时泳)!",
        ],
        explanation:
          "Piano takes 3 days × 40 minutes = 120 minutes = 2 hours, plus 1 hour of swimming on Saturday (**游一个小时泳**) = **3 hours** total. Forgetting to add swimming gives the trap answer **2 hours**, and misreading the three days as five weekdays overcounts drastically.",
      },
      {
        id: "hobbies-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ability-hui-neng",
        question: "Read the class survey on musical instruments:\n- **安安：我会弹钢琴，不会吹笛子。**\n- **明明：我会吹笛子，正在学拉二胡。**\n- **丽丽：我两种中国乐器都不会，可是钢琴弹得很好。**\nWhich two students **both** know how to play the piano?",
        options: [
          "安安 and 明明",
          "安安 and 丽丽",
          "明明 and 丽丽",
          "Only 安安",
        ],
        answerIndex: 1,
        hints: [
          "安安 directly says 我会弹钢琴.",
          "Read ALL of 丽丽's sentence past 可是 ('but'): 可是钢琴弹得很好!",
        ],
        explanation:
          "Both **安安** (**我会弹钢琴**) and **丽丽** (**可是钢琴弹得很好**) play the piano! Stopping halfway through 丽丽's sentence after **两种中国乐器都不会** ('cannot play either Chinese instrument') is the reading trap behind picking *Only 安安*.",
      },
      {
        id: "hobbies-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sports-verbs",
        question: "Read the holiday chat:\n- **小杰：今年十二月我们全家打算去日本滑雪，可是我只会滑冰，还不会滑雪！**\n- **小美：别担心，我去年学过滑雪，很快就能学会！**\nWhat is Xiaojie worried about before his December trip to Japan?",
        options: [
          "He knows how to ice-skate, but does not yet know how to ski",
          "He knows how to ski, but does not know how to ice-skate",
          "His family cancelled their December trip to Japan",
          "He cannot swim outdoors during winter",
        ],
        answerIndex: 0,
        hints: [
          "Distinguish 滑冰 (冰 = ice → ice-skate) from 滑雪 (雪 = snow → ski)!",
          "只会滑冰，还不会滑雪 = only knows how to ice-skate, still doesn't know how to ski.",
        ],
        explanation:
          "Xiaojie says **只会滑冰，还不会滑雪** — he only knows how to ice-skate (**滑冰**) and has not yet learned how to ski (**滑雪**) for Japan. Swapping the radicals **冰** (ice) and **雪** (snow) reverses the entire meaning!",
      },
      {
        id: "hobbies-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cca-hobby-profile",
        question: "Read the school sports report:\n**这个学期我们校羽毛球队一共参加了六场校际比赛。我们赢了四场，输了两场，最后拿了第二名！教练说大家进步很大。**\nWhich detail from the report is **TRUE**?",
        options: [
          "The badminton team won all six inter-school matches and took first place",
          "The badminton team lost four matches and withdrew from the tournament",
          "The badminton team played six matches, won four, and finished in second place",
          "The coach was unhappy because the team made no progress",
        ],
        answerIndex: 2,
        hints: [
          "Track every number carefully: 一共参加了六场 (6 total), 赢了四场 (won 4), 输了两场 (lost 2).",
          "Check the final rank: 第二名 = 2nd place (NOT 第一名)!",
        ],
        explanation:
          "The team played 6 matches (**六场**), won 4 (**赢了四场**), lost 2 (**输了两场**), and won 2nd place (**第二名**), with the coach praising their big progress (**进步很大**). Confusing **第二名** with **第一名** or swapping **赢** and **输** triggers the distractors.",
      },
      {
        id: "hobbies-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "likes-degrees",
        question: "Read this IGCSE essay excerpt:\n**只做运动不看书，知识会不够；只看书不做运动，身体会变弱。所以我认为中学生应该动静结合，既坚持运动，又培养安静的爱好。**\nWhat is the writer's core recommendation (**动静结合**)?",
        options: [
          "Secondary students should quit reading completely to focus on varsity sports",
          "Secondary students should combine active sports with quiet hobbies so both mind and body thrive",
          "Secondary students should stay indoors reading so they never get tired",
          "Secondary students should spend every evening playing computer games",
        ],
        answerIndex: 1,
        hints: [
          "Notice the balanced warning: ONLY sport → not enough knowledge; ONLY reading → weak body.",
          "Decode 既坚持运动，又培养安静的爱好 ('both keep up sport AND cultivate quiet hobbies')!",
        ],
        explanation:
          "**动静结合** ('combining active and quiet pursuits') is explained right after it: **既坚持运动，又培养安静的爱好** (keep up sports AND develop quiet hobbies). Reading only one half of the balanced argument leads to one-sided trap choices.",
      },
      {
        id: "hobbies-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ability-hui-neng",
        question: "A student wrote a 3-sentence CCA introduction. Find the **EXACT** grammar mistake:\n**① 我从十岁开始学打网球，已经学了三年了。② 我现在网球打得不错，去年还参加了校际比赛。③ 可是今天下午下大雨，所以我不会去运动场练习。**",
        options: [
          "Sentence ③ wrongly uses 不会 instead of 不能 — heavy rain stops him going today, it does not erase his tennis skill",
          "Sentence ① should replace 打网球 with 玩网球",
          "Sentence ② puts 得 in the wrong place; it should be 打网球得不错",
          "Sentence ① cannot contain two 了 characters in one sentence",
        ],
        answerIndex: 0,
        hints: [
          "Inspect each sentence against our guide's golden rules: ① double 了 duration, ② object-fronted 得, ③ modal verb for rain delay!",
          "Does heavy rain (下大雨) remove a learned skill (不会) or block today's circumstances (不能)?",
        ],
        explanation:
          "Sentences ① and ② are 100% grammatical (**已经学了三年了** and **网球打得不错**), whereas Sentence ③ commits the classic **不会 vs 不能** error: heavy rain creates circumstantial inability (**不能去运动场练习**), not loss of skill! A tempting trap is 'correcting' Sentence ② into broken *打网球得不错*.",
      },
      {
        id: "hobbies-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "creative-music-hobbies",
        question: "Read Evelyn's profile:\n**我不太喜欢剧烈的球类运动，可是我对传统中国文化和乐器非常感兴趣，尤其想学拉二胡或者吹笛子。**\nWhich Tanglin CCA matches Evelyn's interests best?",
        options: [
          "校篮球队 (School Basketball Team)",
          "游泳队 (Swimming Squad)",
          "摄影俱乐部 (Photography Club)",
          "华乐团 (Chinese Orchestra)",
        ],
        answerIndex: 3,
        hints: [
          "Evelyn says 不太喜欢球类运动 (doesn't really like ball sports).",
          "Spot the specific instruments she wants to learn: 拉二胡 (erhu) and 吹笛子 (bamboo flute)!",
        ],
        explanation:
          "**华乐团** (*Huáyuètuán*, Chinese Orchestra) is the CCA dedicated to traditional Chinese musical instruments such as **二胡** and **笛子**. Picking **摄影俱乐部** just because it is also non-sporting misses her explicit focus on **传统中国文化和乐器**.",
      },
      {
        id: "hobbies-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cca-hobby-profile",
        question: "Read the community swimming flyer:\n**社区游泳班：原价每个月八十新币；如果跟一个朋友一起报名，每个人每个月便宜十五新币！**\nIf Zara and her friend sign up **together** for **two months**, how much does **Zara alone** pay in total?",
        options: ["160 SGD", "145 SGD", "130 SGD", "260 SGD"],
        answerIndex: 2,
        hints: [
          "Original fee = 80 SGD/month (每个月八十新币); discount when joining with a friend = 15 SGD off PER MONTH per person (每个人每个月便宜十五新币).",
          "Calculate Zara's discounted monthly fee (80 − 15), then multiply by 2 months — for Zara ALONE!",
        ],
        explanation:
          "With the buddy discount, each person pays 80 − 15 = 65 SGD per month (**每个人每个月便宜十五新币**), so over 2 months Zara alone pays 65 × 2 = **130 SGD**. Subtracting 15 only once gives the trap **145 SGD**, and adding both friends together gives **260 SGD**.",
      },
      {
        id: "hobbies-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sports-verbs",
        question: "Read:\n**星期天早上在东海岸公园，爸爸跑了四十分钟步，哥哥骑了一个半小时自行车，妹妹在海边拍了半个小时照片。**\nWho spent the **LONGEST** time on their activity, and by how many minutes compared to Dad?",
        options: [
          "Dad — 40 minutes longer than older brother",
          "Older brother — 50 minutes longer than Dad",
          "Older brother — 30 minutes longer than Dad",
          "Younger sister — 10 minutes longer than Dad",
        ],
        answerIndex: 1,
        hints: [
          "Convert all three durations into minutes: 爸爸 = 四十分钟 (40 min); 哥哥 = 一个半小时 (90 min); 妹妹 = 半个小时 (30 min)!",
          "Subtract Dad's 40 minutes from older brother's 90 minutes.",
        ],
        explanation:
          "Older brother cycled for **一个半小时** = 90 minutes, Dad jogged for **四十分钟** = 40 minutes, and younger sister took photos for **半个小时** = 30 minutes. So older brother exercised **90 − 40 = 50 minutes longer** than Dad! Confusing **一个半小时** (90 min) with **半个小时** (30 min) is the main trap.",
      },
      {
        id: "hobbies-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "likes-degrees",
        question: "An IGCSE examiner compares four short hobby paragraphs. Which paragraph achieves the **highest language accuracy** with **ZERO** grammar errors?",
        options: [
          "我喜欢打篮球，我喜欢游泳，我也喜欢听音乐，和我最很喜欢弹吉他。",
          "我对打羽毛球很感兴趣，因为不但可以锻炼身体，但是能交新朋友。我星期六打羽毛球在体育馆。",
          "我会拉钢琴，也会弹小提琴，因为音乐真不意思，所以每天练习半个小时乐器。",
          "我最喜欢的运动是游泳，因为游泳不但很凉快，而且对身体好。此外，我对中国书法也很感兴趣，每个星期五放学以后都在学校练习一个小时。",
        ],
        answerIndex: 3,
        hints: [
          "Hunt for IGCSE red flags in each paragraph: 很最, clause-level 和, 不但…但是…, trailing 在体育馆, swapped 拉/弹, and 不意思!",
          "Verify that the cleanest paragraph handles 最喜欢, 不但…而且…, 对…感兴趣, STPV, and post-verbal duration flawlessly.",
        ],
        explanation:
          "The clean paragraph showcases **我最喜欢的运动是游泳**, **不但…而且…**, **对中国书法也很感兴趣**, STPV (**每个星期五放学以后都在学校…**), and post-verbal duration (**练习一个小时**) with zero flaws. The distractors fail on *和 + 最很喜欢*, *不但…但是… + trailing 在体育馆*, and *拉钢琴 / 弹小提琴 / 不意思*.",
      },
      {
        id: "hobbies-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ability-hui-neng",
        question: "Read this WhatsApp exchange:\n- **小亮：我从去年开始学弹吉他，可是现在还弹得不太好，下个月的音乐会我可以报名参加吗？**\n- **音乐老师：当然可以！只要你每天认真练习半个小时，下个月一定能弹得很好！**\nWhat does the music teacher tell Xiaoliang?",
        options: [
          "He is allowed to sign up, and if he practises carefully for 30 minutes daily, he will be able to play well next month",
          "He is not allowed to sign up until he has learned guitar for at least three years",
          "He should give up guitar and learn to blow the bamboo flute instead",
          "He already plays guitar better than every other student in the club",
        ],
        answerIndex: 0,
        hints: [
          "当然可以！ = Of course you may (permission granted)!",
          "只要你每天认真练习半个小时，下个月一定能弹得很好 = As long as you practise carefully for half an hour daily, next month you'll definitely be able to play very well.",
        ],
        explanation:
          "The teacher grants permission (**当然可以！**) and encourages Xiaoliang that 30 minutes of careful daily practice (**每天认真练习半个小时**) will enable him to play well (**一定能弹得很好**) by next month's concert. Missing **当然可以** or misreading **弹得不太好** as a permanent ban causes the trap answers.",
      },
      {
        id: "hobbies-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cca-hobby-profile",
        question: "Read Lin Mei's CCA profile carefully:\n**今年我参加了学校的羽毛球队和摄影俱乐部。每个星期二下午放学以后，我跟队友在体育馆练习一个半小时羽毛球；星期五下午我去美术室跟老师学拍照。我从九岁开始打羽毛球，到现在已经打了四年了。虽然训练有时候很累，但是不但让我交了很多好朋友，而且身体也越来越健康！**\nWhich statement about Lin Mei is **FALSE**?",
        options: [
          "She belongs to two CCAs this year: the badminton team and the photography club",
          "She is 13 years old now (started badminton at age 9 and has played for 4 years)",
          "She practises badminton in the art room on Friday afternoons",
          "She finds training tiring at times, yet enjoys making friends and getting healthier",
        ],
        answerIndex: 2,
        hints: [
          "Notice the question asks for the **FALSE** statement!",
          "Cross-check the day and room for each CCA: 星期二下午 → 体育馆 (羽毛球) vs 星期五下午 → 美术室 (学拍照).",
        ],
        explanation:
          "Lin Mei practises **badminton** on **Tuesday afternoons in the sports hall (体育馆)**, whereas on **Friday afternoons in the art room (美术室)** she learns **photography (学拍照)** — so saying she practises badminton in the art room on Fridays is **FALSE**! Skimming days and venues without matching each activity is the classic comprehension trap.",
      },
    ],
  },
];
