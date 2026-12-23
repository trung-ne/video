# Translation notes — video-023-ja-world-crisis (日本語)

Source: `video-017-en-world-crisis-v2` (English v2, approved + rendered, 169 scenes, 3,931 words,
21:35). Its `script.txt` is already trimmed of repetition and fact-checked
(`translation-notes.en.md`); meaning and nuance cross-checked against the Vietnamese original
(`projects/Why is the world in such a state of crisis right now/transcript.txt`).
Voice: Edge `ja-JP-KeitaNeural`, default speed, `--lang ja`.

## Shape

- 169 lines = 169 scenes, 1:1 with the source; every scene keeps its source id (`v2-001` …
  `v2-169`, set explicitly with `id:` because this project id has no `-v2` suffix). No scene
  was merged or split, so promo shorts can reuse the English picks by id.
- 10,095 characters of narration. です・ます体 throughout; full-width 、。「」！？ only.
- **One scene per line is a hard requirement for ja** (see "Pipeline constraints" below).

## Rút gọn

The English v2 was already cut by 12% against the Vietnamese (only real repetition removed).
The Japanese follows it without further cuts — every remaining line carries a new fact, example,
joke or step of the argument. Small tightenings inside lines only: the recap chain (v2-132)
uses short です・ます sentences; the "trade-offs" list (v2-155) is five short conditional sentences.

## Glossary

| English (source) | 日本語 |
|---|---|
| national / public debt | 国の借金 (spoken), 債務 (on cards) |
| Institute of International Finance (IIF) | 国際金融協会 (acronym dropped from narration) |
| bond yields | 国債利回り |
| central bank | 中央銀行 |
| aging population | 高齢化 |
| pensions / Social Security | 年金 / 社会保障年金 |
| retirement age | 定年 (and 定年延長 on screen) |
| globalization | グローバル化 |
| trade protectionism / tariffs | 保護貿易・保護主義 / 関税 |
| supply chain | サプライチェーン (on screen: 供給網) |
| one-child policy | 一人っ子政策 |
| geopolitical conflict | 地政学的な対立 |
| strategic reserves / stockpile | 戦略備蓄・戦略物資を備蓄 |
| counter-cyclical policy | 逆循環政策 |
| room to act (policy buffer) | 対応の余地 |
| bad loans | 不良債権 |
| renewable energy | 再生可能エネルギー |
| older voters | 高齢の有権者 (label: シルバー票) |

## Numbers (checked against source)

| Source (en) | 日本語 narration | On screen | Note |
|---|---|---|---|
| about 365 trillion dollars, mid-2026, IIF | およそ365兆ドル、2026年半ば、国際金融協会 | 365兆ドル / 世界の債務・2026年 | trillion = 兆 ✔ (IIF Global Debt Monitor Sep 2026: $365.5T end-H1 2026 — reused from en notes, not re-researched) |
| 310 percent of global GDP | 世界のGDPのおよそ310% | 310% / 世界GDP比 | |
| more than three dollars per dollar | 1ドルごとに3ドル以上 | 生産：1ドル / 借金：3ドル超 | |
| $6,000 vs $10,000 a month (vi: 30 vs 50 triệu) | 月30万円ほど / 月50万円 | 収入：月30万円 / 理想：月50万円 | localized to yen, same 3 : 5 ratio; 30万円 is a modest but real Japanese two-income take-home, 50万円 "comfortable" — not an FX conversion |
| $1M at 2% → $20K; 8% → $80K | 1億円を金利2%で → 年間200万円; 8%なら800万円 | 借入：1億円 / 2%→200万円 / 8%→800万円 / 4倍 | localized to a round yen figure; ×4 ratio kept |
| five more years | あと5年 | — | |
| ~7.2 trillion dollars since 1980 | 1980年以降…およそ7.2兆ドル | 7.2兆ドル / 1980年以降の災害損失 | cumulative figure, as decided for the en version (option b) |
| twenty years ago | 20年前 | — | |
| hundreds of countries | 200近い国 | — | "何百もの国" would overstate (~195 countries); same meaning, accurate count |

## Localization decisions

1. **Cat intro** uses the ja style-guide line: 「解説ネコです。今回は、この疑問に答えるために…お話しします。」
2. **Hurricanes → 台風** in the insurance example (v2-101…106). Same mechanism, the hazard
   Japanese homeowners know (fire-insurance premiums in Japan have risen repeatedly after
   typhoon losses). Kept as a hypothetical (「…とします」), so "the insurer stops selling" stays a
   thought experiment, not a claim about Japan.
3. **USD household/loan examples → yen** round numbers (see table). Global figures stay in ドル.
4. **Japan in the cold open** ("Japan is aging too") kept as one plain clause — no extra explanation
   for a Japanese audience. Nothing Japan-specific was added elsewhere.
