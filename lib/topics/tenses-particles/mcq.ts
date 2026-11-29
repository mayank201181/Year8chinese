import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "tenses-particles-m1",
    title: "Paper 1 — Core Particles: 了, 过, 正在, Future & Negation",
    questions: [
      {
        id: "tenses-particles-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "completed-action-le",
        question:
          "How do you say *'I ate two steamed buns this morning'*?",
        options: [
          "我今天早上吃了两个包子。",
          "我今天早上吃两个包子正在。",
          "我今天早上了吃两个包子。",
          "我今天早上吃过两个包子呢。",
        ],
        answerIndex: 0,
        hints: [
          "Completed action **了** goes immediately AFTER the verb **吃** and BEFORE the quantity **两个包子**.",
        ],
        explanation:
          "**我今天早上吃了两个包子。** places completed-action **了** right between the verb **吃** and the quantified object **两个包子**.",
      },
      {
        id: "tenses-particles-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "past-experience-guo",
        question:
          "Which particle goes in the blank to ask *'Have you ever been to Beijing?'*: **你去 ______ 北京吗？**",
        options: ["正在", "过", "着", "呢"],
        answerIndex: 1,
        hints: [
          "Which neutral-tone particle right after the verb asks about **life experience** (*have ever -ed*)?",
        ],
        explanation:
          "**过** (*guo*) marks past life experience (**你去过北京吗？** = *Have you ever been to Beijing?*). **正在** goes before the verb for ongoing actions, and **呢** goes at the end.",
      },
      {
        id: "tenses-particles-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ongoing-zhengzai",
        question:
          "Choose the natural Mandarin sentence for *'My younger brother is watching TV right now'*:",
        options: [
          "弟弟是看电视了。",
          "弟弟看电视过呢。",
          "弟弟正在看电视呢。",
          "弟弟正在看电视了。",
        ],
        answerIndex: 2,
        hints: [
          "Ongoing present (*is -ing*) uses **正在 … (呢)** — never **是** and never **了**!",
        ],
        explanation:
          "**弟弟正在看电视呢。** uses **正在 + Verb + Object + 呢** for an action in progress right now. **正在…了** is a contradiction because an action cannot be both ongoing and finished.",
      },
      {
        id: "tenses-particles-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "future-markers",
        question:
          "Fill in the blank for a weather forecast: **天气预报说今天下午 ______ 下雨。** (*The weather forecast says it will rain this afternoon.*)",
        options: ["打算", "过", "正在", "会"],
        answerIndex: 3,
        hints: [
          "Clouds cannot make personal plans (**打算**) — which word marks a future **prediction**?",
        ],
        explanation:
          "**会** (*huì*) expresses future likelihood or prediction (**会下雨**). **打算** (*plan to*) requires a conscious person making a plan!",
      },
      {
        id: "tenses-particles-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "bu-vs-mei",
        question:
          "Choose the ONLY grammatically **correct** way to say *'I didn't watch a film yesterday'*:",
        options: [
          "我昨天没看电影。",
          "我昨天不看电影。",
          "我昨天没看了电影。",
          "我昨天不看了电影。",
        ],
        answerIndex: 0,
        hints: [
          "Past actions are negated with **没** — and remember what happens to **了** when **没** appears!",
        ],
        explanation:
          "**我昨天没看电影。** negates the past action with **没** and drops **了**. **昨天不看** misuses **不** for an objective past event, and **没看了** illegally keeps **了** with **没**.",
      },
      {
        id: "tenses-particles-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bu-vs-mei",
        question:
          "How do you say *'I don't have Chinese class tomorrow'*?",
        options: [
          "我明天不有中文课。",
          "我明天没有中文课。",
          "我明天没了中文课。",
          "我明天不没中文课。",
        ],
        answerIndex: 1,
        hints: [
          "Look at the verb **有** (*to have*)!",
          "Does **有** EVER take **不** — even when talking about tomorrow?",
        ],
        explanation:
          "**我明天没有中文课。** is right because the verb **有** (*have*) is ALWAYS negated with **没** (**没有**), even in present or future sentences! ***不有*** never exists in Mandarin.",
      },
      {
        id: "tenses-particles-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "past-experience-guo",
        question:
          "How do you say *'I have never eaten durian'*?",
        options: [
          "我不吃过榴莲。",
          "我没吃了榴莲。",
          "我没吃过榴莲。",
          "我不吃榴莲过。",
        ],
        answerIndex: 2,
        hints: [
          "Life experience uses **过** and negates with **没** (or **没有**), NOT **不**.",
          "Unlike **了**, **过** STAYS attached to the verb in the negative!",
        ],
        explanation:
          "**我没吃过榴莲。** uses **没(有) + Verb + 过**, keeping **过** to mean *never in my life*. **不吃过** wrongly pairs **不** with **过**.",
      },
      {
        id: "tenses-particles-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "completed-action-le",
        question:
          "In which sentence is **了** used **INCORRECTLY**?",
        options: [
          "外面下大雨了！",
          "妈妈昨天买了两公斤芒果。",
          "我已经吃饱了。",
          "我每天早上六点半起床了。",
        ],
        answerIndex: 3,
        hints: [
          "Check which sentence describes a **daily habitual routine** rather than a single completed event or new state!",
          "Look at **每天早上** (*every morning*).",
        ],
        explanation:
          "**我每天早上六点半起床了。** is wrong because habitual routines marked by **每天** or **常常** do NOT take **了** — it should be **我每天早上六点半起床。**",
      },
      {
        id: "tenses-particles-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ongoing-zhengzai",
        question:
          "How do you say *'My older sister is reading in the library right now'*?",
        options: [
          "姐姐正在图书馆看书呢。",
          "姐姐正在在图书馆看书呢。",
          "姐姐是在图书馆看书了。",
          "姐姐在图书馆正在看书过。",
        ],
        answerIndex: 0,
        hints: [
          "When **正在** meets a location (**在图书馆**), fuse **正在 + 在** into a single **正在**!",
          "Never mix **正在** with **了** or **过**.",
        ],
        explanation:
          "**姐姐正在图书馆看书呢。** cleanly merges **正在** + Place (**图书馆**) + Verb (**看书**) + **呢**. **正在在图书馆** repeats **在** awkwardly.",
      },
      {
        id: "tenses-particles-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-markers",
        question:
          "Choose the best word to ask a friend about their **weekend plans**: **这个周末你 ______ 做什么？**",
        options: ["过", "打算", "已经", "刚刚"],
        answerIndex: 1,
        hints: [
          "**这个周末** refers to the upcoming weekend.",
          "Which verb means *'plan to / intend to'*?",
        ],
        explanation:
          "**打算** (*dǎsuàn*, plan to) asks about deliberate future plans (**这个周末你打算做什么？**). **过**, **已经**, and **刚刚** refer to past/completed events.",
      },
      {
        id: "tenses-particles-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-markers",
        question:
          "Look at the specific time phrase **下个星期** (*next week*) at the start: **下个星期 ______ 考试了！** Which imminent-future marker is grammatically required?",
        options: ["快要", "正在", "就要", "以前"],
        answerIndex: 2,
        hints: [
          "Both **快要…了** and **就要…了** mean *'about to'*.",
          "Which one MUST be used when a **specific time expression** (**下个星期**) stands in front?",
        ],
        explanation:
          "**就要** (*jiùyào*) is required after a specific time expression (**下个星期就要考试了！**). **快要…了** cannot follow a specific time noun like **下个星期** or **八点**.",
      },
      {
        id: "tenses-particles-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bu-vs-mei",
        question:
          "Fill in the two blanks accurately: **爸爸平时 ______ 喝咖啡，昨天也 ______ 喝茶。**",
        options: [
          "没 ； 不",
          "没 ； 没",
          "不 ； 不",
          "不 ； 没",
        ],
        answerIndex: 3,
        hints: [
          "**平时** (*usually*) describes a **habit** → **不** or **没**?",
          "**昨天** (*yesterday*) describes a **specific past day** → **不** or **没**?",
        ],
        explanation:
          "Present habits (**平时**) negate with **不** (**平时不喝咖啡**), whereas past actions that did not occur (**昨天**) negate with **没** (**昨天也没喝茶**).",
      },
      {
        id: "tenses-particles-m1-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "past-experience-guo",
        question:
          "Compare two announcements about Teacher Wang:\n- Statement 1: **王老师去了上海。**\n- Statement 2: **王老师去过上海。**\nIf you knock on Teacher Wang's Singapore office door right now and someone replies with Statement 1 (**王老师去了上海**), where is Teacher Wang?",
        options: [
          "She has gone to Shanghai (and is away in Shanghai / on the trip right now)!",
          "She is definitely sitting inside her Singapore office right now.",
          "She has never been to Shanghai in her life.",
          "She is planning to go to Shanghai next year.",
        ],
        answerIndex: 0,
        hints: [
          "**去了上海** marks that her departure for Shanghai has taken place.",
          "Contrast that with **去过上海** (*has been to Shanghai before and returned*).",
        ],
        explanation:
          "**王老师去了上海** means *'Teacher Wang has gone to Shanghai'* (explaining why she isn't in Singapore right now!), whereas **王老师去过上海** simply states she has visited Shanghai at least once in her life.",
      },
      {
        id: "tenses-particles-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "completed-action-le",
        question:
          "Compare **昨天天气很冷** (no **了**) and **天冷了，多穿一件外套吧！** (with **了**). Why does the second sentence have **了** while the first does NOT?",
        options: [
          "Because **外套** requires **了**.",
          "**昨天天气很冷** describes a static state with **很** (no change), whereas **天冷了** announces a **change of state** (*it wasn't cold before, and now it has turned cold*!).",
          "Because **昨天** can never appear in a sentence with **了**.",
          "Because **冷** is a verb in the first sentence and a noun in the second.",
        ],
        answerIndex: 1,
        hints: [
          "Recall Job 2 of **了**: sentence-final **了** signals a **new situation / change of state**!",
          "Does **昨天天气很冷** describe a change, or just how yesterday felt?",
        ],
        explanation:
          "Sentence-final **了** after an bare adjective (**天冷了**, **我饿了**) announces a **new state** (*it has turned cold!*). Static descriptions modified by **很** (**昨天天气很冷**) take no **了**.",
      },
      {
        id: "tenses-particles-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "bu-vs-mei",
        question:
          "Which sentence below is **100% grammatically flawless** across past, present, and future?",
        options: [
          "我以前不吃过北京烤鸭，下个星期打算去尝一尝。",
          "我昨天不去学校，因为我发烧了。",
          "我以前从来没看过下雪，希望明年冬天能去哈尔滨看雪！",
          "弟弟现在正在玩电脑游戏了，还没做完作业。",
        ],
        answerIndex: 2,
        hints: [
          "Eliminate sentences with **不 + V + 过**, **昨天不去** (past non-occurrence), or **正在…了**!",
          "Check **以前从来没看过下雪** + **希望明年…**.",
        ],
        explanation:
          "**我以前从来没看过下雪，希望明年冬天能去哈尔滨看雪！** uses **以前 + 从来没 + 看过** (keeping **过**!) and future **希望明年冬天能…** accurately. The distractors say **不吃过**, **昨天不去**, and **正在…了**.",
      },
      {
        id: "tenses-particles-m1-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "completed-action-le",
        question:
          "You glance at the wall clock and realise it has just reached 10:30 p.m., much later than you thought! Which Mandarin exclamation accurately says *'It's already 10:30!'*?",
        options: [
          "现在已经十点半过！",
          "现在正在十点半呢！",
          "现在十点半没了！",
          "现在已经十点半了！",
        ],
        answerIndex: 3,
        hints: [
          "**已经** (*already*) almost always closes with sentence-final **了** to mark a new state.",
          "Notice that a clock time reaching 10:30 is a **change of state**, not a life experience (**过**) or ongoing verb (**正在**).",
        ],
        explanation:
          "**现在已经十点半了！** (*Xiànzài yǐjīng shí diǎn bàn le!*) pairs **已经** with sentence-final **了** to announce a newly reached clock time. A common student trap is using **正在…呢** for clock times, even though **正在** only modifies action verbs.",
      },
      {
        id: "tenses-particles-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "past-experience-guo",
        question:
          "Your cousin asks: **你去过北京的故宫吗？** (*Have you ever been to the Forbidden City in Beijing?*) You have visited it once before. Which reply is **100% natural and error-free**?",
        options: [
          "去过，我以前去过一次。",
          "去了，我以前去了一次过。",
          "去过，我以前去过二次。",
          "去过，我以前去了一次了。",
        ],
        answerIndex: 0,
        hints: [
          "Mirror the question's experience particle **过** (**去过**) rather than mixing **了** and **过** on the same verb.",
          "Check the frequency count: how do you say *'once'* (**一次**) vs *'twice'* (**两次**, never *二次*)?",
        ],
        explanation:
          "**去过，我以前去过一次。** (*Qù guo, wǒ yǐqián qù guo yí cì.*) answers a **过** question cleanly with **去过** and the frequency **一次**. Students often fall into the trap of mixing **了** and **过** (*去了一次过*) or writing *二次* instead of **两次** for counts.",
      },
      {
        id: "tenses-particles-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ongoing-zhengzai",
        question:
          "You start dialling your older sister's phone, and Mum warns you: *'Don't call — your older sister is right in the middle of her piano lesson!'* Which Mandarin sentence matches?",
        options: [
          "别打电话，姐姐是上钢琴课了！",
          "别打电话，姐姐正在上钢琴课了！",
          "别打电话，姐姐正在上钢琴课呢！",
          "别打电话，姐姐上过钢琴课呢！",
        ],
        answerIndex: 2,
        hints: [
          "Use the full vivid ongoing frame **正在 + Verb + Object + 呢**.",
          "Remember: NEVER combine **正在** with **了**, and NEVER translate English *'is'* as **是** before an ongoing action!",
        ],
        explanation:
          "**别打电话，姐姐正在上钢琴课呢！** (*Bié dǎ diànhuà, jiějie zhèngzài shàng gāngqín kè ne!*) wraps **上钢琴课** inside **正在…呢** for an action happening right now. A frequent exam trap is writing **正在上钢琴课了** — **正在** (in progress) and **了** (completed) contradict each other!",
      },
      {
        id: "tenses-particles-m1-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-markers",
        question:
          "In which sentence is **打算** (*dǎsuàn*, to plan to) used **UNNATURALLY** because its subject cannot form conscious human plans?",
        options: [
          "暑假我们全家打算去马来西亚旅行。",
          "放学以后，小明打算先去图书馆借两本书。",
          "明年我打算开始学一点儿画画。",
          "明天下午天气打算刮大风、下大雨。",
        ],
        answerIndex: 3,
        hints: [
          "**打算** expresses a **deliberate thought-out plan** made by a person.",
          "Can the sky or weather (**天气**) decide on a personal plan, or does it require the prediction marker **会**?",
        ],
        explanation:
          "**明天下午天气打算刮大风、下大雨。** is unnatural because **打算** requires a conscious human planner — weather forecasts must use **会** (**明天下午会刮大风、下大雨**). Students who treat English *'going to'* as interchangeable with **打算** accidentally make clouds 'plan' to rain!",
      },
      {
        id: "tenses-particles-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "bu-vs-mei",
        question:
          "Read Xiao Hua's two-clause message: **我今天没有带雨伞，可是明天一定会带！** (*I didn't bring an umbrella today, but tomorrow I will definitely bring one!*) Why does Clause 1 use **没有** (without **了**) while Clause 2 uses **一定会**?",
        options: [
          "Because **雨伞** is a noun that only pairs with **没有** and can never appear with **不**.",
          "Because not bringing an umbrella earlier today is an objective past event that did not occur (**没有带**, dropping **了**), whereas tomorrow's promise uses future **一定会**.",
          "Because **今天** always forces **没有** on every verb, adjective, and **是**.",
          "Because **带** is a state verb just like **有**, so it can never be negated with **不** in the future.",
        ],
        answerIndex: 1,
        hints: [
          "Check the timeframe of Clause 1: did Xiao Hua bring an umbrella when leaving home earlier today?",
          "Contrast objective past non-occurrence (**没有 + Verb**, zero **了**) with future promises (**一定会**).",
        ],
        explanation:
          "**没有带** reports an objective past non-occurrence (leaving home without an umbrella) and drops **了**, while **一定会带** makes a future promise. A tempting misconception is thinking **今天** or the noun **雨伞** mechanically dictates **没有**, rather than the past-event vs future-promise contrast.",
      },
    ],
  },
  {
    id: "tenses-particles-m2",
    title: "Paper 2 — Time Expressions, Word Order & Aspect Nuances",
    questions: [
      {
        id: "tenses-particles-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "future-markers",
        question:
          "How do you say *'last year'* and *'next year'* in Mandarin?",
        options: [
          "上个年 ； 下个年",
          "前年 ； 后年",
          "上年 ； 下年",
          "去年 ； 明年",
        ],
        answerIndex: 3,
        hints: [
          "Careful: weeks and months use **上个 / 下个**, NOT years!",
        ],
        explanation:
          "**去年** (*qùnián*) means *'last year'* and **明年** (*míngnián*) means *'next year'*. Mandarin NEVER says *上个年* or *下个年*! (**前年 / 后年** mean *two years ago / the year after next*.)",
      },
      {
        id: "tenses-particles-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "future-markers",
        question:
          "How do you say *'last week'* and *'next month'*?",
        options: [
          "上个星期 ； 下个月",
          "下个星期 ； 上个月",
          "去星期 ； 明月",
          "前个星期 ； 后个月",
        ],
        answerIndex: 0,
        hints: [
          "Think of a vertical calendar scroll: **上** (*above*) = earlier/last; **下** (*below*) = upcoming/next!",
        ],
        explanation:
          "**上个星期** is *'last week'* and **下个月** is *'next month'*, following Mandarin's vertical time metaphor (**上** = past, **下** = future).",
      },
      {
        id: "tenses-particles-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "completed-action-le",
        question:
          "Mum asks: **你做完作业了吗？** (*Have you finished your homework yet?*) How do you reply *'Not yet!'*?",
        options: [
          "还不做完！",
          "还没做完呢！",
          "没做完了！",
          "不没做完！",
        ],
        answerIndex: 1,
        hints: [
          "*'Not yet'* is **还没** (or **还没有**) + Verb — with NO **了**!",
        ],
        explanation:
          "**还没做完呢！** (*I haven't finished yet!*) uses **还没** without **了**. **没做完了** illegally combines **没** and **了**, and **还不** is not used for past/current completion.",
      },
      {
        id: "tenses-particles-m2-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ongoing-zhengzai",
        question:
          "Look at **老师穿着一件白衬衫** (*The teacher is wearing a white shirt*). Why does Mandarin use **着** (*zhe*) here instead of **正在**?",
        options: [
          "Because **老师** cannot use **正在**.",
          "Because **白衬衫** is plural.",
          "**着** describes a **continuous resulting state** (the shirt is already on her body), whereas **正在穿** means she is actively pulling her arms through the sleeves right now!",
          "Because **穿** can never take **了**.",
        ],
        answerIndex: 2,
        hints: [
          "Contrast *having a shirt on all morning* vs *spending 10 seconds putting a shirt on*.",
        ],
        explanation:
          "**Verb + 着** (*chuān zhe*, *dài zhe*, *ná zhe*) marks a **steady continuous state/posture**, whereas **正在穿** marks the physical motion of putting the garment on!",
      },
      {
        id: "tenses-particles-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "past-experience-guo",
        question:
          "Where does **两次** (*twice*) go when saying *'My younger sister has been to Singapore Zoo twice'*?",
        options: [
          "妹妹两次去过新加坡动物园了过。",
          "妹妹去新加坡动物园两次过。",
          "妹妹去过两次在新加坡动物园。",
          "妹妹去过新加坡动物园两次。",
        ],
        answerIndex: 3,
        hints: [
          "Keep **去过** glued together (**Verb + 过**).",
          "Place the destination **新加坡动物园** after **去过**, followed by **两次**!",
        ],
        explanation:
          "**妹妹去过新加坡动物园两次。** keeps **Verb + 过** intact and places the frequency count **两次** at the end after the place object. Never split **去** and **过** as in *去…两次过*!",
      },
      {
        id: "tenses-particles-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "completed-action-le",
        question:
          "How do you say *'Before going to sleep, I brush my teeth'* using **以前**?",
        options: [
          "睡觉以前，我刷牙。",
          "以前睡觉，我刷牙。",
          "我刷牙以前睡觉。",
          "我以前刷牙睡觉。",
        ],
        answerIndex: 0,
        hints: [
          "In Mandarin, **Event + 以前** means *'before [Event]'* (the reverse of English word order!).",
          "Make sure *'before sleeping'* is **睡觉以前**, not *以前睡觉*!",
        ],
        explanation:
          "**睡觉以前，我刷牙。** puts **以前** AFTER the event **睡觉** (*sleeping-before = before sleeping*). **我刷牙以前睡觉** would mean *'Before brushing my teeth, I go to sleep'*!",
      },
      {
        id: "tenses-particles-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bu-vs-mei",
        question:
          "In which word is **不** pronounced with the **2nd tone (*bú*)** instead of the 4th tone (*bù*)?",
        options: [
          "不喝 (not drink)",
          "不去 (not go)",
          "不冷 (not cold)",
          "不吃 (not eat)",
        ],
        answerIndex: 1,
        hints: [
          "**不** shifts from 4th tone (*bù*) to 2nd tone (*bú*) ONLY before another **4th-tone** syllable!",
          "Check the tones of **喝** (*hē*, 1st), **去** (*qù*, 4th), **冷** (*lěng*, 3rd), and **吃** (*chī*, 1st).",
        ],
        explanation:
          "Because **去** (*qù*) is 4th tone, **不去** undergoes tone sandhi to **bú qù**! Before 1st-tone **喝 / 吃** and 3rd-tone **冷**, **不** stays 4th tone (**bù**).",
      },
      {
        id: "tenses-particles-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "completed-action-le",
        question:
          "Which question is the **exact grammatical equivalent** of **你吃午饭了吗？** (*Have you eaten lunch yet?*)",
        options: [
          "你吃午饭了不吗？",
          "你吃午饭了没有吗？",
          "你吃午饭了没有？",
          "你没吃午饭了？",
        ],
        answerIndex: 2,
        hints: [
          "Completed-action questions can end with **…了吗？** OR **…了没有？**.",
          "Never stack **吗** onto the end of **了没有**!",
        ],
        explanation:
          "**你吃午饭了没有？** is the natural affirmative-negative completed-action question matching **你吃午饭了吗？**. Adding **吗** to **了没有** is ungrammatical.",
      },
      {
        id: "tenses-particles-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ongoing-zhengzai",
        question:
          "Mum walks in and asks if you're playing phone games. How do you say *'I'm not playing on my phone right now — I'm looking up vocab!'*?",
        options: [
          "我不正在玩手机呢，我是查生词！",
          "我没玩手机了，我正在查生词了！",
          "我不有玩手机，我在查生词！",
          "我没在玩手机，我在查生词呢！",
        ],
        answerIndex: 3,
        hints: [
          "Negate an ongoing action with **没在 + Verb** (and drop **呢** on the negative clause).",
          "Express the positive ongoing action with **我在查生词呢**!",
        ],
        explanation:
          "**我没在玩手机，我在查生词呢！** negates ongoing present cleanly with **没在** and states the real ongoing action with **在…呢**.",
      },
      {
        id: "tenses-particles-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bu-vs-mei",
        question:
          "How do you say *'Yesterday wasn't cold, and I wasn't tired'*?",
        options: [
          "昨天不冷，我也不累。",
          "昨天没冷，我也没累。",
          "昨天不冷了，我也不累了。",
          "昨天没有冷，我也没有累。",
        ],
        answerIndex: 0,
        hints: [
          "**冷** (*cold*) and **累** (*tired*) are **adjectives**!",
          "Even when talking about **昨天** (*yesterday*), how are adjectives negated in Mandarin?",
        ],
        explanation:
          "**昨天不冷，我也不累。** is right because **adjectives** (**冷**, **累**) describe states rather than bounded events, so they negate with **不** even in the past!",
      },
      {
        id: "tenses-particles-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-markers",
        question:
          "Compare **我想去中国** and **我要去中国**. How do **想** and **要** differ here?",
        options: [
          "**想** is past tense and **要** is future tense.",
          "**想** expresses a polite wish (*would like to go*), whereas **要** expresses a firmer decision or scheduled plan (*am going to / determined to go*).",
          "**想** can only be used with food.",
          "They are opposites.",
        ],
        answerIndex: 1,
        hints: [
          "Think about how polite **我想点一碗面** sounds vs how determined **我明天要去看医生** sounds!",
          "Both point toward a future action, differing in strength of intention.",
        ],
        explanation:
          "Before a verb, **想** (*xiǎng*) means *'would like to'* (wish/desire), while **要** (*yào*) means *'want to / going to'* (stronger intention or scheduled event).",
      },
      {
        id: "tenses-particles-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bu-vs-mei",
        question:
          "Choose the right pair to complete BOTH sentences:\n1. **爷爷 ______ 喝可乐，他只喝绿茶。** (*Grandpa never drinks cola as a habit.*)\n2. **我 ______ 去过伦敦。** (*I have never once been to London in my life.*)",
        options: [
          "从来没 ； 从来不",
          "还没有 ； 从来不",
          "从来不 ； 从来没",
          "不正在 ； 没有了",
        ],
        answerIndex: 2,
        hints: [
          "Habitual *'never'* uses **不** (**从来不**).",
          "Life-experience *'never once'* before **Verb + 过** uses **没** (**从来没**).",
        ],
        explanation:
          "**从来不** expresses a personal habit/rule (**爷爷从来不喝可乐**), while **从来没** pairs with **Verb + 过** for lifetime experience (**我从来没去过伦敦**).",
      },
      {
        id: "tenses-particles-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "completed-action-le",
        question:
          "Look at this **future** sentence: **明天我吃了早饭就去图书馆。** (*Tomorrow, right after I have eaten breakfast, I'll go to the library.*) Why is **了** completely grammatical inside a **明天** (*tomorrow*) sentence?",
        options: [
          "It's a typo — **了** can never appear with **明天**.",
          "Because **早饭** is a noun that always carries **了**.",
          "Because **图书馆** is far away.",
          "Because **了** marks **relative completion** (Action 1 *eating breakfast* finishes BEFORE Action 2 *going to the library* starts), proving **了** is an aspect marker, not past tense!",
        ],
        answerIndex: 3,
        hints: [
          "Look at the sequence of the two tomorrow actions: Action 1 = **吃早饭**, Action 2 = **去图书馆**.",
          "Must Action 1 be *completed* before Action 2 begins?",
        ],
        explanation:
          "Because **了** marks **completion of an action** rather than calendar past tense, **Verb 1 + 了 + Obj + 就 + Verb 2** works in the past, habitual present, AND future (*as soon as V1 is completed, V2 happens*)!",
      },
      {
        id: "tenses-particles-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-markers",
        question:
          "Where can **刚刚** (*just now*, adverb) vs **刚才** (*a moment ago*, time noun) sit in a sentence?",
        options: [
          "**刚刚** is an adverb so it stands AFTER the subject (**哥哥刚刚回家**), whereas **刚才** is a time noun so it can stand either BEFORE or AFTER the subject (**刚才哥哥… / 哥哥刚才…**).",
          "Both **刚刚** and **刚才** must go at the very end of the sentence.",
          "**刚刚** means *tomorrow* and **刚才** means *yesterday*.",
          "Neither can be used with verbs.",
        ],
        answerIndex: 0,
        hints: [
          "Recall how adverbs (**也**, **就**, **先**) behave vs time nouns (**昨天**, **今天**).",
          "Time nouns can precede the subject; adverbs must follow the subject!",
        ],
        explanation:
          "**刚刚** is an adverb pinned between Subject and Verb (**哥哥刚刚回家**), while **刚才** is a time noun that can also lead the sentence (**刚才谁打电话了？**).",
      },
      {
        id: "tenses-particles-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "bu-vs-mei",
        question:
          "Read Xiaoming's diary carefully:\n**上个星期六我本来打算跟朋友去东海岸公园骑自行车，可是早上九点突然下大雨了，所以我们没去成。这个星期六如果天气好，我们一定会去！**\nWhich statement is **TRUE**?",
        options: [
          "Xiaoming cycled at East Coast Park last Saturday despite the rain.",
          "Last Saturday's cycling plan was cancelled because heavy rain started at 9 a.m., and they plan to go this Saturday if the weather is good.",
          "Xiaoming has never ridden a bicycle in his life.",
          "It is raining right now on Sunday evening.",
        ],
        answerIndex: 1,
        hints: [
          "**本来打算…** = *originally planned to…*; **突然下大雨了** = *suddenly started raining heavily* (change-of-state **了**!).",
          "**没去成** = *didn't manage to go*; **这个星期六如果天气好，我们一定会去** = *this Saturday if the weather is good, we'll definitely go*.",
        ],
        explanation:
          "The diary contrasts a thwarted past plan (**上个星期六本来打算…，可是…下大雨了，所以我们没去成**) with a conditional future promise (**这个星期六如果天气好，我们一定会去！**).",
      },
      {
        id: "tenses-particles-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "completed-action-le",
        question:
          "Look at four sentences about **去年** (*last year*). In which sentence is completed-action **了** grammatically **REQUIRED**?",
        options: [
          "去年我常常跟哥哥去游泳池游泳。",
          "去年夏天新加坡的天气非常热。",
          "去年冬天我去哈尔滨滑了一次雪。",
          "去年我是七年级的学生。",
        ],
        answerIndex: 2,
        hints: [
          "Check the 4 Golden 'No-了' Zones: habits (**常常**), **很 / 非常 + Adjective**, and state verbs (**是**).",
          "Which sentence describes a **single bounded completed event** with a specific count (**一次**)?",
        ],
        explanation:
          "**去年冬天我去哈尔滨滑了一次雪。** describes a single bounded past event with a quantity (**一次**), so it needs **Verb + 了** (**滑了一次雪**). A common student trap is thinking **去年** forces **了** onto habits (**常常游泳**), **非常热**, or **是** — all three sit inside the No-**了** Zone!",
      },
      {
        id: "tenses-particles-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "past-experience-guo",
        question:
          "Compare two negative replies about Orchard Road (**乌节路**):\n- Reply 1: **我上个星期没去乌节路。**\n- Reply 2: **我没去过乌节路。**\nHow does keeping **过** change the meaning of Reply 2?",
        options: [
          "Reply 2 means the speaker is on the MRT heading to Orchard Road right now.",
          "Reply 2 means the speaker refuses to visit Orchard Road tomorrow.",
          "Both replies have the exact same meaning, and **过** is merely optional decoration.",
          "Reply 1 denies going on one specific occasion (last week), whereas Reply 2 means the speaker has **never been to Orchard Road at any point in their life**.",
        ],
        answerIndex: 3,
        hints: [
          "Ask whether **我没去乌节路** denies ONE trip or an ENTIRE lifetime of experience.",
          "Remember the crucial contrast: negating **了** drops **了** (**没去**), whereas negating **过** keeps **过** (**没去过**)!",
        ],
        explanation:
          "**我上个星期没去乌节路** only states that a specific trip last week did not occur, whereas keeping **过** in **我没去过乌节路** states *'I have never been to Orchard Road in my life'*. Dropping **过** when intending *'never in my life'* is one of the most frequent IGCSE errors.",
      },
      {
        id: "tenses-particles-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ongoing-zhengzai",
        question:
          "You glance at the classroom doorway and notice the door is standing wide open (nobody is pushing it right now). How does Mandarin describe this continuous resulting state using **着** (*zhe*)?",
        options: [
          "教室的门开着呢。",
          "教室的门正在开了。",
          "教室的门开过呢。",
          "教室的门快要开着了。",
        ],
        answerIndex: 0,
        hints: [
          "Which particle attaches directly after a verb like **开** (*open*), **穿** (*wear*), or **拿** (*hold*) to show a steady continuing state?",
          "Avoid mixing **正在** with **了**, or using life-experience **过** for a current state!",
        ],
        explanation:
          "**教室的门开着呢。** (*Jiàoshì de mén kāi zhe ne.*) uses **Verb + 着** (*zhe*) to describe a continuous resulting state (*the door is standing open*). Learners often mistakenly pick **正在开了**, which both implies active motion and illegally mixes **正在** with **了**.",
      },
      {
        id: "tenses-particles-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-markers",
        question:
          "The class monitor announces: **还有五分钟就要上课了，大家快回教室吧！** If you remove the specific countdown **还有五分钟** (*five minutes left*), which rewrite naturally means *'Class is about to start soon!'*?",
        options: [
          "已经上课了，大家快回教室吧！",
          "昨天就要上课了，大家快回教室吧！",
          "快要上课了，大家快回教室吧！",
          "正在上课了，大家快回教室吧！",
        ],
        answerIndex: 2,
        hints: [
          "With a specific countdown (**还有五分钟**), Mandarin requires **就要…了**.",
          "With NO specific time expression in front, which imminent-future frame replaces **就要…了**?",
        ],
        explanation:
          "**快要上课了，大家快回教室吧！** (*Kuàiyào shàng kè le!*) uses **快要…了** accurately once the specific countdown is removed. Students often confuse **快要…了** (about to begin) with **已经…了** (already started) or wrongly pair **正在** with **了**.",
      },
      {
        id: "tenses-particles-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "bu-vs-mei",
        question:
          "In which pair of expressions does **不** undergo tone sandhi and glide up to the **2nd tone (*bú*)** in **BOTH** words?",
        options: [
          "不吃 ； 不喝",
          "不会 ； 不要",
          "不冷 ； 不是",
          "不忙 ； 不去",
        ],
        answerIndex: 1,
        hints: [
          "**不** shifts from 4th tone (*bù*) to 2nd tone (*bú*) ONLY right before another **4th-tone** syllable.",
          "Check the tone of EVERY second syllable: **吃** (*chī*, 1st), **喝** (*hē*, 1st), **会** (*huì*, 4th), **要** (*yào*, 4th), **冷** (*lěng*, 3rd), **忙** (*máng*, 2nd).",
        ],
        explanation:
          "Both **会** (*huì*) and **要** (*yào*) are 4th-tone syllables, so **不会** (*bú huì*) and **不要** (*búyào*) BOTH shift **不** to 2nd tone **bú**. A common trap is picking **不冷 ； 不是** or **不忙 ； 不去**, where only ONE word triggers sandhi because **冷** (3rd tone) and **忙** (2nd tone) keep **bù** in 4th tone!",
      },
    ],
  },
  {
    id: "tenses-particles-m3",
    title: "Paper 3 — IGCSE 0547 Multi-Timeframe Reading & Grammar",
    questions: [
      {
        id: "tenses-particles-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "completed-action-le",
        question:
          "After playing basketball for an hour under the Singapore sun, how do you say *'I'm thirsty now!'*?",
        options: [
          "我渴过！",
          "我渴正在！",
          "我渴了！",
          "我没渴了！",
        ],
        answerIndex: 2,
        hints: [
          "You weren't thirsty earlier, and NOW you are — which particle marks a **new state**?",
        ],
        explanation:
          "**我渴了！** uses sentence-final **了** to announce a change of state (*I've gotten thirsty!*).",
      },
      {
        id: "tenses-particles-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "future-markers",
        question:
          "The school holidays start in just a few days! With NO specific time word at the start, how do you exclaim *'The holidays are about to start!'*?",
        options: [
          "放假过了！",
          "正在放假过！",
          "以前放假了！",
          "快要放假了！",
        ],
        answerIndex: 3,
        hints: [
          "Which imminent-future frame wraps around **放假** to mean *'about to start holidays soon'*?",
        ],
        explanation:
          "**快要放假了！** (*kuàiyào fàngjià le!*) expresses excitement about an imminent event!",
      },
      {
        id: "tenses-particles-m3-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "past-experience-guo",
        question:
          "Fill in the blank: **这本中文小说我看 ______ 一次，非常有意思！** (*I have read this Chinese novel once — it's super interesting!*)",
        options: ["过", "正在", "打算", "会"],
        answerIndex: 0,
        hints: [
          "Look at **一次** (*once*) — which particle marks having experienced reading the novel before?",
        ],
        explanation:
          "**看过一次** (*have read once before*) pairs life-experience **过** with the frequency count **一次**.",
      },
      {
        id: "tenses-particles-m3-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "bu-vs-mei",
        question:
          "Your friend asks: **你明天去不去游泳？** (*Are you going swimming tomorrow?*) How do you say *'I have homework tomorrow, so I'm not going'*?",
        options: [
          "明天我有作业，所以我没去。",
          "明天我有作业，所以我不去。",
          "明天我有作业，所以我没去了。",
          "明天我有作业，所以我不去了过。",
        ],
        answerIndex: 1,
        hints: [
          "**明天** is in the future! Do future refusals/plans take **不** or **没**?",
        ],
        explanation:
          "**明天我有作业，所以我不去。** uses **不** to negate a future intention/plan (**不去** *bú qù*). **没去** refers to the past!",
      },
      {
        id: "tenses-particles-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "completed-action-le",
        question:
          "Choose the natural Mandarin sentence for *'After school, I go home first'* using **以后**:",
        options: [
          "以后放学，我先回家。",
          "我先回家放学以后。",
          "放学以后，我先回家。",
          "放学了以后过，我回家先。",
        ],
        answerIndex: 2,
        hints: [
          "Just like **以前**, **以后** (*after*) stands AFTER the event phrase (**放学** + **以后**).",
          "Keep Time (**放学以后**) before the verb!",
        ],
        explanation:
          "**放学以后，我先回家。** places **以后** right after **放学** (*school-finishing-after = after school*) and keeps Time at the front.",
      },
      {
        id: "tenses-particles-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ongoing-zhengzai",
        question:
          "It's 7:00 p.m. and your phone rings while your family is eating dinner. Which reply is **most natural**?",
        options: [
          "不好意思，我们吃过晚饭呢！",
          "不好意思，我们打算吃晚饭了过！",
          "不好意思，我们是吃晚饭呢！",
          "不好意思，我们正在吃晚饭呢，一会儿给你回电话！",
        ],
        answerIndex: 3,
        hints: [
          "You are **right in the middle** of dinner at 7:00 p.m.",
          "Use **正在 … 呢**!",
        ],
        explanation:
          "**不好意思，我们正在吃晚饭呢，一会儿给你回电话！** (*Sorry, we're right in the middle of eating dinner — I'll call you back in a moment!*) uses **正在…呢** vividly.",
      },
      {
        id: "tenses-particles-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-markers",
        question:
          "How do you negate a weather prediction: *'Tomorrow it won't rain'*?",
        options: [
          "明天不会下雨。",
          "明天没会下雨。",
          "明天不打算下雨。",
          "明天还没下雨了。",
        ],
        answerIndex: 0,
        hints: [
          "Positive weather prediction is **明天会下雨**.",
          "Is **会** negated with **不** or **没**?",
        ],
        explanation:
          "Modal verb **会** is ALWAYS negated with **不** → **明天不会下雨** (*bú huì xià yǔ*, it won't rain tomorrow).",
      },
      {
        id: "tenses-particles-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "past-experience-guo",
        question:
          "Which sentence correctly asks *'Have you ever tasted Singapore's chilli crab?'* without using **吗**?",
        options: [
          "你尝新加坡的辣椒螃蟹不尝？",
          "你尝过新加坡的辣椒螃蟹没有？",
          "你尝了新加坡的辣椒螃蟹过吗？",
          "你有尝新加坡的辣椒螃蟹不？",
        ],
        answerIndex: 1,
        hints: [
          "Life experience uses **Verb + 过 + Object**.",
          "Without **吗**, finish the experience question with **…没有？**!",
        ],
        explanation:
          "**你尝过新加坡的辣椒螃蟹没有？** uses the standard **Verb + 过 + Object + 没有？** experience-question frame.",
      },
      {
        id: "tenses-particles-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bu-vs-mei",
        question:
          "Spot the sentence with a **grammar error**:",
        options: [
          "我今天早上没喝牛奶。",
          "姐姐以前学过三年法文。",
          "爸爸上个月没去了北京。",
          "我们准备下个月去圣淘沙玩。",
        ],
        answerIndex: 2,
        hints: [
          "Scan for the deadliest combination in Mandarin negation!",
          "Can **没** and completed-action **了** ever coexist on the same verb?",
        ],
        explanation:
          "**爸爸上个月没去了北京。** is ungrammatical because **没** and **了** cannot appear together — it must be **爸爸上个月没去北京。**",
      },
      {
        id: "tenses-particles-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "completed-action-le",
        question:
          "Read: **我已经学了四年中文了。** (*I have already studied Chinese for four years — and still am!*) What does the **double 了** (**学了 … 四年 … 了**) tell the listener?",
        options: [
          "I stopped studying Chinese four years ago.",
          "I will start studying Chinese in four years' time.",
          "I have never studied Chinese.",
          "I have completed four years so far AND am still continuing to study Chinese right now!",
        ],
        answerIndex: 3,
        hints: [
          "Compare **我学了四年中文** (may have finished in the past) with **我学了四年中文了** (two **了**s!).",
          "The sentence-final **了** brings the accumulated duration right up to the **present state**!",
        ],
        explanation:
          "**Verb + 了 + Duration + 了** (**学了四年中文了**) signals that four years have elapsed AND the action is **still continuing right up to now**!",
      },
      {
        id: "tenses-particles-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bu-vs-mei",
        question:
          "In the clinic, the doctor gives polite negative advice: *'Don't drink iced water when you have a cold!'* Which word fills the blank in **感冒了 ______ 喝冰水！**?",
        options: ["别", "没", "没有", "过"],
        answerIndex: 0,
        hints: [
          "Which imperative word means *'Don't!'* (equivalent to **不要**)?",
          "**没 / 没有** cannot form commands!",
        ],
        explanation:
          "**别** (*bié*, don't!) or **不要** forms negative advice/commands (**感冒了别喝冰水！**).",
      },
      {
        id: "tenses-particles-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "past-experience-guo",
        question:
          "Read the chat group poll about Chinese dishes:\n- **美美**: **北京烤鸭和小笼包我都吃过，可是还没尝过火锅。**\n- **大卫**: **我只吃过小笼包，北京烤鸭和火锅我都没吃过。**\nWhich dish have **BOTH** Meimei and David eaten before?",
        options: [
          "北京烤鸭 (Peking roast duck)",
          "小笼包 (soup dumplings)",
          "火锅 (hotpot)",
          "海南鸡饭 (chicken rice)",
        ],
        answerIndex: 1,
        hints: [
          "List Meimei's **吃过** dishes: **北京烤鸭** + **小笼包** (not **火锅**).",
          "List David's **只吃过** (*only eaten*) dish: **小笼包**!",
        ],
        explanation:
          "Meimei has eaten both **北京烤鸭** and **小笼包**, while David says **我只吃过小笼包** (*I've only eaten xiaolongbao*), so **小笼包** is the dish both have tried.",
      },
      {
        id: "tenses-particles-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-markers",
        question:
          "Spot the **ONLY** imminent-future sentence that is grammatically **WRONG**:",
        options: [
          "快要下雨了，快回家吧！",
          "还有十分钟就要下课了！",
          "明天早上八点快要考试了！",
          "地铁快到了！",
        ],
        answerIndex: 2,
        hints: [
          "Check which sentence puts a **specific clock/calendar time** directly before **快要…了**!",
          "Remember: specific time + *about to* MUST use **就要…了**, NEVER **快要…了**!",
        ],
        explanation:
          "**明天早上八点快要考试了！** is ungrammatical because a specific time phrase (**明天早上八点**) cannot precede **快要…了** — it must be **明天早上八点就要考试了！**",
      },
      {
        id: "tenses-particles-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "bu-vs-mei",
        question:
          "Look at **以前我不喜欢吃苦瓜，现在很喜欢吃了！** (*Previously I didn't like eating bitter gourd, and now I really like eating it!*) Why did Clause 1 use **不喜欢** (with **不**) despite **以前** (*in the past*), AND why did Clause 2 end with **了**?",
        options: [
          "Because **苦瓜** is a vegetable.",
          "Because **以前** means *tomorrow*.",
          "Both are exceptions with no rule.",
          "**喜欢** is a mental state verb (negated with **不** even in the past!), and sentence-final **了** in **现在很喜欢吃了** marks the **change of state** from disliking to liking!",
        ],
        answerIndex: 3,
        hints: [
          "First ask: is **喜欢** (*to like*) a bounded physical event or a continuous mental attitude?",
          "Second ask: if you didn't like bitter gourd before and NOW you do, what job is sentence-final **了** performing?",
        ],
        explanation:
          "Mental state verbs like **喜欢**, **是**, and **觉得** always negate with **不** (**以前不喜欢**), and sentence-final **了** in **现在很喜欢吃了** highlights the **new state**!",
      },
      {
        id: "tenses-particles-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ongoing-zhengzai",
        question:
          "Read Linlin's voice transcript at 3:00 p.m. on Sunday:\n**早上我去巴刹买了蔬菜和水果。现在妈妈正在厨房做蛋糕呢，弟弟在客厅画画。晚上外婆要来我们家吃晚饭！**\nMatch the three timeframes in Linlin's message from start to finish:",
        options: [
          "Completed past (**买了**) → Ongoing present (**正在…呢 / 在…**) → Scheduled future (**晚上…要来**)",
          "Future plan → Past experience → Habitual routine",
          "Ongoing present → Completed past → Negative past",
          "Life experience → Imminent future → Past habit",
        ],
        answerIndex: 0,
        hints: [
          "Sentence 1 (**早上…买了…**) = morning completed event.",
          "Sentence 2 (**现在…正在…呢 / 在…**) = 3 p.m. right now; Sentence 3 (**晚上…要来…**) = this evening's scheduled visit!",
        ],
        explanation:
          "Linlin moves chronologically from morning completion (**买了**), to 3 p.m. ongoing actions (**正在做蛋糕呢 / 在客厅画画**), to tonight's scheduled visit (**晚上外婆要来…**).",
      },
      {
        id: "tenses-particles-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "completed-action-le",
        question:
          "Read this short dialogue at the bus stop:\n- **丽丽**: **公共汽车来了没有？**\n- **明华**: **______**\nThe bus is still nowhere in sight. Which reply accurately says *'Not yet — it hasn't arrived yet'*?",
        options: [
          "还没来了。",
          "还没有来呢。",
          "不来了过。",
          "正在没来呢。",
        ],
        answerIndex: 1,
        hints: [
          "The natural answer *'not yet'* uses **还没** or **还没有** right before the verb **来**.",
          "Remember the No-**了** Zone: **还没(有)** NEVER keeps completed-action **了**!",
        ],
        explanation:
          "**还没有来呢。** (*Hái méiyǒu lái ne.*) politely states that the bus has not arrived yet, dropping **了**. A classic student trap is writing **还没来了**, which illegally keeps **了** inside a **没** negation!",
      },
      {
        id: "tenses-particles-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "past-experience-guo",
        question:
          "Your music teacher asks which instruments you tried when you were younger. How do you say *'I learned piano for two years in the past'* using **以前** and **过**?",
        options: [
          "我学以前过两年钢琴。",
          "我以前学两年钢琴过。",
          "我以前正在学过两年钢琴。",
          "我以前学过两年钢琴。",
        ],
        answerIndex: 3,
        hints: [
          "Place the time word **以前** (*previously/in the past*) right after the subject **我** and BEFORE the verb.",
          "Keep **学过** (*Verb + 过*) glued directly together before **两年钢琴**!",
        ],
        explanation:
          "**我以前学过两年钢琴。** (*Wǒ yǐqián xué guo liǎng nián gāngqín.*) keeps Time (**以前**) before **Verb + 过** (**学过**) followed by duration + object (**两年钢琴**). Learners often wrongly separate **学** and **过** (*学两年钢琴过*) or mix ongoing **正在** with past experience **过**.",
      },
      {
        id: "tenses-particles-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ongoing-zhengzai",
        question:
          "Look at how **在** and **正在** work together in this mini-dialogue:\n- A: **哥哥在哪里？**\n- B: **他在体育馆打篮球，正在练习投篮呢！**\nWhat distinct roles do **在** (in **在体育馆**) and **正在** (in **正在练习**) play?",
        options: [
          "Before **体育馆** (a place), **在** is a location preposition (*at/in*), whereas **正在** before **练习** (a verb) marks an ongoing action (*right in the middle of practising*).",
          "Both **在** and **正在** mark past completed actions from yesterday.",
          "**在体育馆** means *'is building a sports hall'*, and **正在练习** means *'already finished practising'*.",
          "**在** before a place is optional and can always be swapped for **过**.",
        ],
        answerIndex: 0,
        hints: [
          "Check what immediately follows each marker: **体育馆** is a **place**, whereas **练习** (*practise*) is an **action verb**!",
          "Recall why Mandarin merges **正在 + 在 + Place** into one **正在 + Place** when both appear in the same clause.",
        ],
        explanation:
          "Before a place (**体育馆**), **在** means *'at/in'*, whereas directly before a verb (**练习**), **正在** locates the speaker right inside an ongoing action (*'right in the middle of practising'*). Students often confuse the two roles and accidentally repeat **正在在体育馆**.",
      },
      {
        id: "tenses-particles-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-markers",
        question:
          "Today (**今天**) is **Wednesday**. Mum says:\n**后天是外公的生日，前天我已经给他买好礼物了！**\nOn which days did Mum finish buying the gift and when is Grandpa's birthday?",
        options: [
          "Bought the gift on Tuesday; birthday is on Thursday.",
          "Bought the gift on Monday; birthday is on Friday.",
          "Bought the gift on Friday; birthday is on Monday.",
          "Bought the gift on Wednesday; birthday is next week.",
        ],
        answerIndex: 1,
        hints: [
          "**前天** (*qiántiān*) = the day **before yesterday** (2 days before Wednesday).",
          "**后天** (*hòutiān*) = the day **after tomorrow** (2 days after Wednesday)!",
        ],
        explanation:
          "Counting from Wednesday (**今天**), **前天** (*the day before yesterday*) is **Monday**, and **后天** (*the day after tomorrow*) is **Friday**. A very common listening trap is shifting by only 1 day (confusing **前天 / 后天** with **昨天 / 明天**, which would give Tuesday and Thursday).",
      },
      {
        id: "tenses-particles-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "bu-vs-mei",
        question:
          "Your friend asks politely: **你明天要去乌节路吗？** (*Are you going to Orchard Road tomorrow?*) Why does the guide warn against answering **我不要去** (*Wǒ búyào qù*) in casual polite conversation?",
        options: [
          "Because **不要** can only negate past actions from yesterday.",
          "Because **去** is an adjective that must be negated with **没** instead of **不**.",
          "Because **不要** sounds like a blunt refusal (*'I refuse / don't want to!'*) or negative command (*'Don't!'*), whereas **我明天不去** or **我明天不想去** sounds natural and polite.",
          "Because **明天** requires **没有去** whenever talking about future trips.",
        ],
        answerIndex: 2,
        hints: [
          "Think about how **不要** is normally used in signs and warnings like **不要喝冰水** (*Don't drink iced water!*).",
          "How does Mandarin naturally negate future intention **要去** without sounding stubborn?",
        ],
        explanation:
          "Negating **要去** with **不要去** sounds like a blunt refusal (*'I refuse to go!'*) or imperative (*'Don't go!'*), so Mandarin speakers answer politely with **我明天不去** (*I'm not going tomorrow*) or **我明天不想去** (*I'd rather not go*). A common learner trap is mechanically sticking **不** directly onto **要**.",
      },
    ],
  },
  {
    id: "tenses-particles-m4",
    title: "MCQ Paper 4 — Completed 了, Life Experience 过 & Time Logic",
    questions: [
      {
        id: "tenses-particles-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "completed-action-le",
        question:
          "How do you translate *'Mum bought three shirts yesterday'* with **了** placed in the exact right position?",
        options: [
          "妈妈昨天买三件了衬衫。",
          "妈妈昨天正在买三件衬衫。",
          "妈妈昨天买了三件衬衫。",
          "妈妈昨天了买三件衬衫。",
        ],
        answerIndex: 2,
        hints: [
          "For a specific completed purchase with a quantity (**三件衬衫**), slot **了** directly AFTER the verb **买** and BEFORE the number **三**.",
        ],
        explanation:
          "**妈妈昨天买了三件衬衫。** (*Māma zuótiān mǎi le sān jiàn chènshān.*) follows **Verb + 了 + Number + Classifier + Noun**. A frequent learner trap is putting **了** before the verb (*了买*) or wedging it between the classifier and noun (*买三件了衬衫*).",
      },
      {
        id: "tenses-particles-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "past-experience-guo",
        question:
          "When **过** attaches directly after a verb as the life-experience particle (as in **我以前去过长城**), how is it pronounced?",
        options: [
          "Neutral tone **guo** — softened from the 4th-tone full verb **guò** (*to cross / pass through*).",
          "1st tone **guō** — high and flat like **锅** (*cooking pot*).",
          "3rd tone **guǒ** — dipping low like **果** (*fruit*).",
          "2nd tone **guó** — rising sharply like **国** (*country*).",
        ],
        answerIndex: 0,
        hints: [
          "Just like **了** (*le*) and **呢** (*ne*), aspect particles right after a verb lose their full tone weight!",
        ],
        explanation:
          "As an aspect particle marking life experience, **过** softens from 4th-tone full verb **guò** (*to pass through*) to neutral tone **guo**. Students often confuse it with 2nd-tone **国** (*guó*) or 3rd-tone **果** (*guǒ*) when reading Pinyin aloud.",
      },
      {
        id: "tenses-particles-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ongoing-zhengzai",
        question:
          "As you step toward the front door, Grandma calls out: **外面下雨呢，带雨伞吧！** What does the sentence-final **呢** signal in this statement?",
        options: [
          "It rained yesterday and the pavement is already dry.",
          "It will probably rain next week according to the weather forecast.",
          "Grandma is asking whether you have ever experienced rain before.",
          "It is actively raining outside right at this moment.",
        ],
        answerIndex: 3,
        hints: [
          "Notice this sentence has no question word — in a statement, sentence-final **呢** adds a vivid *'right now'* camera lens!",
        ],
        explanation:
          "**外面下雨呢** (*Wàimiàn xià yǔ ne*) uses spoken sentence-final **呢** on its own to convey an ongoing situation right now (*'It's raining outside right now — bring an umbrella!'*). A common trap is assuming **呢** only turns sentences into *'And you?'* questions.",
      },
      {
        id: "tenses-particles-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "future-markers",
        question:
          "Today is **Saturday**. Your classmate smiles and says: **后天是妈妈的生日！** On which day of the week is her mum's birthday?",
        options: [
          "Sunday (**明天**)",
          "Monday (**后天**)",
          "Thursday (**前天**)",
          "Friday (**昨天**)",
        ],
        answerIndex: 1,
        hints: [
          "**明天** (*míngtiān*) is tomorrow (Sunday); **后天** (*hòutiān*) is **one day further ahead**!",
        ],
        explanation:
          "**后天** (*hòutiān*) means *'the day after tomorrow'* — counting two days ahead from Saturday lands on **Monday**. Learners frequently confuse **后天** (*day after tomorrow*) with **明天** (*tomorrow*) or mix up **前天** (*two days ago*) and **后天**.",
      },
      {
        id: "tenses-particles-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "bu-vs-mei",
        question:
          "Choose the ONLY grammatically correct way to say *'I don't have any pocket money'* in Mandarin:",
        options: [
          "我没有零花钱。",
          "我不有零花钱。",
          "我没了零花钱。",
          "我没在有零花钱。",
        ],
        answerIndex: 0,
        hints: [
          "Spot the possession verb **有** (*yǒu*, to have) — which negator is 100% loyal to **有**?",
        ],
        explanation:
          "**我没有零花钱。** (*Wǒ méiyǒu línghuāqián.*) is correct because **有** is ALWAYS negated with **没** (**没有**). Writing ***不有*** is one of the most notorious beginner mistakes in Mandarin!",
      },
      {
        id: "tenses-particles-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "completed-action-le",
        question:
          "Choose the **ONLY** sentence below that pairs **已经** (*already*) or **还没** (*not yet*) with **了** accurately:",
        options: [
          "我还没吃晚饭了。",
          "妹妹还没做完作业了。",
          "哥哥已经正在吃晚饭了。",
          "我已经吃晚饭了，你呢？",
        ],
        answerIndex: 3,
        hints: [
          "**已经** (*already*) almost always closes with **了**.",
          "Both **还没** (*not yet*) and **正在** (*right in the middle of*) are strictly FORBIDDEN from pairing with **了**!",
        ],
        explanation:
          "**我已经吃晚饭了，你呢？** (*Wǒ yǐjīng chī wǎnfàn le, nǐ ne?*) pairs **已经** with sentence-final **了** cleanly. Students often mistakenly keep **了** inside **还没…** (*还没吃晚饭了* / *还没做完作业了*) or clash **正在** with **了**.",
      },
      {
        id: "tenses-particles-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "past-experience-guo",
        question:
          "How does a Year 8 student growing up in Singapore say *'I have never once seen snow in my life!'*?",
        options: [
          "我从来不看过下雪！",
          "我从来没看了下雪！",
          "我从来没看过下雪！",
          "我从来没看下雪！",
        ],
        answerIndex: 2,
        hints: [
          "Lifetime *'never once experienced'* uses **从来没**, NOT habitual **从来不**.",
          "Remember the Sticky-**过** Rule: keep **过** attached to **看** (**看过**) in the negative!",
        ],
        explanation:
          "**我从来没看过下雪！** (*Wǒ cónglái méi kàn guo xià xuě!*) pairs **从来没** with **Verb + 过** (keeping **过**!). Tempting student traps include using **从来不** (which marks a personal habit, not life experience), illegally keeping **了** (*没看了*), or dropping **过** (*没看下雪*).",
      },
      {
        id: "tenses-particles-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ongoing-zhengzai",
        question:
          "Choose the clean, error-free Mandarin sentence for *'Grandpa is drinking tea in the living room right now'*:",
        options: [
          "爷爷正在在客厅喝茶呢。",
          "爷爷正在客厅喝茶呢。",
          "爷爷是在客厅喝茶呢。",
          "爷爷正在客厅喝茶了。",
        ],
        answerIndex: 1,
        hints: [
          "When **正在** meets a location (**在客厅**), merge them into ONE **正在 + Place**!",
          "Check that there is NO English *'is'* (**是**) and NO completed **了** at the end.",
        ],
        explanation:
          "**爷爷正在客厅喝茶呢。** (*Yéye zhèngzài kètīng hē chá ne.*) cleanly follows **Subj + 正在 + Place + Verb + Object + 呢**. The distractors illustrate the three classic traps: repeating **正在在**, translating *'is'* as **是**, and mixing **正在** with **了**.",
      },
      {
        id: "tenses-particles-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-markers",
        question:
          "Which Mandarin sentence accurately expresses an uncertain weather forecast: *'There might be strong wind tonight'*?",
        options: [
          "今天晚上打算刮大风。",
          "今天晚上刮过大风呢。",
          "今天晚上快要刮大风了。",
          "今天晚上可能会刮大风。",
        ],
        answerIndex: 3,
        hints: [
          "Weather cannot make personal plans (**打算**), and **刮过** talks about the past.",
          "Also check the **快要…了** rule: can a specific time phrase (**今天晚上**) stand in front of **快要**?",
        ],
        explanation:
          "**今天晚上可能会刮大风。** (*Jīntiān wǎnshang kěnéng huì guā dà fēng.*) combines **可能** (*maybe*) with forecast **会** (*will likely*). A sneaky exam trap is **今天晚上快要刮大风了**, which illegally puts a specific time phrase (**今天晚上**) before **快要…了**!",
      },
      {
        id: "tenses-particles-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bu-vs-mei",
        question:
          "Choose the ONLY grammatically accurate way to say *'Yesterday wasn't Sunday — it was Saturday'*:",
        options: [
          "昨天不是星期天，是星期六。",
          "昨天没是星期天，是星期六。",
          "昨天没有是星期天，是星期六。",
          "昨天不是星期天了，是星期六了。",
        ],
        answerIndex: 0,
        hints: [
          "Check the verb **是** (*to be*) — does **是** EVER negate with **没 / 没有**, even when talking about **昨天**?",
          "Remember No-**了** Zone #3: static statements with **是** take ZERO **了**!",
        ],
        explanation:
          "**昨天不是星期天，是星期六。** (*Zuótiān bú shì Xīngqītiān, shì Xīngqīliù.*) keeps **不是** and zero **了** because **是** is a state verb that always negates with **不** even in the past. Many learners mistakenly pick ***没是*** just because they spot **昨天**.",
      },
      {
        id: "tenses-particles-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "completed-action-le",
        question:
          "Read carefully: **走了两个小时，爷爷累了。** (*After walking for two hours, Grandpa got tired.*) What jobs are the TWO **了** particles performing?",
        options: [
          "Both **了**s mark future intentions planned for tomorrow.",
          "The first **了** marks a daily habit, and the second **了** marks an ongoing motion right now.",
          "The first **了** (**走了两个小时**) marks the completed duration of walking, while the second **了** (**爷爷累了**) announces the resulting change of state (*Grandpa has gotten tired*).",
          "Both **了**s are grammar mistakes because **累** is an adjective that can never appear with **了**.",
        ],
        answerIndex: 2,
        hints: [
          "Look at **走了两个小时** (*Verb + 了 + Duration*) — that is Job 1 of **了**!",
          "Now look at **爷爷累了** (*bare Adj + sentence-final 了*, with NO **很**) — that is Job 2 of **了**!",
        ],
        explanation:
          "The sentence showcases BOTH jobs of **了** side by side: **走了两个小时** marks a completed bounded duration (Job 1), and **爷爷累了** announces the new state *'Grandpa has gotten tired'* (Job 2). Learners often confuse bare **累了** (change of state ✓) with **很累了** (static **很 + Adj** ✗).",
      },
      {
        id: "tenses-particles-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "past-experience-guo",
        question:
          "How do you say *'Our class has watched that Chinese film three times'* with **看过** and **三次** in completely natural Mandarin order?",
        options: [
          "我们班三次看过那部中国电影。",
          "那部中国电影我们班看过三次。",
          "我们班看那部中国电影过三次。",
          "我们班正在看过那部中国电影三次。",
        ],
        answerIndex: 1,
        hints: [
          "Keep **看过** (*Verb + 过*) glued directly together — never split **看** and **过** around the object!",
          "Place the frequency complement **三次** AFTER **看过**, just like **那部电影我看过两次** in the guide.",
        ],
        explanation:
          "**那部中国电影我们班看过三次。** fronts the film as topic and places **三次** directly after **看过**. Common mistakes are placing **三次** before the verb (*三次看过*), splitting **看…过**, or combining ongoing **正在** with past experience **过**.",
      },
      {
        id: "tenses-particles-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ongoing-zhengzai",
        question:
          "Dad phones home to check on your little sister. Which Mandarin sentence accurately says *'She isn't drawing right now — she is listening to music'*?",
        options: [
          "她现在没在画画，她在听音乐呢。",
          "她现在不正在画画呢，她是听音乐。",
          "她现在没画画了，她正在听音乐了。",
          "她现在没有画过画，她在听音乐过。",
        ],
        answerIndex: 0,
        hints: [
          "Negate an ongoing action with **没在 + Verb** (dropping **呢** and NEVER using *不正在*!).",
          "Express the true ongoing action with **在 / 正在 + Verb + 呢** (NO **是** and NO **了**!).",
        ],
        explanation:
          "**她现在没在画画，她在听音乐呢。** (*Tā xiànzài méi zài huàhuà, tā zài tīng yīnyuè ne.*) uses **没在** for the negated ongoing action and **在…呢** for the actual ongoing action. Learners frequently fall into the trap of writing ***不正在*** or tacking **了** onto **正在**.",
      },
      {
        id: "tenses-particles-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-markers",
        question:
          "The headteacher announces a fixed event on the school calendar: **下个星期学校 ______ 开运动会，请大家准备好运动鞋！** Which marker best signals a **scheduled upcoming event**?",
        options: ["过", "已经", "没在", "要"],
        answerIndex: 3,
        hints: [
          "Check the time phrase **下个星期** (*next week*) — this eliminates all past and present markers immediately!",
          "Which single-character future verb marks a **scheduled event or firm intention**?",
        ],
        explanation:
          "**要** (*yào*) signals a scheduled upcoming event (**下个星期学校要开运动会**, *Next week the school is going to hold Sports Day*). Choosing **已经** (*already*), **过** (*past experience*), or **没在** (*not currently*) clashes directly with **下个星期**.",
      },
      {
        id: "tenses-particles-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bu-vs-mei",
        question:
          "Read Meimei's note carefully:\n**我平时不喝奶茶，妈妈很少喝可乐，可是昨天下午太热了，我买了一杯冰绿茶！**\nWhich statement is **100% TRUE** according to the note?",
        options: [
          "Meimei never buys any cold drinks even when the weather is scorching hot.",
          "Meimei drinks bubble tea every single afternoon as a habit.",
          "Meimei habitually avoids bubble tea, yet bought one cup of iced green tea yesterday afternoon because it was very hot.",
          "Meimei didn't buy iced green tea yesterday afternoon.",
        ],
        answerIndex: 2,
        hints: [
          "Decode **平时不喝奶茶** (*usually doesn't drink bubble tea*) and **很少喝可乐** (*rarely drinks cola*).",
          "Check the affirmative completed action after **可是** (*but*): **买了一杯冰绿茶**!",
        ],
        explanation:
          "**我平时不喝奶茶** states a present habit negated with **不**, while **昨天下午…买了一杯冰绿茶** states a completed one-off purchase with **Verb + 了**. Students sometimes skim **不** and misread the whole sentence as meaning she bought nothing yesterday.",
      },
      {
        id: "tenses-particles-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "completed-action-le",
        question:
          "Read: **外面下雨了，我们不能去踢球了！** (*It has started raining outside — we can't go play football now!*) Why does the second clause (**我们不能去踢球了**) end with **了** even though it contains **不** (*not*)?",
        options: [
          "Because **不** and **了** always combine to turn a sentence into past tense.",
          "Because sentence-final **了** marks a **change of state** (*we could go play earlier, and NOW because of the rain we can no longer go!*).",
          "Because **踢球** is a sports verb that must always take **了** at the end.",
          "It is actually ungrammatical — **不** can never appear in the same clause as sentence-final **了**.",
        ],
        answerIndex: 1,
        hints: [
          "Remember: **没** cannot pair with completed-action **了** (*没去了* ✗), but what about **不 + … + sentence-final 了**?",
          "Before the rain started, could they go play football? After the rain started, what changed?",
        ],
        explanation:
          "Sentence-final **了** in **不能去踢球了** announces a **change of state** (*'we can no longer go play now!'*). Students who over-generalise the **没…了** ban often falsely assume **不** can never coexist with sentence-final **了**.",
      },
      {
        id: "tenses-particles-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "past-experience-guo",
        question:
          "Read three classmates' travel notes carefully:\n- **小丽**: **我去过上海两次，去过北京一次，可是还没去过哈尔滨和马来西亚。**\n- **浩宇**: **我去过上海和马来西亚，北京和哈尔滨我都没去过。**\n- **安娜**: **上海、北京和哈尔滨我都去过一次，还没去过马来西亚。**\nWhich destination has been visited by **EXACTLY TWO** of the three classmates?",
        options: [
          "上海 (Shanghai)",
          "哈尔滨 (Harbin)",
          "马来西亚 (Malaysia)",
          "北京 (Beijing)",
        ],
        answerIndex: 3,
        hints: [
          "Tally who says **去过** (visited) vs **还没去过 / 都没去过** (never visited) for each of the four places!",
          "Count carefully: **上海** = Xiaoli, Haoyu, Anna (3); **哈尔滨** = Anna only (1); **马来西亚** = Haoyu only (1). What about **北京**?",
        ],
        explanation:
          "**北京 (Beijing)** has been visited by exactly two classmates — **小丽** (**去过北京一次**) and **安娜** (**都去过一次**), whereas **浩宇** says **北京和哈尔滨我都没去过**. A common reading trap is confusing **两次** (Xiaoli's two trips to Shanghai) with the number of *people* who visited Shanghai (all 3!).",
      },
      {
        id: "tenses-particles-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ongoing-zhengzai",
        question:
          "Spot the **ONLY** ongoing-present sentence below that contains **ZERO** grammar errors:",
        options: [
          "爸爸正在在厨房做午饭呢。",
          "妹妹现在是在房间里画画呢。",
          "妈妈正在客厅看书呢，手里拿着一杯热茶。",
          "哥哥正在操场踢足球了，一会儿才回来。",
        ],
        answerIndex: 2,
        hints: [
          "Eliminate the three classic ongoing traps: doubled **正在在**, English-style **是在**, and contradictory **正在…了**!",
          "Check **正在客厅看书呢** (merged single **在**) + **拿着一杯热茶** (continuous state **着**).",
        ],
        explanation:
          "**妈妈正在客厅看书呢，手里拿着一杯热茶。** cleanly merges **正在 + Place** (**正在客厅**) and pairs ongoing action **看书呢** with continuous posture **拿着**. The distractors trigger the three top IGCSE mistakes: ***正在在厨房***, ***是在房间***, and ***正在…了***.",
      },
      {
        id: "tenses-particles-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-markers",
        question:
          "A classmate spots **快要下雨了！** (*It's about to rain!*) and insists the sentence must be wrong because **了** is 'past tense'. Which explanation corrects their misconception accurately?",
        options: [
          "Sentence-final **了** marks a **change of state**, NOT past tense — so **快要下雨了** literally means *'the new state of raining is just about to arrive!'*.",
          "**快要下雨了** actually means it already rained yesterday, not that rain is coming soon.",
          "**快要** is a past-tense verb that requires completed **了** right after the noun **雨**.",
          "The classmate is right — formal Mandarin drops **了** and writes ***快要下雨*** instead.",
        ],
        answerIndex: 0,
        hints: [
          "Recall the two jobs of **了**: is **了** a calendar past-tense marker, or an aspect / change-of-state particle?",
          "Connect **快要…了** (*about to shift into a new state*) back to **下雨了** (*the new state has arrived*).",
        ],
        explanation:
          "Because sentence-final **了** marks a **change of state** rather than past tense, it belongs inside imminent-future **快要…了** and **就要…了** to signal that a new state is on the verge of arriving. Treating **了** as an English *-ed* stamp is the #1 misconception in Year 8 Mandarin.",
      },
      {
        id: "tenses-particles-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "bu-vs-mei",
        question:
          "Fill in ALL THREE blanks accurately:\n**我今天 ______ 有时间，昨天晚上也 ______ 看那部电影，明天我也 ______ 去看。**\n(*I don't have time today, last night I didn't watch that film either, and tomorrow I won't go watch it either.*)",
        options: [
          "不 ； 没 ； 没",
          "没 ； 没 ； 不",
          "没 ； 不 ； 不",
          "不 ； 不 ； 没",
        ],
        answerIndex: 1,
        hints: [
          "Blank 1 sits directly before **有** (*have*) → always **没** (**没有**)! Blank 2 is **昨天晚上** (*last night*, past action) → **没**!",
          "Blank 3 is **明天** (*tomorrow*, future intention) → **不**!",
        ],
        explanation:
          "**没 ； 没 ； 不** follows the Master Split across all three clauses: **没有时间** (possession **有** always takes **没**), **昨天晚上没看** (past non-occurrence takes **没**), and **明天也不去** (future intention takes **不**). Many learners stumble on Blank 1 (*不有*) or carry **没** into **明天** (*明天没去*).",
      },
    ],
  },
  {
    id: "tenses-particles-m5",
    title: "MCQ Paper 5 — Ongoing Actions, Future Nuances & Negation Mastery",
    questions: [
      {
        id: "tenses-particles-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "completed-action-le",
        question:
          "How do you announce the new situation *'Xiaoming fell ill today, so he didn't come to school'*?",
        options: [
          "小明今天生病过，所以没来了上学。",
          "小明今天生病了，所以没来上学。",
          "小明今天生病正在，所以不来上学。",
          "小明今天很生病了，所以没来了上学。",
        ],
        answerIndex: 1,
        hints: [
          "Falling ill is a **change of state** (**生病了**), and not coming to school today is a negated past event (**没来上学**, NO **了**!).",
        ],
        explanation:
          "**小明今天生病了，所以没来上学。** (*Xiǎomíng jīntiān shēngbìng le, suǒyǐ méi lái shàngxué.*) pairs change-of-state **生病了** with past negation **没来上学** (dropping **了**!). Keeping **了** after **没** (*没来了上学*) is one of the deadliest IGCSE traps.",
      },
      {
        id: "tenses-particles-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "past-experience-guo",
        question:
          "Which verb phrase means *'have tasted / sampled before'* in **你 ______ 新加坡的海南鸡饭吗？**",
        options: ["正在尝", "尝着", "快尝了", "尝过"],
        answerIndex: 3,
        hints: [
          "Combine the verb **尝** (*cháng*, to taste/sample) with the neutral-tone life-experience particle!",
        ],
        explanation:
          "**尝过** (*cháng guo*) means *'have tasted/sampled before'* (**你尝过新加坡的海南鸡饭吗？**). Learners sometimes confuse **尝过** with ongoing **正在尝** (*tasting right now*) or imminent **快尝了** (*about to taste*).",
      },
      {
        id: "tenses-particles-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ongoing-zhengzai",
        question:
          "Why does Mandarin leave out **是** (*is/am/are*) before **正在** when saying *'Mum is cooking dinner right now'* (**妈妈正在做晚饭呢**)?",
        options: [
          "Because **正在** (*precisely located inside the action*) already functions as the ongoing aspect marker directly before the verb — inserting **是** is an English word-for-word translation error.",
          "Because **是** can only appear in sentences ending with the question particle **吗**.",
          "Because **正在** already means *'finished cooking dinner yesterday'*.",
          "Because Mandarin never uses **是** with family members like **妈妈**.",
        ],
        answerIndex: 0,
        hints: [
          "Recall the meaning of **正** (*zhèng*, precisely) + **在** (*zài*, located in): together they already place you *inside* the action!",
        ],
        explanation:
          "**正在** literally locates the subject right inside the middle of the action, so Mandarin never adds **是** in front of it. Translating English *'is cooking'* word-for-word as ***是在做晚饭*** is a classic learner mistake.",
      },
      {
        id: "tenses-particles-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "future-markers",
        question:
          "Choose the natural Mandarin sentence for *'My older cousin graduates from university next year'*:",
        options: [
          "表哥下个年大学毕业。",
          "表哥去年大学毕业。",
          "表哥明年大学毕业。",
          "表哥上个年大学毕业。",
        ],
        answerIndex: 2,
        hints: [
          "Years NEVER take **上个 / 下个** — use the dedicated two-character word for *'next year'*!",
        ],
        explanation:
          "**表哥明年大学毕业。** (*Biǎogē míngnián dàxué bìyè.*) uses **明年** (*next year*) directly before the event. Saying ***下个年*** or ***上个年*** by analogy with **下个星期 / 上个月** is a classic IGCSE error, and **去年** means *last year*.",
      },
      {
        id: "tenses-particles-m5-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "bu-vs-mei",
        question:
          "During a listening test, the teacher gives a polite negative instruction meaning *'Don't talk during class!'* Which sentence is accurate?",
        options: [
          "上课的时候没说话！",
          "上课的时候没有说话！",
          "上课的时候说话过！",
          "上课的时候别说话！",
        ],
        answerIndex: 3,
        hints: [
          "Which negative imperative word (**bié**, equivalent to **不要**) means *'Don't!'*?",
        ],
        explanation:
          "**上课的时候别说话！** (*Shàng kè de shíhou bié shuōhuà!*) uses **别** (*bié*, don't!) to give a negative command. Using **没 / 没有** reports a past fact (*didn't talk*) and can NEVER form commands.",
      },
      {
        id: "tenses-particles-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "completed-action-le",
        question:
          "Look at **前天下午下 ______ 一场大雨。** (*The day before yesterday afternoon there was a heavy downpour.*) Which particle completes this specific quantified event?",
        options: ["着", "了", "呢", "不"],
        answerIndex: 1,
        hints: [
          "Spot the specific past time (**前天下午**) AND the quantified object **一场大雨** (*one heavy downpour*)!",
          "Which aspect particle sits between a verb (**下**) and **Number + Classifier + Noun**?",
        ],
        explanation:
          "**前天下午下了一场大雨。** (*Qiántiān xiàwǔ xià le yì cháng dà yǔ.*) slots completed-action **了** between **下** and **一场大雨**. Choosing **着** or **呢** describes an ongoing present state rather than a completed past downpour.",
      },
      {
        id: "tenses-particles-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "past-experience-guo",
        question:
          "Spot the **ONLY** grammatically **correct** life-experience question asking *'Have you ever been to the Great Wall?'*:",
        options: [
          "你去过长城没有？",
          "你去过长城没有吗？",
          "你去了长城没有过？",
          "你没去过长城吗没有？",
        ],
        answerIndex: 0,
        hints: [
          "An experience question can end with **…过 + Object + 吗？** OR **…过 + Object + 没有？**.",
          "Check the golden exam warning: NEVER stack **吗** at the end of **…没有？**!",
        ],
        explanation:
          "**你去过长城没有？** (*Nǐ qù guo Chángchéng méiyǒu?*) is the exact affirmative-negative equivalent of **你去过长城吗？**. Adding **吗** onto **没有** (*你去过长城没有吗？*) is a well-known IGCSE grammar trap.",
      },
      {
        id: "tenses-particles-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ongoing-zhengzai",
        question:
          "Compare two sentences about Grandpa:\n- Sentence 1: **爷爷戴着一副眼镜。**\n- Sentence 2: **爷爷正在戴眼镜呢。**\nWhat is the exact difference in meaning between them?",
        options: [
          "Sentence 1 means Grandpa lost his glasses; Sentence 2 means he just bought a new pair.",
          "Sentence 1 means Grandpa wore glasses once in his youth; Sentence 2 means he will wear them tomorrow.",
          "Sentence 1 describes a steady continuous state (Grandpa already has glasses on his face), whereas Sentence 2 captures the live physical motion of putting glasses on right now.",
          "Both sentences mean Grandpa is taking his glasses off right now.",
        ],
        answerIndex: 2,
        hints: [
          "Contrast **Verb + 着** (*continuous resulting state*) with **正在 + Verb (+ 呢)** (*active action in motion right now*).",
          "Think about how English uses *'wearing'* vs *'putting on'*!",
        ],
        explanation:
          "**戴着一副眼镜** (*dài zhe yí fù yǎnjìng*) uses **着** for the steady state of having glasses on, whereas **正在戴眼镜呢** uses **正在…呢** for the brief physical motion of placing them onto his nose. Learners often confuse **正在** and **着** because English uses *-ing* for both.",
      },
      {
        id: "tenses-particles-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-markers",
        question:
          "Your friend has caught a fever. Which modal verb accurately completes the advice **生病了 ______ 多喝温水，好好休息** (*When you fall ill, you should drink plenty of warm water and rest well*)?",
        options: ["过", "应该", "刚刚", "已经"],
        answerIndex: 1,
        hints: [
          "We need a modal verb meaning *'should / ought to'* right before **多喝温水**.",
          "Eliminate past/completed words (**过**, **刚刚**, **已经**)!",
        ],
        explanation:
          "**应该** (*yīnggāi*, should / ought to) gives clear future-oriented advice (**生病了应该多喝温水**). Picking **已经** (*already*) or **刚刚** (*just now*) turns advice into a report of what already happened.",
      },
      {
        id: "tenses-particles-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bu-vs-mei",
        question:
          "Your classmate invites you to play badminton tomorrow, but you have piano practice. How do you say *'I don't have free time tomorrow'*?",
        options: [
          "明天我不有空。",
          "明天我没了空。",
          "明天我不会有空过。",
          "明天我没有空。",
        ],
        answerIndex: 3,
        hints: [
          "Even though **明天** (*tomorrow*) is in the future, check the main verb right after the negator: **有** (*to have*)!",
          "Does **有** EVER break its 100% loyalty to **没** (**没有**)?",
        ],
        explanation:
          "**明天我没有空。** (*Míngtiān wǒ méiyǒu kòng.*) is right because **有** is ALWAYS negated as **没有**, even in future sentences! Students who blindly follow *'future = 不'* fall straight into the illegal ***不有空*** trap.",
      },
      {
        id: "tenses-particles-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "completed-action-le",
        question:
          "Read this morning log carefully:\n**我平时七点起床，可是今天早上六点半就起床了，现在已经吃好早饭了！**\nWhy is there NO **了** after the first **起床**, yet there IS **了** after the second **起床**?",
        options: [
          "**平时七点起床** describes an everyday habitual routine (No-**了** Zone), whereas **今天早上六点半就起床了** reports a single completed event this morning.",
          "Because Mandarin forbids using **了** more than once anywhere inside a paragraph.",
          "Because **平时** means *'tomorrow'*, so the opening clause is in the future.",
          "Because **起床** can only take **了** when the time includes **半** (*half past*).",
        ],
        answerIndex: 0,
        hints: [
          "Look at the time clues in front of each **起床**: **平时** (*usually*) vs **今天早上** (*this morning*)!",
          "Which one sits in the No-**了** Zone, and which one crossed a specific finish line today?",
        ],
        explanation:
          "**平时七点起床** is a habitual routine so it takes ZERO **了**, whereas **今天早上六点半就起床了** records one specific completed wake-up this morning. Thinking Mandarin only allows one **了** per sentence is a false myth — the sentence itself ends with a second **了** (**已经吃好早饭了**)!",
      },
      {
        id: "tenses-particles-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "past-experience-guo",
        question:
          "At a family gathering, your aunt asks whether your family has ever tried Peking roast duck. Which reply naturally says *'Our whole family has eaten Peking roast duck before — it's delicious!'*?",
        options: [
          "我们全家都正在吃北京烤鸭，非常香！",
          "我们全家都要吃北京烤鸭了，非常香！",
          "我们全家都没吃北京烤鸭过，非常香！",
          "我们全家都吃过北京烤鸭，非常香！",
        ],
        answerIndex: 3,
        hints: [
          "Having tried a dish at least once in life calls for **Verb + 过** (**吃过**).",
          "Eliminate ongoing **正在吃**, imminent **要…了**, and negative **没…过** (which also misplaces **过** after the object!).",
        ],
        explanation:
          "**我们全家都吃过北京烤鸭，非常香！** (*Wǒmen quán jiā dōu chī guo Běijīng kǎoyā, fēicháng xiāng!*) uses **吃过** directly before the dish to express past food experience. Putting **过** at the very end (*没吃北京烤鸭过*) wrongly splits **过** away from its verb.",
      },
      {
        id: "tenses-particles-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ongoing-zhengzai",
        question:
          "You want to combine **哥哥** (*older brother*), **正在** (*right now*), **体育馆** (*sports hall*), **打篮球** (*play basketball*), and **呢**. Which sentence has the ONLY valid word order?",
        options: [
          "哥哥打篮球正在体育馆呢。",
          "哥哥正在打篮球在体育馆呢。",
          "哥哥正在体育馆打篮球呢。",
          "正在哥哥在体育馆打篮球呢。",
        ],
        answerIndex: 2,
        hints: [
          "Follow Mandarin's Place-before-Action order: **Subject + 正在 + Place + Verb + Object + 呢**.",
          "Never place the location AFTER the verb (*打篮球在体育馆*) and never put **正在** before the subject!",
        ],
        explanation:
          "**哥哥正在体育馆打篮球呢。** (*Gēge zhèngzài tǐyùguǎn dǎ lánqiú ne.*) merges **正在 + Place** right before **打篮球** and closes with **呢**. English speakers often fall into the trap of putting **在体育馆** after **打篮球** (*playing basketball in the sports hall*).",
      },
      {
        id: "tenses-particles-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-markers",
        question:
          "Your friend worries you might be late for tomorrow's 9:00 a.m. meetup. Which Mandarin reply makes a firm promise: *'Don't worry, I will definitely arrive on time tomorrow!'*?",
        options: [
          "别担心，我明天已经准时到了！",
          "别担心，我明天一定会准时到！",
          "别担心，我明天准时到过！",
          "别担心，我明天快要准时到了！",
        ],
        answerIndex: 1,
        hints: [
          "Promises about tomorrow combine **一定** (*yídìng*, definitely) with future **会** (*huì*, will)!",
          "Eliminate past markers (**已经…了**, **过**) and note that **明天** cannot precede **快要…了**.",
        ],
        explanation:
          "**别担心，我明天一定会准时到！** (*Bié dānxīn, wǒ míngtiān yídìng huì zhǔnshí dào!*) pairs **一定** with **会** to make a confident promise. A common trap is picking **明天快要…了**, which breaks the rule against placing a specific time word before **快要**.",
      },
      {
        id: "tenses-particles-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bu-vs-mei",
        question:
          "Fill in the blank accurately for a past personal attitude: **以前我 ______ 喜欢吃鱼，现在非常喜欢！** (*In the past I didn't like eating fish, and now I really like it!*)",
        options: ["不", "没", "没有", "别"],
        answerIndex: 0,
        hints: [
          "Look at the verb **喜欢** (*to like*) — is it a physical completed action or a mental state/attitude?",
          "Even when paired with **以前** (*in the past*), mental/state verbs like **喜欢**, **是**, and **觉得** ALWAYS take which negator?",
        ],
        explanation:
          "**以前我不喜欢吃鱼** uses **不** because mental-state verbs (**喜欢**, **觉得**, **是**) describe attitudes rather than completed events, so they negate with **不** even in the past! Students frequently over-trigger **没 / 没有** simply because they see **以前**.",
      },
      {
        id: "tenses-particles-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "completed-action-le",
        question:
          "Compare two text messages from your friend at the bus stop:\n- Text 1: **我昨天等了二十分钟公共汽车。** (*one 了*)\n- Text 2: **我已经等了二十分钟公共汽车了！** (*two 了s!*)\nWhich message means your friend is **STILL waiting at the bus stop right now**?",
        options: [
          "Text 1, because **昨天** proves the bus has not arrived yet.",
          "Neither text — both mean the friend got onto the bus twenty minutes ago.",
          "Text 2, because the double **了** (**等了二十分钟…了**) with **已经** signals 20 minutes elapsed so far AND still waiting right up to now.",
          "Text 1, because two **了**s in Text 2 cancel each other out into a negative sentence.",
        ],
        answerIndex: 2,
        hints: [
          "Compare **Verb + 了 + Duration** (closed finished past duration) with **Verb + 了 + Duration + 了** (accumulated duration continuing right up to the present moment)!",
          "Notice Text 2 also starts with **已经** (*already*) and has no **昨天**.",
        ],
        explanation:
          "**我已经等了二十分钟公共汽车了！** uses **double 了** (**等了…了**) to show that 20 minutes have passed AND the waiting is still ongoing right now. Learners often wrongly assume two **了**s are a typo or cancel each other out, missing this key IGCSE nuance.",
      },
      {
        id: "tenses-particles-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "past-experience-guo",
        question:
          "Spot the **ONLY** sentence below that uses **过** (*guo*) **INCORRECTLY**:",
        options: [
          "我们下个月打算去过马来西亚旅行。",
          "姐姐以前学过一点儿画画。",
          "你尝过新加坡植物园旁边的鸡饭没有？",
          "那本中文词典我用过两次。",
        ],
        answerIndex: 0,
        hints: [
          "Remember what timeframe **Verb + 过** always describes: a **past life experience** that has already been passed through!",
          "Which sentence tries to stick **过** inside a **future plan** (**下个月打算**)?",
        ],
        explanation:
          "**我们下个月打算去过马来西亚旅行。** is ungrammatical because **过** marks past life experience and cannot sit inside a future **打算** (*plan to*) trip — it must be **我们下个月打算去马来西亚旅行。** Learners sometimes attach **过** blindly to **去** even in future sentences.",
      },
      {
        id: "tenses-particles-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ongoing-zhengzai",
        question:
          "Read Mei's text message sent at 5:30 p.m.:\n**爷爷穿着一件蓝衬衫，正在客厅喝茶呢。哥哥已经做完作业了，现在没在房间看书，他在院子里打羽毛球呢。**\nAccording to the message, what is **Older Brother (哥哥)** doing right at 5:30 p.m.?",
        options: [
          "He is still doing his homework in his room.",
          "He is playing badminton in the yard right now.",
          "He is drinking tea in the living room with Grandpa.",
          "He is reading a book in his bedroom.",
        ],
        answerIndex: 1,
        hints: [
          "Separate **哥哥**'s completed action (**已经做完作业了**), negated ongoing action (**现在没在房间看书**), and true ongoing action (**在…打羽毛球呢**).",
          "Watch out for the distractor about Grandpa (**爷爷**), who is the one drinking tea in the living room!",
        ],
        explanation:
          "**哥哥已经做完作业了** (*already finished homework*), **没在房间看书** (*not reading in his room*), and **他在院子里打羽毛球呢** (*he is playing badminton in the yard right now*). A classic reading trap is missing **没在** before **看书** or mixing up **爷爷** and **哥哥**.",
      },
      {
        id: "tenses-particles-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-markers",
        question:
          "A classmate wrote four time phrases in a Mandarin essay:\n**① 去年冬天   ② 上个星期   ③ 下个月   ④ 下个年暑假**\nWhich phrase contains a **grammar mistake**, and how must it be fixed?",
        options: [
          "① is wrong — it must be **上个年冬天**.",
          "② is wrong — it must be **去星期**.",
          "③ is wrong — it must be **明月**.",
          "④ is wrong — years NEVER take **下个**, so it must be **明年暑假**.",
        ],
        answerIndex: 3,
        hints: [
          "Recall the vertical scroll rule: **weeks** and **months** take **上个 / 下个** (**上个星期**, **下个月**).",
          "Do **years** EVER take **上个 / 下个**, or do they use dedicated **去年 / 明年**?",
        ],
        explanation:
          "**④ 下个年暑假** is wrong because years never take **上个 / 下个** — it must be **明年暑假** (*next year's summer holiday*). Phrases ① (**去年冬天**), ② (**上个星期**), and ③ (**下个月**) are all 100% accurate; learners frequently over-apply **上个 / 下个** to years.",
      },
      {
        id: "tenses-particles-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "bu-vs-mei",
        question:
          "Match these THREE negative Mandarin sentences to their exact English meanings in order:\n1. **我昨天没去公园。**\n2. **我明天不去公园。**\n3. **我从来没去过那个公园。**",
        options: [
          "(1) I have never been to that park; (2) I didn't go yesterday; (3) I won't go tomorrow.",
          "(1) I won't go tomorrow; (2) I have never been to that park; (3) I didn't go yesterday.",
          "(1) I didn't go to the park yesterday; (2) I won't go to the park tomorrow; (3) I have never been to that park in my life.",
          "(1) I'm not going right now; (2) I didn't go yesterday; (3) I have been there twice.",
        ],
        answerIndex: 2,
        hints: [
          "Match each time + negator combo: **昨天 + 没去** (past non-occurrence), **明天 + 不去** (future plan), **从来没 + 去过** (lifetime experience).",
          "Notice how **没去** (1) and **没去过** (3) differ solely through the presence of **过**!",
        ],
        explanation:
          "(1) **昨天没去** = didn't go yesterday (past non-occurrence, no **了**), (2) **明天不去** = won't go tomorrow (future **不**), and (3) **从来没去过** = have never been in my life (**没…过**, keeping **过**). Mixing up **没去** and **没去过** or swapping **不** and **没** across timeframes is a top exam pitfall.",
      },
    ],
  },
  {
    id: "tenses-particles-m6",
    title: "MCQ Paper 6 — IGCSE 0547 Applied Reading, Error Diagnosis & Mastery",
    questions: [
      {
        id: "tenses-particles-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "completed-action-le",
        question:
          "Which sentence accurately reports *'Yesterday was Mum's birthday'* without breaking the No-**了** Zone rule?",
        options: [
          "昨天是了妈妈的生日。",
          "昨天是过妈妈的生日。",
          "昨天正在是妈妈的生日。",
          "昨天是妈妈的生日。",
        ],
        answerIndex: 3,
        hints: [
          "Check No-**了** Zone #3: state verbs like **是**, **有**, **在**, and **喜欢** take ZERO **了**!",
        ],
        explanation:
          "**昨天是妈妈的生日。** (*Zuótiān shì māma de shēngrì.*) needs zero aspect particles because **昨天** already sets the past timeframe and **是** is a state verb inside the No-**了** Zone. Treating **了** as an automatic past-tense ending tempts learners into writing ***是了***.",
      },
      {
        id: "tenses-particles-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "past-experience-guo",
        question:
          "Which time word most naturally partners with **Verb + 过** to mean *'previously / in the past'*?",
        options: ["以后", "以前", "明年", "快要"],
        answerIndex: 1,
        hints: [
          "Contrast *'previously / before'* (**yǐqián**) with *'after / in the future'* (**yǐhòu**)!",
        ],
        explanation:
          "**以前** (*yǐqián*, previously / in the past) naturally pairs with **Verb + 过** (**我以前去过长城**). A frequent trap is reversing **以前** (*before*) and **以后** (*after / later*), which points into the future!",
      },
      {
        id: "tenses-particles-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ongoing-zhengzai",
        question:
          "You text your best friend on Sunday afternoon to ask *'What are you doing right now?'* Which Mandarin question is **most natural**?",
        options: [
          "你现在做过什么吗？",
          "你现在是做什么了？",
          "你现在正在做什么呢？",
          "你现在打算做什么了？",
        ],
        answerIndex: 2,
        hints: [
          "Wrap the question verb phrase **做什么** inside the vivid ongoing frame **正在 … 呢**!",
        ],
        explanation:
          "**你现在正在做什么呢？** (*Nǐ xiànzài zhèngzài zuò shénme ne?*) uses **正在…呢** for an action in progress right now. Translating English *'are doing'* with **是** (*是做什么了*) or misusing **过** asks completely the wrong aspect.",
      },
      {
        id: "tenses-particles-m6-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "future-markers",
        question:
          "How do you say *'After growing up, I would like to become a doctor'* using **以后** and **想**?",
        options: [
          "长大以后，我想当医生。",
          "以后长大，我想当医生。",
          "长大以前，我想当医生。",
          "长大以后，我当过医生。",
        ],
        answerIndex: 0,
        hints: [
          "In Mandarin, *'after [Event]'* puts **以后** directly AFTER the event (**长大以后**), NOT in front!",
        ],
        explanation:
          "**长大以后，我想当医生。** (*Zhǎngdà yǐhòu, wǒ xiǎng dāng yīshēng.*) places **以后** right after **长大** (*growing up*) and uses **想** for a future wish. English word order tempts learners into writing ***以后长大***, while **长大以前** reverses the meaning to *'before growing up'*.",
      },
      {
        id: "tenses-particles-m6-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "bu-vs-mei",
        question:
          "In THREE of these words, **不** glides up to 2nd tone (**bú**) before a 4th-tone syllable. In which word does **不** STAY in its original **4th tone (*bù*)**?",
        options: [
          "不是 (is not)",
          "不想 (would not like to)",
          "不会 (will not / cannot)",
          "不要 (don't / do not want)",
        ],
        answerIndex: 1,
        hints: [
          "Check the tone of each second character: **是** (*shì*, 4th), **想** (*xiǎng*, 3rd), **会** (*huì*, 4th), **要** (*yào*, 4th)!",
        ],
        explanation:
          "Because **想** (*xiǎng*) is a **3rd-tone** syllable, **不想** keeps **不** in its base 4th tone (**bù xiǎng**). Before 4th-tone **是** (*shì*), **会** (*huì*), and **要** (*yào*), **不** shifts to 2nd tone **bú** (**bú shì**, **bú huì**, **búyào**). Learners often over-apply 2nd-tone **bú** to every **不** phrase.",
      },
      {
        id: "tenses-particles-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "completed-action-le",
        question:
          "Read carefully:\n**每天早上出门以前，爸爸喝一杯黑咖啡；今天早上出门以前，他喝了一杯咖啡，还吃了两个鸡蛋。**\nWhy did Clause 1 write **喝** (NO **了**), while Clause 2 wrote **喝了** and **吃了**?",
        options: [
          "Because **咖啡** cannot take **了** unless **鸡蛋** also appears in the sentence.",
          "Because **以前** strictly forbids **了** whenever it appears in the first half of a sentence.",
          "Because **每天早上** describes a repeated daily habit (No-**了** Zone), whereas **今天早上** reports today's specific completed actions with quantities.",
          "Because **还** (*also*) automatically forces every verb after it into future tense.",
        ],
        answerIndex: 2,
        hints: [
          "Compare the time phrases: **每天早上** (*every morning* = habit) vs **今天早上** (*this morning* = single completed day)!",
          "Recall No-**了** Zone #1: habitual routines take ZERO **了**, even when they include quantities like **一杯**!",
        ],
        explanation:
          "**每天早上…喝一杯黑咖啡** is a habitual daily routine, so it sits inside the No-**了** Zone; **今天早上…喝了一杯咖啡，还吃了两个鸡蛋** records today's specific completed events, so it takes **Verb + 了**. Many students mistakenly add **了** whenever they spot a quantity like **一杯**, forgetting the habit rule!",
      },
      {
        id: "tenses-particles-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "past-experience-guo",
        question:
          "A student tries to write *'I have watched that film twice'* and produces **✗ 那部电影我看过二次。** Why is **二次** wrong here, and how must it be corrected?",
        options: [
          "**二次** means *'two hours'*, so it must be replaced with **两天**.",
          "Mandarin never places a frequency count after **看过**, so **二次** must be deleted completely.",
          "You must change it to **第二次** (*the second time*) to report a total count of *'twice'*.",
          "Counting a quantity of two times before the classifier **次** requires **两** (**两次**, *liǎng cì*), whereas **二** only appears in ordinals like **第二次** (*the second time*).",
        ],
        answerIndex: 3,
        hints: [
          "Check the classic exam mistake in the guide: what is the ONLY correct way to say *'twice'* before the classifier **次**?",
          "Contrast **两次** (*twice*, total frequency) with **第二次** (*the second time*, ordinal position).",
        ],
        explanation:
          "Mandarin always uses **两** (**两次**, *liǎng cì*) when counting *'twice'* before measure word **次** — **那部电影我看过两次**. Confusing **两次** (*twice*) with ***二次*** or ordinal **第二次** (*the second time*) is a top IGCSE mistake.",
      },
      {
        id: "tenses-particles-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ongoing-zhengzai",
        question:
          "Your friend missed your call at 8:00 p.m. last night, so today you ask: **昨天晚上八点我给你打电话的时候，你正在做什么呢？** Why is **正在…呢** completely grammatical alongside **昨天晚上** (*last night*)?",
        options: [
          "Because **正在…呢** marks **ongoing aspect** (*in the middle of -ing*), which works for any timeframe — including a specific ongoing moment yesterday evening!",
          "Because **昨天晚上** automatically changes meaning to *'tonight'* whenever **呢** is added.",
          "Because **打电话** always requires **正在** even after the phone call ended.",
          "It is actually an error — **正在** can only appear with **现在**, never with **昨天**.",
        ],
        answerIndex: 0,
        hints: [
          "Remember Mandarin is **aspect-prominent**, not tense-prominent: time words (**昨天晚上八点**) give the *when*, while **正在** gives the *ongoing contour*!",
          "Think about English *'What **were** you **doing** at 8 p.m. last night?'* — ongoing action in the past!",
        ],
        explanation:
          "Just as **了** isn't locked to the past, **正在…呢** isn't locked to *right now*: it marks **ongoing aspect** at whichever time point is specified (**昨天晚上八点…正在做什么呢**, *What were you doing at 8 p.m. last night?*). Learners often falsely assume **正在** is banned with **昨天**.",
      },
      {
        id: "tenses-particles-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-markers",
        question:
          "Compare how **准备** (*zhǔnbèi*) is used in two sentences:\n1. **下个星期就要考试了，我这几天正在准备考试呢。**\n2. **我们准备下个月去圣淘沙露营。**\nWhat does **准备** mean in Sentence 1 versus Sentence 2?",
        options: [
          "In both sentences, **准备** means *'already finished'*.",
          "In Sentence 1 it means *'cancelled'*, and in Sentence 2 it means *'remembered'*.",
          "In Sentence 1 (before noun **考试**) it means *'preparing / getting ready for'*, and in Sentence 2 (before verb phrase **去圣淘沙露营**) it means *'planning / intending to'*.",
          "In Sentence 1 it gives a weather prediction, and in Sentence 2 it marks past life experience.",
        ],
        answerIndex: 2,
        hints: [
          "Look at what follows **准备** in each sentence: a **noun** (**考试**, exam) vs a **future verb phrase** (**下个月去圣淘沙露营**)!",
          "Check the vocab note: **准备** covers both *'get ready for'* and *'plan to'*!",
        ],
        explanation:
          "**准备** (*zhǔnbèi*) means *'to get ready / prepare for'* before a noun (**准备考试**) and *'to plan / intend to'* before a future action (**准备下个月去圣淘沙露营**), working just like **打算**! Students who only memorise one gloss often misread Sentence 2.",
      },
      {
        id: "tenses-particles-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bu-vs-mei",
        question:
          "Choose the ONLY sentence that expresses **BOTH** a lifelong personal habit and an unexperienced travel wish accurately:",
        options: [
          "我从来没喝冰水，也从来不去过北京。",
          "我平时没喝冰水，还没去了北京。",
          "我从来不喝冰水，可是我还没去北京了。",
          "我从来不喝冰水，而且我还没去过北京。",
        ],
        answerIndex: 3,
        hints: [
          "Habitual *'never'* takes **从来不** (NOT *从来没*!).",
          "Unexperienced *'haven't been yet'* takes **还没去过** (KEEP **过**, NO **了**!).",
        ],
        explanation:
          "**我从来不喝冰水，而且我还没去过北京。** cleanly splits habitual **从来不** from lifetime-experience **还没去过** (keeping **过** and dropping **了**). The distractors swap **从来不 / 从来没**, pair **没** with **了** (*还没去了*), or drop **过**.",
      },
      {
        id: "tenses-particles-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "completed-action-le",
        question:
          "Four Year 8 students wrote sentences about yesterday's weather and feelings. Which student's sentence has **ZERO** errors?",
        options: [
          "昨天天气非常热了，所以我很渴了。",
          "昨天天气非常热，所以我喝了三大杯冰水！",
          "昨天我很开心了，因为我去植物园散步了。",
          "昨天天黑了，可是外面很冷了。",
        ],
        answerIndex: 1,
        hints: [
          "Apply No-**了** Zone #2 strictly: **很 / 非常 + Adjective** (**非常热**, **很渴**, **很开心**, **很冷**) MUST NOT take **了**!",
          "Check which sentence keeps **非常热** free of **了** and uses **Verb + 了** only on a quantified completed action (**喝了三大杯冰水**).",
        ],
        explanation:
          "**昨天天气非常热，所以我喝了三大杯冰水！** leaves static **非常热** free of **了** and slots **了** only between **喝** and the quantity **三大杯冰水**. The distractors commit the #1 English-speaker error of adding **了** to **非常热 / 很渴 / 很开心 / 很冷** just because **昨天** is present!",
      },
      {
        id: "tenses-particles-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "past-experience-guo",
        question:
          "Read this short phone call:\n- **李明**: **张阿姨，您好！陈叔叔在家吗？**\n- **张阿姨**: **他不在家，他上个月去了上海出差，下个星期才回来。**\nWhy did Auntie Zhang say **去了上海** instead of **去过上海**?",
        options: [
          "Because Uncle Chen is **still away in Shanghai right now**; **去过上海** would imply the experience is over and he has already returned.",
          "Because **上个月** (*last month*) can never appear in a sentence with **过**.",
          "Because **去过上海** only describes family holidays and can never describe work trips.",
          "Because **去了上海** means he has not left yet and will travel to Shanghai next week.",
        ],
        answerIndex: 0,
        hints: [
          "Look at Auntie Zhang's two clues: **他不在家** (*he isn't home*) and **下个星期才回来** (*won't be back until next week*).",
          "Recall the discovery puzzle comparing **去了北京** vs **去过北京**: which one implies the person has already come back?",
        ],
        explanation:
          "**去了上海** states that Uncle Chen departed for Shanghai and is still there (**下个星期才回来**), whereas **去过上海** marks a closed past life experience (*has been to Shanghai before and returned*). Confusing **去了** and **去过** reverses whether someone is currently away or back home!",
      },
      {
        id: "tenses-particles-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ongoing-zhengzai",
        question:
          "Your older brother insists he is NOT watching TV right now. Which Mandarin negation is **100% grammatically accurate**?",
        options: [
          "我不正在看电视呢！",
          "我没正在看电视了！",
          "我不是在看电视了！",
          "我没在看电视！",
        ],
        answerIndex: 3,
        hints: [
          "Recall the exact formula for negating ongoing actions: **没(在) + Verb** — and **DROP 呢**!",
          "Eliminate illegal combinations like ***不正在*** and anything ending with completed **了**!",
        ],
        explanation:
          "**我没在看电视！** (*Wǒ méi zài kàn diànshì!*) negates an ongoing action cleanly with **没在 + Verb** and drops **呢**. Students often mistakenly attach **不** directly to **正在** (***不正在***) or add **了** at the end.",
      },
      {
        id: "tenses-particles-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-markers",
        question:
          "On a Singapore MRT platform, you hear the Mandarin announcement:\n**列车快到了，请站在黄线后面。**\nWhat does **快到了** tell commuters?",
        options: [
          "The train is **almost arriving** (imminent future using **快…了**, the crisp spoken form of **快要…了**).",
          "The train arrived five minutes ago and has already left the station.",
          "The train is an express train that will pass without stopping.",
          "The train has never arrived at this station before.",
        ],
        answerIndex: 0,
        hints: [
          "Notice there is NO specific clock time before **快到了** — **快…了** is the crisp spoken partner of **快要…了**!",
          "Combine **快…了** (*almost / about to*) with **到** (*dào*, arrive)!",
        ],
        explanation:
          "**列车快到了** (*Lièchē kuài dào le*) uses **快…了** (*about to / almost*) to warn commuters that the train is moments from arriving. Learners who misread **了** as past tense wrongly think the train already arrived and departed!",
      },
      {
        id: "tenses-particles-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bu-vs-mei",
        question:
          "Spot the **ONLY** sentence below that contains a **不 vs 没** negation mistake:",
        options: [
          "明天下午我们没有体育课。",
          "前天我没去图书馆，因为我前天不有空。",
          "昨天天气不冷，我也不觉得累。",
          "我哥哥平时不喝咖啡，只喝绿茶。",
        ],
        answerIndex: 1,
        hints: [
          "Scan every **有**, **冷 / 觉得**, and **平时** against the **不 vs 没** Master Table!",
          "Remember the Iron Law: can **有** (*have*) EVER be preceded by **不**?",
        ],
        explanation:
          "**前天我没去图书馆，因为我前天不有空。** violates the Iron Law that **有** is ALWAYS negated with **没** (**没有空** — ***不有*** never exists in Mandarin!). Meanwhile **明天没有体育课**, **昨天不冷 / 不觉得累**, and **平时不喝咖啡** are all 100% accurate.",
      },
      {
        id: "tenses-particles-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "completed-action-le",
        question:
          "Read carefully: **每个星期六，我吃完了午饭就去图书馆看书。** (*Every Saturday, as soon as I finish eating lunch, I go to the library to read.*) Why is **了** completely grammatical in **吃完了午饭** despite **每个星期六** (*every Saturday*)?",
        options: [
          "Because **图书馆** always forces **了** onto the previous verb.",
          "It is actually a mistake — **每个星期六** forbids **了** even inside **Verb 1 + 了 + 就 + Verb 2** chains.",
          "Because **Verb 1 + 了 + Obj + 就 + Verb 2** marks **relative completion** (lunch finishes BEFORE going to the library), which works in past, future, and repeated routines alike.",
          "Because **午饭** is a past-tense noun that always carries **了**.",
        ],
        answerIndex: 2,
        hints: [
          "Think about the sequence of TWO actions linked by **就**: Action 1 (**吃完午饭**) must finish BEFORE Action 2 (**去图书馆**) begins!",
          "Recall how **明天我吃了早饭就去图书馆** proved that **了** marks *relative completion*, not past tense!",
        ],
        explanation:
          "Inside a two-step **V1 + 了 + Obj + 就 + V2** chain, **了** marks **relative completion** (Action 1 completes before Action 2 triggers), so it works seamlessly in past, future, AND repeated Saturday routines! Confusing this with adding **了** to a single standalone habit (*每个星期六我去图书馆了* ✗) is a classic advanced trap.",
      },
      {
        id: "tenses-particles-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "past-experience-guo",
        question:
          "Read Jiawei's holiday blog post carefully:\n**我以前去过马来西亚三次，吃过那里的鸡饭和沙爹。去年冬天我本来想去哈尔滨看雪，可是生病了，所以没去成。到现在我还没看过下雪，希望今年十二月能去！**\nWhich statement about Jiawei is **TRUE**?",
        options: [
          "Jiawei travelled to Harbin last winter and saw heavy snow for the first time.",
          "Jiawei has visited Malaysia three times before, missed last winter's Harbin trip due to illness, and has still never seen snow.",
          "Jiawei has never visited Malaysia before, so he plans to go there this December.",
          "Jiawei is currently ill in Harbin right now.",
        ],
        answerIndex: 1,
        hints: [
          "Track every particle: **去过马来西亚三次** (3 past trips), **本来想去…可是生病了，所以没去成** (didn't manage to go!), **还没看过下雪** (still never seen snow!).",
          "Watch out for **本来想去** (*originally wanted to go*) — it signals an unfulfilled plan, NOT a completed trip!",
        ],
        explanation:
          "Jiawei has been to Malaysia three times (**去过…三次**), fell ill and missed the Harbin trip (**生病了，所以没去成**), and still has never seen snow (**还没看过下雪**). A common IGCSE reading trap is misreading **本来想去哈尔滨** as meaning he actually went!",
      },
      {
        id: "tenses-particles-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ongoing-zhengzai",
        question:
          "Look at THREE Mandarin sentences built from the single invariant verb **开** (*kāi*, open / drive):\n1. **门开着呢。**\n2. **他正在开门呢。**\n3. **他以前开过这辆车。**\nWhich English trio matches (1), (2), and (3) in exact order?",
        options: [
          "(1) The door is standing open (steady state); (2) He is opening the door right now; (3) He has driven this car before.",
          "(1) He is opening the door right now; (2) The door is standing open; (3) He will drive this car tomorrow.",
          "(1) The door has never been opened; (2) He already closed the door; (3) He is driving this car right now.",
          "(1) He opened the door yesterday; (2) He has opened the door twice; (3) He never drives cars.",
        ],
        answerIndex: 0,
        hints: [
          "Match each particle to its exact aspect: **着** = continuous static state, **正在…呢** = active motion right now, **以前 + 过** = past life experience!",
          "Contrast **门开着呢** (already open, nobody pushing it) with **正在开门呢** (hand actively pushing it open right now).",
        ],
        explanation:
          "The unchanged verb **开** shifts cleanly across three aspects via particles: **开着** (steady open state), **正在开…呢** (active opening motion right now), and **以前开过** (past driving experience). Mixing up **着** (static state) and **正在** (active motion) is a classic Year 8 trap.",
      },
      {
        id: "tenses-particles-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-markers",
        question:
          "Read Kevin's message to his friends outside the cinema:\n**现在是下午两点五十分，三点整电影就要开始了！我们快点儿进电影院吧，看完电影以后，我打算请你们喝奶茶。**\nWhich detail is **TRUE**?",
        options: [
          "The film already started ten minutes ago, and they drank bubble tea before arriving.",
          "Kevin used **就要…了** incorrectly because **三点整** is a specific clock time.",
          "The film is about to start in 10 minutes at 3:00 p.m., and Kevin plans to treat his friends to bubble tea after the film.",
          "They are currently drinking bubble tea inside the cinema at 3:00 p.m.",
        ],
        answerIndex: 2,
        hints: [
          "Calculate the gap between **两点五十分** (2:50 p.m.) and **三点整** (3:00 p.m. sharp) — **三点整…就要开始了** uses **就要…了** accurately after a specific clock time!",
          "Check **看完电影以后** (*after finishing the film*) + **我打算请你们喝奶茶** (*I plan to treat you to bubble tea*).",
        ],
        explanation:
          "At 2:50 p.m., the 3:00 p.m. film is 10 minutes away (**三点整电影就要开始了**, correctly pairing a specific clock time with **就要…了**), and **看完电影以后，我打算请你们喝奶茶** states Kevin's post-film plan. A tempting trap is thinking **就要…了** is wrong with **三点整**, when in fact **快要…了** is the one banned after specific times!",
      },
      {
        id: "tenses-particles-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "bu-vs-mei",
        question:
          "Audit this four-sentence draft diary entry by a Year 8 student:\n> **① 昨天天气很热了，② 所以我没去了东海岸公园。③ 现在我正在房间做作业呢，④ 明天我也没有语文课。**\nWhich sentence(s) contain grammar mistakes?",
        options: [
          "Only sentence ② is wrong; ①, ③, and ④ are completely correct.",
          "Sentences ② and ④ are wrong; ① and ③ are completely correct.",
          "Sentences ③ and ④ are wrong; ① and ② are completely correct.",
          "Sentences ① and ② are wrong (**很热了** misuses **了** on **很 + Adj**, and **没去了** illegally keeps **了** with **没**), whereas ③ and ④ are completely correct.",
        ],
        answerIndex: 3,
        hints: [
          "Inspect each sentence one by one: ① has **很 + 热 + 了** (No-**了** Zone!), ② has **没 + 去 + 了** (deadly **没…了** trap!).",
          "Now verify ③ (**正在房间做作业呢** — merged single **在** ✓) and ④ (**明天也没有语文课** — **有** ALWAYS takes **没有** even for tomorrow ✓)!",
        ],
        explanation:
          "Only sentences ① and ② are ungrammatical (**昨天天气很热** takes no **了**, and **所以我没去东海岸公园** must drop **了**). Sentence ③ correctly merges **正在 + Place**, and sentence ④ obeys the Iron Law that **有** takes **没有** even with **明天** — a classic trap is falsely flagging ④ as wrong because of **明天**!",
      },
    ],
  },
];
