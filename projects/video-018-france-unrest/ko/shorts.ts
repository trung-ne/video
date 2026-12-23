// Promo Shorts cut from the rendered Korean long video (npm run shorts -- --project <id>).
// Hand-picked; scene ids from `npm run shorts -- --project video-018-france-unrest/ko --list`.

import type { ShortSpec } from "../../../src/engine/shortsPlan";

export const SHORTS_CTA = "전체 영상은 채널에서";

export const SHORTS: ShortSpec[] = [
  // Batch 1 — 2026-12-13
  {
    // Hard numbers: 2,400 arrests (Paris record 855) → 3,000+ shops → ~€1.1B → Carrefour profit hit.
    id: "riot-bill",
    hook: "주말 한 번의 청구서: 11억 유로",
    ranges: [["scene-027", "scene-029"]],
  },
  {
    // Inequality you can picture: half of schools short of teachers, merged classes, rats vs rich schools.
    id: "school-rats",
    hook: "프랑스 학교에 쥐와 바퀴벌레가?",
    ranges: [["scene-032", "scene-032"], ["scene-035", "scene-037"]],
  },
  {
    // Universal/paradox: the right to protest, the escalating "take to the streets" joke, the bill, trust.
    id: "streets-again",
    hook: "프랑스는 왜 툭하면 거리로 나갈까?",
    ranges: [["scene-083", "scene-086"]],
  },
];
