// Promo Shorts cut from the rendered Korean long video (npm run shorts -- --project video-027-three-kingdoms/ko).
// Hand-made editorial picks (same moments as the en cut, trimmed to <= 60s for Korean pacing).
// Scene ids from `npm run shorts -- --project video-027-three-kingdoms/ko --list`.

import type { ShortSpec } from "../../../src/engine/shortsPlan";

export const SHORTS_CTA = "전체 영상은 채널에서";

export const SHORTS: ShortSpec[] = [
  // Batch 1 — 2026-12-18
  {
    // Twist story: "the only heroes are you and me", dropped chopsticks, thunder saves him.
    id: "heroes-over-wine",
    hook: "이 한마디에 목숨이 날아갈 뻔했다",
    ranges: [["scene-006", "scene-010"]],
  },
  {
    // Counter-intuitive trick: 100,000 arrows made by the enemy, in three days.
    id: "straw-boats-arrows",
    hook: "화살 10만 개, 한 개도 안 만들었다",
    ranges: [["scene-033", "scene-037"]],
  },
  {
    // Bluff lesson: the Empty Fort Strategy.
    id: "empty-fort-bluff",
    hook: "텅 빈 성이 대군을 물리친 방법",
    ranges: [["scene-069", "scene-072"]],
  },
];
