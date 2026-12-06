# Tone Patrol — Year 8 Chinese Sitcom Bible

## Show Premise
**Tone Patrol** is a mockumentary school comedy set in **Room M4 (Mandarin Club)** at Marina Cove School in Singapore. Five quirky characters — two humans and three animated Mandarin-study props — survive Year 8 Mandarin (Tanglin / Cambridge IGCSE 0547 pathway) without calling someone's mother a horse or putting the time word at the end of the sentence.

## Cast & Voices (Kokoro TTS)
| Key | Name | Voice | Role & Voice Colour |
|---|---|---|---|
| `chloe` | Chloe | `af_bella` | Year 8 student. Confident until the word order flips or a tone slips; speaks English-order Mandarin first so Lǎoshī can fix it. (`#F4A261`) |
| `laoshi` | Lǎoshī Lin | `bf_emma` | Calm, warm Mandarin teacher who turns every grammar trap into one crystal-clear pattern. (`#2EC4B6`) |
| `tone` | Tone | `am_puck` | Bouncy pitch-contour mascot wearing headphones. Obsessed with tones, numbers, and catching English word-order smuggling. (`#FF6B8B`) |
| `brush` | Brush | `bm_george` | Theatrical calligraphy brush who guards measure words, particles (`了`, `过`, `不/没`), and paired connectors (`因为…所以…`). (`#A882FF`) |
| `bao` | Bao | `af_sky` | Cheerful steamed-bun mascot who connects every lesson to hawker centres, fruit stalls, hobbies, and real Singapore life. (`#FFD166`) |

## Language & Kokoro TTS Rules (CRITICAL)
1. **On screen (`cap` and SVG cards):** ALWAYS display exact **Simplified Hanzi + tone-marked Pinyin + English meaning** straight from the topic's `guide.ts` (e.g. `你好 (nǐ hǎo) — hello`). NEVER use single `*` italics or backticks in `cap` or SVG strings (`**bold**` only).
2. **Spoken narration (`say`):** Kokoro is an English TTS engine. NEVER put Chinese characters (Hanzi) or obscure diacritics inside `say`! Speak fluent, lively English and spell out Mandarin words phonetically (e.g. `"nee how"`, `"woah shyee-hwan"`, `"boo"`, `"may-yo"`, `"laow-sher"`, `"le"`, `"gwo"`, `"bee"`) so Kokoro reads them smoothly and Whisper `check_audio.py` verifies them cleanly.
3. **Every word, sentence pattern, classifier, and grammar rule** comes STRICTLY from `lib/topics/<topic>/guide.ts`.
4. **Explain every grammar term the first time** (e.g. "a measure word — the little counting word Mandarin puts between a number and a noun"), keeping tone warm and Year 8 friendly.

## Visual Kit (`zh.js` — set `META["kit"] = ["sitcom", "zh"]`)
- `zhDirector(S)` — Full mockumentary director (`d.add`, `d.who`, `d.shot`, `d.mood`, `d.look`, `d.lower`, `d.pop`, `d.shake`, `d.upd`).
- `zhTitle(parent, epLine)` — Cold-open/title card for **TONE PATROL**.
- `zhClassroom(parent)` & `zhStageBg(parent)` — Room M4 Mandarin chalkboard classroom & spotlight stage.
- `zhCast(parent, kind, o)` — Animated cast puppets (`chloe`, `laoshi`, `tone`, `brush`, `bao`) with talking mouths & expressions.
- `zhCard(parent, text, o)`, `zhHanziCard(parent, hanzi, pinyin, english, o)`, `zhPattern(parent, title, blocks, o)`, `zhCompare(parent, left, right, o)`, `zhStamp(parent, text, col)`.
- `zhQuizScene(S, o)` — Built-in quick-fire quiz finale (`q1`/`a1`..`q5`/`a5`, `outro`, `sting1`).
