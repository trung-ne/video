// Lean v2 — full-length English retelling of the Korea leverage story, voiced by
// Kokoro. Same story and facts as video-012/013, translated and re-cut in the
// v2 look: VISUAL_STYLE "icon" (bare icons, no caption pills), BUILD_UP chains
// with carry so related sentences share one canvas, blurred-photo backdrop.

import type { LeanAuthoredScene } from "../../src/types/storyboard";

export const QUALITY_PROFILE = "lean";
export const VISUAL_STYLE = "icon";

export const CAST = {
  host: { src: "characters/cat_explain", poseFamily: "narrator" as const },
  teacher: { src: "characters/cat_teacher" },
  broker: { src: "characters/cat_business" },
  investor: { src: "characters/cat_investor_phone" },
  tenant: { src: "characters/cat_worker" },
  landlord: { src: "characters/cat_business" },
  worker: { src: "characters/cat_worker" },
  regulator: { src: "characters/cat_police" },
};

export const SCENES: LeanAuthoredScene[] = [
  // ── Cold open: the crash ─────────────────────────────────────────────
  {
    marker: "In early 2026, in just a few days",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Open on the shock number, no greeting.",
    viewerFocus: "KOSPI -18%",
    slots: { stat: "-18%", anchor: "finance/trending_down", who: "characters/cat_surprised", caption: "KOSPI · a few days" },
  },
  {
    marker: "Hundreds of billions of dollars",
    grammar: "PHOTO_EVIDENCE", emotion: "sad", photoTreatment: "full_bleed",
    purpose: "A real falling chart carries the loss; no cat over it.",
    viewerFocus: "a red market chart collapsing",
    slots: { photo: "backgrounds/evidence-market-pexels-10653886.jpg" },
  },
  {
    marker: "What stood out was how many investors",
    grammar: "EVIDENCE", emotion: "concern",
    purpose: "The surprising detail: brokers hit their lending ceiling.",
    viewerFocus: "brokers stopped lending",
    slots: { title: "LENDING LIMIT HIT", body: "Some brokers had to stop margin lending" },
  },

  // ── Setup: the get-rich-quick belief ─────────────────────────────────
  {
    marker: "When people think of Korea",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Cute image of Korea vs the investing obsession.",
    viewerFocus: "investing as a lucky shortcut",
    slots: { who: "characters/cat_talk", prop: "props/clover", label: "Get rich fast?" },
    beats: [
      { text: "a bigger headache", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_think" },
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
    purpose: "Margin joins the pile, the dangerous fourth ingredient.",
    viewerFocus: "borrowed money added to the bets",
    slots: { icons: "finance/loan", items: "Margin", who: "characters/cat_investor_contract", carry: "yes" },
    beats: [
      { text: "borrowed money for investing", importance: 0.8, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "But why is this happening",
    grammar: "BUILD_UP", emotion: "curious",
    purpose: "The paradox: a disciplined, crisis-tested economy, shown over a blurred Seoul.",
    viewerFocus: "crises, competition, discipline",
    slots: { photo: "backgrounds/korea_apartments.jpg", icons: "finance/trending_down|props/trophy|props/book", items: "Past crises|Competition|Discipline" },
    beats: [
      { text: "competition", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "discipline", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Why are so many people willing to borrow",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "State the two questions the video answers.",
    viewerFocus: "the two questions",
    slots: { q: "Why borrow to bet?", a: "Why is leverage so common?", who: "characters/cat_shrug" },
    beats: [
      { text: "why is leverage so common", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "I am the Cat",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Short channel ident after the hook.",
    viewerFocus: "the host in the library",
    slots: { stage: "assets/scenes/library.svg", who: "host", anchorA: "table", prop: "props/book", propPlacement: "right" },
  },

  // ── How margin works ─────────────────────────────────────────────────
  {
    marker: "First, a quick refresher",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Define margin in a classroom beat.",
    viewerFocus: "borrow from the broker to buy more shares",
    slots: { stage: "assets/scenes/classroom.svg", who: "teacher", anchorA: "board", prop: "finance/loan", propPlacement: "right" },
    beats: [
      { text: "to buy more stocks", importance: 0.7, kind: "keyword", action: "swap_asset", targetSlot: "prop", targetAssetId: "finance/stock" },
    ],
  },
  {
    marker: "Say you have one hundred million won",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Worked example builds up: your money, the loan, the buying power.",
    viewerFocus: "100M + 100M = 200M",
    slots: { icons: "finance/wallet|finance/loan|finance/money", items: "Yours: 100M|Loan: 100M|Buy: 200M", who: "characters/cat_explain" },
    beats: [
      { text: "the broker lets you borrow another one hundred million", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
      { text: "you can now buy two hundred million", importance: 0.8, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "If the stock rises ten percent",
    grammar: "BUILD_UP", emotion: "happy",
    purpose: "The upside lands on the same canvas: profit doubles.",
    viewerFocus: "+20M instead of +10M",
    slots: { icons: "finance/profit", items: "+20M", who: "characters/cat_happy", carry: "yes" },
    beats: [
      { text: "about twenty million instead of ten", importance: 0.8, kind: "number", action: "advance", targetSlot: "next" },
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
    marker: "Margin is like bolting a race car engine",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Race-car metaphor: thrilling until the sharp turn.",
    viewerFocus: "cat speeding, then panic",
    slots: { stage: "assets/scenes/car_interior.svg", who: "characters/cat_sunglasses", anchorA: "driver" },
    beats: [
      { text: "one sharp turn", importance: 0.8, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_investor_panic" },
    ],
  },
  {
    marker: "And the most dangerous part",
    grammar: "SOLO", emotion: "surprise",
    purpose: "Name the most dangerous mechanism.",
    viewerFocus: "MARGIN CALL",
    slots: { who: "characters/cat_surprised", keyword: "MARGIN CALL", prop: "finance/warning" },
  },
  {
    marker: "When the assets in your account",
    grammar: "DIALOGUE_QA", emotion: "urgent",
    purpose: "Act out the margin call between broker and investor.",
    viewerFocus: "broker demands cash, investor cannot pay",
    slots: { asker: "broker", answerer: "investor", askerText: "Add cash now!", answererText: "I can't pay yet…", stage: "assets/scenes/boardroom.svg", anchorA: "seat_left", anchorB: "seat_right" },
    beats: [
      { text: "If you cannot pay in time", importance: 0.7, kind: "turn", action: "handoff", targetSlot: "answerer" },
      { text: "sell your stocks", importance: 0.8, kind: "keyword", action: "swap_pose", targetSlot: "answerer", targetAssetId: "characters/cat_investor_panic" },
    ],
  },

  // ── The cascade ──────────────────────────────────────────────────────
  {
    marker: "Here is the problem",
    grammar: "DIAGRAM", emotion: "urgent",
    purpose: "The feedback loop: price falls → margin calls → forced selling.",
    viewerFocus: "the self-feeding loop",
    slots: { items: "Prices fall|Margin calls|Forced selling", icons: "finance/trending_down|finance/warning|finance/loss" },
    beats: [
      { text: "receive margin calls at the same time", importance: 0.7, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "When everyone sells", importance: 0.7, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "It is like a line of people on a staircase",
    grammar: "VISUAL_METAPHOR", emotion: "sad",
    purpose: "Staircase metaphor: one falls, many follow.",
    viewerFocus: "a chain of falls",
    slots: { setup: "One person falls", payoff: "The whole line follows", leftAsset: "characters/cat_investor_panic", rightAsset: "people/person" },
    beats: [
      { text: "many people behind them", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "And that is exactly what happened",
    grammar: "PHOTO_EVIDENCE", emotion: "sad", photoTreatment: "full_bleed",
    purpose: "Close the loop back to the crash from the cold open.",
    viewerFocus: "the crash board",
    slots: { photo: "backgrounds/stock_board.jpg" },
  },

  // ── Part 2: a generation and its debt ────────────────────────────────
  {
    marker: "And this crash began with",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "Turn from the mechanism to the people behind it.",
    viewerFocus: "a generation's idea of getting rich",
    slots: { who: "characters/cat_think", prop: "props/thought_bubble", label: "Getting rich: how?" },
  },
  {
    marker: "South Korea is now one of the countries",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "Household debt among the highest in the world, close to the size of the economy.",
    viewerFocus: "debt ≈ the whole economy",
    slots: { icons: "finance/debt|finance/bank", items: "Household debt|≈ the whole economy", who: "characters/cat_debt_burden" },
    beats: [
      { text: "close to the size of the entire national economy", importance: 0.8, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "At the end of 2025",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "The headline debt number.",
    viewerFocus: "2,000 trillion won",
    slots: { stat: "2,000", anchor: "finance/debt", who: "characters/cat_surprised", caption: "trillion won · household debt" },
  },
  {
    marker: "And most of that debt is tied to housing",
    grammar: "PHOTO_EVIDENCE", emotion: "neutral", photoTreatment: "full_bleed",
    purpose: "Most of it is housing: show the apartment blocks.",
    viewerFocus: "Korean apartment towers",
    slots: { photo: "backgrounds/korea_apartments.jpg" },
  },
  {
    marker: "Korea has a very unusual rental model",
    grammar: "SOLO", emotion: "curious",
    purpose: "Name the jeonse system.",
    viewerFocus: "JEONSE",
    slots: { who: "characters/cat_explain", keyword: "JEONSE", prop: "finance/house" },
  },
  {
    marker: "Instead of paying rent every month",
    grammar: "DIALOGUE_QA", emotion: "neutral",
    purpose: "Act out the deal: a huge deposit instead of monthly rent.",
    viewerFocus: "tenant hands a big deposit to the landlord",
    slots: { asker: "tenant", answerer: "landlord", askerText: "Half the home's price as deposit", answererText: "Live here, no rent!", stage: "assets/scenes/cafe.svg", anchorA: "counter_left", anchorB: "counter_right" },
    beats: [
      { text: "In return", importance: 0.6, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },
  {
    marker: "It sounds reasonable",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "The catch: you need a lump sum up front.",
    viewerFocus: "a big pile of cash needed",
    slots: { who: "characters/cat_shrug", prop: "finance/money", label: "A big pile of cash first" },
    beats: [
      { text: "To rent a home", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_sad" },
    ],
  },
  {
    marker: "When interest rates were low",
    grammar: "DIAGRAM", emotion: "happy",
    purpose: "Why jeonse worked when money was cheap.",
    viewerFocus: "low rates → landlord invests deposit → everyone happy",
    slots: { items: "Low rates|Landlord invests the deposit|Everyone happy", icons: "finance/interest_rate|finance/investment|finance/profit" },
    beats: [
      { text: "landlords put the deposits to work investing", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "everyone was happy", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "But when interest rates rise",
    grammar: "CAUSE_EFFECT", emotion: "sad",
    purpose: "Rates rise and deposits can't be returned; tenants feel it first.",
    viewerFocus: "rate hike → deposits stuck",
    slots: { cause: "Rates rise", effect: "Deposits hard to return", causeIcon: "finance/interest_rate", effectIcon: "finance/loss" },
    beats: [
      { text: "struggle to return deposits", importance: 0.7, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },

  // ── The squeeze on the young: one canvas that keeps filling ──────────
  {
    marker: "If you are young, the story is even harder",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "Open the youth squeeze: employment is low.",
    viewerFocus: "few jobs for the young",
    slots: { icons: "finance/trending_down", items: "No jobs", who: "characters/cat_worker" },
  },
  {
    marker: "Many people have to take short-term contracts",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "The three kinds of unstable work join the same canvas.",
    viewerFocus: "short contracts, part-time, unstable jobs",
    slots: { icons: "props/calendar|props/hourglass|finance/warning", items: "Short contracts|Part-time|Unstable jobs", carry: "yes" },
    beats: [
      { text: "short-term contracts", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "part-time work", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "unstable jobs", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Income therefore grows very slowly",
    grammar: "BUILD_UP", emotion: "sad",
    purpose: "Slow income against rising costs completes the pile.",
    viewerFocus: "slow pay vs rising costs",
    slots: { icons: "finance/wallet|finance/inflation", items: "Slow income|Rising costs", carry: "yes" },
    beats: [
      { text: "while living costs and asset prices keep rising", importance: 0.7, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "This creates a very common feeling",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Falling behind the parents' generation, at the family table.",
    viewerFocus: "young cat and father at dinner",
    slots: { stage: "assets/scenes/dinner_table.svg", who: "characters/cat_worker", anchorA: "seat_left", seatB: "characters/cat_dad", anchorB: "seat_right" },
  },
  {
    marker: "Buying a home gets harder",
    grammar: "PHOTO_EVIDENCE", emotion: "sad", photoTreatment: "full_bleed",
    purpose: "Let the towers carry the widening gap.",
    viewerFocus: "apartment towers out of reach",
    slots: { photo: "backgrounds/evidence-housing-pexels-13631997.jpg" },
  },
  {
    marker: "In that setting, the financial market",
    grammar: "FRAMEBOX", emotion: "curious",
    purpose: "The market starts to look like the way out.",
    viewerFocus: "a stock board on a screen",
    slots: { content: "backgrounds/stock_board.jpg", who: "characters/cat_think" },
  },
  {
    marker: "If wages grow more slowly than asset prices",
    grammar: "VISUAL_METAPHOR", emotion: "concern",
    purpose: "Wages walk; stocks look like a shortcut.",
    viewerFocus: "walking vs a shortcut",
    slots: { setup: "Wages: on foot", payoff: "Stocks: a shortcut", leftAsset: "finance/wallet", rightAsset: "finance/stock" },
    beats: [
      { text: "stocks start to look like a shortcut", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "And margin is like handing you",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Margin as a faster motorbike on that shortcut.",
    viewerFocus: "cool cat holding borrowed money",
    slots: { who: "characters/cat_sunglasses", prop: "finance/loan", label: "Margin = a faster motorbike" },
    beats: [
      { text: "But high speed always comes", importance: 0.7, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_surprised" },
    ],
  },
  {
    marker: "Young Koreans have an expression",
    grammar: "SOLO", emotion: "sad",
    purpose: "Name the feeling.",
    viewerFocus: "LEFT BEHIND",
    slots: { who: "characters/cat_sad", keyword: "LEFT BEHIND" },
  },
  {
    marker: "Everything around you speeds up",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Everything rises around you while you stand still.",
    viewerFocus: "worker standing still among rising buildings",
    slots: { stage: "assets/scenes/construction.svg", who: "characters/cat_sad", anchorA: "stand", prop: "finance/trending_up", propPlacement: "right" },
    beats: [
      { text: "people who already own assets", importance: 0.6, kind: "keyword", action: "swap_asset", targetSlot: "prop", targetAssetId: "finance/money" },
    ],
  },
  {
    marker: "When that feeling spreads across a whole generation",
    grammar: "CAUSE_EFFECT", emotion: "concern",
    purpose: "A shared feeling changes financial decisions.",
    viewerFocus: "feeling → decisions",
    slots: { cause: "Feeling left behind", effect: "Different financial choices", causeIcon: "props/thought_bubble", effectIcon: "finance/portfolio" },
    beats: [
      { text: "starts to change how people make financial decisions", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Some people rush into the market after reading",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Some jump in after a couple of books.",
    viewerFocus: "phone investor with a book",
    slots: { who: "characters/cat_investor_phone", prop: "props/book", label: "A few books, then straight in" },
  },
  {
    marker: "Some rush in because they feel chased",
    grammar: "BUILD_UP", emotion: "urgent",
    purpose: "Chased by time, house prices and living costs.",
    viewerFocus: "three things chasing you",
    slots: { icons: "props/hourglass|finance/house|finance/expense", items: "Time|House prices|Living costs", who: "characters/cat_investor_panic" },
    beats: [
      { text: "chased by house prices", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "chased by living costs", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },

  // ── Part 3: the market's structure ───────────────────────────────────
  {
    marker: "But that is only half of the story",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "Pivot to the second half: market structure.",
    viewerFocus: "the other half",
    slots: { q: "The other half?", a: "How the stock market is built", who: "characters/cat_think" },
    beats: [
      { text: "The other half lies", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "One unusual feature of the Korean stock market",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Retail investors carry unusual weight.",
    viewerFocus: "the individual investor",
    slots: { who: "host", prop: "people/person", label: "Individuals hold a big share" },
  },
  {
    marker: "In many developed markets",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Elsewhere institutions lead and retail follows.",
    viewerFocus: "institutions vs individuals",
    slots: { left: "Funds, banks: in the lead", right: "Individuals: minor role", leftAsset: "people/company", rightAsset: "people/person" },
    beats: [
      { text: "Individual investors are there", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "In Korea, year after year",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Retail made two thirds of volume in 2020.",
    viewerFocus: "2/3",
    slots: { stat: "2/3", anchor: "people/person", who: "characters/cat_think", caption: "of trading volume · 2020" },
  },
  {
    marker: "By 2026, that figure still often hovers",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "Still about 60% today: six of every ten orders.",
    viewerFocus: "6 of 10 orders",
    slots: { title: "~60% · 2026", body: "Of every ten orders, six come from individual investors" },
  },
  {
    marker: "The result is that when individual investors",
    grammar: "COMPARE", emotion: "urgent",
    purpose: "Euphoria pours in, panic pours out: a crowd-driven market.",
    viewerFocus: "euphoria vs panic",
    slots: { left: "Euphoria: money pours in", right: "Panic: selling pours out", leftAsset: "finance/trending_up", rightAsset: "finance/trending_down" },
    beats: [
      { text: "when they panic", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Koreans even have a nickname",
    grammar: "SOLO", emotion: "happy",
    purpose: "The nickname: gaemi, the ants.",
    viewerFocus: "GAEMI = ANTS",
    slots: { who: "characters/cat_talk", keyword: "GAEMI = ANTS", prop: "people/person" },
  },
  {
    marker: "It sounds tiny, but a million ants",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "A million ants in one direction, many carrying leverage.",
    viewerFocus: "an investor in a packed stadium",
    slots: { stage: "assets/scenes/stadium.svg", who: "characters/cat_investor_phone", anchorA: "stand", prop: "people/person", propPlacement: "right" },
    beats: [
      { text: "carrying leverage", importance: 0.7, kind: "keyword", action: "swap_asset", targetSlot: "prop", targetAssetId: "finance/loan" },
    ],
  },

  // ── The retail mistakes: one canvas that grows ───────────────────────
  {
    marker: "Studies of investing behavior in Korea",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "First classic mistake: following the crowd.",
    viewerFocus: "the crowd leads",
    slots: { icons: "people/person", items: "Follows the crowd", who: "characters/cat_think" },
  },
  {
    marker: "Seeing others buy, they get FOMO",
    grammar: "BUILD_UP", emotion: "sarcastic",
    purpose: "FOMO joins the canvas.",
    viewerFocus: "FOMO",
    slots: { icons: "finance/exchange", items: "FOMO", who: "characters/cat_surprised", carry: "yes" },
    beats: [
      { text: "Seeing a stock rise sharply", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Many people like hunting small",
    grammar: "BUILD_UP", emotion: "sarcastic",
    purpose: "Small risky stocks as lottery tickets.",
    viewerFocus: "lottery-ticket stocks",
    slots: { icons: "props/clover", items: "Lottery-ticket stocks", carry: "yes" },
    beats: [
      { text: "hoping for the jackpot", importance: 0.7, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Another tendency is selling winning positions",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "Sell winners early, hold losers: the fourth item completes the list.",
    viewerFocus: "winners sold, losers held",
    slots: { icons: "finance/loss", items: "Hold losers", who: "characters/cat_shrug", carry: "yes" },
    beats: [
      { text: "clinging to losing ones", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "This is a very famous phenomenon",
    grammar: "SOLO", emotion: "neutral",
    purpose: "Name it: a universal behavioral-finance bias.",
    viewerFocus: "BEHAVIORAL FINANCE",
    slots: { who: "characters/cat_explain", keyword: "BEHAVIORAL FINANCE", prop: "props/brain" },
  },
  {
    marker: "But in Korea, things are more extreme",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "Margin users are the most active traders.",
    viewerFocus: "borrowed money in the most active hands",
    slots: { who: "characters/cat_explain", prop: "finance/loan", label: "Margin users trade the most" },
  },
  {
    marker: "According to research from the Korea Capital Market Institute",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "Few margin users, outsized trading volume.",
    viewerFocus: "small group, huge volume",
    slots: { left: "Margin users: very few", right: "Their trades: far more", leftAsset: "people/person", rightAsset: "finance/exchange" },
    beats: [
      { text: "but the number of trades they generate", importance: 0.7, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "This group trades more often",
    grammar: "BUILD_UP", emotion: "urgent",
    purpose: "Their four habits pile up around one cool cat.",
    viewerFocus: "frequent, volatile, concentrated, risky",
    slots: { icons: "finance/exchange|finance/trending_up|finance/portfolio|finance/warning", items: "Trade often|Volatile stocks|Concentrated|High risk", who: "characters/cat_sunglasses" },
    beats: [
      { text: "likes more volatile stocks", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "holds more concentrated portfolios", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "accepts higher risk", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "In other words, this is the group stepping hardest",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Flooring the gas, in a car that runs on loans.",
    viewerFocus: "cool cat, money turns into a loan",
    slots: { who: "characters/cat_sunglasses", prop: "finance/money", label: "Flat out on borrowed money" },
    beats: [
      { text: "runs on borrowed money", importance: 0.8, kind: "keyword", action: "swap_asset", targetSlot: "prop", targetAssetId: "finance/loan" },
    ],
  },
  {
    marker: "When the market is favorable",
    grammar: "VISUAL_METAPHOR", emotion: "sad",
    purpose: "Good times they win more; in a crash they crash first.",
    viewerFocus: "profit then panic",
    slots: { setup: "Good market: they win more", payoff: "Crash: they crash first", leftAsset: "finance/profit", rightAsset: "characters/cat_investor_panic" },
    beats: [
      { text: "when the market falls", importance: 0.8, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "The irony is that after adding up",
    grammar: "DIAGRAM", emotion: "concern",
    purpose: "Add up the costs that eat the returns.",
    viewerFocus: "fees + margin interest + losses",
    slots: { items: "Trading fees|Margin interest|Losses", icons: "finance/expense|finance/interest_rate|finance/loss" },
    beats: [
      { text: "margin interest", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "to losses", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "They accept more risk, more stress",
    grammar: "QA_REVEAL", emotion: "sarcastic",
    purpose: "The paradox: more risk, no better result.",
    viewerFocus: "more risk ≠ more return",
    slots: { q: "More risk, more return?", a: "No: often worse", who: "characters/cat_shrug" },
    beats: [
      { text: "the end result is no better", importance: 0.8, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── Part 4: four root causes ─────────────────────────────────────────
  {
    marker: "So why are so many Korean investors",
    grammar: "SOLO", emotion: "curious",
    purpose: "Ask the big why.",
    viewerFocus: "WHY BET SO BIG?",
    slots: { who: "characters/cat_think", keyword: "WHY BET SO BIG?", prop: "finance/money" },
  },
  {
    marker: "The first is asset pressure",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Cause 1: asset pressure; a homebuyer looking at homes out of reach.",
    viewerFocus: "homebuyer on a balcony",
    slots: { stage: "assets/scenes/balcony.svg", who: "characters/cat_homebuyer", anchorA: "stand", prop: "finance/house", propPlacement: "right" },
  },
  {
    marker: "And the stock market is one of the few places",
    grammar: "CHAR_PROP", emotion: "hopeful",
    purpose: "Stocks still feel like a chance to change your life.",
    viewerFocus: "a phone investor and a stock",
    slots: { who: "characters/cat_investor_phone", prop: "finance/stock", label: "A shot at a new life?" },
  },
  {
    marker: "All you need is a phone and a trading account",
    grammar: "PHOTO_EVIDENCE", emotion: "neutral", photoTreatment: "full_bleed",
    purpose: "A phone and an account is all it takes.",
    viewerFocus: "a phone with a trading chart",
    slots: { photo: "backgrounds/mobile_trading_flatlay.jpg" },
  },
  {
    marker: "For many young people, this is almost",
    grammar: "SOLO", emotion: "sad",
    purpose: "Seen as the last realistic chance.",
    viewerFocus: "LAST CHANCE?",
    slots: { who: "characters/cat_sad", keyword: "LAST CHANCE?", prop: "props/hourglass" },
  },
  {
    marker: "But big opportunities always come",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Margin makes gains bigger and losses faster.",
    viewerFocus: "bigger gains vs faster losses",
    slots: { left: "Bigger gains", right: "Faster losses", leftAsset: "finance/profit", rightAsset: "finance/loss" },
    beats: [
      { text: "but faster losses too", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "The second root cause",
    grammar: "SOLO", emotion: "neutral",
    purpose: "Cause 2: the Korea Discount.",
    viewerFocus: "2. KOREA DISCOUNT",
    slots: { who: "characters/cat_explain", keyword: "2. KOREA DISCOUNT", prop: "finance/trending_down" },
  },
  {
    marker: "Investors use this phrase",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Korean stocks priced below similar foreign companies.",
    viewerFocus: "Korea cheap vs peers",
    slots: { left: "Korea: valued lower", right: "Similar firms abroad: valued higher", leftAsset: "finance/trending_down", rightAsset: "finance/trending_up" },
    beats: [
      { text: "similar companies in developed countries", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "The causes come partly from the structure",
    grammar: "CAUSE_EFFECT", emotion: "concern",
    purpose: "Chaebol structure and minority-shareholder disputes.",
    viewerFocus: "chaebol → discount",
    slots: { cause: "Chaebol, minority-holder rights", effect: "Stocks valued lower", causeIcon: "people/company", effectIcon: "finance/trending_down" },
    beats: [
      { text: "long-running disputes over the rights", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "What matters is that many investors believe",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "If holding isn't rewarded, people chase short waves.",
    viewerFocus: "patience swapped for short waves",
    slots: { who: "characters/cat_think", prop: "props/hourglass", label: "Holding long isn't rewarded?" },
    beats: [
      { text: "hunting short waves", importance: 0.7, kind: "turn", action: "swap_asset", targetSlot: "prop", targetAssetId: "finance/trending_up" },
    ],
  },
  {
    marker: "The third factor is short selling",
    grammar: "SOLO", emotion: "neutral",
    purpose: "Cause 3: short selling.",
    viewerFocus: "3. SHORT SELLING",
    slots: { who: "characters/cat_explain", keyword: "3. SHORT SELLING", prop: "finance/trending_down" },
  },
  {
    marker: "In theory, this is a perfectly normal tool",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "In theory short selling is a normal price-discovery tool.",
    viewerFocus: "the teacher explains short selling",
    slots: { stage: "assets/scenes/shop_counter.svg", who: "teacher", anchorA: "counter_left", prop: "finance/trending_down", propPlacement: "right" },
  },
  {
    marker: "But in the eyes of many Korean individual investors",
    grammar: "COMPARE", emotion: "sad",
    purpose: "Retail sees it as a playground for big and foreign funds.",
    viewerFocus: "big funds vs small investors",
    slots: { left: "Big and foreign funds: their playground", right: "Individuals: growing suspicion", leftAsset: "people/company", rightAsset: "people/person" },
    beats: [
      { text: "Short selling scandals over the years", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "When faith in the fairness of the market",
    grammar: "CHAR_PROP", emotion: "urgent",
    purpose: "Make money fast before becoming someone else's liquidity.",
    viewerFocus: "grab the money, then panic",
    slots: { who: "characters/cat_investor_phone", prop: "finance/money", label: "Cash out before you're the exit" },
    beats: [
      { text: "before they themselves become liquidity", importance: 0.7, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_investor_panic" },
    ],
  },
  {
    marker: "And the final factor, and the most important",
    grammar: "SOLO", emotion: "surprise",
    purpose: "Cause 4: it's too easy.",
    viewerFocus: "4. TOO EASY",
    slots: { who: "characters/cat_surprised", keyword: "4. TOO EASY", prop: "finance/exchange" },
  },
  {
    marker: "Never in history has betting on the market",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "How trading used to work: call, wait, pay.",
    viewerFocus: "the old slow way",
    slots: { icons: "props/speech_bubble|props/hourglass|finance/expense", items: "Call a broker|Wait|Pay high fees" },
    beats: [
      { text: "wait for confirmation", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "pay very high fees", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Now all you need is a phone",
    grammar: "PHOTO_EVIDENCE", emotion: "neutral", photoTreatment: "full_bleed",
    purpose: "Now: seconds on a phone.",
    viewerFocus: "a trading app on a phone",
    slots: { photo: "backgrounds/evidence-market-pexels-28682356.jpg" },
  },
  {
    marker: "On top of that, financial content",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Finance content everywhere: videos, livestreams, groups.",
    viewerFocus: "videos, livestreams, groups",
    slots: { icons: "props/computer_desk|props/speech_bubble|people/person", items: "Videos|Livestreams|Groups" },
    beats: [
      { text: "livestreams of market calls", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "groups, forums", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Every day people are reminded",
    grammar: "TABLEAU", emotion: "sarcastic",
    purpose: "The hype in your bedroom every night.",
    viewerFocus: "phone investor in bed hearing 'new wave'",
    slots: { stage: "assets/scenes/bedroom.svg", who: "characters/cat_investor_phone", anchorA: "bed", lineA: "New wave!" },
  },
  {
    marker: "When all of that combines",
    grammar: "FRAMEBOX", emotion: "sarcastic",
    purpose: "The market looks like social media.",
    viewerFocus: "a trading screen like a feed",
    slots: { content: "backgrounds/trading_workstation.jpg", who: "characters/cat_shrug" },
  },
  {
    marker: "The whole system has made investing",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Buying is as easy as a like, and bad decisions multiply.",
    viewerFocus: "buy = like",
    slots: { who: "characters/cat_explain", prop: "finance/exchange", label: "Buying is as easy as a like" },
    beats: [
      { text: "the number of silly decisions", importance: 0.7, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_shrug" },
    ],
  },
  {
    marker: "These four factors combine",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "Pressure, unfair-looking rules, and the tools in the middle.",
    viewerFocus: "three forces combined",
    slots: { icons: "finance/house|people/company|finance/loan", items: "Rush|Unfair rules|Easy tools", who: "characters/cat_think" },
    beats: [
      { text: "the feeling that the rules are not entirely fair", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "in the middle is a stream of financial tools", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "When those three things show up at once",
    grammar: "CAUSE_EFFECT", emotion: "concern",
    purpose: "Demand creates products.",
    viewerFocus: "demand → products",
    slots: { cause: "Demand for speculation", effect: "New products appear", causeIcon: "finance/money", effectIcon: "finance/portfolio" },
    beats: [
      { text: "will certainly produce products", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── Part 5: the CFD case ─────────────────────────────────────────────
  {
    marker: "A typical example is the 2023 CFD scandal",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Name the case study.",
    viewerFocus: "CFD 2023",
    slots: { stat: "CFD", anchor: "finance/warning", who: "characters/cat_explain", caption: "The 2023 scandal" },
  },
  {
    marker: "CFD stands for contract for difference",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Define CFD: a bet on price without owning; heavy leverage.",
    viewerFocus: "a bet on up/down, then leverage",
    slots: { who: "characters/cat_teacher", prop: "finance/exchange", label: "Bet on price, no ownership" },
    beats: [
      { text: "come with very heavy leverage", importance: 0.7, kind: "keyword", action: "swap_asset", targetSlot: "prop", targetAssetId: "finance/loan" },
    ],
  },
  {
    marker: "According to Korea's financial regulator",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Retail trades recorded as institutional or foreign.",
    viewerFocus: "regulator; a person becomes a company",
    slots: { stage: "assets/scenes/courtroom.svg", who: "regulator", anchorA: "stand", prop: "people/person", propPlacement: "right" },
    beats: [
      { text: "recorded as coming from institutions", importance: 0.7, kind: "keyword", action: "swap_asset", targetSlot: "prop", targetAssetId: "people/company" },
    ],
  },
  {
    marker: "This distorted the market",
    grammar: "PHOTO_EVIDENCE", emotion: "concern", photoTreatment: "full_bleed",
    purpose: "Nobody can read the data any more.",
    viewerFocus: "a wall of unreadable market data",
    slots: { photo: "backgrounds/evidence-market-pexels-16594724.jpg" },
  },
  {
    marker: "When the case was exposed",
    grammar: "POLICY_LIST", emotion: "neutral",
    purpose: "The usual regulatory response.",
    viewerFocus: "four measures",
    slots: { items: "Rules|Margin|Entry bar|Oversight", icons: "finance/warning|finance/money|props/concept_card|props/computer_desk" },
    beats: [
      { text: "raising margin requirements", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "raising the bar for participation", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "increasing supervision", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "But that only treated the surface",
    grammar: "VISUAL_METAPHOR", emotion: "concern",
    purpose: "Close one door, people find another.",
    viewerFocus: "one door shut, another opens",
    slots: { setup: "Close this door", payoff: "Find another door", leftAsset: "finance/warning", rightAsset: "ui/arrow_right" },
    beats: [
      { text: "people will look for another door", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "When CFDs were tightened",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Money flows abroad and into harder-to-watch tools.",
    viewerFocus: "money flowing out on a world map",
    slots: { icons: "finance/loan|finance/exchange|finance/portfolio", items: "Other products|Overseas|Complex tools", who: "characters/cat_think" },
  },
  {
    marker: "By the end of 2024",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Large foreign holdings, including leverage banned at home.",
    viewerFocus: "investor at the airport with foreign stocks",
    slots: { stage: "assets/scenes/airport.svg", who: "characters/cat_investor_contract", anchorA: "stand", prop: "finance/stock", propPlacement: "left" },
    beats: [
      { text: "even forms of leverage", importance: 0.7, kind: "keyword", action: "swap_asset", targetSlot: "prop", targetAssetId: "finance/loan" },
    ],
  },
  {
    marker: "If you cannot play on the home field",
    grammar: "SOLO", emotion: "sarcastic",
    purpose: "Punchline: no home field, find another.",
    viewerFocus: "FIND ANOTHER FIELD",
    slots: { who: "characters/cat_shrug", keyword: "FIND ANOTHER FIELD", prop: "ui/arrow_right" },
  },
  {
    marker: "That is why many experts say speculation",
    grammar: "DIAGRAM", emotion: "concern",
    purpose: "Speculation is like water.",
    viewerFocus: "block → reroute → harder to control",
    slots: { items: "Block one stream|Water finds another way|Flows somewhere harder to control", icons: "finance/warning|ui/arrow_right|finance/loss" },
    beats: [
      { text: "the water will find another way", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "harder to control", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Banning a financial product",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "Banning a product only changes the form.",
    viewerFocus: "ban ≠ end of speculation",
    slots: { q: "Ban it, and speculation ends?", a: "It only changes shape, harder to see", who: "characters/cat_think" },
  },

  {
    id: "v2-demand-moves",
    marker: "It only pushes that demand",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "Second half of the sentence: the demand just moves.",
    viewerFocus: "demand moves elsewhere",
    slots: { who: "characters/cat_think", prop: "ui/arrow_right", label: "Harder to see" },
  },

  // ── Part 6: the human reason ─────────────────────────────────────────
  {
    marker: "But none of this means Koreans are greedy",
    grammar: "SOLO", emotion: "neutral",
    purpose: "This is not about greed.",
    viewerFocus: "NOT GREED",
    slots: { who: "characters/cat_shrug", keyword: "NOT GREED" },
  },
  {
    marker: "When a whole system puts pressure on you",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Absurd from outside, understandable from inside.",
    viewerFocus: "outsider vs insider",
    slots: { left: "Outsiders: absurd", right: "Insiders: understandable", leftAsset: "props/thought_bubble", rightAsset: "characters/cat_debt_burden" },
    beats: [
      { text: "very easy to understand for insiders", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Imagine you are a 28-year-old Korean",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Meet the 28-year-old on one-year contracts.",
    viewerFocus: "young worker on a Seoul street",
    slots: { stage: "assets/scenes/street.svg", who: "characters/cat_worker", anchorA: "sidewalk", prop: "props/calendar", propPlacement: "right" },
  },
  {
    marker: "You do not know when you will ever afford a home",
    grammar: "PHOTO_EVIDENCE", emotion: "sad", photoTreatment: "full_bleed",
    purpose: "Housing out of reach.",
    viewerFocus: "towering apartment blocks",
    slots: { photo: "backgrounds/evidence-housing-pexels-5505895.jpg" },
  },
  {
    marker: "Every day you open your phone",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Everyone else shows off gains on the commute.",
    viewerFocus: "worker on the train, profits then trophies",
    slots: { stage: "assets/scenes/train_interior.svg", who: "characters/cat_investor_phone", anchorA: "seat_left", prop: "finance/profit", propPlacement: "right" },
    beats: [
      { text: "life-changing stories", importance: 0.6, kind: "keyword", action: "swap_asset", targetSlot: "prop", targetAssetId: "props/trophy" },
    ],
  },
  {
    marker: "The scariest thing is not margin",
    grammar: "EVIDENCE", emotion: "concern", heroVisual: true,
    purpose: "The thesis line of the video.",
    viewerFocus: "the reason, not the tool",
    slots: { title: "THE SCARIEST PART", body: "Not margin, but the reason people turn to margin" },
  },
  {
    marker: "If a generation grows up feeling",
    grammar: "POLICY_LIST", emotion: "sad",
    purpose: "Three broken promises.",
    viewerFocus: "hard work, saving, old rules: not enough",
    slots: { items: "Hard work ≠ comfort|Saving ≠ a home|Old rules ≠ keeping up", icons: "props/muscle_arm|finance/piggy_bank|ui/arrow_down" },
    beats: [
      { text: "saving for years", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "following the old rules", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "That is not greed",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Helplessness and fear of falling behind: a quiet beat.",
    viewerFocus: "a lone cat on a park bench",
    slots: { stage: "assets/scenes/park.svg", who: "characters/cat_sad", anchorA: "bench_left" },
  },
  {
    marker: "Ironically, the market often rewards",
    grammar: "CAUSE_EFFECT", emotion: "sarcastic",
    purpose: "Rebounds reward leverage in the short run.",
    viewerFocus: "rebound → 'I was right'",
    slots: { cause: "Fall, then rebound", effect: "Leverage looks right", causeIcon: "finance/trending_up", effectIcon: "characters/cat_sunglasses" },
    beats: [
      { text: "leveraged investors feel they were right", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Looking at an account full of profit",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "The self-declared genius doubles down.",
    viewerFocus: "trophy, then a bigger loan",
    slots: { who: "characters/cat_sunglasses", prop: "props/trophy", label: "Investing genius?" },
    beats: [
      { text: "next time they must play even harder", importance: 0.7, kind: "turn", action: "swap_asset", targetSlot: "prop", targetAssetId: "finance/loan" },
    ],
  },
  {
    marker: "This is the market's fatal trap",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Luck mistaken for skill.",
    viewerFocus: "luck vs skill",
    slots: { left: "Luck", right: "Skill", leftAsset: "props/clover", rightAsset: "props/brain" },
    beats: [
      { text: "Winning once does not make you a genius", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "One or two wins feel great",
    grammar: "BUILD_UP", emotion: "sad",
    purpose: "What stays after a few losses: the loan, the interest, the clock.",
    viewerFocus: "loan, interest, time",
    slots: { icons: "finance/loan|finance/interest_rate|props/hourglass", items: "Loan|Interest|Time", who: "characters/cat_sad" },
    beats: [
      { text: "the interest keeps running", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "time never stands on the side", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "At its core, this is the result",
    grammar: "DIAGRAM", emotion: "concern",
    purpose: "The macro loop underneath.",
    viewerFocus: "assets > income → debt & cheap money → risk",
    slots: { items: "Assets outpace pay|Debt up, cash cheap|Capital into risk", icons: "finance/house|finance/debt|finance/warning" },
    beats: [
      { text: "Debt grows year after year", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "capital keeps flowing", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Throughout that process",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Everyone thinks they'll get off in time.",
    viewerFocus: "investor on the platform, sure they'll step off",
    slots: { stage: "assets/scenes/subway_platform.svg", who: "characters/cat_investor_phone", anchorA: "stand" },
  },
  {
    marker: "That is also the thought that shows up",
    grammar: "PHOTO_EVIDENCE", emotion: "sad", photoTreatment: "full_bleed",
    purpose: "Callback to the crash chart: that belief is what breaks it.",
    viewerFocus: "the crash chart again",
    slots: { photo: "backgrounds/evidence-market-pexels-10653886.jpg" },
  },

  // ── Part 7: outlook and close ────────────────────────────────────────
  {
    marker: "So when will Koreans stop this game",
    grammar: "DIALOGUE_QA", emotion: "curious",
    purpose: "When will it stop? Nobody knows.",
    viewerFocus: "question and honest answer",
    slots: { asker: "worker", answerer: "host", askerText: "When will it stop?", answererText: "Nobody knows yet." },
    beats: [
      { text: "But nobody knows the answer yet", importance: 0.6, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },
  {
    marker: "Heading into 2026",
    grammar: "COMPARE", emotion: "urgent",
    purpose: "Foreigners sell, retail keeps buying.",
    viewerFocus: "foreign outflow vs retail buying",
    slots: { left: "Foreigners: pulling out", right: "Individuals: still buying", leftAsset: "people/company", rightAsset: "people/person" },
    beats: [
      { text: "on the other individual investors keep buying", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Many believe the market is only falling temporarily",
    grammar: "CHAR_PROP", emotion: "hopeful",
    purpose: "Some keep borrowing, betting on the rebound.",
    viewerFocus: "signing for another loan",
    slots: { who: "characters/cat_investor_contract", prop: "finance/loan", label: "Borrow more, wait for the rebound" },
    beats: [
      { text: "Maybe this time I will be right", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_think" },
    ],
  },
  {
    marker: "Of course, the optimistic scenario",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "The optimistic case: chips, AI, world-class firms.",
    viewerFocus: "host in a factory, chart going up",
    slots: { stage: "assets/scenes/factory.svg", who: "characters/cat_happy", anchorA: "stand", prop: "finance/chart_up", propPlacement: "right" },
  },
  {
    marker: "If everything goes well",
    grammar: "CHAR_PROP", emotion: "hopeful",
    purpose: "The market could resume rising.",
    viewerFocus: "an upward trend",
    slots: { who: "characters/cat_happy", prop: "finance/trending_up", label: "Could keep rising" },
  },
  {
    marker: "But where there is opportunity",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "Three risks that remain.",
    viewerFocus: "leverage, household debt, slow economy",
    slots: { icons: "finance/loan|finance/debt|finance/trending_down", items: "Leverage|Debt|Slow economy", who: "characters/cat_think" },
    beats: [
      { text: "household debt is still among the highest", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "the real economy is recovering more slowly", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "When a system is already loaded with leverage",
    grammar: "BUILD_UP", emotion: "urgent",
    purpose: "Any shock now hits harder: four possible ones.",
    viewerFocus: "rates, geopolitics, chips, sentiment",
    slots: { icons: "finance/interest_rate|finance/exchange|props/computer_desk|props/brain", items: "Global rates|Geopolitics|Chip sector|Sentiment", who: "characters/cat_surprised" },
    beats: [
      { text: "a geopolitical shock", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "a sudden move in the chip sector", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "market sentiment turning", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "So the most important thing to watch",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "The closing question, under the night sky.",
    viewerFocus: "host on a rooftop at night",
    slots: { stage: "assets/scenes/rooftop_night.svg", who: "characters/cat_think", anchorA: "stand" },
  },
  {
    marker: "Thank you for watching",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "CTA; the clover from the hook returns.",
    viewerFocus: "happy host with the clover",
    slots: { who: "characters/cat_happy", prop: "finance/trending_down", label: "Subscribe!" },
  },
];
