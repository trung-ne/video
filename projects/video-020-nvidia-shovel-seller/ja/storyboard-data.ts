// Lean — 「エヌビディアを代わりに調べてきました」Japanese version.
// Translated from video-020-nvidia-shovel-seller/en (approved EN cut, 90 scenes) via /translate-video;
// notes: translation-notes.ja.md. Voice: Kokoro jf_nezumi at 1.15x (ja folder defaults).
// Same scene plan as the EN cut: VISUAL_STYLE "icon", props/chip carries the story, each stage once,
// hook image (dig for gold vs sell shovels) returns at the end. Scenes 017 and 076 (DIALOGUE_QA)
// run without a stage, as in EN (bank/factory anchors collided there).
// Narration writes every Latin name/acronym in katakana (Kokoro's ja G2P leaves Latin unread);
// on-screen text keeps short Latin brand marks (GPU, CUDA, NV1) that Japanese viewers read as-is.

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
  // ── 冒頭 ─────────────────────────────────────────────────────────────
  {
    marker: "1997年、この会社の銀行口座には",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Hook: one month of payroll from death.",
    viewerFocus: "1か月",
    slots: { stat: "1か月", anchor: "finance/wallet", who: "characters/cat_surprised", caption: "残りの給料 · 1997" },
  },
  {
    marker: "それが今では、世界で最も価値のある企業のひとつです",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Now near the top of the world.",
    viewerFocus: "cat with trophy",
    slots: { who: "characters/cat_sunglasses", prop: "props/trophy", label: "世界トップ級" },
  },
  {
    marker: "チャットジーピーティーに質問する",
    grammar: "BUILD_UP", emotion: "curious",
    purpose: "Everyday things that run on its chips.",
    viewerFocus: "chat, AI video, gaming",
    slots: { icons: "props/smartphone|props/brain|props/tv", items: "ChatGPT|AI動画|ゲーム", who: "characters/cat_think" },
    beats: [
      { text: "エーアイが作った動画を見る", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "ノートパソコンでゲームをする", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "そのどこかで、この会社のチップが",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "One chip behind all of it.",
    viewerFocus: "the chip",
    slots: { who: "characters/cat_point_left", prop: "props/chip", label: "フル稼働" },
  },
  {
    marker: "その会社こそ、エヌビディアです",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Channel ident in the library.",
    viewerFocus: "host with the book",
    slots: { stage: "assets/scenes/library.svg", who: "host", anchorA: "table", prop: "props/book", propPlacement: "right", caption: "エヌビディア" },
  },
  {
    marker: "私にとってエヌビディアは",
    grammar: "VISUAL_METAPHOR", emotion: "curious",
    purpose: "Gold rush: miners vs shovel sellers.",
    viewerFocus: "dig vs sell shovels",
    slots: { setup: "金を掘る", payoff: "シャベルを売る", leftAsset: "worker", rightAsset: "finance/revenue" },
    beats: [
      { text: "金を掘る人たちに", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "いつも通り、この動画は",
    grammar: "SOLO", emotion: "neutral",
    purpose: "Disclaimer.",
    viewerFocus: "情報提供のみ",
    slots: { who: "characters/cat_think", keyword: "投資助言ではない", prop: "finance/warning" },
  },

  // ── 1993年、デニーズ ─────────────────────────────────────────────────
  {
    marker: "エヌビディアの物語は、1993年",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Three engineers at a cheap diner.",
    viewerFocus: "founders at the diner table",
    slots: { stage: "assets/scenes/restaurant.svg", who: "jensen", anchorA: "seat_left", seatB: "characters/cat_think", anchorB: "seat_right", caption: "デニーズ · 1993" },
  },
  {
    marker: "三人の名前は、ジェンスン・フアン",
    grammar: "ICON_TRIPLE", emotion: "neutral",
    purpose: "The three founders.",
    viewerFocus: "three names",
    slots: { items: "ジェンスン・フアン|マラコウスキー|プリエム", icons: "people/person|people/person|people/person" },
    beats: [
      { text: "クリス・マラコウスキー", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "カーティス・プリエムです", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "彼らが目をつけたのは",
    grammar: "COMPARE", emotion: "curious",
    purpose: "PCs: rare at home, mostly in offices.",
    viewerFocus: "home vs office",
    slots: { left: "家庭には稀", right: "オフィス用", leftAsset: "finance/house", rightAsset: "people/company" },
    beats: [
      { text: "オフィスや大企業で使われていました", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "それでも三人は、パソコンの時代がもうすぐ来ると信じていました",
    grammar: "CHAR_PROP", emotion: "hopeful",
    purpose: "The niche: 3D graphics for games.",
    viewerFocus: "cat with the screen",
    slots: { who: "jensen", prop: "props/tv", label: "ゲーム用3D" },
  },
  {
    marker: "当時のコンピューターは仕事用で",
    grammar: "TABLEAU", emotion: "sarcastic",
    purpose: "Dull work machines.",
    viewerFocus: "bored cat at a desk",
    slots: { stage: "assets/scenes/office_desk.svg", who: "characters/cat_shrug", anchorA: "desk", caption: "地味なPC" },
  },
  {
    marker: "ゲームは、技術的には作るのが難しいものの",
    grammar: "COMPARE", emotion: "curious",
    purpose: "Hard to build, but they sell.",
    viewerFocus: "hard vs sells",
    slots: { left: "作るのは難しい", right: "よく売れる", leftAsset: "props/brain", rightAsset: "finance/revenue" },
    beats: [
      { text: "とてもよく売れました", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "大胆なアイデアでしたが",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "Only $40K to start.",
    viewerFocus: "4万ドル",
    slots: { stat: "4万ドル", anchor: "finance/wallet", who: "characters/cat_sad", caption: "全然足りない" },
  },

  // ── セコイア ─────────────────────────────────────────────────────────
  {
    marker: "そこでジェンスンは、昔のつてを頼ります",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Introduced to Don Valentine of Sequoia.",
    viewerFocus: "Jensen meets the investor",
    slots: { stage: "assets/scenes/boardroom.svg", who: "jensen", anchorA: "seat_left", seatB: "valentine", anchorB: "seat_right", caption: "セコイア" },
  },
  {
    marker: "ジェンスンは後に",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "A shaky pitch, funded anyway.",
    viewerFocus: "nervous cat",
    slots: { who: "characters/cat_surprised", prop: "props/hourglass", label: "緊張のプレゼン" },
    beats: [
      { text: "それでもセコイアは出資しました", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_happy" },
    ],
  },
  {
    marker: "一説によると、初期にエヌビディアが集めたベンチャー資金は",
    grammar: "DIALOGUE_QA", emotion: "sarcastic",
    purpose: "Valentine's warning.",
    viewerFocus: "investor warns founder",
    slots: { asker: "valentine", answerer: "jensen", askerText: "失ったら殺すぞ", answererText: "肝に銘じます" },
    beats: [
      { text: "私の金を失ったら", importance: 0.7, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },

  // ── NV1の失敗 → 30日 ─────────────────────────────────────────────────
  {
    marker: "資金を手にした会社は",
    grammar: "CHAR_PROP", emotion: "hopeful",
    purpose: "First product: NV1, 1995.",
    viewerFocus: "the NV1 chip",
    slots: { who: "characters/cat_happy", prop: "props/chip", label: "NV1 · 1995" },
  },
  {
    marker: "結果は、大失敗でした",
    grammar: "BUILD_UP", emotion: "surprise",
    purpose: "250K shipped, 249K back, <1% sold.",
    viewerFocus: "25万 / 24.9万 / 1%未満",
    slots: { icons: "props/chip|finance/loss|cross", items: "25万個出荷|24.9万個返品|売れたの1%未満", who: "characters/cat_surprised" },
    beats: [
      { text: "よく知られた話では", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
      { text: "実際に売れたのは", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "この失敗で、会社は潰れかけました",
    grammar: "CAUSE_EFFECT", emotion: "sad",
    purpose: "Sega deal gone, layoffs.",
    viewerFocus: "deal off → layoffs",
    slots: { cause: "セガと契約打切り", effect: "大量解雇", causeIcon: "cross", effectIcon: "worker" },
    beats: [
      { text: "多くの社員を解雇せざるを得ませんでした", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "1997年、起死回生の製品",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "Callback to the hook: one month left.",
    viewerFocus: "1か月",
    slots: { stat: "1か月", anchor: "props/hourglass", who: "characters/cat_sad", caption: "RIVA 128 · 1997" },
  },
  {
    marker: "この経験から",
    grammar: "SOLO", emotion: "urgent",
    purpose: "The motto: 30 days from going out of business.",
    viewerFocus: "倒産まで30日",
    slots: { who: "characters/cat_surprised", keyword: "倒産まで30日", prop: "props/calendar" },
  },
  {
    marker: "それが社風になったんです",
    grammar: "CHAR_PROP", emotion: "urgent",
    purpose: "Act as if you could die tomorrow.",
    viewerFocus: "fire under the cat",
    slots: { who: "characters/cat_point_left", prop: "props/fire", label: "安心するな" },
  },
  {
    marker: "幸い、今回はうまくいきました",
    grammar: "STAT_REVEAL", emotion: "happy",
    purpose: "RIVA 128 sells a million in four months.",
    viewerFocus: "100万個",
    slots: { stat: "100万個", anchor: "finance/trending_up", who: "characters/cat_happy", caption: "わずか4か月" },
  },
  {
    marker: "しかし、この時代の最大の節目は",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "GeForce 256 coins the GPU.",
    viewerFocus: "the first GPU",
    slots: { who: "characters/cat_teacher", prop: "props/chip", label: "初のGPU" },
  },
  {
    marker: "2000年代、エヌビディアはゲーム市場での支配力を強めます",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Gaming dominance, the first Xbox.",
    viewerFocus: "kid gaming on the sofa",
    slots: { stage: "assets/scenes/living_room.svg", who: "characters/cat_child_boy", anchorA: "sofa_left", prop: "props/tv", propPlacement: "right", caption: "初代Xbox" },
  },
  {
    marker: "ところが、少しずつ罠にはまっていきます",
    grammar: "SOLO", emotion: "concern",
    purpose: "Boxed in as a gamer-chip company.",
    viewerFocus: "ゲーマー向け",
    slots: { who: "characters/cat_shrug", keyword: "ゲーマー向け", prop: "warning" },
  },
  {
    marker: "インテルやエーエムディーとの競争は",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Stuck next to two giants.",
    viewerFocus: "giants vs Nvidia",
    slots: { left: "Intel · AMD", right: "エヌビディア", leftAsset: "people/company", rightAsset: "props/chip" },
    beats: [
      { text: "必要だったのは", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── CUDA ─────────────────────────────────────────────────────────────
  {
    marker: "そこで2006年",
    grammar: "CAUSE_EFFECT", emotion: "hopeful",
    purpose: "CUDA turns game GPUs into science tools.",
    viewerFocus: "game GPU → science",
    slots: { cause: "ゲーム用GPU", effect: "CUDAで科学計算", causeIcon: "props/tv", effectIcon: "props/brain" },
    beats: [
      { text: "普通の科学計算に使えるんです", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "ここが大事です",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "CPU = one brilliant professor.",
    viewerFocus: "professor at the board",
    slots: { stage: "assets/scenes/classroom.svg", who: "characters/cat_teacher", anchorA: "board", caption: "CPU＝教授" },
  },
  {
    marker: "ジーピーユーはむしろ",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "GPU = thousands of kids doing simple sums.",
    viewerFocus: "school kid with the school",
    slots: { who: "characters/cat_child_school", prop: "props/school", label: "小学生が数千人" },
  },
  {
    marker: "小さな問題にたくさん分けられる課題なら",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "The army wins on parallel problems — like AI.",
    viewerFocus: "professor vs army",
    slots: { left: "教授ひとり", right: "100倍速い", leftAsset: "props/book", rightAsset: "props/school" },
    beats: [
      { text: "この軍団は", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "2006年以降",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Years of planting, no harvest.",
    viewerFocus: "cat working the field",
    slots: { stage: "assets/scenes/farm_field.svg", who: "characters/cat_worker", anchorA: "stand", caption: "利益はまだ" },
  },
  {
    marker: "大学の研究者たちが気づいたのは",
    grammar: "DIAGRAM", emotion: "hopeful",
    purpose: "GPU + CUDA → deep learning.",
    viewerFocus: "GPU, CUDA, deep learning",
    slots: { items: "GPU|＋CUDA|深層学習", icons: "props/chip|props/book|props/brain" },
    beats: [
      { text: "クーダを組み合わせると", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "ディープラーニングが", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "決定打は、エヌビディアのジーピーユーで動く画像認識モデルが",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Winning the big competition.",
    viewerFocus: "cat with the trophy in the stadium",
    slots: { stage: "assets/scenes/stadium.svg", who: "characters/cat_sunglasses", anchorA: "stand", prop: "props/trophy", propPlacement: "right", caption: "2012年の勝利" },
  },
  {
    marker: "1999年のジーピーユー",
    grammar: "BUILD_UP", emotion: "happy",
    purpose: "1999 GPU + 2006 CUDA finally pay off.",
    viewerFocus: "seeds → payoff",
    slots: { icons: "props/chip|props/book|finance/profit", items: "1999 GPU|2006 CUDA|実を結ぶ" },
    beats: [
      { text: "2006年のクーダ", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "エヌビディアがまいた種が", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "その先は、ご存じの通りです",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "ChatGPT starts the race for computing power.",
    viewerFocus: "2022",
    slots: { stat: "2022", anchor: "props/smartphone", who: "characters/cat_surprised", caption: "AI競争" },
  },
  {
    marker: "売上は爆発的に伸びました",
    grammar: "PHOTO_EVIDENCE", emotion: "happy", photoTreatment: "full_bleed",
    purpose: "A real rising chart carries the boom.",
    viewerFocus: "a chart going up",
    slots: { photo: "backgrounds/trading_workstation.jpg" },
  },

  // ── なぜAIにチップが必要か ───────────────────────────────────────────
  {
    marker: "エヌビディアの稼ぎ方の前に",
    grammar: "SOLO", emotion: "curious",
    purpose: "Chapter turn: why AI needs chips.",
    viewerFocus: "なぜチップ？",
    slots: { who: "characters/cat_think", keyword: "なぜチップ？", prop: "props/chip" },
  },
  {
    marker: "従来のソフトウェアでは",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Rules vs learning from examples.",
    viewerFocus: "rules vs examples",
    slots: { left: "AならB", right: "自分で学ぶ", leftAsset: "props/book", rightAsset: "props/brain" },
    beats: [
      { text: "機械学習は", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "エーアイに猫を見分けさせるとき",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Millions of cat photos.",
    viewerFocus: "cat with a photo frame",
    slots: { who: "characters/cat_happy", prop: "props/photo_frame", label: "猫の写真数百万枚" },
  },
  {
    marker: "答えを間違えるたびに",
    grammar: "CAUSE_EFFECT", emotion: "neutral",
    purpose: "Wrong guess → nudge the weights.",
    viewerFocus: "wrong → nudge",
    slots: { cause: "間違える", effect: "重みを調整", causeIcon: "cross", effectIcon: "finance/exchange" },
    beats: [
      { text: "システムは内部の数値を少しずつ調整して", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "エーアイのモデルは、こうした数値を何十億個も持っています",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Billions of numbers, trillions of tweaks.",
    viewerFocus: "数十億",
    slots: { stat: "数十億", anchor: "props/brain", who: "characters/cat_think", caption: "調整は何兆回" },
  },
  {
    marker: "一つひとつの計算は",
    grammar: "BUILD_UP", emotion: "curious",
    purpose: "Simple math, repeated endlessly — enter the GPU.",
    viewerFocus: "simple → repeated → GPU",
    slots: { icons: "plus|props/hourglass|props/chip", items: "単純な計算|膨大な反復|GPUの出番", who: "characters/cat_point_left" },
    beats: [
      { text: "それを途方もない回数", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "そこで登場するのが", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "ジーピーユーは、もともとゲームを描くために作られました",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Millions of pixels per frame.",
    viewerFocus: "kid gaming in the bedroom",
    slots: { stage: "assets/scenes/bedroom.svg", who: "characters/cat_child_girl", anchorA: "floor", prop: "props/tv", propPlacement: "right", caption: "画素は数百万" },
  },
  {
    marker: "そこで技術者たちは",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Thousands of cores = parallel computing.",
    viewerFocus: "the chip",
    slots: { who: "characters/cat_teacher", prop: "props/chip", label: "並列計算" },
  },
  {
    marker: "これがエーアイに",
    grammar: "TABLEAU", emotion: "urgent",
    purpose: "Everyone scrambles to buy Nvidia GPUs.",
    viewerFocus: "buyer at the counter",
    slots: { stage: "assets/scenes/shop_counter.svg", who: "characters/cat_investor_phone", anchorA: "counter_left", prop: "props/chip", propPlacement: "right", caption: "GPU争奪戦" },
  },
  {
    marker: "では、さっきから言っている計算能力とは",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "Define computing power.",
    viewerFocus: "question → answer",
    slots: { q: "計算能力とは？", a: "1秒の計算回数", who: "characters/cat_think" },
    beats: [
      { text: "簡単に言うと", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "チャットジーピーティーのようなモデルを学習させるには",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "Laptop: thousands of years. GPUs: weeks.",
    viewerFocus: "1,000 years vs weeks",
    slots: { left: "PCなら数千年", right: "GPUなら数週間", leftAsset: "props/hourglass", rightAsset: "props/chip" },
    beats: [
      { text: "エヌビディアのジーピーユーを何万個も並べて動かせば", importance: 0.7, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "計算能力で、モデルの学習がいっかげつで終わるか",
    grammar: "CHAR_PROP", emotion: "urgent",
    purpose: "First to ship wins.",
    viewerFocus: "cat with trophy",
    slots: { who: "characters/cat_sunglasses", prop: "props/trophy", label: "先に出せば勝ち" },
  },
  {
    marker: "学習が終わったあとも",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Every question still costs compute.",
    viewerFocus: "cat typing on the phone at a cafe",
    slots: { stage: "assets/scenes/cafe.svg", who: "characters/cat_investor_phone", anchorA: "counter_left", caption: "計算は数十億回" },
  },
  {
    marker: "ある試算では",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Eight GPUs per answer; bottomless demand.",
    viewerFocus: "GPU 8台",
    slots: { stat: "GPU 8台", anchor: "props/chip", who: "characters/cat_surprised", caption: "質問ひとつで" },
  },

  // ── データセンター ───────────────────────────────────────────────────
  {
    marker: "では、ビジネスそのものを見ていきましょう",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Chapter turn: the business, segment one.",
    viewerFocus: "cat with revenue",
    slots: { who: "characters/cat_business", prop: "people/company", label: "データセンター" },
  },
  {
    marker: "この部門の中身は",
    grammar: "CAUSE_EFFECT", emotion: "neutral",
    purpose: "Chips, named after where they go.",
    viewerFocus: "chips → data centers",
    slots: { cause: "チップ", effect: "データセンター", causeIcon: "props/chip", effectIcon: "people/company" },
    beats: [
      { text: "ただ、エヌビディアは", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "データセンターとは",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Huge buildings where AI lives.",
    viewerFocus: "worker at the giant build",
    slots: { stage: "assets/scenes/construction.svg", who: "characters/cat_worker", anchorA: "stand", caption: "巨大な建物" },
  },
  {
    marker: "エヌビディアは、そこにジーピーユーを売り",
    grammar: "POLICY_LIST", emotion: "neutral",
    purpose: "Who buys.",
    viewerFocus: "four buyer types",
    slots: { items: "クラウド|AI研究所|一般企業|政府", icons: "people/company|props/brain|finance/portfolio|finance/bank" },
    beats: [
      { text: "エーアイ研究所", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "一般企業", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "そして政府です", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "2026年1月に終わった会計年度",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "$193.7B, +68%, 90% of revenue.",
    viewerFocus: "1937億ドル",
    slots: { stat: "1937億ドル", anchor: "finance/trending_up", who: "characters/cat_surprised", caption: "+68% · 売上の9割" },
  },
  {
    marker: "90パーセントです",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "From gamer cards to AI infrastructure.",
    viewerFocus: "gamer cards vs AI infra",
    slots: { left: "ゲーム用カード", right: "AIインフラ", leftAsset: "props/tv", rightAsset: "props/chip" },
    beats: [
      { text: "今では", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "データセンター事業には",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "GPUs and networking.",
    viewerFocus: "GPUs vs networking",
    slots: { left: "GPU", right: "ネットワーク", leftAsset: "props/chip", rightAsset: "finance/exchange" },
    beats: [
      { text: "もうひとつは", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "ネットワーク部門だけで",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "~$15B a quarter, tripled.",
    viewerFocus: "約150億ドル",
    slots: { stat: "約150億ドル", anchor: "finance/revenue", who: "characters/cat_surprised", caption: "1四半期 · 約3倍" },
  },
  {
    marker: "なぜ、そんなに重要なのでしょうか",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "The real problem: chips must talk fast.",
    viewerFocus: "why → chips must talk",
    slots: { q: "なぜ重要？", a: "チップ同士の通信", who: "characters/cat_think" },
    beats: [
      { text: "本当の問題は", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "エーアイのモデルは大きすぎて",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Huge model, split up, results swapped.",
    viewerFocus: "model → split → swap",
    slots: { icons: "props/brain|props/chip|finance/exchange", items: "巨大なモデル|分割する|結果を交換" },
    beats: [
      { text: "だから分割されます", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "途中の結果を", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "つなぐ回線が遅ければ",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Slow links: everyone waits.",
    viewerFocus: "cat waiting on the platform",
    slots: { stage: "assets/scenes/subway_platform.svg", who: "characters/cat_sad", anchorA: "stand", caption: "全体が待つ" },
  },
  {
    marker: "エヌビディアは、これをふたつの方法で解決しました",
    grammar: "TABLEAU", emotion: "hopeful",
    purpose: "NVLink, the highway inside a rack.",
    viewerFocus: "cat pointing down the road",
    slots: { stage: "assets/scenes/street.svg", who: "characters/cat_point_left", anchorA: "sidewalk", caption: "NVLink＝高速道路" },
  },
  {
    marker: "高速道路というと少し変ですが",
    grammar: "VISUAL_METAPHOR", emotion: "happy",
    purpose: "Dozens of GPUs act as one giant GPU.",
    viewerFocus: "many → one giant",
    slots: { setup: "数十個のGPU", payoff: "巨大なGPU", leftAsset: "props/chip", rightAsset: "props/muscle_arm" },
    beats: [
      { text: "エヌブイリンクのおかげで", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "たくさんのラックをつなぐために",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Mellanox, nearly $7B.",
    viewerFocus: "約70億ドル",
    slots: { stat: "約70億ドル", anchor: "finance/money", who: "characters/cat_business", caption: "メラノックス · 2019" },
  },
  {
    marker: "当時は多くの人が",
    grammar: "DIALOGUE_QA", emotion: "sarcastic",
    purpose: "Doubters then, obvious now.",
    viewerFocus: "doubter vs host",
    slots: { asker: "characters/cat_shrug", answerer: "host", askerText: "通信会社を？", answererText: "今なら分かる", stage: "assets/scenes/bar.svg", anchorA: "counter_left", anchorB: "counter_right" },
    beats: [
      { text: "今では、答えは明らかです", importance: 0.6, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },
  {
    marker: "この買収で",
    grammar: "ICON_TRIPLE", emotion: "happy",
    purpose: "Compute + connections = supercomputer.",
    viewerFocus: "compute, links, system",
    slots: { items: "計算|接続|スパコン", icons: "props/chip|finance/exchange|props/muscle_arm" },
    beats: [
      { text: "つなぐ部分の両方を備えた", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "いいチップを作れるだけでは", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "ボトルネックになる前に",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Saw the bottleneck early; most of the profit.",
    viewerFocus: "cat with profit",
    slots: { who: "characters/cat_sunglasses", prop: "finance/profit", label: "利益の大半" },
  },

  // ── ゲーム ───────────────────────────────────────────────────────────
  {
    marker: "ふたつ目の部門は",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Gaming: where it all began.",
    viewerFocus: "kid with the screen",
    slots: { who: "characters/cat_child_boy", prop: "props/tv", label: "ゲーム" },
  },
  {
    marker: "主に、ゲーマーやパソコンユーザー向けのグラフィックスカードです",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "The RTX line-up.",
    viewerFocus: "three RTX cards",
    slots: { icons: "props/chip|props/chip|props/chip", items: "RTX 5060|RTX 5070|RTX 5090" },
    beats: [
      { text: "ゴーマルナナマル", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "ゴーマルキューマルなどですね", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "グラフィックスカードは、パソコンに差し込む基板で",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "What a graphics card does.",
    viewerFocus: "teacher with the card",
    slots: { who: "characters/cat_teacher", prop: "props/chip", label: "グラボ" },
  },
  {
    marker: "2026年度、ゲーム部門の売上は160億ドルで",
    grammar: "COMPARE", emotion: "sarcastic",
    purpose: "$16B is tiny next to ~$200B.",
    viewerFocus: "$16B vs $200B",
    slots: { left: "ゲーム 160億ドル", right: "DC 約2000億ドル", leftAsset: "props/tv", rightAsset: "people/company" },
    beats: [
      { text: "データセンターの約2000億ドルと比べれば", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "かつてグラフィックスカードは",
    grammar: "SOLO", emotion: "neutral",
    purpose: "Now a side business — but it still matters.",
    viewerFocus: "副業",
    slots: { who: "characters/cat_think", keyword: "今では副業", prop: "props/tv" },
  },
  {
    marker: "理由は、規模です",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Huge volume.",
    viewerFocus: "cat at the busy checkout",
    slots: { stage: "assets/scenes/supermarket.svg", who: "characters/cat_happy", anchorA: "counter", caption: "膨大な販売数" },
  },
  {
    marker: "ひとつ目は、ティーエスエムシーとの交渉力です",
    grammar: "DIALOGUE_QA", emotion: "happy",
    purpose: "Big orders, better prices from TSMC.",
    viewerFocus: "Nvidia orders, TSMC discounts",
    slots: { asker: "jensen", answerer: "tsmc", askerText: "大量注文だ！", answererText: "お安くします" },
    beats: [
      { text: "大量に注文すれば", importance: 0.6, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },
  {
    marker: "ふたつ目は、研究開発費の分散です",
    grammar: "DIAGRAM", emotion: "neutral",
    purpose: "Fixed R&D spread over more cards.",
    viewerFocus: "R&D → more cards → cheaper",
    slots: { items: "巨額の開発費|多く売る|1枚は安く", icons: "finance/expense|props/chip|finance/trending_down" },
    beats: [
      { text: "カードが売れるほど", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "エヌビディアは値下げの余地も広がります", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "つまり、大勢のゲーマーのおかげで",
    grammar: "CAUSE_EFFECT", emotion: "happy",
    purpose: "Gamers make chips cheaper and faster.",
    viewerFocus: "gamers → cheaper, faster",
    slots: { cause: "大勢のゲーマー", effect: "安く、早く", causeIcon: "people/company", effectIcon: "finance/trending_up" },
    beats: [
      { text: "ライバルより早く", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── 競争優位 ─────────────────────────────────────────────────────────
  {
    marker: "では、もっと大事な質問です",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "Is it sustainable? The moat decides.",
    viewerFocus: "sustainable?",
    slots: { q: "長続きする？", a: "決め手は競争優位", who: "characters/cat_think" },
    beats: [
      { text: "10年後もエヌビディアがトップでいられるかを決めるのは", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "ひとつ目の強みは、クーダです",
    grammar: "CHAR_PROP", emotion: "urgent",
    purpose: "CUDA runs only on Nvidia.",
    viewerFocus: "CUDA only",
    slots: { who: "characters/cat_point_left", prop: "props/chip", label: "CUDAは専用" },
  },
  {
    marker: "20年近くかけて",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Millions built careers on CUDA.",
    viewerFocus: "数百万人",
    slots: { stat: "数百万人", anchor: "people/company", who: "characters/cat_surprised", caption: "CUDAで育った" },
  },
  {
    marker: "ライブラリ、ツール、講座",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "The whole ecosystem orbits CUDA.",
    viewerFocus: "libraries, tools, courses, community",
    slots: { icons: "props/book|worker|props/school|people/company", items: "ライブラリ|ツール|講座|AIの世界" },
    beats: [
      { text: "ツール", importance: 0.4, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "講座", importance: 0.4, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "エーアイの世界全体が", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "だから、ライバルが同じくらい強力な",
    grammar: "POLICY_LIST", emotion: "concern",
    purpose: "Switching costs.",
    viewerFocus: "rewrite, retrain, risk",
    slots: { items: "コード書き直し|技術者を再教育|故障のリスク", icons: "props/book|props/school|warning" },
    beats: [
      { text: "技術者を再教育し", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "何かが壊れるリスクも負うことになります", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "クワーティ配列のキーボードに",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Not the best, but everyone learned it.",
    viewerFocus: "shrugging cat with a device",
    slots: { who: "characters/cat_shrug", prop: "props/smartphone", label: "QWERTY配列" },
  },
  {
    marker: "エーアイにとってのクーダも",
    grammar: "TABLEAU", emotion: "hopeful",
    purpose: "The whole world stands on CUDA; stepping off is costly.",
    viewerFocus: "cat on the mountain",
    slots: { stage: "assets/scenes/mountain.svg", who: "characters/cat_sunglasses", anchorA: "stand", caption: "降りるのは高い" },
  },
  {
    marker: "ふたつ目の強みは",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Not one strong chip: tens of thousands as one.",
    viewerFocus: "one chip → many → one system",
    slots: { icons: "props/chip|people/company|props/muscle_arm", items: "チップ1個|数万個|ひとつの系" },
    beats: [
      { text: "何万個ものチップを", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "どうやって1台のスーパーコンピューターにまとめて", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "ここでエヌビディアは",
    grammar: "COMPARE", emotion: "happy",
    purpose: "Loose parts vs a whole system.",
    viewerFocus: "loose GPUs vs whole system",
    slots: { left: "GPUをバラ売り", right: "システムごと", leftAsset: "props/chip", rightAsset: "props/muscle_arm" },
    beats: [
      { text: "すぐに使えるシステム全体を売るんです", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── まとめ ───────────────────────────────────────────────────────────
  {
    marker: "エヌビディアの物語を",
    grammar: "TABLEAU", emotion: "hopeful",
    purpose: "Long game, hardest problem, 20 years.",
    viewerFocus: "cat on the rooftop at night",
    slots: { stage: "assets/scenes/rooftop_night.svg", who: "characters/cat_think", anchorA: "stand", caption: "20年の賭け" },
  },
  {
    marker: "そしてエーアイがついにやって来たとき",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Only one ready when AI came.",
    viewerFocus: "cat with trophy",
    slots: { who: "characters/cat_happy", prop: "props/trophy", label: "準備は万全" },
  },
  {
    marker: "デニーズのテーブルと",
    grammar: "VISUAL_METAPHOR", emotion: "happy", heroVisual: true,
    purpose: "Close the loop: from one month of payroll to selling shovels.",
    viewerFocus: "wallet → shovel seller",
    slots: { setup: "残り1か月", payoff: "シャベルを売る", leftAsset: "finance/wallet", rightAsset: "finance/revenue" },
    beats: [
      { text: "エーアイのゴールドラッシュで", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
];
