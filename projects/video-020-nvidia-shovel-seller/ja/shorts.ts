// Promo Shorts cut from the rendered Japanese long video
// (npm run shorts -- --project video-020-nvidia-shovel-seller/ja).
// Same three moments as the EN batch, trimmed for the longer Japanese narration so each stays
// under ~60s. Each opens on a line that grabs on its own and closes on a complete payoff.
// Scene ids from `npm run shorts -- --list` (one-to-one with the EN cut).

import type { ShortSpec } from "../../../src/engine/shortsPlan";

export const SHORTS_CTA = "続きはチャンネルで";

export const SHORTS: ShortSpec[] = [
  // Batch 1 — 2026-12-13
  {
    // Shock number + comeback: one month of payroll, 249,000 chips returned, the "30 days" motto.
    id: "nvidia-near-death",
    hook: "倒産まであと30日。\nエヌビディアの原点",
    ranges: [["scene-001", "scene-001"], ["scene-019", "scene-019"], ["scene-021", "scene-022"]],
  },
  {
    // Universal explainer: why chips made for games ended up running AI.
    id: "gaming-chips-run-ai",
    hook: "AIがゲーム用チップで\n動く理由",
    ranges: [["scene-045", "scene-047"]],
  },
  {
    // Counter-intuitive moat: the software, not the chip, plus the QWERTY analogy.
    id: "cuda-qwerty-moat",
    hook: "本当の強みは\nチップじゃない",
    ranges: [["scene-081", "scene-081"], ["scene-084", "scene-085"]],
  },
];
