// Promo Shorts cut from the rendered long video (npm run shorts -- --project <id>).
// Each pick is a hand-made editorial call: it must open on a line that grabs
// on its own, and close on a complete payoff. Scene ids come from
// `npm run shorts -- --project <id> --list`.

import type { ShortSpec } from "../../../src/engine/shortsPlan";

export const SHORTS_CTA = "Full story on the channel";

export const SHORTS: ShortSpec[] = [
  // Batch 1 — 2026-12-11
  {
    // Shock number ($365T, 3x world GDP) → worked example: same debt, 4x the interest.
    id: "global-debt-365t",
    hook: "The world now owes $365 trillion",
    ranges: [["v2-023", "v2-026"], ["v2-030", "v2-032"]],
  },
  {
    // Concrete example and vicious circle: storms → insurance pulls out → prices fall.
    id: "storm-insurance-spiral",
    hook: "How storms can sink your home's value",
    ranges: [["v2-100", "v2-106"]],
  },
  {
    // Empathy, universal reach: the house now worth many times its price vs the young buyer; "rules written before they arrived".
    id: "game-rigged-young",
    hook: "Why the game feels rigged for the young",
    ranges: [["v2-124", "v2-126"], ["v2-132", "v2-133"]],
  },
];
