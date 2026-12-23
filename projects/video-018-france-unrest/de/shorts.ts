// Promo Shorts cut from the rendered German long video (npm run shorts -- --project <id>).
// Hand-picked; scene ids from `npm run shorts -- --project video-018-france-unrest/de --list`.
// Same three topics as the en/ko/ja shorts.

import type { ShortSpec } from "../../../src/engine/shortsPlan";

export const SHORTS_CTA = "Das ganze Video auf dem Kanal";

export const SHORTS: ShortSpec[] = [
  // Batch 1 — 2026-12-16
  {
    // Hard numbers: 2400 arrests (Paris record 855) → 3000+ shops → ~1,1 Mrd. Euro → Carrefour profit hit.
    id: "riot-bill",
    hook: "Ein Wochenende: 1,1 Milliarden Euro",
    ranges: [["scene-027", "scene-029"]],
  },
  {
    // Inequality you can picture: half of schools short of teachers, merged classes, rats vs rich schools.
    id: "school-rats",
    hook: "Ratten an Frankreichs Schulen?",
    ranges: [["scene-032", "scene-032"], ["scene-035", "scene-037"]],
  },
  {
    // Universal/paradox: the right to protest, the escalating "take to the streets" joke, the bill, trust.
    id: "streets-again",
    hook: "Warum Frankreich so oft protestiert",
    ranges: [["scene-083", "scene-086"]],
  },
];
