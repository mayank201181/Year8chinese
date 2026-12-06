# Storyboard — Tone Patrol · Ep 1: Self-Introduction, Family & Daily Routine (`sitcom-greetings-routine`)

8 scenes (~1,800 spoken words, ~11.5–12.5 minutes). Uses `engine/lib.js`, `engine/kit.js`, `engine/sitcom.js`, and `engine/zh.js` (`ZH_CAST`: `chloe`, `laoshi`, `tone`, `brush`, `bao`, plus `narr` off-screen). Stage 1200 × 750; top-left (`x < 560, y < 100`) kept clear for chapter tag; cast on left (`x ~ 205–265`), Hanzi/Pinyin/diagram cards on right (`x ~ 765–785`).

---

## 00_cold (`cold`): Self-Introduction, Family & Daily Routine (Cold Open, `card: False`)
Layout: `zhClassroom` (Room M4, Marina Cove School, Singapore) → confessional cutaways (`tone`, `brush`, `bao`) → `zhTitle` card with all 5 cast lined up along bottom.
Showpiece: Chloe's **3-Disaster Self-Introduction Speech Card** with animated red crosses + **WORD ORDER ALERT!** stamp.
- `open`: Room M4 establishing zoom + location chip (`Room M4 · Marina Cove School · Singapore`).
- `speech`: Chloe proudly holds up her 3-disaster speech card (1: `你好` + `我是十三岁`; 2: `四个狗` + `我不有哥哥`; 3: `起床在六点半每天早上`), lower-third for Chloe.
- `tone`: Tone confessional (sweating, headphones rattling) — red cross hits Panel 1 (`我是十三岁` — illegal `是` before age!) + lower-third for Tone.
- `brush`: Brush confessional (dramatic shock) — red cross hits Panel 2 (`四个狗` / `我不有哥哥` — wrong classifier + illegal `不有`!) + lower-third for Brush.
- `bao`: Bao in classroom — red cross hits Panel 3 (`起床在六点半每天早上` — English word order + illegal `在`!) + **WORD ORDER ALERT!** stamp + lower-third for Bao.
- `laoshi`: Lǎoshī Lin calmly welcomes Room M4 to the foundations of Year 8 Mandarin (Tanglin / IGCSE 0547) + lower-third for Lǎoshī Lin.
- `roadmap`: Five-pillar roadmap card (Greetings & ID · Family & Pets · Clock Times · Daily Routine · Full Self-Intro).
- `title`: **TONE PATROL** title card (`Episode 1: Self-Introduction, Family & Daily Routine`) + all 5 cast characters smiling along bottom.

---

## 01_greetings (`greetings`): Greetings, name, nationality & grade
Layout: `zhClassroom` / `zhStageBg` + confessional (`tone`, `chloe`).
Showpiece: **Animated In-Situ Question Slot Swapper** (`你 | 是 | 哪国人？` flipping directly into `我 | 是 | 新加坡人。` with zero scrambling) + **您 = 你 + 心 (Heart)** mnemonic spotlight.
- `greet`: Greeting table card (`你好`, `您好`, `早上好`, `下午好`, `晚上好`, `再见`, `明天见`) + **您 = 你 + 心** ("put your teacher on your heart") pop-out.
- `sandhi`: Tone sandhi contour visual (`你好`: 3rd + 3rd → spoken *ní hǎo*; `不客气`: `不` rises to *bú* before 4th-tone `客`).
- `insitu`: Custom SVG **In-Situ Swapper** showing `你叫什么名字？` ↔ `你叫大卫。` and `你是哪国人？` ↔ `你是新加坡人。` keeping identical slot order, plus `哪` (mouth radical `口`) vs `那` warning.
- `surname`: `zhHanziCard` highlighting surname-first (`姓` first): `我姓林，叫林美美。` + Singapore examples (`林俊杰`, `陈老师` — never `老师陈`).
- `profile`: `zhPattern` strip for nationality, living in Singapore, age & grade: `我是英国人，可是我住在新加坡。` / `我今年十二岁，上八年级。`
- `worked`: Worked example card for Chen Ming (`陈明`, 13, Year 8): `老师您好！我叫陈明，今年十三岁，上八年级。`
- `shiban`: `zhCompare` card: ✗ `我是十三岁` / `我是高兴` vs ✓ `我十三岁` / `我很高兴` (**是** for nouns ONLY!).
- `particles`: Dual-badge card contrasting **吗** (yes/no only: `你是中国人吗？`, NEVER with `什么/几/哪`!) vs **呢** (topic bounce-back: `我十二岁，你呢？`).

---

