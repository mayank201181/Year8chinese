import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "sentence-patterns-m1",
    title: "Paper 1 — Core STPV, Comparisons & Paired Connectors",
    questions: [
      {
        id: "sentence-patterns-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "stpv-word-order",
        question:
          "Which sentence puts **Subject + Time + Place + Verb (STPV)** in natural Mandarin order for *'I read books in the library at the weekend'*?",
        options: [
          "我周末在图书馆看书。",
          "我看书在图书馆周末。",
          "我在图书馆看书周末。",
          "我周末看书在图书馆。",
        ],
        answerIndex: 0,
        hints: [
          "Mandarin sets the stage (When + Where) BEFORE the action verb (**看书**).",
        ],
        explanation:
          "**我周末在图书馆看书。** follows **S (我) + T (周末) + P (在图书馆) + V (看书)**. Putting **在图书馆** or **周末** after **看书** copies English word order and is ungrammatical in Mandarin.",
      },
      {
        id: "sentence-patterns-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "bi-comparisons",
        question:
          "Choose the grammatically **correct** Mandarin sentence for *'Singapore is hotter than Beijing'*:",
        options: [
          "新加坡比北京很热。",
          "新加坡比北京热。",
          "新加坡很热比北京。",
          "新加坡比北京非常热。",
        ],
        answerIndex: 1,
        hints: [
          "Remember the golden **比** rule: **比** and **很 / 非常** never appear together!",
        ],
        explanation:
          "**新加坡比北京热。** uses **A + 比 + B + Adjective** cleanly. Adding **很** or **非常** (**比北京很热** / **比北京非常热**) is a classic English-speaker mistake because **比** already expresses comparison.",
      },
      {
        id: "sentence-patterns-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cause-contrast",
        question:
          "Fill in the blank: **因为今天下大雨，______ 我们不去东海岸公园。**",
        options: ["但是", "而且", "所以", "或者"],
        answerIndex: 2,
        hints: [
          "Which connector partners with **因为** (*because*) to mean *'therefore / so'*?",
        ],
        explanation:
          "**所以** (*suǒyǐ*, therefore) completes the cause-and-effect pair **因为…，所以…**. **但是** (*but*) pairs with **虽然**, and **而且** (*moreover*) pairs with **不但**.",
      },
      {
        id: "sentence-patterns-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cause-contrast",
        question:
          "Fill in the blank: **______ 汉字很难写，但是很有意思。**",
        options: ["因为", "如果", "不但", "虽然"],
        answerIndex: 3,
        hints: [
          "Look at **但是** (*but*) in the second clause — which concession word opens the pair?",
        ],
        explanation:
          "**虽然** (*suīrán*, although) pairs with **但是** (*dànshì*, but) in **虽然…，但是…**. **因为** pairs with **所以**, **如果** pairs with **就**, and **不但** pairs with **而且**.",
      },
      {
        id: "sentence-patterns-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "addition-simultaneous",
        question:
          "Which connector pair means *'not only … but also …'*?",
        options: [
          "不但…而且…",
          "一边…一边…",
          "因为…所以…",
          "先…再…",
        ],
        answerIndex: 0,
        hints: [
          "Think of upgrading two positive qualities of a dish or restaurant.",
        ],
        explanation:
          "**不但…而且…** (*búdàn … érqiě …*) means *'not only … but also …'*. **一边…一边…** means *'while doing … also doing …'*, and **先…再…** means *'first … then …'*.",
      },
      {
        id: "sentence-patterns-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpv-word-order",
        question:
          "How do you say *'On Saturday afternoon, Xiaoming plays basketball with friends at school'*?",
        options: [
          "小明打篮球跟朋友一起在学校星期六下午。",
          "小明星期六下午跟朋友一起在学校打篮球。",
          "小明跟朋友一起打篮球在学校星期六下午。",
          "小明在学校打篮球跟朋友一起星期六下午。",
        ],
        answerIndex: 1,
        hints: [
          "Keep the main action **打篮球** at the very end!",
          "Order the pre-verbal blocks as **Subject + Time + Companion (跟…一起) + Place (在…) + Verb**.",
        ],
        explanation:
          "**小明星期六下午跟朋友一起在学校打篮球。** places Time (**星期六下午**), Companion (**跟朋友一起**), and Place (**在学校**) all before the action verb **打篮球**, whereas the distractors leave adverbials trailing after the verb.",
      },
      {
        id: "sentence-patterns-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bi-comparisons",
        question:
          "How do you say *'Harbin's winter is much colder than Shanghai's'*?",
        options: [
          "哈尔滨的冬天比上海很冷。",
          "哈尔滨的冬天比上海得多冷。",
          "哈尔滨的冬天比上海冷得多。",
          "哈尔滨的冬天没有上海冷得多。",
        ],
        answerIndex: 2,
        hints: [
          "Never use **很** in a **比** comparison.",
          "Where does **得多** (*much more*) sit relative to the adjective **冷**?",
        ],
        explanation:
          "**哈尔滨的冬天比上海冷得多。** puts the degree gap **得多** immediately AFTER the adjective **冷**. **比上海很冷** illegally uses **很**, and **得多冷** puts **得多** on the wrong side of the adjective.",
      },
      {
        id: "sentence-patterns-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bi-comparisons",
        question:
          "Today is 28°C and yesterday was 33°C. Which sentence accurately describes this using **没有**?",
        options: [
          "昨天没有今天那么热。",
          "今天比昨天热一点儿。",
          "今天跟昨天一样热。",
          "今天没有昨天那么热。",
        ],
        answerIndex: 3,
        hints: [
          "**A 没有 B (那么) 热** means *'A is not as hot as B'*.",
          "Since today (28°C) is cooler than yesterday (33°C), which day goes in slot A?",
        ],
        explanation:
          "**今天没有昨天那么热。** means *'Today is not as hot as yesterday'*, matching 28°C vs 33°C. **昨天没有今天那么热** reverses the two days!",
      },
      {
        id: "sentence-patterns-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cause-contrast",
        question:
          "Choose the grammatically **correct** conditional sentence for *'If it doesn't rain tomorrow, we will go to Sentosa'*:",
        options: [
          "如果明天不下雨，我们就去圣淘沙。",
          "如果明天不下雨，就我们去圣淘沙。",
          "如果明天不下雨，我们去圣淘沙就。",
          "明天如果下不雨，我们就去圣淘沙。",
        ],
        answerIndex: 0,
        hints: [
          "**就** (*jiù*, then) is an adverb, NOT a conjunction.",
          "Like **也** and **都**, **就** must stand AFTER the subject **我们** and BEFORE the verb **去**.",
        ],
        explanation:
          "**如果明天不下雨，我们就去圣淘沙。** correctly places the adverb **就** between the subject **我们** and the verb **去**. **就我们去** wrongly places **就** in front of the subject.",
      },
      {
        id: "sentence-patterns-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "addition-simultaneous",
        question:
          "Which sentence correctly expresses *'My older brother likes listening to music while doing homework'*?",
        options: [
          "哥哥喜欢先听音乐，先做作业。",
          "哥哥喜欢一边听音乐，一边做作业。",
          "哥哥喜欢听音乐和做作业一起。",
          "一边哥哥喜欢听音乐，一边做作业。",
        ],
        answerIndex: 1,
        hints: [
          "Two active actions happening at the exact same moment use **一边 + Verb 1，一边 + Verb 2**.",
          "Check where the subject **哥哥喜欢** sits!",
        ],
        explanation:
          "**哥哥喜欢一边听音乐，一边做作业。** places **一边** directly before each simultaneous verb phrase (**听音乐** and **做作业**). **一边哥哥…** misplaces **一边** before the subject.",
      },
      {
        id: "sentence-patterns-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpv-word-order",
        question:
          "Which sentence correctly says *'Mum takes the MRT to Orchard Road every Saturday'*?",
        options: [
          "妈妈每个星期六去乌节路坐地铁。",
          "妈妈坐地铁每个星期六去乌节路。",
          "妈妈每个星期六坐地铁去乌节路。",
          "妈妈去乌节路每个星期六坐地铁。",
        ],
        answerIndex: 2,
        hints: [
          "Put Time (**每个星期六**) right after the subject **妈妈**.",
          "In Mandarin serial verbs, does transport (**坐地铁**) come BEFORE or AFTER **去乌节路**?",
        ],
        explanation:
          "**妈妈每个星期六坐地铁去乌节路。** puts Time before Transport, and Transport (**坐地铁**) before Destination (**去乌节路**). **去乌节路坐地铁** means going to Orchard Road in order to ride the MRT!",
      },
      {
        id: "sentence-patterns-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "addition-simultaneous",
        question:
          "Spot the sentence where **和** (*hé*) is used **incorrectly**:",
        options: [
          "我喜欢吃草莓和西瓜。",
          "爸爸和妈妈都是新加坡人。",
          "桌子上有一本书和两支笔。",
          "我每天早上七点起床和七点半去上学。",
        ],
        answerIndex: 3,
        hints: [
          "What part of speech is **和** allowed to connect?",
          "**和** connects nouns or pronouns — NEVER two verb clauses!",
        ],
        explanation:
          "**我每天早上七点起床和七点半去上学。** is ungrammatical because **和** cannot link two verb clauses (**起床** and **去上学**). Natural Mandarin says **我每天早上七点起床，七点半去上学** (or uses **先…再…**).",
      },
      {
        id: "sentence-patterns-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combining-clauses",
        question:
          "Choose the right pair of words meaning *'or'* to complete BOTH sentences:\n1. **你想喝奶茶 ______ 绿茶？**\n2. **周末我常常在家看书 ______ 听音乐。**",
        options: [
          "还是 ； 或者",
          "或者 ； 还是",
          "还是 ； 还是",
          "或者 ； 或者",
        ],
        answerIndex: 0,
        hints: [
          "Sentence 1 is a choice **question** (ends with **？**).",
          "Sentence 2 is a calm **statement** (ends with **。**).",
        ],
        explanation:
          "**还是** is used in choice questions (**你想喝奶茶还是绿茶？**), whereas **或者** is used in statements (**看书或者听音乐**).",
      },
      {
        id: "sentence-patterns-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "addition-simultaneous",
        question:
          "Both **姐姐** and **弟弟** speak Mandarin. Which sentence places **不但** in the **grammatically correct** position?",
        options: [
          "姐姐不但会说中文，而且弟弟也会说中文。",
          "不但姐姐会说中文，而且弟弟也会说中文。",
          "姐姐会说不但中文，而且弟弟也会说中文。",
          "姐姐不但会说中文，弟弟而且也会说中文。",
        ],
        answerIndex: 1,
        hints: [
          "Count how many subjects are being compared across the two clauses (**姐姐** vs **弟弟**).",
          "When TWO different subjects are linked, **不但** must stand BEFORE the first subject!",
        ],
        explanation:
          "**不但姐姐会说中文，而且弟弟也会说中文。** is right because the two clauses have DIFFERENT subjects (**姐姐** and **弟弟**), so **不但** must precede **姐姐** (and **而且** precedes **弟弟**).",
      },
      {
        id: "sentence-patterns-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "combining-clauses",
        question:
          "Which complex sentence has **100% natural** Mandarin word order and grammar?",
        options: [
          "虽然这家小贩中心比大餐厅很便宜，鸡饭很好吃。",
          "因为今天比昨天一点儿热，所以就我们去游泳。",
          "虽然这家小贩中心很小，但是鸡饭不但便宜，而且比大餐厅好吃得多。",
          "我星期天去小贩中心跟家人一起和吃了鸡饭。",
        ],
        answerIndex: 2,
        hints: [
          "Check every sentence for the classic traps: **比 + 很**, **一点儿** before Adj, **就** before Subject, and **和** joining verbs!",
          "Test **虽然…，但是…** + **不但…，而且…** + **比…好吃得多**.",
        ],
        explanation:
          "**虽然这家小贩中心很小，但是鸡饭不但便宜，而且比大餐厅好吃得多。** combines **虽然…但是…**, **不但…而且…**, and **比…好吃得多** flawlessly. The other sentences contain **比…很便宜** (and missing **但是**), **一点儿热** + **就我们**, and post-verbal **跟家人一起** + clause-level **和**.",
      },
      {
        id: "sentence-patterns-m1-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpv-word-order",
        question:
          "Which sentence validly **fronts** the time phrase **今天下午** (*this afternoon*) before the subject while keeping the rest of Mandarin STPV order intact for *'This afternoon I take photos with my younger sister at the Botanic Gardens'*?",
        options: [
          "今天下午我拍照跟妹妹一起在植物园。",
          "我跟妹妹一起在植物园拍照今天下午。",
          "今天下午我在植物园拍照跟妹妹一起。",
          "今天下午我跟妹妹一起在植物园拍照。",
        ],
        answerIndex: 3,
        hints: [
          "Time (**今天下午**) may stand before the subject **我** for emphasis, but **Companion** and **Place** must still sit BEFORE the verb!",
          "Keep the main action **拍照** (*pāizhào*, take photos) at the very end.",
        ],
        explanation:
          "**今天下午我跟妹妹一起在植物园拍照。** fronts Time (**今天下午**) naturally while keeping Companion (**跟妹妹一起**) and Place (**在植物园**) before the verb **拍照**. Putting **今天下午**, **在植物园**, or **跟妹妹一起** after **拍照** breaks Mandarin STPV order.",
      },
      {
        id: "sentence-patterns-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bi-comparisons",
        question:
          "How do you say *'Mangoes are a little bit sweeter than strawberries'* using **比**?",
        options: [
          "芒果比草莓甜一点儿。",
          "芒果比草莓一点儿甜。",
          "芒果比草莓有点儿甜。",
          "芒果比草莓很甜一点儿。",
        ],
        answerIndex: 0,
        hints: [
          "Never put **很** or **有点儿** before the adjective inside a **比** sentence.",
          "Attach the small-gap phrase **一点儿** (*yìdiǎnr*) immediately AFTER the adjective **甜** (*tián*).",
        ],
        explanation:
          "**芒果比草莓甜一点儿。** places **一点儿** directly after **甜** with no **很**. Putting **一点儿** or **有点儿** before **甜** (**一点儿甜** / **有点儿甜**), or keeping **很** (**很甜一点儿**), is a classic **比** trap.",
      },
      {
        id: "sentence-patterns-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cause-contrast",
        question:
          "Choose the grammatically **correct** spoken conditional sentence using **要是** (*yàoshi*, if) for *'If you are free on Sunday, we will go to Chinatown together to drink bubble tea'*:",
        options: [
          "要是你星期天有空，就我们一起去牛车水喝奶茶。",
          "要是你星期天有空，所以我们一起去牛车水喝奶茶。",
          "要是你星期天有空，我们就一起去牛车水喝奶茶。",
          "要是你星期天有空，我们一起去喝奶茶在牛车水就。",
        ],
        answerIndex: 2,
        hints: [
          "**要是** is a friendly spoken synonym for **如果** and pairs with the adverb **就** (*jiù*), NOT **所以**.",
          "Park **就** directly AFTER the subject **我们** and BEFORE **一起去…**!",
        ],
        explanation:
          "**要是你星期天有空，我们就一起去牛车水喝奶茶。** pairs **要是** with **就** accurately after the subject **我们**. Placing **就** in front of **我们** (**就我们**) treats an adverb like a conjunction, and pairing **要是** with **所以** mixes condition with cause.",
      },
      {
        id: "sentence-patterns-m1-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "addition-simultaneous",
        question:
          "Only **哥哥** is the subject in *'My older brother can not only swim, but also likes riding a bicycle'*. Which sentence places **不但** and **而且** accurately?",
        options: [
          "不但哥哥会游泳，而且很喜欢骑自行车。",
          "哥哥会游泳和很喜欢骑自行车。",
          "哥哥不但会游泳，但是很喜欢骑自行车。",
          "哥哥不但会游泳，而且很喜欢骑自行车。",
        ],
        answerIndex: 3,
        hints: [
          "Count the subjects: both clauses share ONE subject (**哥哥**).",
          "When there is only ONE shared subject, place the subject BEFORE **不但**, and pair **不但** with **而且**!",
        ],
        explanation:
          "**哥哥不但会游泳，而且很喜欢骑自行车。** puts the single shared subject **哥哥** before **不但** and pairs it with **而且**. Putting **不但** before **哥哥** (**不但哥哥…**) is reserved for sentences with two different subjects, while **但是** signals contrast and **和** cannot join verb clauses.",
      },
      {
        id: "sentence-patterns-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "combining-clauses",
        question:
          "A Year 7 student writes the ungrammatical sentence **✗ 我去东海岸公园骑自行车和在海边吃海鲜。** Which Year 8 upgrade fixes the illegal clause-level **和** and expresses a realistic sequence?",
        options: [
          "我一边在东海岸公园骑自行车，一边在海边吃海鲜。",
          "我先在东海岸公园骑自行车，然后在海边吃海鲜。",
          "先我在东海岸公园骑自行车，再在海边吃海鲜。",
          "我在东海岸公园骑自行车，或者而且在海边吃海鲜。",
        ],
        answerIndex: 1,
        hints: [
          "Can you realistically ride a bicycle AND eat seafood at the exact same instant, or do you do them one after the other?",
          "Check where the adverb **先** (*xiān*) sits relative to the subject **我**!",
        ],
        explanation:
          "**我先在东海岸公园骑自行车，然后在海边吃海鲜。** replaces illegal verb-linking **和** with **Subject + 先…，然后…** for sequential events. **先我…** wrongly puts the adverb **先** before the subject, and **一边…一边…** comically implies eating seafood while actively cycling!",
      },
    ],
  },
  {
    id: "sentence-patterns-m2",
    title: "Paper 2 — Degree Modifiers, Word-Order Traps & Logic",
    questions: [
      {
        id: "sentence-patterns-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "bi-comparisons",
        question:
          "How do you say *'My older brother is as tall as Dad'*?",
        options: [
          "哥哥比爸爸一样高。",
          "哥哥没有爸爸一样高。",
          "哥哥跟爸爸高一样。",
          "哥哥跟爸爸一样高。",
        ],
        answerIndex: 3,
        hints: [
          "Equality uses **A + 跟/和 + B + 一样 + Adjective**.",
        ],
        explanation:
          "**哥哥跟爸爸一样高。** uses the equality pattern **A + 跟 + B + 一样 + 高**. Never mix **比** with **一样**, and always place **一样** BEFORE the adjective **高**.",
      },
      {
        id: "sentence-patterns-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "stpv-word-order",
        question:
          "Where must the time phrase **早上七点** (*7 a.m.*) NOT appear in a Mandarin sentence?",
        options: [
          "At the very end after the verb: *我起床早上七点。*",
          "Right after the subject: *我早上七点起床。*",
          "At the very front before the subject: *早上七点我起床。*",
          "Between **每天** and the verb: *我每天早上七点起床。*",
        ],
        answerIndex: 0,
        hints: [
          "Unlike English, Mandarin never puts point-in-time expressions at the tail end of a clause!",
        ],
        explanation:
          "**我起床早上七点。** is ungrammatical because point-in-time phrases (**早上七点**) must appear before the verb (either before or right after the subject), never at the end.",
      },
      {
        id: "sentence-patterns-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "addition-simultaneous",
        question:
          "Complete the sequence: **放学以后，我 ______ 做作业，______ 玩电脑游戏。** (*After school, I first do homework, then play computer games.*)",
        options: [
          "一边 ； 一边",
          "先 ； 再",
          "不但 ； 而且",
          "因为 ； 所以",
        ],
        answerIndex: 1,
        hints: [
          "Doing homework *first* and playing games *afterwards* is a two-step sequence!",
        ],
        explanation:
          "**先…再…** (*xiān … zài …*, first … then …) expresses sequential order. **一边…一边…** would mean doing homework and playing computer games simultaneously!",
      },
      {
        id: "sentence-patterns-m2-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "stpv-word-order",
        question:
          "How do you say *'I phone Grandma in the evening'* using **给** (*gěi*)?",
        options: [
          "我打电话给奶奶晚上。",
          "我晚上打电话跟奶奶。",
          "我晚上给奶奶打电话。",
          "给奶奶我打电话晚上。",
        ],
        answerIndex: 2,
        hints: [
          "Recipient phrase **给奶奶** (*to Grandma*) goes after Time (**晚上**) and BEFORE the verb (**打电话**).",
        ],
        explanation:
          "**我晚上给奶奶打电话。** follows **Subject (我) + Time (晚上) + Recipient (给奶奶) + Verb (打电话)**.",
      },
      {
        id: "sentence-patterns-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bi-comparisons",
        question:
          "Which word IS grammatically allowed directly **before** the adjective in a **比** sentence (e.g. **今天比昨天 ______ 热**)?",
        options: ["很", "非常", "真", "更"],
        answerIndex: 3,
        hints: [
          "**很**, **非常**, and **真** are absolute intensifiers and clash with **比**.",
          "Which adverb means *'even more'* (implying yesterday was already hot, and today is even hotter)?",
        ],
        explanation:
          "**更** (*gèng*, even more) is a relative degree adverb, so **今天比昨天更热** (*Today is even hotter than yesterday*) is completely natural, whereas **很**, **非常**, and **真** are forbidden with **比**.",
      },
      {
        id: "sentence-patterns-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bi-comparisons",
        question:
          "How do you say *'This jumper is a little bit cheaper than that one'*?",
        options: [
          "这件毛衣比那件便宜一点儿。",
          "这件毛衣比那件一点儿便宜。",
          "这件毛衣比那件有一点儿便宜。",
          "这件毛衣没有那件便宜一点儿。",
        ],
        answerIndex: 0,
        hints: [
          "In a **比** sentence, small-difference **一点儿** goes AFTER the adjective.",
          "Don't confuse **Adj + 一点儿** (comparative) with **有点儿 + Adj** (mild complaint without **比**).",
        ],
        explanation:
          "**这件毛衣比那件便宜一点儿。** places **一点儿** right after **便宜**. Putting **一点儿** or **有一点儿** before **便宜** breaks the **比** frame.",
      },
      {
        id: "sentence-patterns-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpv-word-order",
        question:
          "Which sentence correctly expresses *'My home is very close to the MRT station'*?",
        options: [
          "我家从地铁站很近。",
          "我家离地铁站很近。",
          "我家到地铁站很近从。",
          "离我家地铁站很近从。",
        ],
        answerIndex: 1,
        hints: [
          "**从** (*cóng*) means *'from'* for movement/time (**从家到学校**), NOT static distance!",
          "Which preposition measures distance between Place A and Place B?",
        ],
        explanation:
          "**我家离地铁站很近。** uses **A + 离 + B + 很近 / 很远** for distance. Using **从** instead of **离** (**我家从地铁站很近**) is a classic English translation trap.",
      },
      {
        id: "sentence-patterns-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cause-contrast",
        question:
          "Read: **我想去公园跑步，______ 外面下大雨了，______ 我只好在家做运动。** Choose the best pair of connectors:",
        options: [
          "因为 ； 但是",
          "虽然 ； 而且",
          "可是 ； 所以",
          "如果 ； 就",
        ],
        answerIndex: 2,
        hints: [
          "Clause 1 (*I wanted to jog in the park*) contrasts with Clause 2 (*it started raining heavily outside*).",
          "Clause 2 then causes Clause 3 (*I had no choice but to exercise at home*).",
        ],
        explanation:
          "**可是** (*but*) introduces the unexpected rain blocking the plan, and **所以** (*so/therefore*) introduces the resulting decision to exercise indoors.",
      },
      {
        id: "sentence-patterns-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "addition-simultaneous",
        question:
          "Where must **也** (*yě*, also/too) go to say *'Mum likes drinking green tea; I like drinking green tea too'*?",
        options: [
          "妈妈喜欢喝绿茶，我喜欢喝绿茶也。",
          "妈妈喜欢喝绿茶，也我喜欢喝绿茶。",
          "妈妈喜欢喝绿茶，我喜欢也喝绿茶。",
          "妈妈喜欢喝绿茶，我也喜欢喝绿茶。",
        ],
        answerIndex: 3,
        hints: [
          "Mandarin never puts **也** at the end of a sentence like English *'too'*.",
          "Place **也** right after the subject **我** and before the verb **喜欢**!",
        ],
        explanation:
          "**妈妈喜欢喝绿茶，我也喜欢喝绿茶。** puts the adverb **也** directly between Subject (**我**) and Verb (**喜欢**). **也** can never stand before the subject (**也我**) or at the end (**…也**).",
      },
      {
        id: "sentence-patterns-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpv-word-order",
        question:
          "Look at the four time blocks: **八点** / **早上** / **星期二** / **明天**. What is the ONLY natural Mandarin order from first to last?",
        options: [
          "明天星期二早上八点",
          "八点早上星期二明天",
          "早上八点明天星期二",
          "星期二早上八点明天",
        ],
        answerIndex: 0,
        hints: [
          "Mandarin orders time from **BIGGEST unit to SMALLEST unit**.",
          "Compare Day (**明天星期二**) → Part of Day (**早上**) → Exact Clock Time (**八点**).",
        ],
        explanation:
          "**明天星期二早上八点** zooms smoothly from largest unit to smallest: Day (**明天星期二**) → Morning (**早上**) → Hour (**八点**).",
      },
      {
        id: "sentence-patterns-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cause-contrast",
        question:
          "Which sentence uses **要不然** (*otherwise / or else*) logically and grammatically?",
        options: [
          "因为今天很冷，要不然我穿了毛衣。",
          "你应该早点儿睡觉，要不然明天上课会很累。",
          "虽然西瓜很甜，要不然我很喜欢吃。",
          "要不然你去图书馆，我们就看书。",
        ],
        answerIndex: 1,
        hints: [
          "**要不然** warns what bad result will happen if you DON'T follow the first clause's advice.",
          "Test which sentence gives advice followed by the consequence of ignoring it!",
        ],
        explanation:
          "**你应该早点儿睡觉，要不然明天上课会很累。** (*You should go to bed early, otherwise you'll be tired in class tomorrow*) uses **要不然** naturally after health advice.",
      },
      {
        id: "sentence-patterns-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "addition-simultaneous",
        question:
          "I bought a shirt, and *also* bought a pair of jeans (same subject adding a second item). Which adverb fits best in: **我买了一件衬衫，______ 买了一条牛仔裤。**?",
        options: ["或者", "还是", "还", "一边"],
        answerIndex: 2,
        hints: [
          "Look for the adverb read *hái* meaning *'in addition / also'* when the same person adds another action.",
          "**或者** means *'or'*, and **一边** requires a pair of simultaneous actions.",
        ],
        explanation:
          "**还** (*hái*, in addition / also) is ideal when one subject adds a second action or object (**买了一件衬衫，还买了一条牛仔裤**).",
      },
      {
        id: "sentence-patterns-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "bi-comparisons",
        question:
          "Read the price board at a Singapore fruit stall:\n- **芒果**: $6 / 公斤\n- **苹果**: $4 / 公斤\n- **榴莲**: $18 / 公斤\nWhich statement is **TRUE** according to the prices?",
        options: [
          "苹果比芒果贵一点儿。",
          "榴莲没有芒果那么贵。",
          "芒果跟榴莲一样贵。",
          "榴莲比苹果贵得多，苹果没有芒果那么贵。",
        ],
        answerIndex: 3,
        hints: [
          "Check each comparison carefully against $18 (durian) > $6 (mango) > $4 (apple).",
          "Does **苹果没有芒果那么贵** match $4 vs $6?",
        ],
        explanation:
          "Durian ($18) is much more expensive than apples ($4) (**榴莲比苹果贵得多**), and apples ($4) are not as expensive as mangoes ($6) (**苹果没有芒果那么贵**). All three other statements contradict the price board!",
      },
      {
        id: "sentence-patterns-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "addition-simultaneous",
        question:
          "Why is **✗ 弟弟一边十三岁，一边上八年级** ungrammatical in Mandarin?",
        options: [
          "Because **一边…一边…** can only link two dynamic, active actions performed at the same time — not static facts or states.",
          "Because **一边** must go before **弟弟**.",
          "Because **十三岁** requires **比**.",
          "Because numbers cannot appear inside **一边…一边…**.",
        ],
        answerIndex: 0,
        hints: [
          "Compare *listening to music while jogging* (**一边听音乐，一边跑步**) with *being 13 years old*.",
          "Is *being 13* an active physical/mental action?",
        ],
        explanation:
          "**一边…一边…** connects two simultaneous **dynamic actions** (like **吃饭**, **看电视**, **跑步**, **聊天**). Static states like age or grade (**十三岁**, **上八年级**) are not active actions.",
      },
      {
        id: "sentence-patterns-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "combining-clauses",
        question:
          "A student wants to say: *'Although taking the bus is cheaper than taking a taxi, taking the bus is not as fast as taking the MRT.'* Choose the **flawless** translation:",
        options: [
          "虽然坐公共汽车比坐出租车很便宜，坐公共汽车没有坐地铁那么快。",
          "虽然坐公共汽车比坐出租车便宜，但是没有坐地铁那么快。",
          "因为坐公共汽车比坐出租车便宜，但是没有坐地铁快得多。",
          "虽然坐公共汽车没有坐出租车便宜，但是比坐地铁快。",
        ],
        answerIndex: 1,
        hints: [
          "Verify both connectors (**虽然…，但是…**) are present!",
          "Verify there is NO **很** after **比坐出租车**, and that *'not as fast as MRT'* uses **没有坐地铁那么快**.",
        ],
        explanation:
          "**虽然坐公共汽车比坐出租车便宜，但是没有坐地铁那么快。** keeps both halves of **虽然…但是…**, uses **比** without **很**, and uses **没有…那么快** accurately. The distractors drop **但是** + add **很**, mix **因为** with **但是**, or flip the meaning!",
      },
      {
        id: "sentence-patterns-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpv-word-order",
        question:
          "Choose the right prepositions to complete BOTH sentences:\n1. **体育馆 ______ 我家很远。** (*The sports hall is very far from my home.*)\n2. **我们 ______ 下午两点 ______ 四点打羽毛球。** (*We play badminton from 2 p.m. to 4 p.m.*)",
        options: [
          "从 ； 离…到",
          "在 ； 从…离",
          "离 ； 从…到",
          "到 ； 从…离",
        ],
        answerIndex: 2,
        hints: [
          "Static distance between Place A and Place B (*far from / close to*) uses **离** (*lí*), NOT **从** (*cóng*).",
          "A time span (*from … to …*) uses the pair **从…到…** (*cóng … dào …*).",
        ],
        explanation:
          "**离** measures static distance (**体育馆离我家很远**), whereas **从…到…** marks a starting and ending time (**从下午两点到四点**). Swapping **从** into Sentence 1 (**体育馆从我家很远**) is a classic English-translation mistake.",
      },
      {
        id: "sentence-patterns-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bi-comparisons",
        question:
          "At a Singapore hawker centre, Stall A sells chicken rice for **$4.50** and Stall B sells it for **$4.60**. Which Mandarin sentence describes their prices most accurately?",
        options: [
          "这两家摊位的鸡饭价钱比差不多贵。",
          "摊位 A 的鸡饭比摊位 B 贵得多。",
          "摊位 B 的鸡饭没有摊位 A 那么贵得多。",
          "这两家摊位的鸡饭价钱差不多。",
        ],
        answerIndex: 3,
        hints: [
          "$4.50 and $4.60 are almost the same — only 10 cents apart!",
          "Which adjective literally means *'difference not much'* (**almost the same / roughly equal**)?",
        ],
        explanation:
          "**这两家摊位的鸡饭价钱差不多。** uses **差不多** (*chàbuduō*, almost the same) accurately for $4.50 vs $4.60. **贵得多** (*much more expensive*) contradicts the tiny 10-cent gap, and **比差不多贵** wrongly mixes **比** with **差不多**.",
      },
      {
        id: "sentence-patterns-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cause-contrast",
        question:
          "Why does the sentence **✗ 虽然牛车水很热闹，我不太喜欢去。** lose grammar marks in Mandarin?",
        options: [
          "Because Mandarin requires a paired contrast connector (**但是** or **可是**) in the second clause after **虽然**.",
          "Because **虽然** can only be placed at the end of a sentence.",
          "Because **很热闹** cannot appear inside a **虽然** clause.",
          "Because **虽然** must always be paired with **所以** in Clause 2.",
        ],
        answerIndex: 0,
        hints: [
          "Think of how English forbids *'Although …, but …'*, whereas Mandarin works the opposite way!",
          "What closing bookend is missing before **我不太喜欢去**?",
        ],
        explanation:
          "A lone **虽然** (*suīrán*) sounds unfinished in Mandarin: you must keep the closing bookend **但是** or **可是** (**虽然牛车水很热闹，但是我不太喜欢去。**). Pairing **虽然** with **所以** mixes concession with cause-and-effect.",
      },
      {
        id: "sentence-patterns-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "addition-simultaneous",
        question:
          "Choose the **100% grammatical** 3-step sequence for *'On Sunday we first went to the Botanic Gardens, after that ate laksa at a hawker centre, and finally took the MRT home'*:",
        options: [
          "星期天先我们去了植物园，然后在小贩中心吃叻沙，最后坐地铁回家了。",
          "星期天我们先去了植物园，然后吃叻沙在小贩中心，最后坐地铁回家了。",
          "星期天我们先去了植物园，然后在小贩中心吃叻沙，最后坐地铁回家了。",
          "星期天我们先去了植物园，然后在小贩中心吃叻沙，最后回家坐地铁了。",
        ],
        answerIndex: 2,
        hints: [
          "Check three rules at once: (1) **先** after Subject (**我们先**), (2) **在小贩中心** BEFORE **吃叻沙**, and (3) **坐地铁** BEFORE **回家**!",
          "Eliminate any option that puts **先** before **我们**, leaves a place after the verb, or reverses **坐地铁回家**.",
        ],
        explanation:
          "**星期天我们先去了植物园，然后在小贩中心吃叻沙，最后坐地铁回家了。** puts Subject before **先**, Place before **吃叻沙**, and Transport (**坐地铁**) before destination (**回家**). The distractors break those rules with **先我们**, **吃叻沙在小贩中心**, or **回家坐地铁**.",
      },
      {
        id: "sentence-patterns-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "combining-clauses",
        question:
          "Compare three ways to travel to Changi Airport:\n- **坐出租车**：25 分钟，**$28**\n- **坐地铁**：45 分钟，**$2.50**\n- **坐公共汽车**：70 分钟，**$2.00**\nWhich Mandarin sentence is BOTH **factually true** and **100% grammatical**?",
        options: [
          "虽然坐出租车比坐地铁很快，但是坐地铁比坐出租车便宜得多。",
          "虽然坐出租车比坐地铁快得多，但是坐地铁比坐出租车便宜得多。",
          "因为坐公共汽车比坐地铁快一点儿，所以坐公共汽车最方便。",
          "坐出租车没有坐公共汽车那么贵，而且跟坐地铁一样快。",
        ],
        answerIndex: 1,
        hints: [
          "First check the numbers: Taxi (25 min, $28) is much faster than MRT (45 min, $2.50), while MRT is much cheaper than Taxi!",
          "Now scan for the **比 + 很** trap (**比坐地铁很快**)!",
        ],
        explanation:
          "**虽然坐出租车比坐地铁快得多，但是坐地铁比坐出租车便宜得多。** accurately reflects 25 min vs 45 min and $2.50 vs $28 with **虽然…但是…** and **比…得多** (no **很**). **比坐地铁很快** falls into the forbidden **比 + 很** trap, while the other two contradict the timetable.",
      },
    ],
  },
  {
    id: "sentence-patterns-m3",
    title: "Paper 3 — IGCSE 0547 Exam Contexts & Reading Logic",
    questions: [
      {
        id: "sentence-patterns-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "stpv-word-order",
        question:
          "Complete the sentence in STPV order: **爷爷和奶奶每天晚饭以后 ______ 散步。** (*Grandpa and Grandma take a walk in the park after dinner every day.*)",
        options: [
          "去在公园",
          "散步在公园",
          "在公园",
          "公园在",
        ],
        answerIndex: 2,
        hints: [
          "What location block goes right before the verb **散步**?",
        ],
        explanation:
          "**在公园** (*in the park*) sits between Time (**每天晚饭以后**) and Verb (**散步**): **爷爷和奶奶每天晚饭以后在公园散步。**",
      },
      {
        id: "sentence-patterns-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "bi-comparisons",
        question:
          "How do you say *'Singapore's winter is different from Beijing's winter'*?",
        options: [
          "新加坡的冬天比北京的冬天不一样。",
          "新加坡的冬天没有北京的冬天不一样。",
          "新加坡的冬天跟北京的冬天一样不。",
          "新加坡的冬天跟北京的冬天不一样。",
        ],
        answerIndex: 3,
        hints: [
          "Use **A + 跟 + B + 不一样** for *'A is different from B'*.",
        ],
        explanation:
          "**新加坡的冬天跟北京的冬天不一样。** uses **A + 跟 + B + 不一样**. Never pair **比** with **不一样**!",
      },
      {
        id: "sentence-patterns-m3-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cause-contrast",
        question:
          "Which question word asks *'why'*, normally answered with **因为…**?",
        options: ["为什么", "怎么样", "多少钱", "什么时候"],
        answerIndex: 0,
        hints: [
          "**为** (*for*) + **什么** (*what*) = *for what reason / why*.",
        ],
        explanation:
          "**为什么** (*wèishénme*) means *'why'*. **怎么样** asks *'how is it'*, **多少钱** asks *'how much money'*, and **什么时候** asks *'when'*.",
      },
      {
        id: "sentence-patterns-m3-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "addition-simultaneous",
        question:
          "Choose the natural Mandarin sentence for *'Please wash your hands first, then eat dinner'*:",
        options: [
          "请洗手先，吃晚饭再。",
          "请先洗手，再吃晚饭。",
          "请一边洗手，一边吃晚饭。",
          "请洗手和吃晚饭。",
        ],
        answerIndex: 1,
        hints: [
          "**先** and **再** always stand directly BEFORE their verbs!",
        ],
        explanation:
          "**请先洗手，再吃晚饭。** places **先** before **洗手** and **再** before **吃晚饭**. **一边洗手，一边吃晚饭** would mean washing hands and eating dinner at the exact same moment!",
      },
      {
        id: "sentence-patterns-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpv-word-order",
        question:
          "Unscramble: **吃午饭 / 中午 / 跟同事一起 / 爸爸 / 在小贩中心**",
        options: [
          "爸爸吃午饭在小贩中心跟同事一起中午。",
          "爸爸在小贩中心吃午饭中午跟同事一起。",
          "爸爸中午跟同事一起在小贩中心吃午饭。",
          "跟同事一起吃午饭爸爸中午在小贩中心。",
        ],
        answerIndex: 2,
        hints: [
          "Follow **S (爸爸) + T (中午) + With (跟同事一起) + P (在小贩中心) + V (吃午饭)**.",
          "Check that **吃午饭** comes at the very end!",
        ],
        explanation:
          "**爸爸中午跟同事一起在小贩中心吃午饭。** lines up Subject → Time → Companion → Place → Verb-Object cleanly.",
      },
      {
        id: "sentence-patterns-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cause-contrast",
        question:
          "Read: **这道四川菜很好吃，______ 对我来说有一点儿太辣了。** Which mild-contrast connector fits best?",
        options: ["所以", "而且", "因为", "不过"],
        answerIndex: 3,
        hints: [
          "Clause 1 praises the dish (*delicious*), while Clause 2 adds a polite reservation (*a little too spicy for me*).",
          "Which connector means *'however / though'*?",
        ],
        explanation:
          "**不过** (*búguò*, however / only) adds a gentle qualification after a compliment. **所以** (*therefore*), **而且** (*moreover*), and **因为** (*because*) do not express contrast.",
      },
      {
        id: "sentence-patterns-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bi-comparisons",
        question:
          "Which sentence is **WRONG** when comparing two school subjects?",
        options: [
          "数学课比历史课难得多。",
          "中文课跟英文课一样有意思。",
          "科学课没有艺术课那么容易。",
          "地理课比音乐课非常难。",
        ],
        answerIndex: 3,
        hints: [
          "Check all four options for the forbidden intensifier inside a **比** clause!",
          "Can **非常** stand before **难** when **比** is used?",
        ],
        explanation:
          "**地理课比音乐课非常难。** is ungrammatical because **非常** (like **很**) cannot modify the adjective in a **比** comparison — it should be **地理课比音乐课难得多**.",
      },
      {
        id: "sentence-patterns-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "addition-simultaneous",
        question:
          "Complete this restaurant review: **牛车水那家餐厅 ______ 环境很干净，______ 服务员非常热情。**",
        options: [
          "不但 ； 而且",
          "虽然 ； 但是",
          "因为 ； 所以",
          "如果 ； 就",
        ],
        answerIndex: 0,
        hints: [
          "Both clauses are positive compliments (*clean environment* + *enthusiastic staff*).",
          "Which pair stacks two positive points together?",
        ],
        explanation:
          "**不但…而且…** (*not only … but also …*) stacks two positive qualities in a review. **虽然…但是…** requires opposing ideas (one positive, one negative).",
      },
      {
        id: "sentence-patterns-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combining-clauses",
        question:
          "Why is **✗ 你星期六想去看电影还是去游泳吗？** ungrammatical?",
        options: [
          "Because **还是** cannot connect verb phrases.",
          "Because **还是** ALREADY forms an A-or-B choice question, so adding **吗** at the end turns a choice question into a broken yes/no question!",
          "Because **星期六** must go at the end of the sentence.",
          "Because **想** cannot be used in questions.",
        ],
        answerIndex: 1,
        hints: [
          "**吗** asks a yes/no question; **还是** asks a *which one: A or B?* choice question.",
          "Can you answer *'Do you want to watch a film or go swimming?'* with *'Yes'*?",
        ],
        explanation:
          "A **还是** question (**你星期六想去看电影还是去游泳？**) already asks the listener to choose between A and B. Tacking **吗** onto the end is redundant and ungrammatical!",
      },
      {
        id: "sentence-patterns-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpv-word-order",
        question:
          "How do you say *'We have lessons from 8:00 a.m. to 3:30 p.m. at school'*?",
        options: [
          "我们上课在学校从早上八点到下午三点半。",
          "我们从早上八点上课在学校到下午三点半。",
          "我们从早上八点到下午三点半在学校上课。",
          "在学校上课我们从早上八点到下午三点半。",
        ],
        answerIndex: 2,
        hints: [
          "Treat **从早上八点到下午三点半** as the **Time** block and **在学校** as the **Place** block.",
          "Put **S + Time (从…到…) + Place (在学校) + Verb (上课)**!",
        ],
        explanation:
          "**我们从早上八点到下午三点半在学校上课。** keeps **从…到…** (Time) + **在学校** (Place) neatly in front of the verb **上课**.",
      },
      {
        id: "sentence-patterns-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cause-contrast",
        question:
          "Read Mei Mei's message: **虽然今天我有钢琴课，有点儿忙，但是下午五点以后就有空了。如果你也想去乌节路，我们就五点半在地铁站见面吧！** When can Mei Mei meet?",
        options: [
          "Before 5:00 p.m. at school",
          "She cannot meet at all today because of her piano lesson",
          "At 5:00 p.m. inside the cinema",
          "At 5:30 p.m. at the MRT station (if her friend also wants to go)",
        ],
        answerIndex: 3,
        hints: [
          "Trace **虽然…但是…** first: she has piano class, *but* after 5 p.m. she is free!",
          "Then read **如果…，我们就五点半在地铁站见面吧**.",
        ],
        explanation:
          "**虽然…但是…** shows that despite her piano lesson, she is free after 5 p.m., and **我们就五点半在地铁站见面吧** proposes meeting at 5:30 p.m. at the MRT station.",
      },
      {
        id: "sentence-patterns-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "bi-comparisons",
        question:
          "Suppose **小明** is 165 cm tall and **大卫** is ALSO 165 cm tall. Which Mandarin sentence is **logically TRUE**?",
        options: [
          "小明不比大卫高。",
          "小明没有大卫高。",
          "小明比大卫高一点儿。",
          "小明跟大卫不一样高。",
        ],
        answerIndex: 0,
        hints: [
          "At 165 cm vs 165 cm, **小明跟大卫一样高** (*equally tall*).",
          "**没有大卫高** strictly means *shorter than David* (< 165 cm), whereas **不比大卫高** literally means *not taller than David* (≤ 165 cm)!",
        ],
        explanation:
          "**小明不比大卫高** literally denies that Xiaoming is taller (so ≤ 165 cm, which is TRUE when they are both 165 cm!), whereas **小明没有大卫高** means Xiaoming is strictly shorter than David.",
      },
      {
        id: "sentence-patterns-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "combining-clauses",
        question:
          "Read: **星期六早上，我先在家复习一个小时中文，然后再跟朋友一起坐公共汽车去体育馆打羽毛球。** What is the exact chronological order of actions?",
        options: [
          "Take the bus → play badminton → revise Chinese at home",
          "Revise Chinese at home first → take the bus with friends → play badminton at the sports hall",
          "Revise Chinese on the bus while going to play badminton",
          "Play badminton at home first → go to the library by bus",
        ],
        answerIndex: 1,
        hints: [
          "Split at **先…，然后再…** (*first …, and after that …*).",
          "Inside the second clause, check the serial verbs **坐公共汽车** → **去体育馆** → **打羽毛球**.",
        ],
        explanation:
          "**先在家复习…** happens first at home; **然后再跟朋友一起坐公共汽车去体育馆打羽毛球** happens next (take bus with friends → go to sports hall → play badminton).",
      },
      {
        id: "sentence-patterns-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "combining-clauses",
        question:
          "Identify the **ONLY** sentence below with zero grammar errors:",
        options: [
          "因为昨天我发烧了，我看医生去医院。",
          "弟弟喜欢一边吃早饭，一边先看电视。",
          "如果你每天多吃蔬菜和水果，身体就会更健康。",
          "不但我喜欢夏天，而且喜欢游泳。",
        ],
        answerIndex: 2,
        hints: [
          "Check subject placement in **不但** (1 subject vs 2 subjects!), serial verbs (**去医院看医生**), and adverb placement in **如果…，身体就会…**.",
          "Remember **和** CAN join two nouns (**蔬菜和水果**)!",
        ],
        explanation:
          "**如果你每天多吃蔬菜和水果，身体就会更健康。** uses noun-level **和**, **如果…，Subject (身体) + 就 + 会…**, and relative **更** cleanly. The others say **看医生去医院** (backwards serial verbs), clash **一边** with **先**, or put **不但** before **我** when there is only one subject!",
      },
      {
        id: "sentence-patterns-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "combining-clauses",
        question:
          "Read this mini-review:\n**很多人觉得大餐厅一定比小贩中心好，可是我不这么觉得。小贩中心的菜不但跟大餐厅一样好吃，而且价钱便宜得多！**\nWhat is the writer's main opinion?",
        options: [
          "Big restaurants are both tastier and cheaper than hawker centres.",
          "Hawker-centre food isn't as tasty as big restaurants, though it is cheaper.",
          "Hawker centres and big restaurants charge roughly the same prices.",
          "Hawker-centre food is just as delicious as big-restaurant food, and much cheaper too!",
        ],
        answerIndex: 3,
        hints: [
          "**可是我不这么觉得** (*yet I don't think so*) rejects the idea that big restaurants are necessarily better.",
          "Decode **不但跟大餐厅一样好吃** (*not only as tasty as big restaurants*) + **而且价钱便宜得多** (*but also much cheaper in price*).",
        ],
        explanation:
          "**不但跟大餐厅一样好吃，而且价钱便宜得多** combines equality (**跟…一样好吃**) with a **得多** comparison (**便宜得多**) inside **不但…而且…**, proving the writer thinks hawker food is equally tasty and far cheaper.",
      },
      {
        id: "sentence-patterns-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpv-word-order",
        question:
          "How do you say *'On Sunday afternoon, my older sister bought a Chinese dictionary for my younger brother at the bookshop'* in natural STPV order?",
        options: [
          "姐姐星期天下午在书店给弟弟买了一本中文词典。",
          "姐姐在书店买了一本中文词典给弟弟星期天下午。",
          "姐姐星期天下午买了一本中文词典给弟弟在书店。",
          "给弟弟姐姐星期天下午在书店买了一本中文词典。",
        ],
        answerIndex: 0,
        hints: [
          "Place **Time** (**星期天下午**), **Place** (**在书店**), and **Recipient** (**给弟弟**) ALL before the verb **买了**!",
          "Keep Subject (**姐姐**) right at the start, followed by Time → Place → Recipient → Verb + Object.",
        ],
        explanation:
          "**姐姐星期天下午在书店给弟弟买了一本中文词典。** arranges Subject → Time → Place (**在书店**) → Recipient (**给弟弟**) → Verb + Object cleanly. Trailing **给弟弟**, **在书店**, or **星期天下午** after the verb copies English word order.",
      },
      {
        id: "sentence-patterns-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bi-comparisons",
        question:
          "Which sentence expresses the **exact same real-world meaning** as **夏天的白天比冬天长得多** (*Summer days are much longer than winter days*)?",
        options: [
          "夏天的白天没有冬天那么长。",
          "冬天的白天跟夏天一样长。",
          "冬天的白天没有夏天那么长。",
          "冬天的白天比夏天没有那么长。",
        ],
        answerIndex: 2,
        hints: [
          "To flip **A 比 B Adj** into **没有…那么…**, swap A and B: **B 没有 A 那么 Adj**!",
          "Since summer days are longer, which season goes first in **______ 没有 ______ 那么长**?",
        ],
        explanation:
          "**冬天的白天没有夏天那么长。** (*Winter days are not as long as summer days*) flips **夏天** and **冬天** accurately. Keeping **夏天** first (**夏天的白天没有冬天那么长**) reverses the truth, and **比…没有** illegally blends two comparison words.",
      },
      {
        id: "sentence-patterns-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cause-contrast",
        question:
          "Read this Singapore afternoon weather alert:\n**天气预报说今天下午会打雷下大雨，而且风很大。如果你要出门，就一定得带雨伞，要不然会感冒的！**\nWhat does the speaker advise?",
        options: [
          "Do not bring an umbrella because the wind will stop the rain.",
          "If you go out this afternoon, make sure to take an umbrella, or else you could catch a cold.",
          "Stay outdoors this afternoon because you already have a cold.",
          "The weather forecast says it will be sunny and calm all afternoon.",
        ],
        answerIndex: 1,
        hints: [
          "Decode **如果你要出门，就一定得带雨伞** (*If you want to go out, you must bring an umbrella*).",
          "Check **要不然会感冒的** (*otherwise you'll catch a cold*).",
        ],
        explanation:
          "**如果你要出门，就一定得带雨伞** gives the conditional advice (**带雨伞** = bring an umbrella), and **要不然会感冒的** warns of catching a cold if you ignore it. Misreading **要不然** (*otherwise*) as *because* leads to the false conclusion that the listener already has a cold.",
      },
      {
        id: "sentence-patterns-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "addition-simultaneous",
        question:
          "Spot the **ONE** sentence below where **一边…一边…** is used **incorrectly**:",
        options: [
          "爸爸一边是医生，一边很忙。",
          "我一边在公园散步，一边跟爷爷聊天。",
          "姐姐一边喝绿茶，一边看中文书。",
          "弟弟喜欢一边洗澡，一边唱歌。",
        ],
        answerIndex: 0,
        hints: [
          "**一边…一边…** can only join two **active, dynamic actions** happening at the same moment.",
          "Check which sentence tries to link a static job/identity (**是医生**) and an adjective (**很忙**)!",
        ],
        explanation:
          "**爸爸一边是医生，一边很忙。** is ungrammatical because **是医生** (*being a doctor*) and **很忙** (*being busy*) are static states rather than simultaneous active actions — natural Mandarin would use **不但…而且…** or **因为…所以…**. Walking and chatting, drinking tea and reading, and showering and singing are all genuine simultaneous actions.",
      },
      {
        id: "sentence-patterns-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "combining-clauses",
        question:
          "A student drafts two flawed sentences: **✗ 我星期天去圣淘沙跟朋友。因为天气比昨天很热，我们游泳和吃冰淇淋。**\nWhich revision fixes **ALL** the grammar errors naturally?",
        options: [
          "星期天我跟朋友一起去圣淘沙。因为天气比昨天很热，所以我们先游泳，再吃冰淇淋。",
          "星期天我跟朋友一起去圣淘沙。因为天气比昨天热一点儿，所以我们先游泳，再吃冰淇淋。",
          "星期天我去圣淘沙跟朋友一起。因为天气比昨天热一点儿，所以我们游泳和吃冰淇淋。",
          "我星期天跟朋友一起去圣淘沙。虽然天气比昨天热一点儿，所以我们先游泳，再吃冰淇淋。",
        ],
        answerIndex: 1,
        hints: [
          "Count all FOUR errors in the draft: (1) **跟朋友** at the end, (2) **比…很热**, (3) missing **所以**, and (4) verb-linking **和** (**游泳和吃冰淇淋**)!",
          "Find the ONLY option that fixes all four errors without introducing a mismatched connector like **虽然…所以…**.",
        ],
        explanation:
          "**星期天我跟朋友一起去圣淘沙。因为天气比昨天热一点儿，所以我们先游泳，再吃冰淇淋。** fixes STPV (**跟朋友一起去圣淘沙**), drops **很** in favour of **热一点儿**, adds **所以**, and replaces verb-linking **和** with **先…，再…**. The other revisions leave **比…很热**, keep **跟朋友** + **和**, or clash **虽然** with **所以**.",
      },
    ],
  },
  {
    id: "sentence-patterns-m4",
    title: "MCQ Paper 4 — Word Order, Transport & Comparison Precision",
    questions: [
      {
        id: "sentence-patterns-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "stpv-word-order",
        question:
          "Choose the natural STPV sentence for *'We eat dinner at home on Friday evening'*:",
        options: [
          "我们吃晚饭在家星期五晚上。",
          "我们星期五晚上在家吃晚饭。",
          "我们在家吃晚饭星期五晚上。",
          "我们星期五晚上吃晚饭在家。",
        ],
        answerIndex: 1,
        hints: [
          "Put **Time** (**星期五晚上**) and **Place** (**在家**) BEFORE the action **吃晚饭**.",
        ],
        explanation:
          "**我们星期五晚上在家吃晚饭。** follows **S (我们) + T (星期五晚上) + P (在家) + V (吃晚饭)**. Leaving **在家** or **星期五晚上** at the end after **吃晚饭** copies English word order.",
      },
      {
        id: "sentence-patterns-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "bi-comparisons",
        question:
          "How do you ask *'Which season do you like the most?'* using the superlative adverb **最** (*zuì*)?",
        options: [
          "你喜欢最哪个季节？",
          "你比最喜欢哪个季节？",
          "你喜欢哪个季节最？",
          "你最喜欢哪个季节？",
        ],
        answerIndex: 3,
        hints: [
          "**最** (*the most*) is an adverb that sits directly BEFORE the mental verb **喜欢** (*like*)!",
        ],
        explanation:
          "**你最喜欢哪个季节？** places **最** right before **喜欢** (**最喜欢** = like most). Putting **最** after **喜欢** or at the very end mimics English *'the most'*, and mixing **比** with **最** is ungrammatical.",
      },
      {
        id: "sentence-patterns-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cause-contrast",
        question:
          "Fill in the conversational contrast connector: **虽然外面风很大，______ 大家还是去了公园。**",
        options: ["可是", "所以", "因为", "而且"],
        answerIndex: 0,
        hints: [
          "Which conversational synonym of **但是** (*but / yet*) completes a **虽然…** sentence?",
        ],
        explanation:
          "**可是** (*kěshì*, but / yet) pairs naturally with **虽然** (*suīrán*, although) to show contrast. **所以** (*therefore*) pairs with **因为**, and **而且** (*moreover*) pairs with **不但**.",
      },
      {
        id: "sentence-patterns-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "addition-simultaneous",
        question:
          "Complete this 3-step morning routine: **我先刷牙，然后吃早饭，______ 坐公共汽车去学校。** (*First I brush my teeth, after that eat breakfast, and finally take the bus to school.*)",
        options: ["一边", "或者", "最后", "不过"],
        answerIndex: 2,
        hints: [
          "Which word means *'finally / last of all'* to close a **先…，然后…** sequence?",
        ],
        explanation:
          "**最后** (*zuìhòu*, finally) finishes the three-stage sequence **先…，然后…，最后…**. **一边** marks simultaneous actions, **或者** means *'or'*, and **不过** introduces mild contrast.",
      },
      {
        id: "sentence-patterns-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "combining-clauses",
        question:
          "Complete this lunch choice question: **你午饭想吃炒粿条 ______ 牛肉面？** (*Would you like to eat char kway teow or beef noodles for lunch?*)",
        options: ["或者", "还是", "而且", "不过"],
        answerIndex: 1,
        hints: [
          "Notice the question mark **？** — which Mandarin word for *'or'* is used in choice questions?",
        ],
        explanation:
          "**还是** (*háishi*) forms A-or-B choice questions (**炒粿条还是牛肉面？**). Using **或者** (*huòzhě*) in a direct choice question is a common IGCSE trap because **或者** belongs in statements.",
      },
      {
        id: "sentence-patterns-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpv-word-order",
        question:
          "How do you say *'On Sunday morning, my younger brother cycles to East Coast Park'* (using cycling as the **transport method** to get there)?",
        options: [
          "弟弟星期天早上骑自行车去东海岸公园。",
          "弟弟星期天早上去东海岸公园骑自行车。",
          "弟弟骑自行车星期天早上去东海岸公园。",
          "弟弟去东海岸公园星期天早上骑自行车。",
        ],
        answerIndex: 0,
        hints: [
          "Put Time (**星期天早上**) right after Subject (**弟弟**).",
          "Transport method (**骑自行车**) must come BEFORE **去 + Destination** (**去东海岸公园**)!",
        ],
        explanation:
          "**弟弟星期天早上骑自行车去东海岸公园。** puts Time before Transport (**骑自行车**) and Transport before Destination (**去东海岸公园**). Reversing them to **去东海岸公园骑自行车** changes the meaning to *going to East Coast Park in order to ride a bicycle there*!",
      },
      {
        id: "sentence-patterns-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpv-word-order",
        question:
          "Arrange these five time units from **largest to smallest** into the ONLY natural Mandarin time phrase: **九月 / 晚上 / 十五号 / 今年 / 八点**",
        options: [
          "八点晚上十五号九月今年",
          "今年十五号九月晚上八点",
          "九月十五号今年晚上八点",
          "今年九月十五号晚上八点",
        ],
        answerIndex: 3,
        hints: [
          "Mandarin zooms in strictly from biggest unit to smallest: **Year → Month → Day → Part of Day → Clock Time**.",
          "Check that **今年** (*this year*) comes first, followed by **九月** (*September*) then **十五号** (*15th*).",
        ],
        explanation:
          "**今年九月十五号晚上八点** orders Year (**今年**) → Month (**九月**) → Day (**十五号**) → Evening (**晚上**) → Hour (**八点**) cleanly. Putting **十五号** before **九月** or starting with **八点** copies English date-time order.",
      },
      {
        id: "sentence-patterns-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bi-comparisons",
        question:
          "How do you say *'My older sister is two years older than me'* using **比** and a specific number gap?",
        options: [
          "姐姐比我两岁大。",
          "姐姐比我很大两岁。",
          "姐姐比我大两岁。",
          "姐姐大两岁比我。",
        ],
        answerIndex: 2,
        hints: [
          "Just like **得多** and **一点儿**, a specific numerical difference (**两岁**) sits AFTER the adjective **大**!",
          "Never insert **很** in front of **大** inside a **比** sentence.",
        ],
        explanation:
          "**姐姐比我大两岁。** places the quantified gap **两岁** immediately AFTER the adjective **大** (**A + 比 + B + Adj + Gap**). **比我两岁大** copies English *'two years older'*, and **很大两岁** illegally keeps **很**.",
      },
      {
        id: "sentence-patterns-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bi-comparisons",
        question:
          "Yesterday was already pleasantly cool (24°C), and today is even cooler (21°C). Which sentence captures *'Yesterday was cool; today is even cooler than yesterday'*?",
        options: [
          "昨天很凉快，今天比昨天更凉快。",
          "昨天很凉快，今天比昨天很凉快。",
          "昨天很凉快，今天比昨天凉快更。",
          "昨天很凉快，今天没有昨天更凉快。",
        ],
        answerIndex: 0,
        hints: [
          "When B (**昨天**) already has the quality, use the relative adverb **更** (*gèng*, even more) BEFORE the adjective!",
          "Remember **很** is banned with **比**, and **更** goes before (not after) **凉快**.",
        ],
        explanation:
          "**昨天很凉快，今天比昨天更凉快。** uses **更** (*even more*) right before **凉快** because yesterday was already cool. **比昨天很凉快** breaks the no-**很** rule, while **凉快更** misplaces **更** after the adjective.",
      },
      {
        id: "sentence-patterns-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cause-contrast",
        question:
          "Choose the grammatically **correct** sentence for *'If you don't revise new words every day, you won't remember Chinese characters'*:",
        options: [
          "要是你不每天复习生词，就你记不住汉字。",
          "要是你不每天复习生词，你就记不住汉字。",
          "要是你不每天复习生词，所以你记不住汉字。",
          "要是你不每天复习生词，你记不住汉字就。",
        ],
        answerIndex: 1,
        hints: [
          "In **要是 / 如果…，Subject + 就 + Verb**, find the subject of Clause 2 (**你**).",
          "Place **就** directly AFTER **你** and BEFORE **记不住**!",
        ],
        explanation:
          "**要是你不每天复习生词，你就记不住汉字。** puts the adverb **就** right after Subject **你** and before the verb phrase **记不住汉字**. **就你…** wrongly puts **就** before the subject, and **所以** cannot partner with **要是**.",
      },
      {
        id: "sentence-patterns-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cause-contrast",
        question:
          "Spot the **ONE** sentence below that pairs the **wrong** connectors together:",
        options: [
          "因为今天下雪了，所以马路很滑。",
          "虽然这家饭馆很小，可是菜很新鲜。",
          "如果明天晴天，我们就去植物园。",
          "因为我非常喜欢喝奶茶，但是我每天都买一杯。",
        ],
        answerIndex: 3,
        hints: [
          "Check the logical pair in each sentence: **因为→所以**, **虽然→但是/可是**, **如果→就**.",
          "Does liking bubble tea CAUSE buying one every day, or CONTRAST with it?",
        ],
        explanation:
          "**因为我非常喜欢喝奶茶，但是我每天都买一杯。** wrongly pairs **因为** (*because*) with **但是** (*but*) — loving bubble tea is the CAUSE of buying it daily, so Clause 2 needs **所以** (*therefore*). The other three sentences use valid paired connectors.",
      },
      {
        id: "sentence-patterns-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "addition-simultaneous",
        question:
          "How do you say *'On Orchard Road, Mum bought a skirt and also bought a pair of shoes'* without using illegal clause-level **和**?",
        options: [
          "妈妈在乌节路买了一条裙子，还买了一双鞋。",
          "妈妈在乌节路买了一条裙子和买了一双鞋。",
          "妈妈在乌节路一边买了一条裙子，一边买了一双鞋。",
          "妈妈在乌节路买了一条裙子，买了一双鞋还。",
        ],
        answerIndex: 0,
        hints: [
          "The same subject (**妈妈**) performs a second action — use the adverb **还** (*hái*, in addition) BEFORE the second verb **买了**!",
          "Remember **和** cannot link two verb phrases (**买了一条裙子** + **买了一双鞋**).",
        ],
        explanation:
          "**妈妈在乌节路买了一条裙子，还买了一双鞋。** uses **还** (*hái*) cleanly before the second verb **买了**. Using **和** between two verb clauses is ungrammatical, and placing **还** at the end (**…还**) breaks Mandarin adverb order.",
      },
      {
        id: "sentence-patterns-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "addition-simultaneous",
        question:
          "Choose the grammatically **correct** instruction for *'First you read the text once, then you write the characters'*:",
        options: [
          "先你读一遍课文，再你写汉字。",
          "你读一遍课文先，写汉字再。",
          "你先读一遍课文，再写汉字。",
          "你一边读一遍课文，再写汉字。",
        ],
        answerIndex: 2,
        hints: [
          "**先** (*first*) and **再** (*then*) are adverbs — they NEVER stand before the subject **你** or after the object!",
          "Follow **Subject + 先 + Verb 1，再 + Verb 2**.",
        ],
        explanation:
          "**你先读一遍课文，再写汉字。** places **先** directly after **你** and before **读**, and **再** directly before **写**. **先你…再你…** misplaces adverbs before the subject, and **一边…再…** mixes simultaneous and sequential frames.",
      },
      {
        id: "sentence-patterns-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combining-clauses",
        question:
          "Where do the frequency adverb **常常** (*often*) and prepositional phrases sit in *'On Saturdays I often play badminton with friends at the sports hall'*?",
        options: [
          "我星期六在体育馆打羽毛球常常跟朋友一起。",
          "我星期六常常跟朋友一起在体育馆打羽毛球。",
          "常常我星期六打羽毛球跟朋友一起在体育馆。",
          "我星期六打羽毛球在体育馆常常跟朋友一起。",
        ],
        answerIndex: 1,
        hints: [
          "Frequency adverbs like **常常** (*chángcháng*) sit AFTER Subject + Time and BEFORE Companion/Place/Verb!",
          "Check that **打羽毛球** remains at the very end of the clause.",
        ],
        explanation:
          "**我星期六常常跟朋友一起在体育馆打羽毛球。** places **常常** after Subject + Time and ahead of **跟朋友一起** + **在体育馆** + **打羽毛球**. Starting with **常常我…** or trailing **常常** after the verb breaks Mandarin adverb placement.",
      },
      {
        id: "sentence-patterns-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combining-clauses",
        question:
          "Which sentence uses **或者** (*huòzhě*, or) **correctly**?",
        options: [
          "你午饭想吃鸡饭或者炒面？",
          "你明天去游泳或者去打篮球吗？",
          "小明或者小红都是八年级学生。",
          "明天下午我们可以去图书馆看书或者去公园散步。",
        ],
        answerIndex: 3,
        hints: [
          "**或者** is used ONLY for *'either A or B'* in **statements**, NEVER in direct choice questions!",
          "Also check that *'both A and B'* uses **和** + **都**, not **或者**.",
        ],
        explanation:
          "**明天下午我们可以去图书馆看书或者去公园散步。** is a statement offering two possibilities, so **或者** fits perfectly. Choice questions require **还是** (without **吗**), and **小明和小红都是…** needs **和** for *'both'*.",
      },
      {
        id: "sentence-patterns-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "stpv-word-order",
        question:
          "Study this complex STPV sentence: **爸爸每天早上七点半从家开车到公司上班。** (*Every morning at 7:30, Dad drives from home to the office to work.*)\nWhich breakdown accurately explains the pre-verbal order?",
        options: [
          "Subject → Time → Action → Transport → Destination",
          "Time → Subject → Destination → Transport → Starting point",
          "Subject → Time → Starting point (**从家**) → Transport (**开车**) → Destination (**到公司**) → Main action (**上班**)",
          "Subject → Starting point → Time → Main action → Transport",
        ],
        answerIndex: 2,
        hints: [
          "Read the sentence block by block from left to right: **爸爸** | **每天早上七点半** | **从家** | **开车** | **到公司** | **上班**.",
          "Notice that the chronological journey (**从家 → 开车 → 到公司**) happens BEFORE the final main action (**上班**)!",
        ],
        explanation:
          "Mandarin narrates events in strict real-world sequence before the final action: **爸爸** (Subject) → **每天早上七点半** (Time) → **从家** (Starting point) → **开车** (Transport) → **到公司** (Destination) → **上班** (Main action). Putting **上班** before **开车** or **从家** reverses real-world order.",
      },
      {
        id: "sentence-patterns-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "bi-comparisons",
        question:
          "Read this winter temperature chart:\n- **哈尔滨**: −12°C\n- **北京**: 2°C\n- **上海**: 10°C\n- **新加坡**: 31°C\nWhich Mandarin sentence is BOTH **factually true** and **100% grammatical**?",
        options: [
          "北京的天气比哈尔滨暖和得多，但是没有新加坡那么热。",
          "上海的天气比北京很暖和，而且比新加坡更热。",
          "哈尔滨的天气比北京一点儿冷，跟上海不一样。",
          "新加坡的天气没有上海那么热，但是比哈尔滨热得多。",
        ],
        answerIndex: 0,
        hints: [
          "Check BOTH facts (31°C > 10°C > 2°C > −12°C) AND grammar (no **比 + 很**, no **一点儿** before the adjective)!",
          "Verify whether Beijing (2°C) is much warmer than Harbin (−12°C) yet not as hot as Singapore (31°C).",
        ],
        explanation:
          "**北京的天气比哈尔滨暖和得多，但是没有新加坡那么热。** matches 2°C vs −12°C (a 14°C gap = **暖和得多**) and 2°C vs 31°C (**没有新加坡那么热**) with spotless grammar. The distractors commit **比北京很暖和**, put **一点儿** before **冷**, or falsely claim Singapore is cooler than Shanghai.",
      },
      {
        id: "sentence-patterns-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cause-contrast",
        question:
          "Look at two real-world facts:\n- Fact 1: **明天学校放假。** (*Tomorrow school is on holiday.*)\n- Fact 2: **小红还要在家写很多作业。** (*Xiaohong still has to do lots of homework at home.*)\nWhich sentence links Fact 1 and Fact 2 with the right logic and grammar?",
        options: [
          "因为明天学校放假，所以小红还要在家写很多作业。",
          "不但明天学校放假，而且小红还要在家写很多作业。",
          "虽然明天学校放假，小红还要在家写很多作业。",
          "虽然明天学校放假，但是小红还要在家写很多作业。",
        ],
        answerIndex: 3,
        hints: [
          "You normally expect to relax on a school holiday — having lots of homework is an unexpected **contrast**!",
          "Remember Mandarin's rule: NEVER drop **但是** or **可是** after **虽然**.",
        ],
        explanation:
          "**虽然明天学校放假，但是小红还要在家写很多作业。** expresses the unexpected concession-contrast with both halves of **虽然…，但是…**. Dropping **但是** leaves the sentence unfinished, while **因为…所以…** illogically implies the holiday *caused* her homework.",
      },
      {
        id: "sentence-patterns-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "addition-simultaneous",
        question:
          "Both **爸爸** and **妈妈** love cycling at East Coast Park. Spot the **ONLY** sentence that obeys Mandarin's two-subject **不但…而且…** rule:",
        options: [
          "爸爸不但喜欢在东海岸公园骑自行车，而且妈妈也喜欢。",
          "不但爸爸喜欢在东海岸公园骑自行车，而且妈妈也喜欢。",
          "不但爸爸喜欢在东海岸公园骑自行车，妈妈而且也喜欢。",
          "爸爸喜欢在东海岸公园骑自行车和妈妈也喜欢。",
        ],
        answerIndex: 1,
        hints: [
          "Because there are TWO different subjects (**爸爸** and **妈妈**), **不但** must precede Subject 1 AND **而且** must precede Subject 2!",
          "Also eliminate any sentence that tries to join two full clauses with **和**.",
        ],
        explanation:
          "**不但爸爸喜欢在东海岸公园骑自行车，而且妈妈也喜欢。** places **不但** before **爸爸** and **而且** before **妈妈**, matching the two-subject frame **不但 + Subj 1…，而且 + Subj 2 + 也…**. Placing **爸爸** before **不但** (**爸爸不但…**) is only valid when one subject governs both clauses.",
      },
      {
        id: "sentence-patterns-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "combining-clauses",
        question:
          "Read this family outing review:\n**因为牛车水周末人太多了，所以我们一家人星期三晚上去那里吃晚饭。虽然那家饭馆不大，但是菜不但新鲜，而且比乌节路的大餐厅便宜得多！**\nWhich summary is **TRUE** according to the passage?",
        options: [
          "The family went to Chinatown at the weekend because they enjoy crowded places.",
          "The Chinatown restaurant was much bigger and pricier than big restaurants on Orchard Road.",
          "The family went on Wednesday evening to avoid weekend crowds, and found the small restaurant fresh and much cheaper than big Orchard Road restaurants.",
          "The food at Chinatown was fresh, though it was not as cheap as Orchard Road restaurants.",
        ],
        answerIndex: 2,
        hints: [
          "Decode **因为牛车水周末人太多了，所以我们一家人星期三晚上去…** first.",
          "Then read **虽然那家饭馆不大，但是菜不但新鲜，而且比乌节路的大餐厅便宜得多**!",
        ],
        explanation:
          "**因为…所以…** explains why they chose Wednesday evening instead of the crowded weekend, while **虽然…但是…** + **不但…而且…** + **比…便宜得多** shows the small restaurant served fresh food that was far cheaper than big Orchard Road restaurants. Confusing **便宜** (*cheap*) with **贵** (*expensive*) leads to the opposite conclusion.",
      },
    ],
  },
  {
    id: "sentence-patterns-m5",
    title: "MCQ Paper 5 — Paired Connectors, Adverbs & Clause Logic",
    questions: [
      {
        id: "sentence-patterns-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "stpv-word-order",
        question:
          "Which phrase correctly fills the **Companion** slot in **我星期五下午 ______ 在学校打网球。** (*I play tennis at school with classmates on Friday afternoon.*)?",
        options: [
          "同学跟一起",
          "一起跟同学",
          "跟同学一起",
          "跟一起同学",
        ],
        answerIndex: 2,
        hints: [
          "The companion frame is **跟 + Person + 一起** (*gēn … yìqǐ*).",
        ],
        explanation:
          "**跟同学一起** (*gēn tóngxué yìqǐ*, together with classmates) puts the preposition **跟** before the person (**同学**) and **一起** right after. Swapping **一起** ahead of **跟** or **同学** breaks the fixed frame.",
      },
      {
        id: "sentence-patterns-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "bi-comparisons",
        question:
          "How do you say *'This bowl of noodles is as delicious as that bowl'*?",
        options: [
          "这碗面条跟那碗一样好吃。",
          "这碗面条比那碗一样好吃。",
          "这碗面条跟那碗好吃一样。",
          "这碗面条没有那碗一样好吃。",
        ],
        answerIndex: 0,
        hints: [
          "Equality follows **A + 跟/和 + B + 一样 + Adjective** — never mix **比** into an **一样** sentence!",
        ],
        explanation:
          "**这碗面条跟那碗一样好吃。** uses **A + 跟 + B + 一样 + 好吃** cleanly. Pairing **比** with **一样** (**比那碗一样好吃**) or putting **一样** after **好吃** (**好吃一样**) are common exam mistakes.",
      },
      {
        id: "sentence-patterns-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cause-contrast",
        question:
          "Fill in the warning connector: **快点儿出门吧，______ 我们坐公共汽车会迟到的！** (*Hurry up and leave the house, otherwise we'll be late by bus!*)",
        options: ["因为", "虽然", "而且", "要不然"],
        answerIndex: 3,
        hints: [
          "Which three-character connector means *'otherwise / or else'* after urgent advice?",
        ],
        explanation:
          "**要不然** (*yàobùrán*, otherwise / or else) warns what unwanted result will happen if you ignore the advice **快点儿出门吧**. **因为** (*because*), **虽然** (*although*), and **而且** (*moreover*) do not introduce a warning.",
      },
      {
        id: "sentence-patterns-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "addition-simultaneous",
        question:
          "Complete the sentence for two actions happening at the exact same moment: **奶奶常常 ______ 喝茶，______ 看报纸。** (*Grandma often reads the newspaper while drinking tea.*)",
        options: [
          "先 ； 再",
          "一边 ； 一边",
          "因为 ； 所以",
          "虽然 ； 但是",
        ],
        answerIndex: 1,
        hints: [
          "Drinking tea and reading the newspaper happen **simultaneously** (left hand + right hand)!",
        ],
        explanation:
          "**一边…一边…** (*yìbiān … yìbiān …*) links two active simultaneous actions (**一边喝茶，一边看报纸**). **先…再…** would mean she finishes drinking tea completely before opening the newspaper.",
      },
      {
        id: "sentence-patterns-m5-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "combining-clauses",
        question:
          "Where does the adverb **都** (*dōu*, both / all) belong in *'Both Dad and Mum like eating Hainanese chicken rice'*?",
        options: [
          "爸爸和妈妈都喜欢吃海南鸡饭。",
          "都爸爸和妈妈喜欢吃海南鸡饭。",
          "爸爸和妈妈喜欢吃海南鸡饭都。",
          "爸爸都和妈妈喜欢吃海南鸡饭。",
        ],
        answerIndex: 0,
        hints: [
          "Just like **也** and **就**, the adverb **都** stands AFTER the full subject (**爸爸和妈妈**) and BEFORE the verb (**喜欢**)!",
        ],
        explanation:
          "**爸爸和妈妈都喜欢吃海南鸡饭。** places **都** directly between the compound subject **爸爸和妈妈** and the verb **喜欢**. Putting **都** at the start (**都爸爸和妈妈…**) copies English *'Both Dad and Mum…'* and is ungrammatical in Mandarin.",
      },
      {
        id: "sentence-patterns-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpv-word-order",
        question:
          "How do you say *'On Sunday afternoon, Dad cooked fried rice for us at home'* in natural STPV order?",
        options: [
          "爸爸做炒饭给我们星期天下午在家。",
          "爸爸星期天下午做炒饭在家给我们。",
          "爸爸星期天下午在家给我们做炒饭。",
          "给我们爸爸星期天下午在家做炒饭。",
        ],
        answerIndex: 2,
        hints: [
          "Line up **Subject (爸爸) + Time (星期天下午) + Place (在家) + Recipient (给我们) + Verb (做炒饭)**.",
          "Make sure **做炒饭** sits at the very end!",
        ],
        explanation:
          "**爸爸星期天下午在家给我们做炒饭。** places Time (**星期天下午**), Place (**在家**), and Recipient (**给我们**) all in front of the action **做炒饭**. Placing **给我们** before the subject or trailing **在家** after **做炒饭** violates STPV.",
      },
      {
        id: "sentence-patterns-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpv-word-order",
        question:
          "Why does **✗ 我去图书馆坐地铁** sound funny when a student wants to say *'I take the MRT to go to the library'*?",
        options: [
          "Because **坐地铁** cannot be used in the same sentence as **去**.",
          "Because Mandarin serial verbs follow real-time order, so **去图书馆坐地铁** literally means going to the library in order to ride the MRT there!",
          "Because **图书馆** requires **离** before it.",
          "Because the subject **我** must stand after **去图书馆**.",
        ],
        answerIndex: 1,
        hints: [
          "Which action happens FIRST in real life: boarding the MRT (**坐地铁**), or arriving at the library (**去图书馆**)?",
          "Recall the guide's rule: **Transport before 去** (**坐地铁去图书馆**).",
        ],
        explanation:
          "Mandarin serial verbs mirror real-world sequence: you board the MRT FIRST (**坐地铁**) in order to go to the library (**去图书馆**), giving **我坐地铁去图书馆**. Flipping them (**去图书馆坐地铁**) implies the library itself has an MRT ride inside!",
      },
      {
        id: "sentence-patterns-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bi-comparisons",
        question:
          "Compare **有点儿 + Adj** (mild complaint, no **比**) and **比…Adj + 一点儿** (small comparative gap). Choose the **ONLY** grammatically correct pair:",
        options: [
          "今天一点儿热；今天比昨天有点儿热。",
          "今天有点儿热；今天比昨天一点儿热。",
          "今天热有点儿；今天比昨天热很一点儿。",
          "今天有点儿热；今天比昨天热一点儿。",
        ],
        answerIndex: 3,
        hints: [
          "Without **比**, *'a bit too hot'* is **有点儿 + Adj** (**有点儿热**).",
          "With **比**, *'a little hotter'* puts **一点儿** AFTER the adjective (**比昨天热一点儿**), with NO **很**!",
        ],
        explanation:
          "**今天有点儿热；今天比昨天热一点儿。** keeps **有点儿** before **热** (non-comparative) and **一点儿** after **热** (comparative with **比**). Swapping them (**比昨天一点儿热** / **比昨天有点儿热**) is one of the most tested IGCSE traps.",
      },
      {
        id: "sentence-patterns-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bi-comparisons",
        question:
          "At a Singapore drink stall, **绿茶** costs **$2** and **珍珠奶茶** (*bubble tea*) costs **$5**. Which sentence accurately uses **没有…那么…**?",
        options: [
          "珍珠奶茶没有绿茶那么贵。",
          "绿茶比珍珠奶茶贵得多。",
          "绿茶没有珍珠奶茶那么贵。",
          "绿茶跟珍珠奶茶一样贵。",
        ],
        answerIndex: 2,
        hints: [
          "**A 没有 B 那么贵** means *'A is not as expensive as B'* (A < B in price).",
          "Which drink is cheaper ($2 vs $5) and therefore belongs in slot A?",
        ],
        explanation:
          "**绿茶没有珍珠奶茶那么贵。** means *'Green tea ($2) is not as expensive as bubble tea ($5)'*. Putting **珍珠奶茶** first (**珍珠奶茶没有绿茶那么贵**) flips the prices upside down!",
      },
      {
        id: "sentence-patterns-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cause-contrast",
        question:
          "Choose the grammatically **correct** cause-and-effect sentence for *'Because it is too humid outside, we turned on the air-conditioning'*:",
        options: [
          "因为外面太潮湿了，所以我们开了空调。",
          "因为外面太潮湿了，我们所以开了空调。",
          "虽然外面太潮湿了，所以我们开了空调。",
          "外面因为太潮湿了，开了空调所以我们。",
        ],
        answerIndex: 0,
        hints: [
          "Unlike the adverb **就**, **所以** (*suǒyǐ*) is a **conjunction** — it normally stands BEFORE the Clause 2 subject (**所以我们**).",
          "Check also that **因为** pairs with **所以**, not **虽然**!",
        ],
        explanation:
          "**因为外面太潮湿了，所以我们开了空调。** places the conjunction **所以** ahead of the subject **我们** (**所以我们…**). Putting **我们** before **所以** (**我们所以**) confuses conjunction placement with adverb placement (**我们就**).",
      },
      {
        id: "sentence-patterns-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cause-contrast",
        question:
          "Choose the best connectors to complete BOTH sentences:\n1. **这双运动鞋样子很好看，______ 价钱有一点儿贵。**\n2. **明天有中文听写，你今晚一定要复习，______ 明天会考得不好。**",
        options: [
          "要不然 ； 不过",
          "不过 ； 要不然",
          "因为 ； 所以",
          "而且 ； 或者",
        ],
        answerIndex: 1,
        hints: [
          "Sentence 1 adds a polite, mild qualification (*looks great, though a bit pricey*) — which connector means *'however / though'*?",
          "Sentence 2 gives a warning (*you must revise tonight, otherwise you won't do well tomorrow*)!",
        ],
        explanation:
          "**不过** (*búguò*, however / though) softens the reservation about price in Sentence 1, while **要不然** (*yàobùrán*, otherwise) delivers the warning about tomorrow's dictation in Sentence 2. Reversing them breaks the logic of both sentences.",
      },
      {
        id: "sentence-patterns-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "addition-simultaneous",
        question:
          "Upgrade these two choppy sentences about one person into a single top-band sentence: **小丽唱歌很好听。小丽跳舞也很棒。**",
        options: [
          "不但小丽唱歌很好听，而且跳舞也很棒。",
          "小丽虽然唱歌很好听，但是跳舞也很棒。",
          "小丽唱歌很好听和跳舞也很棒。",
          "小丽不但唱歌很好听，而且跳舞也很棒。",
        ],
        answerIndex: 3,
        hints: [
          "Count how many subjects there are: ONE shared subject (**小丽**)!",
          "Put the shared subject **小丽** BEFORE **不但**, and stack the two compliments with **而且**.",
        ],
        explanation:
          "**小丽不但唱歌很好听，而且跳舞也很棒。** puts the single shared subject **小丽** before **不但** and upgrades the two positive points with **不但…，而且…**. Putting **不但** before **小丽** (**不但小丽…**) is for two-subject sentences, and **虽然…但是…** falsely treats two compliments as a contrast.",
      },
      {
        id: "sentence-patterns-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "addition-simultaneous",
        question:
          "Which pair of activities can be joined **naturally** inside **一边…，一边…**?",
        options: [
          "**走路** (*walk*) and **听音乐** (*listen to music*)",
          "**起床** (*get out of bed*) and **坐地铁去学校** (*take MRT to school*)",
          "**今年十四岁** (*be 14 years old*) and **喜欢画画** (*like drawing*)",
          "**洗完澡** (*finish showering*) and **睡觉** (*go to sleep*)",
        ],
        answerIndex: 0,
        hints: [
          "Remember **一边** literally means *'one side'* — both actions must be **dynamic** AND able to happen at the **exact same moment**!",
          "Eliminate sequential routines (which need **先…再…**) and static states like age.",
        ],
        explanation:
          "**一边走路，一边听音乐** (*listen to music while walking*) links two active actions performed at the exact same moment. Getting up then taking the MRT and showering then sleeping are **sequential** (**先…再…**), while being 14 years old is a static state.",
      },
      {
        id: "sentence-patterns-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combining-clauses",
        question:
          "Run the **Clause-End Audit**! Every Mandarin clause should end cleanly on its predicate, never on a dangling place or time. Which sentence **fails** the audit?",
        options: [
          "星期天中午，我们在小贩中心吃炒粿条。",
          "因为下大雨，所以我们今天坐地铁去学校。",
          "每天放学以后，我做作业在图书馆。",
          "虽然汉字有一点儿难，但是我每天都很努力。",
        ],
        answerIndex: 2,
        hints: [
          "Check the last two or three characters before the full stop **。** in every option!",
          "Which sentence leaves a **在 + Place** block dangling AFTER the verb + object?",
        ],
        explanation:
          "**每天放学以后，我做作业在图书馆。** fails the audit because **在图书馆** dangles after **做作业** — natural Mandarin moves it before the verb (**每天放学以后，我在图书馆做作业。**). All three other sentences end cleanly on their predicates.",
      },
      {
        id: "sentence-patterns-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combining-clauses",
        question:
          "Translate this nested **因为 + 比** sentence into natural Mandarin: *'Because autumn in Beijing is much more comfortable than summer, many tourists travel there in October.'*",
        options: [
          "因为北京的秋天比夏天很舒服，所以很多游客十月去那里旅游。",
          "虽然北京的秋天比夏天舒服得多，所以很多游客十月去那里旅游。",
          "因为北京的秋天比夏天舒服得多，所以很多游客去那里旅游十月。",
          "因为北京的秋天比夏天舒服得多，所以很多游客十月去那里旅游。",
        ],
        answerIndex: 3,
        hints: [
          "Check three details: (1) **因为…所以…** pair, (2) **比夏天舒服得多** (no **很**!), and (3) Time (**十月**) BEFORE **去那里旅游**!",
          "Eliminate any option with **比…很舒服**, **虽然…所以…**, or trailing **十月**.",
        ],
        explanation:
          "**因为北京的秋天比夏天舒服得多，所以很多游客十月去那里旅游。** nests **比…舒服得多** inside **因为…所以…** and keeps **十月** ahead of **去那里旅游**. The distractors fail on **比…很舒服**, mismatched **虽然…所以…**, or dangling **十月** at the end.",
      },
      {
        id: "sentence-patterns-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "stpv-word-order",
        question:
          "Unscramble all six blocks into **one natural Mandarin STPV sentence**:\n**在图书馆 / 星期六 / 我们 / 从上午九点到十一点 / 一起 / 复习功课**",
        options: [
          "我们星期六复习功课一起在图书馆从上午九点到十一点。",
          "我们星期六从上午九点到十一点一起在图书馆复习功课。",
          "我们从上午九点到十一点星期六在图书馆复习功课一起。",
          "从上午九点到十一点一起在图书馆我们星期六复习功课。",
        ],
        answerIndex: 1,
        hints: [
          "Order the time blocks from **bigger to smaller**: **星期六** (*Saturday*) BEFORE **从上午九点到十一点** (*9 a.m. to 11 a.m.*)!",
          "Keep **一起** + **在图书馆** ahead of the final action **复习功课**.",
        ],
        explanation:
          "**我们星期六从上午九点到十一点一起在图书馆复习功课。** follows Subject → Big Time (**星期六**) → Small Time Range (**从上午九点到十一点**) → **一起** → Place (**在图书馆**) → Verb (**复习功课**). Reversing **星期六** and **从上午九点到十一点** or trailing **一起** violates Mandarin order.",
      },
      {
        id: "sentence-patterns-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "bi-comparisons",
        question:
          "At a fruit stall, **西瓜** (*watermelon*) costs **$5** and **哈密瓜** (*honeydew melon*) ALSO costs **$5**. Which Mandarin statement is **logically FALSE**?",
        options: [
          "西瓜跟哈密瓜一样贵。",
          "西瓜不比哈密瓜贵。",
          "西瓜没有哈密瓜那么贵。",
          "哈密瓜不比西瓜贵。",
        ],
        answerIndex: 2,
        hints: [
          "Both fruits cost the exact same price ($5 = $5).",
          "Remember the subtle contrast between **不比** (*not more than*, true when ≤) and **没有…那么…** (*strictly less than*, <)!",
        ],
        explanation:
          "**西瓜没有哈密瓜那么贵。** is FALSE because **没有…那么贵** strictly claims watermelon is *cheaper* than honeydew (< $5), contradicting $5 = $5. Both **一样贵** (=) and **不比…贵** (*not pricier than*, ≤) are logically true when prices are equal.",
      },
      {
        id: "sentence-patterns-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cause-contrast",
        question:
          "Read this family dialogue:\n- **妈妈**：“要是你五点半以前做完数学作业，晚上我们就一起去吃火锅；要不然，你就得在家吃面条。”\n- **弟弟**：“太好了！现在才四点，我先做数学作业，五点就能做完！”\nIf the younger brother finishes at **5:00 p.m.** as planned, what will happen?",
        options: [
          "They will go out to eat hotpot together in the evening.",
          "He will have to stay at home and eat noodles.",
          "He will miss the 5:30 p.m. deadline and eat hotpot alone.",
          "He will eat noodles first and finish maths homework after dinner.",
        ],
        answerIndex: 0,
        hints: [
          "Check Mum's condition: **要是你五点半以前做完数学作业，晚上我们就一起去吃火锅** (*if before 5:30 → hotpot together*).",
          "Does **五点** (*5:00 p.m.*) meet the **五点半以前** (*before 5:30 p.m.*) condition?",
        ],
        explanation:
          "5:00 p.m. (**五点**) is before 5:30 p.m. (**五点半以前**), so the **要是…就…** condition is satisfied and the family will go eat hotpot (**吃火锅**) together. The **要不然** (*otherwise*) branch (**在家吃面条**) only triggers if he fails to finish on time.",
      },
      {
        id: "sentence-patterns-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "addition-simultaneous",
        question:
          "Spot the **ONLY** sentence below that uses **不但…，而且…** with **100% accurate** subject placement and connector pairing:",
        options: [
          "我不但去过北京，而且弟弟也去过北京。",
          "不但小贩中心很便宜，而且很好吃。",
          "这家书店不但离地铁站很近，但是书非常多。",
          "不但妹妹喜欢看漫画书，而且我也非常喜欢看。",
        ],
        answerIndex: 3,
        hints: [
          "Check TWO rules on every sentence: (1) 1 shared subject → Subject BEFORE **不但**; 2 different subjects → **不但** BEFORE Subject 1; (2) **不但** ALWAYS pairs with **而且**, never **但是**!",
          "Check **我 / 弟弟** (2 subjects), **小贩中心** (1 subject), **这家书店** (paired with **但是**!), and **妹妹 / 我** (2 subjects).",
        ],
        explanation:
          "**不但妹妹喜欢看漫画书，而且我也非常喜欢看。** correctly places **不但** before Subject 1 (**妹妹**) and **而且** before Subject 2 (**我**), plus **也**. The other three misplace **不但** after **我** (despite 2 subjects), misplace **不但** before single subject **小贩中心**, or pair **不但** with **但是**.",
      },
      {
        id: "sentence-patterns-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "combining-clauses",
        question:
          "A student wants to upgrade four choppy Year 7 sentences:\n*我喜欢科学课。科学课有一点儿难。科学课很有意思。我每天晚上复习科学。*\nWhich **2-sentence Band-1 upgrade** is 100% error-free?",
        options: [
          "我最喜欢科学课。虽然科学课有一点儿难，非常有意思，所以我复习科学每天晚上。",
          "我最喜欢科学课。虽然科学课有一点儿难，但是非常有意思，所以我每天晚上都在家复习科学。",
          "我最喜欢科学课。因为科学课比数学课很难，而且非常有意思，所以我每天晚上复习科学。",
          "我最喜欢科学课。科学课有一点儿难和非常有意思，所以每天晚上先我复习科学。",
        ],
        answerIndex: 1,
        hints: [
          "Scan each option for IGCSE red flags: missing **但是** after **虽然**, trailing time (**每天晚上**), **比…很难**, clause-level **和**, or **先** before Subject!",
          "Find the ONLY upgrade that pairs **虽然…但是…** + **所以** cleanly and keeps Time + Place before **复习科学**.",
        ],
        explanation:
          "**我最喜欢科学课。虽然科学课有一点儿难，但是非常有意思，所以我每天晚上都在家复习科学。** weaves superlative **最**, complete **虽然…但是…**, **所以**, and STPV (**每天晚上都在家复习科学**) with zero errors. The distractors drop **但是** + trail **每天晚上**, write **比…很难**, or use verb-linking **和** + **先我**.",
      },
    ],
  },
  {
    id: "sentence-patterns-m6",
    title: "MCQ Paper 6 — IGCSE 0547 Reading, Diagnostics & Synthesis",
    questions: [
      {
        id: "sentence-patterns-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "stpv-word-order",
        question:
          "How do you say *'The teacher teaches Chinese in the classroom at 9 a.m.'* in natural STPV order?",
        options: [
          "老师教中文在教室上午九点。",
          "老师上午九点教中文在教室。",
          "老师在教室教中文上午九点。",
          "老师上午九点在教室教中文。",
        ],
        answerIndex: 3,
        hints: [
          "Place **Time** (**上午九点**) and **Place** (**在教室**) BEFORE the verb **教中文** (*jiāo Zhōngwén*).",
        ],
        explanation:
          "**老师上午九点在教室教中文。** lines up **S (老师) + T (上午九点) + P (在教室) + V (教中文)** cleanly. Leaving **在教室** or **上午九点** after **教中文** copies English word order.",
      },
      {
        id: "sentence-patterns-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "bi-comparisons",
        question:
          "Which phrase means *'much more / a lot more'* and sits **after** the adjective in a **比** sentence?",
        options: ["很", "得多", "非常", "更"],
        answerIndex: 1,
        hints: [
          "Think of **热得多** (*much hotter*) and **冷得多** (*much colder*)!",
        ],
        explanation:
          "**得多** (*de duō*) attaches directly AFTER the adjective in **A + 比 + B + Adj + 得多** to quantify a large gap. **很** and **非常** are banned with **比**, while **更** (*even more*) sits *before* the adjective.",
      },
      {
        id: "sentence-patterns-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cause-contrast",
        question:
          "Which opening connector completes this cause-and-effect sentence? **______ 这家小贩中心的鸡饭非常好吃，所以每天中午都有很多人排队。**",
        options: ["虽然", "如果", "因为", "不但"],
        answerIndex: 2,
        hints: [
          "Look at the midpoint hinge **所以** (*therefore*) — which opening connector partners with **所以**?",
        ],
        explanation:
          "**因为** (*yīnwèi*, because) pairs with **所以** (*suǒyǐ*, therefore) to link cause (delicious chicken rice) to result (long queues every noon). **虽然** pairs with **但是**, **如果** pairs with **就**, and **不但** pairs with **而且**.",
      },
      {
        id: "sentence-patterns-m6-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "addition-simultaneous",
        question:
          "Which sentence correctly says *'We wash the fruit first, then eat it'*?",
        options: [
          "我们先洗水果，再吃。",
          "先我们洗水果，再吃。",
          "我们洗水果先，吃再。",
          "我们一边洗水果，一边吃。",
        ],
        answerIndex: 0,
        hints: [
          "Place **先** (*xiān*) AFTER the subject **我们** and BEFORE **洗水果**, and **再** (*zài*) before **吃**!",
        ],
        explanation:
          "**我们先洗水果，再吃。** follows **Subject + 先 + Verb 1，再 + Verb 2** accurately. Putting **先** ahead of **我们** (**先我们**) breaks Mandarin adverb order, and **一边…一边…** would mean eating while still washing!",
      },
      {
        id: "sentence-patterns-m6-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "combining-clauses",
        question:
          "Which connector means *'or'* in a calm **statement** (never in a direct choice question)?",
        options: ["还是", "不过", "或者", "而且"],
        answerIndex: 2,
        hints: [
          "Recall **周末我看书 ______ 听音乐。** (ends with **。**, NOT **？**).",
        ],
        explanation:
          "**或者** (*huòzhě*) expresses *'or'* in statements. **还是** (*háishi*) is reserved for choice questions, **不过** means *'however'*, and **而且** means *'moreover'*.",
      },
      {
        id: "sentence-patterns-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpv-word-order",
        question:
          "How do you say *'Tomorrow morning I will take the bus with Grandpa to Chinatown'* in natural Mandarin order?",
        options: [
          "我明天早上去牛车水坐公共汽车跟爷爷一起。",
          "我跟爷爷一起坐公共汽车去牛车水明天早上。",
          "我明天早上跟爷爷一起去牛车水坐公共汽车。",
          "我明天早上跟爷爷一起坐公共汽车去牛车水。",
        ],
        answerIndex: 3,
        hints: [
          "Line up **Subject (我) + Time (明天早上) + Companion (跟爷爷一起) + Transport (坐公共汽车) + Destination (去牛车水)**.",
          "Remember transport (**坐公共汽车**) MUST come BEFORE **去牛车水**!",
        ],
        explanation:
          "**我明天早上跟爷爷一起坐公共汽车去牛车水。** keeps Time, Companion, and Transport all ahead of **去牛车水**. Putting **去牛车水** before **坐公共汽车** wrongly implies going to Chinatown just to ride a bus there.",
      },
      {
        id: "sentence-patterns-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpv-word-order",
        question:
          "Why is **✗ 我昨天买了一本书在乌节路。** marked wrong on a Year 8 test?",
        options: [
          "Because the location phrase **在乌节路** must stand BEFORE the verb **买** (**我昨天在乌节路买了一本书**).",
          "Because the time word **昨天** must stand at the very end of the sentence.",
          "Because **一本书** cannot be the object of **买**.",
          "Because **在** should be replaced by the distance preposition **离**.",
        ],
        answerIndex: 0,
        hints: [
          "Look at what sits AFTER the verb + object (**买了一本书**).",
          "Where does **在 + Place** belong for an action like buying a book?",
        ],
        explanation:
          "In Mandarin STPV order, the place where an action happens (**在乌节路**) sits BEFORE the verb (**买**): **我昨天在乌节路买了一本书。** Putting **昨天** at the end would create a second error, and **离** measures distance rather than action location.",
      },
      {
        id: "sentence-patterns-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bi-comparisons",
        question:
          "Read: **伦敦的冬天常常下雪，很冷；新加坡的冬天不下雪，一年四季都很热。**\nWhich Mandarin sentence summarises this contrast accurately?",
        options: [
          "新加坡的冬天比伦敦的冬天不一样。",
          "新加坡的冬天跟伦敦的冬天很不一样。",
          "新加坡的冬天跟伦敦的冬天一样冷。",
          "伦敦的冬天没有新加坡那么冷。",
        ],
        answerIndex: 1,
        hints: [
          "To say *'A is different from B'*, use **A + 跟/和 + B + (很)不一样** — NEVER mix **比** with **不一样**!",
          "Also check the weather facts: London is snowy and cold, whereas Singapore is hot year-round.",
        ],
        explanation:
          "**新加坡的冬天跟伦敦的冬天很不一样。** uses **A + 跟 + B + 不一样** cleanly to summarise the snowy-vs-tropical contrast. **比…不一样** illegally pairs **比** with **不一样**, and the other two contradict the facts.",
      },
      {
        id: "sentence-patterns-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "bi-comparisons",
        question:
          "Three basketball players are all tall: **小明** is 172 cm, **大卫** is 178 cm, and **阿里** is 185 cm.\nComplete the sentence accurately: **大卫比小明 ______ 高，阿里 ______ 高。** (*David is even taller than Xiaoming, and Ali is the tallest.*)",
        options: [
          "很 ； 最",
          "最 ； 更",
          "非常 ； 更",
          "更 ； 最",
        ],
        answerIndex: 3,
        hints: [
          "Because Xiaoming is already tall (172 cm), which relative adverb (*even more*) IS allowed before **高** in a **比** clause?",
          "Which superlative adverb (*the most / -est*) marks Ali (185 cm) as the tallest of all three?",
        ],
        explanation:
          "**更** (*gèng*, even more) is grammatical inside **大卫比小明更高** because Xiaoming is already tall, while **最** (*zuì*, most) marks Ali as the superlative (**阿里最高**). **很** and **非常** are forbidden with **比**, and swapping **最** and **更** breaks both clauses.",
      },
      {
        id: "sentence-patterns-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cause-contrast",
        question:
          "Look at this flawed sentence: **✗ 如果明天天气凉快，就爸爸带我们去动物园。**\nWhat is the **ONLY** edit needed to make it 100% grammatical?",
        options: [
          "Replace **如果** with **因为**.",
          "Move **去动物园** in front of **爸爸**.",
          "Move the adverb **就** AFTER the subject **爸爸** (**爸爸就带我们去动物园**).",
          "Add **很** before **凉快**.",
        ],
        answerIndex: 2,
        hints: [
          "Check Clause 2: **就爸爸带我们去动物园** — what part of speech is **就**?",
          "Adverbs like **就** must stand AFTER the subject and BEFORE the verb!",
        ],
        explanation:
          "Moving **就** after **爸爸** produces **如果明天天气凉快，爸爸就带我们去动物园。**, obeying **如果…，Subject + 就 + Verb**. Replacing **如果** with **因为** destroys the conditional meaning, and **很** does not fix the misplaced **就**.",
      },
      {
        id: "sentence-patterns-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cause-contrast",
        question:
          "Read this student's diary entry:\n**今天早上我起床晚了，因为昨晚复习到十一点。虽然我没吃早饭就出门了，但是坐地铁很快，所以我没有迟到！**\nAccording to the entry, why was the student **NOT** late for school?",
        options: [
          "Because taking the MRT was very fast (**坐地铁很快**).",
          "Because they woke up very early and had a big breakfast.",
          "Because they skipped revising the night before.",
          "Because school started later than usual today.",
        ],
        answerIndex: 0,
        hints: [
          "Follow the final **但是…，所以…** chain: **但是坐地铁很快，所以我没有迟到**!",
          "Watch out for the earlier **因为** — that explains why they woke up late, NOT why they arrived on time!",
        ],
        explanation:
          "In **但是坐地铁很快，所以我没有迟到**, **所以** (*therefore*) directly links the fast MRT ride (**坐地铁很快**) to arriving on time (**没有迟到**). Confusing the first **因为** (revising until 11 p.m., which caused waking up late) with the final result is the classic comprehension trap.",
      },
      {
        id: "sentence-patterns-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "addition-simultaneous",
        question:
          "Choose the grammatically **correct** sentence for *'My younger sister likes drawing while listening to stories'*:",
        options: [
          "一边妹妹喜欢听故事，一边画画。",
          "妹妹喜欢一边听故事，一边画画。",
          "妹妹喜欢听故事一边，画画一边。",
          "妹妹一边喜欢听故事，画画一边。",
        ],
        answerIndex: 1,
        hints: [
          "Place **Subject + 喜欢** BEFORE the first **一边**!",
          "Put **一边** directly in front of BOTH active verbs (**听故事** and **画画**).",
        ],
        explanation:
          "**妹妹喜欢一边听故事，一边画画。** follows **Subject + (喜欢) + 一边 + Verb 1，一边 + Verb 2** cleanly. Putting **一边** before the subject (**一边妹妹…**) or after each verb (**听故事一边**) breaks the pattern.",
      },
      {
        id: "sentence-patterns-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "addition-simultaneous",
        question:
          "Why does **✓ 我买了苹果和香蕉。** earn full marks, while **✗ 星期天我打扫房间和洗衣服。** is marked wrong?",
        options: [
          "Because **和** can never appear in a sentence with a day of the week.",
          "Because **苹果和香蕉** should actually use **或者**.",
          "Because **和** ONLY joins nouns or pronouns (**苹果和香蕉**), NEVER two verb phrases (**打扫房间** + **洗衣服**).",
          "Because **洗衣服** can only be used with **一边…一边…**.",
        ],
        answerIndex: 2,
        hints: [
          "Compare the parts of speech around **和** in both sentences: nouns (*apples & bananas*) vs verbs (*clean room & wash clothes*)!",
          "Recall the #1 English trap with **和** (*hé*) from the guide.",
        ],
        explanation:
          "**和** (*hé*) only connects nouns or pronouns (**苹果和香蕉**). Linking two verb actions (**打扫房间** and **洗衣服**) requires a comma, **还**, or **先…再…** (**星期天我先打扫房间，再洗衣服。**).",
      },
      {
        id: "sentence-patterns-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combining-clauses",
        question:
          "How do you say *'My younger brother doesn't like eating spicy food, and I don't like it either'* with accurate **也** placement?",
        options: [
          "弟弟不喜欢吃辣的菜，我也不喜欢。",
          "弟弟不喜欢吃辣的菜，我不也喜欢。",
          "弟弟不喜欢吃辣的菜，我不喜欢也。",
          "弟弟不喜欢吃辣的菜，也我不喜欢。",
        ],
        answerIndex: 0,
        hints: [
          "In Mandarin, adverbs like **也** (*yě*) sit AFTER the subject (**我**) and BEFORE the negative predicate (**不喜欢**).",
          "Say *'I also not-like'* (**我也不喜欢**), never *'I not also like'* or *'…also'* at the end!",
        ],
        explanation:
          "**弟弟不喜欢吃辣的菜，我也不喜欢。** places **也** directly after Subject **我** and ahead of **不喜欢** (**也不** = *also not / neither*). **我不也喜欢**, **也我不喜欢**, and trailing **我不喜欢也** all break Mandarin adverb placement.",
      },
      {
        id: "sentence-patterns-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combining-clauses",
        question:
          "A shop assistant wants to ask politely: *'Would you like to buy the blue jumper or the red jumper?'* Choose the **ONLY** grammatical question:",
        options: [
          "您想买蓝色的毛衣还是红色的毛衣吗？",
          "您想买蓝色的毛衣还是红色的毛衣？",
          "您想买蓝色的毛衣或者红色的毛衣？",
          "您还是想买蓝色的毛衣红色的毛衣？",
        ],
        answerIndex: 1,
        hints: [
          "Direct choice questions use **还是** (*háishi*), NOT **或者** (*huòzhě*).",
          "NEVER tack **吗** onto the end of a **还是** choice question!",
        ],
        explanation:
          "**您想买蓝色的毛衣还是红色的毛衣？** forms a clean A-**还是**-B choice question without **吗**. Adding **吗** turns a choice question into a broken yes/no question, and **或者** belongs in statements rather than direct questions.",
      },
      {
        id: "sentence-patterns-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "stpv-word-order",
        question:
          "Inspect four attempts to translate *'Tomorrow afternoon I will revise history with Xiaoming in the library'*:\n1. **我明天下午跟小明一起在图书馆复习历史。**\n2. **明天下午我跟小明一起在图书馆复习历史。**\n3. **我跟小明一起在图书馆复习历史明天下午。**\n4. **我明天下午复习历史跟小明一起在图书馆。**\nWhich sentences are **grammatically natural** in Mandarin?",
        options: [
          "Sentence 1 only",
          "Sentences 1, 2, and 3",
          "Sentences 2 and 4 only",
          "Sentences 1 and 2 only",
        ],
        answerIndex: 3,
        hints: [
          "Recall the guide's Time flexibility rule: Time (**明天下午**) can sit right AFTER Subject (**我明天下午…**) OR be fronted BEFORE Subject (**明天下午我…**)!",
          "Can Time, Companion, or Place EVER stand AFTER the verb + object (**复习历史**)?",
        ],
        explanation:
          "Only Sentences 1 and 2 are natural: Mandarin allows Time either after Subject (**我明天下午…**) or fronted before Subject (**明天下午我…**), while keeping Companion (**跟小明一起**) and Place (**在图书馆**) ahead of **复习历史**. Sentence 3 trails Time at the end, and Sentence 4 trails Companion + Place at the end.",
      },
      {
        id: "sentence-patterns-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "bi-comparisons",
        question:
          "Read four clues about how long students take to get to school:\n- **小美** takes **20 minutes**.\n- **小强**比**小美**快**五分钟**。\n- **小丽**跟**小美**一样长。\n- **大卫**比**小美**慢**得多**，要**四十五分钟**。\nWhich Mandarin conclusion is **TRUE**?",
        options: [
          "小丽比小美慢一点儿，大卫比小强快。",
          "小强花的时间最短，大卫比小丽慢得多。",
          "大卫没有小强那么慢，小美花的时间最长。",
          "小美比小强快五分钟，而且跟大卫一样长。",
        ],
        answerIndex: 1,
        hints: [
          "Work out each student's exact journey time: Xiaomei = 20 min, Xiaoqiang = 20 − 5 = 15 min, Xiaoli = 20 min, David = 45 min!",
          "Compare all four times: **最短** (*shortest*) = 15 min (Xiaoqiang), while David (45 min) is much slower than Xiaoli (20 min).",
        ],
        explanation:
          "Xiaoqiang takes 15 minutes (**最短** = shortest), Xiaomei and Xiaoli both take 20 minutes (**一样长**), and David takes 45 minutes — much slower than Xiaoli (**大卫比小丽慢得多**). Reversing **小强比小美快五分钟** into *Xiaomei is faster* is a classic reading-comprehension trap.",
      },
      {
        id: "sentence-patterns-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cause-contrast",
        question:
          "Read this email from Singapore to a friend in Beijing:\n**亲爱的王强：新加坡现在比北京热得多，每天差不多三十二度。虽然有时下午会突然下大雨，但是雨停以后空气很凉快。如果你十二月来新加坡旅游，就一定要带雨伞和夏天的衣服，要不然出门会很不方便！**\nWhich statement is **NOT** supported by the email?",
        options: [
          "Singapore is currently much hotter than Beijing, around 32°C each day.",
          "Although sudden heavy rain can fall in the afternoon, the air feels pleasantly cool once the rain stops.",
          "December in Singapore is cold, so Wang Qiang must pack thick winter jumpers.",
          "If Wang Qiang visits in December without an umbrella, getting around will be very inconvenient.",
        ],
        answerIndex: 2,
        hints: [
          "Check what the writer specifically tells Wang Qiang to pack in **就一定要带雨伞和夏天的衣服**!",
          "Match every option against **三十二度**, **雨停以后空气很凉快**, and **要不然出门会很不方便**.",
        ],
        explanation:
          "The email explicitly tells Wang Qiang to bring an umbrella and **summer clothes** (**雨伞和夏天的衣服**), NOT thick winter jumpers, because Singapore is around 32°C even in December. All three other statements match the email's **比…得多**, **虽然…但是…**, and **如果…就…要不然** clauses accurately.",
      },
      {
        id: "sentence-patterns-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "addition-simultaneous",
        question:
          "Spot the **ONLY** complex sentence below that has **ZERO** connector, adverb, or subject-placement errors:",
        options: [
          "不但哥哥喜欢在东海岸公园跑步，而且姐姐也常常一边听音乐，一边在那里散步。",
          "哥哥不但喜欢在东海岸公园跑步，而且姐姐也喜欢骑自行车。",
          "因为今天下雨了，所以先我们在家做作业，再看电影。",
          "妈妈去巴刹买水果和做晚饭，所以晚饭非常好吃。",
        ],
        answerIndex: 0,
        hints: [
          "Check every sentence for: (1) two-subject **不但** before Subject 1, (2) **先** AFTER Subject, and (3) no verb-linking **和**!",
          "Verify whether **不但哥哥…，而且姐姐也常常一边听音乐，一边在那里散步** obeys every single rule.",
        ],
        explanation:
          "**不但哥哥喜欢在东海岸公园跑步，而且姐姐也常常一边听音乐，一边在那里散步。** places **不但** before Subject 1 (**哥哥**) and **而且** before Subject 2 (**姐姐**), puts **也常常** before the verbs, and uses **一边…一边…** for two active simultaneous actions. The others misplace **不但** after **哥哥** (with 2 subjects), put **先** before **我们**, or join two verb clauses with **和**.",
      },
      {
        id: "sentence-patterns-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "combining-clauses",
        question:
          "Compare two Year 8 IGCSE drafts:\n- **Draft A**: *我喜欢吃小贩中心的菜。鸡饭很好吃。鸡饭很便宜。我去小贩中心星期天。*\n- **Draft B**: **星期天中午，我跟家人一起去小贩中心吃午饭。虽然那里比大餐厅热闹一点儿，但是鸡饭不但非常好吃，而且价钱便宜得多！**\nWhy does Draft B earn top IGCSE 0547 Language marks?",
        options: [
          "Because Draft B puts the time word at the end and repeats short sentences.",
          "Because Draft B drops paired connectors like **但是** and **而且** to stay brief.",
          "Because Draft B inserts **很** inside every **比** comparison for emphasis.",
          "Because Draft B repairs the dangling time phrase into clean STPV order and weaves together three distinct structures (**虽然…但是…**, **比…一点儿 / 得多**, and **不但…而且…**).",
        ],
        answerIndex: 3,
        hints: [
          "Spot the grammar flaw in Draft A (**我去小贩中心星期天**) and count the distinct frames inside Draft B!",
          "Recall the IGCSE 0547 top-band rule: **STPV + at least 3 distinct connector/comparison frames** with zero **比 + 很** errors.",
        ],
        explanation:
          "Draft B fronts Time (**星期天中午**) + Companion (**跟家人一起**) in clean STPV order and combines **虽然…但是…**, **比…一点儿 / 便宜得多** (with no **很**!), and **不但…而且…** across two well-paced sentences. Dropping paired connectors, trailing time words, or inserting **很** with **比** would all lose IGCSE marks.",
      },
    ],
  },
];
