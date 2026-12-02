# Lean pipeline (quality profile `lean`) — default for new videos

**Why it exists.** Since about video-007, about 105 aesthetic heuristics have been
blocking gates, and chunks are attested one at a time. The authoring agent began
optimizing those proxies instead of the video: scenes cut mid-sentence to meet word
caps, raw ASR read aloud by TTS, filler semantic fields, and icons blown up to hit
occupancy targets. The videos got worse and the runs got slower. The older
end-only-gate workflow (project `k`) produced better videos.

The lean profile keeps every check **reported**. Only rules that describe a
technically broken artifact still block (`src/ai/leanProfile.ts`:
`LEAN_HARD_RULES`). The visual gate is a human-readable review of real rendered
frames (contact sheets).

## Steps

1. **Edit the script first** — `projects/<id>/script.txt`.
   - Rewrite the ASR transcript into clean narration: fix misheard terms
     (Marin→margin, CPI→KOSPI, đoàn bảy→đòn bẩy), cut filler and repetition,
     and move the most shocking fact up as the cold open.
   - Keep `transcript.txt` as the raw source for reference.
2. **Author `storyboard-data.ts`.**
   - Use `export const QUALITY_PROFILE = "lean"` and `SCENES: LeanAuthoredScene[]`.
   - One scene = one whole idea (1–3 sentences, roughly 5–15 s). Never cut mid-sentence.
   - `marker` is a verbatim phrase from `script.txt`, not from the transcript.
   - Pick grammar, slots and pose for what *this sentence* says.
   - Use a few real beats (pose/prop swap at the word that motivates it) instead
     of beats added to satisfy a cadence count.
   - Semantic metadata (`visualRegister`, `semanticVisual`, `focalType`,
     `silentFrameTakeaway`, `focalOccupancyTarget`), `VISUAL_TREATMENT_PLAN` and
     `SECTIONS` are optional.
3. **Run the pipeline in one command** (build → TTS with retry → align → compile → contact sheets):
   ```bash
   npm run lean -- --project <id>                  # full run, stops before render
   npm run lean -- --project <id> --to build       # quick source check while authoring
   npm run lean -- --project <id> --from build     # after a storyboard fix (TTS/alignment cached)
   ```
   The manual commands it runs are listed below for debugging a single stage.

   **Build, then voice and align (manual equivalent):**
   ```bash
   npx ts-node scripts/build-storyboard.ts --project <id>
   npx ts-node scripts/storyboard-to-tts.ts --storyboard projects/<id>/storyboard.json
   PYTHONIOENCODING=utf-8 py -3.11 scripts/tts_edge.py --scenes projects/<id>/tts_scenes.json \
     --outdir public/audio/<id> --manifest projects/<id>/durations.json --voice vi-VN-NamMinhNeural
   PYTHONIOENCODING=utf-8 py -3.11 scripts/align_words.py --wav public/audio/<id>/voice.wav \
     --outdir projects/<id> --model small --lang vi --scenes projects/<id>/tts_scenes.json
   ```
   Edge TTS fails intermittently with `NoAudioReceived`. Re-run the same command;
   finished scenes are cached.
4. **Compile:**
   ```bash
   npx ts-node scripts/compile-storyboard.ts --storyboard projects/<id>/storyboard.json \
     --out projects/<id>/timeline.json --durations projects/<id>/durations.json \
     --words projects/<id>/words.json --alignment projects/<id>/alignment.json \
     --audio audio/<id>/voice.wav
   ```
5. **Visual review (the real quality gate):**
   ```bash
   npm run contact-sheet -- --project <id>            # ~1 s per still
   npm run contact-sheet -- --project <id> --scene scene-007,scene-012   # after a fix
   ```
   Hand the sheets to the `visual-reviewer` subagent (`.claude/agents/visual-reviewer.md`,
   fresh context, read-only) or open `diagnostics/<id>/contact/sheet-*.png` yourself and check each scene:
   - Does the picture say what the sentence says?
   - Is a character present and reacting where it should be?
   - Is anything cropped, overlapping or covered (a card over the cat)?
   - Is all text readable and spelled right, with no subtitle collision?
   - Is a photo used as a deliberate punch and not as wallpaper?

   Fix the scene in `storyboard-data.ts`. If the same defect appears in every
   scene of one grammar, fix the grammar in `src/engine/visualGrammars.ts`.
   Then rebuild/compile and re-shoot only those scenes.
6. **Render once:** `npm run render -- --project <id>`.
   - Schema, timing/provenance, spatial integrity, encoding and audio audits still block.
   - The director score, the pixel visual audit and reference saturation are printed
     as advisory. The report records `qualityProfile: "lean"`.
   - Pass `--strict` to enforce the strict profile on a lean timeline.

## What did not change

- Measured timing (TTS → alignment → compile) is unchanged.
- The canonical output path and the render staging/promotion are unchanged.
- Strict projects (without `QUALITY_PROFILE`) behave exactly as before.
- No chunk plan is needed. A lean video is reviewed as a whole.
