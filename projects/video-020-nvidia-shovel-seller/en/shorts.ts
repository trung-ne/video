// Promo Shorts cut from the rendered long video (npm run shorts -- --project <id>).
// Each pick is a hand-made editorial call: it must open on a line that grabs
// on its own, and close on a complete payoff. Scene ids come from
// `npm run shorts -- --project <id> --list`.

import type { ShortSpec } from "../../../src/engine/shortsPlan";

export const SHORTS_CTA = "Full story on the channel";

export const SHORTS: ShortSpec[] = [
  // Batch 1 — 2026-12-12
  {
    // Shock number + comeback: one month of payroll, 249,000 chips returned, the "30 days" motto.
    id: "nvidia-near-death",
    hook: "Nvidia almost died in 1997",
    ranges: [["scene-001", "scene-001"], ["scene-019", "scene-024"]],
  },
  {
    // Universal explainer: why chips made for games ended up running AI.
    id: "gaming-chips-run-ai",
    hook: "Why AI runs on gaming chips",
    ranges: [["scene-045", "scene-047"]],
  },
  {
    // Counter-intuitive moat: the software, not the chip, plus the QWERTY analogy.
    id: "cuda-qwerty-moat",
    hook: "Nvidia's real moat isn't the chip",
    ranges: [["scene-081", "scene-081"], ["scene-083", "scene-085"]],
  },
];
