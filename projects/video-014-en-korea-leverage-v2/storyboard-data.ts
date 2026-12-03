// Lean v2 test — English, Kokoro voice. A condensed retelling of the Korea
// leverage story (video-012) to exercise the v2 look: VISUAL_STYLE "icon",
// BUILD_UP chains with carry, and a blurred-photo backdrop.

import type { LeanAuthoredScene } from "../../src/types/storyboard";

export const QUALITY_PROFILE = "lean";
export const VISUAL_STYLE = "icon";

export const CAST = {
  host: { src: "characters/cat_explain", poseFamily: "narrator" as const },
  broker: { src: "characters/cat_business" },
  investor: { src: "characters/cat_investor_phone" },
  worker: { src: "characters/cat_worker" },
};

export const SCENES: LeanAuthoredScene[] = [
  // ── Cold open ───────────────────────────────────────────────────────
  {
    marker: "In early 2026, in just a few days",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Open on the shock number.",
    viewerFocus: "KOSPI -18%",
    slots: { stat: "-18%", anchor: "finance/trending_down", who: "characters/cat_surprised", caption: "KOSPI · a few days" },
  },
  {
    marker: "Hundreds of billions of dollars",
    grammar: "PHOTO_EVIDENCE", emotion: "sad", photoTreatment: "full_bleed",
    purpose: "A real falling chart carries the loss.",
    viewerFocus: "red chart collapsing",
    slots: { photo: "backgrounds/evidence-market-pexels-10653886.jpg" },
  },
  {
    marker: "What stood out was how much borrowed money",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "The broker at the bank counter has run out of money to lend.",
    viewerFocus: "broker stops lending",
    slots: { stage: "assets/scenes/bank_interior.svg", who: "broker", anchorA: "counter_left", prop: "finance/warning", propPlacement: "right" },
    beats: [
      { text: "had to stop lending", importance: 0.7, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_shrug" },
    ],
  },

  // ── The belief ──────────────────────────────────────────────────────
  {
    marker: "When people think of Korea",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Cute image vs the get-rich-quick belief.",
    viewerFocus: "investing as a shortcut",
    slots: { who: "characters/cat_talk", prop: "props/clover", label: "Get rich fast?" },
    beats: [
      { text: "the fastest way to change your life", importance: 0.7, kind: "keyword", action: "swap_asset", targetSlot: "prop", targetAssetId: "finance/trending_up" },
    ],
  },
  {
    marker: "Stocks, crypto, real estate",
    grammar: "BUILD_UP", emotion: "urgent",
    purpose: "The bets pile up on one canvas, one per word.",
    viewerFocus: "stocks, crypto, real estate",
    slots: { icons: "finance/stock|finance/crypto|finance/house", items: "Stocks|Crypto|Real estate", who: "characters/cat_surprised" },
    beats: [
      { text: "crypto", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "real estate", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "And what makes the game far more dangerous",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "Margin joins the pile — the dangerous fourth ingredient.",
    viewerFocus: "borrowed money added",
    slots: { icons: "finance/loan", items: "Margin", who: "characters/cat_investor_contract", carry: "yes" },
    beats: [
      { text: "borrowed money for investing", importance: 0.8, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "So why is this happening",
    grammar: "BUILD_UP", emotion: "curious",
    purpose: "The paradox: traits of a disciplined nation over a blurred Seoul.",
    viewerFocus: "crises, competition, discipline",
    slots: { photo: "backgrounds/korea_apartments.jpg", icons: "finance/trending_down|props/trophy|props/book", items: "Past crises|Competition|Discipline" },
    beats: [
      { text: "competition", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "discipline", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },

  // ── How margin works ────────────────────────────────────────────────
  {
    marker: "Margin works like this",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Worked example builds up: your money, the loan, the buying power.",
    viewerFocus: "100M + 100M = 200M",
    slots: { icons: "finance/wallet|finance/loan|finance/money", items: "Yours: 100M|Loan: 100M|Buy: 200M", who: "characters/cat_explain" },
    beats: [
      { text: "lends you another hundred million", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
      { text: "you now buy two hundred million", importance: 0.8, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "If the stock rises ten percent",
    grammar: "BUILD_UP", emotion: "happy",
    purpose: "The upside lands on the same canvas: profit doubles.",
    viewerFocus: "+20M instead of +10M",
    slots: { icons: "finance/profit", items: "+20M", who: "characters/cat_happy", carry: "yes" },
    beats: [
      { text: "twenty million instead of ten", importance: 0.8, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "But markets do not only go up",
    grammar: "CAUSE_EFFECT", emotion: "sad",
    purpose: "The flip side: a 10% fall, a doubled loss, the debt still due.",
    viewerFocus: "-10% → loss x2",
    slots: { cause: "Stock -10%", effect: "Loss x2 + debt", causeIcon: "finance/trending_down", effectIcon: "finance/debt" },
    beats: [
      { text: "your loss doubles too", importance: 0.8, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Margin is like putting a race car engine",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "The race-car metaphor: thrilling until the sharp turn.",
    viewerFocus: "cat speeding, then panic",
    slots: { stage: "assets/scenes/car_interior.svg", who: "characters/cat_sunglasses", anchorA: "driver" },
    beats: [
      { text: "One sharp turn", importance: 0.8, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_investor_panic" },
    ],
  },
  {
    marker: "The most dangerous part is the margin call",
    grammar: "DIAGRAM", emotion: "urgent",
    purpose: "Margin call mechanism in three steps.",
    viewerFocus: "below safe level → pay cash → forced sale",
    slots: { items: "Below safe level|Pay more cash|Forced sale", icons: "finance/warning|finance/money|finance/loss" },
    beats: [
      { text: "the broker asks for more cash", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "they sell your stocks", importance: 0.8, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Here is the problem",
    grammar: "DIAGRAM", emotion: "concern",
    purpose: "The vicious loop: calls → selling → lower prices → more calls.",
    viewerFocus: "selling feeds itself",
    slots: { items: "Margin calls|Everyone sells|Prices fall", icons: "finance/warning|finance/exchange|finance/trending_down" },
    beats: [
      { text: "Everyone sells", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "prices fall further", importance: 0.7, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "It is like a line of people on a staircase",
    grammar: "SOLO", emotion: "sad",
    purpose: "Pause on the domino image with the narrator.",
    viewerFocus: "one falls, all fall",
    slots: { who: "characters/cat_sad", keyword: "One trips, all fall" },
  },

  // ── Why: debt and the young ─────────────────────────────────────────
  {
    marker: "Korea also has some of the highest household debt",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "The pressure pile starts: household debt tied to housing.",
    viewerFocus: "debt ≈ whole economy, mostly housing",
    slots: { icons: "finance/debt|finance/house", items: "Debt ≈ GDP|Housing", who: "characters/cat_debt_burden" },
    beats: [
      { text: "tied to housing", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Young people feel it most",
    grammar: "BUILD_UP", emotion: "sad",
    purpose: "Add the youth squeeze to the same pile: short jobs, slow wages, rising prices.",
    viewerFocus: "short jobs, slow wages, rising houses",
    slots: { icons: "props/hourglass|finance/wallet|finance/chart_up", items: "Short jobs|Slow wages|Prices up", who: "characters/cat_worker", carry: "yes" },
    beats: [
      { text: "short term or part time", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "wages grow slowly", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "house prices keep climbing", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Many young Koreans describe the same feeling",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Left behind: a tired worker on the street while life moves on.",
    viewerFocus: "being left behind",
    slots: { stage: "assets/scenes/street.svg", who: "worker", anchorA: "sidewalk", lineA: "Left behind…" },
  },
  {
    marker: "So the stock market starts to look like a shortcut",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Shortcut vs speed risk.",
    viewerFocus: "shortcut → high risk",
    slots: { left: "Shortcut", right: "High risk", leftAsset: "finance/stock", rightAsset: "finance/warning" },
    beats: [
      { text: "high speed always comes with high risk", importance: 0.8, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── Close: back to the hook ─────────────────────────────────────────
  {
    marker: "In the end, the crash was not only about one bad week",
    grammar: "QA_REVEAL", emotion: "concern",
    purpose: "Reframe the crash: a generation out of patience.",
    viewerFocus: "not one bad week",
    slots: { q: "One bad week?", a: "A generation out of patience", who: "characters/cat_think" },
    beats: [
      { text: "a whole generation running out of patience", importance: 0.8, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Leverage turns hope into speed",
    grammar: "STAT_REVEAL", emotion: "concern",
    purpose: "Close the loop on the hook: the same crash line, now understood.",
    viewerFocus: "-18% again",
    slots: { stat: "-18%", anchor: "finance/trending_down", who: "characters/cat_explain", caption: "Hope → speed → crash" },
  },
];
