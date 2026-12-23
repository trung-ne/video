// Lean — 「いまフランスで何が起きているのか」Japanese version.
// Translated from video-018-france-unrest/en (approved storyboard, same scene plan: 93 lines → 93 scenes);
// script: /translate-script from the Vietnamese transcript (translation-notes.ja.md).
// Voice: Kokoro jf_nezumi at 1.15x (defaults of the ja/ folder).
// Markers/beat texts are whole 、。-delimited chunks of script.txt (the tokenizer splits on punctuation).
// Look: VISUAL_STYLE "icon", each stage used once, hook image (phone/game) returns at the end.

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
  // ── 冒頭 ─────────────────────────────────────────────────────────────
  {
    marker: "2026年10月のある土曜日、",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Hook: over half a million marchers in one day.",
    viewerFocus: "50万人超",
    slots: { stat: "50万人超", anchor: "people/company", who: "characters/cat_surprised", caption: "全国でデモ" },
  },
  {
    marker: "ところがネット上では、",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Online it looked like a game: the cat scrolls the viral clips.",
    viewerFocus: "cat with phone",
    slots: { who: "characters/cat_investor_phone", prop: "props/speech_bubble", label: "ゲーム？" },
    beats: [
      { text: "まるでGTAにパリのマップを追加するMODを入れたかのようだったんです", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_sunglasses" },
    ],
  },
  {
    marker: "別の動画では、街が燃えているすぐそばで、",
    grammar: "TABLEAU", emotion: "sarcastic",
    purpose: "The couple calmly drinking coffee while the city burns.",
    viewerFocus: "two cats at the café",
    slots: { stage: "assets/scenes/cafe.svg", who: "characters/cat_sunglasses", anchorA: "counter_left", seatB: "partner", anchorB: "counter_right", caption: "一番くつろぐ週末" },
  },
  {
    marker: "ミームは笑えますが、",
    grammar: "VISUAL_METAPHOR", emotion: "concern",
    purpose: "Turn from the memes to the real damage.",
    viewerFocus: "memes vs reality",
    slots: { setup: "ミームは笑える", payoff: "現実は笑えない", leftAsset: "props/speech_bubble", rightAsset: "warning" },
    beats: [
      { text: "現実は笑えません", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "解説ネコです。今回は、",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Channel ident in the library.",
    viewerFocus: "host with the book",
    slots: { stage: "assets/scenes/library.svg", who: "host", anchorA: "table", prop: "props/book", propPlacement: "right" },
  },

  // ── 10月17日 ─────────────────────────────────────────────────────────
  {
    marker: "怒りの始まりは数週間前、",
    grammar: "CAUSE_EFFECT", emotion: "concern",
    purpose: "From suburban schools to the streets.",
    viewerFocus: "schools → streets",
    slots: { cause: "郊外の高校", effect: "10月17日、街へ", causeIcon: "props/school", effectIcon: "people/company" },
    beats: [
      { text: "その怒りが街にあふれ出しました", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "労働組合、学生団体、",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Who marched, one group per phrase.",
    viewerFocus: "unions, students, farmers, taxis",
    slots: { icons: "worker|props/book|props/clover|people/person", items: "労働組合|学生|農業団体|タクシー", who: "characters/cat_talk" },
    beats: [
      { text: "学生団体", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "一部の農業団体", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "タクシー運転手たちが一緒になって", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "このデモは、フランスの法律どおり事前に届け出されたもので、",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "A legal, declared march.",
    viewerFocus: "French law card",
    slots: { title: "フランスの法律", body: "デモは事前に届け出 · 警察がルートを警備" },
  },
  {
    marker: "当局の集計では、全国で約55万人が参加しました。",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "Official count vs peak estimate.",
    viewerFocus: "55万 vs 80万",
    slots: { left: "当局：約55万人", right: "ピーク：80万人", leftAsset: "people/company", rightAsset: "finance/chart_up" },
    beats: [
      { text: "ピーク時には80万人近くに達したという集計もあります", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "当局はいつもどおりの警備計画を立てていました。",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Routine plan: closing metro stations.",
    viewerFocus: "police on the metro platform",
    slots: { stage: "assets/scenes/subway_platform.svg", who: "police", anchorA: "stand", caption: "地下鉄25駅閉鎖" },
  },
  {
    marker: "午前中のデモは平和的でした。",
    grammar: "BUILD_UP", emotion: "urgent",
    purpose: "Calm morning, then masked groups and Marseille.",
    viewerFocus: "calm → masks → looting → city hall",
    slots: { icons: "props/hourglass|warning|finance/loss|finance/bank", items: "平和な午前|覆面集団|店が略奪|市庁舎", who: "characters/cat_surprised" },
    beats: [
      { text: "しかし正午ごろから", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
      { text: "マルセイユでは店が略奪され", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "市庁舎にまで侵入されました", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "リヨンでは、暴徒が観光案内所を襲い、",
    grammar: "SOLO", emotion: "surprise",
    purpose: "Lyon tourist office set on fire.",
    viewerFocus: "リヨン",
    slots: { who: "characters/cat_surprised", keyword: "リヨン", prop: "props/fire" },
  },
  {
    marker: "夕方になると、デモはいくつもの大都市の中心部に広がる暴動に変わっていました。",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Night falls on rioting cities.",
    viewerFocus: "cat on the rooftop at night",
    slots: { stage: "assets/scenes/rooftop_night.svg", who: "characters/cat_sad", anchorA: "stand", prop: "warning", propPlacement: "right", caption: "暴動が拡大" },
  },
  {
    marker: "一番ひどかったのは、高級ブランド店への襲撃です。",
    grammar: "TABLEAU", emotion: "sarcastic",
    purpose: "Looting luxury stores and calling it justice.",
    viewerFocus: "panicked shop counter",
    slots: { stage: "assets/scenes/shop_counter.svg", who: "characters/cat_investor_panic", anchorA: "counter_left", prop: "finance/money", propPlacement: "right", caption: "高級店を略奪" },
  },
  {
    marker: "暴力の中心はパリでした。",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Paris street clashes.",
    viewerFocus: "police on a Paris street",
    slots: { stage: "assets/scenes/street.svg", who: "characters/cat_riot_police", anchorA: "sidewalk", prop: "warning", propPlacement: "right", caption: "パリ北駅周辺" },
  },

  // ── リモージュ ───────────────────────────────────────────────────────
  {
    marker: "しかし最大の衝撃は、",
    grammar: "STAT_REVEAL", emotion: "sad", heroVisual: true,
    purpose: "The 143-year-old city hall burns.",
    viewerFocus: "築143年",
    slots: { stat: "築143年", anchor: "props/fire", who: "characters/cat_sad", caption: "リモージュ市庁舎" },
  },
  {
    marker: "この崩落の映像が、",
    grammar: "CHAR_PROP", emotion: "sad",
    purpose: "The clock tower collapse as the image of the day.",
    viewerFocus: "falling tower",
    slots: { who: "characters/cat_sad", prop: "finance/trending_down", label: "時計塔が崩落" },
  },
  {
    marker: "警察にできたのは、",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "What police could do: push back, tear gas, split crowds.",
    viewerFocus: "police cat",
    slots: { who: "characters/cat_riot_police", prop: "props/thought_bubble", label: "催涙ガス" },
  },

  // ── 政府の対応 ───────────────────────────────────────────────────────
  {
    marker: "政府は全国規模の非常事態宣言を出さず、",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "No emergency; official marches continue.",
    viewerFocus: "no emergency vs marches go on",
    slots: { left: "非常事態なし", right: "行進は継続", leftAsset: "cross", rightAsset: "people/company" },
    beats: [
      { text: "公式の行進は続けさせながら", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "そのため警察の人員は手薄になり、",
    grammar: "CAUSE_EFFECT", emotion: "concern",
    purpose: "Thin police → Sunday clashes continue.",
    viewerFocus: "stretched police → clashes",
    slots: { cause: "警察が手薄に", effect: "衝突が続く", causeIcon: "people/person", effectIcon: "warning" },
    beats: [
      { text: "日曜日には暴動は小さくなったものの", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "普通の市民はがれきの横を通って日常を送り、",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Sunday: ordinary life next to the wreckage.",
    viewerFocus: "cat in the park",
    slots: { stage: "assets/scenes/park.svg", who: "characters/cat_shrug", anchorA: "stand", prop: "finance/loss", propPlacement: "right", caption: "がれきの横の日常" },
  },
  {
    marker: "私が見た中で一番ひどかったのは、",
    grammar: "CHAR_PROP", emotion: "sad",
    purpose: "A young woman begs the looters to stop.",
    viewerFocus: "woman pleading",
    slots: { who: "characters/cat_mom", prop: "props/speech_bubble", label: "やめて！" },
    beats: [
      { text: "グループの一人が彼女を引き離しましたが", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_surprised" },
    ],
  },
  {
    marker: "暴動がようやく収まったのは月曜日の夜でした。",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "Curfews end the rioting.",
    viewerFocus: "curfew card",
    slots: { title: "夜間外出禁止令", body: "パリ · リヨン · リール など" },
  },
  {
    marker: "地方当局には、",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Bans on unauthorized gatherings, faster prosecutions.",
    viewerFocus: "official with a cross",
    slots: { who: "characters/cat_business", prop: "cross", label: "無許可集会禁止" },
  },
  {
    marker: "政府は予測と準備が足りなかったことを認めました。",
    grammar: "DIALOGUE_QA", emotion: "sad",
    purpose: "The minister offers to resign; Macron refuses.",
    viewerFocus: "minister and president",
    slots: { asker: "minister", answerer: "president", askerText: "辞任します。", answererText: "認めない。", stage: "assets/scenes/boardroom.svg", anchorA: "seat_left", anchorB: "seat_right" },
    beats: [
      { text: "マクロン大統領はこれを認めませんでした", importance: 0.7, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },

  // ── 被害 ─────────────────────────────────────────────────────────────
  {
    marker: "この動画をまとめた時点で、",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Injured police, one death.",
    viewerFocus: "police cat in hospital",
    slots: { stage: "assets/scenes/hospital.svg", who: "police", anchorA: "bed", caption: "警官負傷 約1000人" },
  },
  {
    marker: "全国で約2400人が逮捕されました。",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Arrest count; Paris record.",
    viewerFocus: "2400人",
    slots: { stat: "2400人", anchor: "people/person", who: "characters/cat_police", caption: "逮捕 · パリ855人" },
  },
  {
    marker: "フランス全土で3000を超える店が壊されたり、",
    grammar: "PHOTO_EVIDENCE", emotion: "sad", photoTreatment: "full_bleed",
    purpose: "Emptied shelves: the cost to shops.",
    viewerFocus: "empty shelves",
    slots: { photo: "backgrounds/evidence-retail-pexels-4437148.jpg", caption: "3000店超 · 11億ユーロ" },
  },
  {
    marker: "特に大きな打撃を受けたのが、",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Carrefour: 50 stores hit, profit cut.",
    viewerFocus: "manager at the supermarket",
    slots: { stage: "assets/scenes/supermarket.svg", who: "politician", anchorA: "counter", prop: "finance/loss", propPlacement: "right", caption: "カルフール50店" },
  },
  {
    marker: "しかも、これで終わりではありません。",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "More marches already being planned.",
    viewerFocus: "worker with calendar",
    slots: { who: "characters/cat_worker", prop: "props/calendar", label: "次は11月" },
  },

  // ── 発端：学校 ───────────────────────────────────────────────────────
  {
    marker: "では、そもそもの始まりはどこだったのでしょうか。",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "Rewind to September.",
    viewerFocus: "where did it start",
    slots: { q: "始まりはどこ？", a: "9月初め", who: "characters/cat_think" },
    beats: [
      { text: "1か月以上さかのぼって", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "フランスの主な教員組合が調査結果を発表しました。",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Over half of schools short of teachers.",
    viewerFocus: "半分以上",
    slots: { stat: "半分以上", anchor: "props/school", who: "characters/cat_teacher", caption: "教員が不足" },
  },
  {
    marker: "これが波の始まりでした。",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "The strike at Saint-Exupéry high school.",
    viewerFocus: "teacher at the board",
    slots: { stage: "assets/scenes/classroom.svg", who: "teacher", anchorA: "board", prop: "warning", propPlacement: "right", caption: "9月17日スト" },
  },
  {
    marker: "この学校には生徒が約1500人いますが、",
    grammar: "BUILD_UP", emotion: "sad",
    purpose: "What the school was missing.",
    viewerFocus: "1500 students, 13 short, no nurse, no deputy",
    slots: { icons: "people/company|people/person|cross|cross", items: "生徒1500人|13人不足|養護教諭なし|副校長なし", who: "characters/cat_child_school" },
    beats: [
      { text: "新学期を教職員13人が足りない状態で迎えました", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
      { text: "養護教諭もおらず", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "副校長さえいなかったんです", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "ほかの学校では、1年生と2年生、",
    grammar: "BUILD_UP", emotion: "sad",
    purpose: "Merged classes and broken schools.",
    viewerFocus: "merged classes, no desks, power cuts, no teacher",
    slots: { icons: "plus|cross|warning|people/person", items: "クラス統合|机がない|停電|先生がいない" },
    beats: [
      { text: "机や椅子が足りない", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "停電する", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "教える人もいないと訴えました", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "こうした問題は、低所得の家庭や移民の家庭が多い地域に集中しています。",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Poor areas suffer, rich areas don't.",
    viewerFocus: "poor vs rich schools",
    slots: { left: "貧しい地域：不足", right: "裕福な地域：平常", leftAsset: "finance/wallet", rightAsset: "finance/money" },
    beats: [
      { text: "裕福な地域の学校は", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "貧しい家の子はゴキブリやネズミの出る学校に通い、",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Cockroaches and rats vs business as usual.",
    viewerFocus: "school kid, then rich kid",
    slots: { who: "characters/cat_child_school", prop: "cross", label: "ネズミとゴキブリ" },
    beats: [
      { text: "裕福な家の子は何事もなく過ごしている", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_sunglasses" },
    ],
  },
  {
    marker: "大学入試にも問題があります。",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Parcoursup, the national platform.",
    viewerFocus: "student on computer",
    slots: { who: "characters/cat_child_girl", prop: "props/computer_desk", label: "パルクールシュップ" },
  },
  {
    marker: "今年の出願者は約100万人でしたが、",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "126,000 left without a place.",
    viewerFocus: "12.6万人",
    slots: { stat: "12.6万人", anchor: "cross", who: "characters/cat_sad", caption: "行き先が未定" },
  },

  // ── 運動の拡大 ───────────────────────────────────────────────────────
  {
    marker: "9月末には、運動はさらに広がりました。",
    grammar: "EVIDENCE", emotion: "concern",
    purpose: "180+ schools disrupted.",
    viewerFocus: "Sept 29 card",
    slots: { title: "9月29日ごろ", body: "全国で少なくとも180校の授業に支障" },
  },
  {
    marker: "高校生の組合は学校の封鎖を広げるよう呼びかけ、",
    grammar: "ICON_TRIPLE", emotion: "urgent",
    purpose: "Blockades, then teachers' demands.",
    viewerFocus: "blockades, conditions, money",
    slots: { items: "学校封鎖|労働条件|教育予算", icons: "cross|worker|finance/money" },
    beats: [
      { text: "教員組合も", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "労働条件の改善と教育予算の拡大を求めて加わりました", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "そこへ、以前からある運動も合流します。",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "The yellow vests return.",
    viewerFocus: "worker with a yellow vest",
    slots: { who: "characters/cat_worker", prop: "props/yellow_vest", label: "黄色いベスト" },
  },
  {
    marker: "2025年に、SNSを使ってストライキや封鎖を呼びかけて話題になった",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Block Everything, organized on social media.",
    viewerFocus: "phone, speech bubble",
    slots: { who: "characters/cat_investor_phone", prop: "props/speech_bubble", label: "すべてを封鎖せよ" },
  },
  {
    marker: "最も危険だったのが、ブラック・ブロックです。",
    grammar: "SOLO", emotion: "urgent",
    purpose: "The black bloc.",
    viewerFocus: "ブラック・ブロック",
    slots: { who: "characters/cat_surprised", keyword: "ブラック・ブロック", prop: "warning" },
  },
  {
    marker: "10月17日の暴動をエスカレートさせたのも彼らでした。",
    grammar: "CAUSE_EFFECT", emotion: "urgent",
    purpose: "Black bloc → escalation.",
    viewerFocus: "black bloc → riots escalate",
    slots: { cause: "ブラック・ブロック", effect: "暴動が激化", causeIcon: "people/person", effectIcon: "finance/trending_up" },
    beats: [
      { text: "瓶や石", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "だからこそ、このデモはここまで大きく、",
    grammar: "ICON_TRIPLE", emotion: "concern",
    purpose: "Three motives: demands, profit, chaos.",
    viewerFocus: "demands, profit, chaos",
    slots: { items: "要求|得をする|混乱", icons: "props/speech_bubble|finance/money|props/fire" },
    beats: [
      { text: "得をしようとした人もいて", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "ただすべてが燃えればいいと思っていた人もいたんです", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },

  // ── 根本の原因 ───────────────────────────────────────────────────────
  {
    marker: "教育はきっかけにすぎず、",
    grammar: "VISUAL_METAPHOR", emotion: "curious",
    purpose: "Education as the trigger; the anger overflows.",
    viewerFocus: "trigger vs overflow",
    slots: { setup: "きっかけ：学校", payoff: "不満があふれる", leftAsset: "props/school", rightAsset: "finance/trending_up" },
    beats: [
      { text: "フランス社会にたまっていた不満がついにあふれ出しただけだ", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "1つ目は、生活費の高騰です。",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "Cause one: cost of living.",
    viewerFocus: "costs up, wages lag",
    slots: { icons: "finance/expense|finance/inflation|finance/wallet", items: "生活費|食料・光熱|給料停滞", who: "characters/cat_worker" },
    beats: [
      { text: "エネルギーや食料の値段は上がり続けているのに", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "給料が必ずしも追いついていません", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "フランス国立統計経済研究所によると、",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "Inflation 3.1%, energy 21.3%.",
    viewerFocus: "+3.1% vs +21.3%",
    slots: { left: "物価 +3.1%", right: "エネルギー +21.3%", leftAsset: "finance/inflation", rightAsset: "finance/trending_up" },
    beats: [
      { text: "エネルギー価格だけを見ると", importance: 0.7, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "こうした負担を一番強く感じるのは、所得の低い人たちです。",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "9.8 million below the poverty line.",
    viewerFocus: "980万人",
    slots: { stat: "980万人", anchor: "people/person", who: "characters/cat_sad", caption: "貧困ライン以下" },
  },
  {
    marker: "2つ目は、格差です。",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Top fifth vs bottom fifth.",
    viewerFocus: "38.8% vs 8.4%",
    slots: { left: "上位20%：38.8%", right: "下位20%：8.4%", leftAsset: "finance/wallet", rightAsset: "finance/money" },
    beats: [
      { text: "下位20%", importance: 0.7, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "お金だけの話ではありません。",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "A family that can't get ahead.",
    viewerFocus: "burdened family at the table",
    slots: { stage: "assets/scenes/dinner_table.svg", who: "characters/cat_debt_burden", anchorA: "seat_left", seatB: "mom", anchorB: "seat_right", caption: "頑張っても報われない" },
  },
  {
    marker: "3つ目は、政府への不信感です。",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "Cause three: fuel tax, pensions, mass protests.",
    viewerFocus: "2018, 2023, protests",
    slots: { icons: "tax|finance/retirement|people/company", items: "燃料税|年金改革|大規模デモ", who: "characters/cat_think" },
    beats: [
      { text: "2018年の燃料税の引き上げから2023年の年金改革まで", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "何度も大規模なデモに直面してきました", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "特に、法定の定年を62歳から64歳に引き上げた年金改革には、",
    grammar: "STAT_REVEAL", emotion: "concern",
    purpose: "Retirement age 62 to 64.",
    viewerFocus: "62→64",
    slots: { stat: "62→64歳", anchor: "finance/retirement", who: "characters/cat_shrug", caption: "法定の定年" },
  },
  {
    marker: "10月17日には、",
    grammar: "TABLEAU", emotion: "urgent",
    purpose: "The CGT's demands.",
    viewerFocus: "worker in the factory",
    slots: { stage: "assets/scenes/factory.svg", who: "worker", anchorA: "stand", lineA: "賃上げを！", caption: "労働総同盟" },
  },
  {
    marker: "黄色いベスト運動に参加していた女性は、",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "Quote card: policies that favor the rich.",
    viewerFocus: "AP quote",
    slots: { title: "AP通信に", body: "金持ちを優遇し、貧しい人に負担を押しつける政策に反対" },
  },

  // ── 移民とミーム ─────────────────────────────────────────────────────
  {
    marker: "しかし、さらに敏感な問題があります。",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "Suburban problems.",
    viewerFocus: "unemployment, unequal chances, police tension",
    slots: { icons: "cross|finance/trending_down|warning", items: "失業|不平等|警察と緊張", who: "characters/cat_think" },
    beats: [
      { text: "昔から失業や機会の不平等", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "警察との緊張関係を抱えてきました", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "そしてこうした問題は、",
    grammar: "ICON_TRIPLE", emotion: "concern",
    purpose: "Three debates.",
    viewerFocus: "immigration, religion, identity",
    slots: { items: "移民|宗教|国のあり方", icons: "people/person|props/book|props/concept_card" },
    beats: [
      { text: "たびたび移民や宗教", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "国のアイデンティティをめぐる議論に結びつけられます", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "暴動のあと、SNSには差別的なミームがあふれました。",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "Derogatory memes spread.",
    viewerFocus: "cat on phone",
    slots: { who: "characters/cat_investor_phone", prop: "props/speech_bubble", label: "差別的なミーム" },
  },
  {
    marker: "私も意味がわかるまで少し時間がかかりました。",
    grammar: "SOLO", emotion: "curious",
    purpose: "Decoding the jab.",
    viewerFocus: "thinking cat",
    slots: { who: "characters/cat_think", keyword: "当てこすり", prop: "props/thought_bubble" },
  },
  {
    marker: "要するに、市民が撮った動画に映る暴徒たちの肌の色に、",
    grammar: "CHAR_PROP", emotion: "sad",
    purpose: "Attention turned to skin color.",
    viewerFocus: "sad cat",
    slots: { who: "characters/cat_sad", prop: "warning", label: "肌の色" },
  },

  // ── 反応 ─────────────────────────────────────────────────────────────
  {
    marker: "では、フランスはどう対応したのでしょうか。",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Macron's Sunday address.",
    viewerFocus: "president on stage",
    slots: { stage: "assets/scenes/concert_stage.svg", who: "president", anchorA: "stand", lineA: "怒りと恥", caption: "日曜日の演説" },
  },
  {
    marker: "さらに、教育や物価、",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Don't lump peaceful protesters with rioters.",
    viewerFocus: "peaceful vs rioters",
    slots: { left: "平和的なデモ", right: "暴徒", leftAsset: "props/speech_bubble", rightAsset: "cross" },
    beats: [
      { text: "破壊や略奪", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "怒りは、人々が街に出た理由の説明にはなります。",
    grammar: "VISUAL_METAPHOR", emotion: "neutral",
    purpose: "A reason, not an excuse.",
    viewerFocus: "reason vs excuse",
    slots: { setup: "怒り：理由になる", payoff: "言い訳にはならない", leftAsset: "props/speech_bubble", rightAsset: "cross" },
    beats: [
      { text: "市庁舎を燃やす言い訳にはなりません", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "政府は、問題の解決に努めているとしています。",
    grammar: "CAUSE_EFFECT", emotion: "sarcastic",
    purpose: "The government's excuse: wars push fuel up, little it can do.",
    viewerFocus: "wars/fuel → limits",
    slots: { cause: "戦争で燃料高", effect: "打つ手に限界", causeIcon: "finance/inflation", effectIcon: "cross" },
    beats: [
      { text: "できることには限りがある", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "海外からは、トランプ大統領が口をはさみました。",
    grammar: "FRAMEBOX", emotion: "surprise",
    purpose: "Trump's reaction from abroad.",
    viewerFocus: "world map, cat pointing",
    slots: { content: "backgrounds/evidence-map-01.jpg", caption: "トランプ氏：国境を閉じろ", who: "characters/cat_point_left" },
  },
  {
    marker: "ロシアは、関与したという見方をはねつけ、",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "Russia's reaction.",
    viewerFocus: "Russia card",
    slots: { title: "ロシア", body: "関与を否定 · 原因はフランス自身の政策" },
  },
  {
    marker: "国内では、労働組合やデモ参加者が大統領の説明に納得していません。",
    grammar: "CHAR_PROP", emotion: "urgent",
    purpose: "Protesters reject the explanation.",
    viewerFocus: "worker with a cross",
    slots: { who: "characters/cat_worker", prop: "cross", label: "納得できない" },
  },

  // ── 2027年 ───────────────────────────────────────────────────────────
  {
    marker: "時間もあまりありません。",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "The 2027 election is six months away.",
    viewerFocus: "2027年",
    slots: { stat: "2027年", anchor: "props/calendar", who: "characters/cat_talk", caption: "大統領選まで半年" },
  },
  {
    marker: "残りの任期は、",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "Approval 15% vs disapproval 82%.",
    viewerFocus: "15% vs 82%",
    slots: { left: "評価する：15%", right: "評価しない：82%", leftAsset: "finance/trending_down", rightAsset: "cross" },
    beats: [
      { text: "評価しない人は82%", importance: 0.7, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "さらに、2024年に議会の解散総選挙に踏み切ったことで、",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "A fragmented parliament.",
    viewerFocus: "shrugging cat",
    slots: { who: "characters/cat_shrug", prop: "props/concept_card", label: "政治が分裂" },
  },
  {
    marker: "10月17日の直後、極右政党、",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "Le Pen's attack.",
    viewerFocus: "Le Pen card",
    slots: { title: "マリーヌ・ル・ペン", body: "政権は疲れ切り、方向を見失い、対応する力がない" },
  },
  {
    marker: "そのうえで自らを、",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Le Pen at 37% in round one.",
    viewerFocus: "37%",
    slots: { stat: "37%", anchor: "props/concept_card", who: "characters/cat_surprised", caption: "第1回投票" },
  },
  {
    marker: "マクロン政権で首相を務め、",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Philippe: action, not speeches.",
    viewerFocus: "politician at the desk",
    slots: { stage: "assets/scenes/office_desk.svg", who: "politician", anchorA: "desk", lineA: "演説より行動を", caption: "フィリップ元首相" },
  },
  {
    marker: "左派では、「不服従のフランス」",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Mélenchon demands Macron listen; also criticized.",
    viewerFocus: "talking cat, then shrug",
    slots: { who: "characters/cat_talk", prop: "props/speech_bubble", label: "メランション氏" },
    beats: [
      { text: "彼もまた", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_shrug" },
    ],
  },
  {
    marker: "結局のところ、候補者たちは物価、",
    grammar: "POLICY_LIST", emotion: "neutral",
    purpose: "What candidates must deliver.",
    viewerFocus: "prices, jobs, schools, trust",
    slots: { items: "物価|雇用|教育|信頼", icons: "finance/inflation|worker|props/school|props/speech_bubble" },
    beats: [
      { text: "雇用", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "教育", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "そして信頼の問題に", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },

  // ── デモの国 ─────────────────────────────────────────────────────────
  {
    marker: "少し引いて見ると、",
    grammar: "PHOTO_EVIDENCE", emotion: "neutral", photoTreatment: "full_bleed",
    purpose: "Zoom out to Europe.",
    viewerFocus: "map",
    slots: { photo: "backgrounds/evidence-map-04.jpg", caption: "戸惑う大国" },
  },
  {
    marker: "フランスは革命とデモの国です。",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "1789 and a culture of protest.",
    viewerFocus: "cat in the courtroom",
    slots: { stage: "assets/scenes/courtroom.svg", who: "characters/cat_think", anchorA: "stand", prop: "props/book", propPlacement: "right", caption: "1789年から" },
  },
  {
    marker: "最近でも、2018年の黄色いベスト運動があり、",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Recent waves: 2018, 2023, 2026.",
    viewerFocus: "2018, 2023, 2026",
    slots: { icons: "props/yellow_vest|props/fire|props/school", items: "2018年|2023年|2026年", who: "characters/cat_explain" },
    beats: [
      { text: "2023年には", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "今回は学校の問題から始まり", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "もちろん、だからといってフランスの歴史がそのまま繰り返されるとか、",
    grammar: "SOLO", emotion: "sarcastic",
    purpose: "Not a fixed cycle.",
    viewerFocus: "shrugging cat",
    slots: { who: "characters/cat_shrug", keyword: "繰り返しではない", prop: "props/hourglass" },
  },
  {
    marker: "ただ、古い対立が解決されないまま新しい危機が次々と起きれば、",
    grammar: "CAUSE_EFFECT", emotion: "concern",
    purpose: "Old conflicts + new crises → worse.",
    viewerFocus: "old + new → worse",
    slots: { cause: "古い対立＋新たな危機", effect: "悪くなる一方", causeIcon: "props/hourglass", effectIcon: "finance/trending_down" },
    beats: [
      { text: "事態は悪くなる一方です", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "一方で、政策に本当の問題があるのは確かです。",
    grammar: "VISUAL_METAPHOR", emotion: "concern",
    purpose: "Real problems, but cover for violence.",
    viewerFocus: "real problems vs cover",
    slots: { setup: "本当の問題", payoff: "暴力の隠れみの", leftAsset: "props/concept_card", rightAsset: "warning" },
    beats: [
      { text: "デモやストライキが", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "フランスの法律は、",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "The right to strike; a rail strike upends travel.",
    viewerFocus: "stranded commuter on a train",
    slots: { stage: "assets/scenes/train_interior.svg", who: "characters/cat_worker", anchorA: "seat_left", caption: "鉄道スト" },
  },
  {
    marker: "新しい政策が気に入らなければデモ。",
    grammar: "BUILD_UP", emotion: "sarcastic",
    purpose: "The escalating joke.",
    viewerFocus: "policy, pensions, fuel",
    slots: { icons: "props/concept_card|finance/retirement|finance/inflation", items: "新政策？|年金？|燃料高？", who: "characters/cat_shrug" },
    beats: [
      { text: "年金改革に反対でもデモ", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "燃料が値上がりすれば", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "そして行進がたびたび暴動に変われば、",
    grammar: "BUILD_UP", emotion: "sad",
    purpose: "The bill, item by item.",
    viewerFocus: "shops, repairs, police, wages, state",
    slots: { icons: "finance/loss|finance/bank|people/person|finance/wallet|finance/expense", items: "店が閉まる|建物の修理|警察の負担|収入を失う|国が払う" },
    beats: [
      { text: "公共の建物は修理が必要になり", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "警察は常に緊張を強いられ", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "働く人は収入を失い", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "国は後始末にお金を払うことになります", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "そしてもっと根本的には、",
    grammar: "SOLO", emotion: "sad",
    purpose: "The real crisis: trust.",
    viewerFocus: "信頼",
    slots: { who: "characters/cat_sad", keyword: "信頼の危機", prop: "warning" },
  },

  // ── これから ─────────────────────────────────────────────────────────
  {
    marker: "では、フランスはまたこんな混乱した週末を迎えることになるのでしょうか。",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "Will it happen again?",
    viewerFocus: "question and answer",
    slots: { q: "また混乱の週末？", a: "可能性は十分", who: "characters/cat_think" },
    beats: [
      { text: "その可能性は十分にあると思います", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "生活費が高いまま、",
    grammar: "ICON_TRIPLE", emotion: "concern",
    purpose: "Three conditions for more anger.",
    viewerFocus: "costs, jobs, inequality",
    slots: { items: "高い生活費|不安定な雇用|格差", icons: "finance/inflation|worker|finance/money" },
    beats: [
      { text: "若者の雇用が不安定なまま", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "格差も改善されなければ", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "目の前の課題としては、",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Repairs and trials.",
    viewerFocus: "worker at the construction site",
    slots: { stage: "assets/scenes/construction.svg", who: "worker", anchorA: "stand", prop: "finance/expense", propPlacement: "right", caption: "修理、そして裁判" },
  },
  {
    marker: "ただ、最大の課題はやはり政治です。",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "Election dates.",
    viewerFocus: "4月18日",
    slots: { stat: "4月18日", anchor: "props/calendar", who: "characters/cat_explain", caption: "決選投票は5月2日" },
  },

  // ── 結び ─────────────────────────────────────────────────────────────
  {
    marker: "結局、暴動にいいことは何もありません。",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Riots are bad — at least PSG won.",
    viewerFocus: "cat at the stadium",
    slots: { stage: "assets/scenes/stadium.svg", who: "characters/cat_sad", anchorA: "stand", caption: "PSGは勝った" },
    beats: [
      { text: "せめてもの救いは", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_happy" },
    ],
  },
  {
    marker: "本当の問題は残ったままです。",
    grammar: "POLICY_LIST", emotion: "concern",
    purpose: "The problems that remain.",
    viewerFocus: "prices, schools, inequality, trust",
    slots: { items: "物価|学校|格差|信頼", icons: "finance/inflation|props/book|finance/money|warning" },
    beats: [
      { text: "資源の足りない学校", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "格差", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "そして日に日に揺らぐ政府への信頼です", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "ネット上ではゲームのように見えましたが、",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Close the loop: no reset button.",
    viewerFocus: "cat with phone, then explaining",
    slots: { who: "characters/cat_investor_phone", prop: "props/speech_bubble", label: "リセットはない" },
    beats: [
      { text: "フランスがこの問題をどう乗り越えていくのか", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_explain" },
    ],
  },
];
