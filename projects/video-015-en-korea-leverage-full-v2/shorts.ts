// Promo Shorts cut from the rendered long video (npm run shorts -- --project <id>).
// Each pick is a hand-made editorial call: it must open on a line that grabs
// on its own, and close on a complete payoff. Scene ids come from
// `npm run shorts -- --project <id> --list`.

import type { ShortSpec } from "../../src/engine/shortsPlan";

export const SHORTS_CTA = "Full story on the channel";

export const SHORTS: ShortSpec[] = [
  {
    // Shock number → extreme leverage → the cascade that caused it.
    id: "kospi-crash",
    hook: "Korea's stock market fell 18% in days",
    ranges: [["v2-001", "v2-001"], ["v2-003", "v2-003"], ["v2-017", "v2-019"]],
  },
  {
    // Concrete worked example: the upside, the doubled downside, the race car.
    id: "margin-doubles",
    hook: "Borrowing doubles your losses too",
    ranges: [["v2-011", "v2-014"]],
  },
  {
    // A curious fact (6 of 10 orders) and the "ants" nickname, with the sting.
    id: "gaemi-ants",
    hook: "Korea's market is driven by 'ants'",
    ranges: [["v2-045", "v2-046"], ["v2-048", "v2-049"]],
  },
  {
    // Rental system most viewers have never heard of.
    id: "jeonse",
    hook: "In Korea, renting costs half a home",
    ranges: [["v2-024", "v2-026"]],
  },
  {
    // Empathy angle: put the viewer in the 28-year-old's shoes.
    id: "age-28",
    hook: "Why young Koreans bet on debt",
    ranges: [["v2-098", "v2-101"]],
  },
  {
    // Universal lesson, not Korea-specific — widest reach.
    id: "luck-vs-skill",
    hook: "The market's most dangerous trap",
    ranges: [["v2-104", "v2-107"]],
  },
];
