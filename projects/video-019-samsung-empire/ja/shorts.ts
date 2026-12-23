// Promo Shorts cut from the rendered Japanese long video
// (npm run shorts -- --project video-022-ja-samsung-empire).
// Picks chosen for a Japanese audience; each opens on a line that grabs on its own
// and closes on a complete payoff. Scene ids from `npm run shorts -- --list`.

import type { ShortSpec } from "../../../src/engine/shortsPlan";

export const SHORTS_CTA = "続きはチャンネルで";

export const SHORTS: ShortSpec[] = [
  // Batch 1 — 2026-12-12
  {
    // Japan angle: trainees learn in Japan → first TVs were Japanese tech with a Samsung badge
    // → a "reckless" DRAM bet against Toshiba → 1992, the student overtakes the teacher.
    id: "learned-from-japan",
    hook: "日本に学び、\n日本を抜いたサムスン",
    ranges: [["scene-021", "scene-021"], ["scene-024", "scene-024"], ["scene-028", "scene-029"]],
  },
  {
    // Shock story: Note 7 batteries catch fire → recall → flagship killed → $5.3B, 15% of a peak year.
    id: "note7-fire",
    hook: "スマホが燃えた。\n損失は53億ドル",
    ranges: [["scene-040", "scene-044"]],
  },
  {
    // Paradox: Apple doesn't learn from Samsung, it buys from it — would Samsung sabotage
    // Apple's screens? Ends on the question to the viewer.
    id: "apple-buys-samsung",
    hook: "iPhoneの画面を\n作るのはサムスン",
    ranges: [["scene-087", "scene-090"]],
  },
];
