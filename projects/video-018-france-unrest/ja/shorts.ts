// Promo Shorts cut from the rendered Japanese long video
// (npm run shorts -- --project video-018-france-unrest/ja).
// Each opens on a line that grabs on its own and closes on a complete payoff.
// Scene ids from `npm run shorts -- --list`.

import type { ShortSpec } from "../../../src/engine/shortsPlan";

export const SHORTS_CTA = "続きはチャンネルで";

export const SHORTS: ShortSpec[] = [
  // Batch 1 — 2026-12-13
  {
    // Paradox hook: 500k marchers and a burning city hall, yet online it looked like GTA
    // → "memes are funny, reality is not". Skips the café clip to stay under 60s.
    id: "game-or-riot",
    hook: "ネットではゲーム、\n現実は暴動",
    ranges: [["scene-001", "scene-002"], ["scene-004", "scene-004"]],
  },
  {
    // Shock image: luxury stores looted "as a right", Paris clashes, then the 143-year-old
    // Limoges city hall burns and its 43 m clock tower collapses.
    id: "city-hall-fire",
    hook: "築143年の市庁舎が\n燃え落ちた夜",
    ranges: [["scene-014", "scene-017"]],
  },
  {
    // Empathy / inequality: half of schools short of teachers → merged classes, no desks,
    // power cuts → poor kids get rats, rich kids carry on as usual.
    id: "schools-without-teachers",
    hook: "先生もいない、\n机もない学校",
    ranges: [["scene-032", "scene-032"], ["scene-035", "scene-037"]],
  },
];
