// Promo Shorts cut from the rendered long video (npm run shorts -- --project <id>).
// Each pick is a hand-made editorial call: it must open on a line that grabs
// on its own, and close on a complete payoff. Scene ids come from
// `npm run shorts -- --project <id> --list`.

import type { ShortSpec } from "../../../src/engine/shortsPlan";

export const SHORTS_CTA = "Full story on the channel";

export const SHORTS: ShortSpec[] = [
  // Batch 1 — 2026-12-11
  {
    // Shock number: one quarter beat a whole year → the tiny AI chip → orders already for 2027.
    id: "ai-chip-profit",
    hook: "One quarter beat Samsung's whole year",
    ranges: [["scene-001", "scene-001"], ["scene-003", "scene-003"], ["scene-065", "scene-065"]],
  },
  {
    // Paradox: Samsung wins on volume, Apple takes 75% of the profit with 9% of phones.
    id: "apple-profit-paradox",
    hook: "Samsung sold more phones. Apple won.",
    ranges: [["scene-036", "scene-038"]],
  },
  {
    // Strange story: macadamia nuts turn a plane around; one year, out in five months.
    id: "nut-rage",
    hook: "A bag of nuts turned a plane around",
    ranges: [["scene-102", "scene-105"]],
  },
];
