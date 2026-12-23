// Lean — 「サムスンを代わりに調べてきました」Japanese version.
// Translated from video-019-samsung-empire (English, itself from the Vietnamese transcript);
// script rewritten in Japanese from the Vietnamese meaning with video-019's fact-checked figures
// (translation-notes.ja.md). Voice: Edge ja-JP-KeitaNeural (--voice ja-JP-KeitaNeural --lang ja).
// Same scene plan as video-019 after its visual review: no cat_explain, host = cat_talk, each stage once.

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
  // ── 冒頭 ─────────────────────────────────────────────────────────────
  {
    marker: "2026年の第2四半期、サムスンが稼いだ営業利益は",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Hook: one quarter of profit beat a whole year.",
    viewerFocus: "第2四半期",
    slots: { stat: "第2四半期", anchor: "finance/profit", who: "characters/cat_surprised", caption: "2025年超え" },
  },
  {
    marker: "スマホ、テレビ、冷蔵庫。",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "Samsung is everywhere at home.",
    viewerFocus: "cat with phone in the kitchen",
    slots: { stage: "assets/scenes/kitchen.svg", who: "characters/cat_investor_phone", anchorA: "counter_left", caption: "サムスン製？" },
  },
  {
    marker: "でも、ここまで押し上げたのは",
    grammar: "VISUAL_METAPHOR", emotion: "curious",
    purpose: "Not a TV — a tiny chip in AI servers.",
    viewerFocus: "TV vs chip",
    slots: { setup: "テレビではなく", payoff: "小さなチップ", leftAsset: "props/tv", rightAsset: "props/chip" },
    beats: [
      { text: "AIサーバーの奥深くに組み込まれた", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "解説ネコです。今回は、",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Channel ident in the library; info-only disclaimer.",
    viewerFocus: "host with the book",
    slots: { stage: "assets/scenes/library.svg", who: "host", anchorA: "table", prop: "props/book", propPlacement: "right" },
  },

  // ── 1938年：干し魚 ───────────────────────────────────────────────────
  {
    marker: "エヌビディアやスペースXと違って",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "Samsung started with food, not tech.",
    viewerFocus: "cat in the field",
    slots: { stage: "assets/scenes/farm_field.svg", who: "characters/cat_worker", anchorA: "stand", prop: "props/fish", propPlacement: "right", caption: "干し魚から" },
  },
  {
    marker: "1938年3月1日、イ・ビョンチョルという男性が",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "The founder opens a small shop in Daegu.",
    viewerFocus: "founder at the shop counter",
    slots: { stage: "assets/scenes/shop_counter.svg", who: "lee", anchorA: "counter_right", caption: "テグ 1938年" },
  },
  {
    marker: "商売はシンプルでした。",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Food shipped north to Manchuria and Beijing.",
    viewerFocus: "founder on the train",
    slots: { stage: "assets/scenes/train_interior.svg", who: "lee", anchorA: "seat_left", caption: "満州・北京へ" },
  },
  {
    marker: "ところが1950年、朝鮮戦争が起き",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "The war wipes out the business.",
    viewerFocus: "1950",
    slots: { stat: "1950", anchor: "warning", who: "characters/cat_sad", caption: "朝鮮戦争" },
  },
  {
    marker: "しかし、この焼け野原で",
    grammar: "TABLEAU", emotion: "hopeful",
    purpose: "Two new companies: sugar and textiles.",
    viewerFocus: "worker at the factory",
    slots: { stage: "assets/scenes/factory.svg", who: "characters/cat_worker", anchorA: "stand", prop: "props/marshmallow", propPlacement: "right", caption: "砂糖と繊維" },
  },
  {
    marker: "戦争で荒れ果てた国で、",
    grammar: "COMPARE", emotion: "curious",
    purpose: "Where did the money come from? US aid and a state loan.",
    viewerFocus: "aid vs loan",
    slots: { left: "援助60万ドル", right: "融資5830万", leftAsset: "finance/money", rightAsset: "finance/loan" },
    beats: [
      { text: "国営の韓国産業銀行からの", importance: 0.7, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "これが、サムスンを形づくった最初の一手でした",
    grammar: "CAUSE_EFFECT", emotion: "neutral",
    purpose: "Scarcity + few rivals = fast growth.",
    viewerFocus: "hunger → growth",
    slots: { cause: "飢えた国", effect: "急成長", causeIcon: "warning", effectIcon: "finance/trending_up" },
    beats: [
      { text: "だからサムスンは、急成長します", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "1950年当時の60万ドルは",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Huge money; government hand-picked Samsung.",
    viewerFocus: "shrugging cat with money",
    slots: { who: "characters/cat_shrug", prop: "finance/money", label: "政府が選んだ" },
    beats: [
      { text: "ただ、サムスンは、乏しい資金や外貨を優先して回してもらえる企業として", importance: 0.5, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_business" },
    ],
  },
  {
    marker: "もともと彼の両親は、",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Old money and political connections.",
    viewerFocus: "thinking cat on the balcony",
    slots: { stage: "assets/scenes/balcony.svg", who: "characters/cat_think", anchorA: "stand", caption: "名家の出" },
  },
  {
    marker: "この10年間で、サムスンの借入総額は現地通貨で53億に達し",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Fourth-biggest borrower in the country.",
    viewerFocus: "53億",
    slots: { stat: "53億", anchor: "finance/debt", who: "characters/cat_surprised", caption: "借入 国内4位" },
  },
  {
    marker: "砂糖と繊維で稼いだ現金も加わり",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "A mountain of money buys a bank and an insurer.",
    viewerFocus: "happy cat at the bank counter",
    slots: { stage: "assets/scenes/bank_interior.svg", who: "characters/cat_happy", anchorA: "counter_right", prop: "finance/money", propPlacement: "left", caption: "銀行を丸ごと" },
  },
  {
    marker: "それでも、この時点のサムスンには",
    grammar: "SOLO", emotion: "neutral",
    purpose: "No high tech yet, in Samsung or in Korea.",
    viewerFocus: "ハイテクなし",
    slots: { who: "characters/cat_shrug", keyword: "ハイテクなし", prop: "cross" },
  },

  // ── パク・チョンヒ ───────────────────────────────────────────────────
  {
    marker: "1961年、パク・チョンヒ将軍がクーデターで権力を握ります",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "Coup and a threat to punish the rich — then the opposite.",
    viewerFocus: "general with warning",
    slots: { who: "characters/cat_police", prop: "warning", label: "1961年の政変" },
    beats: [
      { text: "サムスンにとっては、悪夢のような話です", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_surprised" },
    ],
  },
  {
    marker: "パク・チョンヒは、チェボルと呼ばれる",
    grammar: "DIALOGUE_QA", emotion: "neutral",
    purpose: "Park hands the chaebol the export mission.",
    viewerFocus: "general and founder",
    slots: { asker: "park", answerer: "lee", askerText: "世界に売れ。", answererText: "承知しました。", stage: "assets/scenes/boardroom.svg", anchorA: "seat_left", anchorB: "seat_right" },
    beats: [
      { text: "韓国製品を、世界に売ることです", importance: 0.7, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },
  {
    marker: "その見返りとして、政府は安い鉄鋼",
    grammar: "POLICY_LIST", emotion: "happy",
    purpose: "What the state gave in return.",
    viewerFocus: "four perks",
    slots: { items: "安い鉄鋼|補助金|低金利融資|大型減税", icons: "worker|finance/money|finance/loan|tax" },
    beats: [
      { text: "補助金", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "低金利の融資", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "そして大型の減税を与えました", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },

  // ── 電子産業 ─────────────────────────────────────────────────────────
  {
    marker: "この経済の奇跡のさなかに",
    grammar: "STAT_REVEAL", emotion: "happy",
    purpose: "Samsung Electronics is born.",
    viewerFocus: "1969",
    slots: { stat: "1969", anchor: "props/tv", who: "characters/cat_happy", caption: "サムスン電子" },
  },
  {
    marker: "最初の研修生137人を採用し",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "Trainees learn electronics in Japan.",
    viewerFocus: "student in class",
    slots: { stage: "assets/scenes/classroom.svg", who: "characters/cat_child_school", anchorA: "desk", caption: "137人→日本" },
  },
  {
    marker: "そしてわずか3年後の1972年",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Its own black-and-white TV.",
    viewerFocus: "cat on the sofa with the TV",
    slots: { stage: "assets/scenes/living_room.svg", who: "characters/cat_happy", anchorA: "sofa_left", prop: "props/tv", propPlacement: "right", caption: "自社TV 1972年" },
  },
  {
    marker: "公平のために言うと、1970年から",
    grammar: "ICON_TRIPLE", emotion: "neutral",
    purpose: "The joint venture behind the earlier TVs.",
    viewerFocus: "Samsung + Sanyo + Sumitomo",
    slots: { items: "サムスン|三洋電機|住友", icons: "company|finance/exchange|props/book" },
    beats: [
      { text: "日本の三洋電機", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "そして住友との合弁会社を通じてです", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "つまり、最初のサムスン製テレビは",
    grammar: "VISUAL_METAPHOR", emotion: "sarcastic",
    purpose: "Japanese tech with a Samsung badge.",
    viewerFocus: "tech vs badge",
    slots: { setup: "日本の技術", payoff: "サムスンのロゴ", leftAsset: "props/brain", rightAsset: "company" },
    beats: [
      { text: "日本の技術にサムスンのロゴを付けたもの", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── 半導体への賭け ───────────────────────────────────────────────────
  {
    marker: "ですが、何より大きく花開いたのは",
    grammar: "SOLO", emotion: "urgent",
    purpose: "Turn to the chip bet.",
    viewerFocus: "半導体の賭け",
    slots: { who: "characters/cat_sunglasses", keyword: "半導体の賭け", prop: "props/chip" },
  },
  {
    marker: "1974年、会長の息子イ・ゴンヒは",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "The heir buys half a near-bankrupt chipmaker with his own money.",
    viewerFocus: "50万ドル",
    slots: { stat: "50万ドル", anchor: "finance/wallet", who: "characters/cat_business", caption: "自腹 1974年" },
  },
  {
    marker: "サムスンは、すぐに量産へ走ったわけではありません",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "Money into DRAM research.",
    viewerFocus: "cat at the desk",
    slots: { stage: "assets/scenes/office_desk.svg", who: "characters/cat_think", anchorA: "desk", prop: "props/chip", propPlacement: "right", caption: "DRAM研究" },
  },
  {
    marker: "当時、これは無謀な賭けに見えました",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "Three reasons it looked reckless.",
    viewerFocus: "money, hard tech, Japan rules",
    slots: { icons: "finance/money|props/brain|people/company", items: "巨額の資金|難しい技術|日本が支配", who: "characters/cat_shrug" },
    beats: [
      { text: "技術的にも難しい", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "しかも市場は、東芝など日本のメーカーが握っていました", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "それでも1992年、賭けは実を結びます",
    grammar: "STAT_REVEAL", emotion: "happy", heroVisual: true,
    purpose: "World number one in DRAM; student beats teacher.",
    viewerFocus: "世界1位",
    slots: { stat: "世界1位", anchor: "props/trophy", who: "characters/cat_happy", caption: "DRAM 1992年" },
  },
  {
    marker: "1995年には初めての液晶パネルを作り",
    grammar: "COMPARE", emotion: "happy",
    purpose: "LCD leader, then Anycall phones.",
    viewerFocus: "LCD vs Anycall",
    slots: { left: "液晶 1995年", right: "エニーコール", leftAsset: "props/tv", rightAsset: "props/smartphone" },
    beats: [
      { text: "同じ90年代には", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── 1997年 ───────────────────────────────────────────────────────────
  {
    marker: "そこへ、1997年のアジア通貨危機が襲いかかります",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Night falls: the 1997 crisis.",
    viewerFocus: "cat on the rooftop at night",
    slots: { stage: "assets/scenes/rooftop_night.svg", who: "characters/cat_sad", anchorA: "stand", prop: "warning", propPlacement: "right", caption: "1997年 危機" },
  },
  {
    marker: "危機は、チェボルがいかに無理をしていたかを",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Debt five times equity.",
    viewerFocus: "負債5倍",
    slots: { stat: "負債5倍", anchor: "finance/debt", who: "characters/cat_surprised", caption: "上位30グループ" },
  },
  {
    marker: "少数の企業に賭けすぎ、",
    grammar: "DIAGRAM", emotion: "urgent",
    purpose: "Few big bets → expand at any cost → borrow.",
    viewerFocus: "the debt loop",
    slots: { items: "少数に集中|拡大優先|借金増加", icons: "people/company|finance/trending_up|finance/loan" },
    beats: [
      { text: "なりふり構わず拡大するために", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "借金を重ねさせてきた経済の", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "大手チェボルの1つ、デウは",
    grammar: "CHAR_PROP", emotion: "sad",
    purpose: "Daewoo collapses; Samsung hit too.",
    viewerFocus: "panicked cat with loss",
    slots: { who: "characters/cat_investor_panic", prop: "finance/loss", label: "デウ崩壊" },
  },
  {
    marker: "自動車事業のサムスン自動車は",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Samsung Motors launches into the crisis, ends up with Renault.",
    viewerFocus: "cat in the car",
    slots: { stage: "assets/scenes/car_interior.svg", who: "characters/cat_sad", anchorA: "driver", caption: "→ルノー" },
    beats: [
      { text: "サムスンが賭けを外した", importance: 0.5, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_shrug" },
    ],
  },

  // ── ギャラクシー ─────────────────────────────────────────────────────
  {
    marker: "21世紀に入ると、サムスンはまた別の賭けに勝ちます",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Galaxy S launch; overtakes Nokia.",
    viewerFocus: "cat with phone on stage",
    slots: { stage: "assets/scenes/concert_stage.svg", who: "characters/cat_investor_phone", anchorA: "stand", caption: "ギャラクシーS" },
    beats: [
      { text: "ノキアを抜いて", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_happy" },
    ],
  },
  {
    marker: "このランキングは、普通の携帯もスマホも含めた販売台数です",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Volume counts all phones; Apple sells only smartphones.",
    viewerFocus: "all phones vs smart only",
    slots: { left: "全機種の台数", right: "スマホのみ", leftAsset: "people/company", rightAsset: "props/trophy" },
    beats: [
      { text: "アップルが売っているのはスマホだけで", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "ところが、お金で比べると",
    grammar: "BUILD_UP", emotion: "surprise",
    purpose: "Apple's share of revenue and profit vs units.",
    viewerFocus: "40% / 75% / 9%",
    slots: { icons: "finance/revenue|finance/profit|props/smartphone", items: "売上40%|利益75%|台数9%", who: "characters/cat_surprised" },
    beats: [
      { text: "時期によっては営業利益の約75%を手にしていました", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
      { text: "世界の販売台数では", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "この頃のサムスンは、順風満帆に見えました",
    grammar: "STAT_REVEAL", emotion: "happy",
    purpose: "Revenue soars.",
    viewerFocus: "2000億ドル",
    slots: { stat: "2000億ドル", anchor: "finance/trending_up", who: "characters/cat_happy", caption: "1340億ドルから" },
  },
  {
    marker: "そこへ、携帯電話業界で最大ともいえる危機が訪れます",
    grammar: "CHAR_PROP", emotion: "urgent", heroVisual: true,
    purpose: "Note 7 batteries catch fire.",
    viewerFocus: "panicked cat, warning",
    slots: { who: "characters/cat_investor_panic", prop: "props/fire", label: "ノート7発火" },
  },
  {
    marker: "最初の250万台のリコール費用は",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "The first recall.",
    viewerFocus: "250万台",
    slots: { stat: "250万台", anchor: "finance/expense", who: "characters/cat_sad", caption: "費用 約10億ドル" },
  },
  {
    marker: "しかし、事態は手に負えなくなります",
    grammar: "SOLO", emotion: "sad",
    purpose: "Samsung kills the flagship.",
    viewerFocus: "販売中止",
    slots: { who: "characters/cat_sad", keyword: "販売中止", prop: "cross" },
  },
  {
    marker: "サムスン自身の見積もりでは",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "The cost of the Note 7.",
    viewerFocus: "53億ドル",
    slots: { stat: "53億ドル", anchor: "finance/loss", who: "characters/cat_debt_burden", caption: "失った利益" },
  },
  {
    marker: "比べてみると、絶頂期の2013年",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Note 7 cost vs a peak year.",
    viewerFocus: "350億ドル vs 15%",
    slots: { left: "絶頂期350億ドル", right: "ノート7 15%減", leftAsset: "finance/profit", rightAsset: "finance/loss" },
    beats: [
      { text: "ノート7は、1年分の利益の約15", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "それでも2016年、サムスンの税引前利益は",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Chips carry the phone business.",
    viewerFocus: "strong cat at the gym",
    slots: { stage: "assets/scenes/gym.svg", who: "characters/cat_happy", anchorA: "stand", prop: "props/muscle_arm", propPlacement: "right", caption: "利益17%増" },
  },

  // ── 今の稼ぎ方 ───────────────────────────────────────────────────────
  {
    marker: "スマホの好景気のあと、",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "New cycle: semiconductors.",
    viewerFocus: "cat pointing at chip",
    slots: { who: "characters/cat_point_left", prop: "props/chip", label: "半導体の時代" },
  },
  {
    marker: "グループで最大の上場企業が",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Division one: DS, the chip business.",
    viewerFocus: "teacher with chip",
    slots: { who: "characters/cat_teacher", prop: "props/chip", label: "DS＝半導体" },
  },
  {
    marker: "DSは3つに分かれます。",
    grammar: "ICON_TRIPLE", emotion: "neutral",
    purpose: "Memory, System LSI, Foundry.",
    viewerFocus: "three chip units",
    slots: { items: "メモリー|システムLSI|ファウンドリー", icons: "props/chip|props/computer_desk|worker" },
    beats: [
      { text: "システムLSIは", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "そしてファウンドリーは", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "2つ目の部門はサムスンディスプレイで",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Display and phones divisions.",
    viewerFocus: "display, phones",
    slots: { icons: "props/computer_desk|props/smartphone", items: "ディスプレイ|ギャラクシー", who: "characters/cat_point_left" },
    beats: [
      { text: "3つ目はMX", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "4つ目は映像ディスプレイと生活家電",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "TVs and appliances, plus Harman.",
    viewerFocus: "TVs, Harman",
    slots: { icons: "props/tv|props/speech_bubble", items: "テレビ・家電|ハーマン", carry: "yes" },
    beats: [
      { text: "テレビ、冷蔵庫、洗濯機です", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "音響のハーマンもあります", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "ここで面白いのは、売上が一番大きい部門が",
    grammar: "COMPARE", emotion: "curious",
    purpose: "Most revenue is not most profit.",
    viewerFocus: "revenue vs profit",
    slots: { left: "売上トップ", right: "利益トップ", leftAsset: "finance/revenue", rightAsset: "finance/profit" },
    beats: [
      { text: "利益も一番大きいとは限らない", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "2025年の第4四半期を見てみましょう",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "Company revenue in Q4 2025.",
    viewerFocus: "94兆ウォン",
    slots: { stat: "94兆ウォン", anchor: "finance/revenue", who: "characters/cat_talk", caption: "25年10〜12月" },
  },
  {
    marker: "売上が最も大きかったのは、",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Devices: top revenue, thin profit, then a loss.",
    viewerFocus: "売上首位 vs 利益1.3兆",
    slots: { left: "売上は首位", right: "利益1.3兆", leftAsset: "finance/revenue", rightAsset: "finance/loss" },
    beats: [
      { text: "ところが、家電やスマホなどの消費者向け部門全体の営業利益は", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "一方で半導体は、グループの利益のほとんど",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Chips bring almost all the profit.",
    viewerFocus: "happy cat with profit",
    slots: { who: "characters/cat_happy", prop: "finance/profit", label: "利益は半導体" },
  },
  {
    marker: "ここで意外な事実があります。",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "Chips lost billions in early 2023.",
    viewerFocus: "34億ドル赤字",
    slots: { stat: "34億ドル", anchor: "finance/trending_down", who: "characters/cat_sad", caption: "23年1〜3月 赤字" },
  },
  {
    marker: "グーグルやアマゾンのような会社は",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Subscription businesses are steady.",
    viewerFocus: "phone and calendar",
    slots: { who: "characters/cat_investor_phone", prop: "props/calendar", label: "毎月の課金" },
  },
  {
    marker: "サムスンは違います。巨大な工場で",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Mass production sold at market prices.",
    viewerFocus: "mass-produce, market price",
    slots: { icons: "worker|finance/exchange", items: "大量生産|市場価格", who: "characters/cat_worker" },
    beats: [
      { text: "需要と供給で決まる市場価格で売るんです", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "価格は、1つの四半期で2倍",
    grammar: "COMPARE", emotion: "urgent",
    purpose: "Commodity swings both ways.",
    viewerFocus: "2倍3倍 vs 原価割れ",
    slots: { left: "2倍、3倍", right: "原価割れ", leftAsset: "finance/trending_up", rightAsset: "finance/trending_down" },
    beats: [
      { text: "数か月で製造原価を割り込むこともあります", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── 訴訟 ─────────────────────────────────────────────────────────────
  {
    marker: "でも、本当にそれだけなのでしょうか",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "Just the market? Then the lawsuit.",
    viewerFocus: "cat with law book",
    slots: { who: "characters/cat_think", prop: "props/book", label: "2026年の訴訟" },
    beats: [
      { text: "2026年6月下旬", importance: 0.7, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_surprised" },
    ],
  },
  {
    marker: "3社が古いタイプのRAMの生産を減らし",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Alleged 700% price jump for older RAM.",
    viewerFocus: "700%?",
    slots: { stat: "700%？", anchor: "finance/trending_up", who: "characters/cat_surprised", caption: "旧型RAM価格" },
  },
  {
    marker: "3社側は、戦略を変えただけだと説明しています",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Their defense: a shift to HBM. No ruling yet.",
    viewerFocus: "business cat speaking",
    slots: { who: "characters/cat_business", prop: "props/speech_bubble", label: "戦略の転換" },
    beats: [
      { text: "裁判所は、価格操作があったかどうか", importance: 0.5, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_shrug" },
    ],
  },
  {
    marker: "正しいかどうかは別として",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Many small sellers can't move the price.",
    viewerFocus: "teacher with crowd icon",
    slots: { who: "characters/cat_teacher", prop: "people/company", label: "売り手が多数" },
  },
  {
    marker: "ところがDRAMは、非常に集中した市場です",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Three firms, 90 percent.",
    viewerFocus: "90%",
    slots: { stat: "90%", anchor: "people/company", who: "characters/cat_surprised", caption: "上位3社" },
  },
  {
    marker: "いずれにせよ、RAMの値上がりで",
    grammar: "STAT_REVEAL", emotion: "happy", heroVisual: true,
    purpose: "Q1 2026 profit already beats all of 2025.",
    viewerFocus: "57兆ウォン",
    slots: { stat: "57兆ウォン", anchor: "finance/profit", who: "characters/cat_happy", caption: "約390億ドル" },
  },
  {
    marker: "しかも、ブームはまだ終わっていません",
    grammar: "BUILD_UP", emotion: "urgent",
    purpose: "Orders for 2027 already; shortage fears.",
    viewerFocus: "orders, shortage",
    slots: { icons: "props/calendar|warning", items: "27年分の注文|品不足", who: "characters/cat_business" },
    beats: [
      { text: "品不足が続くことを恐れた顧客が", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },

  // ── ファウンドリー ───────────────────────────────────────────────────
  {
    marker: "メモリーは大成功です。",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Memory wins; Foundry is the weak spot.",
    viewerFocus: "memory vs foundry",
    slots: { left: "メモリー：勝ち", right: "受託：弱点", leftAsset: "props/trophy", rightAsset: "warning" },
    beats: [
      { text: "ただし、サムスンには弱点もあります", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "クアルコム、エヌビディア、テスラのような半導体の設計会社は",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "Samsung + TSMC hold the foundry market.",
    viewerFocus: "約80%",
    slots: { stat: "約80%", anchor: "people/company", who: "characters/cat_point_left", caption: "サムスン＋TSMC" },
  },
  {
    marker: "アパレル業界と、よく似ています",
    grammar: "CAUSE_EFFECT", emotion: "neutral",
    purpose: "Brands design, factories make — Samsung does it for chips.",
    viewerFocus: "design → factory",
    slots: { cause: "ブランドが設計", effect: "工場が製造", causeIcon: "props/brain", effectIcon: "worker" },
    beats: [
      { text: "ベトナムなどの工場が材料を仕入れ", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "ただ、TSMCとの差は大きいです",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "TSMC owns the most advanced chips.",
    viewerFocus: "70%超",
    slots: { stat: "70%超", anchor: "props/trophy", who: "characters/cat_sad", caption: "TSMC 5nm未満" },
  },
  {
    marker: "巨額の投資が必要な業界では",
    grammar: "SOLO", emotion: "sad",
    purpose: "Number two means losses.",
    viewerFocus: "2番手＝赤字",
    slots: { who: "characters/cat_debt_burden", keyword: "2番手＝赤字", prop: "finance/loss" },
  },
  {
    marker: "2025年の第2四半期、半導体部門全体の営業利益は",
    grammar: "COMPARE", emotion: "sad",
    purpose: "Actual chip profit vs expectations.",
    viewerFocus: "0.4兆 vs 2.7兆",
    slots: { left: "実績0.4兆", right: "予想2.7兆", leftAsset: "finance/loss", rightAsset: "finance/profit" },
    beats: [
      { text: "一部のアナリストが予想していた約2", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "このビジネスでは、工場を埋めるだけの顧客がいないまま投資を増やすほど",
    grammar: "DIAGRAM", emotion: "urgent",
    purpose: "Invest without customers → bigger losses.",
    viewerFocus: "invest → empty fabs → loss",
    slots: { items: "投資拡大|工場が空く|損失拡大", icons: "finance/investment|cross|finance/loss" },
    beats: [
      { text: "工場を埋めるだけの顧客がいないまま投資を増やすほど", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "損失が膨らみます", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "それでも、1つチャンスがあります",
    grammar: "CHAR_PROP", emotion: "hopeful",
    purpose: "Big tech wants a second supplier.",
    viewerFocus: "thinking cat with clover",
    slots: { who: "characters/cat_think", prop: "props/clover", label: "2社目の供給元" },
  },
  {
    marker: "TSMCは台湾にあります。",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "Taiwan tensions.",
    viewerFocus: "worried cat, warning",
    slots: { who: "characters/cat_think", prop: "warning", label: "台湾" },
  },
  {
    marker: "これまでTSMCとだけ取引してきた会社が",
    grammar: "TABLEAU", emotion: "hopeful",
    purpose: "Samsung as backup — a long climb.",
    viewerFocus: "cat on the mountain path",
    slots: { stage: "assets/scenes/mountain.svg", who: "characters/cat_worker", anchorA: "stand", caption: "長い道のり" },
  },

  // ── スマホと工場 ─────────────────────────────────────────────────────
  {
    marker: "では、多くの人が使っているスマホやタブレット",
    grammar: "STAT_REVEAL", emotion: "concern",
    purpose: "Thin phone margin.",
    viewerFocus: "約7%",
    slots: { stat: "約7%", anchor: "finance/profit", who: "characters/cat_investor_phone", caption: "スマホ利益率" },
  },
  {
    marker: "激しい競争の結果です。",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Stuck in the middle: not cheapest, not priciest.",
    viewerFocus: "cheap vs premium",
    slots: { left: "最安ではない", right: "高級でもない", leftAsset: "finance/wallet", rightAsset: "props/trophy" },
    beats: [
      { text: "アップルほど高級でもありません", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "サムスンとアップルの本当の違いは",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "How they make things; alike on the surface.",
    viewerFocus: "cat with worker icon",
    slots: { who: "characters/cat_think", prop: "worker", label: "作り方の違い" },
    beats: [
      { text: "表面上は似ています", importance: 0.5, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_talk" },
    ],
  },
  {
    marker: "しかし、アップルは組み立てのほぼ100",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Apple outsources; Samsung owns factories.",
    viewerFocus: "outsource vs own",
    slots: { left: "アップル：外注", right: "サムスン：自社", leftAsset: "people/company", rightAsset: "worker" },
    beats: [
      { text: "サムスンは、ベトナムなどで", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "2025年末までに、サムスンがベトナムに投資した額は",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "Investment in Vietnam.",
    viewerFocus: "240億ドル",
    slots: { stat: "240億ドル", anchor: "finance/investment", who: "characters/cat_business", caption: "ベトナム投資" },
  },
  {
    marker: "2025年、ベトナムのサムスン各社の売上は",
    grammar: "BUILD_UP", emotion: "surprise",
    purpose: "Revenue in Vietnam vs its GDP.",
    viewerFocus: "620億ドル, GDPの12%",
    slots: { icons: "finance/revenue|finance/bank", items: "売上620億ドル|GDPの12%", who: "characters/cat_happy" },
    beats: [
      { text: "GDPの約12%", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "この違いは、貸借対照表にも表れます",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "Fixed assets share.",
    viewerFocus: "30%",
    slots: { stat: "30%", anchor: "worker", who: "characters/cat_teacher", caption: "固定資産" },
  },
  {
    marker: "純粋な製造業としては、",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Steelmaker ~half vs Apple 13%.",
    viewerFocus: "steel vs Apple",
    slots: { left: "製鉄 約50%", right: "アップル13%", leftAsset: "worker", rightAsset: "people/company" },
    beats: [
      { text: "一方、組み立てをすべて外注するアップルは", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "とはいえサムスンも、2019年から",
    grammar: "CAUSE_EFFECT", emotion: "neutral",
    purpose: "Cheap phones handed to Chinese ODMs.",
    viewerFocus: "cheap phones → China",
    slots: { cause: "低価格スマホ", effect: "中国で製造", causeIcon: "finance/wallet", effectIcon: "worker" },
    beats: [
      { text: "ODMと呼ばれる方式で", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "2024年には、サムスンのスマホの5分の1から4分の1ほどが",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "Share of phones made by ODMs.",
    viewerFocus: "20〜25%",
    slots: { stat: "20〜25%", anchor: "props/smartphone", who: "characters/cat_think", caption: "ギャラクシーA" },
  },
  {
    marker: "これは、示唆に富むポイントです",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "Samsung adopting Apple's cost logic.",
    viewerFocus: "thinking cat with budget",
    slots: { who: "characters/cat_think", prop: "finance/budget", label: "アップル流" },
  },

  // ── ライバルに売る ───────────────────────────────────────────────────
  {
    marker: "では、アップルはサムスンから",
    grammar: "VISUAL_METAPHOR", emotion: "sarcastic",
    purpose: "Apple doesn't learn — it buys.",
    viewerFocus: "learn vs buy",
    slots: { setup: "学ぶ？", payoff: "買うだけ", leftAsset: "props/book", rightAsset: "finance/wallet" },
    beats: [
      { text: "買っているんです", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "サムスンディスプレイは、有機ELパネルで世界トップのメーカーです",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "OLED leader that supplies the iPhone.",
    viewerFocus: "leader vs supplier",
    slots: { left: "有機EL首位", right: "iPhoneに供給", leftAsset: "props/trophy", rightAsset: "props/smartphone" },
    beats: [
      { text: "そして長年、iPhoneの主要な画面の供給元でもあります", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "ここで、ずっと気になっていることがあります",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "What if Samsung sold Apple worse screens?",
    viewerFocus: "thinking cat at the café",
    slots: { stage: "assets/scenes/cafe.svg", who: "characters/cat_think", anchorA: "counter_left", prop: "props/thought_bubble", propPlacement: "right", caption: "質の悪い画面？" },
  },
  {
    marker: "サムスンのディスプレイ販売は約7",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "Would Galaxy gains cover lost Apple orders? Ask the viewer.",
    viewerFocus: "7.5兆ウォン",
    slots: { who: "characters/cat_shrug", prop: "finance/money", label: "7.5兆ウォン？" },
    beats: [
      { text: "皆さんは、どう思いますか", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_think" },
    ],
  },
  {
    marker: "いずれにせよ、電子機器の部品をほぼすべて自社で作れるサムスンは",
    grammar: "COMPARE", emotion: "happy",
    purpose: "Earns from both ends.",
    viewerFocus: "own products vs parts to rivals",
    slots: { left: "自社製品", right: "ライバルに部品", leftAsset: "props/smartphone", rightAsset: "finance/exchange" },
    beats: [
      { text: "ライバルに部品を売っても", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "音響のハーマンは規模が小さいので",
    grammar: "SOLO", emotion: "neutral",
    purpose: "Skip Harman.",
    viewerFocus: "ハーマンは割愛",
    slots: { who: "characters/cat_shrug", keyword: "ハーマンは割愛", prop: "props/speech_bubble" },
  },

  // ── 韓国のサムスン ───────────────────────────────────────────────────
  {
    marker: "では、本国の韓国で、",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Half of Korea's 2024 growth.",
    viewerFocus: "半分",
    slots: { stat: "半分", anchor: "finance/trending_up", who: "characters/cat_surprised", caption: "24年の経済成長" },
  },
  {
    marker: "その重みは、韓国の暮らしの隅々にまで及んでいます",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Phones, insurance: Samsung in daily life.",
    viewerFocus: "cat with phone at the store",
    slots: { stage: "assets/scenes/supermarket.svg", who: "characters/cat_investor_phone", anchorA: "counter", caption: "サムスン生命" },
  },
  {
    marker: "フェリーに乗れば、その船はサムスンが造ったものかもしれません",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Ferries, amusement parks.",
    viewerFocus: "cat in the park",
    slots: { stage: "assets/scenes/park.svg", who: "characters/cat_happy", anchorA: "stand", prop: "props/ship", propPlacement: "right", caption: "船も遊園地も" },
  },
  {
    marker: "90年近くにわたって、",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Almost 90 years across key industries.",
    viewerFocus: "four industries",
    slots: { icons: "worker|props/ship|finance/bank|props/chip", items: "建設|造船|金融|半導体", who: "characters/cat_point_left" },
    beats: [
      { text: "造船", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "金融、そしてもちろん", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "電子と半導体まで", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "そこから生まれたのが、",
    grammar: "SOLO", emotion: "happy",
    purpose: "The Samsung man dream.",
    viewerFocus: "サムスンマン",
    slots: { who: "characters/cat_business", keyword: "サムスンマン", prop: "props/trophy" },
  },
  {
    marker: "韓国の若者、そして特にその親にとって",
    grammar: "TABLEAU", emotion: "hopeful",
    purpose: "Parents' dream; 200,000+ applicants.",
    viewerFocus: "parents at the dinner table",
    slots: { stage: "assets/scenes/dinner_table.svg", who: "characters/cat_dad", anchorA: "seat_left", seatB: "mom", anchorB: "seat_right", caption: "毎年20万人超" },
  },
  {
    marker: "入れなかった人は、暗黙の職業ランキングを1段下がります",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "The unspoken career ladder.",
    viewerFocus: "Samsung → Hyundai, LG",
    slots: { icons: "props/trophy|company", items: "サムスン|ヒョンデ・LG", who: "characters/cat_worker" },
    beats: [
      { text: "次は、ヒョンデやLGといった", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "その下が中小企業です。",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Small firms seen as failure.",
    viewerFocus: "sad cat in the bedroom",
    slots: { stage: "assets/scenes/bedroom.svg", who: "characters/cat_sad", anchorA: "bed", caption: "失敗と見られる" },
  },

  // ── 法を超える力 ─────────────────────────────────────────────────────
  {
    marker: "そして、法を超えたチェボルの力は",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "A feature of the whole system.",
    viewerFocus: "business cat with law book",
    slots: { who: "characters/cat_business", prop: "props/book", label: "法を超える？" },
  },
  {
    marker: "2014年、大韓航空の副社長チョ",
    grammar: "TABLEAU", emotion: "sarcastic",
    purpose: "Nut rage.",
    viewerFocus: "panicked executive at the airport",
    slots: { stage: "assets/scenes/airport.svg", who: "characters/cat_investor_panic", anchorA: "stand", caption: "ナッツ事件" },
  },
  {
    marker: "離陸直前の飛行機を搭乗ゲートへ引き返させ",
    grammar: "CHAR_PROP", emotion: "surprise",
    purpose: "Plane turned back to the gate.",
    viewerFocus: "surprised cat, cross",
    slots: { who: "characters/cat_surprised", prop: "cross", label: "ゲートへ引き返し" },
  },
  {
    marker: "世論は、激しく反発しました。",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Public fury at chaebol privilege.",
    viewerFocus: "surprised cat on the street",
    slots: { stage: "assets/scenes/street.svg", who: "characters/cat_surprised", anchorA: "sidewalk", prop: "warning", propPlacement: "right", caption: "世論の怒り" },
  },
  {
    marker: "最も重い罪では、最大で懲役10年の可能性がありました",
    grammar: "COMPARE", emotion: "sarcastic",
    purpose: "Max sentence vs time served.",
    viewerFocus: "10年 vs 5か月",
    slots: { left: "最大懲役10年", right: "約5か月で釈放", leftAsset: "props/hourglass", rightAsset: "props/calendar" },
    beats: [
      { text: "判決は懲役1年", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "さらに深刻だったのが、",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "Sewol: 476 aboard, more than 300 dead.",
    viewerFocus: "300人超",
    slots: { stat: "300人超", anchor: "props/ship", who: "characters/cat_sad", caption: "セウォル号" },
  },
  {
    marker: "過積載は、運航会社を所有する一族が",
    grammar: "CAUSE_EFFECT", emotion: "sad",
    purpose: "Profit first, bribed inspections.",
    viewerFocus: "profit → bribes",
    slots: { cause: "利益優先", effect: "賄賂で見逃し", causeIcon: "finance/profit", effectIcon: "finance/money" },
    beats: [
      { text: "その後の調査で", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "どちらも、サムスンの話ではありません",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "It's the system, not one person.",
    viewerFocus: "teacher with warning",
    slots: { who: "characters/cat_teacher", prop: "warning", label: "仕組みの問題" },
  },
  {
    marker: "2017年、サムスンの副会長イ",
    grammar: "TABLEAU", emotion: "sarcastic",
    purpose: "Five years, halved and suspended.",
    viewerFocus: "executive in court",
    slots: { stage: "assets/scenes/courtroom.svg", who: "characters/cat_business", anchorA: "stand", caption: "懲役5年→半減" },
    beats: [
      { text: "ところがわずか1年後", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_sunglasses" },
    ],
  },
  {
    marker: "チェボルの抑え込みを強く訴えたムン",
    grammar: "CHAR_PROP", emotion: "sad",
    purpose: "Moon turns to the chaebol in the 2018 slowdown.",
    viewerFocus: "shrugging cat, trend down",
    slots: { who: "characters/cat_shrug", prop: "finance/trending_down", label: "2018年の減速" },
  },
  {
    marker: "特に、戦後の貧困から国を救ったサムスンの姿を知らない若い世代では",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Young people are angrier.",
    viewerFocus: "sad young cat on the platform",
    slots: { stage: "assets/scenes/subway_platform.svg", who: "characters/cat_sad", anchorA: "stand", caption: "若者の怒り" },
  },
  {
    marker: "それでも多くの韓国人は",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "70% backed a pardon.",
    viewerFocus: "70%",
    slots: { stat: "70%", anchor: "success", who: "characters/cat_surprised", caption: "恩赦支持 2022年" },
  },
  {
    marker: "チェボルのトップが罪を犯して逃れる姿は",
    grammar: "VISUAL_METAPHOR", emotion: "neutral",
    purpose: "Hate the crime, but Samsung = Korea.",
    viewerFocus: "crime vs stability",
    slots: { setup: "罪は見たくない", payoff: "サムスン＝韓国", leftAsset: "cross", rightAsset: "success" },
    beats: [
      { text: "それでも、サムスンが元気なら韓国も元気だと", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "この循環を断ち切ろうとした大統領は",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Park and Moon both tried.",
    viewerFocus: "Park vs Moon",
    slots: { left: "パク・クネ", right: "ムン・ジェイン", leftAsset: "cross", rightAsset: "cross" },
    beats: [
      { text: "彼女が失脚したスキャンダルの後に就任した、ムン", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "それでも、イ・ビョンチョルがテグで干し魚の店を開いてから",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Nearly a century on, the system is intact.",
    viewerFocus: "founder with hourglass",
    slots: { who: "characters/cat_business", prop: "props/hourglass", label: "今も変わらず" },
  },
  {
    marker: "サムスンは、ただの韓国企業ではありません",
    grammar: "DIAGRAM", emotion: "concern",
    purpose: "Government, courts, public follow one rule.",
    viewerFocus: "three institutions",
    slots: { items: "政府|裁判所|世論", icons: "finance/bank|props/book|people/company" },
    beats: [
      { text: "裁判所も、", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "世論も、", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },

  // ── 財務 ─────────────────────────────────────────────────────────────
  {
    marker: "では、サムスンの財務に",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "Any red flags? Look at the debt.",
    viewerFocus: "cat with debt icon",
    slots: { who: "characters/cat_think", prop: "finance/debt", label: "借金を見る" },
  },
  {
    marker: "2026年半ばの時点で、",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Debt-to-equity 0.04.",
    viewerFocus: "0.04",
    slots: { stat: "0.04", anchor: "finance/debt", who: "characters/cat_surprised", caption: "負債資本比率" },
  },
  {
    marker: "短期負債は約97億5000万ドル",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "The balance sheet numbers.",
    viewerFocus: "debt card",
    slots: { title: "2026年半ば", body: "負債 約146億ドル · 資本 3690億ドル" },
  },
  {
    marker: "過去10年の中央値は約0",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "Samsung vs the hardware industry.",
    viewerFocus: "0.06 vs 0.28",
    slots: { left: "サムスン 0.06", right: "業界 0.28", leftAsset: "finance/savings", rightAsset: "finance/debt" },
    beats: [
      { text: "世界のハードウェア企業の中央値は約0", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "インテルやマイクロンのような大手半導体メーカーは",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Rivals borrow; Samsung pays cash.",
    viewerFocus: "borrow vs cash",
    slots: { left: "他社：借金", right: "サムスン：現金", leftAsset: "finance/loan", rightAsset: "finance/savings" },
    beats: [
      { text: "サムスンは、銀行融資や社債ではなく", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "1997年の危機を、覚えているでしょうか",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "Callback: 519% in 1997.",
    viewerFocus: "519%",
    slots: { stat: "519%", anchor: "finance/debt", who: "characters/cat_debt_burden", caption: "97年の負債比率" },
  },
  {
    marker: "IMFの支援を受ける条件として",
    grammar: "VISUAL_METAPHOR", emotion: "neutral",
    purpose: "Forced down to 200% in two years.",
    viewerFocus: "519% → 200%",
    slots: { setup: "519%", payoff: "200%", leftAsset: "finance/trending_up", rightAsset: "finance/trending_down" },
    beats: [
      { text: "この比率を2年以内に200%まで下げさせました", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "外から押しつけられたこの規律は",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Discipline became culture.",
    viewerFocus: "teacher with book",
    slots: { who: "characters/cat_teacher", prop: "props/book", label: "規律が文化に" },
  },
  {
    marker: "だからこそサムスンは、",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Survived the slump without a fire sale.",
    viewerFocus: "cool cat, strong arm",
    slots: { who: "characters/cat_sunglasses", prop: "props/muscle_arm", label: "投げ売りなし" },
  },
  {
    marker: "そしてサイクルが反転したとき",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "One of the biggest winners.",
    viewerFocus: "cat in the stadium with trophy",
    slots: { stage: "assets/scenes/stadium.svg", who: "characters/cat_happy", anchorA: "stand", prop: "props/trophy", propPlacement: "right", caption: "最大の勝者" },
  },
  {
    marker: "1938年の干し魚の店から",
    grammar: "VISUAL_METAPHOR", emotion: "happy",
    purpose: "Close the loop: dried fish to AI chips.",
    viewerFocus: "fish shop → chip",
    slots: { setup: "干し魚 1938年", payoff: "AIチップ", leftAsset: "props/fish", rightAsset: "props/chip" },
    beats: [
      { text: "AIサーバーの中の小さな半導体まで", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
];
