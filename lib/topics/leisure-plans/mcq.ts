import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "leisure-plans-m1",
    title: "Paper 1 · Free Time, Frequency & Plans Foundations",
    questions: [
      {
        id: "leisure-plans-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "free-time-activities",
        question: "What does **看电影** (*kàn diànyǐng*) mean in British English?",
        options: [
          "to watch a film",
          "to watch television",
          "to go online",
          "to take photographs",
        ],
        answerIndex: 0,
        hints: ["**看** means 'to watch', and **电影** literally means 'electric shadow'."],
        explanation:
          "**看电影** (*kàn diànyǐng*) means 'to watch a film' (or go to the cinema). 'To watch television' is **看电视** (*kàn diànshì*), and 'to go online' is **上网** (*shàngwǎng*).",
      },
      {
        id: "leisure-plans-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "free-time-activities",
        question: "Which Mandarin verb phrase specifically means 'to go window-shopping / stroll round the shops'?",
        options: ["散步", "逛街", "聊天", "休息"],
        answerIndex: 1,
        hints: ["Look for **街** (*jiē*, street) paired with a verb meaning 'stroll leisurely'."],
        explanation:
          "**逛街** (*guàngjiē*) means strolling round shops or shopping malls (even without buying anything). **散步** (*sànbù*) is going for a gentle walk in a park, **聊天** (*liáotiān*) is chatting, and **休息** (*xiūxi*) is resting.",
      },
      {
        id: "leisure-plans-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "free-time-activities",
        question: "What is the correct tone-marked Pinyin for **有空** ('to be free / have spare time')?",
        options: ["yǒu kōng", "yóu kòng", "yǒu kòng", "yòu kōng"],
        answerIndex: 2,
        hints: ["**有** is 3rd tone (*yǒu*), and **空** changes from 1st tone ('sky') to 4th tone when it means 'free time'!"],
        explanation:
          "In **有空** ('to have free time'), **空** is pronounced in the 4th tone: **yǒu kòng**. First-tone *kōng* refers to the sky or empty air (**天空**, **空气**).",
      },
      {
        id: "leisure-plans-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "frequency-adverbs",
        question: "Which frequency adverb means **'rarely / seldom'** (~10% of the time)?",
        options: ["总是", "常常", "有时候", "很少"],
        answerIndex: 3,
        hints: ["Literally 'very little / very few'."],
        explanation:
          "**很少** (*hěn shǎo*) means 'rarely / seldom'. **总是** (*zǒngshì*) is 'always', **常常** (*chángcháng*) is 'often', and **有时候** (*yǒushíhou*) is 'sometimes'.",
      },
      {
        id: "leisure-plans-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "frequency-adverbs",
        question: "Choose the sentence with natural Mandarin word order for *'I often go online at the weekend'*:",
        options: [
          "我周末常常上网。",
          "我上网常常周末。",
          "常常我上网在周末。",
          "我周末上网常常。",
        ],
        answerIndex: 0,
        hints: ["Remember Stage-Before-Action: Subject + Time + Frequency Adverb + Verb!"],
        explanation:
          "**我周末常常上网。** follows Subject (**我**) + Time (**周末**) + Frequency Adverb (**常常**) + Verb (**上网**). Mandarin never places **常常** or **周末** at the end of the sentence.",
      },
      {
        id: "leisure-plans-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "free-time-activities",
        question: "How do you say *'Grandpa reads books in the library on Sundays'* in natural Mandarin?",
        options: [
          "爷爷看书在图书馆星期天。",
          "爷爷星期天在图书馆看书。",
          "爷爷在图书馆星期天看书。",
          "星期天看书爷爷在图书馆。",
        ],
        answerIndex: 1,
        hints: [
          "Use STPV word order: Subject → Time → Place → Verb.",
          "Time (**星期天**) comes BEFORE Place (**在图书馆**), and both come before **看书**.",
        ],
        explanation:
          "**爷爷星期天在图书馆看书。** puts Subject (**爷爷**) + Time (**星期天**) + Location (**在图书馆**) + Action (**看书**) in exact STPV order. Putting **在图书馆** before **星期天** or after **看书** breaks STPV.",
      },
      {
        id: "leisure-plans-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "free-time-activities",
        question: "Why is *我常常聊天朋友* ungrammatical, and how should you fix it?",
        options: [
          "聊天 only applies to family members, so use 说话朋友.",
          "聊天 must go at the start of the sentence: 聊天我朋友.",
          "聊天 is a separable verb-object pair, so say 我常常跟朋友聊天.",
          "朋友 must take 个, so say 我常常聊天一个朋友.",
        ],
        answerIndex: 2,
        hints: [
          "In **聊天**, **聊** is the verb ('chat') and **天** is already its grammatical object!",
          "How do you introduce the person you do an activity *with*?",
        ],
        explanation:
          "Because **聊天** (*liáotiān*) already contains a verb (**聊**) + object (**天**), you cannot attach **朋友** after it. Introduce your companion before the verb with **跟**: **我常常跟朋友聊天。**",
      },
      {
        id: "leisure-plans-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "frequency-adverbs",
        question: "Rank these four frequency expressions from **most frequent (100%)** to **least frequent (0%)**:",
        options: [
          "常常 → 总是 → 有时候 → 从不",
          "总是 → 有时候 → 经常 → 从不",
          "经常 → 总是 → 很少 → 有时候",
          "总是 → 经常 → 有时候 → 从不",
        ],
        answerIndex: 3,
        hints: [
          "Which word means 100% ('always') and which means 0% ('never')?",
          "**经常** ('frequently/often') sits around 75%, higher than **有时候** ('sometimes', ~50%).",
        ],
        explanation:
          "From highest to lowest frequency: **总是** (100%, always) → **经常** (~75%, frequently) → **有时候** (~50%, sometimes) → **从不** (0%, never).",
      },
      {
        id: "leisure-plans-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "frequency-adverbs",
        question: "How do you say *'My older sister watches a film twice a week'*?",
        options: [
          "姐姐一个星期看两次电影。",
          "姐姐一个星期两次看电影。",
          "姐姐看电影一个星期二次。",
          "姐姐二次看电影一个星期。",
        ],
        answerIndex: 0,
        hints: [
          "Does the measure word **次** take **二** or **两**?",
          "Exact counted occurrences (**两次**) split verb-object phrases right after the verb **看**!",
        ],
        explanation:
          "**姐姐一个星期看两次电影。** uses **两次** (*liǎng cì*, never *二次*) and places the frequency complement directly after the verb **看** and before the object **电影**.",
      },
      {
        id: "leisure-plans-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-plans-dasuan",
        question: "Complete the question naturally: **这个周末你____做什么？** (*What do you plan to do this weekend?*)",
        options: ["总是", "打算", "以前", "从不"],
        answerIndex: 1,
        hints: [
          "Look at **这个周末** (*this weekend*) — it asks about a specific upcoming plan, not a habit or past time.",
          "Which verb means 'to plan / intend to'?",
        ],
        explanation:
          "**打算** (*dǎsuàn*, to plan to) asks about a specific upcoming intention: **这个周末你打算做什么？** **总是** and **从不** describe general habits, while **以前** means 'before / in the past'.",
      },
      {
        id: "leisure-plans-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-plans-dasuan",
        question: "Which sentence correctly says *'On Saturday I plan to do homework first, and then play on my phone'*?",
        options: [
          "星期六先我打算做作业，再玩手机。",
          "星期六我打算做作业先，玩手机再。",
          "星期六我打算先做作业，再玩手机。",
          "先星期六我做作业打算，再玩手机。",
        ],
        answerIndex: 2,
        hints: [
          "Both **先** ('first') and **再** ('then') are adverbs that must stand directly before their action verbs.",
          "**打算** governs the whole planned sequence.",
        ],
        explanation:
          "**星期六我打算先做作业，再玩手机。** puts **打算** after the subject, followed by **先 + Verb 1** (**先做作业**) and **再 + Verb 2** (**再玩手机**). Putting **先** before **我** or after **做作业** is ungrammatical.",
      },
      {
        id: "leisure-plans-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "together-invitations",
        question: "Translate: *'I often go to East Coast Park with my family.'*",
        options: [
          "我常常去东海岸公园跟家人。",
          "我跟家人常常去东海岸公园一起。",
          "跟家人我去常常东海岸公园。",
          "我常常跟家人一起去东海岸公园。",
        ],
        answerIndex: 3,
        hints: [
          "Where does **跟家人一起** ('together with family') sit relative to **去**?",
          "Frequency adverb **常常** comes BEFORE **跟家人一起**.",
        ],
        explanation:
          "**我常常跟家人一起去东海岸公园。** follows Subject (**我**) + Frequency (**常常**) + Companion (**跟家人一起**) + Verb + Destination (**去东海岸公园**). Never leave **跟家人** or **一起** dangling at the end!",
      },
      {
        id: "leisure-plans-m1-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "together-invitations",
        question: "Your friend texts: **我们星期天一起去圣淘沙，怎么样？** Which reply enthusiastically **accepts** the invitation?",
        options: [
          "好主意！我们几点见面？",
          "不好意思，星期天我有事。",
          "真不巧，我没有空。",
          "我们改天再去吧！",
        ],
        answerIndex: 0,
        hints: ["Look for the phrase meaning *'Good idea! What time shall we meet?'*"],
        explanation:
          "**好主意！我们几点见面？** ('Good idea! What time shall we meet?') warmly accepts the invitation. The other three choices (**不好意思…**, **真不巧…**, **改天再去吧**) all politely decline.",
      },
      {
        id: "leisure-plans-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weekend-diary-plan",
        question: "Which time expression means **'last weekend'**?",
        options: ["下个周末", "上个周末", "这个周末", "每个周末"],
        answerIndex: 1,
        hints: [
          "Mandarin pictures time vertically from top to bottom.",
          "Does 'above' (**上**) or 'below' (**下**) represent earlier time?",
        ],
        explanation:
          "**上个周末** (*shàng gè zhōumò*) means 'last weekend' (earlier time sits 'above'). **下个周末** is 'next weekend', **这个周末** is 'this weekend', and **每个周末** is 'every weekend'.",
      },
      {
        id: "leisure-plans-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "weekend-diary-plan",
        question: "Choose the ONLY sentence whose time marker, aspect particle, and negation all match without contradiction:",
        options: [
          "上个周末我打算去了电影院看电影。",
          "下个周末我跟姐姐去了乌节路逛街。",
          "上个周末因为下大雨，所以我没去公园散步。",
          "上个周末我没有去了图书馆看书。",
        ],
        answerIndex: 2,
        hints: [
          "Check each sentence's time phrase (**上个周末** = past vs **这个周末** = upcoming).",
          "Remember two strict bans: future **打算** never pairs with completed **了**, and past negative **没/没有** NEVER co-occurs with **了**!",
        ],
        explanation:
          "**上个周末因为下大雨，所以我没去公园散步。** is 100% grammatical: past **上个周末** is negated cleanly with **没去** (no **了**). Combining **打算** with **去了**, using **去了** with future **下个周末**, or writing *没有去了* are classic IGCSE aspect errors.",
      },
      {
        id: "leisure-plans-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "free-time-activities",
        question: "The character **休** (*xiū*, in **休息**, 'to rest') is made of two visual parts. What do its left and right components depict?",
        options: [
          "Sun (日) rising behind a mountain (山)",
          "Water (氵) flowing beside a road (走)",
          "Mouth (口) speaking under a roof (宀)",
          "A person (亻) leaning against a tree (木)",
        ],
        answerIndex: 3,
        hints: [
          "Look closely at the left side (**亻**) and the right side (**木**) of **休**.",
          "Picture a tired walker stopping in the shade at East Coast Park!",
        ],
        explanation:
          "**休** (*xiū*) combines the standing-person radical **亻** with the tree character **木**, depicting a person leaning against a tree to rest (**休息** *xiūxi*). Learners sometimes mix up **木** (*tree*) with **山** (*mountain*) or confuse **休** with roof-radical characters like **家**.",
      },
      {
        id: "leisure-plans-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "frequency-adverbs",
        question: "Which frequency adverb means **'occasionally'** (~20% of the time) in **爸爸____跟朋友去打羽毛球**?",
        options: ["偶尔", "总是", "常常", "从不"],
        answerIndex: 0,
        hints: [
          "Look at the frequency scale between **有时候** (~50%) and **很少** (~10%).",
          "Its tone-marked Pinyin has an apostrophe separating two 3rd-tone syllables: *ǒu'ěr*.",
        ],
        explanation:
          "**偶尔** (*ǒu'ěr*) means 'occasionally' (~20%), sitting neatly between **有时候** (~50%) and **很少** (~10%). A common trap is confusing **偶尔** with **常常** (~75%, often) or **总是** (100%, always), while **从不** means 0% ('never').",
      },
      {
        id: "leisure-plans-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-plans-dasuan",
        question: "You want to tell Mum politely *'I don't want to go to the shopping mall this afternoon'*. Why is **今天下午我不想去商场** much better than *今天下午我不要去商场*?",
        options: [
          "Because 想 can only be used in the afternoon, whereas 要 is only for mornings.",
          "Because 不要 can never be placed before the verb 去 in Mandarin.",
          "Because 不要 + Verb in conversation usually sounds like a command ('Don't go!'), whereas 不想 + Verb politely means 'don't want to'.",
          "Because 商场 is a place noun that only accepts 没想 instead of 不想.",
        ],
        answerIndex: 2,
        hints: [
          "Think about how **不要** sounds when spoken to someone before an action verb (like **不要玩手机！**).",
          "Which negative frame softens personal preference: **不想** or **不要**?",
        ],
        explanation:
          "**我不想去商场** politely expresses *'I don't want / don't feel like going to the mall'*. Because **不要 + Verb** commonly means *'Don't do it!'* (an imperative warning), translating English *'don't want to'* word-for-word as *不要* is a classic student trap; another mistake is using past-action **没** before **想** for a present wish.",
      },
      {
        id: "leisure-plans-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "together-invitations",
        question: "Your classmate asks **你这个星期六上午有空吗？** How do you accurately say *'I'm not free this Saturday morning'*?",
        options: [
          "这个星期六上午我不空。",
          "这个星期六上午我不有空。",
          "这个星期六上午我从不空。",
          "这个星期六上午我没空。",
        ],
        answerIndex: 3,
        hints: [
          "**有空** (*yǒu kòng*) is built on the verb **有** ('to have').",
          "How is **有** ALWAYS negated in Mandarin — with **不** or **没**?",
        ],
        explanation:
          "Because **有空** starts with **有**, it MUST be negated with **没**: **我没空** or **我没有空** (*méi kòng / méiyǒu kòng*). Writing *不有空* or *不空* is a frequent English-interference trap because **有** never takes **不**.",
      },
      {
        id: "leisure-plans-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "weekend-diary-plan",
        question: "Which sentence follows Mandarin's full **S-T-F-W-P-V** (*Subject → Time → Frequency → Companion → Place → Verb*) order for *'At weekends my younger brother often goes to the cinema with classmates to watch a film'*?",
        options: [
          "弟弟周末跟同学一起常常去电影院看电影。",
          "弟弟周末常常跟同学一起去电影院看电影。",
          "弟弟常常去看电影在电影院周末跟同学一起。",
          "弟弟周末常常去电影院看电影跟同学一起。",
        ],
        answerIndex: 1,
        hints: [
          "Set the stage in sequence: Subject (**弟弟**) → Time (**周末**) → Frequency (**常常**) → Companion (**跟同学一起**) → Destination (**去电影院**) → Action (**看电影**).",
          "Check carefully whether **常常** comes BEFORE or AFTER **跟同学一起**!",
        ],
        explanation:
          "**弟弟周末常常跟同学一起去电影院看电影。** keeps every stage element in exact order: frequency adverb **常常** stands BEFORE the companion phrase **跟同学一起**, and both stand before **去电影院看电影**. Putting **跟同学一起** before **常常** or trailing it at the end like English (*…看电影跟同学一起*) breaks Mandarin word order.",
      },
    ],
  },
  {
    id: "leisure-plans-m2",
    title: "Paper 2 · Invitations, Word Order & Singapore Hangouts",
    questions: [
      {
        id: "leisure-plans-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "free-time-activities",
        question: "What does **睡懒觉** (*shuì lǎnjiào*) mean when describing your Sunday morning?",
        options: [
          "to go to bed early",
          "to revise in the bedroom",
          "to feel sleepy in class",
          "to have a lie-in / sleep in late",
        ],
        answerIndex: 3,
        hints: ["**睡** = sleep, **懒** = lazy — what 'lazy sleep' do people enjoy on Sunday mornings?"],
        explanation:
          "**睡懒觉** (*shuì lǎnjiào*) means 'to have a lie-in / sleep in late'. 'To go to bed early' is **早睡** or **早点睡觉**.",
      },
      {
        id: "leisure-plans-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "free-time-activities",
        question: "Which building is **博物馆** (*bówùguǎn*)?",
        options: ["museum", "library", "cinema", "shopping mall"],
        answerIndex: 0,
        hints: ["Compare **图书馆** (books **书** = library) with **博物馆** (abundant **博** + artefacts **物**)."],
        explanation:
          "**博物馆** (*bówùguǎn*) is 'museum'. 'Library' is **图书馆** (*túshūguǎn*), 'cinema' is **电影院** (*diànyǐngyuàn*), and 'shopping mall' is **商场** (*shāngchǎng*).",
      },
      {
        id: "leisure-plans-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "frequency-adverbs",
        question: "Which sentence correctly uses **每天…都…** (*'My dad reads books every evening'*)?",
        options: [
          "爸爸都每天晚上看书。",
          "爸爸每天晚上都看书。",
          "爸爸每天晚上看书都。",
          "都爸爸每天晚上看书。",
        ],
        answerIndex: 1,
        hints: ["**都** (*dōu*) is an adverb: it must come AFTER the **每** phrase and directly BEFORE the verb!"],
        explanation:
          "**爸爸每天晚上都看书。** places **都** right after **每天晚上** and directly before the verb **看书**. **都** can never stand before the word it quantifies (**每天**) or at the end of a sentence.",
      },
      {
        id: "leisure-plans-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "frequency-adverbs",
        question: "Read Xiaoming's habit: **小明周末有时候在家上网，有时候去公园跑步。** How often does Xiaoming go running in the park?",
        options: [
          "Always (every single weekend)",
          "Never",
          "Sometimes",
          "Twice every day",
        ],
        answerIndex: 2,
        hints: [
          "Look at the repeated pattern **有时候…，有时候…**.",
          "What does **有时候** (*yǒushíhou*) mean?",
        ],
        explanation:
          "**有时候…，有时候…** means 'sometimes …, sometimes …', so Xiaoming **sometimes** surfs the internet at home and **sometimes** goes running in the park.",
      },
      {
        id: "leisure-plans-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-plans-dasuan",
        question: "In the question **这个假期你有什么打算？**, what part of speech is **打算**?",
        options: ["verb", "adjective", "adverb", "noun"],
        answerIndex: 3,
        hints: [
          "Look at the words right before **打算**: **有什么…** ('have what …').",
          "What kind of word follows **有什么**?",
        ],
        explanation:
          "After **有什么** ('what … do you have?'), **打算** functions as a **noun** meaning 'plan(s)'. **打算** is versatile: it works both as a verb (**我打算去…**) and as a noun (**有什么打算**).",
      },
      {
        id: "leisure-plans-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-plans-dasuan",
        question: "Which sentence best expresses a polite, gentle wish (*'I'd like to rest at home this Sunday afternoon'*) rather than a strict obligation?",
        options: [
          "这个星期天下午我想在家休息。",
          "这个星期天下午我得在家休息。",
          "这个星期天下午我从不在家休息。",
          "这个星期天下午我已经在家休息了。",
        ],
        answerIndex: 0,
        hints: [
          "Compare **想** (*xiǎng*, would like to) vs **得** (*děi*, must/have to).",
          "Which verb expresses a soft personal wish?",
        ],
        explanation:
          "**想** (*xiǎng*) expresses a gentle wish ('would like to'): **这个星期天下午我想在家休息。** **得** (*děi*) means 'must / have to', **从不** means 'never', and **已经…了** means 'already'.",
      },
      {
        id: "leisure-plans-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-plans-dasuan",
        question: "Translate *'After eating lunch, we plan to go shopping'* into idiomatic Mandarin:",
        options: [
          "以前吃午饭，我们打算去买东西。",
          "吃午饭以后，我们打算去买东西。",
          "以后吃午饭，我们打算买东西去。",
          "吃午饭以前，我们打算去买东西了。",
        ],
        answerIndex: 1,
        hints: [
          "'After' is **以后** (*yǐhòu*), while **以前** means 'before'.",
          "Does **以后** go BEFORE or AFTER the event phrase **吃午饭**?",
        ],
        explanation:
          "In Mandarin, **以后** ('after') is placed **after** the event clause: **吃午饭以后** ('eat lunch after' = after eating lunch). Writing *以后吃午饭* copies English word order and is wrong.",
      },
      {
        id: "leisure-plans-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "together-invitations",
        question: "Which of these invitation sentences contains a **grammatical error**?",
        options: [
          "我们星期六一起去看电影，好吗？",
          "你明天下午有空吗？",
          "我们一起去乌节路逛街，怎么样吗？",
          "我们三点在地铁站门口见面吧！",
        ],
        answerIndex: 2,
        hints: [
          "Check the question words at the end of each sentence.",
          "Can an open question word like **怎么样** also take the yes/no particle **吗**?",
        ],
        explanation:
          "**我们一起去乌节路逛街，怎么样吗？** is ungrammatical because **怎么样** ('how about it?') is already a question expression — adding **吗** doubles up question markers! Say **…，怎么样？** or **…，好吗？**.",
      },
      {
        id: "leisure-plans-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "together-invitations",
        question: "How do you politely decline a classmate's Saturday cinema invitation because you are busy?",
        options: [
          "我不去，电影很没意思！",
          "太好了，我们在门口等你！",
          "没问题，星期六下午见！",
          "不好意思，星期六下午我有事，我们改天再去吧！",
        ],
        answerIndex: 3,
        hints: [
          "Look for a polite apology opener (**不好意思**), a gentle reason (**我有事**), and a friendly rain check (**改天**).",
          "Avoid blunt refusals or acceptances!",
        ],
        explanation:
          "**不好意思，星期六下午我有事，我们改天再去吧！** ('Sorry, I have something on Saturday afternoon — let's go another day!') is warm, idiomatic, and scores full communication marks in IGCSE roleplays.",
      },
      {
        id: "leisure-plans-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "together-invitations",
        question: "Choose the correct sentence for *'Let's meet at the cinema entrance at 2 p.m.'*:",
        options: [
          "我们下午两点在电影院门口见面。",
          "我们见面下午两点在电影院门口。",
          "我们在电影院门口下午两点见面你。",
          "我们下午两点见面在电影院门口。",
        ],
        answerIndex: 0,
        hints: [
          "Apply STPV order: Subject (**我们**) + Time (**下午两点**) + Location (**在电影院门口**) + Verb (**见面**).",
          "Remember **见面** never takes a direct object like *见面你*!",
        ],
        explanation:
          "**我们下午两点在电影院门口见面。** puts Time (**下午两点**) before Location (**在电影院门口**), and both before **见面**.",
      },
      {
        id: "leisure-plans-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "free-time-activities",
        question: "Read: **姐姐周末很少在家看电视，她常常去植物园拍照或者散步。** What does the older sister rarely do at the weekend?",
        options: [
          "Take photos at the Botanic Gardens",
          "Watch television at home",
          "Go for a walk in the Botanic Gardens",
          "Read books in the library",
        ],
        answerIndex: 1,
        hints: [
          "Find the adverb **很少** (*hěn shǎo*, rarely) in the first clause.",
          "What activity immediately follows **很少在家**?",
        ],
        explanation:
          "**很少在家看电视** means she **rarely watches television at home**. By contrast, **常常去植物园拍照或者散步** says she *often* goes to the Botanic Gardens to take photos or stroll.",
      },
      {
        id: "leisure-plans-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-plans-dasuan",
        question: "How do you negate **打算** to say *'This weekend I don't plan to go out'*?",
        options: [
          "这个周末我没打算出去了。",
          "这个周末我打算没出去。",
          "这个周末我不打算出去。",
          "这个周末我别打算出去。",
        ],
        answerIndex: 2,
        hints: [
          "Is a weekend intention a present/future mental state (**不**) or a completed past action (**没**)?",
          "Avoid adding **了** when negating a future plan!",
        ],
        explanation:
          "Present/future intentions with **打算** are negated with **不** directly before **打算**: **这个周末我不打算出去。** (**别** means 'don't!' as an imperative command.)",
      },
      {
        id: "leisure-plans-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "together-invitations",
        question: "Put all five chunks into the ONLY grammatical Mandarin order:\n① **去乌节路买衣服**  ② **打算**  ③ **这个星期六**  ④ **我**  ⑤ **跟妈妈一起**",
        options: [
          "④ ② ⑤ ① ③",
          "③ ④ ⑤ ② ①",
          "④ ③ ① ② ⑤",
          "③ ④ ② ⑤ ①",
        ],
        answerIndex: 3,
        hints: [
          "Start with Time + Subject (**这个星期六我**).",
          "Does the auxiliary intention verb **打算** come BEFORE or AFTER **跟妈妈一起**?",
          "Auxiliary verbs (**打算 / 想 / 要**) always precede prepositional phrases (**跟…一起 / 在…**).",
        ],
        explanation:
          "The natural order is ③ **这个星期六** + ④ **我** + ② **打算** + ⑤ **跟妈妈一起** + ① **去乌节路买衣服** → **这个星期六我打算跟妈妈一起去乌节路买衣服。** Putting **跟妈妈一起** before **打算** (*我跟妈妈一起打算…*) changes the meaning or sounds awkward when only 'I' am stating my plan.",
      },
      {
        id: "leisure-plans-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "weekend-diary-plan",
        question: "Read Dalin's diary:\n**平时周末我总是睡懒觉，可是上个星期天我早上六点半就起床了，因为我要跟爸爸去东海岸公园骑自行车。这个周末我准备在家好好休息！**\nWhy did Dalin get up at 6:30 a.m. last Sunday?",
        options: [
          "Because he was going cycling at East Coast Park with his dad.",
          "Because he always gets up at 6:30 a.m. every weekend.",
          "Because he needed to rest at home all morning.",
          "Because he had an early Chinese lesson at school.",
        ],
        answerIndex: 0,
        hints: [
          "Look right after **因为** ('because') in the middle sentence.",
          "Contrast his usual habit (**平时周末总是睡懒觉**) with what happened **上个星期天**.",
        ],
        explanation:
          "After **因为**, Dalin explains **我要跟爸爸去东海岸公园骑自行车** — he was going cycling at East Coast Park with his dad. Normally (**平时周末**) he sleeps in, and **这个周末** he plans to rest at home.",
      },
      {
        id: "leisure-plans-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "frequency-adverbs",
        question: "Compare these two negative sentences:\n1. **我不常跟朋友去商场。**\n2. **我从来不跟朋友去商场。**\nWhat is the exact difference in meaning?",
        options: [
          "Sentence 1 is past tense; Sentence 2 is future tense.",
          "Sentence 1 means 'I don't often go to the mall with friends'; Sentence 2 means 'I never go to the mall with friends'.",
          "Sentence 1 is polite; Sentence 2 is ungrammatical.",
          "Sentence 1 means 'I never go'; Sentence 2 means 'I rarely go'.",
        ],
        answerIndex: 1,
        hints: [
          "**不常** negates **常** ('often' → 'not often').",
          "**从来不** means 'never at all (0%)'.",
        ],
        explanation:
          "**不常** (*bù cháng*) means 'not often / seldom' (maybe occasionally), whereas **从来不** (*cónglái bù*) is absolute 0% habitual negation ('never'). Both describe present/general habits.",
      },
      {
        id: "leisure-plans-m2-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "free-time-activities",
        question: "In **买东西** (*mǎi dōngxi*, 'to buy things / go shopping'), how is the second syllable **西** pronounced, and what changes if both syllables keep full 1st tones (*dōng-xī*)?",
        options: [
          "西 is 4th tone (dōngxì = 'things'), while two 1st tones mean 'shopping mall'.",
          "西 is 2nd tone (dōngxí = 'things'), while two 1st tones mean 'window-shopping'.",
          "西 is neutral tone (dōngxi = 'things'), while two 1st tones (dōng-xī) mean 'east and west'.",
          "西 is 3rd tone (dōngxǐ = 'things'), while two 1st tones mean 'supermarket'.",
        ],
        answerIndex: 2,
        hints: [
          "Literally **东** means 'east' and **西** means 'west' — one popular explanation links the word to Chang'an's East and West markets!",
          "Does the everyday word for 'things' put a strong tone or a light neutral tone on **西**?",
        ],
        explanation:
          "In **买东西** (*mǎi dōngxi*), **西** drops to a neutral tone so **东西** means 'things / stuff'; pronounced with two crisp 1st tones (*dōng-xī*), it means the compass directions 'east and west'. Pronouncing *mǎi dōngxī* with a heavy 1st tone on **西** is a common speaking slip.",
      },
      {
        id: "leisure-plans-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "frequency-adverbs",
        question: "Read this Tanglin Year 8 student's Sunday evening habit:\n**星期天晚上我一般在家复习功课，偶尔听一会儿音乐。**\nWhat does this tell us about the student's Sunday evenings?",
        options: [
          "They always listen to music all evening and never revise.",
          "They rarely revise at home and usually go to a concert.",
          "They never do homework on Sunday evenings because they have finished school.",
          "They generally revise schoolwork at home, and occasionally listen to music for a short while.",
        ],
        answerIndex: 3,
        hints: [
          "Check the meanings of **一般** (*yìbān*) and **偶尔** (*ǒu'ěr*).",
          "**复习功课** means 'revise schoolwork', and **一会儿** means 'a short while'.",
        ],
        explanation:
          "**一般** (*yìbān*) means 'generally / usually' and **偶尔** (*ǒu'ěr*) means 'occasionally', so the student generally revises schoolwork at home and occasionally listens to music for a bit. Students often confuse **一般** with **总是** ('always') or overlook **偶尔**, misreading the music habit as a nightly routine.",
      },
      {
        id: "leisure-plans-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-plans-dasuan",
        question: "You have a fixed weekly piano lesson scheduled at 8 a.m. tomorrow. Which sentence best expresses this firm scheduled commitment?",
        options: [
          "明天上午八点我要上钢琴课。",
          "明天上午八点我偶尔上钢琴课。",
          "明天上午八点我想上钢琴课吗？",
          "明天上午八点我上了钢琴课。",
        ],
        answerIndex: 0,
        hints: [
          "Compare the four future intention verbs: **打算**, **准备**, **想**, and **要**.",
          "Which verb marks a firm plan or scheduled obligation ('am going to / have to')?",
        ],
        explanation:
          "**明天上午八点我要上钢琴课。** uses **要** (*yào*) to express a firm, scheduled obligation ('I have / am going to have my piano lesson at 8 a.m. tomorrow'). Adding completed **了** (*上了*) contradicts **明天** ('tomorrow'), and **偶尔** ('occasionally') clashes with a single specific appointment.",
      },
      {
        id: "leisure-plans-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "together-invitations",
        question: "How do you accurately say *'Meimei invited me to go to her house for dinner on Saturday'* using **邀请** (*yāoqǐng*)?",
        options: [
          "美美邀请我去吃晚饭在她家星期六。",
          "美美星期六去她家邀请我吃晚饭。",
          "美美邀请我星期六去她家吃晚饭。",
          "星期六吃晚饭美美邀请我去她家。",
        ],
        answerIndex: 2,
        hints: [
          "Use the pivotal frame: **Inviter + 邀请 + Person + Time + Destination + Action**.",
          "Keep **星期六** and **去她家** BEFORE **吃晚饭**!",
        ],
        explanation:
          "**美美邀请我星期六去她家吃晚饭。** follows the pivotal structure **美美邀请我** ('Meimei invited me') + Time (**星期六**) + Destination (**去她家**) + Action (**吃晚饭**). Placing **在她家** and **星期六** at the end copies English word order, while moving **去她家** before **邀请** changes the meaning to Meimei going to her own house to invite you.",
      },
      {
        id: "leisure-plans-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "weekend-diary-plan",
        question: "Read this past-weekend diary reflection:\n**虽然上个星期六圣淘沙人很多，而且天气非常热，但是我们一家人在海边玩得很开心！**\nWhat is the writer's overall verdict on their Sentosa trip?",
        options: [
          "They left early because Sentosa was far too crowded and hot.",
          "Despite the crowds and intense heat, the whole family had a wonderful time at the beach.",
          "They plan to visit Sentosa next Saturday if the weather cools down.",
          "They stayed indoors at a shopping mall instead of going to the beach.",
        ],
        answerIndex: 1,
        hints: [
          "Spot the concessive connector pair **虽然…，但是…** ('although …, however …').",
          "Which half of a **虽然…但是…** sentence carries the writer's main conclusion?",
        ],
        explanation:
          "In **虽然…，但是…**, the **但是** clause delivers the main verdict: **我们一家人在海边玩得很开心！** ('our whole family had a great time at the beach!'), despite the crowds (**人很多**) and heat (**天气非常热**). A frequent reading trap is focusing only on the negative details in the **虽然** clause and assuming the trip was ruined.",
      },
    ],
  },
  {
    id: "leisure-plans-m3",
    title: "Paper 3 · IGCSE Reading, Dialogues & Nuance",
    questions: [
      {
        id: "leisure-plans-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "free-time-activities",
        question: "Which phrase means **'on ordinary weekdays / usually'** (often used to contrast with **周末**)?",
        options: ["放假", "改天", "平时", "门口"],
        answerIndex: 2,
        hints: ["**平** = ordinary/usual, **时** = time."],
        explanation:
          "**平时** (*píngshí*) means 'usually / on ordinary weekdays' (e.g. **我平时很忙，周末才有空**). **放假** is 'on holiday', **改天** is 'another day', and **门口** is 'entrance'.",
      },
      {
        id: "leisure-plans-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "making-plans-dasuan",
        question: "What does **准备** (*zhǔnbèi*) mean in **下个周末我们准备去植物园野餐**?",
        options: [
          "finished doing",
          "rarely do",
          "forgot to",
          "plan to / prepare to",
        ],
        answerIndex: 3,
        hints: ["Like **打算**, **准备** before an action verb expresses an upcoming plan or preparation."],
        explanation:
          "**准备** (*zhǔnbèi*) means 'to prepare to / intend to / plan to', so the sentence means 'Next weekend we plan to go to the Botanic Gardens for a picnic.'",
      },
      {
        id: "leisure-plans-m3-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "together-invitations",
        question: "What does **改天** (*gǎitiān*) mean in **我们改天再一起去看电影吧！**?",
        options: [
          "another day (rain check)",
          "every single day",
          "yesterday",
          "all day long",
        ],
        answerIndex: 0,
        hints: ["**改** means 'change' and **天** means 'day' — literally 'change the day'!"],
        explanation:
          "**改天** (*gǎitiān*, literally 'change day') means 'another day' — the standard friendly phrase when rescheduling an invitation.",
      },
      {
        id: "leisure-plans-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "free-time-activities",
        question: "Look closely at the measure word in **我想看那___新电影** (*'I'd like to watch that new film'*). Which classifier fits **电影**?",
        options: ["本", "部", "件", "张"],
        answerIndex: 1,
        hints: [
          "**本** is for books, **件** is for tops/matters, **张** is for flat tickets/tables.",
          "Films, dramas, and mobile phones use a dedicated classifier!",
        ],
        explanation:
          "Films take the measure word **部** (*bù*): **一部新电影** / **那部新电影**. Note that a *cinema ticket* (**电影票**) is flat paper, so a ticket takes **张** (**一张电影票**).",
      },
      {
        id: "leisure-plans-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "free-time-activities",
        question: "Compare:\n- **星期六我在家看书。**\n- **星期六我去图书馆看书。**\nWhy does the first sentence use **在** while the second uses **去**?",
        options: [
          "因为 家 cannot follow 去 in Mandarin.",
          "因为 图书馆 is bigger than 家.",
          "在 marks the static location where an action happens; 去 marks going to a destination in order to do the action.",
          "在 is only for past tense and 去 is only for future tense.",
        ],
        answerIndex: 2,
        hints: [
          "Translate **在家** ('at home') vs **去图书馆** ('go to the library').",
          "Think about static location vs movement towards a venue.",
        ],
        explanation:
          "**在 + Place + Verb** states *where* you perform an activity (**在家看书** = read at home), while **去 + Place + Verb** forms a serial-verb chain meaning *go somewhere to do* the activity (**去图书馆看书** = go to the library to read).",
      },
      {
        id: "leisure-plans-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "frequency-adverbs",
        question: "Which sentence has a **wrong** use of **了**?",
        options: [
          "上个星期六我看了两部电影。",
          "太好了！明天我们可以一起去圣淘沙！",
          "昨天下午我去超市买了很多东西。",
          "我爸爸每个周末都去了公园散步。",
        ],
        answerIndex: 3,
        hints: [
          "Check which sentence describes a **repeated habitual routine** (**每个周末都…**).",
          "Do habitual routines take completed-action **了**?",
        ],
        explanation:
          "**我爸爸每个周末都去了公园散步。** is wrong because **每个周末都…** describes an ongoing habitual routine, which NEVER takes completed-action **了** (it should be **每个周末都去公园散步**). Note that **太好了！** uses modal exclamation **太…了**, not past tense!",
      },
      {
        id: "leisure-plans-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "frequency-adverbs",
        question: "How do you say *'We go to the museum once a month'* in Mandarin?",
        options: [
          "我们一个月去一次博物馆。",
          "我们一次去博物馆一个月。",
          "我们去博物馆一个月一趟次。",
          "一个月一次我们博物馆去。",
        ],
        answerIndex: 0,
        hints: [
          "Timeframe (**一个月**) stands before the verb **去**.",
          "Counted occurrence (**一次**) stands right AFTER **去** and before **博物馆**.",
        ],
        explanation:
          "**我们一个月去一次博物馆。** follows Subject (**我们**) + Period (**一个月**) + Verb (**去**) + Frequency Count (**一次**) + Destination Object (**博物馆**).",
      },
      {
        id: "leisure-plans-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-plans-dasuan",
        question: "Read this WhatsApp exchange:\n- A: **明天上午十点我们一起去打网球，好吗？**\n- B: **不好意思，明天上午十点我要上中文课。下午三点怎么样？**\nWhat is B proposing?",
        options: [
          "Cancelling tennis completely because B hates sport.",
          "Meeting at 3 p.m. instead because B has a Chinese lesson at 10 a.m.",
          "Inviting A to join the Chinese lesson at 10 a.m.",
          "Playing tennis at 10 a.m. before going to Chinese class at 3 p.m.",
        ],
        answerIndex: 1,
        hints: [
          "Why can't B make 10 a.m. (**上午十点我要上中文课**)?",
          "What counter-suggestion does B float with **下午三点怎么样？**?",
        ],
        explanation:
          "B politely explains that at 10 a.m. tomorrow they have a Chinese lesson (**我要上中文课**), and counter-proposes **下午三点怎么样？** ('How about 3 p.m.?').",
      },
      {
        id: "leisure-plans-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-plans-dasuan",
        question: "Which sentence correctly uses **如果…就…** (*if … then …*) for a weekend plan?",
        options: [
          "如果星期天不下雨，就我们去东海岸公园野餐。",
          "星期天如果不下雨，我们去东海岸公园野餐就。",
          "如果星期天不下雨，我们就去东海岸公园野餐。",
          "就如果星期天不下雨，我们去东海岸公园野餐。",
        ],
        answerIndex: 2,
        hints: [
          "Just like **先** and **都**, **就** (*jiù*) is an adverb!",
          "Where must **就** sit relative to the subject **我们** in the second clause?",
        ],
        explanation:
          "**如果星期天不下雨，我们就去东海岸公园野餐。** places **就** right AFTER the subject **我们** and BEFORE the verb **去** (NEVER *就我们…*!).",
      },
      {
        id: "leisure-plans-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "together-invitations",
        question: "Look at the difference between **见** and **见面**. Which sentence is **grammatically correct**?",
        options: [
          "星期六我打算去商场见面朋友。",
          "我们明天三点见在地铁站。",
          "我很久没有见面他了。",
          "星期六我打算去商场跟朋友见面。",
        ],
        answerIndex: 3,
        hints: [
          "**见** can take a direct object (**见朋友**), whereas **见面** is a separable verb-object pair!",
          "How do you introduce the person with **见面**?",
        ],
        explanation:
          "**星期六我打算去商场跟朋友见面。** correctly uses **跟 + Person + 见面** (you could also say **去商场见朋友**). Writing *见面朋友* or *见面他* treats separable **见面** as if it could take another object.",
      },
      {
        id: "leisure-plans-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weekend-diary-plan",
        question: "Why do **上个周末**, **这个周末**, and **下个周末** all include **个**, whereas **昨天 / 今天 / 明天** do not?",
        options: [
          "周末 behaves like a countable noun taking 个 after 上/这/下 (just like 上个星期), whereas 天/年 fuse directly with 昨/今/明.",
          "个 shows past tense in Mandarin.",
          "周末 is an adjective so it requires 个.",
          "个 is optional slang used only in Singapore.",
        ],
        answerIndex: 0,
        hints: [
          "Compare **这个星期 / 下个月 / 这个周末** vs **今天 / 明年**.",
          "Demonstratives and **上/下** need a measure word before **星期**, **月**, and **周末**!",
        ],
        explanation:
          "Nouns like **星期**, **月**, and **周末** require the classifier **个** after **上 / 这 / 下 / 每** (**上个周末**, **每个星期**), whereas single-syllable units **天** and **年** bond directly (**明天**, **去年**, **每天**).",
      },
      {
        id: "leisure-plans-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "weekend-diary-plan",
        question: "Read Linlin's IGCSE blog post:\n**上个周末因为我有数学考试，所以两天都在家复习，哪儿也没去，觉得有点儿无聊。这个周末考完试了，我打算星期六先睡个懒觉，下午再跟好朋友去乌节路看一部新电影，一定很开心！**\nWhich statement is **TRUE** according to the passage?",
        options: [
          "Linlin went to Orchard Road last Saturday after her maths exam.",
          "Linlin stayed home all last weekend revising for maths and found it a bit boring.",
          "Linlin plans to revise in the library this Saturday morning.",
          "Linlin's maths exam is next Monday.",
        ],
        answerIndex: 1,
        hints: [
          "Separate **上个周末** ('last weekend') from **这个周末** ('this weekend').",
          "**两天都在家复习，哪儿也没去，觉得有点儿无聊** describes last weekend!",
        ],
        explanation:
          "Last weekend (**上个周末**), Linlin had an upcoming maths exam, so she revised at home for both days, went nowhere (**哪儿也没去**), and felt a bit bored (**觉得有点儿无聊**). Now that the exam is finished (**考完试了**), she plans a lie-in and an Orchard Road cinema trip *this* Saturday.",
      },
      {
        id: "leisure-plans-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "frequency-adverbs",
        question: "Four Tanglin Year 8 students compare how often they go to the cinema:\n- **小文**: 我每个月看两次电影。\n- **小丽**: 我从不去电影院看电影，我总是上网看。\n- **小海**: 我每个星期六都去电影院看电影。\n- **小美**: 我一年只去一次电影院。\nWho visits the **cinema** (*电影院*) most often?",
        options: ["小文", "小丽", "小海", "小美"],
        answerIndex: 2,
        hints: [
          "Watch out for the trap in Xiaoli's sentence: she says **总是**, but *where* does she watch films?",
          "Compare **每个月两次** (twice a month), **每个星期六都去** (every Saturday ≈ 4 times a month), and **一年一次** (once a year).",
        ],
        explanation:
          "**小海** visits the cinema most often — **每个星期六都去电影院** (every Saturday, ~4 times a month). **小文** goes twice a month, **小美** goes once a year, and **小丽** *never* goes to the cinema (**从不去电影院**), even though she always watches online!",
      },
      {
        id: "leisure-plans-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "making-plans-dasuan",
        question: "Why would a native speaker say **这个周末我打算去游泳** rather than *这个周末我会去游泳* when answering *What are your plans?*",
        options: [
          "会 can never be used before two-character verbs like 游泳.",
          "打算 is only used for water sports.",
          "会 is past tense whereas 打算 is future tense.",
          "打算 expresses a deliberate personal plan/intention, whereas future 会 mainly expresses prediction or likelihood (like 明天会下雨).",
        ],
        answerIndex: 3,
        hints: [
          "Think of the two main jobs of **会**: learned skill (**我会游泳**) and prediction (**明天会下雨**).",
          "When stating what you have *chosen and planned* to do this weekend, which verb signals personal intention?",
        ],
        explanation:
          "English uses 'will' for both weather predictions and personal plans, tempting learners to overuse **会**. In Mandarin, **会** marks learned skill or prediction/likelihood, whereas deliberate weekend plans naturally use **打算**, **准备**, or **要**.",
      },
      {
        id: "leisure-plans-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "together-invitations",
        question: "Read the full invitation chain:\n- 美美: **大伟，这个星期天上午你有空吗？我们一起去植物园散步，好吗？**\n- 大伟: **星期天上午我要去爷爷奶奶家吃饭。下午两点我有空，我们下午去，怎么样？**\n- 美美: **没问题！那我们下午两点在植物园地铁站门口见面，不见不散！**\nWhere and when have Meimei and Dawei agreed to meet?",
        options: [
          "Sunday at 2 p.m. at the Botanic Gardens MRT station entrance.",
          "Sunday at 10 a.m. at Dawei's grandparents' house.",
          "Saturday at 2 p.m. inside the Botanic Gardens café.",
          "Next weekend because Dawei is busy all Sunday.",
        ],
        answerIndex: 0,
        hints: [
          "Dawei cannot make Sunday morning (**星期天上午**), so he proposes **下午两点** (2 p.m.).",
          "Check Meimei's final confirmation: **下午两点在植物园地铁站门口见面**.",
        ],
        explanation:
          "They agree to meet on **Sunday at 2 p.m.** (**星期天下午两点**) at the **Botanic Gardens MRT station entrance** (**植物园地铁站门口**).",
      },
      {
        id: "leisure-plans-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "free-time-activities",
        question: "Public leisure venues in Mandarin often end with **馆** (*guǎn*) or **院** (*yuàn*). Which trio uses the exact right venue ending for *library*, *museum*, and *cinema*?",
        options: [
          "图书院 · 博物院 · 电影馆",
          "图书馆 · 博物馆 · 电影院",
          "图书场 · 博物场 · 电影馆",
          "图书馆 · 博物园 · 电影场",
        ],
        answerIndex: 1,
        hints: [
          "**馆** (*guǎn*) marks public halls/buildings such as libraries and museums.",
          "**院** (*yuàn*) marks courtyards and institutions such as cinemas and hospitals (**医院**).",
        ],
        explanation:
          "The exact trio is **图书馆** (*túshūguǎn*, library), **博物馆** (*bówùguǎn*, museum), and **电影院** (*diànyǐngyuàn*, cinema). Learners frequently overgeneralise **馆** to write *电影馆* or confuse **场** (from **商场**, shopping mall) with **馆** and **院**.",
      },
      {
        id: "leisure-plans-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "frequency-adverbs",
        question: "Compare these two Mandarin sentences:\n- Sentence X: **我从来不看恐怖电影。**\n- Sentence Y: **我从来没看过恐怖电影。**\nWhat is the exact grammatical difference between **从来不** and **从来没…过**?",
        options: [
          "Sentence X means 'I rarely watch horror films'; Sentence Y means 'I always watch horror films'.",
          "Sentence X is only used in Singapore; Sentence Y is only used in Beijing.",
          "Sentence X refers to a single weekend plan; Sentence Y refers to a daily habit.",
          "Sentence X states a personal habit or rule ('I never watch them'); Sentence Y states life experience up to now ('I have never watched one before').",
        ],
        answerIndex: 3,
        hints: [
          "**不** negates general habits, preferences, and future choices.",
          "**没 + Verb + 过** negates past life experience up to the present moment!",
        ],
        explanation:
          "**从来不 + Verb** expresses a fixed personal habit or rule (*'I never watch horror films — and won't'*), whereas **从来没 + Verb + 过** reports past experience up to now (*'I have never watched one before — though I might someday'*). Mixing up **从来不** and **从来没…过** is a classic IGCSE nuance trap.",
      },
      {
        id: "leisure-plans-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-plans-dasuan",
        question: "Read Xiaoming's message: **不好意思，这个星期六我要在家准备数学考试，不能跟你们去逛街。**\nWhat does **准备数学考试** mean here?",
        options: [
          "to cancel the maths exam",
          "to celebrate passing the maths exam",
          "to prepare / revise for the maths exam",
          "to plan to drop maths next term",
        ],
        answerIndex: 2,
        hints: [
          "Notice that **准备** (*zhǔnbèi*) is followed directly by a **noun** (**数学考试**), not a verb like **去**!",
          "When **准备** takes a noun object, it shifts from 'plan to' to its core meaning.",
        ],
        explanation:
          "Before a verb (**准备去圣淘沙**), **准备** means 'plan/intend to', whereas directly before a noun (**准备数学考试**), it means **'to prepare for'** the maths exam. Students who only memorise *准备 = plan* sometimes misread **准备考试** as *'planning an exam'* rather than preparing/revising for it.",
      },
      {
        id: "leisure-plans-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "together-invitations",
        question: "Your friend ends a WeChat message with: **星期六下午两点半我在乌节路地铁站门口等你，不见不散！**\nWhat does **不见不散** (*bú jiàn bú sàn*) tell you?",
        options: [
          "I won't leave until we meet up — be there or be square!",
          "If I don't see you right away, I'm going home immediately.",
          "Let's not meet this Saturday; let's reschedule for another day.",
          "We shouldn't wait outside the MRT station because it might rain.",
        ],
        answerIndex: 0,
        hints: [
          "Break down the four characters: **不** (not) + **见** (meet/see) + **不** (not) + **散** (part/leave).",
          "In Chinese friend chats, this cheerful idiom seals a confirmed meet-up!",
        ],
        explanation:
          "**不见不散** (*bú jiàn bú sàn*, literally 'not meet, not part') is an idiomatic, enthusiastic promise meaning *'I won't leave until I see you — be there or be square!'*. Because it contains two **不** characters, learners sometimes fall into the trap of assuming it is a negative refusal or cancellation.",
      },
      {
        id: "leisure-plans-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "weekend-diary-plan",
        question: "Read Weiwei's journal entry carefully:\n**我平时功课很多，一个星期只看一次电视。上个周末我们全班一起参观了国家博物馆，我觉得很有意思。下个周末放假了，我决定先睡懒觉，再跟表哥去东海岸公园骑自行车。**\nWhich timeframe-and-activity match is **100% accurate**?",
        options: [
          "Last weekend: cycled at East Coast Park with his older cousin.",
          "Last weekend: visited the National Museum with his whole class; Next weekend: plans to have a lie-in first and then go cycling.",
          "Usually: watches television twice every weekday after finishing schoolwork.",
          "Next weekend: plans to visit the National Museum alone during the school holiday.",
        ],
        answerIndex: 1,
        hints: [
          "Match each of the three time anchors separately: **平时** (usually), **上个周末** (last weekend), and **下个周末** (next weekend).",
          "Check **全班一起参观了国家博物馆** vs **先睡懒觉，再跟表哥去东海岸公园骑自行车**.",
        ],
        explanation:
          "Weiwei's three timeframes are distinct: **平时** (watches TV only once a week), **上个周末** (visited the National Museum with his whole class — **全班一起参观了国家博物馆**), and **下个周末** (decided to sleep in first, then cycle at East Coast Park with his cousin). A common exam trap is scrambling **上个周末** ('last') and **下个周末** ('next') across clauses.",
      },
    ],
  },
  {
    id: "leisure-plans-m4",
    title: "Paper 4 · Leisure Vocab, Polyphones & Place Grammar",
    questions: [
      {
        id: "leisure-plans-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "free-time-activities",
        question: "What does the leisure verb **野餐** (*yěcān*) mean in **如果天气好，我们就去公园野餐**?",
        options: [
          "to go cycling",
          "to go window-shopping",
          "to have a picnic",
          "to take photographs",
        ],
        answerIndex: 2,
        hints: [
          "**野** (*yě*) means 'open country / outdoors' and **餐** (*cān*) means 'meal'.",
          "Eating a meal outdoors in a park is a classic sunny weekend activity!",
        ],
        explanation:
          "**野餐** (*yěcān*, literally 'outdoor meal') means **to have a picnic**. Learners sometimes confuse **野餐** with **散步** ('go for a stroll') or **骑自行车** ('go cycling') because all three happen in parks.",
      },
      {
        id: "leisure-plans-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "free-time-activities",
        question: "Which famous Singapore weekend spot is **植物园** (*zhíwùyuán*)?",
        options: [
          "the Botanic Gardens",
          "East Coast Park",
          "Sentosa Island",
          "Orchard Road",
        ],
        answerIndex: 0,
        hints: [
          "**植物** (*zhíwù*) means 'plants' and **园** (*yuán*) means 'garden / park'.",
          "Compare with **东海岸公园** (East Coast Park) and **乌节路** (Orchard Road).",
        ],
        explanation:
          "**植物园** (*zhíwùyuán*, literally 'plant garden') is **the Botanic Gardens** (Singapore Botanic Gardens). Students sometimes mix up **植物园** with **博物馆** (*bówùguǎn*, museum) because both contain **物** (*wù*, thing/object).",
      },
      {
        id: "leisure-plans-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "making-plans-dasuan",
        question: "What does **希望** (*xīwàng*) mean in **我希望这个周末不会下大雨**?",
        options: [
          "to decide",
          "to forget",
          "to invite",
          "to hope",
        ],
        answerIndex: 3,
        hints: [
          "Can you *decide* whether it rains heavily this weekend, or can you only *wish/hope*?",
          "**希望** expresses a warm wish about an upcoming event.",
        ],
        explanation:
          "**希望** (*xīwàng*) means **to hope** (*'I hope it won't rain heavily this weekend'*). A frequent error is confusing **希望** with **决定** (*juédìng*, 'to decide') or **邀请** (*yāoqǐng*, 'to invite'), neither of which makes sense with weather.",
      },
      {
        id: "leisure-plans-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "together-invitations",
        question: "Your classmate suggests meeting at 3 p.m. at the MRT station, and you reply **没问题！** (*Méi wèntí!*). What does **没问题** mean?",
        options: [
          "I have something on!",
          "No problem!",
          "Let's go another day!",
          "What bad timing!",
        ],
        answerIndex: 1,
        hints: [
          "**没** means 'have no' and **问题** (*wèntí*) means 'question / problem'.",
          "Is **没问题！** accepting or declining an arrangement?",
        ],
        explanation:
          "**没问题！** (*Méi wèntí!*, literally 'no problem') is an enthusiastic way to accept or confirm an arrangement. Because it starts with the negative word **没**, beginners sometimes mistakenly think it refuses the invitation like **我没有空**.",
      },
      {
        id: "leisure-plans-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "weekend-diary-plan",
        question: "Which time expression means **'next weekend'** (following Mandarin's vertical scroll metaphor where upcoming time lies *below*)?",
        options: [
          "下个周末",
          "上个周末",
          "这个周末",
          "上个星期",
        ],
        answerIndex: 0,
        hints: [
          "In Mandarin vertical time, **上** ('above') = previous/last, and **下** ('below') = next/upcoming.",
          "Make sure the noun is **周末** ('weekend'), not **星期** ('week').",
        ],
        explanation:
          "**下个周末** (*xià gè zhōumò*) means **next weekend**, because later time lies 'further down' (**下**) the scroll. Many learners flip **上** and **下** by thinking 'upcoming = up', mistakenly choosing **上个周末** ('last weekend').",
      },
      {
        id: "leisure-plans-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "free-time-activities",
        question: "On Saturday afternoon Meimei strolled around three air-conditioned malls on Orchard Road for two hours looking at displays, but she did not buy a single item. Which verb phrase **most accurately** describes what she did?",
        options: [
          "买东西",
          "在超市买菜",
          "上网买书",
          "逛街",
        ],
        answerIndex: 3,
        hints: [
          "Compare a verb that literally requires purchasing (**买**) with a verb meaning leisurely strolling round shops.",
          "Which verb captures mall-hopping even without buying anything?",
        ],
        explanation:
          "**逛街** (*guàngjiē*) means strolling leisurely round shops or malls (window-shopping), whether or not you actually purchase anything. Using **买东西** (*mǎi dōngxi*, 'buy things') is a classic translation trap when no purchase actually took place.",
      },
      {
        id: "leisure-plans-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "free-time-activities",
        question: "The character **乐** is a famous polyphone: it is read *lè* in **快乐** ('happy'), but changes completely in **听音乐** ('to listen to music'). What is the exact tone-marked Pinyin for **听音乐**?",
        options: [
          "tīng yīnlè",
          "tǐng yīnyuè",
          "tīng yīnyuè",
          "tīng yínyuē",
        ],
        answerIndex: 2,
        hints: [
          "**听** (*listen*) and **音** (*sound*) are both crisp 1st-tone syllables.",
          "When **乐** means 'music', it takes the *yuè* reading (4th tone)!",
        ],
        explanation:
          "**听音乐** is pronounced **tīng yīnyuè** (*听* 1st tone, *音* 1st tone, *乐* 4th tone *yuè*). The most widespread student trap is reading **乐** as *lè* (*yīnlè*) by analogy with **快乐** (*kuàilè*, 'happy').",
      },
      {
        id: "leisure-plans-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "free-time-activities",
        question: "To talk about relaxing silent reading for pleasure in your spare time (*'When I have free time, I like reading books at home'*), which verb phrase is the natural Mandarin choice?",
        options: [
          "有空的时候，我喜欢在家说书。",
          "有空的时候，我喜欢在家看书。",
          "有空的时候，我喜欢在家听书画。",
          "有空的时候，我喜欢在家写书。",
        ],
        answerIndex: 1,
        hints: [
          "Mandarin uses the verb meaning 'look at' for everyday silent reading of books, films, and TV!",
          "Watch out for false friends like **写书** ('write a book') or **说书** ('storytelling performance').",
        ],
        explanation:
          "**看书** (*kàn shū*) is the standard, natural expression for reading books for leisure (**有空的时候，我喜欢在家看书**). Beginners often reach for **写书** ('to author a book') or try to translate *read* overly literally instead of using **看**.",
      },
      {
        id: "leisure-plans-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "frequency-adverbs",
        question: "How is **一次** ('once') pronounced in natural Mandarin speech (applying **一** tone sandhi), and why?",
        options: [
          "yì cì — because 一 always becomes 4th tone before any measure word.",
          "yī cì — because 一 never changes its original 1st tone inside frequency phrases.",
          "yǐ cì — because 一 turns into 3rd tone before all 4th-tone syllables.",
          "yí cì — because 一 shifts to 2nd tone before a 4th-tone syllable like 次 (cì).",
        ],
        answerIndex: 3,
        hints: [
          "Check the tone of the measure word **次** (*cì* — 4th tone!).",
          "Recall the **一** tone-change rule: before a 4th tone, **一** rises to 2nd tone (**yí**), just like in **一个** (*yí gè*).",
        ],
        explanation:
          "Because **次** (*cì*) is a 4th-tone syllable, **一** shifts from 1st tone to 2nd tone: **yí cì** (just like **yí gè** in **一个月**). Keeping a flat 1st tone (*yī cì*) or turning it into another 4th tone (*yì cì*, which is the rule before 1st/2nd/3rd tones like **yìqǐ**) is a common IGCSE Speaking slip.",
      },
      {
        id: "leisure-plans-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "frequency-adverbs",
        question: "Translate *'I occasionally play computer games together with my older male cousin'* into natural Mandarin word order:",
        options: [
          "我偶尔跟表哥一起玩电脑游戏。",
          "我跟表哥一起偶尔玩电脑游戏。",
          "我玩电脑游戏偶尔跟表哥一起。",
          "偶尔玩电脑游戏我跟表哥一起。",
        ],
        answerIndex: 0,
        hints: [
          "Remember Rule 1: frequency adverbs (**常常 / 偶尔 / 很少**) stand BEFORE companion phrases (**跟表哥一起**)!",
          "Keep the main action **玩电脑游戏** at the end.",
        ],
        explanation:
          "**我偶尔跟表哥一起玩电脑游戏。** places Subject (**我**) + Frequency (**偶尔**) + Companion (**跟表哥一起**) + Action (**玩电脑游戏**). Putting **跟表哥一起** before **偶尔** or moving **偶尔** after the verb breaks the pre-verbal S-T-F-W-P-V hierarchy.",
      },
      {
        id: "leisure-plans-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "frequency-adverbs",
        question: "How do you accurately say *'My dad plays tennis three times a week'* using **三次**?",
        options: [
          "爸爸一个星期三次打网球。",
          "爸爸一个星期打三次网球。",
          "爸爸打网球三次一个星期。",
          "一个星期打网球爸爸三次。",
        ],
        answerIndex: 1,
        hints: [
          "Where does a counted occurrence (**三次**) sit inside a verb-object phrase like **打网球**?",
          "Split **打** (verb) and **网球** (object) right down the middle!",
        ],
        explanation:
          "**爸爸一个星期打三次网球。** places the timeframe **一个星期** before the verb and inserts **三次** directly between verb **打** and object **网球**. Putting **三次** before the verb (*三次打网球*) copies English/frequency-adverb placement and is a major exam mistake.",
      },
      {
        id: "leisure-plans-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-plans-dasuan",
        question: "Complete the sentence to say *'We decided to go to Sentosa to have fun on Sunday'*: **我们____星期天去圣淘沙玩。**",
        options: ["偶尔", "平时", "决定", "改天"],
        answerIndex: 2,
        hints: [
          "Look for the two-character verb meaning 'to decide' (*juédìng*).",
          "Eliminate adverbs that mean 'occasionally', 'usually', or 'another day'.",
        ],
        explanation:
          "**决定** (*juédìng*, 'to decide') fits cleanly: **我们决定星期天去圣淘沙玩。** Learners sometimes confuse **决定** with **改天** ('another day', which clashes with the specific day **星期天**) or **平时** ('on weekdays', which describes general habits, not a single decision).",
      },
      {
        id: "leisure-plans-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-plans-dasuan",
        question: "Choose the grammatical sentence for *'Before going to sleep, I often read books for twenty minutes'*:",
        options: [
          "睡觉以前，我常常看二十分钟书。",
          "以前睡觉，我常常看二十分钟书。",
          "睡觉以后，我常常二十分钟看书。",
          "以前我睡觉，常常看书二十分钟。",
        ],
        answerIndex: 0,
        hints: [
          "Just like **以后** ('after'), where does **以前** ('before') sit relative to **睡觉** ('sleep')?",
          "Also check how duration (**二十分钟**) splits **看书** into **看二十分钟书**!",
        ],
        explanation:
          "**睡觉以前，我常常看二十分钟书。** places **以前** *after* the event (**睡觉以前** = 'before sleeping') and inserts the duration **二十分钟** inside **看…书**. Writing *以前睡觉* is a direct English word-order trap, while **睡觉以后** reverses the meaning to *'after sleeping'*!",
      },
      {
        id: "leisure-plans-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "together-invitations",
        question: "Translate *'On Sunday Mum and Dad go to the supermarket together to buy things'* into idiomatic Mandarin:",
        options: [
          "星期天妈妈和爸爸去超市买东西一起。",
          "星期天一起妈妈和爸爸去超市买东西。",
          "星期天妈妈和爸爸一起去超市买东西。",
          "妈妈和爸爸去超市一起星期天买东西。",
        ],
        answerIndex: 2,
        hints: [
          "Use the frame **Time + A 和 B + 一起 + 去 + Place + Action**.",
          "Remember **一起** (*yìqǐ*) is an adverb: it must sit directly BEFORE the verb **去**!",
        ],
        explanation:
          "**星期天妈妈和爸爸一起去超市买东西。** places **一起** directly after the paired subjects (**妈妈和爸爸**) and right before the serial verb **去超市买东西**. Leaving **一起** at the end (*…买东西一起*) or before the subjects (*一起妈妈和爸爸…*) copies English *together* placement and is ungrammatical.",
      },
      {
        id: "leisure-plans-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "together-invitations",
        question: "Fill BOTH measure-word blanks accurately:\n**这___电影院的屏幕非常大，我买了两___电影票！**\n(*This cinema's screen is huge, and I bought two cinema tickets!*)",
        options: [
          "部 … 本",
          "本 … 张",
          "张 … 家",
          "家 … 张",
        ],
        answerIndex: 3,
        hints: [
          "Businesses and venues like restaurants, shops, and cinemas (**电影院**) take the classifier **家** (*jiā*).",
          "What classifier is used for flat pieces of paper like cinema tickets (**电影票**)?",
        ],
        explanation:
          "**家** (*jiā*) classifies venues/businesses (**这家电影院**), and **张** (*zhāng*) classifies flat paper items like tickets (**两张电影票**). A frequent trap is using **部** (which classifies the *film* itself, **一部电影**) for either the cinema building or the paper ticket.",
      },
      {
        id: "leisure-plans-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weekend-diary-plan",
        question: "Read this Year 8 student's sentence carefully:\n**我平时很忙，周末才去看电影。**\nWhat nuance does the adverb **才** (*cái*) add here?",
        options: [
          "They watch films every single weekday evening as well as at weekends.",
          "They are busy on weekdays and only get to go to watch films at the weekend.",
          "They never go to the cinema even at the weekend.",
          "They went to watch a film last Friday because school finished early.",
        ],
        answerIndex: 1,
        hints: [
          "Contrast **平时很忙** ('very busy on ordinary weekdays') with **周末才去**.",
          "In Mandarin, **才** before a verb often highlights *'only then / not until'*.",
        ],
        explanation:
          "**才** (*cái*) highlights *'only then / not until'*: the student is very busy during weekdays (**平时很忙**) and **only** goes to watch a film when the weekend arrives (**周末才去看电影**). Learners sometimes miss **才** and assume they go out on weekdays too, or confuse **才** with **从不** ('never').",
      },
      {
        id: "leisure-plans-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "frequency-adverbs",
        question: "Apply Mandarin spoken tone-sandhi rules to **从不看电视** ('never watch TV') and **很少上网** ('rarely go online'). Which pronunciation statement is **accurate**?",
        options: [
          "不 stays 4th tone (cóng bù kàn) and 很 stays 3rd tone (hěn shǎo).",
          "从 changes to 3rd tone and 少 changes to 2nd tone.",
          "不 shifts to 2nd tone before 4th-tone 看 (spoken cóng bú kàn), and 很 shifts to 2nd tone before 3rd-tone 少 (spoken hén shǎo).",
          "Both 不 and 少 drop completely to neutral tones.",
        ],
        answerIndex: 2,
        hints: [
          "Check the tone of **看** (*kàn*, 4th tone) right after **不** (*bù*, 4th tone).",
          "Check the tones of **很** (*hěn*, 3rd tone) and **少** (*shǎo*, 3rd tone) standing side by side!",
        ],
        explanation:
          "Two core tone-sandhi rules apply: **不** shifts to 2nd tone before another 4th tone (**从不看** → spoken *cóng bú kàn*), and the first of two consecutive 3rd tones shifts to 2nd tone (**很少** → spoken *hén shǎo*, even though Pinyin writes *hěn shǎo*). Forgetting **不** sandhi before 4th tones like **看** and **去** is a classic speaking trap.",
      },
      {
        id: "leisure-plans-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "making-plans-dasuan",
        question: "Which multi-clause Saturday plan uses **先…，然后…** and STPV order with **ZERO** grammatical errors?",
        options: [
          "星期六上午我们先去国家图书馆看书，然后一起去小贩中心吃午饭。",
          "先星期六上午我们去国家图书馆看书，然后去小贩中心吃午饭一起。",
          "星期六上午我们去国家图书馆先看书了，然后去吃午饭在小贩中心。",
          "我们先星期六上午去国家图书馆看书，然后吃午饭一起去小贩中心。",
        ],
        answerIndex: 0,
        hints: [
          "Check where **先** sits relative to the subject **我们** and time phrase **星期六上午**.",
          "Also check the positions of **一起**, **在小贩中心**, and whether a future plan may take **了**!",
        ],
        explanation:
          "**星期六上午我们先去国家图书馆看书，然后一起去小贩中心吃午饭。** keeps Time (**星期六上午**) + Subject (**我们**) before **先**, puts **一起** before **去**, keeps place before action, and avoids **了** in a future plan. Putting **先** before the time/subject (*先星期六上午我们…*) or leaving **一起** at the end are common high-level word-order mistakes.",
      },
      {
        id: "leisure-plans-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "together-invitations",
        question: "In an IGCSE speaking roleplay, your friend asks **这个星期天我们一起去打羽毛球，好吗？** You have to eat at your grandparents' house this Sunday, so you want to decline warmly while saving face (**面子**) and proposing a rain check. Which reply scores top marks?",
        options: [
          "不去！星期天我要去爷爷奶奶家，你一个人去吧。",
          "真不巧，这个星期天我要去爷爷奶奶家吃饭。我们下个星期天再去打羽毛球，怎么样？",
          "不好意思，星期天我从不打羽毛球，我觉得羽毛球很没意思。",
          "太好了！这个星期天我没空，两点在门口见面！",
        ],
        answerIndex: 1,
        hints: [
          "Top-band Chinese pragmatics uses three moves: gentle softener (**真不巧 / 不好意思**) + polite reason + friendly alternative (**下个星期天再去…, 怎么样？**).",
          "Watch out for replies that are either too blunt or logically contradictory!",
        ],
        explanation:
          "**真不巧，这个星期天我要去爷爷奶奶家吃饭。我们下个星期天再去打羽毛球，怎么样？** gently cushions the refusal, gives the reason, and proposes a clear alternative to preserve **面子**. Bluntly saying *不去！* sounds rude, while pairing *太好了！* with *我没空* contradicts itself.",
      },
      {
        id: "leisure-plans-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "weekend-diary-plan",
        question: "Examine these four weekend sentences carefully. Which is the **ONLY** sentence with zero grammar or aspect mistakes?",
        options: [
          "上个周末我没去了乌节路，因为作业太多了。",
          "我妈妈每个星期天上午都去了超市买东西。",
          "下个星期六我准备跟同学一起去了植物园野餐。",
          "上个星期六我跟爸爸去了书店，买了两本很有意思的中文书。",
        ],
        answerIndex: 3,
        hints: [
          "Test each **了** carefully: is the sentence a completed past action, a past negative (**没**), a habitual routine (**每个星期天**), or a future plan (**准备**)?",
          "Only completed affirmative past actions take completed-action **了**!",
        ],
        explanation:
          "**上个星期六我跟爸爸去了书店，买了两本很有意思的中文书。** correctly uses **了** for completed past actions on **上个星期六**. Each other sentence breaks a core aspect rule: past negative **没** never co-occurs with **了** (*没去了*), habitual **每个星期天** never takes **了**, and future **准备** never takes **了**.",
      },
    ],
  },
  {
    id: "leisure-plans-m5",
    title: "Paper 5 · Frequency Maths, Sequencing & Word Order",
    questions: [
      {
        id: "leisure-plans-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "free-time-activities",
        question: "What does the noun phrase **空闲时间** (*kòngxián shíjiān*) mean in British English?",
        options: [
          "weekday school hours",
          "free time / spare time",
          "cinema opening times",
          "exam revision period",
        ],
        answerIndex: 1,
        hints: [
          "Spot 4th-tone **空** (*kòng*, free/spare) paired with **时间** (*shíjiān*, time).",
          "It is the formal noun equivalent of being **有空** (*yǒu kòng*)!",
        ],
        explanation:
          "**空闲时间** (*kòngxián shíjiān*) means **free time / spare time**, using 4th-tone **空** (*kòng*). A common trap is misreading **空** as 1st-tone *kōng* ('sky/empty') and guessing an unrelated phrase, or confusing **空闲时间** with **平时** ('weekdays').",
      },
      {
        id: "leisure-plans-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "free-time-activities",
        question: "Which Mandarin phrase means **'to go online at home to look up information'**?",
        options: [
          "在家看电视新闻",
          "去图书馆借中文书",
          "在网上跟朋友聊天",
          "在家上网查资料",
        ],
        answerIndex: 3,
        hints: [
          "Look for **在家** ('at home') + **上网** ('go online') + **查资料** ('look up information').",
          "Eliminate phrases about watching TV, borrowing books, or chatting with friends.",
        ],
        explanation:
          "**在家上网查资料** (*zài jiā shàngwǎng chá zīliào*) literally means 'at home get-online look-up information'. Learners sometimes mix up **查资料** ('look up info') with **跟朋友聊天** ('chat with friends') because both happen online.",
      },
      {
        id: "leisure-plans-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "together-invitations",
        question: "In the meeting arrangement **我们在地铁站门口见面**, what exact spot does **门口** (*ménkǒu*) refer to?",
        options: [
          "the entrance / doorway",
          "the ticket counter inside",
          "the train platform downstairs",
          "the car park behind the station",
        ],
        answerIndex: 0,
        hints: [
          "**门** (*mén*) = door/gate and **口** (*kǒu*) = mouth/opening.",
          "Think of where friends usually wait before going inside a mall, cinema, or MRT station!",
        ],
        explanation:
          "**门口** (*ménkǒu*, literally 'door-mouth') means **the entrance / doorway** (e.g. **电影院门口**, **商场门口**, **地铁站门口**). Students sometimes confuse **门口** with **里面** ('inside') because they know **口** means 'mouth'.",
      },
      {
        id: "leisure-plans-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "making-plans-dasuan",
        question: "What does **计划** (*jìhuà*) mean in the sentence **这是我的周末计划**?",
        options: [
          "weekend homework",
          "weekend weather",
          "weekend plan",
          "weekend memory",
        ],
        answerIndex: 2,
        hints: [
          "Look at the unit title: **周末与计划**.",
          "It is a slightly more formal noun/verb cousin of **打算** (*dǎsuàn*).",
        ],
        explanation:
          "**计划** (*jìhuà*) means **plan / to plan** (slightly more formal than **打算**), so **这是我的周末计划** means *'This is my weekend plan.'* A common trap is mixing up **计划** with **作业** ('homework') or **天气** ('weather').",
      },
      {
        id: "leisure-plans-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "free-time-activities",
        question: "In Mandarin, the days are numbered **星期一** (Monday) through **星期六** (Saturday). Which pair gives the **TWO** standard valid words for **Sunday**?",
        options: [
          "星期七 and 星期八",
          "星期六 and 星期七",
          "星期日 and 星期七",
          "星期天 and 星期日",
        ],
        answerIndex: 3,
        hints: [
          "Mandarin NEVER puts the number seven (**七**) after **星期**!",
          "Instead, Sunday uses characters meaning 'sky/day' (**天**) or 'sun' (**日**).",
        ],
        explanation:
          "Sunday is **星期天** (*xīngqītiān*, everyday speech) or **星期日** (*xīngqīrì*, formal/written). Writing or saying *星期七* by blindly continuing **星期一**…**星期六** is one of the most famous Year 8 Mandarin traps!",
      },
      {
        id: "leisure-plans-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "free-time-activities",
        question: "Read this Singapore cultural note:\n**新加坡人周末很喜欢去有冷气的商场逛街，逛完街以后再去小贩中心吃饭。**\nAccording to this sentence, why do Singaporeans enjoy going to shopping malls at the weekend, and where do they eat afterwards?",
        options: [
          "Because malls are cheaper than markets, and they eat at home afterwards.",
          "Because malls have air conditioning, and they eat at a hawker centre afterwards.",
          "Because malls are next to the beach, and they have a picnic in a park afterwards.",
          "Because malls open only on weekends, and they eat at a library café afterwards.",
        ],
        answerIndex: 1,
        hints: [
          "Decode **有冷气的商场**: **冷气** (*lěngqì*, literally 'cold air') = air conditioning!",
          "Decode **小贩中心** (*xiǎofàn zhōngxīn*) — a famous Singapore dining hub.",
        ],
        explanation:
          "**有冷气的商场** means *'air-conditioned shopping malls'* (**冷气** = air conditioning), and **小贩中心** (*xiǎofàn zhōngxīn*) means *'hawker centre'*. Students unfamiliar with Singapore Chinese vocabulary sometimes misread **冷气** as *'cold weather'* rather than air conditioning.",
      },
      {
        id: "leisure-plans-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "frequency-adverbs",
        question: "Over 20 weekends, Xiaohua only watches television on **2 weekends** (10% of the time). Which frequency adverb on Mandarin's frequency thermometer matches **10%**?",
        options: [
          "总是 (zǒngshì)",
          "常常 (chángcháng)",
          "很少 (hěn shǎo)",
          "从不 (cóng bù)",
        ],
        answerIndex: 2,
        hints: [
          "Check the percentage markers: 100% = **总是**, ~75% = **常常**, ~50% = **有时候**, ~10% = ?, 0% = **从不**.",
          "Because Xiaohua still watches TV twice, it is NOT 0%!",
        ],
        explanation:
          "**很少** (*hěn shǎo*, 'rarely / seldom') corresponds to ~10% (2 out of 20 weekends). A classic trap is picking **从不** ('never'), which only applies at a strict **0%** (zero weekends out of 20).",
      },
      {
        id: "leisure-plans-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "frequency-adverbs",
        question: "Choose the ONLY grammatical Mandarin sentence for *'My younger brother has Chinese lessons twice a week'*:",
        options: [
          "弟弟一个星期上两次中文课。",
          "弟弟一个星期两次上中文课。",
          "弟弟一个星期上二次中文课。",
          "弟弟上中文课两次一个星期。",
        ],
        answerIndex: 0,
        hints: [
          "Apply TWO rules together: **两** (not **二**) before measure word **次**, AND place **两次** right after the verb **上**!",
          "Split **上中文课** into **上 + 两次 + 中文课**.",
        ],
        explanation:
          "**弟弟一个星期上两次中文课。** uses **两次** (*liǎng cì*, never *二次*) and inserts it between the verb **上** ('attend class') and the object **中文课**. Putting **两次** before **上** (*两次上中文课*) or using *二次* are two classic IGCSE frequency errors.",
      },
      {
        id: "leisure-plans-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "frequency-adverbs",
        question: "In Mandarin, **有时候** (*sometimes*) is flexible enough to appear before OR after the subject, whereas most frequency adverbs (**常常**, **总是**, **很少**) MUST come **after** the subject. Which sentence below is **UNGRAMMATICAL**?",
        options: [
          "有时候我周末在家画画。",
          "我周末有时候去公园跑步。",
          "常常我周末去国家图书馆看书。",
          "我周末常常去国家图书馆看书。",
        ],
        answerIndex: 2,
        hints: [
          "Check which sentence starts with a non-flexible frequency adverb right BEFORE **我**.",
          "Remember the guide warning: NEVER start an English-style sentence with *Often I…* (**常常我…**)!",
        ],
        explanation:
          "**常常我周末去国家图书馆看书。** is ungrammatical because **常常** cannot precede the subject **我** — it must stand after Subject + Time (**我周末常常…**). By contrast, **有时候** is uniquely flexible and is valid both before **我** (**有时候我…**) and after **我** (**我有时候…**).",
      },
      {
        id: "leisure-plans-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-plans-dasuan",
        question: "How do you translate *'When school is on holiday next month, I plan to learn to swim'* into accurate Mandarin?",
        options: [
          "的时候下个月放假，我打算学游泳。",
          "下月放假的时候，我打算学游泳了。",
          "下个月的时候放假，我学游泳打算。",
          "下个月放假的时候，我打算学游泳。",
        ],
        answerIndex: 3,
        hints: [
          "Put **的时候** ('when…') at the END of the time clause: **下个月放假的时候**.",
          "Don't omit **个** in **下个月**, and don't attach **了** to a future **打算** plan!",
        ],
        explanation:
          "**下个月放假的时候，我打算学游泳。** keeps **个** in **下个月**, places **的时候** after **放假**, and avoids **了** after future **打算**. Putting **的时候** at the front (*的时候下个月放假*) mirrors English *'When…'*, and adding **了** (*打算学游泳了*) clashes with an unrealised plan.",
      },
      {
        id: "leisure-plans-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-plans-dasuan",
        question: "Choose the best pair of connectors to complete this weekend weather adjustment:\n**____明天下午可能下大雨，____我们打算在家看电影，不去海边了。**",
        options: [
          "因为 … 所以",
          "虽然 … 但是",
          "先 … 再",
          "有时候 … 有时候",
        ],
        answerIndex: 0,
        hints: [
          "Look at the logical relationship: heavy rain tomorrow afternoon is the **cause**, and staying home to watch a film instead of going to the beach is the **result**!",
          "Which connector pair links cause and effect ('because …, therefore …')?",
        ],
        explanation:
          "**因为…所以…** (*yīnwèi… suǒyǐ…*, 'because …, therefore …') connects the rainy weather cause to the indoor plan result. Choosing **虽然…但是…** ('although …, however …') would wrongly imply they stayed home *despite* heavy rain, while **先…再…** sequences two actions in time rather than giving a reason.",
      },
      {
        id: "leisure-plans-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "together-invitations",
        question: "Look at the sentence-final particle **吧** (*ba*) in **我们一起坐地铁去乌节路吧！** What effect does **吧** have on the sentence?",
        options: [
          "It changes the sentence into completed past tense.",
          "It softens the statement into a friendly suggestion ('Let's take the MRT to Orchard Road together!').",
          "It turns the sentence into a polite refusal.",
          "It marks a habitual routine done every weekend.",
        ],
        answerIndex: 1,
        hints: [
          "Compare **我们一起坐地铁去乌节路。** (plain statement) with **我们一起坐地铁去乌节路吧！**.",
          "Think of **我们改天再去吧！** and **我们在门口见面吧！**.",
        ],
        explanation:
          "Final particle **吧** (*ba*) turns an action into a warm, collaborative suggestion (*'Let's…!'*). Learners sometimes confuse **吧** with **吗** (a strict yes/no question) or **了** (completed action), missing its gentle *'Let's'* tone.",
      },
      {
        id: "leisure-plans-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "together-invitations",
        question: "Translate *'Tomorrow afternoon at 3 p.m. I will wait for you at the MRT station entrance'* into natural STPV word order:",
        options: [
          "我等你明天下午三点在地铁站门口。",
          "我在地铁站门口等你明天下午三点。",
          "明天下午三点我等你在地铁站门口。",
          "明天下午三点我在地铁站门口等你。",
        ],
        answerIndex: 3,
        hints: [
          "Arrange the slots strictly as Time (**明天下午三点**) + Subject (**我**) + Location (**在地铁站门口**) + Verb-Object (**等你**).",
          "Notice that unlike separable **见面**, **等** (*děng*, wait for) CAN take **你** directly: **等你**!",
        ],
        explanation:
          "**明天下午三点我在地铁站门口等你。** puts Time (**明天下午三点**) and Location (**在地铁站门口**) cleanly BEFORE the verb phrase **等你**. Leaving **在地铁站门口** or **明天下午三点** after **等你** copies English syntax and breaks Mandarin STPV order.",
      },
      {
        id: "leisure-plans-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weekend-diary-plan",
        question: "Fill BOTH negative blanks accurately:\n**我平时周末____看电视，可是上个周末太累了，所以____去公园跑步。**\n(*Normally I don't watch TV at weekends, but last weekend I was too tired, so I didn't go running in the park.*)",
        options: [
          "不 … 没",
          "没 … 不",
          "不 … 不",
          "没 … 没",
        ],
        answerIndex: 0,
        hints: [
          "Blank 1 describes a general ongoing habit (**平时周末** — present/habitual negation).",
          "Blank 2 describes an action that did NOT happen during a completed past timeframe (**上个周末**).",
        ],
        explanation:
          "Habitual negation (**平时周末**) takes **不** (**不看电视**), whereas past completed-timeframe negation (**上个周末**) takes **没** (**没去公园跑步**, with NO **了**!). Using **不** for both clauses or swapping **没** into a present habit is a classic IGCSE negation trap.",
      },
      {
        id: "leisure-plans-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weekend-diary-plan",
        question: "Read this line from a Singapore weekend diary:\n**上个星期天我们一家人去圣淘沙野餐，玩得非常开心！**\nWhat role does **玩得非常开心** (*wán de fēicháng kāixīn*) play in an IGCSE writing task?",
        options: [
          "It specifies what time the family left Sentosa.",
          "It adds an enthusiastic opinion/reflection ('had a wonderful, really happy time') to upgrade the essay.",
          "It expresses a future hope for next Sunday's weather.",
          "It explains why the family could not go to the beach.",
        ],
        answerIndex: 1,
        hints: [
          "Look at the degree complement **玩得 + 非常开心** ('played to the degree of being extremely happy').",
          "Remember the Top-Band Secret: don't just list dry actions — add opinions and feelings!",
        ],
        explanation:
          "**玩得非常开心** (*'had an extremely happy/great time'*) delivers a lively past reflection and personal opinion, which IGCSE 0547 examiners reward for top-band communication. Students sometimes misread **得** (*de*) as *'must'* (*děi*) and mistake the phrase for an obligation.",
      },
      {
        id: "leisure-plans-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "frequency-adverbs",
        question: "Read Ben's leisure routine across a **6-week** term:\n- **本一个星期去两次健身房。**\n- **他两个星期去一次图书馆。**\n- **他每个星期天都跟家人去公园散步。**\nOver those **6 weeks**, how many total outings to the gym, library, and park does Ben make?",
        options: [
          "18 outings",
          "24 outings",
          "21 outings",
          "15 outings",
        ],
        answerIndex: 2,
        hints: [
          "Calculate each activity over **6 weeks**: gym = 2 times per week (**一个星期两次**); library = 1 time every 2 weeks (**两个星期一次**); park walk = every Sunday (**每个星期天** = 1 per week).",
          "Multiply the weekly routines by 6, find how many 2-week periods fit in 6 weeks for the library, and add all three totals.",
        ],
        explanation:
          "Over 6 weeks: gym = 6 × 2 = **12**, library = 6 ÷ 2 = **3** (**两个星期一次** = once every fortnight), and Sunday park walk = 6 × 1 = **6**, giving 12 + 3 + 6 = **21 outings**. A common reading trap is misreading **两个星期一次** (*once every 2 weeks*) as *twice a week* (which would falsely yield 30) or forgetting to count Sunday walks.",
      },
      {
        id: "leisure-plans-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "making-plans-dasuan",
        question: "Read Meimei's detailed Saturday schedule:\n**星期六我打算先去国家图书馆借两本中文书，然后跟朋友去电影院看一部新电影，看完电影以后一起去吃冰淇淋。**\nWhat is the **exact chronological order** of Meimei's three activities?",
        options: [
          "Borrow two Chinese books at the National Library → Watch a new film at the cinema → Eat ice cream with friends.",
          "Eat ice cream with friends → Borrow two Chinese books → Watch a new film at the cinema.",
          "Watch a new film at the cinema → Borrow two Chinese books → Eat ice cream at the National Library.",
          "Borrow two Chinese books → Eat ice cream before the film → Watch a new film alone.",
        ],
        answerIndex: 0,
        hints: [
          "Track the three time markers in sequence: **先…** (first) → **然后…** (then) → **看完电影以后…** (after finishing the film).",
          "Check **借两本中文书** ('borrow two Chinese books') and **吃冰淇淋** ('eat ice cream').",
        ],
        explanation:
          "Following **先** → **然后** → **看完电影以后**, Meimei will (1) borrow two Chinese books at the National Library, (2) watch a new film at the cinema with friends, and (3) eat ice cream together afterwards. A common trap is confusing **以后** ('after') with **以前** ('before') and placing ice cream before the film.",
      },
      {
        id: "leisure-plans-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "together-invitations",
        question: "To suggest *'Let's take a quick stroll in the park with Grandpa'*, native speakers say **我们跟爷爷在公园散一散步吧** rather than *散步一散步*. Why does **一** insert in the middle of **散步**?",
        options: [
          "Because 步 is a measure word that can never be repeated in Mandarin.",
          "Because 一 can only appear after the character 散 in idioms.",
          "Because 公园 is a place noun that forces every following word to split.",
          "Because 散步 is a separable verb-object compound (散 = verb, 步 = object), so reduplication splits between 散 and 步.",
        ],
        answerIndex: 3,
        hints: [
          "Recall how other separable verb-object pairs in this topic (**聊天**, **见面**, **睡懒觉**) behave!",
          "In **散步** (*sànbù*), **散** is the verb ('stroll/scatter') and **步** is its object ('steps').",
        ],
        explanation:
          "**散步** (*sànbù*) is a separable verb-object compound (**散** = verb, **步** = object 'steps'), so reduplicating the verb to mean *'a quick stroll'* splits it as **散(一)散步** (and durations also split it: **散了半个小时步**). Treating **散步** as an inseparable word (*散步一散步*) is a classic intermediate error.",
      },
      {
        id: "leisure-plans-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "together-invitations",
        question: "Arrange ALL six chunks into the **ONLY** fully grammatical Mandarin sentence:\n① **一起**  ② **打算**  ③ **跟表妹**  ④ **下个星期六**  ⑤ **去国家博物馆**  ⑥ **我**",
        options: [
          "⑥ ④ ③ ① ② ⑤",
          "④ ⑥ ② ① ③ ⑤",
          "④ ⑥ ② ③ ① ⑤",
          "⑥ ② ④ ⑤ ③ ①",
        ],
        answerIndex: 2,
        hints: [
          "Start with Time + Subject + Intention verb: ④ **下个星期六** + ⑥ **我** + ② **打算**.",
          "Where does ① **一起** go relative to ③ **跟表妹** and ⑤ **去国家博物馆**?",
          "Always keep **跟 + Person + 一起** right before the action (**跟表妹一起去国家博物馆**).",
        ],
        explanation:
          "The exact grammatical order is ④ **下个星期六** + ⑥ **我** + ② **打算** + ③ **跟表妹** + ① **一起** + ⑤ **去国家博物馆** → **下个星期六我打算跟表妹一起去国家博物馆。** Putting **一起** before **跟表妹** (*打算一起跟表妹*) or placing **跟表妹一起** before **打算** breaks the **打算 + 跟 + Person + 一起 + Verb** lock.",
      },
      {
        id: "leisure-plans-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "weekend-diary-plan",
        question: "A student writes this draft sentence:\n✗ **这个星期天我准备跟爸爸去了东海岸公园，可是我平时不常去了海边。**\nHow many **了** aspect mistakes does this sentence contain, and why?",
        options: [
          "One mistake: only the second 了 is wrong because 准备 can take completed 了.",
          "Two mistakes: future plan 准备 cannot take completed 了, and habitual routine 平时不常 also cannot take completed 了.",
          "Zero mistakes: both 了 particles simply make the sentence sound more natural.",
          "One mistake: only the first 了 is wrong because 不常 always requires 了.",
        ],
        answerIndex: 1,
        hints: [
          "Inspect BOTH clauses separately: Clause 1 has **这个星期天 + 准备** (upcoming plan), and Clause 2 has **平时 + 不常** (general habit).",
          "Does completed-action **了** belong in EITHER a future plan OR a general habitual routine?",
        ],
        explanation:
          "There are **two** **了** mistakes: future plans with **准备** NEVER take completed **了** (write **准备跟爸爸去**), and general habits with **平时不常** NEVER take **了** (write **平时不常去海边**). Over-inserting **了** whenever the verb **去** appears is a major IGCSE trap.",
      },
    ],
  },
  {
    id: "leisure-plans-m6",
    title: "Paper 6 · Singapore Scenarios, Dialogues & IGCSE Mastery",
    questions: [
      {
        id: "leisure-plans-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "free-time-activities",
        question: "In everyday Mandarin conversation, which day of the week is **周六** (*zhōuliù*)?",
        options: [
          "Sunday",
          "Friday",
          "Monday",
          "Saturday",
        ],
        answerIndex: 3,
        hints: [
          "**周** (*zhōu*, week) is the crisp conversational alternative to **星期** (*xīngqī*).",
          "Count **六** (*liù*, six) in the Mandarin weekday sequence!",
        ],
        explanation:
          "**周六** (*zhōuliù*) is the everyday spoken short form of **星期六** (**Saturday**). Students sometimes confuse **周六** with **周末** ('the whole weekend') or miscount **六** as Friday instead of Saturday.",
      },
      {
        id: "leisure-plans-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "together-invitations",
        question: "Your classmate replies **真不巧，那天我没有空** when you invite them out. What does **真不巧** (*zhēn bù qiǎo*) mean?",
        options: [
          "That's a brilliant idea!",
          "What bad timing / How unfortunate!",
          "Let's meet outside the entrance!",
          "I always go there on Sundays!",
        ],
        answerIndex: 1,
        hints: [
          "**真** (*zhēn*) = really, **不巧** (*bù qiǎo*) = not coincidental / unlucky timing.",
          "Notice it introduces a polite refusal (**那天我没有空** — 'I'm not free that day').",
        ],
        explanation:
          "**真不巧** (*zhēn bù qiǎo*) means **'What bad timing! / How unfortunate!'**, softening a polite refusal without sounding blunt. Learners sometimes misread **真** ('really') and guess an enthusiastic acceptance like **太好了！**.",
      },
      {
        id: "leisure-plans-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "free-time-activities",
        question: "What does the opening time clause **有空的时候** (*yǒu kòng de shíhou*) mean in **有空的时候，我喜欢听音乐**?",
        options: [
          "before going to bed",
          "during the school holidays",
          "when I have free time / when I'm free",
          "every weekday morning",
        ],
        answerIndex: 2,
        hints: [
          "Break it into **有空** ('have free time') + **的时候** ('at the time when…').",
          "Watch out: it is NOT **放假的时候** ('during the holidays')!",
        ],
        explanation:
          "**有空的时候** (*yǒu kòng de shíhou*) means **'when (I) have free time / when I'm free'**. Students sometimes confuse it with **放假的时候** ('during school holidays') or mispronounce **空** as 1st-tone *kōng* instead of 4th-tone *kòng*.",
      },
      {
        id: "leisure-plans-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "free-time-activities",
        question: "Read this Tanglin student's comment:\n**国家图书馆又安静又舒服，我每个星期六上午都去那儿看书。**\nWhy does the student go to the National Library every Saturday morning?",
        options: [
          "Because it is both quiet and comfortable.",
          "Because it is next to Orchard Road and sells cheap snacks.",
          "Because their classmates never go there at weekends.",
          "Because it is the only place in Singapore with free Wi-Fi.",
        ],
        answerIndex: 0,
        hints: [
          "Spot the parallel adjective frame **又 + Adj 1 + 又 + Adj 2** ('both … and …')!",
          "Decode **安静** (*ānjìng*, quiet) and **舒服** (*shūfu*, comfortable).",
        ],
        explanation:
          "**又安静又舒服** (*yòu ānjìng yòu shūfu*) means **'both quiet and comfortable'**, explaining why the student visits **国家图书馆** (the National Library) every Saturday morning. A common trap is confusing **又…又…** ('both… and…') with **又** ('again in the past') and missing the two descriptive adjectives.",
      },
      {
        id: "leisure-plans-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "free-time-activities",
        question: "Which verb best completes this sentence about a class trip to the National Museum?\n**上个周末我们全班一起____了国家博物馆，看到了很多有意思的历史展品。**",
        options: [
          "逛街",
          "参观",
          "散步",
          "睡懒觉",
        ],
        answerIndex: 1,
        hints: [
          "You need a transitive verb meaning 'to visit / tour (a museum, exhibition, or landmark)' that takes **国家博物馆** directly as its object!",
          "Remember **逛街**, **散步**, and **睡懒觉** are separable verb-object compounds that cannot take **国家博物馆** after them.",
        ],
        explanation:
          "**参观** (*cānguān*, 'to visit/tour a museum, gallery, or venue') takes **国家博物馆** cleanly as its object: **参观了国家博物馆**. Using separable leisure verbs like **逛街** or **散步** directly before **国家博物馆** is ungrammatical as well as mismatched in meaning.",
      },
      {
        id: "leisure-plans-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "frequency-adverbs",
        question: "Four members of one Singapore family describe their habits:\n- **爸爸**: 我从不喝甜的饮料。\n- **妈妈**: 我每天都去公园散步。\n- **姐姐**: 我偶尔去商场买衣服。\n- **哥哥**: 我常常跟朋友一起打篮球。\nWho is describing a **0%** habit?",
        options: [
          "爸爸",
          "妈妈",
          "姐姐",
          "哥哥",
        ],
        answerIndex: 0,
        hints: [
          "Match each person's frequency marker to the 100%–0% thermometer.",
          "Which family member uses **从不** (*cóng bù*, never)?",
        ],
        explanation:
          "**爸爸** uses **从不** (*cóng bù*, 0% — 'Dad never drinks sweet beverages'). **妈妈** uses **每天都** (100% daily), **哥哥** uses **常常** (~75%), and **姐姐** uses **偶尔** (~20%, a common distractor if students confuse *occasionally* with *never*).",
      },
      {
        id: "leisure-plans-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "frequency-adverbs",
        question: "Choose the ONLY natural, grammatical Mandarin sentence for *'I never go swimming at the beach alone'*:",
        options: [
          "我从来不去海边游泳一个人。",
          "我从来不去了海边一个人游泳。",
          "我一个人去海边游泳从来不。",
          "我从来不一个人去海边游泳。",
        ],
        answerIndex: 3,
        hints: [
          "Keep **从来不** ('never') right after **我**, followed by the manner phrase **一个人** ('alone') BEFORE **去海边游泳**!",
          "Check also that a habitual **从来不** statement NEVER takes completed **了**!",
        ],
        explanation:
          "**我从来不一个人去海边游泳。** places **从来不** before **一个人** ('alone') and keeps both ahead of the verb phrase **去海边游泳**, with no **了**. Leaving **一个人** or **从来不** at the end mirrors English word order, and adding **了** (*从来不去了*) wrongly mixes habit with completion.",
      },
      {
        id: "leisure-plans-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-plans-dasuan",
        question: "Read Xiaoming's Sunday note: **星期天不用上学，所以我有时候睡懒觉。**\nWhat does **不用上学** (*bú yòng shàngxué*) mean here?",
        options: [
          "must go to school early",
          "cannot find the school",
          "don't need to go to school",
          "rarely enjoy school",
        ],
        answerIndex: 2,
        hints: [
          "**不用** (*bú yòng*) literally means 'no need to / don't have to'.",
          "Why would that be a reason (**所以**) to enjoy a Sunday lie-in (**睡懒觉**)?",
        ],
        explanation:
          "**不用 + Verb** means **'don't need to / don't have to'**, so **星期天不用上学** means *'There is no need to go to school on Sunday.'* A frequent trap is confusing **不用** ('don't need to') with **不能** ('cannot / not allowed to') or **不想** ('don't want to').",
      },
      {
        id: "leisure-plans-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-plans-dasuan",
        question: "In your IGCSE Speaking test, the examiner asks **这个周末你有什么打算？** Which response is completely grammatical AND uses the top-band routine-vs-plan contrast?",
        options: [
          "平时周末我常常在家看书，可是这个周末我打算先做作业，再去乌节路跟朋友看电影。",
          "平时周末我常常看了书，可是这个周末我会去了乌节路看电影跟朋友。",
          "我平时周末在家看书了，这个周末先我打算做作业，再看电影在乌节路。",
          "平时我周末看书常常，这个周末我不打算了去乌节路看电影。",
        ],
        answerIndex: 0,
        hints: [
          "Check every response against four strict rules: no **了** on habitual **常常**, **打算** (not **会** + **了**) for personal plans, **先** after the subject **我**, and **跟朋友** before **看电影**!",
          "Eliminate every sentence that breaks even one of these four rules.",
        ],
        explanation:
          "**平时周末我常常在家看书，可是这个周末我打算先做作业，再去乌节路跟朋友看电影。** smoothly contrasts a routine (**平时周末常常…**) with a sequenced weekend plan (**打算先…，再…**) with zero aspect or word-order flaws. Each other response falls into classic traps: habitual **了** (*看了书*), **会去了**, **先我打算**, or **常常** / **跟朋友** stranded at the end.",
      },
      {
        id: "leisure-plans-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "together-invitations",
        question: "Read this WhatsApp exchange:\n- **大伟**: 小文，星期六下午我们去植物园拍照，好吗？\n- **小文**: 不好意思，这个星期六我已经有别的安排了。我们下个星期六去，怎么样？\nWhy can't Xiaowen go to the Botanic Gardens this Saturday?",
        options: [
          "Because Xiaowen's camera is broken.",
          "Because Xiaowen hates taking photographs in parks.",
          "Because Xiaowen already has other plans/arrangements this Saturday.",
          "Because the Botanic Gardens is closed every Saturday afternoon.",
        ],
        answerIndex: 2,
        hints: [
          "Focus on Xiaowen's exact phrase: **已经有别的安排了**.",
          "**已经** = already, **别的** = other, **安排** (*ānpái*) = plans / arrangements.",
        ],
        explanation:
          "**我已经有别的安排了** means *'I already have other plans / arrangements'*, which is a polite, idiomatic way to decline and propose rescheduling (**下个星期六去，怎么样？**). Learners who don't recognise **安排** (*ānpái*) sometimes misguess that Xiaowen dislikes the activity (**拍照**).",
      },
      {
        id: "leisure-plans-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "together-invitations",
        question: "Inspect the position of **一起** (*yìqǐ*, 'together') in these four weekend sentences. Which ONE sentence places **一起** in an **UNGRAMMATICAL** slot?",
        options: [
          "这个星期六我打算跟美美一起去乌节路逛街。",
          "我们一起坐地铁去国家博物馆吧！",
          "星期天早上爸爸和妈妈一起去公园散步。",
          "这个星期六我一起打算跟美美去乌节路逛街。",
        ],
        answerIndex: 3,
        hints: [
          "**一起** must stand AFTER the companion phrase (**跟美美**) and directly BEFORE the action verb (**去…**).",
          "Check which sentence accidentally puts **一起** BEFORE **打算** and BEFORE **跟美美**!",
        ],
        explanation:
          "**这个星期六我一起打算跟美美去乌节路逛街。** is ungrammatical because **一起** sits ahead of **打算** and **跟美美** — as if 'I alone together plan…'! Always lock **一起** right after **跟 + Person** (or plural subject **我们 / 爸爸和妈妈**) and directly before the action verb.",
      },
      {
        id: "leisure-plans-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weekend-diary-plan",
        question: "Read this Saturday plan carefully:\n**看电影以前，我们先在商场吃午饭；看完电影以后，我们再去喝奶茶吧！**\nWhen do the friends plan to eat lunch, and when will they drink bubble tea?",
        options: [
          "Eat lunch after the film, and drink bubble tea before the film.",
          "Eat lunch before the film, and drink bubble tea after finishing the film.",
          "Eat lunch and drink bubble tea together during the film.",
          "Drink bubble tea first, and skip lunch completely.",
        ],
        answerIndex: 1,
        hints: [
          "Contrast **以前** (*yǐqián*, before) in the first half with **以后** (*yǐhòu*, after) in the second half!",
          "Remember Mandarin places **以前** and **以后** *after* the event (**看电影以前** = before watching the film; **看完电影以后** = after finishing the film).",
        ],
        explanation:
          "**看电影以前** means *'before watching the film'* (eat lunch at the mall first), and **看完电影以后** means *'after finishing the film'* (go drink bubble tea). Mixing up **以前** ('before') and **以后** ('after') is a classic IGCSE reading comprehension trap that flips the entire timeline backwards.",
      },
      {
        id: "leisure-plans-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "weekend-diary-plan",
        question: "Which ONE of these four time expressions **REQUIRES** the classifier **个** (*gè*) in standard Mandarin?",
        options: [
          "every day (每天)",
          "tomorrow (明天)",
          "every week (每个星期)",
          "last year (去年)",
        ],
        answerIndex: 2,
        hints: [
          "Single-syllable time units **天** (day) and **年** (year) fuse directly without **个** (**每天**, **明天**, **去年**).",
          "Which unit behaves like a countable noun needing **个** after **上 / 这 / 下 / 每**?",
        ],
        explanation:
          "**每个星期** (*měi gè xīngqī*, 'every week') requires **个** (just like **上个周末**, **这个周末**, **下个周末**, and **一个月**), whereas **每天**, **明天**, and **去年** never take **个**. Omitting **个** before **星期** or **周末** — or wrongly inserting **个** to write *每个天* — are classic exam errors.",
      },
      {
        id: "leisure-plans-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "free-time-activities",
        question: "Read this short IGCSE cultural passage about Singapore weekends:\n**新加坡一年四季都很热，常常三十二度左右，下午有时候还会下雷阵雨。所以很多中学生周末喜欢去乌节路或者怡丰城的有冷气的商场逛街、看电影，早上比较凉快的时候才去东海岸公园骑自行车。**\nAccording to the passage, when do many secondary students prefer to go cycling at East Coast Park, and why?",
        options: [
          "In the afternoon, because thunderstorms cool down the beach paths.",
          "Late at night, because Orchard Road malls close at 6 p.m.",
          "Only on weekdays, because East Coast Park is closed at weekends.",
          "In the morning when it is relatively cool, avoiding the 32°C heat and possible afternoon thunderstorms.",
        ],
        answerIndex: 3,
        hints: [
          "Scan the final clause: **早上比较凉快的时候才去东海岸公园骑自行车**.",
          "Check what the passage says about **下午** ('afternoon') and **三十二度左右** ('around 32°C').",
        ],
        explanation:
          "The passage explains that Singapore is around 32°C year-round with occasional afternoon thunderstorms (**下午有时候还会下雷阵雨**), so students go cycling at East Coast Park **in the morning when it is cooler** (**早上比较凉快的时候才去**), saving air-conditioned malls for hotter times. A trap is misreading **下午** as the preferred cycling time instead of the thunderstorm risk.",
      },
      {
        id: "leisure-plans-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "frequency-adverbs",
        question: "Four members of one family discuss how often they shop online (**上网买东西**):\n- **爸爸**: 我一个月在网上买一次书。\n- **妈妈**: 我每个星期都在网上买菜，有时候一个星期买两次。\n- **爷爷**: 我从不上网买东西，我只喜欢去超市买。\n- **姐姐**: 我一年偶尔在网上买两三次衣服。\nRank all four family members from **MOST frequent** to **LEAST frequent** online shopper:",
        options: [
          "妈妈 → 爸爸 → 姐姐 → 爷爷",
          "妈妈 → 姐姐 → 爸爸 → 爷爷",
          "爸爸 → 妈妈 → 爷爷 → 姐姐",
          "姐姐 → 妈妈 → 爸爸 → 爷爷",
        ],
        answerIndex: 0,
        hints: [
          "Convert every person's rate onto the **same time unit** (times per year!):",
          "**妈妈** = 1–2× per week (52+ times/year), **爸爸** = 1× per month (12 times/year), **姐姐** = 2–3× per year, **爷爷** = **从不** (0 times/year).",
        ],
        explanation:
          "Converting to yearly totals makes the order unmistakable: **妈妈** (every week, sometimes twice = 52+ times/yr) > **爸爸** (once a month = 12 times/yr) > **姐姐** (occasionally 2–3 times a year) > **爷爷** (**从不** = 0 times/yr). A classic reading trap is seeing **两三次** ('two or three times') for **姐姐** and ranking her above **爸爸**'s **一次** without noticing **一年** ('per year') vs **一个月** ('per month')!",
      },
      {
        id: "leisure-plans-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "making-plans-dasuan",
        question: "Read this conditional weekend plan:\n**下个星期六如果天气好，我准备早上八点跟爸爸去圣淘沙游泳；如果下雨，我们就不去海边，改去国家博物馆参观，然后再去吃点心。**\nWhat is their exact backup plan if it rains next Saturday?",
        options: [
          "Swim at Sentosa at 8 a.m. anyway, then eat dim sum at home.",
          "Skip the beach, visit the National Museum instead, and then go eat dim sum.",
          "Stay at home all day revising Chinese and cancel dim sum.",
          "Go to the National Museum first, and then swim at Sentosa in the afternoon.",
        ],
        answerIndex: 1,
        hints: [
          "Jump straight to the second conditional branch starting with **如果下雨** ('if it rains').",
          "**改去** (*gǎi qù*) means 'switch to going to…', followed by **然后再去…**.",
        ],
        explanation:
          "Under **如果下雨** ('if it rains'), they will NOT go to the beach (**不去海边**), and will instead switch to visiting the National Museum (**改去国家博物馆参观**) and then go eat dim sum (**然后再去吃点心**). A reading trap is merging the sunny-weather Sentosa swim with the rainy-weather museum visit.",
      },
      {
        id: "leisure-plans-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "together-invitations",
        question: "Read this Saturday chat between Dawei and Xiaoli:\n- **大伟**: 小丽，星期六下午一点半在商场门口见面，好吗？\n- **小丽**: 一点半我刚吃完午饭，来不及。两点在地铁站门口见，怎么样？\n- **大伟**: 没问题！我们先逛一个小时街，然后看三点十五分开始的电影。\nWhere and when do they agree to meet, and how long will they window-shop before the film?",
        options: [
          "At the mall entrance at 1:30 p.m., window-shopping for two hours.",
          "At the MRT station entrance at 3:15 p.m., window-shopping after the film.",
          "At the mall entrance at 2:00 p.m., window-shopping for half an hour.",
          "At the MRT station entrance at 2:00 p.m., window-shopping for one hour.",
        ],
        answerIndex: 3,
        hints: [
          "Xiaoli says 1:30 p.m. is too rushed (**来不及**), so check the NEW time and place she proposes!",
          "Notice the separable split **逛一个小时街** ('window-shop for one hour') before the 3:15 p.m. film.",
        ],
        explanation:
          "Xiaoli counter-proposes **两点在地铁站门口见** ('meet at 2:00 p.m. at the MRT station entrance'), Dawei agrees (**没问题！**), and they will window-shop for **one hour** (**先逛一个小时街**) before the 3:15 p.m. film. A classic listening/reading trap is grabbing Dawei's initial rejected proposal (**一点半在商场门口**) instead of the final agreed arrangement.",
      },
      {
        id: "leisure-plans-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "weekend-diary-plan",
        question: "Read this full three-timeframe diary entry:\n**平时星期一到星期五我每天都要做很多作业，很少有空闲时间。上个星期六虽然下小雨，可是我还是跟好朋友去了怡丰城看了一部中国电影，看完以后喝了珍珠奶茶，非常开心！这个周末我要准备下星期二的英文考试，所以不打算出去玩，只在家复习和听音乐。**\nWhy is the writer NOT planning to go out **this weekend**?",
        options: [
          "Because light rain is forecast for Saturday afternoon.",
          "Because they need to prepare for an English exam next Tuesday.",
          "Because they have too much homework from Monday to Friday.",
          "Because their best friend already went to VivoCity without them.",
        ],
        answerIndex: 1,
        hints: [
          "Ignore the **平时** (weekdays) and **上个星期六** (last Saturday — light rain & VivoCity) sentences!",
          "Read the **这个周末** ('this weekend') sentence and check what comes right before **所以不打算出去玩**.",
        ],
        explanation:
          "In the **这个周末** sentence, the writer explains **我要准备下星期二的英文考试，所以不打算出去玩** — they have to prepare for next Tuesday's English exam. Students frequently fall for cross-timeframe distractors like **下小雨** (which happened *last* Saturday) or weekday homework (**平时**).",
      },
      {
        id: "leisure-plans-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "making-plans-dasuan",
        question: "Both **打算** and **准备** are versatile words in this unit. Which exchange uses **打算** as a **NOUN** and **准备** directly before a **VERB**?",
        options: [
          "你放假有什么打算？——我准备跟家人去海边野餐。",
          "你放假打算做什么？——我在家准备下个星期的数学考试。",
          "我这个周末不打算出去，因为我要准备很多晚饭。",
          "你准备放假去哪儿玩？——我打算星期天在家睡懒觉。",
        ],
        answerIndex: 0,
        hints: [
          "Spot **打算** as a **noun** right after **有什么…** ('have what plans?').",
          "Spot **准备** followed by an **action/prepositional verb phrase** (e.g. **准备跟家人去…**), NOT a noun like **数学考试** or **晚饭**!",
        ],
        explanation:
          "In **你放假有什么打算？——我准备跟家人去海边野餐。**, **打算** is a **noun** ('what plans do you have?') after **有什么**, and **准备** governs the verb phrase **跟家人去海边野餐** ('plan/prepare to go with family for a beach picnic'). The other exchanges flip the roles — using **打算** as a verb or putting **准备** before nouns like **数学考试** or **晚饭**.",
      },
      {
        id: "leisure-plans-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "weekend-diary-plan",
        question: "A Year 8 student submits this IGCSE weekend paragraph:\n**我周末常常看书。上个周末我去了公园。下个周末我打算去商场。**\nAlthough the grammar has zero errors, it only achieves middle-band marks. According to the unit's IGCSE blueprint, what is the **biggest weakness** keeping it from top band?",
        options: [
          "It should have added 了 to both 看书 and 打算去商场.",
          "It should have replaced 上个周末 and 下个周末 with 昨天 and 明天.",
          "It lists bare actions without companions (跟…一起), sequenced plans (先…再…), opinions (觉得 / 很开心), or reasons (因为…所以… / 虽然…但是…).",
          "It failed to put 周末 at the end of every sentence like English.",
        ],
        answerIndex: 2,
        hints: [
          "Notice the student already has all three timeframes (**常常**, **上个周末…了**, **下个周末打算…**) grammatically right!",
          "Recall the Top-Band Secret from the guide: what transforms a dry three-sentence list into an engaging 80–130 character essay?",
        ],
        explanation:
          "IGCSE 0547 top-band essays never stop at bare action lists: they enrich every timeframe with **who** (**跟…一起**), **when/where** details, **sequenced activities** (**先…，再…**), and **personal opinions + reasons** (**觉得…**, **因为…所以…**, **虽然…但是…**). Adding **了** to routines or plans, or moving **周末** to the end, would actually introduce serious grammar errors.",
      },
    ],
  },
];
