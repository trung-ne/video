// Lean — "What is happening in France", English version.
// Script: /translate-script from "chuyen gi dang xay ra o phap" (translation-notes.en.md);
// voiced by Kokoro am_echo at 1.15x (--engine kokoro --voice am_echo --lang en --speed 1.15).
// Look: VISUAL_STYLE "icon", each stage used once, hook image (video-game phone) returns at the end.

import type { LeanAuthoredScene } from "../../../src/types/storyboard";

export const QUALITY_PROFILE = "lean";
export const VISUAL_STYLE = "icon";

export const CAST = {
  host: { src: "characters/cat_explain", poseFamily: "narrator" as const },
  partner: { src: "characters/cat_mom" },
  police: { src: "characters/cat_police" },
  teacher: { src: "characters/cat_teacher" },
  worker: { src: "characters/cat_worker" },
  politician: { src: "characters/cat_business" },
  minister: { src: "characters/cat_sad" },
  president: { src: "characters/cat_business" },
  mom: { src: "characters/cat_mom" },
};

export const SCENES: LeanAuthoredScene[] = [
  // ── Cold open ────────────────────────────────────────────────────────
  {
    marker: "On one Saturday in October 2026",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Hook: half a million marchers in one day.",
    viewerFocus: "550,000",
    slots: { stat: "550,000", anchor: "people/company", who: "characters/cat_surprised", caption: "Marching · Oct 17" },
  },
  {
    marker: "Online, though, it looked like a video game.",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Online it looked like a game: the cat scrolls the viral clips.",
    viewerFocus: "cat with phone",
    slots: { who: "characters/cat_investor_phone", prop: "props/speech_bubble", label: "Like a game?" },
    beats: [
      { text: "as if someone had modded GTA", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_sunglasses" },
    ],
  },
  {
    marker: "In another clip, a couple sips coffee",
    grammar: "TABLEAU", emotion: "sarcastic",
    purpose: "The couple calmly drinking coffee while the city burns.",
    viewerFocus: "two cats at the café",
    slots: { stage: "assets/scenes/cafe.svg", who: "characters/cat_sunglasses", anchorA: "counter_left", seatB: "partner", anchorB: "counter_right", caption: "Chillest weekend" },
  },
  {
    marker: "The memes are funny.",
    grammar: "VISUAL_METAPHOR", emotion: "concern",
    purpose: "Turn from the memes to the real damage.",
    viewerFocus: "memes vs reality",
    slots: { setup: "Memes: funny", payoff: "Reality: not", leftAsset: "props/speech_bubble", rightAsset: "warning" },
    beats: [
      { text: "The reality is not", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "I am the Cat, and this is the story",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Channel ident in the library.",
    viewerFocus: "host with the book",
    slots: { stage: "assets/scenes/library.svg", who: "host", anchorA: "table", prop: "props/book", propPlacement: "right" },
  },

  // ── October 17 ───────────────────────────────────────────────────────
  {
    marker: "The anger started weeks earlier",
    grammar: "CAUSE_EFFECT", emotion: "concern",
    purpose: "From suburban schools to the streets.",
    viewerFocus: "schools → streets",
    slots: { cause: "Suburb schools", effect: "Oct 17: streets", causeIcon: "props/school", effectIcon: "people/company" },
    beats: [
      { text: "it spilled into the streets", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Labor unions, student groups",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Who marched, one group per phrase.",
    viewerFocus: "unions, students, farmers, taxis",
    slots: { icons: "worker|props/book|props/clover|people/person", items: "Unions|Students|Farmers|Taxi drivers", who: "characters/cat_talk" },
    beats: [
      { text: "student groups", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "some farmers", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "taxi drivers", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "The march had been declared in advance",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "A legal, declared march.",
    viewerFocus: "French law card",
    slots: { title: "FRENCH LAW", body: "Marches are declared in advance · Police plan the route" },
  },
  {
    marker: "Officials counted about 550,000 people",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "Official count vs peak estimate.",
    viewerFocus: "550,000 vs 800,000",
    slots: { left: "Official: 550,000", right: "Peak: ~800,000", leftAsset: "people/company", rightAsset: "finance/chart_up" },
    beats: [
      { text: "Some counts put the peak", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "The authorities prepared their usual security plan",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Routine plan: closing metro stations.",
    viewerFocus: "police on the metro platform",
    slots: { stage: "assets/scenes/subway_platform.svg", who: "police", anchorA: "stand", caption: "25 stations shut" },
  },
  {
    marker: "The morning was peaceful.",
    grammar: "BUILD_UP", emotion: "urgent",
    purpose: "Calm morning, then masked groups and Marseille.",
    viewerFocus: "calm → masks → looting → city hall",
    slots: { icons: "props/hourglass|warning|finance/loss|finance/bank", items: "Calm morning|Masked groups|Shops looted|City hall", who: "characters/cat_surprised" },
    beats: [
      { text: "But from around midday", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
      { text: "In Marseille, they looted shops", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "broke into city hall", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "In Lyon, rioters attacked the tourist office",
    grammar: "SOLO", emotion: "surprise",
    purpose: "Lyon tourist office set on fire.",
    viewerFocus: "LYON",
    slots: { who: "characters/cat_surprised", keyword: "LYON", prop: "props/fire" },
  },
  {
    marker: "By evening, the protest had turned into rioting",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Night falls on rioting cities.",
    viewerFocus: "cat on the rooftop at night",
    slots: { stage: "assets/scenes/rooftop_night.svg", who: "characters/cat_sad", anchorA: "stand", prop: "warning", propPlacement: "right", caption: "Riots spread" },
  },
  {
    marker: "Most brazen of all",
    grammar: "TABLEAU", emotion: "sarcastic",
    purpose: "Looting luxury stores and calling it justice.",
    viewerFocus: "panicked shop counter",
    slots: { stage: "assets/scenes/shop_counter.svg", who: "characters/cat_investor_panic", anchorA: "counter_left", prop: "finance/money", propPlacement: "right", caption: "Luxury stores looted" },
  },
  {
    marker: "Paris was the center of the violence",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Paris street clashes.",
    viewerFocus: "police on a Paris street",
    slots: { stage: "assets/scenes/street.svg", who: "characters/cat_riot_police", anchorA: "sidewalk", prop: "warning", propPlacement: "right", caption: "Gare du Nord" },
  },

  // ── Limoges ──────────────────────────────────────────────────────────
  {
    marker: "But the peak was the fire at the city hall of Limoges",
    grammar: "STAT_REVEAL", emotion: "sad", heroVisual: true,
    purpose: "The 143-year-old city hall burns.",
    viewerFocus: "143 years",
    slots: { stat: "143 yrs", anchor: "props/fire", who: "characters/cat_sad", caption: "Limoges city hall" },
  },
  {
    marker: "That collapse became the defining image",
    grammar: "CHAR_PROP", emotion: "sad",
    purpose: "The clock tower collapse as the image of the day.",
    viewerFocus: "falling tower",
    slots: { who: "characters/cat_sad", prop: "finance/trending_down", label: "43 m tower down" },
  },
  {
    marker: "Police could only push the most violent groups back",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "What police could do: push back, tear gas, split crowds.",
    viewerFocus: "police cat",
    slots: { who: "characters/cat_riot_police", prop: "props/thought_bubble", label: "Tear gas" },
  },

  // ── The response ─────────────────────────────────────────────────────
  {
    marker: "The government declared no national state of emergency",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "No emergency; official marches continue.",
    viewerFocus: "no emergency vs marches go on",
    slots: { left: "No emergency", right: "Marches go on", leftAsset: "cross", rightAsset: "people/company" },
    beats: [
      { text: "kept the official marches going", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "That left the police thin and stretched.",
    grammar: "CAUSE_EFFECT", emotion: "concern",
    purpose: "Thin police → Sunday clashes continue.",
    viewerFocus: "stretched police → clashes",
    slots: { cause: "Police stretched", effect: "Clashes go on", causeIcon: "people/person", effectIcon: "warning" },
    beats: [
      { text: "So on Sunday the riots were smaller", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Ordinary people went about their day",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Sunday: ordinary life next to the wreckage.",
    viewerFocus: "cat in the park",
    slots: { stage: "assets/scenes/park.svg", who: "characters/cat_shrug", anchorA: "stand", prop: "finance/loss", propPlacement: "right", caption: "Sunday, amid wreckage" },
  },
  {
    marker: "The worst clip I saw",
    grammar: "CHAR_PROP", emotion: "sad",
    purpose: "A young woman begs the looters to stop.",
    viewerFocus: "woman pleading",
    slots: { who: "characters/cat_mom", prop: "props/speech_bubble", label: "Please stop!" },
    beats: [
      { text: "Luckily, someone in the group pulled her away", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_surprised" },
    ],
  },
  {
    marker: "The rioting only paused on Monday evening",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "Curfews end the rioting.",
    viewerFocus: "curfew card",
    slots: { title: "CURFEWS", body: "Paris · Lyon · Lille · other cities" },
  },
  {
    marker: "Local authorities were also allowed",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Bans on unauthorized gatherings, faster prosecutions.",
    viewerFocus: "official with a cross",
    slots: { who: "characters/cat_business", prop: "cross", label: "Rallies banned" },
  },
  {
    marker: "The government admitted it had failed",
    grammar: "DIALOGUE_QA", emotion: "sad",
    purpose: "The minister offers to resign; Macron refuses.",
    viewerFocus: "minister and president",
    slots: { asker: "minister", answerer: "president", askerText: "I resign.", answererText: "Refused.", stage: "assets/scenes/boardroom.svg", anchorA: "seat_left", anchorB: "seat_right" },
    beats: [
      { text: "but President Macron refused", importance: 0.7, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },

  // ── The damage ───────────────────────────────────────────────────────
  {
    marker: "By the time this video was finished",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Injured police, one death.",
    viewerFocus: "police cat in hospital",
    slots: { stage: "assets/scenes/hospital.svg", who: "police", anchorA: "bed", caption: "~1,000 police hurt" },
  },
  {
    marker: "About 2,400 people were arrested",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Arrest count; Paris record.",
    viewerFocus: "2,400 arrests",
    slots: { stat: "2,400", anchor: "people/person", who: "characters/cat_police", caption: "Arrests · Paris 855" },
  },
  {
    marker: "More than 3,000 shops across France",
    grammar: "PHOTO_EVIDENCE", emotion: "sad", photoTreatment: "full_bleed",
    purpose: "Emptied shelves: the cost to shops.",
    viewerFocus: "empty shelves",
    slots: { photo: "backgrounds/evidence-retail-pexels-4437148.jpg", caption: "3,000+ shops · €1.1B" },
  },
  {
    marker: "The supermarket giant Carrefour",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Carrefour: 50 stores hit, profit cut.",
    viewerFocus: "manager at the supermarket",
    slots: { stage: "assets/scenes/supermarket.svg", who: "politician", anchorA: "counter", prop: "finance/loss", propPlacement: "right", caption: "50 stores hit" },
  },
  {
    marker: "And it is not over.",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "More marches already being planned.",
    viewerFocus: "worker with calendar",
    slots: { who: "characters/cat_worker", prop: "props/calendar", label: "Next: November" },
  },

  // ── The spark: schools ───────────────────────────────────────────────
  {
    marker: "So where did all this start?",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "Rewind to September.",
    viewerFocus: "where did it start",
    slots: { q: "Where did it start?", a: "Early September", who: "characters/cat_think" },
    beats: [
      { text: "It goes back more than a month", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "France's main teachers' unions published a survey",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Over half of schools short of teachers.",
    viewerFocus: "half of schools",
    slots: { stat: "1 in 2", anchor: "props/school", who: "characters/cat_teacher", caption: "Schools short of teachers" },
  },
  {
    marker: "That set off a wave.",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "The strike at Saint-Exupéry high school.",
    viewerFocus: "teacher at the board",
    slots: { stage: "assets/scenes/classroom.svg", who: "teacher", anchorA: "board", prop: "warning", propPlacement: "right", caption: "Strike · Sept 17" },
  },
  {
    marker: "The school has about 1,500 students",
    grammar: "BUILD_UP", emotion: "sad",
    purpose: "What the school was missing.",
    viewerFocus: "1,500 students, 13 short, no nurse, no deputy",
    slots: { icons: "people/company|people/person|cross|cross", items: "1,500 students|13 staff short|No nurse|No deputy head", who: "characters/cat_child_school" },
    beats: [
      { text: "13 teachers and staff short", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
      { text: "with no nurse", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "not even a vice principal", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "At other schools, first and second graders",
    grammar: "BUILD_UP", emotion: "sad",
    purpose: "Merged classes and broken schools.",
    viewerFocus: "merged classes, no desks, power cuts, no teacher",
    slots: { icons: "plus|cross|warning|people/person", items: "Merged classes|No desks|Power cuts|No teacher" },
    beats: [
      { text: "Students complained about missing desks", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "power cuts", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "no one to teach them", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "These problems hit hardest in poorer areas",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Poor areas suffer, rich areas don't.",
    viewerFocus: "poor vs rich schools",
    slots: { left: "Poor areas: short", right: "Rich areas: fine", leftAsset: "finance/wallet", rightAsset: "finance/money" },
    beats: [
      { text: "Schools in wealthier areas", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Poor kids show up to schools",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Cockroaches and rats vs business as usual.",
    viewerFocus: "school kid, then rich kid",
    slots: { who: "characters/cat_child_school", prop: "cross", label: "Rats & roaches" },
    beats: [
      { text: "while rich kids carry on as usual", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_sunglasses" },
    ],
  },
  {
    marker: "University admissions are a problem too.",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Parcoursup, the national platform.",
    viewerFocus: "student on computer",
    slots: { who: "characters/cat_child_girl", prop: "props/computer_desk", label: "Parcoursup" },
  },
  {
    marker: "This year it had about one million applicants.",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "126,000 left without a place.",
    viewerFocus: "126,000",
    slots: { stat: "126,000", anchor: "cross", who: "characters/cat_sad", caption: "No university seat" },
  },

  // ── The movement spreads ─────────────────────────────────────────────
  {
    marker: "By late September, the movement had spread.",
    grammar: "EVIDENCE", emotion: "concern",
    purpose: "180+ schools disrupted.",
    viewerFocus: "Sept 29 card",
    slots: { title: "AROUND SEPT 29", body: "At least 180 schools disrupted nationwide" },
  },
  {
    marker: "Student unions called for more school blockades",
    grammar: "ICON_TRIPLE", emotion: "urgent",
    purpose: "Blockades, then teachers' demands.",
    viewerFocus: "blockades, conditions, money",
    slots: { items: "Blockades|Work conditions|More money", icons: "cross|worker|finance/money" },
    beats: [
      { text: "teachers' unions joined in", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "more money for education", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "The wave then drew in older movements.",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "The yellow vests return.",
    viewerFocus: "worker with a yellow vest",
    slots: { who: "characters/cat_worker", prop: "props/yellow_vest", label: "Yellow vests" },
  },
  {
    marker: "So was Block Everything",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Block Everything, organized on social media.",
    viewerFocus: "phone, speech bubble",
    slots: { who: "characters/cat_investor_phone", prop: "props/speech_bubble", label: "Block Everything" },
  },
  {
    marker: "The most dangerous were the black bloc",
    grammar: "SOLO", emotion: "urgent",
    purpose: "The black bloc.",
    viewerFocus: "BLACK BLOC",
    slots: { who: "characters/cat_surprised", keyword: "BLACK BLOC", prop: "warning" },
  },
  {
    marker: "They escalated the October 17 riots",
    grammar: "CAUSE_EFFECT", emotion: "urgent",
    purpose: "Black bloc → escalation.",
    viewerFocus: "black bloc → riots escalate",
    slots: { cause: "Black bloc", effect: "Riots escalate", causeIcon: "people/person", effectIcon: "finance/trending_up" },
    beats: [
      { text: "throwing bottles, stones", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "That is why this protest got so big",
    grammar: "ICON_TRIPLE", emotion: "concern",
    purpose: "Three motives: demands, profit, chaos.",
    viewerFocus: "demands, profit, chaos",
    slots: { items: "Demands|Profit|Chaos", icons: "props/speech_bubble|finance/money|props/fire" },
    beats: [
      { text: "some saw a chance to profit", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "some just wanted everything to burn", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },

  // ── Deeper causes ────────────────────────────────────────────────────
  {
    marker: "Some argue that education was only the trigger",
    grammar: "VISUAL_METAPHOR", emotion: "curious",
    purpose: "Education as the last drop.",
    viewerFocus: "trigger vs overflowing glass",
    slots: { setup: "Trigger: schools", payoff: "Glass overflows", leftAsset: "props/school", rightAsset: "finance/trending_up" },
    beats: [
      { text: "the last drop in a glass", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "First, the rising cost of living.",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "Cause one: cost of living.",
    viewerFocus: "costs up, wages lag",
    slots: { icons: "finance/expense|finance/inflation|finance/wallet", items: "Cost of living|Energy, food|Wages lag", who: "characters/cat_worker" },
    beats: [
      { text: "Energy and food keep getting pricier", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "wages do not always keep up", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "According to INSEE",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "Inflation 3.1%, energy 21.3%.",
    viewerFocus: "+3.1% vs +21.3%",
    slots: { left: "Prices +3.1%", right: "Energy +21.3%", leftAsset: "finance/inflation", rightAsset: "finance/trending_up" },
    beats: [
      { text: "Energy prices alone jumped", importance: 0.7, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Low-income people feel this most.",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "9.8 million below the poverty line.",
    viewerFocus: "9.8M",
    slots: { stat: "9.8M", anchor: "people/person", who: "characters/cat_sad", caption: "Below poverty line" },
  },
  {
    marker: "Second, inequality.",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Top fifth vs bottom fifth.",
    viewerFocus: "38.8% vs 8.4%",
    slots: { left: "Top fifth: 38.8%", right: "Bottom: 8.4%", leftAsset: "finance/wallet", rightAsset: "finance/money" },
    beats: [
      { text: "while the poorest fifth", importance: 0.7, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "And it is not only money.",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "A family that can't get ahead.",
    viewerFocus: "burdened family at the table",
    slots: { stage: "assets/scenes/dinner_table.svg", who: "characters/cat_debt_burden", anchorA: "seat_left", seatB: "mom", anchorB: "seat_right", caption: "Hard to get ahead" },
  },
  {
    marker: "Third, a loss of trust in the government.",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "Cause three: fuel tax, pensions, mass protests.",
    viewerFocus: "2018, 2023, protests",
    slots: { icons: "tax|finance/retirement|people/company", items: "2018: fuel tax|2023: pensions|Mass protests", who: "characters/cat_think" },
    beats: [
      { text: "to the pension reform of 2023", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "wave after wave of mass protests", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "The pension reform, which raised",
    grammar: "STAT_REVEAL", emotion: "concern",
    purpose: "Retirement age 62 to 64.",
    viewerFocus: "62 → 64",
    slots: { stat: "62→64", anchor: "finance/retirement", who: "characters/cat_shrug", caption: "Retirement age" },
  },
  {
    marker: "On October 17, the CGT",
    grammar: "TABLEAU", emotion: "urgent",
    purpose: "The CGT's demands.",
    viewerFocus: "worker in the factory",
    slots: { stage: "assets/scenes/factory.svg", who: "worker", anchorA: "stand", lineA: "Higher wages!", caption: "CGT union" },
  },
  {
    marker: "A former yellow vest protester told",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "Quote card: policies that favor the rich.",
    viewerFocus: "AP quote",
    slots: { title: "TO THE AP", body: "Against policies that favor the rich and make the poor pay" },
  },

  // ── Immigration and memes ────────────────────────────────────────────
  {
    marker: "But there is an even more sensitive issue",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "Suburban problems.",
    viewerFocus: "unemployment, unequal chances, police tension",
    slots: { icons: "cross|finance/trending_down|warning", items: "Unemployment|Unequal chances|Police tension", who: "characters/cat_think" },
    beats: [
      { text: "unequal opportunities", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "tension with the police", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "These problems often get pulled into debates",
    grammar: "ICON_TRIPLE", emotion: "concern",
    purpose: "Three debates.",
    viewerFocus: "immigration, religion, identity",
    slots: { items: "Immigration|Religion|Identity", icons: "people/person|props/book|props/concept_card" },
    beats: [
      { text: "religion", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "national identity", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Since the riots, social media has filled",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "Derogatory memes spread.",
    viewerFocus: "cat on phone",
    slots: { who: "characters/cat_investor_phone", prop: "props/speech_bubble", label: "Ugly memes" },
  },
  {
    marker: "It took me a moment to get it.",
    grammar: "SOLO", emotion: "curious",
    purpose: "Decoding the jab.",
    viewerFocus: "thinking cat",
    slots: { who: "characters/cat_think", keyword: "THE JAB", prop: "props/thought_bubble" },
  },
  {
    marker: "In short, many people were focusing",
    grammar: "CHAR_PROP", emotion: "sad",
    purpose: "Attention turned to skin color.",
    viewerFocus: "sad cat",
    slots: { who: "characters/cat_sad", prop: "warning", label: "Skin color" },
  },

  // ── Reactions ────────────────────────────────────────────────────────
  {
    marker: "So how has France responded?",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Macron's Sunday address.",
    viewerFocus: "president on stage",
    slots: { stage: "assets/scenes/concert_stage.svg", who: "president", anchorA: "stand", lineA: "Anger and shame", caption: "Sunday address" },
  },
  {
    marker: "He added that peaceful protesters",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Don't lump peaceful protesters with rioters.",
    viewerFocus: "peaceful vs rioters",
    slots: { left: "Peaceful protest", right: "Rioters", leftAsset: "props/speech_bubble", rightAsset: "cross" },
    beats: [
      { text: "with those who destroy", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Anger can explain why people take to the streets.",
    grammar: "VISUAL_METAPHOR", emotion: "neutral",
    purpose: "A reason, not an excuse.",
    viewerFocus: "reason vs excuse",
    slots: { setup: "Anger: a reason", payoff: "Not an excuse", leftAsset: "props/speech_bubble", rightAsset: "cross" },
    beats: [
      { text: "It cannot be an excuse", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "The government also says it is trying.",
    grammar: "CAUSE_EFFECT", emotion: "sarcastic",
    purpose: "The government's excuse: wars push fuel up.",
    viewerFocus: "wars → fuel up",
    slots: { cause: "Wars abroad", effect: "Fuel prices up", causeIcon: "warning", effectIcon: "finance/inflation" },
    beats: [
      { text: "pushing fuel prices up", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Abroad, President Donald Trump weighed in",
    grammar: "FRAMEBOX", emotion: "surprise",
    purpose: "Trump's reaction from abroad.",
    viewerFocus: "world map, cat pointing",
    slots: { content: "backgrounds/evidence-map-01.jpg", caption: "Trump: close borders", who: "characters/cat_point_left" },
  },
  {
    marker: "Russia brushed off any suggestion",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "Russia's reaction.",
    viewerFocus: "Russia card",
    slots: { title: "RUSSIA", body: "Denies any role · Blames France's own policies" },
  },
  {
    marker: "At home, unions and protesters do not accept",
    grammar: "CHAR_PROP", emotion: "urgent",
    purpose: "Protesters reject the explanation.",
    viewerFocus: "worker with a cross",
    slots: { who: "characters/cat_worker", prop: "cross", label: "Not accepted" },
  },

  // ── 2027 ─────────────────────────────────────────────────────────────
  {
    marker: "And time matters",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "The 2027 election is six months away.",
    viewerFocus: "2027",
    slots: { stat: "2027", anchor: "props/calendar", who: "characters/cat_talk", caption: "Election in 6 months" },
  },
  {
    marker: "These final months may be the hardest",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "Approval 15% vs disapproval 82%.",
    viewerFocus: "15% vs 82%",
    slots: { left: "Approve: 15%", right: "Disapprove: 82%", leftAsset: "finance/trending_down", rightAsset: "cross" },
    beats: [
      { text: "while 82 percent", importance: 0.7, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "His decision to call snap parliamentary elections",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "A fragmented parliament.",
    viewerFocus: "shrugging cat",
    slots: { who: "characters/cat_shrug", prop: "props/concept_card", label: "Fragmented" },
  },
  {
    marker: "Right after October 17, Marine Le Pen",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "Le Pen's attack.",
    viewerFocus: "Le Pen card",
    slots: { title: "MARINE LE PEN", body: "Government: exhausted, adrift, unable to respond" },
  },
  {
    marker: "She is presenting herself",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Le Pen at 37% in round one.",
    viewerFocus: "37%",
    slots: { stat: "37%", anchor: "props/concept_card", who: "characters/cat_surprised", caption: "Le Pen · round one" },
  },
  {
    marker: "Édouard Philippe, a former prime minister",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Philippe: action, not speeches.",
    viewerFocus: "politician at the desk",
    slots: { stage: "assets/scenes/office_desk.svg", who: "politician", anchorA: "desk", lineA: "Action, not speeches", caption: "Édouard Philippe" },
  },
  {
    marker: "On the left, Jean-Luc Mélenchon",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Mélenchon demands Macron listen; also criticized.",
    viewerFocus: "talking cat, then shrug",
    slots: { who: "characters/cat_talk", prop: "props/speech_bubble", label: "Mélenchon" },
    beats: [
      { text: "But he was also criticized", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_shrug" },
    ],
  },
  {
    marker: "In the end, the candidates will have to show",
    grammar: "POLICY_LIST", emotion: "neutral",
    purpose: "What candidates must deliver.",
    viewerFocus: "prices, jobs, schools, trust",
    slots: { items: "Prices|Jobs|Schools|Trust", icons: "finance/inflation|worker|props/school|props/speech_bubble" },
    beats: [
      { text: "jobs", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "education", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "and trust", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },

  // ── Protest culture ──────────────────────────────────────────────────
  {
    marker: "Zoom out, and you see one of Europe's leading powers",
    grammar: "PHOTO_EVIDENCE", emotion: "neutral", photoTreatment: "full_bleed",
    purpose: "Zoom out to Europe.",
    viewerFocus: "map",
    slots: { photo: "backgrounds/evidence-map-04.jpg", caption: "A power in turmoil" },
  },
  {
    marker: "France is a birthplace of revolutions and protests",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "1789 and a culture of protest.",
    viewerFocus: "cat in the courtroom",
    slots: { stage: "assets/scenes/courtroom.svg", who: "characters/cat_think", anchorA: "stand", prop: "props/book", propPlacement: "right", caption: "Since 1789" },
  },
  {
    marker: "In recent memory, there were the yellow vests",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Recent waves: 2018, 2023, 2026.",
    viewerFocus: "2018, 2023, 2026",
    slots: { icons: "props/yellow_vest|props/fire|props/school", items: "2018: vests|2023: riots|2026: schools", who: "characters/cat_explain" },
    beats: [
      { text: "and in 2023", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "This time, it began with schools", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "To be fair, this does not mean French history",
    grammar: "SOLO", emotion: "sarcastic",
    purpose: "Not a fixed cycle.",
    viewerFocus: "shrugging cat",
    slots: { who: "characters/cat_shrug", keyword: "NOT A CYCLE", prop: "props/hourglass" },
  },
  {
    marker: "But if old conflicts stay unresolved",
    grammar: "DIAGRAM", emotion: "concern",
    purpose: "Old conflicts + new crises = worse.",
    viewerFocus: "loop",
    slots: { items: "Old conflicts|New crises|Worse", icons: "props/hourglass|warning|finance/trending_down" },
    beats: [
      { text: "new crises keep appearing", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "things only get worse", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "On the other hand, yes, the policy problems are real.",
    grammar: "VISUAL_METAPHOR", emotion: "concern",
    purpose: "Real problems, but cover for violence.",
    viewerFocus: "real problems vs cover",
    slots: { setup: "Real problems", payoff: "Cover for violence", leftAsset: "props/concept_card", rightAsset: "warning" },
    beats: [
      { text: "But protests and strikes", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "French law gives people the right",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "The right to strike; a rail strike upends travel.",
    viewerFocus: "stranded commuter on a train",
    slots: { stage: "assets/scenes/train_interior.svg", who: "characters/cat_worker", anchorA: "seat_left", caption: "Rail strike" },
  },
  {
    marker: "Don't like a new policy?",
    grammar: "BUILD_UP", emotion: "sarcastic",
    purpose: "The escalating joke.",
    viewerFocus: "policy, pensions, fuel",
    slots: { icons: "props/concept_card|finance/retirement|finance/inflation", items: "New policy?|Pensions?|Fuel up?", who: "characters/cat_shrug" },
    beats: [
      { text: "Against pension reform?", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Fuel prices up?", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "When some marches keep turning into riots",
    grammar: "BUILD_UP", emotion: "sad",
    purpose: "The bill, item by item.",
    viewerFocus: "shops, repairs, police, wages, state",
    slots: { icons: "finance/loss|finance/bank|people/person|finance/wallet|finance/expense", items: "Shops close|Repairs|Police strain|Lost pay|State pays" },
    beats: [
      { text: "public buildings need repairs", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "police work under constant strain", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "workers lose income", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "the state pays", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "And at a deeper level, it is a crisis of trust.",
    grammar: "SOLO", emotion: "sad",
    purpose: "The real crisis: trust.",
    viewerFocus: "TRUST",
    slots: { who: "characters/cat_sad", keyword: "TRUST", prop: "warning" },
  },

  // ── What next ────────────────────────────────────────────────────────
  {
    marker: "So will France see more chaotic weekends",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "Will it happen again?",
    viewerFocus: "question and answer",
    slots: { q: "More chaotic weekends?", a: "Likely, yes", who: "characters/cat_think" },
    beats: [
      { text: "I think there is good reason", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "If living costs stay high",
    grammar: "ICON_TRIPLE", emotion: "concern",
    purpose: "Three conditions for more anger.",
    viewerFocus: "costs, jobs, inequality",
    slots: { items: "High costs|Shaky jobs|Inequality", icons: "finance/inflation|worker|finance/money" },
    beats: [
      { text: "young people's job prospects", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "and inequality does not improve", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "In the short term, buildings must be repaired",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Repairs and trials.",
    viewerFocus: "worker at the construction site",
    slots: { stage: "assets/scenes/construction.svg", who: "worker", anchorA: "stand", prop: "finance/expense", propPlacement: "right", caption: "Rebuild, then trials" },
  },
  {
    marker: "But the biggest challenge is political.",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "Election dates.",
    viewerFocus: "April 18",
    slots: { stat: "Apr 18", anchor: "props/calendar", who: "characters/cat_explain", caption: "Round two: May 2" },
  },

  // ── Close ────────────────────────────────────────────────────────────
  {
    marker: "In the end, riots are never a good thing.",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Riots are bad — at least PSG won.",
    viewerFocus: "cat at the stadium",
    slots: { stage: "assets/scenes/stadium.svg", who: "characters/cat_sad", anchorA: "stand", caption: "At least PSG won" },
    beats: [
      { text: "At least Paris Saint-Germain", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_happy" },
    ],
  },
  {
    marker: "The real problems remain",
    grammar: "POLICY_LIST", emotion: "concern",
    purpose: "The problems that remain.",
    viewerFocus: "prices, schools, inequality, trust",
    slots: { items: "Prices|Schools|Inequality|Trust", icons: "finance/inflation|props/book|finance/money|warning" },
    beats: [
      { text: "underfunded schools", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "inequality", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "and trust in government", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Online, it looked like a video game.",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Close the loop: no reset button.",
    viewerFocus: "cat with phone, then explaining",
    slots: { who: "characters/cat_investor_phone", prop: "props/speech_bubble", label: "No reset button" },
    beats: [
      { text: "How France solves this", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_explain" },
    ],
  },
];
