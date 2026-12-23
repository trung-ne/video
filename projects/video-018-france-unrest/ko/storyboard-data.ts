// Lean — "지금 프랑스에서 무슨 일이", Korean version.
// Translated from video-018-france-unrest/en (approved storyboard, same grammar/asset per idea);
// script: /translate-script vi → ko (translation-notes.ko.md).
// Voiced by Edge ko-KR-InJoonNeural (defaults from the ko/ folder).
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
  // ── 콜드 오픈 ────────────────────────────────────────────────────────
  {
    marker: "2026년 10월의 어느 토요일",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Hook: half a million marchers in one day.",
    viewerFocus: "50만+",
    slots: { stat: "50만+", anchor: "people/company", who: "characters/cat_surprised", caption: "10월 17일 · 행진" },
  },
  {
    marker: "그런데 인터넷에서는 마치 게임처럼 보였어요.",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Online it looked like a game: the cat scrolls the viral clips.",
    viewerFocus: "cat with phone",
    slots: { who: "characters/cat_investor_phone", prop: "props/speech_bubble", label: "게임 같다?" },
    beats: [
      { text: "꼭 GTA에 파리 맵 모드를", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_sunglasses" },
    ],
  },
  {
    marker: "또 다른 영상에서는",
    grammar: "TABLEAU", emotion: "sarcastic",
    purpose: "The couple calmly drinking coffee while the city burns.",
    viewerFocus: "two cats at the café",
    slots: { stage: "assets/scenes/cafe.svg", who: "characters/cat_sunglasses", anchorA: "counter_left", seatB: "partner", anchorB: "counter_right", caption: "여유로운 주말" },
  },
  {
    marker: "밈은 웃기지만",
    grammar: "VISUAL_METAPHOR", emotion: "concern",
    purpose: "Turn from the memes to the real damage.",
    viewerFocus: "memes vs reality",
    slots: { setup: "밈은 웃기지만", payoff: "현실은 심각", leftAsset: "props/speech_bubble", rightAsset: "warning" },
    beats: [
      { text: "현실은 그렇지 않아요", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "저는 설명하는 고양이예요.",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Channel ident in the library.",
    viewerFocus: "host with the book",
    slots: { stage: "assets/scenes/library.svg", who: "host", anchorA: "table", prop: "props/book", propPlacement: "right" },
  },

  // ── 10월 17일 ────────────────────────────────────────────────────────
  {
    marker: "분노는 몇 주 전,",
    grammar: "CAUSE_EFFECT", emotion: "concern",
    purpose: "From suburban schools to the streets.",
    viewerFocus: "schools → streets",
    slots: { cause: "교외 학교", effect: "10.17 거리로", causeIcon: "props/school", effectIcon: "people/company" },
    beats: [
      { text: "그 분노가 거리로 쏟아져", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "노동조합, 학생 단체,",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Who marched, one group per phrase.",
    viewerFocus: "unions, students, farmers, taxis",
    slots: { icons: "worker|props/book|props/clover|people/person", items: "노조|학생|농민|택시 기사", who: "characters/cat_talk" },
    beats: [
      { text: "학생 단체", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "일부 농민 단체", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "택시 기사들이", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "이 행진은 프랑스 법에 따라",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "A legal, declared march.",
    viewerFocus: "French law card",
    slots: { title: "프랑스 법", body: "집회는 미리 신고 · 경찰이 경로 경비" },
  },
  {
    marker: "당국 집계로는 전국에서 약 55만 명이",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "Official count vs peak estimate.",
    viewerFocus: "55만 vs 80만",
    slots: { left: "공식: 55만", right: "정점: ~80만", leftAsset: "people/company", rightAsset: "finance/chart_up" },
    beats: [
      { text: "정점에는 80만 명", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "당국은 평소와 같은 경비 계획을",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Routine plan: closing metro stations.",
    viewerFocus: "police on the metro platform",
    slots: { stage: "assets/scenes/subway_platform.svg", who: "police", anchorA: "stand", caption: "역 25곳 폐쇄" },
  },
  {
    marker: "오전 시위는 평화로웠어요.",
    grammar: "BUILD_UP", emotion: "urgent",
    purpose: "Calm morning, then masked groups and Marseille.",
    viewerFocus: "calm → masks → looting → city hall",
    slots: { icons: "props/hourglass|warning|finance/loss|finance/bank", items: "평화로운 오전|복면 무리|상점 약탈|시청 침입", who: "characters/cat_surprised" },
    beats: [
      { text: "하지만 정오 무렵부터", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
      { text: "마르세유에서는 상점을 약탈하고", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "시청에까지 침입했어요", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "리옹에서는 폭도들이",
    grammar: "SOLO", emotion: "surprise",
    purpose: "Lyon tourist office set on fire.",
    viewerFocus: "리옹",
    slots: { who: "characters/cat_surprised", keyword: "리옹", prop: "props/fire" },
  },
  {
    marker: "저녁이 되자 시위는",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Night falls on rioting cities.",
    viewerFocus: "cat on the rooftop at night",
    slots: { stage: "assets/scenes/rooftop_night.svg", who: "characters/cat_sad", anchorA: "stand", prop: "warning", propPlacement: "right", caption: "폭동 확산" },
  },
  {
    marker: "가장 뻔뻔했던 건",
    grammar: "TABLEAU", emotion: "sarcastic",
    purpose: "Looting luxury stores and calling it justice.",
    viewerFocus: "panicked shop counter",
    slots: { stage: "assets/scenes/shop_counter.svg", who: "characters/cat_investor_panic", anchorA: "counter_left", prop: "finance/money", propPlacement: "right", caption: "명품 매장 약탈" },
  },
  {
    marker: "폭력의 중심은 파리였어요.",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Paris street clashes.",
    viewerFocus: "police on a Paris street",
    slots: { stage: "assets/scenes/street.svg", who: "characters/cat_riot_police", anchorA: "sidewalk", prop: "warning", propPlacement: "right", caption: "파리 북역" },
  },

  // ── 리모주 ───────────────────────────────────────────────────────────
  {
    marker: "하지만 정점은 리모주 시청 화재였어요.",
    grammar: "STAT_REVEAL", emotion: "sad", heroVisual: true,
    purpose: "The 143-year-old city hall burns.",
    viewerFocus: "143년",
    slots: { stat: "143년", anchor: "props/fire", who: "characters/cat_sad", caption: "리모주 시청" },
  },
  {
    marker: "그 붕괴 장면이",
    grammar: "CHAR_PROP", emotion: "sad",
    purpose: "The clock tower collapse as the image of the day.",
    viewerFocus: "falling tower",
    slots: { who: "characters/cat_sad", prop: "finance/trending_down", label: "시계탑 붕괴" },
  },
  {
    marker: "경찰이 할 수 있었던 건",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "What police could do: push back, tear gas, split crowds.",
    viewerFocus: "police cat",
    slots: { who: "characters/cat_riot_police", prop: "props/thought_bubble", label: "최루탄" },
  },

  // ── 대응 ─────────────────────────────────────────────────────────────
  {
    marker: "정부는 전국 비상사태를 선포하지 않았어요.",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "No emergency; official marches continue.",
    viewerFocus: "no emergency vs marches go on",
    slots: { left: "비상사태 없음", right: "행진은 계속", leftAsset: "cross", rightAsset: "people/company" },
    beats: [
      { text: "공식 행진은 그대로 유지하면서", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "그러다 보니 경찰 병력은",
    grammar: "CAUSE_EFFECT", emotion: "concern",
    purpose: "Thin police → Sunday clashes continue.",
    viewerFocus: "stretched police → clashes",
    slots: { cause: "경찰 분산", effect: "충돌 계속", causeIcon: "people/person", effectIcon: "warning" },
    beats: [
      { text: "그래서 일요일에는 폭동이 줄었지만", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "평범한 시민들은",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Sunday: ordinary life next to the wreckage.",
    viewerFocus: "cat in the park",
    slots: { stage: "assets/scenes/park.svg", who: "characters/cat_shrug", anchorA: "stand", prop: "finance/loss", propPlacement: "right", caption: "잔해 속 일요일" },
  },
  {
    marker: "제가 본 영상 중 최악은 이거였어요.",
    grammar: "CHAR_PROP", emotion: "sad",
    purpose: "A young woman begs the looters to stop.",
    viewerFocus: "woman pleading",
    slots: { who: "characters/cat_mom", prop: "props/speech_bubble", label: "그만하세요!" },
    beats: [
      { text: "다행히 무리 중 한 명이", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_surprised" },
    ],
  },
  {
    marker: "폭동은 월요일 저녁에야",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "Curfews end the rioting.",
    viewerFocus: "curfew card",
    slots: { title: "통행금지령", body: "파리 · 리옹 · 릴 · 여러 도시" },
  },
  {
    marker: "지방 당국에는",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Bans on unauthorized gatherings, faster prosecutions.",
    viewerFocus: "official with a cross",
    slots: { who: "characters/cat_business", prop: "cross", label: "집회 금지" },
  },
  {
    marker: "정부는 예측과 대비에 실패했다고",
    grammar: "DIALOGUE_QA", emotion: "sad",
    purpose: "The minister offers to resign; Macron refuses.",
    viewerFocus: "minister and president",
    slots: { asker: "minister", answerer: "president", askerText: "사퇴하겠습니다.", answererText: "반려합니다.", stage: "assets/scenes/boardroom.svg", anchorA: "seat_left", anchorB: "seat_right" },
    beats: [
      { text: "마크롱 대통령이 받아들이지 않았어요", importance: 0.7, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },

  // ── 피해 ─────────────────────────────────────────────────────────────
  {
    marker: "이 영상을 마무리할 시점까지",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Injured police, one death.",
    viewerFocus: "police cat in hospital",
    slots: { stage: "assets/scenes/hospital.svg", who: "police", anchorA: "bed", caption: "경찰 부상 1천" },
  },
  {
    marker: "전국에서 약 2,400명이 체포됐어요.",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Arrest count; Paris record.",
    viewerFocus: "2,400명",
    slots: { stat: "2,400명", anchor: "people/person", who: "characters/cat_police", caption: "체포 · 파리 855" },
  },
  {
    marker: "프랑스 전역에서 상점 3,000곳 이상이",
    grammar: "PHOTO_EVIDENCE", emotion: "sad", photoTreatment: "full_bleed",
    purpose: "Emptied shelves: the cost to shops.",
    viewerFocus: "empty shelves",
    slots: { photo: "backgrounds/evidence-retail-pexels-4437148.jpg", caption: "상점 3천+ · €11억" },
  },
  {
    marker: "가장 큰 타격을 입은 건",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Carrefour: 50 stores hit, profit cut.",
    viewerFocus: "manager at the supermarket",
    slots: { stage: "assets/scenes/supermarket.svg", who: "politician", anchorA: "counter", prop: "finance/loss", propPlacement: "right", caption: "까르푸 50곳" },
  },
  {
    marker: "그리고 아직 끝나지 않았어요.",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "More marches already being planned.",
    viewerFocus: "worker with calendar",
    slots: { who: "characters/cat_worker", prop: "props/calendar", label: "다음은 11월" },
  },

  // ── 불씨: 학교 ───────────────────────────────────────────────────────
  {
    marker: "그렇다면 이 모든 건 어디서 시작됐을까요?",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "Rewind to September.",
    viewerFocus: "where did it start",
    slots: { q: "어디서 시작됐나?", a: "9월 초", who: "characters/cat_think" },
    beats: [
      { text: "한 달 넘게 거슬러", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "프랑스의 주요 교원노조가",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Over half of schools short of teachers.",
    viewerFocus: "half of schools",
    slots: { stat: "절반+", anchor: "props/school", who: "characters/cat_teacher", caption: "교사 부족 학교" },
  },
  {
    marker: "이게 물결의 시작이었어요.",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "The strike at Saint-Exupéry high school.",
    viewerFocus: "teacher at the board",
    slots: { stage: "assets/scenes/classroom.svg", who: "teacher", anchorA: "board", prop: "warning", propPlacement: "right", caption: "파업 · 9월 17일" },
  },
  {
    marker: "이 학교에는 학생이 약 1,500명이나",
    grammar: "BUILD_UP", emotion: "sad",
    purpose: "What the school was missing.",
    viewerFocus: "1,500 students, 13 short, no nurse, no deputy",
    slots: { icons: "people/company|people/person|cross|cross", items: "학생 1,500명|13명 부족|보건교사 없음|교감 없음", who: "characters/cat_child_school" },
    beats: [
      { text: "교사와 직원 열세 명이 부족한", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
      { text: "보건교사도 없고", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "교감조차 없었어요", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "다른 학교들에서는",
    grammar: "BUILD_UP", emotion: "sad",
    purpose: "Merged classes and broken schools.",
    viewerFocus: "merged classes, no desks, power cuts, no teacher",
    slots: { icons: "plus|cross|warning|people/person", items: "합반|책걸상 부족|정전|교사 없음" },
    beats: [
      { text: "학생들은 책걸상이 모자라고", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "전기가 끊기고", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "가르칠 사람도 없다고", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "이런 문제는 저소득층과",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Poor areas suffer, rich areas don't.",
    viewerFocus: "poor vs rich schools",
    slots: { left: "빈곤 지역: 부족", right: "부유 지역: 평소", leftAsset: "finance/wallet", rightAsset: "finance/money" },
    beats: [
      { text: "반면 부유한 지역의 학교들은", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "가난한 집 아이들은",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Cockroaches and rats vs business as usual.",
    viewerFocus: "school kid, then rich kid",
    slots: { who: "characters/cat_child_school", prop: "cross", label: "바퀴벌레·쥐" },
    beats: [
      { text: "부잣집 아이들은 아무 일 없다는 듯", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_sunglasses" },
    ],
  },
  {
    marker: "대학 입시도 문제예요.",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Parcoursup, the national platform.",
    viewerFocus: "student on computer",
    slots: { who: "characters/cat_child_girl", prop: "props/computer_desk", label: "파르쿠르쉽" },
  },
  {
    marker: "올해 지원자는 약 100만 명이었는데,",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "126,000 left without a place.",
    viewerFocus: "12.6만",
    slots: { stat: "12.6만", anchor: "cross", who: "characters/cat_sad", caption: "대학 미배정" },
  },

  // ── 번지는 움직임 ────────────────────────────────────────────────────
  {
    marker: "9월 말이 되자",
    grammar: "EVIDENCE", emotion: "concern",
    purpose: "180+ schools disrupted.",
    viewerFocus: "Sept 29 card",
    slots: { title: "9월 29일 무렵", body: "전국 최소 180개 학교 수업 차질" },
  },
  {
    marker: "학생 노조는 학교 봉쇄를",
    grammar: "ICON_TRIPLE", emotion: "urgent",
    purpose: "Blockades, then teachers' demands.",
    viewerFocus: "blockades, conditions, money",
    slots: { items: "학교 봉쇄|근무 여건|교육 예산", icons: "cross|worker|finance/money" },
    beats: [
      { text: "교원노조도", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "교육 예산 확대를", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "그러자 기존의 운동들도 가세했어요.",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "The yellow vests return.",
    viewerFocus: "worker with a yellow vest",
    slots: { who: "characters/cat_worker", prop: "props/yellow_vest", label: "노란 조끼" },
  },
  {
    marker: "2025년에 소셜미디어로",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Block Everything, organized on social media.",
    viewerFocus: "phone, speech bubble",
    slots: { who: "characters/cat_investor_phone", prop: "props/speech_bubble", label: "'멈추자' 운동" },
  },
  {
    marker: "가장 위험한 건 블랙 블록이었어요.",
    grammar: "SOLO", emotion: "urgent",
    purpose: "The black bloc.",
    viewerFocus: "블랙 블록",
    slots: { who: "characters/cat_surprised", keyword: "블랙 블록", prop: "warning" },
  },
  {
    marker: "10월 17일 폭동을 키운 것도",
    grammar: "CAUSE_EFFECT", emotion: "urgent",
    purpose: "Black bloc → escalation.",
    viewerFocus: "black bloc → riots escalate",
    slots: { cause: "블랙 블록", effect: "폭동 격화", causeIcon: "people/person", effectIcon: "finance/trending_up" },
    beats: [
      { text: "경찰을 향해 병, 돌", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "그래서 시위가 이렇게 커지고",
    grammar: "ICON_TRIPLE", emotion: "concern",
    purpose: "Three motives: demands, profit, chaos.",
    viewerFocus: "demands, profit, chaos",
    slots: { items: "요구 관철|한몫 챙기기|그냥 혼란", icons: "props/speech_bubble|finance/money|props/fire" },
    beats: [
      { text: "어떤 이들은 한몫 챙길 기회로", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "어떤 이들은 그냥 모든 게 불타기를", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },

  // ── 더 깊은 원인 ─────────────────────────────────────────────────────
  {
    marker: "교육은 핑계일 뿐이고,",
    grammar: "VISUAL_METAPHOR", emotion: "curious",
    purpose: "Education as the trigger; built-up unease overflows.",
    viewerFocus: "trigger vs overflow",
    slots: { setup: "계기: 학교", payoff: "쌓인 불안 폭발", leftAsset: "props/school", rightAsset: "finance/trending_up" },
    beats: [
      { text: "프랑스 사회에 쌓여 온 불안이", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "첫째는 생활비 상승이에요.",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "Cause one: cost of living.",
    viewerFocus: "costs up, wages lag",
    slots: { icons: "finance/expense|finance/inflation|finance/wallet", items: "생활비|에너지·식품|월급 정체", who: "characters/cat_worker" },
    beats: [
      { text: "에너지와 식료품 값은", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "월급이 늘 따라가는", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "프랑스 국립통계경제연구소에 따르면,",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "Inflation 3.1%, energy 21.3%.",
    viewerFocus: "+3.1% vs +21.3%",
    slots: { left: "물가 +3.1%", right: "에너지 +21.3%", leftAsset: "finance/inflation", rightAsset: "finance/trending_up" },
    beats: [
      { text: "에너지 가격만 보면", importance: 0.7, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "이런 부담은 저소득층이",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "9.8 million below the poverty line.",
    viewerFocus: "980만",
    slots: { stat: "980만", anchor: "people/person", who: "characters/cat_sad", caption: "빈곤선 아래" },
  },
  {
    marker: "둘째는 불평등이에요.",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Top fifth vs bottom fifth.",
    viewerFocus: "38.8% vs 8.4%",
    slots: { left: "상위 20%: 38.8%", right: "하위 20%: 8.4%", leftAsset: "finance/wallet", rightAsset: "finance/money" },
    beats: [
      { text: "하위 20퍼센트는", importance: 0.7, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "돈만의 문제도 아니에요.",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "A family that can't get ahead.",
    viewerFocus: "burdened family at the table",
    slots: { stage: "assets/scenes/dinner_table.svg", who: "characters/cat_debt_burden", anchorA: "seat_left", seatB: "mom", anchorB: "seat_right", caption: "나아지지 않는 삶" },
  },
  {
    marker: "셋째는 정부에 대한 불신이에요.",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "Cause three: fuel tax, pensions, mass protests.",
    viewerFocus: "2018, 2023, protests",
    slots: { icons: "tax|finance/retirement|people/company", items: "2018 유류세|2023 연금|대규모 시위", who: "characters/cat_think" },
    beats: [
      { text: "2023년 연금 개혁까지", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "대규모 시위를 여러 번", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "특히 법정 정년을",
    grammar: "STAT_REVEAL", emotion: "concern",
    purpose: "Retirement age 62 to 64.",
    viewerFocus: "62 → 64",
    slots: { stat: "62→64세", anchor: "finance/retirement", who: "characters/cat_shrug", caption: "법정 정년" },
  },
  {
    marker: "10월 17일에는 프랑스에서 가장 크고",
    grammar: "TABLEAU", emotion: "urgent",
    purpose: "The CGT's demands.",
    viewerFocus: "worker in the factory",
    slots: { stage: "assets/scenes/factory.svg", who: "worker", anchorA: "stand", lineA: "임금 인상!", caption: "노동총동맹" },
  },
  {
    marker: "노란 조끼 운동에 참여했던 한 여성은",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "Quote card: policies that favor the rich.",
    viewerFocus: "AP quote",
    slots: { title: "AP통신 인터뷰", body: "부자에게 유리한 정책 반대 · 대가는 늘 서민 몫" },
  },

  // ── 이민과 밈 ────────────────────────────────────────────────────────
  {
    marker: "그런데 이보다 더 민감한 문제가 있어요.",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "Suburban problems.",
    viewerFocus: "unemployment, unequal chances, police tension",
    slots: { icons: "cross|finance/trending_down|warning", items: "실업|기회 불평등|경찰 갈등", who: "characters/cat_think" },
    beats: [
      { text: "기회의 불평등", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "경찰과의 갈등", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "그리고 이런 문제는 자주",
    grammar: "ICON_TRIPLE", emotion: "concern",
    purpose: "Three debates.",
    viewerFocus: "immigration, religion, identity",
    slots: { items: "이민|종교|국가 정체성", icons: "people/person|props/book|props/concept_card" },
    beats: [
      { text: "종교", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "국가 정체성", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "폭동 이후 소셜미디어에는",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "Derogatory memes spread.",
    viewerFocus: "cat on phone",
    slots: { who: "characters/cat_investor_phone", prop: "props/speech_bubble", label: "비하성 밈" },
  },
  {
    marker: "저도 무슨 뜻인지",
    grammar: "SOLO", emotion: "curious",
    purpose: "Decoding the jab.",
    viewerFocus: "thinking cat",
    slots: { who: "characters/cat_think", keyword: "숨은 뜻", prop: "props/thought_bubble" },
  },
  {
    marker: "한마디로, 시민들이 찍은",
    grammar: "CHAR_PROP", emotion: "sad",
    purpose: "Attention turned to skin color.",
    viewerFocus: "sad cat",
    slots: { who: "characters/cat_sad", prop: "warning", label: "피부색" },
  },

  // ── 반응 ─────────────────────────────────────────────────────────────
  {
    marker: "그럼 프랑스는 어떻게 대응했을까요?",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Macron's Sunday address.",
    viewerFocus: "president on stage",
    slots: { stage: "assets/scenes/concert_stage.svg", who: "president", anchorA: "stand", lineA: "분노와 수치심", caption: "일요일 연설" },
  },
  {
    marker: "그러면서 교육, 물가, 공공서비스에",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Don't lump peaceful protesters with rioters.",
    viewerFocus: "peaceful vs rioters",
    slots: { left: "평화 시위", right: "폭도", leftAsset: "props/speech_bubble", rightAsset: "cross" },
    beats: [
      { text: "파괴하고 약탈하고", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "분노는 사람들이 왜 거리로",
    grammar: "VISUAL_METAPHOR", emotion: "neutral",
    purpose: "A reason, not an excuse.",
    viewerFocus: "reason vs excuse",
    slots: { setup: "분노: 이유", payoff: "핑계는 안 돼", leftAsset: "props/speech_bubble", rightAsset: "cross" },
    beats: [
      { text: "하지만 시청을 불태울", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "정부는 나름대로 노력하고 있다고 해요.",
    grammar: "CAUSE_EFFECT", emotion: "sarcastic",
    purpose: "The government's excuse: wars push fuel up.",
    viewerFocus: "wars → fuel up",
    slots: { cause: "해외 전쟁", effect: "기름값 상승", causeIcon: "warning", effectIcon: "finance/inflation" },
    beats: [
      { text: "기름값이 오르는 건", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "해외에서는 트럼프 대통령이",
    grammar: "FRAMEBOX", emotion: "surprise",
    purpose: "Trump's reaction from abroad.",
    viewerFocus: "world map, cat pointing",
    slots: { content: "backgrounds/evidence-map-01.jpg", caption: "트럼프 · 국경 폐쇄", who: "characters/cat_point_left" },
  },
  {
    marker: "러시아는 자신들이",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "Russia's reaction.",
    viewerFocus: "Russia card",
    slots: { title: "러시아", body: "개입 의혹 일축 · 프랑스 정책 탓" },
  },
  {
    marker: "국내에서는 노조와 시위대가",
    grammar: "CHAR_PROP", emotion: "urgent",
    purpose: "Protesters reject the explanation.",
    viewerFocus: "worker with a cross",
    slots: { who: "characters/cat_worker", prop: "cross", label: "수용 거부" },
  },

  // ── 2027 ─────────────────────────────────────────────────────────────
  {
    marker: "시간도 많지 않아요.",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "The 2027 election is six months away.",
    viewerFocus: "2027",
    slots: { stat: "2027", anchor: "props/calendar", who: "characters/cat_talk", caption: "반년 뒤 대선" },
  },
  {
    marker: "남은 임기는",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "Approval 15% vs disapproval 82%.",
    viewerFocus: "15% vs 82%",
    slots: { left: "긍정: 15%", right: "부정: 82%", leftAsset: "finance/trending_down", rightAsset: "cross" },
    beats: [
      { text: "부정적으로 본 사람은", importance: 0.7, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "게다가 2024년에 조기 총선을",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "A fragmented parliament.",
    viewerFocus: "shrugging cat",
    slots: { who: "characters/cat_shrug", prop: "props/concept_card", label: "쪼개진 정치" },
  },
  {
    marker: "10월 17일 직후, 극우 정당",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "Le Pen's attack.",
    viewerFocus: "Le Pen card",
    slots: { title: "마린 르펜", body: "정부: 지치고 방향 잃어 대응 불능" },
  },
  {
    marker: "그러면서 자신을 질서와",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Le Pen at 37% in round one.",
    viewerFocus: "37%",
    slots: { stat: "37%", anchor: "props/concept_card", who: "characters/cat_surprised", caption: "르펜 · 1차 투표" },
  },
  {
    marker: "마크롱 정부에서 총리를 지냈고",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Philippe: action, not speeches.",
    viewerFocus: "politician at the desk",
    slots: { stage: "assets/scenes/office_desk.svg", who: "politician", anchorA: "desk", lineA: "연설 말고 행동", caption: "에두아르 필리프" },
  },
  {
    marker: "좌파에서는",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Mélenchon demands Macron listen; also criticized.",
    viewerFocus: "talking cat, then shrug",
    slots: { who: "characters/cat_talk", prop: "props/speech_bubble", label: "멜랑숑" },
    beats: [
      { text: "하지만 그 역시", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_shrug" },
    ],
  },
  {
    marker: "결국 후보들은 물가,",
    grammar: "POLICY_LIST", emotion: "neutral",
    purpose: "What candidates must deliver.",
    viewerFocus: "prices, jobs, schools, trust",
    slots: { items: "물가|일자리|교육|신뢰", icons: "finance/inflation|worker|props/school|props/speech_bubble" },
    beats: [
      { text: "일자리", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "교육", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "그리고 신뢰", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },

  // ── 시위의 나라 ──────────────────────────────────────────────────────
  {
    marker: "조금 넓게 보면,",
    grammar: "PHOTO_EVIDENCE", emotion: "neutral", photoTreatment: "full_bleed",
    purpose: "Zoom out to Europe.",
    viewerFocus: "map",
    slots: { photo: "backgrounds/evidence-map-04.jpg", caption: "흔들리는 강대국" },
  },
  {
    marker: "프랑스는 혁명과 시위의 나라예요.",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "1789 and a culture of protest.",
    viewerFocus: "cat in the courtroom",
    slots: { stage: "assets/scenes/courtroom.svg", who: "characters/cat_think", anchorA: "stand", prop: "props/book", propPlacement: "right", caption: "1789년부터" },
  },
  {
    marker: "최근만 봐도 2018년",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Recent waves: 2018, 2023, 2026.",
    viewerFocus: "2018, 2023, 2026",
    slots: { icons: "props/yellow_vest|props/fire|props/school", items: "2018 노란 조끼|2023 폭동|2026 학교", who: "characters/cat_explain" },
    beats: [
      { text: "2023년에는 경찰 총격으로", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "이번에는 학교 문제에서", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "물론 그렇다고 프랑스 역사가",
    grammar: "SOLO", emotion: "sarcastic",
    purpose: "Not a fixed cycle.",
    viewerFocus: "shrugging cat",
    slots: { who: "characters/cat_shrug", keyword: "반복은 아님", prop: "props/hourglass" },
  },
  {
    marker: "하지만 오래된 갈등이",
    grammar: "DIAGRAM", emotion: "concern",
    purpose: "Old conflicts + new crises = worse.",
    viewerFocus: "loop",
    slots: { items: "오래된 갈등|새로운 위기|악화", icons: "props/hourglass|warning|finance/trending_down" },
    beats: [
      { text: "새로운 위기가", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "상황은 더 나빠질", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "반대로 보면,",
    grammar: "VISUAL_METAPHOR", emotion: "concern",
    purpose: "Real problems, but cover for violence.",
    viewerFocus: "real problems vs cover",
    slots: { setup: "진짜 문제", payoff: "폭력의 핑계", leftAsset: "props/concept_card", rightAsset: "warning" },
    beats: [
      { text: "하지만 시위와 파업이", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "프랑스 법은 정부 정책에",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "The right to strike; a rail strike upends travel.",
    viewerFocus: "stranded commuter on a train",
    slots: { stage: "assets/scenes/train_interior.svg", who: "characters/cat_worker", anchorA: "seat_left", caption: "철도 파업" },
  },
  {
    marker: "새 정책이 마음에 안 들면",
    grammar: "BUILD_UP", emotion: "sarcastic",
    purpose: "The escalating joke.",
    viewerFocus: "policy, pensions, fuel",
    slots: { icons: "props/concept_card|finance/retirement|finance/inflation", items: "새 정책?|연금 개혁?|기름값?", who: "characters/cat_shrug" },
    beats: [
      { text: "연금 개혁에 반대해도", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "기름값이 오르면", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "그리고 행진이 자꾸 폭동으로",
    grammar: "BUILD_UP", emotion: "sad",
    purpose: "The bill, item by item.",
    viewerFocus: "shops, repairs, police, wages, state",
    slots: { icons: "finance/loss|finance/bank|people/person|finance/wallet|finance/expense", items: "상점 폐업|건물 수리|경찰 긴장|소득 손실|국가 비용" },
    beats: [
      { text: "공공건물은 수리해야", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "경찰은 늘 긴장 속에", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "노동자는 소득을 잃고", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "국가는 뒷수습에", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "더 깊이 들어가 보면,",
    grammar: "SOLO", emotion: "sad",
    purpose: "The real crisis: trust.",
    viewerFocus: "신뢰",
    slots: { who: "characters/cat_sad", keyword: "신뢰", prop: "warning" },
  },

  // ── 앞으로 ───────────────────────────────────────────────────────────
  {
    marker: "그럼 프랑스는 이런 혼란스러운 주말을",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "Will it happen again?",
    viewerFocus: "question and answer",
    slots: { q: "또 이런 주말?", a: "가능성 높음", who: "characters/cat_think" },
    beats: [
      { text: "저는 그럴 만한 이유가", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "생활비가 계속 높고,",
    grammar: "ICON_TRIPLE", emotion: "concern",
    purpose: "Three conditions for more anger.",
    viewerFocus: "costs, jobs, inequality",
    slots: { items: "높은 생활비|불안한 일자리|불평등", icons: "finance/inflation|worker|finance/money" },
    beats: [
      { text: "청년 일자리가 불안하고", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "불평등이 나아지지 않는다면", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "당장은 부서진 건물을",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Repairs and trials.",
    viewerFocus: "worker at the construction site",
    slots: { stage: "assets/scenes/construction.svg", who: "worker", anchorA: "stand", prop: "finance/expense", propPlacement: "right", caption: "복구, 그리고 재판" },
  },
  {
    marker: "하지만 가장 큰 숙제는 정치예요.",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "Election dates.",
    viewerFocus: "4월 18일",
    slots: { stat: "4월 18일", anchor: "props/calendar", who: "characters/cat_explain", caption: "결선: 5월 2일" },
  },

  // ── 마무리 ───────────────────────────────────────────────────────────
  {
    marker: "결국 폭동은 어떤 경우에도",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Riots are bad — at least PSG won.",
    viewerFocus: "cat at the stadium",
    slots: { stage: "assets/scenes/stadium.svg", who: "characters/cat_sad", anchorA: "stand", caption: "PSG는 이겼다" },
    beats: [
      { text: "그나마 다행인 건", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_happy" },
    ],
  },
  {
    marker: "진짜 문제들은 그대로 남아 있어요.",
    grammar: "POLICY_LIST", emotion: "concern",
    purpose: "The problems that remain.",
    viewerFocus: "prices, schools, inequality, trust",
    slots: { items: "물가|학교|불평등|신뢰", icons: "finance/inflation|props/book|finance/money|warning" },
    beats: [
      { text: "자원이 부족한 학교", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "불평등, 그리고", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "정부에 대한 신뢰요", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "인터넷에서는 게임처럼 보였지만,",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Close the loop: no reset button.",
    viewerFocus: "cat with phone, then explaining",
    slots: { who: "characters/cat_investor_phone", prop: "props/speech_bubble", label: "리셋 버튼 없음" },
    beats: [
      { text: "프랑스가 이 문제를", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_explain" },
    ],
  },
];
