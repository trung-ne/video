// Promo Shorts cut from the rendered Japanese long video
// (npm run shorts -- --project video-027-three-kingdoms/ja).
// Same three moments as the EN batch, trimmed for the longer Japanese narration so each stays
// near 50s. Scene ids from `npm run shorts -- --list` (one-to-one with the EN cut).

import type { ShortSpec } from "../../../src/engine/shortsPlan";

export const SHORTS_CTA = "続きはチャンネルで";

export const SHORTS: ShortSpec[] = [
  {
    // Story with a twist: "the only heroes are you and me", dropped chopsticks, thunder saves him.
    id: "heroes-over-wine",
    hook: "たった一言で\n命を落とす寸前",
    ranges: [["scene-006", "scene-010"]],
  },
  {
    // Counter-intuitive trick: 100,000 arrows made by the enemy, in three days.
    id: "straw-boats-arrows",
    hook: "矢を一本も作らず\n十万本を手に入れた",
    ranges: [["scene-034", "scene-037"]],
  },
  {
    // Bluff lesson: the Empty Fort Strategy.
    id: "empty-fort-bluff",
    hook: "城門を開け放ち\n敵を退けた策",
    ranges: [["scene-069", "scene-072"]],
  },
];
