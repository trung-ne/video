// Promo-Shorts aus dem gerenderten Langvideo (npm run shorts -- --project <id>).
// Jede Auswahl ist eine redaktionelle Entscheidung: Einstieg mit Zugkraft, Schluss mit Pointe.
// Szenen-IDs aus `npm run shorts -- --project <id> --list`. Dieselben Abschnitte wie in der EN-Fassung.

import type { ShortSpec } from "../../../src/engine/shortsPlan";

export const SHORTS_CTA = "Die ganze Geschichte auf dem Kanal";

export const SHORTS: ShortSpec[] = [
  // Batch 1 — 2026-12-18
  {
    // Geschichte mit Wendung: „nur du und ich sind Helden", Stäbchen fallen, Donner rettet ihn (~52 s).
    id: "helden-beim-wein",
    hook: "Dieser Satz kostete fast sein Leben",
    ranges: [["scene-004", "scene-010"]],
  },
  {
    // Gegenintuitiver Trick: hunderttausend Pfeile vom Feind, in drei Tagen (~47 s).
    id: "strohboote-pfeile",
    hook: "100.000 Pfeile, ohne einen zu bauen",
    ranges: [["scene-033", "scene-037"]],
  },
  {
    // Bluff-Lehre: Stadt mit offenen Toren, dann das Hauskauf-Beispiel (~53 s).
    id: "leere-stadt-bluff",
    hook: "Nie zeigen, dass du es brauchst",
    ranges: [["scene-069", "scene-072"], ["scene-081", "scene-081"]],
  },
];
