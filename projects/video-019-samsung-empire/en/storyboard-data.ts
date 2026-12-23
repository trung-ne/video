// Lean — "I researched Samsung so you don't have to", English version.
// Script: /translate-script from "Tôi tìm hiểu về công ty Samsung để bạn không phải làm" (translation-notes.en.md);
// voiced by Kokoro am_echo at 1.15x (--engine kokoro --voice am_echo --lang en --speed 1.15).
// Look: VISUAL_STYLE "icon", each stage used once, hook image (tiny chip vs TV) returns at the end.

import type { LeanAuthoredScene } from "../../../src/types/storyboard";

export const QUALITY_PROFILE = "lean";
export const VISUAL_STYLE = "icon";

export const CAST = {
  host: { src: "characters/cat_talk", poseFamily: "narrator" as const },
  lee: { src: "characters/cat_business" },
  park: { src: "characters/cat_police" },
  mom: { src: "characters/cat_mom" },
};

export const SCENES: LeanAuthoredScene[] = [
  // ── Cold open ────────────────────────────────────────────────────────
  {
    marker: "In the second quarter of 2026, Samsung made",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Hook: one quarter of profit beat a whole year.",
    viewerFocus: "Q2 2026",
    slots: { stat: "Q2 2026", anchor: "finance/profit", who: "characters/cat_surprised", caption: "Beat all of 2025" },
  },
  {
    marker: "Your phone, your TV, your fridge",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "Samsung is everywhere at home.",
    viewerFocus: "cat with phone in the kitchen",
    slots: { stage: "assets/scenes/kitchen.svg", who: "characters/cat_investor_phone", anchorA: "counter_left", caption: "Made by Samsung?" },
  },
  {
    marker: "But what got it here was not a best-selling TV.",
    grammar: "VISUAL_METAPHOR", emotion: "curious",
    purpose: "Not a TV — a tiny chip in AI servers.",
    viewerFocus: "TV vs chip",
    slots: { setup: "Not a TV", payoff: "A tiny chip", leftAsset: "props/computer_desk", rightAsset: "props/brain" },
    beats: [
      { text: "It was a small piece of silicon", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "I am the Cat. I dug into Samsung",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Channel ident in the library; info-only disclaimer.",
    viewerFocus: "host with the book",
    slots: { stage: "assets/scenes/library.svg", who: "host", anchorA: "table", prop: "props/book", propPlacement: "right" },
  },

  // ── 1938: dried fish ─────────────────────────────────────────────────
  {
    marker: "Unlike Nvidia or SpaceX, Samsung did not start",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "Samsung started with food, not tech.",
    viewerFocus: "cat in the field",
    slots: { stage: "assets/scenes/farm_field.svg", who: "characters/cat_worker", anchorA: "stand", prop: "props/dinner_table", propPlacement: "right", caption: "Dried fish start" },
  },
  {
    marker: "On March 1, 1938, a man named Lee Byung-chul",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "The founder opens a small shop in Daegu.",
    viewerFocus: "founder at the shop counter",
    slots: { stage: "assets/scenes/shop_counter.svg", who: "lee", anchorA: "counter_right", caption: "Daegu · 1938" },
  },
  {
    marker: "The business was simple.",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Food shipped north to Manchuria and Beijing.",
    viewerFocus: "founder on the train",
    slots: { stage: "assets/scenes/train_interior.svg", who: "lee", anchorA: "seat_left", caption: "To Manchuria" },
  },
  {
    marker: "Then, in 1950, the Korean War",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "The war wipes out the business.",
    viewerFocus: "1950",
    slots: { stat: "1950", anchor: "warning", who: "characters/cat_sad", caption: "Korean War" },
  },
  {
    marker: "But in the ruins, Lee saw an opportunity.",
    grammar: "TABLEAU", emotion: "hopeful",
    purpose: "Two new companies: sugar and textiles.",
    viewerFocus: "founder at the factory",
    slots: { stage: "assets/scenes/factory.svg", who: "characters/cat_worker", anchorA: "stand", prop: "props/marshmallow", propPlacement: "right", caption: "Sugar + textiles" },
  },
  {
    marker: "In a country torn apart by war",
    grammar: "COMPARE", emotion: "curious",
    purpose: "Where did the money come from? US aid and a state loan.",
    viewerFocus: "aid vs loan",
    slots: { left: "US aid: $600K", right: "Loan: 58.3M", leftAsset: "finance/money", rightAsset: "finance/loan" },
    beats: [
      { text: "plus a loan of 58.3 million", importance: 0.7, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "This was the first move that shaped Samsung.",
    grammar: "CAUSE_EFFECT", emotion: "neutral",
    purpose: "Scarcity + few rivals = fast growth.",
    viewerFocus: "hunger → growth",
    slots: { cause: "Hungry country", effect: "Fast growth", causeIcon: "warning", effectIcon: "finance/trending_up" },
    beats: [
      { text: "So Samsung grew fast", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "600,000 dollars was a huge sum in 1950.",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Huge money; government hand-picked Samsung.",
    viewerFocus: "shrugging cat with money",
    slots: { who: "characters/cat_shrug", prop: "finance/money", label: "Hand-picked" },
    beats: [
      { text: "But Samsung was one of the companies", importance: 0.5, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_business" },
    ],
  },
  {
    marker: "Lee's parents were already wealthy landowners",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Old money and political connections.",
    viewerFocus: "founder on the balcony",
    slots: { stage: "assets/scenes/balcony.svg", who: "characters/cat_think", anchorA: "stand", caption: "Old money" },
  },
  {
    marker: "Over that decade, Samsung's total borrowing",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Fourth-biggest borrower in the country.",
    viewerFocus: "5.3B debt",
    slots: { stat: "5.3B", anchor: "finance/debt", who: "characters/cat_surprised", caption: "Debt · No. 4" },
  },
  {
    marker: "Add the cash from sugar and textiles",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "A mountain of money buys a bank and an insurer.",
    viewerFocus: "founder at the bank counter",
    slots: { stage: "assets/scenes/bank_interior.svg", who: "characters/cat_happy", anchorA: "counter_right", prop: "finance/money", propPlacement: "left", caption: "A whole bank" },
  },
  {
    marker: "Still, Samsung had no high-tech products yet.",
    grammar: "SOLO", emotion: "neutral",
    purpose: "No high tech yet, in Samsung or in Korea.",
    viewerFocus: "NO HIGH TECH",
    slots: { who: "characters/cat_shrug", keyword: "No high tech", prop: "cross" },
  },

  // ── Park Chung-hee ───────────────────────────────────────────────────
  {
    marker: "In 1961, General Park Chung-hee seized power",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "Coup and a threat to punish the rich — then the opposite.",
    viewerFocus: "general with warning",
    slots: { who: "characters/cat_police", prop: "warning", label: "Coup · 1961" },
    beats: [
      { text: "That sounded like a nightmare for Samsung", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_surprised" },
    ],
  },
  {
    marker: "Instead of breaking up the chaebol",
    grammar: "DIALOGUE_QA", emotion: "neutral",
    purpose: "Park hands the chaebol the export mission.",
    viewerFocus: "general and founder",
    slots: { asker: "park", answerer: "lee", askerText: "Sell to the world.", answererText: "Deal.", stage: "assets/scenes/boardroom.svg", anchorA: "seat_left", anchorB: "seat_right" },
    beats: [
      { text: "sell Korean-made goods to the world", importance: 0.7, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },
  {
    marker: "In return, the government handed them",
    grammar: "POLICY_LIST", emotion: "happy",
    purpose: "What the state gave in return.",
    viewerFocus: "four perks",
    slots: { items: "Cheap steel|Subsidies|Cheap loans|Tax breaks", icons: "worker|finance/money|finance/loan|tax" },
    beats: [
      { text: "subsidies", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "cheap loans", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "huge tax breaks", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },

  // ── Electronics ──────────────────────────────────────────────────────
  {
    marker: "In the middle of this economic miracle",
    grammar: "STAT_REVEAL", emotion: "happy",
    purpose: "Samsung Electronics is born.",
    viewerFocus: "1969",
    slots: { stat: "1969", anchor: "props/computer_desk", who: "characters/cat_happy", caption: "Electronics" },
  },
  {
    marker: "It recruited its first 137 trainees",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "Trainees learn electronics in Japan.",
    viewerFocus: "student in class",
    slots: { stage: "assets/scenes/classroom.svg", who: "characters/cat_child_school", anchorA: "desk", caption: "137 → Japan" },
  },
  {
    marker: "Just three years later, in 1972",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Its own black-and-white TV.",
    viewerFocus: "cat on the sofa with the TV",
    slots: { stage: "assets/scenes/living_room.svg", who: "characters/cat_happy", anchorA: "sofa_left", prop: "props/computer_desk", propPlacement: "right", caption: "Own TV · 1972" },
  },
  {
    marker: "To be fair, from 1970, Samsung was already",
    grammar: "ICON_TRIPLE", emotion: "neutral",
    purpose: "The joint venture behind the earlier TVs.",
    viewerFocus: "Samsung + Sanyo + Sumitomo",
    slots: { items: "Samsung|+ Sanyo|+ Sumitomo", icons: "company|finance/exchange|props/book" },
    beats: [
      { text: "Sanyo Denki", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Sumitomo", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "So the first Samsung TV may well have been",
    grammar: "VISUAL_METAPHOR", emotion: "sarcastic",
    purpose: "Japanese tech with a Samsung badge.",
    viewerFocus: "tech vs badge",
    slots: { setup: "Japanese tech", payoff: "Samsung badge", leftAsset: "props/brain", rightAsset: "company" },
    beats: [
      { text: "with a Samsung badge on it", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── The chip bet ─────────────────────────────────────────────────────
  {
    marker: "Yet nothing boomed like its bet on semiconductors.",
    grammar: "SOLO", emotion: "urgent",
    purpose: "Turn to the chip bet.",
    viewerFocus: "THE CHIP BET",
    slots: { who: "characters/cat_sunglasses", keyword: "The chip bet", prop: "props/brain" },
  },
  {
    marker: "In 1974, Lee Kun-hee, the chairman's son",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "The heir buys half a near-bankrupt chipmaker with his own money.",
    viewerFocus: "$500K",
    slots: { stat: "$500K", anchor: "finance/wallet", who: "characters/cat_business", caption: "Own money · 1974" },
  },
  {
    marker: "At first, Samsung did not rush into production.",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "Money into DRAM research.",
    viewerFocus: "cat at the desk",
    slots: { stage: "assets/scenes/office_desk.svg", who: "characters/cat_think", anchorA: "desk", prop: "props/computer_desk", propPlacement: "right", caption: "DRAM research" },
  },
  {
    marker: "At the time, this looked reckless.",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "Three reasons it looked reckless.",
    viewerFocus: "costly, hard, Japan rules",
    slots: { icons: "finance/money|props/brain|people/company", items: "Costly|Hard tech|Japan rules", who: "characters/cat_shrug" },
    beats: [
      { text: "The technology was hard", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "And Japanese firms like Toshiba", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "But by 1992, the bet had paid off.",
    grammar: "STAT_REVEAL", emotion: "happy", heroVisual: true,
    purpose: "World number one in DRAM; student beats teacher.",
    viewerFocus: "#1 DRAM",
    slots: { stat: "#1 DRAM", anchor: "props/trophy", who: "characters/cat_happy", caption: "1992" },
  },
  {
    marker: "In 1995, Samsung made its first LCD screen",
    grammar: "COMPARE", emotion: "happy",
    purpose: "LCD leader, then Anycall phones.",
    viewerFocus: "LCD vs Anycall",
    slots: { left: "LCD · 1995", right: "Anycall", leftAsset: "props/computer_desk", rightAsset: "props/speech_bubble" },
    beats: [
      { text: "Also in the 1990s", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── 1997 ─────────────────────────────────────────────────────────────
  {
    marker: "Then the 1997 Asian financial crisis hit.",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Night falls: the 1997 crisis.",
    viewerFocus: "cat on the rooftop at night",
    slots: { stage: "assets/scenes/rooftop_night.svg", who: "characters/cat_sad", anchorA: "stand", prop: "warning", propPlacement: "right", caption: "1997 crisis" },
  },
  {
    marker: "The crisis exposed how stretched the chaebol were.",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Debt five times equity.",
    viewerFocus: "Debt x5",
    slots: { stat: "Debt x5", anchor: "finance/debt", who: "characters/cat_surprised", caption: "Top 30 groups" },
  },
  {
    marker: "That was the price of an economy",
    grammar: "DIAGRAM", emotion: "urgent",
    purpose: "Few big bets → borrow → expand at any cost.",
    viewerFocus: "the debt loop",
    slots: { items: "Few big bets|Borrow more|Expand", icons: "people/company|finance/loan|finance/trending_up" },
    beats: [
      { text: "let them borrow heavily", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "to expand at any cost", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Daewoo, one of the largest chaebol",
    grammar: "CHAR_PROP", emotion: "sad",
    purpose: "Daewoo collapses; Samsung hit too.",
    viewerFocus: "panicked cat with loss",
    slots: { who: "characters/cat_investor_panic", prop: "finance/loss", label: "Daewoo falls" },
  },
  {
    marker: "Its car business, Samsung Motors",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Samsung Motors launches into the crisis, ends up with Renault.",
    viewerFocus: "cat in the car",
    slots: { stage: "assets/scenes/car_interior.svg", who: "characters/cat_sad", anchorA: "driver", caption: "→ Renault" },
    beats: [
      { text: "It was one of the few times", importance: 0.5, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_shrug" },
    ],
  },

  // ── Galaxy ───────────────────────────────────────────────────────────
  {
    marker: "In the 21st century, Samsung placed another winning bet",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Galaxy S launch; overtakes Nokia.",
    viewerFocus: "cat with phone on stage",
    slots: { stage: "assets/scenes/concert_stage.svg", who: "characters/cat_investor_phone", anchorA: "stand", caption: "Galaxy S · 2010" },
    beats: [
      { text: "Samsung overtook Nokia", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_happy" },
    ],
  },
  {
    marker: "That ranking counts every phone sold",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Volume counts all phones; Apple sells only smartphones.",
    viewerFocus: "all phones vs smart only",
    slots: { left: "All phones", right: "Smart only", leftAsset: "people/company", rightAsset: "props/trophy" },
    beats: [
      { text: "Apple only ever sold smartphones", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Measure by money, though, and the story flips.",
    grammar: "BUILD_UP", emotion: "surprise",
    purpose: "Apple's share of revenue and profit vs units.",
    viewerFocus: "40% / 75% / 9%",
    slots: { icons: "finance/revenue|finance/profit|people/person", items: "40% revenue|75% profit|9% of phones", who: "characters/cat_surprised" },
    beats: [
      { text: "at times about 75 percent", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
      { text: "All while selling only", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Still, things looked almost perfect for Samsung.",
    grammar: "STAT_REVEAL", emotion: "happy",
    purpose: "Revenue soars.",
    viewerFocus: "~$200B",
    slots: { stat: "~$200B", anchor: "finance/trending_up", who: "characters/cat_happy", caption: "From $134B" },
  },
  {
    marker: "Then came the biggest crisis the phone industry",
    grammar: "CHAR_PROP", emotion: "urgent", heroVisual: true,
    purpose: "Note 7 batteries catch fire.",
    viewerFocus: "panicked cat, warning",
    slots: { who: "characters/cat_investor_panic", prop: "warning", label: "Note 7 on fire" },
  },
  {
    marker: "The first recall, of 2.5 million phones",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "The first recall.",
    viewerFocus: "2.5M",
    slots: { stat: "2.5M", anchor: "finance/expense", who: "characters/cat_sad", caption: "Recall · ~$1B" },
  },
  {
    marker: "But the problem got out of control.",
    grammar: "SOLO", emotion: "sad",
    purpose: "Samsung kills the flagship.",
    viewerFocus: "KILLED",
    slots: { who: "characters/cat_sad", keyword: "Killed", prop: "cross" },
  },
  {
    marker: "Samsung itself estimated the damage",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "The cost of the Note 7.",
    viewerFocus: "-$5.3B",
    slots: { stat: "-$5.3B", anchor: "finance/loss", who: "characters/cat_debt_burden", caption: "Lost profit" },
  },
  {
    marker: "For scale, in its peak year of 2013",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Note 7 cost vs a peak year.",
    viewerFocus: "$35B vs -15%",
    slots: { left: "2013: $35B", right: "Note 7: -15%", leftAsset: "finance/profit", rightAsset: "finance/loss" },
    beats: [
      { text: "The Note 7 wiped out", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "And yet, even in 2016",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Chips carry the phone business.",
    viewerFocus: "strong cat at the gym",
    slots: { stage: "assets/scenes/gym.svg", who: "characters/cat_happy", anchorA: "stand", prop: "props/muscle_arm", propPlacement: "right", caption: "Profit +17%" },
  },

  // ── How Samsung makes money ──────────────────────────────────────────
  {
    marker: "After the phone boom, Samsung entered a new cycle",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "New cycle: semiconductors.",
    viewerFocus: "cat with chip",
    slots: { who: "characters/cat_point_left", prop: "props/brain", label: "Chip cycle" },
  },
  {
    marker: "Samsung Electronics is the biggest listed company",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Division one: DS, the chip business.",
    viewerFocus: "teacher with chip",
    slots: { who: "characters/cat_teacher", prop: "props/brain", label: "DS = chips" },
  },
  {
    marker: "It has three parts.",
    grammar: "ICON_TRIPLE", emotion: "neutral",
    purpose: "Memory, System LSI, Foundry.",
    viewerFocus: "three chip units",
    slots: { items: "Memory · HBM|System LSI|Foundry", icons: "props/brain|props/computer_desk|worker" },
    beats: [
      { text: "System LSI designs processors", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "And Foundry makes chips to order", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "The second division is Samsung Display",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Display and phones divisions.",
    viewerFocus: "display, phones",
    slots: { icons: "props/computer_desk|people/person", items: "Display|Galaxy phones", who: "characters/cat_point_left" },
    beats: [
      { text: "Third is MX and Networks", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Fourth is Visual Display and Digital Appliances",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "TVs and appliances, plus Harman.",
    viewerFocus: "TVs, Harman",
    slots: { icons: "house|props/speech_bubble", items: "TVs, fridges|Harman audio", carry: "yes" },
    beats: [
      { text: "TVs, fridges and washing machines", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "There is also Harman", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Here is the first interesting thing.",
    grammar: "COMPARE", emotion: "curious",
    purpose: "Most revenue is not most profit.",
    viewerFocus: "revenue vs profit",
    slots: { left: "Most revenue", right: "Most profit", leftAsset: "finance/revenue", rightAsset: "finance/profit" },
    beats: [
      { text: "is not always the one", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Take the last quarter of 2025.",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "Company revenue in Q4 2025.",
    viewerFocus: "₩94T",
    slots: { stat: "₩94T", anchor: "finance/revenue", who: "characters/cat_talk", caption: "Q4 2025 revenue" },
  },
  {
    marker: "Galaxy devices brought in the most revenue.",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Devices: top revenue, thin profit, then a loss.",
    viewerFocus: "top revenue vs ₩1.3T",
    slots: { left: "Top revenue", right: "₩1.3T profit", leftAsset: "finance/revenue", rightAsset: "finance/loss" },
    beats: [
      { text: "Yet the entire consumer devices side", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Chips, on the other hand",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Chips bring almost all the profit.",
    viewerFocus: "happy cat with profit",
    slots: { who: "characters/cat_happy", prop: "finance/profit", label: "Chips = profit" },
  },
  {
    marker: "And here is the twist.",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "Chips lost billions in early 2023.",
    viewerFocus: "-$3.4B",
    slots: { stat: "-$3.4B", anchor: "finance/trending_down", who: "characters/cat_sad", caption: "Chips · Q1 2023" },
  },
  {
    marker: "Companies like Google or Amazon",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Subscription businesses are steady.",
    viewerFocus: "phone and calendar",
    slots: { who: "characters/cat_investor_phone", prop: "props/calendar", label: "Steady monthly" },
  },
  {
    marker: "Samsung works differently.",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Mass production sold at market prices.",
    viewerFocus: "factory photo with icons",
    slots: { icons: "worker|finance/exchange", items: "Mass-produce|Market price", who: "characters/cat_worker" },
    beats: [
      { text: "Then it sells them at market prices", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Prices can double or triple in one quarter",
    grammar: "COMPARE", emotion: "urgent",
    purpose: "Commodity swings both ways.",
    viewerFocus: "x2 x3 vs below cost",
    slots: { left: "x2, x3", right: "Below cost", leftAsset: "finance/trending_up", rightAsset: "finance/trending_down" },
    beats: [
      { text: "or fall below the cost", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── The lawsuit ──────────────────────────────────────────────────────
  {
    marker: "But is that really the whole story?",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "Just the market? Then the lawsuit.",
    viewerFocus: "cat with law book",
    slots: { who: "characters/cat_think", prop: "props/book", label: "Lawsuit · 2026" },
    beats: [
      { text: "In late June 2026", importance: 0.7, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_surprised" },
    ],
  },
  {
    marker: "They accuse the three of cutting production",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Alleged 700% price jump for older RAM.",
    viewerFocus: "+700%?",
    slots: { stat: "+700%?", anchor: "finance/trending_up", who: "characters/cat_surprised", caption: "Older RAM prices" },
  },
  {
    marker: "The companies say they simply changed strategy.",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Their defense: a shift to HBM. No ruling yet.",
    viewerFocus: "business cat speaking",
    slots: { who: "characters/cat_business", prop: "props/speech_bubble", label: "Just strategy" },
    beats: [
      { text: "So far, no court has ruled", importance: 0.5, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_shrug" },
    ],
  },
  {
    marker: "Right or wrong, here is the point.",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Many small sellers can't move the price.",
    viewerFocus: "teacher with crowd icon",
    slots: { who: "characters/cat_teacher", prop: "people/company", label: "Many sellers" },
  },
  {
    marker: "But DRAM is very concentrated.",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Three firms, 90 percent.",
    viewerFocus: "90%",
    slots: { stat: "90%", anchor: "people/company", who: "characters/cat_surprised", caption: "3 companies" },
  },
  {
    marker: "Either way, higher RAM prices",
    grammar: "STAT_REVEAL", emotion: "happy", heroVisual: true,
    purpose: "Q1 2026 profit already beats all of 2025.",
    viewerFocus: "₩57T",
    slots: { stat: "₩57T", anchor: "finance/profit", who: "characters/cat_happy", caption: "Q1 2026 · $39B" },
  },
  {
    marker: "And the boom is not over.",
    grammar: "BUILD_UP", emotion: "urgent",
    purpose: "Orders for 2027 already; shortage fears.",
    viewerFocus: "orders, shortage",
    slots: { icons: "props/calendar|warning", items: "Orders for 2027|Shortage", who: "characters/cat_business" },
    beats: [
      { text: "afraid the shortage will last", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },

  // ── Foundry ──────────────────────────────────────────────────────────
  {
    marker: "Memory is a huge success.",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Memory wins; Foundry is the weak spot.",
    viewerFocus: "memory vs foundry",
    slots: { left: "Memory: win", right: "Foundry: weak", leftAsset: "props/trophy", rightAsset: "warning" },
    beats: [
      { text: "But Samsung still has a weak spot", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Chip designers like Qualcomm, Nvidia or Tesla",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "Samsung + TSMC hold the foundry market.",
    viewerFocus: "~80%",
    slots: { stat: "~80%", anchor: "people/company", who: "characters/cat_point_left", caption: "Samsung + TSMC" },
  },
  {
    marker: "It works a lot like the clothing industry.",
    grammar: "CAUSE_EFFECT", emotion: "neutral",
    purpose: "Brands design, factories make — Samsung does it for chips.",
    viewerFocus: "design → factory",
    slots: { cause: "Brand designs", effect: "Factory makes", causeIcon: "props/brain", effectIcon: "worker" },
    beats: [
      { text: "and factories in countries like Vietnam", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "But the gap with TSMC is wide.",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "TSMC owns the most advanced chips.",
    viewerFocus: ">70%",
    slots: { stat: ">70%", anchor: "props/trophy", who: "characters/cat_sad", caption: "TSMC · below 5nm" },
  },
  {
    marker: "In an industry that needs enormous investment",
    grammar: "SOLO", emotion: "sad",
    purpose: "Number two means losses.",
    viewerFocus: "NO. 2 = LOSSES",
    slots: { who: "characters/cat_debt_burden", keyword: "No. 2 = losses", prop: "finance/loss" },
  },
  {
    marker: "In the second quarter of 2025, the whole chip division",
    grammar: "COMPARE", emotion: "sad",
    purpose: "Actual chip profit vs expectations.",
    viewerFocus: "₩0.4T vs ₩2.7T",
    slots: { left: "Got: ₩0.4T", right: "Hoped: ₩2.7T", leftAsset: "finance/loss", rightAsset: "finance/profit" },
    beats: [
      { text: "far below the roughly", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "In this business, the more you invest",
    grammar: "DIAGRAM", emotion: "urgent",
    purpose: "Invest without customers → bigger losses.",
    viewerFocus: "invest → empty fabs → loss",
    slots: { items: "Invest more|Empty fabs|Bigger loss", icons: "finance/investment|cross|finance/loss" },
    beats: [
      { text: "without enough customers", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "the more you lose", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "There is one opportunity, though: geopolitics.",
    grammar: "CHAR_PROP", emotion: "hopeful",
    purpose: "Big tech wants a second supplier.",
    viewerFocus: "thinking cat with clover",
    slots: { who: "characters/cat_think", prop: "props/clover", label: "Second supplier" },
  },
  {
    marker: "TSMC is in Taiwan",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "Taiwan tensions.",
    viewerFocus: "worried cat, warning",
    slots: { who: "characters/cat_think", prop: "warning", label: "Taiwan" },
  },
  {
    marker: "Companies that used to work only with TSMC",
    grammar: "TABLEAU", emotion: "hopeful",
    purpose: "Samsung as backup — a long climb.",
    viewerFocus: "cat on the mountain path",
    slots: { stage: "assets/scenes/mountain.svg", who: "characters/cat_worker", anchorA: "stand", caption: "Long road" },
  },

  // ── Phones and factories ─────────────────────────────────────────────
  {
    marker: "What about the phones, tablets and watches",
    grammar: "STAT_REVEAL", emotion: "concern",
    purpose: "Thin phone margin.",
    viewerFocus: "~7%",
    slots: { stat: "~7%", anchor: "finance/profit", who: "characters/cat_investor_phone", caption: "Phone margin" },
  },
  {
    marker: "It is the result of brutal competition.",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Stuck in the middle: not cheapest, not priciest.",
    viewerFocus: "cheap vs premium",
    slots: { left: "Not cheapest", right: "Not premium", leftAsset: "finance/wallet", rightAsset: "props/trophy" },
    beats: [
      { text: "nor as premium as Apple", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "The real difference between Samsung and Apple",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "How they make things; alike on the surface.",
    viewerFocus: "cat with concept card",
    slots: { who: "characters/cat_think", prop: "worker", label: "How they make it" },
    beats: [
      { text: "On the surface, they look alike", importance: 0.5, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_talk" },
    ],
  },
  {
    marker: "But Apple outsources almost 100 percent",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Apple outsources; Samsung owns factories.",
    viewerFocus: "outsource vs own",
    slots: { left: "Apple: outsource", right: "Samsung: own", leftAsset: "people/company", rightAsset: "worker" },
    beats: [
      { text: "Samsung runs its own factories", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "By the end of 2025, Samsung had invested",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "Investment in Vietnam.",
    viewerFocus: "$24B",
    slots: { stat: "$24B", anchor: "finance/investment", who: "characters/cat_business", caption: "In Vietnam" },
  },
  {
    marker: "In 2025, Samsung's companies there",
    grammar: "BUILD_UP", emotion: "surprise",
    purpose: "Revenue in Vietnam vs its GDP.",
    viewerFocus: "$62B, 12% of GDP",
    slots: { icons: "finance/revenue|finance/bank", items: "$62B revenue|12% of GDP", who: "characters/cat_happy" },
    beats: [
      { text: "That is roughly 12 percent", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "This difference shows up on the balance sheet.",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "Fixed assets share.",
    viewerFocus: "30%",
    slots: { stat: "30%", anchor: "worker", who: "characters/cat_teacher", caption: "Fixed assets" },
  },
  {
    marker: "That is a bit low for a pure manufacturer.",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Steelmaker ~half vs Apple 13%.",
    viewerFocus: "steel vs Apple",
    slots: { left: "Steel: ~50%", right: "Apple: 13%", leftAsset: "worker", rightAsset: "people/company" },
    beats: [
      { text: "But Apple, which outsources", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Even so, since 2019 Samsung has outsourced",
    grammar: "CAUSE_EFFECT", emotion: "neutral",
    purpose: "Cheap phones handed to Chinese ODMs.",
    viewerFocus: "cheap phones → China",
    slots: { cause: "Cheap phones", effect: "Made in China", causeIcon: "finance/wallet", effectIcon: "worker" },
    beats: [
      { text: "Under this model, called ODM", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "By 2024, somewhere between a fifth",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "Share of phones made by ODMs.",
    viewerFocus: "20–25%",
    slots: { stat: "20–25%", anchor: "people/person", who: "characters/cat_think", caption: "Galaxy A · ODM" },
  },
  {
    marker: "That is a telling detail.",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "Samsung adopting Apple's cost logic.",
    viewerFocus: "thinking cat with budget",
    slots: { who: "characters/cat_think", prop: "finance/budget", label: "Apple's logic" },
  },

  // ── Selling to the rival ─────────────────────────────────────────────
  {
    marker: "Does Apple learn anything from Samsung?",
    grammar: "VISUAL_METAPHOR", emotion: "sarcastic",
    purpose: "Apple doesn't learn — it buys.",
    viewerFocus: "learn vs buy",
    slots: { setup: "Learn?", payoff: "Just buy", leftAsset: "props/book", rightAsset: "finance/wallet" },
    beats: [
      { text: "It just buys", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Samsung Display is the world's leading maker",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "OLED leader that supplies the iPhone.",
    viewerFocus: "leader vs supplier",
    slots: { left: "OLED leader", right: "iPhone supplier", leftAsset: "props/trophy", rightAsset: "finance/exchange" },
    beats: [
      { text: "For years it has been a main screen supplier", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Here is what I keep wondering.",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "What if Samsung sold Apple worse screens?",
    viewerFocus: "thinking cat at the café",
    slots: { stage: "assets/scenes/cafe.svg", who: "characters/cat_think", anchorA: "counter_left", prop: "props/thought_bubble", propPlacement: "right", caption: "Worse screens?" },
  },
  {
    marker: "Samsung's display sales are around 7.5 trillion won",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "Would Galaxy gains cover lost Apple orders? Ask the viewer.",
    viewerFocus: "₩7.5T at risk?",
    slots: { who: "characters/cat_shrug", prop: "finance/money", label: "₩7.5T at risk?" },
    beats: [
      { text: "What do you think?", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_think" },
    ],
  },
  {
    marker: "Either way, because Samsung can make almost every part",
    grammar: "COMPARE", emotion: "happy",
    purpose: "Earns from both ends.",
    viewerFocus: "own products vs parts to rivals",
    slots: { left: "Own products", right: "Parts to rivals", leftAsset: "people/person", rightAsset: "finance/exchange" },
    beats: [
      { text: "and selling parts to its rivals", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Harman, the audio business, is small",
    grammar: "SOLO", emotion: "neutral",
    purpose: "Skip Harman.",
    viewerFocus: "SKIP HARMAN",
    slots: { who: "characters/cat_shrug", keyword: "Skip: Harman", prop: "props/speech_bubble" },
  },

  // ── Samsung in Korea ─────────────────────────────────────────────────
  {
    marker: "And how big is Samsung back home, in Korea?",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Half of Korea's 2024 growth.",
    viewerFocus: "½",
    slots: { stat: "½", anchor: "finance/trending_up", who: "characters/cat_surprised", caption: "Of 2024 growth" },
  },
  {
    marker: "That weight reaches into every corner",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Phones, insurance: Samsung in daily life.",
    viewerFocus: "cat with phone at the store",
    slots: { stage: "assets/scenes/supermarket.svg", who: "characters/cat_investor_phone", anchorA: "counter", caption: "Samsung Life" },
  },
  {
    marker: "Take a ferry, and Samsung may have built it.",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Ferries, amusement parks.",
    viewerFocus: "cat in the park",
    slots: { stage: "assets/scenes/park.svg", who: "characters/cat_happy", anchorA: "stand", caption: "Ships · parks" },
  },
  {
    marker: "That is what happens when a group",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Almost 90 years across key industries.",
    viewerFocus: "four industries over a construction photo",
    slots: { icons: "worker|finance/exchange|finance/bank|props/brain", items: "Construction|Ships|Finance|Chips", who: "characters/cat_point_left" },
    beats: [
      { text: "shipbuilding", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "finance, and of course", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "electronics and chips", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "It has created something hard to find",
    grammar: "SOLO", emotion: "happy",
    purpose: "The Samsung man dream.",
    viewerFocus: "SAMSUNG MAN",
    slots: { who: "characters/cat_business", keyword: "Samsung man", prop: "props/trophy" },
  },
  {
    marker: "For young Koreans, and especially their parents",
    grammar: "TABLEAU", emotion: "hopeful",
    purpose: "Parents' dream; 200,000+ applicants.",
    viewerFocus: "parents at the dinner table",
    slots: { stage: "assets/scenes/dinner_table.svg", who: "characters/cat_dad", anchorA: "seat_left", seatB: "mom", anchorB: "seat_right", caption: "200,000+ apply" },
  },
  {
    marker: "Those who don't make it move down",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "The unspoken career ladder.",
    viewerFocus: "Samsung → Hyundai, LG",
    slots: { icons: "props/trophy|company", items: "Samsung|Hyundai · LG", who: "characters/cat_worker" },
    beats: [
      { text: "next come smaller chaebol", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Below that are small and mid-sized companies.",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Small firms seen as failure.",
    viewerFocus: "sad cat in the bedroom",
    slots: { stage: "assets/scenes/bedroom.svg", who: "characters/cat_sad", anchorA: "bed", caption: "Seen as failure" },
  },

  // ── Above the law ────────────────────────────────────────────────────
  {
    marker: "And chaebol power above the law",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "A feature of the whole system.",
    viewerFocus: "business cat with card",
    slots: { who: "characters/cat_business", prop: "props/book", label: "Above the law?" },
  },
  {
    marker: "In 2014, Korean Air vice president",
    grammar: "TABLEAU", emotion: "sarcastic",
    purpose: "Nut rage.",
    viewerFocus: "executive at the airport",
    slots: { stage: "assets/scenes/airport.svg", who: "characters/cat_investor_panic", anchorA: "stand", caption: "Nut rage · 2014" },
  },
  {
    marker: "She forced a plane that was about to take off",
    grammar: "CHAR_PROP", emotion: "surprise",
    purpose: "Plane turned back to the gate.",
    viewerFocus: "surprised cat, cross",
    slots: { who: "characters/cat_surprised", prop: "cross", label: "Back to gate" },
  },
  {
    marker: "The public was furious",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Public fury at chaebol privilege.",
    viewerFocus: "worker on the street",
    slots: { stage: "assets/scenes/street.svg", who: "characters/cat_surprised", anchorA: "sidewalk", prop: "warning", propPlacement: "right", caption: "Public fury" },
  },
  {
    marker: "She faced up to ten years in prison",
    grammar: "COMPARE", emotion: "sarcastic",
    purpose: "Max sentence vs time served.",
    viewerFocus: "10 yrs vs 5 months",
    slots: { left: "Up to 10 yrs", right: "Out in ~5 mo", leftAsset: "props/hourglass", rightAsset: "props/calendar" },
    beats: [
      { text: "She got one year", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Far more serious was the Sewol ferry disaster",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "Sewol: 476 aboard, more than 300 dead.",
    viewerFocus: "300+",
    slots: { stat: "300+", anchor: "warning", who: "characters/cat_sad", caption: "Sewol · 2014" },
  },
  {
    marker: "Overloading was a decision driven by profit",
    grammar: "CAUSE_EFFECT", emotion: "sad",
    purpose: "Profit first, bribed inspections.",
    viewerFocus: "profit → bribes",
    slots: { cause: "Profit first", effect: "Bribed checks", causeIcon: "finance/profit", effectIcon: "finance/money" },
    beats: [
      { text: "Investigations later found", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Neither story is about Samsung.",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "It's the system, not one person.",
    viewerFocus: "teacher with warning",
    slots: { who: "characters/cat_teacher", prop: "warning", label: "The system" },
  },
  {
    marker: "In 2017, Samsung's vice chairman Lee Jae-yong",
    grammar: "TABLEAU", emotion: "sarcastic",
    purpose: "Five years, halved and suspended.",
    viewerFocus: "executive in court",
    slots: { stage: "assets/scenes/courtroom.svg", who: "characters/cat_business", anchorA: "stand", caption: "5 yrs → halved" },
    beats: [
      { text: "Just a year later", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_sunglasses" },
    ],
  },
  {
    marker: "Even former president Moon Jae-in",
    grammar: "CHAR_PROP", emotion: "sad",
    purpose: "Moon turns to the chaebol in the 2018 slowdown.",
    viewerFocus: "shrugging cat, trend down",
    slots: { who: "characters/cat_shrug", prop: "finance/trending_down", label: "2018 slowdown" },
  },
  {
    marker: "Public anger is growing",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Young people are angrier.",
    viewerFocus: "young worker on the platform",
    slots: { stage: "assets/scenes/subway_platform.svg", who: "characters/cat_sad", anchorA: "stand", caption: "Youth anger" },
  },
  {
    marker: "Even so, most Koreans put Samsung's stability",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "70% backed a pardon.",
    viewerFocus: "70%",
    slots: { stat: "70%", anchor: "success", who: "characters/cat_surprised", caption: "Pardon · 2022" },
  },
  {
    marker: "People may hate watching a chaebol boss",
    grammar: "VISUAL_METAPHOR", emotion: "neutral",
    purpose: "Hate the crime, but Samsung = Korea.",
    viewerFocus: "crime vs stability",
    slots: { setup: "Hate the crime", payoff: "Samsung = Korea", leftAsset: "cross", rightAsset: "success" },
    beats: [
      { text: "But they believe", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Two presidents tried to break this cycle",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Park and Moon both tried.",
    viewerFocus: "Park vs Moon",
    slots: { left: "Park · 2012", right: "Moon Jae-in", leftAsset: "cross", rightAsset: "cross" },
    beats: [
      { text: "and Moon Jae-in", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Yet almost a century after Lee Byung-chul",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Nearly a century on, the system is intact.",
    viewerFocus: "founder with hourglass",
    slots: { who: "characters/cat_business", prop: "props/hourglass", label: "Still intact" },
  },
  {
    marker: "Samsung is not just a Korean company.",
    grammar: "DIAGRAM", emotion: "concern",
    purpose: "Government, courts, public follow one rule.",
    viewerFocus: "three institutions",
    slots: { items: "Government|Courts|Public", icons: "finance/bank|props/book|people/company" },
    beats: [
      { text: "the courts and", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "the public all follow", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },

  // ── Finances ─────────────────────────────────────────────────────────
  {
    marker: "Is anything wrong with Samsung's finances?",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "Any red flags? Look at the debt.",
    viewerFocus: "cat with debt icon",
    slots: { who: "characters/cat_think", prop: "finance/debt", label: "Check the debt" },
  },
  {
    marker: "As of mid-2026, Samsung Electronics had",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Debt-to-equity 0.04.",
    viewerFocus: "0.04",
    slots: { stat: "0.04", anchor: "finance/debt", who: "characters/cat_surprised", caption: "Debt / equity" },
  },
  {
    marker: "Short-term debt was about 9.75 billion",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "The balance sheet numbers.",
    viewerFocus: "debt card",
    slots: { title: "MID-2026", body: "Debt: $9.75B + $4.9B · Equity: $369B" },
  },
  {
    marker: "Over the past ten years, that ratio",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "Samsung vs the hardware industry.",
    viewerFocus: "0.06 vs 0.28",
    slots: { left: "Samsung: 0.06", right: "Industry: 0.28", leftAsset: "finance/savings", rightAsset: "finance/debt" },
    beats: [
      { text: "For hardware tech companies worldwide", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Big chipmakers like Intel and Micron",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Rivals borrow; Samsung pays cash.",
    viewerFocus: "borrow vs cash",
    slots: { left: "Rivals: borrow", right: "Samsung: cash", leftAsset: "finance/loan", rightAsset: "finance/savings" },
    beats: [
      { text: "Samsung pays for almost every expansion", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Remember the 1997 crisis?",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "Callback: 519% in 1997.",
    viewerFocus: "519%",
    slots: { stat: "519%", anchor: "finance/debt", who: "characters/cat_debt_burden", caption: "Debt/equity 1997" },
  },
  {
    marker: "Under pressure from its IMF bailout",
    grammar: "VISUAL_METAPHOR", emotion: "neutral",
    purpose: "Forced down to 200% in two years.",
    viewerFocus: "519% → 200%",
    slots: { setup: "519%", payoff: "200%", leftAsset: "finance/trending_up", rightAsset: "finance/trending_down" },
    beats: [
      { text: "to cut that ratio to 200 percent", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "That discipline, imposed from outside",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Discipline became culture.",
    viewerFocus: "teacher with book",
    slots: { who: "characters/cat_teacher", prop: "props/book", label: "Discipline" },
  },
  {
    marker: "It is why Samsung survived the 2023 chip slump",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Survived the slump without a fire sale.",
    viewerFocus: "cool cat, strong arm",
    slots: { who: "characters/cat_sunglasses", prop: "props/muscle_arm", label: "No fire sale" },
  },
  {
    marker: "And when the cycle turned",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "One of the biggest winners.",
    viewerFocus: "cat in the stadium with trophy",
    slots: { stage: "assets/scenes/stadium.svg", who: "characters/cat_happy", anchorA: "stand", prop: "props/trophy", propPlacement: "right", caption: "Big winner" },
  },
  {
    marker: "From a shop selling dried fish in 1938",
    grammar: "VISUAL_METAPHOR", emotion: "happy",
    purpose: "Close the loop: dried fish to AI chips.",
    viewerFocus: "fish shop → chip",
    slots: { setup: "Fish shop · 1938", payoff: "AI chips · 2026", leftAsset: "props/dinner_table", rightAsset: "props/brain" },
    beats: [
      { text: "to the tiny chips inside AI servers", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
];
