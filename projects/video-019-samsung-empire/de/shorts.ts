// Promo-Shorts aus dem gerenderten Langvideo (npm run shorts -- --project <id>).
// Gleiche redaktionelle Auswahl wie video-019 (Szenen 1:1), deutsche Hooks.
// Szenen-IDs: `npm run shorts -- --project <id> --list`.

import type { ShortSpec } from "../../../src/engine/shortsPlan";

export const SHORTS_CTA = "Die ganze Geschichte auf dem Kanal";

export const SHORTS: ShortSpec[] = [
  // Batch 1 — 2026-12-12
  {
    // Schockzahl: ein Quartal schlägt ein ganzes Jahr → der Mini-Chip → Aufträge schon für 2027.
    id: "ki-chip-gewinn",
    hook: "Ein Quartal schlug Samsungs ganzes Jahr",
    ranges: [["scene-001", "scene-001"], ["scene-003", "scene-003"], ["scene-065", "scene-065"]],
  },
  {
    // Paradox: Samsung gewinnt bei Stückzahlen, Apple holt 75 % des Gewinns mit 9 % der Handys.
    id: "apple-gewinn-paradox",
    hook: "Samsung verkaufte mehr. Apple gewann.",
    ranges: [["scene-036", "scene-038"]],
  },
  {
    // Kuriose Geschichte: Macadamianüsse lassen ein Flugzeug umkehren; ein Jahr, nach fünf Monaten frei.
    id: "nuss-affaere",
    hook: "Nüsse ließen ein Flugzeug umkehren",
    ranges: [["scene-102", "scene-105"]],
  },
];
