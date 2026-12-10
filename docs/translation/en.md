# English (en) — script style guide

Voice: Kokoro `am_michael` (default) or Edge `en-US-GuyNeural`. Audience: US / UK / EU.
Reference: [video-015 script](../../projects/video-015-en-korea-leverage-full-v2/script.txt).
Common rules: [README.md](README.md).

## Voice and register

- Conversational explainer, like a calm friend who did the reading. Use "you" a lot; put
  the viewer in the story ("Say you have…", "Imagine you are…").
- Plain words over jargon. Introduce a term once, then explain it right away:
  "margin, simply put, borrowed money for investing."
- No hype words (insane, crazy, mind-blowing), no clickbait questions in every line.
- Contractions are fine and sound more natural ("it's", "don't"). Keep them consistent
  inside a video.
- Cat intro: **"I am the Cat, and this is the story of …"** (keep the channel line from
  video-015 unless the user changes the brand).

## Sentence shape

- 8–25 words per sentence; one line = one paragraph of 1–3 sentences.
- Vietnamese often stacks clauses with commas; in English split them into two sentences.
- Avoid starting many lines with "And" or "But" in a row. Vary with "Here is the problem.",
  "That is where…", "In other words…".
- Rhetorical questions work for section turns, at most two in a row.

## Numbers (what the TTS reads well)

| Write | Not | Why |
|---|---|---|
| `18 percent` | `18%` | spelled-out units are the safe choice (as in video-015) |
| `in 2026`, `the 1990s` | `'26`, `90s` | |
| `two thousand trillion won` or `nearly 2,000 trillion won` | `2.000.000 tỷ` style | use comma thousands separator, never dot |
| `one hundred million won` (for worked examples) | `100,000,000 won` | long digit strings are read digit by digit or garbled |
| `about 1.3 billion dollars` | `$1.3B` | no symbols or suffix abbreviations |

- Very large figures: prefer the unit word ("trillion") plus a small number. If a number
  is still hard to grasp, add a comparison ("close to the size of the whole economy").
- Korean / Japanese currency: "won", "yen" (lowercase, no symbol). Add a rough dollar
  equivalent the first time a big amount appears: "about 1.4 trillion dollars".

## Names and terms

- Korean / Japanese names in the order the English press uses (Lee Jae-myung, Shigeru
  Ishiba). Indices: KOSPI, KOSDAQ, Nikkei 225, TOPIX — keep as is.
- Local concepts: keep the local word in italics-free plain text, explain once —
  "a very unusual rental model called jeonse". After that just say "jeonse".
- Glossary: đòn bẩy = leverage · ký quỹ / margin = margin, margin trading · bán giải chấp =
  forced selling / margin call liquidation · nhà đầu tư cá nhân = retail investors ("ants"
  in Korea) · nợ hộ gia đình = household debt · lãi suất = interest rates · ngân hàng trung
  ương = central bank · bong bóng = bubble · suy thoái = recession · tiền mã hoá = crypto.

## On-screen text

- Max ~16 characters per label, 1–3 words, Title Case not needed — sentence case
  ("Household debt"). Stats: `-18%`, `₩1,900T`, `x2` are fine on screen (only the
  narration must avoid symbols).
- English runs longer than Vietnamese: shorten ("Lãi suất tăng" → "Rates up").

## Checklist

- [ ] No `%`, `$`, `B/T/M` abbreviations or dotted thousands in narration.
- [ ] Each local term explained once at first use.
- [ ] No line opens with a filler "So," / "Well,".
- [ ] Read every line aloud at speaking pace: no breath needed mid-sentence.
