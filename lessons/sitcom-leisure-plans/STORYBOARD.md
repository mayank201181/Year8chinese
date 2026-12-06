# Storyboard — Tone Patrol · Ep 7: Free Time, Frequency & Weekend Plans (`sitcom-leisure-plans`)

8 scenes (~11.5–12.5 min), using `META["kit"] = ["sitcom", "zh"]` (`lib.js`, `kit.js`, `sitcom.js`, `zh.js`).
Recurring cast: Chloe (`chloe`), Lǎoshī Lin (`laoshi`), Tone (`tone`), Brush (`brush`), Bao (`bao`), Narrator (`narr`).
Every scene uses `zhDirector` (except `07_quiz.js`, which wraps `zhQuizScene`), keeps top-left `(x < 560, y < 100)` clear for the chapter tag, and renders Simplified Hanzi + tone-marked Pinyin + British English strictly from `lib/topics/leisure-plans/guide.ts`.

---

## 0. `cold`: Free Time, Frequency & Weekend Plans (`00_cold.js`, `card: False`)
**Layout & Art:** Room M4 Mandarin classroom (`zhClassroom`), confessional cutaways (`tone`, `brush`, `chloe`), and TONE PATROL Ep 7 title card (`zhTitle`) with full 5-cast lineup.
**Showpiece:** Chloe's giant smartphone screen showing her Friday WhatsApp Weekend Invite (Draft 1) with three bright message bubbles full of English word-order and past/future clashes, crossed out one by one with animated red X marks + `GRAMMAR ALERT!` stamp (`zhStamp`).
- `open`: Room M4 subtle zoom-in + location chip `Room M4 · Marina Cove School · Friday 3:45 pm`.
- `invite`: Chloe in Room M4 proudly sends Draft 1 on her smartphone card (3 bubbles: **我逛街在乌节路这个周末跟朋友！**, **我周末常常看了电影，上个周末我没去了公园！**, **这个星期六我打算去了圣淘沙，怎么样吗？** plus 1st-tone *yǒu kōng* badge).
- `tone`: Confessional on Tone (shocked + sweat + shake); red X #1 pops on Bubble 1 & *yǒu kōng* ("empty sky") alert flashes.
- `brush`: Confessional on Brush (shocked + sweat + shake); red X #2 pops on Bubble 2 (**常常看了** and **没去了**).
- `bao`: Bao in Room M4 (annoyed + shake); red X #3 pops on Bubble 3 (**打算去了** + **怎么样吗**), "Seen by everyone..." tick appears, and `GRAMMAR ALERT!` slams down.
- `laoshi`: Lǎoshī Lin in Room M4 with warm framing card introducing **这个周末你打算做什么？** and Mandarin's Stage-Before-Action design.
- `roadmap`: Confessional on Chloe with the 5-step Episode Roadmap card.
- `title`: Full-stage `TONE PATROL` Ep 7 Title Card (`zhTitle`) with all five cast puppets lined up along the bottom.

## 1. `activities`: Weekend activities & STPV order (`01_activities.js`)
**Layout & Art:** Alternates Room M4, Stage Spotlight (`zhStageBg`), and confessionals.
**Showpiece:** Animated **Stage-Before-Action (STPV) Theatre Strip** (`我 → 周末 → 去乌节路 → 逛街`) plus interactive Singapore Weekend Map pins (**乌节路**, **东海岸公园**, **圣淘沙**).
- `time`: Lǎoshī introduces **周末**, **空闲时间**, and **有空的时候** with a 4th-tone **kòng** vs 1st-tone **kōng** (empty sky) pitch badge (`zhHanziCard` + tone drop visual).
- `stpv`: Showpiece **STPV Stage-Before-Action Strip** (`1. SUBJECT 我` → `2. TIME 周末` → `3. PLACE 去乌节路` → `4. ACTION 逛街`) with ✓ **我周末去乌节路逛街** vs ✗ *我逛街在乌节路周末*.
- `media`: Bao presents screen & social leisure cards: **看电影** (electric shadow 1896 Shanghai + classifier **一部电影**), **看电视**, **上网**, and **跟朋友聊天** (separable verb-object alert: never *聊天朋友*!).
- `out`: Tone presents going-out & rest cards: **逛街** vs **买东西** (Tang-dynasty East/West market story + neutral **xi**), **去公园散步**, **去图书馆看书** (**馆** public venue), **在家休息**, and **睡懒觉**.
- `zaivsqu`: Brush presents `zhCompare` contrasting **在 + Place + Action** (**周末我在家上网**) vs **去 + Place + Action** serial-verb chain (**星期六我去乌节路逛街**).
- `clues`: Lǎoshī's Character Clue card: **休** (person **亻** leaning against tree **木**) + **馆** (**图书馆 / 博物馆**) + Singapore spots (**乌节路**, **东海岸公园**, **圣淘沙**).
- `worked`: Chloe walks through two worked STPV translations (**哥哥星期天在家休息** and **我周末去公园散步**) snapping into `zhPattern` blocks.

