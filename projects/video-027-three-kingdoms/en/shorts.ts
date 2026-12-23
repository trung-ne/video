// Promo Shorts cut from the rendered long video (npm run shorts -- --project <id>).
// Each pick is a hand-made editorial call: it must open on a line that grabs
// on its own, and close on a complete payoff. Scene ids come from
// `npm run shorts -- --project <id> --list`.

import type { ShortSpec } from "../../../src/engine/shortsPlan";

export const SHORTS_CTA = "Full story on the channel";

export const SHORTS: ShortSpec[] = [
  // Batch 1 — 2026-12-13
  {
    // Story with a twist: "the only heroes are you and me", dropped chopsticks, thunder saves him.
    id: "heroes-over-wine",
    hook: "One sentence almost got him killed",
    ranges: [["scene-004", "scene-010"]],
  },
  {
    // Counter-intuitive trick: 100,000 arrows made by the enemy, in three days.
    id: "straw-boats-arrows",
    hook: "100,000 arrows without making one",
    ranges: [["scene-033", "scene-037"]],
  },
  {
    // Bluff lesson: Empty Fort, then the universal house-buying example.
    id: "empty-fort-bluff",
    hook: "Never look like you need the deal",
    ranges: [["scene-069", "scene-072"], ["scene-080", "scene-081"]],
  },
];
