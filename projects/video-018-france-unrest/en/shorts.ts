// Promo Shorts cut from the rendered long video (npm run shorts -- --project <id>).
// Each pick is a hand-made editorial call: it must open on a line that grabs
// on its own, and close on a complete payoff. Scene ids come from
// `npm run shorts -- --project <id> --list`.

import type { ShortSpec } from "../../../src/engine/shortsPlan";

export const SHORTS_CTA = "Full story on the channel";

export const SHORTS: ShortSpec[] = [
  // Batch 1 — 2026-12-13
  {
    // Paradox: half a million marching, a city hall burning — and online it looked like GTA. Closes on "no reset button".
    id: "riots-like-a-video-game",
    hook: "France burned. The internet laughed.",
    ranges: [["scene-001", "scene-004"], ["scene-093", "scene-093"]],
  },
  {
    // Shock numbers: ~1,000 police injured, 2,400 arrests, 3,000 shops, €1.1B damage, Carrefour's profit hit.
    id: "riots-cost-billion",
    hook: "The €1.1 billion bill for one weekend",
    ranges: [["scene-026", "scene-029"]],
  },
  {
    // Strange fact + empathy: it started with schools missing teachers; poor kids get rats, rich kids carry on.
    id: "missing-teachers-spark",
    hook: "France's riots began in its schools",
    ranges: [["scene-032", "scene-037"]],
  },
];
