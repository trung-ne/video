// Promo-Shorts aus dem gerenderten Langvideo (npm run shorts -- --project <id>).
// Gleiche redaktionelle Auswahl wie die EN-Fassung (Szenen 1:1), deutsche Hooks.
// Szenen-IDs: `npm run shorts -- --project <id> --list`.

import type { ShortSpec } from "../../../src/engine/shortsPlan";

export const SHORTS_CTA = "Die ganze Geschichte auf dem Kanal";

export const SHORTS: ShortSpec[] = [
  // Batch 1 — 2026-12-13
  {
    // Schockzahl + Comeback: ein Monat Gehälter, 249.000 Chips zurück, das „30 Tage"-Motto, RIVA 128.
    // Szene 023 („Teil der Kultur") ausgelassen, damit der Short unter 60 Sekunden bleibt.
    id: "nvidia-fast-pleite",
    hook: "Nvidia stand 1997 kurz vor der Pleite",
    ranges: [["scene-001", "scene-001"], ["scene-019", "scene-022"], ["scene-024", "scene-024"]],
  },
  {
    // Universelle Erklärung: warum Chips für Spiele heute KI antreiben.
    id: "gaming-chips-ki",
    hook: "Warum KI auf Gaming-Chips läuft",
    ranges: [["scene-045", "scene-047"]],
  },
  {
    // Gegen die Intuition: der Burggraben ist die Software, nicht der Chip — plus die Tastatur-Analogie.
    id: "cuda-tastatur-vorsprung",
    hook: "Nvidias echter Vorteil: kein Chip",
    ranges: [["scene-081", "scene-081"], ["scene-083", "scene-085"]],
  },
];