## 2. `frequency`: Frequency: 总是 to 从不 & 次 (`02_frequency.js`)
**Layout & Art:** Spotlight stage + classroom + confessionals.
**Showpiece:** Custom animated **0%–100% Frequency Thermometer / Spectrum Scale** showing rising fill bars across all 6 levels (**总是 100%**, **常常/经常 75%**, **有时候 50%**, **偶尔 20%**, **很少 10%**, **从不 0%**).
- `scale`: Showpiece 6-rung **0%–100% Frequency Scale** animates top-to-bottom as Lǎoshī ranks **总是** through **从不** with live mini examples.
- `slot`: Tone shows the pre-verbal lock (`zhPattern`: `Subject + Time + Frequency + 在/跟/去 + Verb` → **我周末常常跟朋友去看电影**) plus **有时候…，有时候…** double-clause upgrade.
- `nole`: Brush slams a `NO 了 WITH HABITS!` stamp (`zhStamp`) over `zhCompare` (**我周末常常看了电影** ✗ vs **我周末常常看电影** ✓) and warns against *常常我…*.
- `counts`: Lǎoshī reveals Rule 2: counted frequency with **次** (**post-verbal complement**) splitting verb-object **看电影** wide open into **看 + 两次 + 电影** (**我一个星期看两次电影**), highlighting **两次** NEVER *二次*.
- `meidou`: Bao highlights the **每天…都…** native glue (**爷爷每天都去公园散步**).
- `worked`: Chloe solves the worked unscramble (**看电视 / 很少 / 平时 / 我** → **我平时很少看电视**) and sister sentence (**妹妹从不玩手机**).
- `deeper`: Brush compares **从来不** (personal habit rule: **我从来不看恐怖电影**) vs **从来没…过** (past life experience: **我从来没看过恐怖电影**) via `zhCompare`.

## 3. `plans`: Future plans: 打算, 准备 & 先…再… (`03_plans.js`)
**Layout & Art:** Stage + classroom + confessionals.
**Showpiece:** Animated **Habit vs Plan Flip Card** + **4-Step Intention Ladder (`打算 / 准备 / 想 / 要`)** + **Two-Step Sequence Rail (`先 Action 1 → 再 / 然后 Action 2`)**.
- `flip`: Lǎoshī compares Sentence A (**我周末常常去游泳**) vs Sentence B (**这个周末我打算去游泳**) — highlighting that **去游泳** never changes endings!
- `verbs`: Bao climbs the 4-step **Intention Verb Ladder**: **打算** (plan to + noun bonus **你有什么打算？**), **准备** (prepare/get ready to), **想** (would like to), and **要** (going to / scheduled lesson **上钢琴课**).
- `negate`: Brush displays `zhCompare` for future negation (**我不打算去** ✓ vs *没打算* ✗; **我不想去** vs warning on **不要** = "Don't!"; plus **会** for weather **明天会下雨**, NOT chosen weekend plans!).
- `sequence`: Tone animates the **先…，再 / 然后…** Sequence Rail (**星期六我打算先做作业，再去商场买东西**) explaining forward-looking **再** vs past **又**.
- `xiantrap`: Brush slams `先 AFTER SUBJECT!` stamp over ✗ *先我做作业，再看电视* → ✓ **我先做作业，再看电视**.
- `worked`: Chloe builds two worked future sentences: **这个星期六我打算先做运动，再看电影** and **下个周末我们打算去圣淘沙** (noting optional **个** on **下个周末 / 下周末**).
- `contrast`: Lǎoshī shows the IGCSE routine-plus-plan upgrade (**平时…，可是这个周末我打算…**).

## 4. `invitations`: Together & invites: 跟…一起, 怎么样？ (`04_invitations.js`)
**Layout & Art:** Stage + classroom + confessionals.
**Showpiece 1:** Animated **`Subject + (Time) + 打算 + 跟 + Person + 一起 + Verb` Sentence Strip** sliding **跟我的朋友一起** out of the wrong English tail into the glowing pre-verbal slot!
**Showpiece 2:** Animated **Singapore Weekend Invite Chat-Bubbles** smartphone thread (3-step invitation + warm accept vs polite decline).
- `strip`: Showpiece **Sentence Strip** fixes ✗ *我打算去乌节路跟我的朋友* → ✓ **我打算跟我的朋友一起去乌节路**; **打算** stays before **跟…一起** (**这个星期六我打算跟美美一起去看电影**).
- `worked`: Chloe builds **这个星期天我打算跟家人一起去海边** and **我常常跟朋友一起打篮球** using `zhPattern`.
- `step12`: Showpiece **Weekend Invite Chat-Bubbles** open with Step 1 (**你这个星期六下午有空吗？**) and Step 2 (**我们一起去乌节路逛街，好吗？ / 我们一起去看电影，怎么样？**).
- `maerror`: Tone slams `NO 怎么样吗!` stamp over ✗ *我们一起去圣淘沙，怎么样吗？* → ✓ **…，怎么样？** or **…，好吗？**.
- `meet`: Brush adds Chat Bubble Step 3 (**我们下午两点在地铁站门口见面吧！**) and locks **在 + Spot** BEFORE separable **见面** (never *见面朋友*!).
- `accept`: Bao shows the green **Accept Warmly** chat-bubble replies: **太好了！**, **好主意！**, **没问题！几点见面？**, and **不见不散！**.
- `decline`: Lǎoshī shows the coral **Decline Politely & Save Face (面子)** chat-bubble replies: never blunt **不去**; use **不好意思，我有事**, **真不巧，那天我没有空**, and **我们改天再去吧！**.

