// Promo Shorts cut from the rendered Japanese long video
// (npm run shorts -- --project video-017-world-crisis/ja).
// Scene ids are shared with the English version (v2-001 … v2-169); the picks follow the
// en batch but are trimmed to 25–60s for the slower Japanese read. Each opens on a line
// that grabs on its own and closes on a complete payoff.

import type { ShortSpec } from "../../../src/engine/shortsPlan";

export const SHORTS_CTA = "続きはチャンネルで";

export const SHORTS: ShortSpec[] = [
  // Batch 1 — 2026-12-13
  {
    // Shock number ($365T, 310% of world GDP, $3 of debt per $1 produced) → worked yen
    // example: same 1億円 loan, 2% → 8% = 4x the interest. Drops v2-024 to stay under 60s.
    id: "global-debt-365t",
    hook: "世界の借金は\n365兆ドル",
    ranges: [["v2-023", "v2-023"], ["v2-025", "v2-026"], ["v2-030", "v2-032"]],
  },
  {
    // Concrete "imagine you own a house" example and vicious circle: typhoons → premiums up
    // → insurer pulls out → nobody wants to buy → prices fall.
    id: "typhoon-insurance-spiral",
    hook: "台風のたびに\n家の価値が下がる",
    ranges: [["v2-101", "v2-105"]],
  },
  {
    // Empathy, universal reach: the house bought 20 years ago vs the young buyer paying far
    // more → the wealth gap → "a game whose rules were set before they were born".
    id: "game-rigged-young",
    hook: "若者が勝てない\nゲームの正体",
    ranges: [["v2-124", "v2-126"], ["v2-133", "v2-133"]],
  },
];
