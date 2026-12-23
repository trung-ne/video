// Promo Shorts aus dem gerenderten deutschen Langvideo (npm run shorts -- --project <id>).
// Dieselben drei Geschichten wie in en/ko/ja; Szenen-IDs aus `--list`.

import type { ShortSpec } from "../../../src/engine/shortsPlan";

export const SHORTS_CTA = "Ganzes Video auf dem Kanal";

export const SHORTS: ShortSpec[] = [
  // Batch 1 — 2026-12-18
  {
    // Schockzahl (365 Billionen Dollar, 310 % der Wirtschaftsleistung) → Rechenbeispiel: gleiche Schuld, vierfache Zinsen.
    id: "global-debt-365t",
    hook: "Die Welt schuldet 365 Billionen Dollar",
    ranges: [["v2-023", "v2-026"], ["v2-030", "v2-032"]],
  },
  {
    // Konkreter Teufelskreis: Hurrikane → Beitrag steigt → Versicherung zieht sich zurück → niemand kauft → Preise fallen.
    id: "storm-insurance-spiral",
    hook: "Wie Stürme deinen Hauswert versenken",
    ranges: [["v2-101", "v2-105"]],
  },
  {
    // Empathie: das Haus, das ein Vielfaches wert ist, vs. der junge Käufer → die Kette → „Regeln vor ihrer Zeit geschrieben".
    id: "game-rigged-young",
    hook: "Warum das Spiel für Junge verloren wirkt",
    ranges: [["v2-124", "v2-126"], ["v2-132", "v2-133"]],
  },
];
