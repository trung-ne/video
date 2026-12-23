// Promo Shorts cut from the rendered Korean long video (npm run shorts -- --project <id>).
// Same three stories as the English cut, re-trimmed for the Korean narration (Korean reads
// longer, so ranges are tightened to stay near 60s). Scene ids from `--list`.

import type { ShortSpec } from "../../../src/engine/shortsPlan";

export const SHORTS_CTA = "전체 영상은 채널에서";

export const SHORTS: ShortSpec[] = [
  // Batch 1 — 2026-12-13
  {
    // Shock number ($365T, 310% of GDP) → worked example in won: 10억 at 2% vs 8%, same debt, 4x the interest.
    id: "global-debt-365t",
    hook: "세계 빚 365조 달러, 왜 위험할까?",
    ranges: [["v2-023", "v2-026"], ["v2-030", "v2-032"]],
  },
  {
    // Concrete vicious circle: typhoons → premiums rise → insurers leave → nobody buys → price falls.
    id: "typhoon-insurance-spiral",
    hook: "태풍이 내 집값을 떨어뜨리는 과정",
    ranges: [["v2-101", "v2-105"]],
  },
  {
    // Empathy, universal reach: the house worth many times its price vs the young buyer → the chain → "rules set before they arrived".
    id: "game-rigged-young",
    hook: "청년에게 게임이 불리한 진짜 이유",
    ranges: [["v2-124", "v2-125"], ["v2-132", "v2-133"]],
  },
];