## 02_family (`family`): Family members & pets
Layout: `zhStageBg` / `zhClassroom` + confessional (`brush`, `bao`).
Showpiece: **Custom SVG Family-Tree Hanzi Tiles** (grandparents → parents → older/younger siblings + pet puppy/cat) with animated radical callouts (`家 = 宀 + 豕`, `妹 = 女 + 未`, `妈 = 女 + 马`).
- `tree`: Animated **Family-Tree Hanzi Tiles** (`爷爷/奶奶`, `爸爸/妈妈`, `哥哥/弟弟`, `姐姐/妹妹`) showing older/younger built into every sibling word.
- `radicals`: Radical breakdown card: `家` (roof `宀` + pig `豕` = settled home), `妹` (`女` + `未` not yet grown), `妈` (`女` + `马` sound clue — phono-semantic compound).
- `classifiers`: Three-pillar classifier showcase: **口** (household headcount: `我家有五口人`, `一口人`), **个** (individual people: `一个哥哥`, `两个妹妹`), **只** (pets + `养`: `我家养了两只猫和一只狗`).
- `headcount`: Worked example card with listing comma `、` (*dùnhào*) and headcount tick-off (`1+1+1+1 = 4`): `我家有四口人：爸爸、妈妈、妹妹和我。我家养了一只狗。`
- `meiyou`: Giant `zhCompare` card: ✗ `我不有弟弟` vs ✓ `我没有弟弟` + **NEVER 不有!** stamp.
- `hetrap`: `zhCompare` card: ✗ `我有一个哥哥，和他十五岁。` vs ✓ `我有一个哥哥，他十五岁。` (`和` joins NOUNS ONLY — use comma / `也` / `还有` for clauses!).
- `pronouns`: Bonus writing check: `他` (he, person radical `亻`) vs `她` (she, female radical `女`) so mum and sisters never lose marks.

---

## 03_clock (`clock`): Telling the clock time
Layout: `zhStageBg` + confessional (`tone`, `chloe`).
Showpiece: **Custom Animated SVG Mandarin Clock Face** whose hour and minute hands physically sweep across `两点` (2:00), `六点零五分` (6:05), `七点一刻` (7:15), `七点半` (7:30), `八点三刻` (8:45), and `差五分八点` (7:55) with glowing quarter markers!
- `ask`: Clock face appears asking `现在几点？` + Big-to-Small Zoom ladder (`每天 → 早上/下午/晚上 → 点 → 分/半/刻`).
- `periods`: 5-band day-arc card (`早上` 6:00–8:59 · `上午` 9:00–11:59 · `中午` 12:00–12:59 · `下午` 1:00–5:59 · `晚上` 6:00–11:59) showing period always BEFORE the hour.
- `liang`: `zhCompare` card: ✗ `二点` vs ✓ `两点` (2:00 = `两点`, while 12:00 stays `十二点` and :20 stays `二十分`).
- `quarters`: Animated Clock Face sweeping to :05 (`六点零五分`), :15 (`七点一刻` — ancient water-clock notch `刂`), :30 (`七点半`), :45 (`八点三刻`).
- `cha`: Animated Clock Face sweeping to 7:55 (`差五分八点`) and 7:50 (`差十分八点`) with glowing red subtraction arc showing "short of 8 o'clock — NOT 8:05 / 8:10!" + **SUBTRACT!** stamp.
- `worked`: Worked examples card: (a) 2:30 pm → `下午两点半`; (b) 7:50 am → `早上七点五十分` / `早上差十分八点`; (c) 3:15 pm → `下午三点一刻`.
- `mrt`: Singapore real-world card (`乌节` Orchard / `金文泰` Clementi MRT morning commute: `每天早上七点一刻`).

---

## 04_routine (`routine`): School-day routine & STPV order
Layout: `zhClassroom` / `zhStageBg` + confessional (`chloe`, `brush`).
Showpiece: **Animated STPV Mandarin Routine Train** (`1. SUBJECT 我 → 2. TIME 下午五点 [NO 在!] → 3. PLACE 在家 → 4. ACTION 做作业`) with locomotive wheels rolling and `在` bounced cleanly onto the Place carriage!
- `crash`: Chloe's broken sentence (`我起床在六点半每天早上`) explodes into red warning tiles → rebuilt into `我每天早上六点半起床。`
- `train`: **STPV Routine Train** (`Subject → Time [Big→Small] → Place → Action Verb`): "Set the stage before filming the action!"
- `zaitrap`: `zhCompare` card: ✗ `我在下午五点做作业` / `我做作业下午五点` vs ✓ `我下午五点在家做作业。` (`在` = PLACES only, NEVER clock times!).
- `morning`: Morning timeline strip with character clues (`早` = sun `日` over horizon `十`): `起床` → `刷牙洗脸` (drop "my"!) → `吃早饭` (never drop `吃`!).
- `school`: School & evening strip with `睡` (drooping eye `目` + `垂`): `上学` → `开始上课` → `放学` → `回家` (never `回在家`!) → `做作业` → `睡觉`.
- `liheci`: Separable verb-object (`离合词`) split-open visual: `上课` splits to `上中文课`; `睡觉` splits to `睡午觉` (noon nap!).
- `unscramble`: Worked block unscramble: `吃早饭 / 我 / 七点一刻 / 每天早上` sliding into `我每天早上七点一刻吃早饭。` + `我晚上九点半睡觉。`