## 5. `diary`: Past vs future weekends in Singapore (`05_diary.js`)
**Layout & Art:** Stage + classroom + confessionals.
**Showpiece:** Classical **Vertical Time Scroll** (`上个周末` UP → NOW → `下个周末` DOWN) + **Three-Timeframe Toolkit Board** + **Meimei's Annotated IGCSE Weekend Message**.
- `clash`: Lǎoshī exposes the broken student draft (✗ *上个周末我打算去了乌节路。这个周末我跟妈妈去了看电影。*) and separates completed **了** from future **打算**.
- `scroll`: Showpiece **Vertical Time Scroll** animates top-to-bottom: **上个周末** (above = past + **了 / 没**) → **平时周末** (present habit + **常常**, no 了) → **这个周末 / 下个周末** (below = future + **打算 / 不**, no 了).
- `pastneg`: Brush slams `NO 没…了!` stamp over ✗ *上个周末我没去了公园* → ✓ **上个周末下雨，所以我没去公园散步。**
- `opinions`: Bao unlocks top-band opinions & reasons with Singapore weekend scenes: **虽然上个星期天天气很热，但是我们玩得非常开心！** and **我希望这个星期六不会下雨，因为我们准备去东海岸公园野餐！** (plus **觉得**).
- `meimei`: Lǎoshī displays **Meimei's Two-Timeframe Message** with colour-coded highlights (Past **上个周末…复习了中文，没有出去玩** vs Future **这个周末有空，打算…看一部新电影，然后去吃冰淇淋**) answering both comprehension questions.
- `blueprint`: Chloe stacks the **4-Paragraph IGCSE 0547 Blueprint**: (1) Usual habit → (2) **上个周末** + opinion → (3) **这个周末** with **先…再…** → (4) Penpal question (**你呢？这个周末你打算做什么？**).

## 6. `recap`: Save yourself some marks (`06_recap.js`, `short: "★"`)
**Layout & Art:** Spotlight stage + classroom.
**Showpiece:** Animated **4 Memory Hooks Stack** + **6 Exam Trap Cards** + `EXAM READY!` stamp.
- `intro`: Lǎoshī frames 4 memory hooks + 6 exam traps.
- `hooks`: Bao's 4-row Memory Hooks panel (**休 = 亻+木**, Vertical Time **上 / 下**, Golden Lock **S-T-F-W-P-V**, 4th-tone **有空 kòng**).
- `t1`–`t6`: Six crisp numbered Exam Trap cards (**AVOID / FIX**) covering English end-piling & **先** position, separable **聊天 / 见面**, frequency **次 / 两次** & no **了** with **常常**, **怎么样吗** & rude **不去**, 4th-tone **有空**, and past **没去** vs future **打算去** (plus optional **个**). `EXAM READY!` stamp lands on `t6`.

## 7. `quiz`: Quick-fire quiz (`07_quiz.js`, `short: "?"`)
**Layout & Art:** `zhQuizScene` rotating starburst stage (auto-hides `outro` card cleanly before `sting1`), followed by the custom stinger overlay.
**Showpiece:** **Chloe & Bao's Version 2.0 Singapore Weekend Chat-Bubbles** phone panel — Chloe's spotless Friday invite + Bao's enthusiastic **太好了！不见不散！** reply + bubble tea (**奶茶**) banner + `完美! PERFECT!` stamp!
- `intro`: Chloe launches the 5 quick-fire questions.
- `q1/a1`..`q5/a5`: Five 4-second countdown questions testing (1) STPV + **去公园散步**, (2) Frequency **从不** & counted **看两次电影**, (3) Future **打算** + **先…再…**, (4) **跟朋友一起** + **怎么样？** + polite refusal **不好意思，我有事**, (5) Past negation **上个周末我没去公园** (no **了**!).
- `outro`: Lǎoshī sends learners to **Practise** for the Quick check, flashcards, and drills (auto-hidden before `sting1`).
- `sting1` & `sting2`: Callback to the Cold Open! Chloe hits send on Version 2.0 of her WhatsApp weekend invite, and Bao immediately replies accepting with **太好了！好主意！下午两点在地铁站门口见面吧 — 不见不散！** + Orchard Road bubble tea (**奶茶**)!
