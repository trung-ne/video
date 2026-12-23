// Promo Shorts cut from the rendered Korean long video (npm run shorts -- --project <id>).
// Hand-picked for a Korean audience: nut rage / 삼성맨 are old news in Korea, so the picks
// lean on what Koreans rarely hear told end to end. Scene ids from `--list`.

import type { ShortSpec } from "../../../src/engine/shortsPlan";

export const SHORTS_CTA = "전체 영상은 채널에서";

export const SHORTS: ShortSpec[] = [
  // Batch 1 — 2026-12-12
  {
    // Disaster with a hard number: Note 7 fires → 2.5M recall → killed → ~$5.3B → 15% of a peak year.
    id: "note7-cost",
    hook: "폰 하나가 날린 돈 53억 달러",
    ranges: [["scene-040", "scene-044"]],
  },
  {
    // Underdog bet: $500K of his own money into a near-bankrupt chipmaker → world No. 1 DRAM in 1992.
    id: "dram-bet",
    hook: "사재 50만 달러의 베팅, 세계 1위로",
    ranges: [["scene-025", "scene-026"], ["scene-028", "scene-029"]],
  },
  {
    // Paradox + comment bait: Samsung sells its best screens to its rival — what if it stopped?
    id: "apple-screens",
    hook: "삼성은 왜 애플에 최고의 화면을 팔까?",
    ranges: [["scene-088", "scene-090"]],
  },
];
