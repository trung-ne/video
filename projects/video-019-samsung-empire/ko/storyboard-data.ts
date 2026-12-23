// Lean — "여러분 대신 삼성을 파헤쳐 봤어요", Korean version.
// Translated from video-019-samsung-empire (EN) via /translate-video; script + notes: translation-notes.ko.md.
// Voiced by Edge ko-KR-InJoonNeural (--voice ko-KR-InJoonNeural --lang ko).
// Look: VISUAL_STYLE "icon", each stage used once, hook image (TV vs tiny chip) returns at the end.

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
  // ── 콜드 오픈 ────────────────────────────────────────────────────────
  {
    marker: "2026년 2분기, 삼성은 2025년 한 해 전체보다",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Hook: one quarter of profit beat a whole year.",
    viewerFocus: "2분기",
    slots: { stat: "2분기", anchor: "finance/profit", who: "characters/cat_surprised", caption: "2025년 전체 추월" },
  },
  {
    marker: "스마트폰, TV, 냉장고.",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "Samsung is everywhere at home.",
    viewerFocus: "cat with phone in the kitchen",
    slots: { stage: "assets/scenes/kitchen.svg", who: "characters/cat_investor_phone", anchorA: "counter_left", caption: "우리 집에도?" },
  },
  {
    marker: "그런데 삼성을 여기까지 끌어올린 건",
    grammar: "VISUAL_METAPHOR", emotion: "curious",
    purpose: "Not a TV — a tiny chip in AI servers.",
    viewerFocus: "TV vs chip",
    slots: { setup: "TV가 아니라", payoff: "작은 칩", leftAsset: "props/tv", rightAsset: "props/chip" },
    beats: [
      { text: "AI 서버 깊숙이", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "저는 설명하는 고양이예요.",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Channel ident in the library; info-only disclaimer.",
    viewerFocus: "host with the book",
    slots: { stage: "assets/scenes/library.svg", who: "host", anchorA: "table", prop: "props/book", propPlacement: "right" },
  },

  // ── 1938: 건어물 ─────────────────────────────────────────────────────
  {
    marker: "엔비디아나 스페이스X와 달리",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "Samsung started with food, not tech.",
    viewerFocus: "cat in the field",
    slots: { stage: "assets/scenes/farm_field.svg", who: "characters/cat_worker", anchorA: "stand", prop: "props/fish", propPlacement: "right", caption: "시작은 건어물" },
  },
  {
    marker: "1938년 3월 1일, 이병철이라는 사람이",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "The founder opens a small shop in Daegu.",
    viewerFocus: "founder at the shop counter",
    slots: { stage: "assets/scenes/shop_counter.svg", who: "lee", anchorA: "counter_right", caption: "대구 · 1938" },
  },
  {
    marker: "사업은 단순했어요.",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Food shipped north to Manchuria and Beijing.",
    viewerFocus: "founder on the train",
    slots: { stage: "assets/scenes/train_interior.svg", who: "lee", anchorA: "seat_left", caption: "만주로" },
  },
  {
    marker: "그런데 1950년, 한국전쟁이",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "The war wipes out the business.",
    viewerFocus: "1950",
    slots: { stat: "1950", anchor: "warning", who: "characters/cat_sad", caption: "한국전쟁" },
  },
  {
    marker: "하지만 이병철은 폐허 속에서",
    grammar: "TABLEAU", emotion: "hopeful",
    purpose: "Two new companies: sugar and textiles.",
    viewerFocus: "founder at the factory",
    slots: { stage: "assets/scenes/factory.svg", who: "characters/cat_worker", anchorA: "stand", prop: "props/marshmallow", propPlacement: "right", caption: "설탕 + 섬유" },
  },
  {
    marker: "전쟁으로 무너진 나라에서",
    grammar: "COMPARE", emotion: "curious",
    purpose: "Where did the money come from? US aid and a state loan.",
    viewerFocus: "aid vs loan",
    slots: { left: "원조 60만 달러", right: "대출 5,830만", leftAsset: "finance/money", rightAsset: "finance/loan" },
    beats: [
      { text: "국영 한국산업은행에서", importance: 0.7, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "이게 삼성을 만든 첫 번째 수였어요.",
    grammar: "CAUSE_EFFECT", emotion: "neutral",
    purpose: "Scarcity + few rivals = fast growth.",
    viewerFocus: "hunger → growth",
    slots: { cause: "굶주린 나라", effect: "빠른 성장", causeIcon: "warning", effectIcon: "finance/trending_up" },
    beats: [
      { text: "그래서 삼성은 빠르게 컸어요", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "1950년에 60만 달러는",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Huge money; government hand-picked Samsung.",
    viewerFocus: "shrugging cat with money",
    slots: { who: "characters/cat_shrug", prop: "finance/money", label: "정부가 낙점" },
    beats: [
      { text: "하지만 삼성은 정부가", importance: 0.5, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_business" },
    ],
  },
  {
    marker: "이병철의 부모는",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Old money and political connections.",
    viewerFocus: "founder on the balcony",
    slots: { stage: "assets/scenes/balcony.svg", who: "characters/cat_think", anchorA: "stand", caption: "부잣집 출신" },
  },
  {
    marker: "그 10년 동안 삼성의 총 차입금은",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Fourth-biggest borrower in the country.",
    viewerFocus: "53억 debt",
    slots: { stat: "53억", anchor: "finance/debt", who: "characters/cat_surprised", caption: "차입 · 전국 4위" },
  },
  {
    marker: "설탕과 섬유로 번 돈까지 더하면",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "A mountain of money buys a bank and an insurer.",
    viewerFocus: "founder at the bank counter",
    slots: { stage: "assets/scenes/bank_interior.svg", who: "characters/cat_happy", anchorA: "counter_right", prop: "finance/money", propPlacement: "left", caption: "은행을 통째로" },
  },
  {
    marker: "그래도 이때까지 삼성에는",
    grammar: "SOLO", emotion: "neutral",
    purpose: "No high tech yet, in Samsung or in Korea.",
    viewerFocus: "첨단 제품 없음",
    slots: { who: "characters/cat_shrug", keyword: "첨단 제품 없음", prop: "cross" },
  },

  // ── 박정희 ───────────────────────────────────────────────────────────
  {
    marker: "1961년, 박정희 장군이",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "Coup and a threat to punish the rich — then the opposite.",
    viewerFocus: "general with warning",
    slots: { who: "characters/cat_police", prop: "warning", label: "쿠데타 · 1961" },
    beats: [
      { text: "삼성에겐 악몽 같은 소식이었죠", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_surprised" },
    ],
  },
  {
    marker: "박정희는 재벌을 해체하는 대신",
    grammar: "DIALOGUE_QA", emotion: "neutral",
    purpose: "Park hands the chaebol the export mission.",
    viewerFocus: "general and founder",
    slots: { asker: "park", answerer: "lee", askerText: "세계에 팔아요.", answererText: "좋습니다.", stage: "assets/scenes/boardroom.svg", anchorA: "seat_left", anchorB: "seat_right" },
    beats: [
      { text: "한국에서 만든 물건을 세계에 팔라는", importance: 0.7, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },
  {
    marker: "그 대가로 정부는",
    grammar: "POLICY_LIST", emotion: "happy",
    purpose: "What the state gave in return.",
    viewerFocus: "four perks",
    slots: { items: "값싼 철강|보조금|저금리 대출|세금 혜택", icons: "worker|finance/money|finance/loan|tax" },
    beats: [
      { text: "각종 보조금", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "저금리 대출", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "막대한 세금 혜택", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },

  // ── 전자 ─────────────────────────────────────────────────────────────
  {
    marker: "이 경제 기적의 한가운데서",
    grammar: "STAT_REVEAL", emotion: "happy",
    purpose: "Samsung Electronics is born.",
    viewerFocus: "1969",
    slots: { stat: "1969", anchor: "props/tv", who: "characters/cat_happy", caption: "삼성전자 설립" },
  },
  {
    marker: "첫 연수생 137명을",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "Trainees learn electronics in Japan.",
    viewerFocus: "student in class",
    slots: { stage: "assets/scenes/classroom.svg", who: "characters/cat_child_school", anchorA: "desk", caption: "137명 → 일본" },
  },
  {
    marker: "불과 3년 뒤인 1972년",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Its own black-and-white TV.",
    viewerFocus: "cat on the sofa with the TV",
    slots: { stage: "assets/scenes/living_room.svg", who: "characters/cat_happy", anchorA: "sofa_left", prop: "props/tv", propPlacement: "right", caption: "자체 TV · 1972" },
  },
  {
    marker: "공정하게 말하자면",
    grammar: "ICON_TRIPLE", emotion: "neutral",
    purpose: "The joint venture behind the earlier TVs.",
    viewerFocus: "Samsung + Sanyo + Sumitomo",
    slots: { items: "삼성|+ 산요|+ 스미토모", icons: "company|finance/exchange|props/book" },
    beats: [
      { text: "산요전기", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "스미토모", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "그러니 첫 삼성 TV는",
    grammar: "VISUAL_METAPHOR", emotion: "sarcastic",
    purpose: "Japanese tech with a Samsung badge.",
    viewerFocus: "tech vs badge",
    slots: { setup: "일본 기술", payoff: "삼성 로고", leftAsset: "props/brain", rightAsset: "company" },
    beats: [
      { text: "삼성 로고만 붙인", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── 반도체 도박 ──────────────────────────────────────────────────────
  {
    marker: "하지만 그 무엇도 반도체 도박만큼",
    grammar: "SOLO", emotion: "urgent",
    purpose: "Turn to the chip bet.",
    viewerFocus: "반도체 도박",
    slots: { who: "characters/cat_sunglasses", keyword: "반도체 도박", prop: "props/chip" },
  },
  {
    marker: "1974년, 회장의 아들 이건희가",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "The heir buys half a near-bankrupt chipmaker with his own money.",
    viewerFocus: "50만 달러",
    slots: { stat: "50만 달러", anchor: "finance/wallet", who: "characters/cat_business", caption: "사재 · 1974" },
  },
  {
    marker: "삼성은 처음부터 생산을 서두르지",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "Money into DRAM research.",
    viewerFocus: "cat at the desk",
    slots: { stage: "assets/scenes/office_desk.svg", who: "characters/cat_think", anchorA: "desk", prop: "props/chip", propPlacement: "right", caption: "D램 연구" },
  },
  {
    marker: "당시엔 무모해 보였어요.",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "Three reasons it looked reckless.",
    viewerFocus: "costly, hard, Japan rules",
    slots: { icons: "finance/money|props/chip|people/company", items: "큰돈|어려운 기술|일본 장악", who: "characters/cat_shrug" },
    beats: [
      { text: "기술도 한국 같은", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "게다가 시장은 도시바", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "하지만 1992년, 그 도박은",
    grammar: "STAT_REVEAL", emotion: "happy", heroVisual: true,
    purpose: "World number one in DRAM; student beats teacher.",
    viewerFocus: "D램 1위",
    slots: { stat: "D램 1위", anchor: "props/trophy", who: "characters/cat_happy", caption: "1992" },
  },
  {
    marker: "1995년엔 첫 LCD",
    grammar: "COMPARE", emotion: "happy",
    purpose: "LCD leader, then Anycall phones.",
    viewerFocus: "LCD vs 애니콜",
    slots: { left: "LCD · 1995", right: "애니콜", leftAsset: "props/tv", rightAsset: "props/smartphone" },
    beats: [
      { text: "역시 1990년대에", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── 1997 ─────────────────────────────────────────────────────────────
  {
    marker: "그러다 1997년 외환위기가 닥쳤어요.",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Night falls: the 1997 crisis.",
    viewerFocus: "cat on the rooftop at night",
    slots: { stage: "assets/scenes/rooftop_night.svg", who: "characters/cat_sad", anchorA: "stand", prop: "warning", propPlacement: "right", caption: "외환위기" },
  },
  {
    marker: "위기는 재벌들이 얼마나",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Debt five times equity.",
    viewerFocus: "부채 5배",
    slots: { stat: "부채 5배", anchor: "finance/debt", who: "characters/cat_surprised", caption: "30대 그룹" },
  },
  {
    marker: "너무 적은 기업에 너무 많이 걸고",
    grammar: "DIAGRAM", emotion: "urgent",
    purpose: "Few big bets → borrow → expand at any cost.",
    viewerFocus: "the debt loop",
    slots: { items: "소수에 집중|빚 늘리기|덩치 키우기", icons: "people/company|finance/loan|finance/trending_up" },
    beats: [
      { text: "빚을 마구 내서", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "덩치를 키우게", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "재벌 중에서도 손꼽히던 대우가",
    grammar: "CHAR_PROP", emotion: "sad",
    purpose: "Daewoo collapses; Samsung hit too.",
    viewerFocus: "panicked cat with loss",
    slots: { who: "characters/cat_investor_panic", prop: "finance/loss", label: "대우 붕괴" },
  },
  {
    marker: "자동차 사업인 삼성자동차는",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Samsung Motors launches into the crisis, ends up with Renault.",
    viewerFocus: "cat in the car",
    slots: { stage: "assets/scenes/car_interior.svg", who: "characters/cat_sad", anchorA: "driver", caption: "→ 르노" },
    beats: [
      { text: "삼성이 업종을 잘못 고른", importance: 0.5, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_shrug" },
    ],
  },

  // ── 갤럭시 ───────────────────────────────────────────────────────────
  {
    marker: "21세기에 삼성은 또 하나의",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Galaxy S launch; overtakes Nokia.",
    viewerFocus: "cat with phone on stage",
    slots: { stage: "assets/scenes/concert_stage.svg", who: "characters/cat_investor_phone", anchorA: "stand", caption: "갤럭시 S · 2010" },
    beats: [
      { text: "노키아를 제치고", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_happy" },
    ],
  },
  {
    marker: "이 순위는 일반 휴대폰과",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Volume counts all phones; Apple sells only smartphones.",
    viewerFocus: "all phones vs smart only",
    slots: { left: "모든 휴대폰", right: "스마트폰만", leftAsset: "props/smartphone", rightAsset: "props/trophy" },
    beats: [
      { text: "애플은 처음부터 스마트폰만", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "그런데 돈으로 따지면",
    grammar: "BUILD_UP", emotion: "surprise",
    purpose: "Apple's share of revenue and profit vs units.",
    viewerFocus: "40% / 75% / 9%",
    slots: { icons: "finance/revenue|finance/profit|props/smartphone", items: "매출 40%|이익 75%|대수 9%", who: "characters/cat_surprised" },
    beats: [
      { text: "한때 영업이익의 약 75퍼센트", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
      { text: "전 세계 휴대폰의 약 9퍼센트만", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "그래도 삼성에겐 모든 게",
    grammar: "STAT_REVEAL", emotion: "happy",
    purpose: "Revenue soars.",
    viewerFocus: "2천억 달러",
    slots: { stat: "2천억 달러", anchor: "finance/trending_up", who: "characters/cat_happy", caption: "1,340억에서" },
  },
  {
    marker: "그러다 휴대폰 업계 사상 최악의",
    grammar: "CHAR_PROP", emotion: "urgent", heroVisual: true,
    purpose: "Note 7 batteries catch fire.",
    viewerFocus: "panicked cat, warning",
    slots: { who: "characters/cat_investor_panic", prop: "props/fire", label: "노트7 발화" },
  },
  {
    marker: "250만 대를 회수하는",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "The first recall.",
    viewerFocus: "250만 대",
    slots: { stat: "250만 대", anchor: "finance/expense", who: "characters/cat_sad", caption: "리콜 · 10억 달러" },
  },
  {
    marker: "하지만 사태는 걷잡을 수 없이",
    grammar: "SOLO", emotion: "sad",
    purpose: "Samsung kills the flagship.",
    viewerFocus: "단종",
    slots: { who: "characters/cat_sad", keyword: "단종", prop: "cross" },
  },
  {
    marker: "삼성 스스로 추산한 손실은",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "The cost of the Note 7.",
    viewerFocus: "-53억 달러",
    slots: { stat: "-53억 달러", anchor: "finance/loss", who: "characters/cat_debt_burden", caption: "영업이익 손실" },
  },
  {
    marker: "비교해 보면, 최고 실적을 낸",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Note 7 cost vs a peak year.",
    viewerFocus: "350억 vs -15%",
    slots: { left: "2013: 350억$", right: "노트7: -15%", leftAsset: "finance/profit", rightAsset: "finance/loss" },
    beats: [
      { text: "노트7 한 번에", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "그런데도 2016년 삼성의 세전 이익은",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Chips carry the phone business.",
    viewerFocus: "strong cat at the gym",
    slots: { stage: "assets/scenes/gym.svg", who: "characters/cat_happy", anchorA: "stand", prop: "props/muscle_arm", propPlacement: "right", caption: "이익 +17%" },
  },

  // ── 삼성은 어떻게 돈을 버나 ──────────────────────────────────────────
  {
    marker: "휴대폰 호황이 지나고",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "New cycle: semiconductors.",
    viewerFocus: "cat with chip",
    slots: { who: "characters/cat_point_left", prop: "props/chip", label: "반도체 사이클" },
  },
  {
    marker: "삼성전자는 그룹에서 가장 큰 상장사예요.",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Division one: DS, the chip business.",
    viewerFocus: "teacher with chip",
    slots: { who: "characters/cat_teacher", prop: "props/chip", label: "DS = 반도체" },
  },
  {
    marker: "여기엔 세 부문이 있어요.",
    grammar: "ICON_TRIPLE", emotion: "neutral",
    purpose: "Memory, System LSI, Foundry.",
    viewerFocus: "three chip units",
    slots: { items: "메모리 · HBM|시스템LSI|파운드리", icons: "props/chip|props/computer_desk|worker" },
    beats: [
      { text: "시스템LSI는 리뷰", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "그리고 파운드리는", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "두 번째 사업부는 OLED와",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Display and phones divisions.",
    viewerFocus: "display, phones",
    slots: { icons: "props/tv|props/smartphone", items: "디스플레이|갤럭시 폰", who: "characters/cat_point_left" },
    beats: [
      { text: "세 번째는 MX와", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "네 번째는 영상디스플레이와",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "TVs and appliances, plus Harman.",
    viewerFocus: "TVs, Harman",
    slots: { icons: "house|props/speech_bubble", items: "TV · 냉장고|하만 오디오", carry: "yes" },
    beats: [
      { text: "그러니까 TV와 냉장고", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "오디오 회사 하만도", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "여기서 첫 번째로 흥미로운 점이",
    grammar: "COMPARE", emotion: "curious",
    purpose: "Most revenue is not most profit.",
    viewerFocus: "revenue vs profit",
    slots: { left: "최대 매출", right: "최대 이익?", leftAsset: "finance/revenue", rightAsset: "finance/profit" },
    beats: [
      { text: "늘 이익도 가장 큰 건 아니에요", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "2025년 4분기를 볼게요.",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "Company revenue in Q4 2025.",
    viewerFocus: "94조 원",
    slots: { stat: "94조 원", anchor: "finance/revenue", who: "characters/cat_talk", caption: "2025 4분기 매출" },
  },
  {
    marker: "매출은 갤럭시 기기가 가장 컸어요.",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Devices: top revenue, thin profit, then a loss.",
    viewerFocus: "top revenue vs 1.3조",
    slots: { left: "매출 1위", right: "이익 1.3조", leftAsset: "finance/revenue", rightAsset: "finance/loss" },
    beats: [
      { text: "그런데 소비자 기기 부문", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "반면 반도체는",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Chips bring almost all the profit.",
    viewerFocus: "happy cat with profit",
    slots: { who: "characters/cat_happy", prop: "finance/profit", label: "이익 = 반도체" },
  },
  {
    marker: "그런데 반전이 있어요.",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "Chips lost billions in early 2023.",
    viewerFocus: "-34억 달러",
    slots: { stat: "-34억 달러", anchor: "finance/trending_down", who: "characters/cat_sad", caption: "반도체 · 2023 1분기" },
  },
  {
    marker: "구글이나 아마존 같은",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Subscription businesses are steady.",
    viewerFocus: "phone and calendar",
    slots: { who: "characters/cat_investor_phone", prop: "props/calendar", label: "매달 꾸준히" },
  },
  {
    marker: "삼성은 달라요.",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Mass production sold at market prices.",
    viewerFocus: "mass-produce, market price",
    slots: { icons: "worker|finance/exchange", items: "대량 생산|시장 가격", who: "characters/cat_worker" },
    beats: [
      { text: "그리고 수요와 공급이", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "가격은 한 분기 만에",
    grammar: "COMPARE", emotion: "urgent",
    purpose: "Commodity swings both ways.",
    viewerFocus: "x2 x3 vs below cost",
    slots: { left: "2배, 3배", right: "원가 이하", leftAsset: "finance/trending_up", rightAsset: "finance/trending_down" },
    beats: [
      { text: "몇 달 만에 원가 아래로", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── 소송 ─────────────────────────────────────────────────────────────
  {
    marker: "그런데 정말 그게 다일까요?",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "Just the market? Then the lawsuit.",
    viewerFocus: "cat with law book",
    slots: { who: "characters/cat_think", prop: "props/book", label: "소송 · 2026" },
    beats: [
      { text: "2026년 6월 말", importance: 0.7, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_surprised" },
    ],
  },
  {
    marker: "세 회사가 구형 램 생산을",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Alleged 700% price jump for older RAM.",
    viewerFocus: "+700%?",
    slots: { stat: "+700%?", anchor: "finance/trending_up", who: "characters/cat_surprised", caption: "구형 램 가격" },
  },
  {
    marker: "회사들은 전략을 바꿨을 뿐이라고",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Their defense: a shift to HBM. No ruling yet.",
    viewerFocus: "business cat speaking",
    slots: { who: "characters/cat_business", prop: "props/speech_bubble", label: "전략일 뿐" },
    beats: [
      { text: "가격 조작이 있었는지", importance: 0.5, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_shrug" },
    ],
  },
  {
    marker: "옳고 그름을 떠나서",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Many small sellers can't move the price.",
    viewerFocus: "teacher with crowd icon",
    slots: { who: "characters/cat_teacher", prop: "people/company", label: "판매자 수백 곳" },
  },
  {
    marker: "그런데 D램 시장은 아주 집중돼",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Three firms, 90 percent.",
    viewerFocus: "90%",
    slots: { stat: "90%", anchor: "people/company", who: "characters/cat_surprised", caption: "단 세 회사" },
  },
  {
    marker: "어쨌든 램 가격이 오르면서",
    grammar: "STAT_REVEAL", emotion: "happy", heroVisual: true,
    purpose: "Q1 2026 profit already beats all of 2025.",
    viewerFocus: "57조 원",
    slots: { stat: "57조 원", anchor: "finance/profit", who: "characters/cat_happy", caption: "2026 1분기 이익" },
  },
  {
    marker: "그리고 호황은 아직 끝나지",
    grammar: "BUILD_UP", emotion: "urgent",
    purpose: "Orders for 2027 already; shortage fears.",
    viewerFocus: "orders, shortage",
    slots: { icons: "props/calendar|warning", items: "2027년 주문|공급 부족", who: "characters/cat_business" },
    beats: [
      { text: "공급 부족이 길어질까 봐", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },

  // ── 파운드리 ─────────────────────────────────────────────────────────
  {
    marker: "메모리는 대성공이에요.",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Memory wins; Foundry is the weak spot.",
    viewerFocus: "memory vs foundry",
    slots: { left: "메모리: 승리", right: "파운드리: 약점", leftAsset: "props/trophy", rightAsset: "warning" },
    beats: [
      { text: "하지만 삼성에겐 아직 약점이", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "퀄컴이나 엔비디아, 테슬라",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "Samsung + TSMC hold the foundry market.",
    viewerFocus: "~80%",
    slots: { stat: "~80%", anchor: "props/chip", who: "characters/cat_point_left", caption: "삼성 + TSMC" },
  },
  {
    marker: "의류 산업과 꽤 비슷해요.",
    grammar: "CAUSE_EFFECT", emotion: "neutral",
    purpose: "Brands design, factories make — Samsung does it for chips.",
    viewerFocus: "design → factory",
    slots: { cause: "브랜드가 설계", effect: "공장이 생산", causeIcon: "props/brain", effectIcon: "worker" },
    beats: [
      { text: "베트남 같은 나라의 공장이", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "하지만 TSMC와의 격차는 커요.",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "TSMC owns the most advanced chips.",
    viewerFocus: ">70%",
    slots: { stat: ">70%", anchor: "props/trophy", who: "characters/cat_sad", caption: "TSMC · 5나노 이하" },
  },
  {
    marker: "막대한 투자가 필요한 산업에서",
    grammar: "SOLO", emotion: "sad",
    purpose: "Number two means losses.",
    viewerFocus: "2등 = 적자",
    slots: { who: "characters/cat_debt_burden", keyword: "2등 = 적자", prop: "finance/loss" },
  },
  {
    marker: "2025년 2분기 반도체 부문",
    grammar: "COMPARE", emotion: "sad",
    purpose: "Actual chip profit vs expectations.",
    viewerFocus: "0.4조 vs 2.7조",
    slots: { left: "실제: 0.4조", right: "예상: 2.7조", leftAsset: "finance/loss", rightAsset: "finance/profit" },
    beats: [
      { text: "일부 애널리스트가 예상한", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "이 사업은 투자를 늘릴수록",
    grammar: "DIAGRAM", emotion: "urgent",
    purpose: "Invest without customers → bigger losses.",
    viewerFocus: "invest → empty fabs → loss",
    slots: { items: "투자 확대|빈 공장|손실 확대", icons: "finance/investment|cross|finance/loss" },
    beats: [
      { text: "공장을 채울 고객이 없으면", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "손실도 커져요", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "그래도 기회는 하나 있어요.",
    grammar: "CHAR_PROP", emotion: "hopeful",
    purpose: "Big tech wants a second supplier.",
    viewerFocus: "thinking cat with clover",
    slots: { who: "characters/cat_think", prop: "props/clover", label: "두 번째 공급처" },
  },
  {
    marker: "TSMC는 대만에 있고",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "Taiwan tensions.",
    viewerFocus: "worried cat, warning",
    slots: { who: "characters/cat_think", prop: "warning", label: "대만 리스크" },
  },
  {
    marker: "그래서 TSMC하고만 일하던",
    grammar: "TABLEAU", emotion: "hopeful",
    purpose: "Samsung as backup — a long climb.",
    viewerFocus: "cat on the mountain path",
    slots: { stage: "assets/scenes/mountain.svg", who: "characters/cat_worker", anchorA: "stand", caption: "갈 길이 멀다" },
  },

  // ── 휴대폰과 공장 ────────────────────────────────────────────────────
  {
    marker: "그럼 많은 분들이 쓰는 폰과",
    grammar: "STAT_REVEAL", emotion: "concern",
    purpose: "Thin phone margin.",
    viewerFocus: "~7%",
    slots: { stat: "~7%", anchor: "finance/profit", who: "characters/cat_investor_phone", caption: "휴대폰 이익률" },
  },
  {
    marker: "치열한 경쟁의 결과예요.",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Stuck in the middle: not cheapest, not priciest.",
    viewerFocus: "cheap vs premium",
    slots: { left: "최저가 아님", right: "프리미엄 아님", leftAsset: "finance/wallet", rightAsset: "props/trophy" },
    beats: [
      { text: "애플만큼 프리미엄도", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "삼성과 애플의 진짜 차이는",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "How they make things; alike on the surface.",
    viewerFocus: "cat with worker icon",
    slots: { who: "characters/cat_think", prop: "worker", label: "만드는 방식" },
    beats: [
      { text: "겉보기엔 비슷해요", importance: 0.5, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_talk" },
    ],
  },
  {
    marker: "하지만 애플은 조립을",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Apple outsources; Samsung owns factories.",
    viewerFocus: "outsource vs own",
    slots: { left: "애플: 외주", right: "삼성: 자체 공장", leftAsset: "people/company", rightAsset: "worker" },
    beats: [
      { text: "삼성은 베트남을 비롯한", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "2025년 말까지 삼성이 베트남에",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "Investment in Vietnam.",
    viewerFocus: "240억 달러",
    slots: { stat: "240억 달러", anchor: "finance/investment", who: "characters/cat_business", caption: "베트남 투자" },
  },
  {
    marker: "2025년 베트남 삼성 법인들의",
    grammar: "BUILD_UP", emotion: "surprise",
    purpose: "Revenue in Vietnam vs its GDP.",
    viewerFocus: "620억 달러, GDP 12%",
    slots: { icons: "finance/revenue|finance/bank", items: "매출 620억$|GDP의 12%", who: "characters/cat_happy" },
    beats: [
      { text: "베트남 GDP의 약 12퍼센트", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "이 차이는 재무제표에도",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "Fixed assets share.",
    viewerFocus: "30%",
    slots: { stat: "30%", anchor: "worker", who: "characters/cat_teacher", caption: "유형자산 비중" },
  },
  {
    marker: "순수 제조업치곤",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Steelmaker ~half vs Apple 13%.",
    viewerFocus: "steel vs Apple",
    slots: { left: "철강: ~50%", right: "애플: 13%", leftAsset: "worker", rightAsset: "people/company" },
    beats: [
      { text: "하지만 조립을 전부 외주로", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "그런데 삼성도 2019년부터",
    grammar: "CAUSE_EFFECT", emotion: "neutral",
    purpose: "Cheap phones handed to Chinese ODMs.",
    viewerFocus: "cheap phones → China",
    slots: { cause: "저가폰", effect: "중국에서 생산", causeIcon: "finance/wallet", effectIcon: "worker" },
    beats: [
      { text: "ODM이라는 방식인데", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "2024년엔 삼성 폰의",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "Share of phones made by ODMs.",
    viewerFocus: "20~25%",
    slots: { stat: "20~25%", anchor: "props/smartphone", who: "characters/cat_think", caption: "갤럭시 A · ODM" },
  },
  {
    marker: "의미심장한 대목이에요.",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "Samsung adopting Apple's cost logic.",
    viewerFocus: "thinking cat with budget",
    slots: { who: "characters/cat_think", prop: "props/smartphone", label: "애플식 논리" },
  },

  // ── 경쟁사에 팔기 ────────────────────────────────────────────────────
  {
    marker: "그럼 애플은 삼성에게서",
    grammar: "VISUAL_METAPHOR", emotion: "sarcastic",
    purpose: "Apple doesn't learn — it buys.",
    viewerFocus: "learn vs buy",
    slots: { setup: "배운다?", payoff: "그냥 산다", leftAsset: "props/book", rightAsset: "finance/wallet" },
    beats: [
      { text: "그냥 사죠", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "삼성디스플레이는 세계 최고의",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "OLED leader that supplies the iPhone.",
    viewerFocus: "leader vs supplier",
    slots: { left: "OLED 1위", right: "아이폰 공급", leftAsset: "props/trophy", rightAsset: "props/smartphone" },
    beats: [
      { text: "수년간 아이폰의 주요", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "저는 이런 게 궁금해요.",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "What if Samsung sold Apple worse screens?",
    viewerFocus: "thinking cat at the café",
    slots: { stage: "assets/scenes/cafe.svg", who: "characters/cat_think", anchorA: "counter_left", prop: "props/thought_bubble", propPlacement: "right", caption: "나쁜 화면?" },
  },
  {
    marker: "삼성의 디스플레이 매출은",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "Would Galaxy gains cover lost Apple orders? Ask the viewer.",
    viewerFocus: "7.5조 원 at risk?",
    slots: { who: "characters/cat_shrug", prop: "finance/money", label: "7.5조 원 걸고?" },
    beats: [
      { text: "여러분 생각은 어때요?", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_think" },
    ],
  },
  {
    marker: "어쨌든 삼성은 전자기기에",
    grammar: "COMPARE", emotion: "happy",
    purpose: "Earns from both ends.",
    viewerFocus: "own products vs parts to rivals",
    slots: { left: "자사 제품", right: "경쟁사에 부품", leftAsset: "props/smartphone", rightAsset: "finance/exchange" },
    beats: [
      { text: "경쟁사에 부품도 팔면서", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "오디오 사업인 하만은",
    grammar: "SOLO", emotion: "neutral",
    purpose: "Skip Harman.",
    viewerFocus: "하만은 패스",
    slots: { who: "characters/cat_shrug", keyword: "하만은 패스", prop: "props/speech_bubble" },
  },

  // ── 한국 경제 안의 삼성 ──────────────────────────────────────────────
  {
    marker: "그럼 삼성은 한국 경제 안에서",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Half of Korea's 2024 growth.",
    viewerFocus: "½",
    slots: { stat: "½", anchor: "finance/trending_up", who: "characters/cat_surprised", caption: "2024년 성장의" },
  },
  {
    marker: "그 무게는 일상 구석구석에",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Phones, insurance: Samsung in daily life.",
    viewerFocus: "cat with phone at the store",
    slots: { stage: "assets/scenes/supermarket.svg", who: "characters/cat_investor_phone", anchorA: "counter", caption: "갤럭시 · 삼성생명" },
  },
  {
    marker: "배를 타면 삼성이 만든 배일 수",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Ships, Everland.",
    viewerFocus: "cat in the park",
    slots: { stage: "assets/scenes/park.svg", who: "characters/cat_happy", anchorA: "stand", prop: "props/ship", propPlacement: "right", caption: "배 · 에버랜드" },
  },
  {
    marker: "90년 가까이 이어 오며",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Almost 90 years across key industries.",
    viewerFocus: "four industries",
    slots: { icons: "worker|props/ship|finance/bank|props/chip", items: "건설|조선|금융|반도체", who: "characters/cat_point_left" },
    beats: [
      { text: "조선,", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "금융, 그리고", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "전자와 반도체", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "그래서 다른 나라에선 보기 힘든",
    grammar: "SOLO", emotion: "happy",
    purpose: "The Samsung man dream.",
    viewerFocus: "삼성맨",
    slots: { who: "characters/cat_business", keyword: "삼성맨", prop: "props/trophy" },
  },
  {
    marker: "청년들, 특히 부모님들에게",
    grammar: "TABLEAU", emotion: "hopeful",
    purpose: "Parents' dream; 200,000+ applicants.",
    viewerFocus: "parents at the dinner table",
    slots: { stage: "assets/scenes/dinner_table.svg", who: "characters/cat_dad", anchorA: "seat_left", seatB: "mom", anchorB: "seat_right", caption: "매년 20만+ 지원" },
  },
  {
    marker: "떨어진 사람들은",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "The unspoken career ladder.",
    viewerFocus: "Samsung → Hyundai, LG",
    slots: { icons: "props/trophy|company", items: "삼성|현대 · LG", who: "characters/cat_worker" },
    beats: [
      { text: "다음은 현대나 LG", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "그 아래가 중소기업이에요.",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Small firms seen as failure.",
    viewerFocus: "sad cat in the bedroom",
    slots: { stage: "assets/scenes/bedroom.svg", who: "characters/cat_sad", anchorA: "bed", caption: "실패처럼 여겨짐" },
  },

  // ── 법 위의 재벌 ─────────────────────────────────────────────────────
  {
    marker: "법 위에 선 재벌 권력은",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "A feature of the whole system.",
    viewerFocus: "business cat with law book",
    slots: { who: "characters/cat_business", prop: "props/book", label: "법 위에?" },
  },
  {
    marker: "2014년, 대한항공 조현아 부사장은",
    grammar: "TABLEAU", emotion: "sarcastic",
    purpose: "Nut rage.",
    viewerFocus: "executive at the airport",
    slots: { stage: "assets/scenes/airport.svg", who: "characters/cat_investor_panic", anchorA: "stand", caption: "땅콩 회항 · 2014" },
  },
  {
    marker: "이륙하려던 비행기를",
    grammar: "CHAR_PROP", emotion: "surprise",
    purpose: "Plane turned back to the gate.",
    viewerFocus: "surprised cat, cross",
    slots: { who: "characters/cat_surprised", prop: "cross", label: "게이트로 회항" },
  },
  {
    marker: "대중은 분노했어요.",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Public fury at chaebol privilege.",
    viewerFocus: "cat on the street",
    slots: { stage: "assets/scenes/street.svg", who: "characters/cat_surprised", anchorA: "sidewalk", prop: "warning", propPlacement: "right", caption: "대중의 분노" },
  },
  {
    marker: "가장 무거운 혐의는",
    grammar: "COMPARE", emotion: "sarcastic",
    purpose: "Max sentence vs time served.",
    viewerFocus: "10 yrs vs 5 months",
    slots: { left: "최대 10년", right: "약 5개월 만에", leftAsset: "props/hourglass", rightAsset: "props/calendar" },
    beats: [
      { text: "하지만 선고는 1년", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "훨씬 더 참혹했던 건 2014년 세월호",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "Sewol: 476 aboard, more than 300 dead.",
    viewerFocus: "300+",
    slots: { stat: "300+", anchor: "warning", who: "characters/cat_sad", caption: "세월호 · 2014" },
  },
  {
    marker: "과적은 선사를 소유한",
    grammar: "CAUSE_EFFECT", emotion: "sad",
    purpose: "Profit first, bribed inspections.",
    viewerFocus: "profit → bribes",
    slots: { cause: "이익 우선", effect: "뇌물과 묵인", causeIcon: "finance/profit", effectIcon: "finance/money" },
    beats: [
      { text: "이후 수사에선", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "두 사건 모두 삼성 이야기는",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "It's the system, not one person.",
    viewerFocus: "teacher with warning",
    slots: { who: "characters/cat_teacher", prop: "warning", label: "시스템의 문제" },
  },
  {
    marker: "2017년, 삼성 이재용 부회장은",
    grammar: "TABLEAU", emotion: "sarcastic",
    purpose: "Five years, halved and suspended.",
    viewerFocus: "executive in court",
    slots: { stage: "assets/scenes/courtroom.svg", who: "characters/cat_business", anchorA: "stand", caption: "5년 → 절반" },
    beats: [
      { text: "그런데 1년 뒤", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_shrug" },
    ],
  },
  {
    marker: "재벌 개혁을 강하게 내걸었던 문재인",
    grammar: "CHAR_PROP", emotion: "sad",
    purpose: "Moon turns to the chaebol in the 2018 slowdown.",
    viewerFocus: "shrugging cat, trend down",
    slots: { who: "characters/cat_shrug", prop: "finance/trending_down", label: "2018 경기 둔화" },
  },
  {
    marker: "특히 삼성이 전후의 가난에서",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Young people are angrier.",
    viewerFocus: "young cat on the platform",
    slots: { stage: "assets/scenes/subway_platform.svg", who: "characters/cat_sad", anchorA: "stand", caption: "청년의 분노" },
  },
  {
    marker: "그래도 한국인 대다수는",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "70% backed a pardon.",
    viewerFocus: "70%",
    slots: { stat: "70%", anchor: "success", who: "characters/cat_surprised", caption: "사면 찬성 · 2022" },
  },
  {
    marker: "재벌 총수가 죄를 짓고",
    grammar: "VISUAL_METAPHOR", emotion: "neutral",
    purpose: "Hate the crime, but Samsung = Korea.",
    viewerFocus: "crime vs stability",
    slots: { setup: "죄는 싫지만", payoff: "삼성 = 한국", leftAsset: "cross", rightAsset: "success" },
    beats: [
      { text: "삼성이 건강해야", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "두 대통령이 이 고리를",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Park Geun-hye and Moon both tried.",
    viewerFocus: "Park vs Moon",
    slots: { left: "박근혜 · 2012", right: "문재인", leftAsset: "cross", rightAsset: "cross" },
    beats: [
      { text: "그리고 그녀를", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "하지만 이병철이 대구에 건어물 가게를",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Nearly a century on, the system is intact.",
    viewerFocus: "founder with hourglass",
    slots: { who: "characters/cat_business", prop: "props/hourglass", label: "여전히 그대로" },
  },
  {
    marker: "삼성은 그냥 한국 기업이 아니에요.",
    grammar: "DIAGRAM", emotion: "concern",
    purpose: "Government, courts, public follow one rule.",
    viewerFocus: "three institutions",
    slots: { items: "정부|법원|여론", icons: "finance/bank|props/book|people/company" },
    beats: [
      { text: "법원도", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "여론도", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },

  // ── 재무 ─────────────────────────────────────────────────────────────
  {
    marker: "그럼 삼성의 재무 상태엔",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "Any red flags? Look at the debt.",
    viewerFocus: "cat with debt icon",
    slots: { who: "characters/cat_think", prop: "finance/debt", label: "빚을 보자" },
  },
  {
    marker: "2026년 중반 기준, 삼성전자의",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Debt-to-equity 0.04.",
    viewerFocus: "0.04",
    slots: { stat: "0.04", anchor: "finance/debt", who: "characters/cat_surprised", caption: "부채/자기자본" },
  },
  {
    marker: "단기 부채는 약 97억 5천만 달러",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "The balance sheet numbers.",
    viewerFocus: "debt card",
    slots: { title: "2026년 중반", body: "단기 97.5억 · 장기 49억 · 자본 3,690억 달러" },
  },
  {
    marker: "지난 10년간 이 비율의",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "Samsung vs the hardware industry.",
    viewerFocus: "0.06 vs 0.28",
    slots: { left: "삼성: 0.06", right: "업계: 0.28", leftAsset: "finance/savings", rightAsset: "finance/debt" },
    beats: [
      { text: "전 세계 하드웨어 기술", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "인텔이나 마이크론 같은",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Rivals borrow; Samsung pays cash.",
    viewerFocus: "borrow vs cash",
    slots: { left: "경쟁사: 대출", right: "삼성: 현금", leftAsset: "finance/loan", rightAsset: "finance/savings" },
    beats: [
      { text: "삼성은 거의 모든 증설을", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "1997년 위기 기억나세요?",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "Callback: 519% in 1997.",
    viewerFocus: "519%",
    slots: { stat: "519%", anchor: "finance/debt", who: "characters/cat_debt_burden", caption: "부채비율 · 1997" },
  },
  {
    marker: "IMF 구제금융의 압박 속에서",
    grammar: "VISUAL_METAPHOR", emotion: "neutral",
    purpose: "Forced down to 200% in two years.",
    viewerFocus: "519% → 200%",
    slots: { setup: "519%", payoff: "200%", leftAsset: "finance/trending_up", rightAsset: "finance/trending_down" },
    beats: [
      { text: "200퍼센트로 낮추라고", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "밖에서 강요된 그 규율은",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Discipline became culture.",
    viewerFocus: "teacher with book",
    slots: { who: "characters/cat_teacher", prop: "props/book", label: "규율 → 문화" },
  },
  {
    marker: "그래서 삼성은 분기마다",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Survived the slump without a fire sale.",
    viewerFocus: "cool cat, strong arm",
    slots: { who: "characters/cat_sunglasses", prop: "props/muscle_arm", label: "헐값 매각 없음" },
  },
  {
    marker: "그리고 사이클이 돌아서자",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "One of the biggest winners.",
    viewerFocus: "cat in the stadium with trophy",
    slots: { stage: "assets/scenes/stadium.svg", who: "characters/cat_happy", anchorA: "stand", prop: "props/trophy", propPlacement: "right", caption: "최대 수혜자" },
  },
  {
    marker: "1938년 건어물 가게에서",
    grammar: "VISUAL_METAPHOR", emotion: "happy",
    purpose: "Close the loop: dried fish to AI chips.",
    viewerFocus: "fish shop → chip",
    slots: { setup: "건어물 · 1938", payoff: "AI 칩 · 2026", leftAsset: "props/fish", rightAsset: "props/chip" },
    beats: [
      { text: "AI 서버 속 작은 칩까지", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
];