5. **Older voters** → label 「シルバー票」 (the common Japanese term), narration stays neutral.
6. **"IIF"** dropped from narration (TTS would spell it out); 国際金融協会 is enough.
7. **Register**: calm です・ます; hype words avoided (no 衝撃/ヤバい). The politician joke kept as a joke
   (「選挙のあと、ずいぶん暇になるでしょうね」).
8. **"Later…" label** (v2-153) → 「また今度」 (no trailing ellipsis: TEXT_TRUNCATED).

## Kiểm chứng

No new facts were introduced, so nothing was re-researched; the en notes' checks (IIF $365T /
~310% of GDP; $7.2T disaster losses since 1980) apply unchanged. The only wording change with
factual content is "hundreds of countries" → 「200近い国」 (common knowledge: 193 UN members + a few).

## Pipeline constraints found for Japanese (shared code, not changed)

1. **Scene narration runs to the next whitespace.** `sourceExcerpt()` (src/ai/transcriptCoverage.ts)
   extends a scene's last token to the next whitespace character. Japanese has none inside a
   line, so a scene ending mid-line would swallow the rest of that line (duplicated TTS).
   Workaround: script.txt has exactly one scene per line.
2. **Tokens are punctuation-delimited clauses.** The tokenizer (`[\p{L}\p{N}]+…`) treats a whole
   clause between 、。 as one "word". Markers and beat `text` therefore must be whole clauses
   (start after 、。「, end before 、。！？). All 169 markers and every beat were checked this way.
3. **Subtitles.** `buildSubtitleCues()` (src/engine/storyboardCompiler.ts) only breaks cues at
   whitespace and Latin `.?!,;:`; a ja scene therefore becomes one cue of 30–130 characters, and
   the subtitle band clamps at 2 lines (~74 full-width chars). See the final report for how this
   was handled in this project.

## On-screen text (≤ ~8 full-width chars)

| Moment | Label / stat |
|---|---|
| Hook | また危機？ · インフレ / 戦争 / 原油高 / デフォルト |
| World tour | 米国：借金 · 欧州：高齢化 · 中国：不動産 · 日本：高齢化 |
| Family | 収入：月30万円 · 理想：月50万円 · 住宅ローン / カーローン / スマホ分割 / 旅行もカード |
| Global debt | 365兆ドル · 310% · 世界GDP比 · 生産：1ドル / 借金：3ドル超 |
| Interest example | 借入：1億円 · 2%→200万円 · 8%→800万円 · 4倍 |
| Aging / politics | 長生き / 少子化 · 年金カット / 定年延長 / 増税 / 給付カット · シルバー票 |
| Globalization | グローバル化 · 安い靴 / 利益アップ / 新しい雇用 · 関税 / 貿易障壁 / 補助金 |
| China | 中国 · 急速な高齢化 / 一人っ子政策 / 働き手不足 · 不動産会社 / 住宅購入者 / 地方政府 / 金融システム |
| War | 対立 · 高くつく · 防衛費アップ · 石油・ガス・穀物 |
| Climate | 気候 · 異常気象 · 7.2兆ドル · 保険料アップ / さらに値上げ / 補償なし |
| AI | 投資 / データセンター / 半導体 / AIモデル · 解決策 / 新たなコスト |
| Assets / young | 資産価格 · 資産格差 · 住宅価格 / 生活費 / 就職競争 / 将来不安 |
| Recap | 増幅 · つながり · 逆循環政策 · 打つ手なし |
| Bright spots | 太陽光・風力 · 明るい材料：AI · 韓国：低い出生率 / AIを推進 |

## Run status (2026-12-12)

- TTS: 169 scenes, total 31:02 (source en 21:35), ~325 chars/min at default speed (328 speech-only).
  Rough projections: `--speed 1.15` ≈ 27 min, `--speed 1.3` ≈ 24 min (Edge rate, not measured).
- Readings spot-checked via the Whisper transcript: numbers (365兆ドル, 310%, 1億円, 200万/800万円,
  月30万/50万円, 7.2兆ドル, 1980年, 200近い国), 一人っ子, 捻出, 歳出, 逆循環, 目減り, 板挟み — correct.
- **Compile blocked (shared code):** `SUBTITLE_ALIGNMENT_COVERAGE` — 36.0% ASR-matched tokens, minimum
  85%. Whisper emits ~1.2-char tokens for Japanese; canonical tokens are whole clauses (~12 chars);
  `align_words.py::fuzzy_monotonic_matches` pairs one token with one token at similarity ≥ 0.40, so
  long clauses never match. Needs a CJK path (character-level matching) in align_words.py.
  The gate runs regardless of `SUBTITLES`.
- Contact sheets in diagnostics/ come from `--diagnostic-estimated-timing` (timeline.estimated.json),
  rendered with language "ja" set on a scratch copy for the font. Review: clean; v2-046 and v2-100
  label fixes applied and re-shot.