---

## 05_selfintro (`selfintro`): Putting a full self-introduction together
Layout: `zhStageBg` / `zhClassroom` + confessional (`laoshi`, `bao`).
Showpiece: **5-Pillar 80-Character Self-Introduction Flow** (`1. Name → 2. Profile → 3. Family → 4. Routine → 5. Sign-off`) connected by glowing glue pills (`可是`, `还`, `先…然后…`, `…以后`).
- `compare`: Side-by-side Version 1 (choppy `我…我…我…` x7) vs Version 2 (fluent Year 8 model with connectors).
- `diet`: "Pronoun Diet" card explaining Mandarin's topic-prominent flow: establish `我` once, then carry it smoothly across commas!
- `pillars1`: Pillars 1–3 of the 5-part blueprint: Greeting & Name (`大家好！我姓陈，叫陈明。`), Profile (`今年十三岁，是英国人，现在住在新加坡，上八年级。`), Family & Pets (`我家有四口人：爸爸、妈妈、姐姐和我。我家还养了一只小猫。`).
- `pillars2`: Pillars 4–5 of the blueprint: Routine (`每天早上六点半起床，七点吃早饭，七点半去上学，下午三点半放学。`) + Sign-off (`认识你们我很高兴！你呢？`).
- `connectors`: 4 Connector Upgrade tiles: `可是/但是` (but), `还` (also), `先…然后…` (first… then…), `…以后` (AFTER the event: `放学以后`, NEVER `以后放学`!).
- `upgrade`: Worked upgrade card merging 2 choppy sentences into `我下午三点半放学，四点一刻回家做作业。` / `下午三点半放学以后，我四点一刻回家做作业。` + IGCSE bullet tick-off check.

---

## 06_recap (`recap`): Save yourself some marks (short: `★`)
Layout: `zhStageBg` → `zhClassroom`.
Showpiece: **4 Visual Character Mnemonics + STPV Hook Stack** followed by 6 numbered red/gold Exam Trap cards and a **TONE PATROL READY!** stamp.
- `intro`: Recap intro banner.
- `hooks`: 5 Memory Hooks stack (`您 = 你+心`, `家 = 宀+豕`, `妹 = 女+未`, `早/睡` clues, `S·T·P·V` train).
- `t1`: Trap 1: No `是` before age/adjectives; no `吗` with `什么/几/哪`; `哪` needs mouth radical `口`!
- `t2`: Trap 2: Always `没有` (never `不有`); `和` joins nouns ONLY, never clauses!
- `t3`: Trap 3: Include `和我` in family headcount; check `他` (`亻`) vs `她` (`女`)!
- `t4`: Trap 4: `两点` (never `二点`), period before hour, and `差十分八点` = **7:50** (not 8:10)!
- `t5`: Trap 5: Zero `在` before clock time, keep `吃` in `吃早饭`, clean `回家` (never `回在家`)!
- `t6`: Trap 6: `…以后` goes AFTER the event (`放学以后`, never `以后放学`) + **TONE PATROL READY!** stamp.

---

## 07_quiz (`quiz`): Quick-fire quiz (short: `?`)
Layout: `zhQuizScene(S)` with rotating gold rays, animated podium cast, countdown ring (`pause: 4.0` per question), automatic hide of `outro` before `sting1`.
Showpiece: Stinger reveals **Chloe's v2.0 Self-Introduction Card** (every single Cold Open disaster fixed!) stamped **完美！ PERFECT!** by Bao.
- `intro`: Quiz splash + rules.
- `q1` / `a1`: Polite teacher greeting + "I am 13 this year" (`老师您好！我今年十三岁。`).
- `q2` / `a2`: Three classifiers (`口`, `个`, `只`) + "I don't have a younger brother" (`我没有弟弟。`).
- `q3` / `a3`: `差五分八点` (= 7:55) + 2:15 pm (`下午两点一刻`).
- `q4` / `a4`: Unscramble Chloe's cold-open sentence into STPV (`我每天早上六点半起床。`).
- `q5` / `a5`: "After finishing school" (`放学以后` — `以后` goes AFTER!).
- `outro`: Head to **Practise** for Quick check, flashcards, and self-introduction drills.
- `sting1` / `sting2`: Callback stinger — Chloe unveils her spotless v2.0 speech card; Bao stamps it **完美！ PERFECT!** and invites Room M4 for hawker-centre buns at `下午三点半`!
