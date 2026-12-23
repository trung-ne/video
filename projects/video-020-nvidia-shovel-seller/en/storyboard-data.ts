// Lean — "I researched Nvidia so you don't have to", English version.
// Script: /translate-script from "Tôi tìm hiểu công ty Nvidia để bạn không phải làm" (translation-notes.en.md);
// voiced by Kokoro am_echo at 1.15x (--engine kokoro --voice am_echo --lang en --speed 1.15).
// Look: VISUAL_STYLE "icon", style-d props/chip carries the story, each stage used once,
// hook image (dig for gold vs sell shovels) returns at the end. cat_explain avoided (off-model in style d).

import type { LeanAuthoredScene } from "../../../src/types/storyboard";

export const QUALITY_PROFILE = "lean";
export const VISUAL_STYLE = "icon";

export const CAST = {
  host: { src: "characters/cat_talk", poseFamily: "narrator" as const },
  jensen: { src: "characters/cat_business" },
  valentine: { src: "characters/cat_investor_contract" },
  tsmc: { src: "characters/cat_worker" },
};

export const SCENES: LeanAuthoredScene[] = [
  // ── Cold open ────────────────────────────────────────────────────────
  {
    marker: "In 1997, this company had exactly one month",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Hook: one month of payroll from death.",
    viewerFocus: "1 month",
    slots: { stat: "1 month", anchor: "finance/wallet", who: "characters/cat_surprised", caption: "Payroll left · 1997" },
  },
  {
    marker: "Today, it is one of the most valuable companies",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Now near the top of the world.",
    viewerFocus: "cat with trophy",
    slots: { who: "characters/cat_sunglasses", prop: "props/trophy", label: "Most valuable" },
  },
  {
    marker: "Ask ChatGPT a question, watch a video made by AI",
    grammar: "BUILD_UP", emotion: "curious",
    purpose: "Everyday things that run on its chips.",
    viewerFocus: "chat, AI video, gaming",
    slots: { icons: "props/smartphone|props/brain|props/tv", items: "ChatGPT|AI video|Gaming", who: "characters/cat_think" },
    beats: [
      { text: "watch a video made by AI", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "or just play a game on your laptop", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Somewhere along the way, one of its chips",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "One chip behind all of it.",
    viewerFocus: "the chip",
    slots: { who: "characters/cat_point_left", prop: "props/chip", label: "Working flat out" },
  },
  {
    marker: "That company is Nvidia. I am the Cat.",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Channel ident in the library.",
    viewerFocus: "host with the book",
    slots: { stage: "assets/scenes/library.svg", who: "host", anchorA: "table", prop: "props/book", propPlacement: "right", caption: "Nvidia" },
  },
  {
    marker: "To me, Nvidia is the textbook case",
    grammar: "VISUAL_METAPHOR", emotion: "curious",
    purpose: "Gold rush: miners vs shovel sellers.",
    viewerFocus: "dig vs sell shovels",
    slots: { setup: "Dig for gold", payoff: "Sell shovels", leftAsset: "worker", rightAsset: "finance/revenue" },
    beats: [
      { text: "They are the ones selling shovels", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "As always, this video is for information only",
    grammar: "SOLO", emotion: "neutral",
    purpose: "Disclaimer.",
    viewerFocus: "NOT ADVICE",
    slots: { who: "characters/cat_think", keyword: "Not advice", prop: "finance/warning" },
  },

  // ── 1993: Denny's ────────────────────────────────────────────────────
  {
    marker: "Nvidia's story begins in 1993, at a Denny's",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Three engineers at a cheap diner.",
    viewerFocus: "founders at the diner table",
    slots: { stage: "assets/scenes/restaurant.svg", who: "jensen", anchorA: "seat_left", seatB: "characters/cat_think", anchorB: "seat_right", caption: "Denny's · 1993" },
  },
  {
    marker: "Their names were Jensen Huang",
    grammar: "ICON_TRIPLE", emotion: "neutral",
    purpose: "The three founders.",
    viewerFocus: "three names",
    slots: { items: "Jensen Huang|Malachowsky|Curtis Priem", icons: "people/person|people/person|people/person" },
    beats: [
      { text: "Chris Malachowsky", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Curtis Priem", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "They were looking at a corner most of the world ignored",
    grammar: "COMPARE", emotion: "curious",
    purpose: "PCs: rare at home, mostly in offices.",
    viewerFocus: "home vs office",
    slots: { left: "Rare at home", right: "Offices only", leftAsset: "finance/house", rightAsset: "people/company" },
    beats: [
      { text: "You mostly found them in offices", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "But the three of them believed the PC",
    grammar: "CHAR_PROP", emotion: "hopeful",
    purpose: "The niche: 3D graphics for games.",
    viewerFocus: "cat with the screen",
    slots: { who: "jensen", prop: "props/tv", label: "3D for games" },
  },
  {
    marker: "Computers back then were built for work",
    grammar: "TABLEAU", emotion: "sarcastic",
    purpose: "Dull work machines.",
    viewerFocus: "bored cat at a desk",
    slots: { stage: "assets/scenes/office_desk.svg", who: "characters/cat_shrug", anchorA: "desk", caption: "Dull PCs" },
  },
  {
    marker: "Games were technically hard to make",
    grammar: "COMPARE", emotion: "curious",
    purpose: "Hard to build, but they sell.",
    viewerFocus: "hard vs sells",
    slots: { left: "Hard to make", right: "Sells well", leftAsset: "props/brain", rightAsset: "finance/revenue" },
    beats: [
      { text: "but they sold extremely well", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "It was a bold idea, but few people believed",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "Only $40K to start.",
    viewerFocus: "$40K",
    slots: { stat: "$40K", anchor: "finance/wallet", who: "characters/cat_sad", caption: "Not enough" },
  },

  // ── Sequoia ──────────────────────────────────────────────────────────
  {
    marker: "So Jensen turned to old connections.",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Introduced to Don Valentine of Sequoia.",
    viewerFocus: "Jensen meets the investor",
    slots: { stage: "assets/scenes/boardroom.svg", who: "jensen", anchorA: "seat_left", seatB: "valentine", anchorB: "seat_right", caption: "Sequoia Capital" },
  },
  {
    marker: "Jensen later admitted he was so nervous",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "A shaky pitch, funded anyway.",
    viewerFocus: "nervous cat",
    slots: { who: "characters/cat_surprised", prop: "props/hourglass", label: "Shaky pitch" },
    beats: [
      { text: "Sequoia invested anyway", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_happy" },
    ],
  },
  {
    marker: "By some accounts, Nvidia's early venture money",
    grammar: "DIALOGUE_QA", emotion: "sarcastic",
    purpose: "Valentine's warning.",
    viewerFocus: "investor warns founder",
    slots: { asker: "valentine", answerer: "jensen", askerText: "Lose it, I kill you.", answererText: "Got it." },
    beats: [
      { text: "if you lose my money", importance: 0.7, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },

  // ── NV1 flop → 30 days ───────────────────────────────────────────────
  {
    marker: "With money in hand, the company released",
    grammar: "CHAR_PROP", emotion: "hopeful",
    purpose: "First product: NV1, 1995.",
    viewerFocus: "the NV1 chip",
    slots: { who: "characters/cat_happy", prop: "props/chip", label: "NV1 · 1995" },
  },
  {
    marker: "It was a total flop.",
    grammar: "BUILD_UP", emotion: "surprise",
    purpose: "250K shipped, 249K back, <1% sold.",
    viewerFocus: "250K / 249K / <1%",
    slots: { icons: "props/chip|finance/loss|cross", items: "250K shipped|249K back|<1% sold", who: "characters/cat_surprised" },
    beats: [
      { text: "By one well-known account", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
      { text: "Less than one percent", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "That failure nearly wiped the company out.",
    grammar: "CAUSE_EFFECT", emotion: "sad",
    purpose: "Sega deal gone, layoffs.",
    viewerFocus: "deal off → layoffs",
    slots: { cause: "Sega deal off", effect: "Layoffs", causeIcon: "cross", effectIcon: "worker" },
    beats: [
      { text: "Nvidia had to lay off", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "By the time it launched its rescue product",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "Callback to the hook: one month left.",
    viewerFocus: "1 month",
    slots: { stat: "1 month", anchor: "props/hourglass", who: "characters/cat_sad", caption: "RIVA 128 · 1997" },
  },
  {
    marker: "That moment gave birth to an unofficial motto",
    grammar: "SOLO", emotion: "urgent",
    purpose: "The motto: 30 days from going out of business.",
    viewerFocus: "30 DAYS",
    slots: { who: "characters/cat_surprised", keyword: "30 days", prop: "props/calendar" },
  },
  {
    marker: "It became part of the culture.",
    grammar: "CHAR_PROP", emotion: "urgent",
    purpose: "Act as if you could die tomorrow.",
    viewerFocus: "fire under the cat",
    slots: { who: "characters/cat_point_left", prop: "props/fire", label: "Never comfy" },
  },
  {
    marker: "Luckily, this time they got it right.",
    grammar: "STAT_REVEAL", emotion: "happy",
    purpose: "RIVA 128 sells a million in four months.",
    viewerFocus: "1M",
    slots: { stat: "1M", anchor: "finance/trending_up", who: "characters/cat_happy", caption: "In 4 months" },
  },
  {
    marker: "But the biggest milestone of that era came in 1999.",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "GeForce 256 coins the GPU.",
    viewerFocus: "the first GPU",
    slots: { who: "characters/cat_teacher", prop: "props/chip", label: "The first GPU" },
  },
  {
    marker: "Through the 2000s, Nvidia tightened its grip",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Gaming dominance, the first Xbox.",
    viewerFocus: "kid gaming on the sofa",
    slots: { stage: "assets/scenes/living_room.svg", who: "characters/cat_child_boy", anchorA: "sofa_left", prop: "props/tv", propPlacement: "right", caption: "First Xbox" },
  },
  {
    marker: "But it slowly fell into a trap.",
    grammar: "SOLO", emotion: "concern",
    purpose: "Boxed in as a gamer-chip company.",
    viewerFocus: "GAMER CHIPS",
    slots: { who: "characters/cat_shrug", keyword: "Gamer chips", prop: "warning" },
  },
  {
    marker: "Competing with Intel and AMD was not going badly",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Stuck next to two giants.",
    viewerFocus: "giants vs Nvidia",
    slots: { left: "Intel · AMD", right: "Nvidia", leftAsset: "people/company", rightAsset: "props/chip" },
    beats: [
      { text: "It needed something new", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── CUDA ─────────────────────────────────────────────────────────────
  {
    marker: "So in 2006, Nvidia launched a software platform called CUDA.",
    grammar: "CAUSE_EFFECT", emotion: "hopeful",
    purpose: "CUDA turns game GPUs into science tools.",
    viewerFocus: "game GPU → science",
    slots: { cause: "Game GPU", effect: "CUDA · science", causeIcon: "props/tv", effectIcon: "props/brain" },
    beats: [
      { text: "and use them for ordinary scientific calculations", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "This matters. Think of a CPU as a brilliant professor.",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "CPU = one brilliant professor.",
    viewerFocus: "professor at the board",
    slots: { stage: "assets/scenes/classroom.svg", who: "characters/cat_teacher", anchorA: "board", caption: "CPU = professor" },
  },
  {
    marker: "A GPU is more like an army of thousands",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "GPU = thousands of kids doing simple sums.",
    viewerFocus: "school kid with the school",
    slots: { who: "characters/cat_child_school", prop: "props/school", label: "1,000s of kids" },
  },
  {
    marker: "For problems that can be split into many small pieces",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "The army wins on parallel problems — like AI.",
    viewerFocus: "professor vs army",
    slots: { left: "1 professor", right: "100x faster", leftAsset: "props/book", rightAsset: "props/school" },
    beats: [
      { text: "that army beats the professor", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "After 2006, Nvidia poured money into CUDA",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Years of planting, no harvest.",
    viewerFocus: "cat working the field",
    slots: { stage: "assets/scenes/farm_field.svg", who: "characters/cat_worker", anchorA: "stand", caption: "No profit yet" },
  },
  {
    marker: "University researchers discovered that Nvidia GPUs",
    grammar: "DIAGRAM", emotion: "hopeful",
    purpose: "GPU + CUDA → deep learning.",
    viewerFocus: "GPU, CUDA, deep learning",
    slots: { items: "GPU|+ CUDA|Deep learning", icons: "props/chip|props/book|props/brain" },
    beats: [
      { text: "plus CUDA", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "speeding up deep learning", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "The breakthrough came when an image recognition model",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Winning the big competition.",
    viewerFocus: "cat with the trophy in the stadium",
    slots: { stage: "assets/scenes/stadium.svg", who: "characters/cat_sunglasses", anchorA: "stand", prop: "props/trophy", propPlacement: "right", caption: "2012 win" },
  },
  {
    marker: "The seeds Nvidia had planted",
    grammar: "BUILD_UP", emotion: "happy",
    purpose: "1999 GPU + 2006 CUDA finally pay off.",
    viewerFocus: "seeds → payoff",
    slots: { icons: "props/chip|props/book|finance/profit", items: "1999 GPU|2006 CUDA|Payoff" },
    beats: [
      { text: "and CUDA in 2006", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "were finally paying off", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "You know the rest. When ChatGPT launched",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "ChatGPT starts the race for computing power.",
    viewerFocus: "2022",
    slots: { stat: "2022", anchor: "props/smartphone", who: "characters/cat_surprised", caption: "The AI race" },
  },
  {
    marker: "Revenue exploded.",
    grammar: "PHOTO_EVIDENCE", emotion: "happy", photoTreatment: "full_bleed",
    purpose: "A real rising chart carries the boom.",
    viewerFocus: "a chart going up",
    slots: { photo: "backgrounds/trading_workstation.jpg" },
  },

  // ── Why AI needs chips ───────────────────────────────────────────────
  {
    marker: "Before we get to how Nvidia makes money",
    grammar: "SOLO", emotion: "curious",
    purpose: "Chapter turn: why AI needs chips.",
    viewerFocus: "WHY CHIPS?",
    slots: { who: "characters/cat_think", keyword: "Why chips?", prop: "props/chip" },
  },
  {
    marker: "With traditional software, a programmer writes",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Rules vs learning from examples.",
    viewerFocus: "rules vs examples",
    slots: { left: "If A, do B", right: "Learns patterns", leftAsset: "props/book", rightAsset: "props/brain" },
    beats: [
      { text: "Machine learning works the other way around", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "To teach an AI to recognize a cat",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Millions of cat photos.",
    viewerFocus: "cat with a photo frame",
    slots: { who: "characters/cat_happy", prop: "props/photo_frame", label: "Millions of cats" },
  },
  {
    marker: "Every time it guesses wrong",
    grammar: "CAUSE_EFFECT", emotion: "neutral",
    purpose: "Wrong guess → nudge the weights.",
    viewerFocus: "wrong → nudge",
    slots: { cause: "Wrong guess", effect: "Nudge weights", causeIcon: "cross", effectIcon: "finance/exchange" },
    beats: [
      { text: "the system nudges some numbers", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "An AI model holds billions of these numbers.",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Billions of numbers, trillions of tweaks.",
    viewerFocus: "Billions",
    slots: { stat: "Billions", anchor: "props/brain", who: "characters/cat_think", caption: "Trillions of tweaks" },
  },
  {
    marker: "Each step is extremely simple",
    grammar: "BUILD_UP", emotion: "curious",
    purpose: "Simple math, repeated endlessly — enter the GPU.",
    viewerFocus: "simple → repeated → GPU",
    slots: { icons: "plus|props/hourglass|props/chip", items: "Simple math|Repeated|Enter the GPU", who: "characters/cat_point_left" },
    beats: [
      { text: "But it has to be repeated", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "And that is where the GPU comes in", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "GPUs were originally made to draw games.",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Millions of pixels per frame.",
    viewerFocus: "kid gaming in the bedroom",
    slots: { stage: "assets/scenes/bedroom.svg", who: "characters/cat_child_girl", anchorA: "floor", prop: "props/tv", propPlacement: "right", caption: "Millions of pixels" },
  },
  {
    marker: "So engineers packed thousands of small cores",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Thousands of cores = parallel computing.",
    viewerFocus: "the chip",
    slots: { who: "characters/cat_teacher", prop: "props/chip", label: "Parallel" },
  },
  {
    marker: "It fits AI perfectly.",
    grammar: "TABLEAU", emotion: "urgent",
    purpose: "Everyone scrambles to buy Nvidia GPUs.",
    viewerFocus: "buyer at the counter",
    slots: { stage: "assets/scenes/shop_counter.svg", who: "characters/cat_investor_phone", anchorA: "counter_left", prop: "props/chip", propPlacement: "right", caption: "Buy GPUs!" },
  },
  {
    marker: "So what is the computing power I keep mentioning?",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "Define computing power.",
    viewerFocus: "question → answer",
    slots: { q: "Computing power?", a: "Math per second", who: "characters/cat_think" },
    beats: [
      { text: "Simply put", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Training a model like ChatGPT takes so much math",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "Laptop: thousands of years. GPUs: weeks.",
    viewerFocus: "1,000 years vs weeks",
    slots: { left: "Laptop: 1,000 yrs", right: "GPUs: weeks", leftAsset: "props/hourglass", rightAsset: "props/chip" },
    beats: [
      { text: "Put tens of thousands of Nvidia GPUs", importance: 0.7, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Computing power decides whether you train",
    grammar: "CHAR_PROP", emotion: "urgent",
    purpose: "First to ship wins.",
    viewerFocus: "cat with trophy",
    slots: { who: "characters/cat_sunglasses", prop: "props/trophy", label: "First wins" },
  },
  {
    marker: "Even after training, every question you type",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Every question still costs compute.",
    viewerFocus: "cat typing on the phone at a cafe",
    slots: { stage: "assets/scenes/cafe.svg", who: "characters/cat_investor_phone", anchorA: "counter_left", caption: "Billions of calcs" },
  },
  {
    marker: "By one estimate, an AI search engine needs eight GPUs",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Eight GPUs per answer; bottomless demand.",
    viewerFocus: "8 GPUs",
    slots: { stat: "8 GPUs", anchor: "props/chip", who: "characters/cat_surprised", caption: "Per question" },
  },

  // ── Data center ──────────────────────────────────────────────────────
  {
    marker: "Now let's look at the business itself.",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Chapter turn: the business, segment one.",
    viewerFocus: "cat with revenue",
    slots: { who: "characters/cat_business", prop: "people/company", label: "Data center" },
  },
  {
    marker: "At its core, this segment is about selling chips.",
    grammar: "CAUSE_EFFECT", emotion: "neutral",
    purpose: "Chips, named after where they go.",
    viewerFocus: "chips → data centers",
    slots: { cause: "Chips", effect: "Data centers", causeIcon: "props/chip", effectIcon: "people/company" },
    beats: [
      { text: "But Nvidia names it", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "A data center is a huge building full of servers",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Huge buildings where AI lives.",
    viewerFocus: "worker at the giant build",
    slots: { stage: "assets/scenes/construction.svg", who: "characters/cat_worker", anchorA: "stand", caption: "Data center" },
  },
  {
    marker: "Nvidia sells them GPUs, plus complete AI server systems",
    grammar: "POLICY_LIST", emotion: "neutral",
    purpose: "Who buys.",
    viewerFocus: "four buyer types",
    slots: { items: "Cloud|AI labs|Businesses|Governments", icons: "people/company|props/brain|finance/portfolio|finance/bank" },
    beats: [
      { text: "AI labs", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "businesses", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "and governments", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "In its fiscal year that ended in January 2026",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "$193.7B, +68%, 90% of revenue.",
    viewerFocus: "$193.7B",
    slots: { stat: "$193.7B", anchor: "finance/trending_up", who: "characters/cat_surprised", caption: "+68% · 90% share" },
  },
  {
    marker: "Ninety percent. A company I used to think of",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "From gamer cards to AI infrastructure.",
    viewerFocus: "gamer cards vs AI infra",
    slots: { left: "Gamer cards", right: "AI infra", leftAsset: "props/tv", rightAsset: "props/chip" },
    beats: [
      { text: "is now, at heart", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "The data center business has two revenue streams.",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "GPUs and networking.",
    viewerFocus: "GPUs vs networking",
    slots: { left: "GPUs", right: "Networking", leftAsset: "props/chip", rightAsset: "finance/exchange" },
    beats: [
      { text: "The second is networking equipment", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Networking alone brought in nearly 15 billion dollars",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "~$15B a quarter, tripled.",
    viewerFocus: "~$15B",
    slots: { stat: "~$15B", anchor: "finance/revenue", who: "characters/cat_surprised", caption: "1 quarter · x3" },
  },
  {
    marker: "Why does it matter so much?",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "The real problem: chips must talk fast.",
    viewerFocus: "why → chips must talk",
    slots: { q: "Why networking?", a: "Chips must talk", who: "characters/cat_think" },
    beats: [
      { text: "the real problem is getting them to talk", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "An AI model is so big that no single GPU can hold it",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Huge model, split up, results swapped.",
    viewerFocus: "model → split → swap",
    slots: { icons: "props/brain|props/chip|finance/exchange", items: "Huge model|Split up|Swap results" },
    beats: [
      { text: "so it gets split up", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "they constantly swap", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "If the links between them are slow",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Slow links: everyone waits.",
    viewerFocus: "cat waiting on the platform",
    slots: { stage: "assets/scenes/subway_platform.svg", who: "characters/cat_sad", anchorA: "stand", caption: "Everyone waits" },
  },
  {
    marker: "Nvidia solved this in two ways.",
    grammar: "TABLEAU", emotion: "hopeful",
    purpose: "NVLink, the highway inside a rack.",
    viewerFocus: "cat pointing down the road",
    slots: { stage: "assets/scenes/street.svg", who: "characters/cat_point_left", anchorA: "sidewalk", caption: "NVLink highway" },
  },
  {
    marker: "A highway sounds a bit odd",
    grammar: "VISUAL_METAPHOR", emotion: "happy",
    purpose: "Dozens of GPUs act as one giant GPU.",
    viewerFocus: "many → one giant",
    slots: { setup: "Dozens of GPUs", payoff: "One giant GPU", leftAsset: "props/chip", rightAsset: "props/muscle_arm" },
    beats: [
      { text: "Thanks to NVLink", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "To connect many racks together, Nvidia went shopping.",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Mellanox, nearly $7B.",
    viewerFocus: "~$7B",
    slots: { stat: "~$7B", anchor: "finance/money", who: "characters/cat_business", caption: "Mellanox · 2019" },
  },
  {
    marker: "At the time, many people wondered why",
    grammar: "DIALOGUE_QA", emotion: "sarcastic",
    purpose: "Doubters then, obvious now.",
    viewerFocus: "doubter vs host",
    slots: { asker: "characters/cat_shrug", answerer: "host", askerText: "A network firm?", answererText: "Obvious now.", stage: "assets/scenes/bar.svg", anchorA: "counter_left", anchorB: "counter_right" },
    beats: [
      { text: "Now the answer is obvious", importance: 0.6, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },
  {
    marker: "That deal let Nvidia sell a complete supercomputer",
    grammar: "ICON_TRIPLE", emotion: "happy",
    purpose: "Compute + connections = supercomputer.",
    viewerFocus: "compute, links, system",
    slots: { items: "Compute|Connections|Supercomputer", icons: "props/chip|finance/exchange|props/muscle_arm" },
    beats: [
      { text: "and the connections", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "You could never do that", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "It is a textbook example of spotting a bottleneck",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Saw the bottleneck early; most of the profit.",
    viewerFocus: "cat with profit",
    slots: { who: "characters/cat_sunglasses", prop: "finance/profit", label: "Most profit" },
  },

  // ── Gaming ───────────────────────────────────────────────────────────
  {
    marker: "The second segment is gaming, where it all started.",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Gaming: where it all began.",
    viewerFocus: "kid with the screen",
    slots: { who: "characters/cat_child_boy", prop: "props/tv", label: "Gaming" },
  },
  {
    marker: "It is mainly graphics cards for gamers",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "The RTX line-up.",
    viewerFocus: "three RTX cards",
    slots: { icons: "props/chip|props/chip|props/chip", items: "RTX 5060|RTX 5070|RTX 5090" },
    beats: [
      { text: "fifty-seventy", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "fifty-ninety", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "A graphics card is a board you plug into your computer",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "What a graphics card does.",
    viewerFocus: "teacher with the card",
    slots: { who: "characters/cat_teacher", prop: "props/chip", label: "Graphics card" },
  },
  {
    marker: "In fiscal 2026, gaming brought in 16 billion dollars",
    grammar: "COMPARE", emotion: "sarcastic",
    purpose: "$16B is tiny next to ~$200B.",
    viewerFocus: "$16B vs $200B",
    slots: { left: "Gaming $16B", right: "Data ctr $200B", leftAsset: "props/tv", rightAsset: "people/company" },
    beats: [
      { text: "but next to the data center", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Graphics cards used to be everything Nvidia had.",
    grammar: "SOLO", emotion: "neutral",
    purpose: "Now a side business — but it still matters.",
    viewerFocus: "SIDE BUSINESS",
    slots: { who: "characters/cat_think", keyword: "Side business", prop: "props/tv" },
  },
  {
    marker: "The reason is scale.",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Huge volume.",
    viewerFocus: "cat at the busy checkout",
    slots: { stage: "assets/scenes/supermarket.svg", who: "characters/cat_happy", anchorA: "counter", caption: "Huge volume" },
  },
  {
    marker: "First, bargaining power with TSMC",
    grammar: "DIALOGUE_QA", emotion: "happy",
    purpose: "Big orders, better prices from TSMC.",
    viewerFocus: "Nvidia orders, TSMC discounts",
    slots: { asker: "jensen", answerer: "tsmc", askerText: "Huge order!", answererText: "Better price." },
    beats: [
      { text: "you get better prices", importance: 0.6, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },
  {
    marker: "Second, it spreads out research costs.",
    grammar: "DIAGRAM", emotion: "neutral",
    purpose: "Fixed R&D spread over more cards.",
    viewerFocus: "R&D → more cards → cheaper",
    slots: { items: "Big R&D cost|More cards|Cheaper each", icons: "finance/expense|props/chip|finance/trending_down" },
    beats: [
      { text: "The more cards you sell", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "and the more room Nvidia has", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "In short, the huge crowd of gamers",
    grammar: "CAUSE_EFFECT", emotion: "happy",
    purpose: "Gamers make chips cheaper and faster.",
    viewerFocus: "gamers → cheaper, faster",
    slots: { cause: "Many gamers", effect: "Cheaper, faster", causeIcon: "people/company", effectIcon: "finance/trending_up" },
    beats: [
      { text: "and bring new ones out faster", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── Moat ─────────────────────────────────────────────────────────────
  {
    marker: "Now the more important question",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "Is it sustainable? The moat decides.",
    viewerFocus: "sustainable?",
    slots: { q: "Sustainable?", a: "The moat decides", who: "characters/cat_think" },
    beats: [
      { text: "Competitive advantage decides", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Its first advantage is CUDA.",
    grammar: "CHAR_PROP", emotion: "urgent",
    purpose: "CUDA runs only on Nvidia.",
    viewerFocus: "CUDA only",
    slots: { who: "characters/cat_point_left", prop: "props/chip", label: "CUDA only" },
  },
  {
    marker: "After nearly 20 years, CUDA has become",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Millions built careers on CUDA.",
    viewerFocus: "Millions",
    slots: { stat: "Millions", anchor: "people/company", who: "characters/cat_surprised", caption: "Built on CUDA" },
  },
  {
    marker: "Libraries, tools, courses, the entire AI community",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "The whole ecosystem orbits CUDA.",
    viewerFocus: "libraries, tools, courses, community",
    slots: { icons: "props/book|worker|props/school|people/company", items: "Libraries|Tools|Courses|Community" },
    beats: [
      { text: "tools", importance: 0.4, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "courses", importance: 0.4, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "the entire AI community", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "So even if a rival builds a chip",
    grammar: "POLICY_LIST", emotion: "concern",
    purpose: "Switching costs.",
    viewerFocus: "rewrite, retrain, risk",
    slots: { items: "Rewrite code|Retrain team|Risk breakage", icons: "props/book|props/school|warning" },
    beats: [
      { text: "retraining their engineers", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "and risking things breaking", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "It is a lot like the QWERTY keyboard.",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Not the best, but everyone learned it.",
    viewerFocus: "shrugging cat with a device",
    slots: { who: "characters/cat_shrug", prop: "props/smartphone", label: "QWERTY" },
  },
  {
    marker: "CUDA is the same for AI.",
    grammar: "TABLEAU", emotion: "hopeful",
    purpose: "The whole world stands on CUDA; stepping off is costly.",
    viewerFocus: "cat on the mountain",
    slots: { stage: "assets/scenes/mountain.svg", who: "characters/cat_sunglasses", anchorA: "stand", caption: "Hard to step off" },
  },
  {
    marker: "The second advantage is connecting thousands of chips.",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Not one strong chip: tens of thousands as one.",
    viewerFocus: "one chip → many → one system",
    slots: { icons: "props/chip|people/company|props/muscle_arm", items: "One chip|10,000s|One system" },
    beats: [
      { text: "but how to join tens of thousands", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "into one supercomputer", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "This is where Nvidia is ahead of many rivals.",
    grammar: "COMPARE", emotion: "happy",
    purpose: "Loose parts vs a whole system.",
    viewerFocus: "loose GPUs vs whole system",
    slots: { left: "Loose GPUs", right: "Whole system", leftAsset: "props/chip", rightAsset: "props/muscle_arm" },
    beats: [
      { text: "Nvidia sells the whole system", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── Close ────────────────────────────────────────────────────────────
  {
    marker: "So here is the Nvidia story in a nutshell.",
    grammar: "TABLEAU", emotion: "hopeful",
    purpose: "Long game, hardest problem, 20 years.",
    viewerFocus: "cat on the rooftop at night",
    slots: { stage: "assets/scenes/rooftop_night.svg", who: "characters/cat_think", anchorA: "stand", caption: "20-year bet" },
  },
  {
    marker: "When AI finally arrived",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Only one ready when AI came.",
    viewerFocus: "cat with trophy",
    slots: { who: "characters/cat_happy", prop: "props/trophy", label: "Ready first" },
  },
  {
    marker: "From a booth at Denny's and one month of payroll",
    grammar: "VISUAL_METAPHOR", emotion: "happy", heroVisual: true,
    purpose: "Close the loop: from one month of payroll to selling shovels.",
    viewerFocus: "wallet → shovel seller",
    slots: { setup: "1 month left", payoff: "Sells shovels", leftAsset: "finance/wallet", rightAsset: "finance/revenue" },
    beats: [
      { text: "to selling the shovels", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
];
