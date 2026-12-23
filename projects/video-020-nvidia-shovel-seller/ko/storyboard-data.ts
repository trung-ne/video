// Lean — "여러분 대신 엔비디아를 파헤쳐 봤어요", Korean version.
// Translated from video-020-en-nvidia-shovel-seller (EN) via /translate-video; notes: translation-notes.ko.md.
// Voiced by Edge ko-KR-InJoonNeural (--voice ko-KR-InJoonNeural --lang ko).
// Look: same direction as the EN cut — VISUAL_STYLE "icon", props/chip carries the story, each stage once,
// hook image (dig for gold vs sell shovels) returns at the end. Dialogue scenes run without a stage
// (the EN cut's bank/factory anchors collided).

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
  // ── 콜드 오픈 ────────────────────────────────────────────────────────
  {
    marker: "1997년, 이 회사 통장에는",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Hook: one month of payroll from death.",
    viewerFocus: "한 달",
    slots: { stat: "한 달", anchor: "finance/wallet", who: "characters/cat_surprised", caption: "1997 · 남은 월급" },
  },
  {
    marker: "그런데 지금은 지구에서",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Now near the top of the world.",
    viewerFocus: "cat with trophy",
    slots: { who: "characters/cat_sunglasses", prop: "props/trophy", label: "시총 최상위" },
  },
  {
    marker: "챗GPT에게 질문하고,",
    grammar: "BUILD_UP", emotion: "curious",
    purpose: "Everyday things that run on its chips.",
    viewerFocus: "chat, AI video, gaming",
    slots: { icons: "props/smartphone|props/brain|props/tv", items: "챗GPT|AI 영상|게임", who: "characters/cat_think" },
    beats: [
      { text: "AI가 만든 영상을 보고", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "노트북으로 게임을 할 때도요", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "그 과정 어딘가에서",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "One chip behind all of it.",
    viewerFocus: "the chip",
    slots: { who: "characters/cat_point_left", prop: "props/chip", label: "쉬지 않는 칩" },
  },
  {
    marker: "그 회사가 바로 엔비디아예요.",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Channel ident in the library.",
    viewerFocus: "host with the book",
    slots: { stage: "assets/scenes/library.svg", who: "host", anchorA: "table", prop: "props/book", propPlacement: "right", caption: "엔비디아" },
  },
  {
    marker: "제가 보기에 엔비디아는",
    grammar: "VISUAL_METAPHOR", emotion: "curious",
    purpose: "Gold rush: miners vs shovel sellers.",
    viewerFocus: "dig vs sell shovels",
    slots: { setup: "금 캐기", payoff: "삽 팔기", leftAsset: "worker", rightAsset: "finance/revenue" },
    beats: [
      { text: "그 사람들에게 삽을 판", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "늘 그렇듯 이 영상은",
    grammar: "SOLO", emotion: "neutral",
    purpose: "Disclaimer.",
    viewerFocus: "정보 제공용",
    slots: { who: "characters/cat_think", keyword: "정보 제공용", prop: "finance/warning" },
  },

  // ── 1993년, 데니스 ───────────────────────────────────────────────────
  {
    marker: "엔비디아의 이야기는 1993년,",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Three engineers at a cheap diner.",
    viewerFocus: "founders at the diner table",
    slots: { stage: "assets/scenes/restaurant.svg", who: "jensen", anchorA: "seat_left", seatB: "characters/cat_think", anchorB: "seat_right", caption: "데니스 · 1993" },
  },
  {
    marker: "그들의 이름은 젠슨 황,",
    grammar: "ICON_TRIPLE", emotion: "neutral",
    purpose: "The three founders.",
    viewerFocus: "three names",
    slots: { items: "젠슨 황|말라코스키|커티스 프리엠", icons: "people/person|people/person|people/person" },
    beats: [
      { text: "크리스 말라코스키", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "커티스 프리엠이에요", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "이들이 주목한 건",
    grammar: "COMPARE", emotion: "curious",
    purpose: "PCs: rare at home, mostly in offices.",
    viewerFocus: "home vs office",
    slots: { left: "집엔 드묾", right: "사무실용", leftAsset: "finance/house", rightAsset: "people/company" },
    beats: [
      { text: "주로 사무실이나 대기업에서나", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "하지만 세 사람은 PC 시대가",
    grammar: "CHAR_PROP", emotion: "hopeful",
    purpose: "The niche: 3D graphics for games.",
    viewerFocus: "cat with the screen",
    slots: { who: "jensen", prop: "props/tv", label: "게임용 3D" },
  },
  {
    marker: "당시 컴퓨터는 업무용이라",
    grammar: "TABLEAU", emotion: "sarcastic",
    purpose: "Dull work machines.",
    viewerFocus: "bored cat at a desk",
    slots: { stage: "assets/scenes/office_desk.svg", who: "characters/cat_shrug", anchorA: "desk", caption: "밋밋한 PC" },
  },
  {
    marker: "게임은 기술적으로 만들기 어려웠지만,",
    grammar: "COMPARE", emotion: "curious",
    purpose: "Hard to build, but they sell.",
    viewerFocus: "hard vs sells",
    slots: { left: "만들기 어려움", right: "잘 팔림", leftAsset: "props/brain", rightAsset: "finance/revenue" },
    beats: [
      { text: "정말 잘 팔렸어요", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "대담한 아이디어였지만",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "Only $40K to start.",
    viewerFocus: "4만 달러",
    slots: { stat: "$4만", anchor: "finance/wallet", who: "characters/cat_sad", caption: "턱없이 부족" },
  },

  // ── 세쿼이아 ─────────────────────────────────────────────────────────
  {
    marker: "그래서 젠슨은 옛 인맥을",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Introduced to Don Valentine of Sequoia.",
    viewerFocus: "Jensen meets the investor",
    slots: { stage: "assets/scenes/boardroom.svg", who: "jensen", anchorA: "seat_left", seatB: "valentine", anchorB: "seat_right", caption: "세쿼이아 캐피털" },
  },
  {
    marker: "젠슨은 나중에 너무 긴장해서",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "A shaky pitch, funded anyway.",
    viewerFocus: "nervous cat",
    slots: { who: "characters/cat_surprised", prop: "props/hourglass", label: "떨린 발표" },
    beats: [
      { text: "그래도 세쿼이아는 투자했어요", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_happy" },
    ],
  },
  {
    marker: "일부 기록에 따르면",
    grammar: "DIALOGUE_QA", emotion: "sarcastic",
    purpose: "Valentine's warning.",
    viewerFocus: "investor warns founder",
    slots: { asker: "valentine", answerer: "jensen", askerText: "잃으면 끝이오.", answererText: "명심할게요." },
    beats: [
      { text: "내 돈을 잃으면", importance: 0.7, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },

  // ── NV1 실패 → 30일 ──────────────────────────────────────────────────
  {
    marker: "자금을 확보한 엔비디아는",
    grammar: "CHAR_PROP", emotion: "hopeful",
    purpose: "First product: NV1, 1995.",
    viewerFocus: "the NV1 chip",
    slots: { who: "characters/cat_happy", prop: "props/chip", label: "NV1 · 1995" },
  },
  {
    marker: "결과는 완전한 실패였어요.",
    grammar: "BUILD_UP", emotion: "surprise",
    purpose: "250K shipped, 249K back, <1% sold.",
    viewerFocus: "25만 / 24.9만 / 1% 미만",
    slots: { icons: "props/chip|finance/loss|cross", items: "25만 개 출하|24.9만 반품|판매 1% 미만", who: "characters/cat_surprised" },
    beats: [
      { text: "잘 알려진 이야기로는", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
      { text: "실제로 팔린 건", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "이 실패로 회사는",
    grammar: "CAUSE_EFFECT", emotion: "sad",
    purpose: "Sega deal gone, layoffs.",
    viewerFocus: "deal off → layoffs",
    slots: { cause: "세가 계약 취소", effect: "대량 해고", causeIcon: "cross", effectIcon: "worker" },
    beats: [
      { text: "엔비디아는 직원을 대거", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "1997년, 구원 투수 같은",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "Callback to the hook: one month left.",
    viewerFocus: "한 달",
    slots: { stat: "한 달", anchor: "props/hourglass", who: "characters/cat_sad", caption: "리바 128 · 1997" },
  },
  {
    marker: "그때 엔비디아가 지금도 쓰는",
    grammar: "SOLO", emotion: "urgent",
    purpose: "The motto: 30 days from going out of business.",
    viewerFocus: "망하기 30일 전",
    slots: { who: "characters/cat_surprised", keyword: "망하기 30일 전", prop: "props/calendar" },
  },
  {
    marker: "이건 회사 문화가 됐어요.",
    grammar: "CHAR_PROP", emotion: "urgent",
    purpose: "Act as if you could die tomorrow.",
    viewerFocus: "fire under the cat",
    slots: { who: "characters/cat_point_left", prop: "props/fire", label: "안주 금지" },
  },
  {
    marker: "다행히 이번에는",
    grammar: "STAT_REVEAL", emotion: "happy",
    purpose: "RIVA 128 sells a million in four months.",
    viewerFocus: "100만 개",
    slots: { stat: "100만 개", anchor: "finance/trending_up", who: "characters/cat_happy", caption: "넉 달 만에" },
  },
  {
    marker: "하지만 그 시절 가장 큰 이정표는",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "GeForce 256 coins the GPU.",
    viewerFocus: "the first GPU",
    slots: { who: "characters/cat_teacher", prop: "props/chip", label: "최초의 GPU" },
  },
  {
    marker: "2000년대 내내 엔비디아는",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Gaming dominance, the first Xbox.",
    viewerFocus: "kid gaming on the sofa",
    slots: { stage: "assets/scenes/living_room.svg", who: "characters/cat_child_boy", anchorA: "sofa_left", prop: "props/tv", propPlacement: "right", caption: "첫 엑스박스" },
  },
  {
    marker: "그런데 서서히 함정에",
    grammar: "SOLO", emotion: "concern",
    purpose: "Boxed in as a gamer-chip company.",
    viewerFocus: "게이머용 칩",
    slots: { who: "characters/cat_shrug", keyword: "게이머용 칩", prop: "warning" },
  },
  {
    marker: "인텔, AMD와의 경쟁이",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Stuck next to two giants.",
    viewerFocus: "giants vs Nvidia",
    slots: { left: "인텔 · AMD", right: "엔비디아", leftAsset: "people/company", rightAsset: "props/chip" },
    beats: [
      { text: "새로운 무언가가 필요했죠", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── 쿠다 ─────────────────────────────────────────────────────────────
  {
    marker: "그래서 2006년, 엔비디아는",
    grammar: "CAUSE_EFFECT", emotion: "hopeful",
    purpose: "CUDA turns game GPUs into science tools.",
    viewerFocus: "game GPU → science",
    slots: { cause: "게임용 GPU", effect: "CUDA · 과학", causeIcon: "props/tv", effectIcon: "props/brain" },
    beats: [
      { text: "일반적인 과학 계산에", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "이게 중요해요.",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "CPU = one brilliant professor.",
    viewerFocus: "professor at the board",
    slots: { stage: "assets/scenes/classroom.svg", who: "characters/cat_teacher", anchorA: "board", caption: "CPU = 교수" },
  },
  {
    marker: "GPU는 초등학생 수천 명으로",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "GPU = thousands of kids doing simple sums.",
    viewerFocus: "school kid with the school",
    slots: { who: "characters/cat_child_school", prop: "props/school", label: "초등학생 수천 명" },
  },
  {
    marker: "작은 조각으로 쪼갤 수 있는",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "The army wins on parallel problems — like AI.",
    viewerFocus: "professor vs army",
    slots: { left: "교수 한 명", right: "100배 빠름", leftAsset: "props/book", rightAsset: "props/school" },
    beats: [
      { text: "이 군대가 교수보다", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "2006년 이후 엔비디아는",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Years of planting, no harvest.",
    viewerFocus: "cat working the field",
    slots: { stage: "assets/scenes/farm_field.svg", who: "characters/cat_worker", anchorA: "stand", caption: "이익은 아직" },
  },
  {
    marker: "대학 연구자들이",
    grammar: "DIAGRAM", emotion: "hopeful",
    purpose: "GPU + CUDA → deep learning.",
    viewerFocus: "GPU, CUDA, deep learning",
    slots: { items: "GPU|+ CUDA|딥러닝", icons: "props/chip|props/book|props/brain" },
    beats: [
      { text: "쿠다가 인공 신경망", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "딥러닝 속도가", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "결정적인 순간은",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Winning the big competition.",
    viewerFocus: "cat with the trophy in the stadium",
    slots: { stage: "assets/scenes/stadium.svg", who: "characters/cat_sunglasses", anchorA: "stand", prop: "props/trophy", propPlacement: "right", caption: "2012 우승" },
  },
  {
    marker: "1999년의 GPU, 2006년의 쿠다.",
    grammar: "BUILD_UP", emotion: "happy",
    purpose: "1999 GPU + 2006 CUDA finally pay off.",
    viewerFocus: "seeds → payoff",
    slots: { icons: "props/chip|props/book|finance/profit", items: "1999 GPU|2006 CUDA|결실" },
    beats: [
      { text: "2006년의 쿠다", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "드디어 열매를", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "그다음은 다 아시죠.",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "ChatGPT starts the race for computing power.",
    viewerFocus: "2022",
    slots: { stat: "2022", anchor: "props/smartphone", who: "characters/cat_surprised", caption: "AI 경쟁" },
  },
  {
    marker: "매출이 폭발했어요.",
    grammar: "PHOTO_EVIDENCE", emotion: "happy", photoTreatment: "full_bleed",
    purpose: "A real rising chart carries the boom.",
    viewerFocus: "a chart going up",
    slots: { photo: "backgrounds/trading_workstation.jpg" },
  },

  // ── AI에 왜 칩이 필요할까 ────────────────────────────────────────────
  {
    marker: "엔비디아가 돈을 어떻게 버는지",
    grammar: "SOLO", emotion: "curious",
    purpose: "Chapter turn: why AI needs chips.",
    viewerFocus: "왜 칩일까?",
    slots: { who: "characters/cat_think", keyword: "왜 칩일까?", prop: "props/chip" },
  },
  {
    marker: "전통적인 소프트웨어에서는",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Rules vs learning from examples.",
    viewerFocus: "rules vs examples",
    slots: { left: "A면 B", right: "패턴 학습", leftAsset: "props/book", rightAsset: "props/brain" },
    beats: [
      { text: "머신러닝은 정반대예요", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "AI에게 고양이를 알아보게",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Millions of cat photos.",
    viewerFocus: "cat with a photo frame",
    slots: { who: "characters/cat_happy", prop: "props/photo_frame", label: "사진 수백만 장" },
  },
  {
    marker: "틀리게 추측할 때마다",
    grammar: "CAUSE_EFFECT", emotion: "neutral",
    purpose: "Wrong guess → nudge the weights.",
    viewerFocus: "wrong → nudge",
    slots: { cause: "틀린 추측", effect: "가중치 조정", causeIcon: "cross", effectIcon: "finance/exchange" },
    beats: [
      { text: "가중치라고 부르는", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "AI 모델에는 이런 숫자가",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Billions of numbers, trillions of tweaks.",
    viewerFocus: "수십억",
    slots: { stat: "수십억", anchor: "props/brain", who: "characters/cat_think", caption: "수조 번 조정" },
  },
  {
    marker: "한 단계 한 단계는",
    grammar: "BUILD_UP", emotion: "curious",
    purpose: "Simple math, repeated endlessly — enter the GPU.",
    viewerFocus: "simple → repeated → GPU",
    slots: { icons: "plus|props/hourglass|props/chip", items: "단순 계산|무한 반복|GPU 등장", who: "characters/cat_point_left" },
    beats: [
      { text: "하지만 그걸 어마어마하게", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "바로 여기서 GPU가", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "GPU는 원래 게임 화면을",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Millions of pixels per frame.",
    viewerFocus: "kid gaming in the bedroom",
    slots: { stage: "assets/scenes/bedroom.svg", who: "characters/cat_child_girl", anchorA: "floor", prop: "props/tv", propPlacement: "right", caption: "픽셀 수백만 개" },
  },
  {
    marker: "그래서 엔지니어들은 GPU 안에",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Thousands of cores = parallel computing.",
    viewerFocus: "the chip",
    slots: { who: "characters/cat_teacher", prop: "props/chip", label: "병렬 컴퓨팅" },
  },
  {
    marker: "AI에 딱 맞는 방식이에요.",
    grammar: "TABLEAU", emotion: "urgent",
    purpose: "Everyone scrambles to buy Nvidia GPUs.",
    viewerFocus: "buyer at the counter",
    slots: { stage: "assets/scenes/shop_counter.svg", who: "characters/cat_investor_phone", anchorA: "counter_left", prop: "props/chip", propPlacement: "right", caption: "GPU 주세요!" },
  },
  {
    marker: "그럼 제가 계속 말하는",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "Define computing power.",
    viewerFocus: "question → answer",
    slots: { q: "컴퓨팅 파워?", a: "초당 계산 횟수", who: "characters/cat_think" },
    beats: [
      { text: "쉽게 말하면, 1초에", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "챗GPT 같은 모델을",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "Laptop: thousands of years. GPUs: weeks.",
    viewerFocus: "천 년 vs 몇 주",
    slots: { left: "노트북: 천 년", right: "GPU: 몇 주", leftAsset: "props/hourglass", rightAsset: "props/chip" },
    beats: [
      { text: "엔비디아 GPU 수만 개를", importance: 0.7, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "컴퓨팅 파워가 모델을",
    grammar: "CHAR_PROP", emotion: "urgent",
    purpose: "First to ship wins.",
    viewerFocus: "cat with trophy",
    slots: { who: "characters/cat_sunglasses", prop: "props/trophy", label: "먼저 내면 승리" },
  },
  {
    marker: "학습이 끝난 뒤에도,",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Every question still costs compute.",
    viewerFocus: "cat typing on the phone at a cafe",
    slots: { stage: "assets/scenes/cafe.svg", who: "characters/cat_investor_phone", anchorA: "counter_left", caption: "계산 수십억 번" },
  },
  {
    marker: "한 추정에 따르면,",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Eight GPUs per answer; bottomless demand.",
    viewerFocus: "GPU 8개",
    slots: { stat: "GPU 8개", anchor: "props/chip", who: "characters/cat_surprised", caption: "질문 하나당" },
  },

  // ── 데이터센터 ───────────────────────────────────────────────────────
  {
    marker: "이제 사업 자체를 볼게요.",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Chapter turn: the business, segment one.",
    viewerFocus: "cat with the building",
    slots: { who: "characters/cat_business", prop: "people/company", label: "데이터센터" },
  },
  {
    marker: "이 부문의 본질은",
    grammar: "CAUSE_EFFECT", emotion: "neutral",
    purpose: "Chips, named after where they go.",
    viewerFocus: "chips → data centers",
    slots: { cause: "칩", effect: "데이터센터", causeIcon: "props/chip", effectIcon: "people/company" },
    beats: [
      { text: "하지만 엔비디아는 그 칩이", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "데이터센터는 서버로 가득 찬",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Huge buildings where AI lives.",
    viewerFocus: "worker at the giant build",
    slots: { stage: "assets/scenes/construction.svg", who: "characters/cat_worker", anchorA: "stand", caption: "거대한 건물" },
  },
  {
    marker: "엔비디아는 이들에게 GPU를",
    grammar: "POLICY_LIST", emotion: "neutral",
    purpose: "Who buys.",
    viewerFocus: "four buyer types",
    slots: { items: "클라우드|AI 연구소|기업|정부", icons: "people/company|props/brain|finance/portfolio|finance/bank" },
    beats: [
      { text: "AI 연구소", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "일반 기업", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "그리고 정부예요", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "2026년 1월에 끝난 회계연도에,",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "$193.7B, +68%, 90% of revenue.",
    viewerFocus: "$1,937억",
    slots: { stat: "$1,937억", anchor: "finance/trending_up", who: "characters/cat_surprised", caption: "+68% · 매출 90%" },
  },
  {
    marker: "90퍼센트예요. 게이머용",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "From gamer cards to AI infrastructure.",
    viewerFocus: "gamer cards vs AI infra",
    slots: { left: "게이머용 카드", right: "AI 인프라", leftAsset: "props/tv", rightAsset: "props/chip" },
    beats: [
      { text: "이제는 사실상 AI 인프라를", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "데이터센터 사업에는 매출원이",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "GPUs and networking.",
    viewerFocus: "GPUs vs networking",
    slots: { left: "GPU", right: "네트워킹", leftAsset: "props/chip", rightAsset: "finance/exchange" },
    beats: [
      { text: "둘째는 네트워킹 장비예요", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "네트워킹만으로도",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "~$15B a quarter, tripled.",
    viewerFocus: "~$150억",
    slots: { stat: "~$150억", anchor: "finance/revenue", who: "characters/cat_surprised", caption: "한 분기 · 3배" },
  },
  {
    marker: "이게 왜 그렇게 중요할까요?",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "The real problem: chips must talk fast.",
    viewerFocus: "why → chips must talk",
    slots: { q: "왜 네트워킹?", a: "칩끼리 대화", who: "characters/cat_think" },
    beats: [
      { text: "진짜 문제는 서로", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "AI 모델은 너무 커서",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Huge model, split up, results swapped.",
    viewerFocus: "model → split → swap",
    slots: { icons: "props/brain|props/chip|finance/exchange", items: "거대 모델|쪼개기|결과 교환" },
    beats: [
      { text: "그래서 쪼개서 나눠요", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "중간 결과를 끊임없이", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "연결이 느리면,",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Slow links: everyone waits.",
    viewerFocus: "cat waiting on the platform",
    slots: { stage: "assets/scenes/subway_platform.svg", who: "characters/cat_sad", anchorA: "stand", caption: "모두 대기 중" },
  },
  {
    marker: "엔비디아는 이 문제를 두 가지",
    grammar: "TABLEAU", emotion: "hopeful",
    purpose: "NVLink, the highway inside a rack.",
    viewerFocus: "cat pointing down the road",
    slots: { stage: "assets/scenes/street.svg", who: "characters/cat_point_left", anchorA: "sidewalk", caption: "NVLink 고속도로" },
  },
  {
    marker: "고속도로라니 좀 이상하게",
    grammar: "VISUAL_METAPHOR", emotion: "happy",
    purpose: "Dozens of GPUs act as one giant GPU.",
    viewerFocus: "many → one giant",
    slots: { setup: "GPU 수십 개", payoff: "거대 GPU 하나", leftAsset: "props/chip", rightAsset: "props/muscle_arm" },
    beats: [
      { text: "엔브이링크 덕분에", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "여러 랙을 서로 잇기 위해",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Mellanox, nearly $7B.",
    viewerFocus: "~$70억",
    slots: { stat: "~$70억", anchor: "finance/money", who: "characters/cat_business", caption: "멜라녹스 · 2019" },
  },
  {
    marker: "당시에는 게임 칩 회사가",
    grammar: "DIALOGUE_QA", emotion: "sarcastic",
    purpose: "Doubters then, obvious now.",
    viewerFocus: "doubter vs host",
    slots: { asker: "characters/cat_shrug", answerer: "host", askerText: "네트워크 회사를?", answererText: "이젠 뻔하죠.", stage: "assets/scenes/bar.svg", anchorA: "counter_left", anchorB: "counter_right" },
    beats: [
      { text: "지금은 답이 뻔하죠", importance: 0.6, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },
  {
    marker: "그 인수 덕분에 엔비디아는",
    grammar: "ICON_TRIPLE", emotion: "happy",
    purpose: "Compute + connections = supercomputer.",
    viewerFocus: "compute, links, system",
    slots: { items: "계산|연결|슈퍼컴퓨터", icons: "props/chip|finance/exchange|props/muscle_arm" },
    beats: [
      { text: "연결을 모두 갖춘", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "좋은 칩 만드는 법만", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "병목이 생기기 전에",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Saw the bottleneck early; most of the profit.",
    viewerFocus: "cat with profit",
    slots: { who: "characters/cat_sunglasses", prop: "finance/profit", label: "이익 대부분" },
  },

  // ── 게임 ─────────────────────────────────────────────────────────────
  {
    marker: "두 번째 부문은 모든 게",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Gaming: where it all began.",
    viewerFocus: "kid with the screen",
    slots: { who: "characters/cat_child_boy", prop: "props/tv", label: "게임" },
  },
  {
    marker: "주로 게이머와 PC 사용자를",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "The RTX line-up.",
    viewerFocus: "three RTX cards",
    slots: { icons: "props/chip|props/chip|props/chip", items: "RTX 5060|RTX 5070|RTX 5090" },
    beats: [
      { text: "오공칠공", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "오공구공", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "그래픽카드는 컴퓨터에 꽂는",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "What a graphics card does.",
    viewerFocus: "teacher with the card",
    slots: { who: "characters/cat_teacher", prop: "props/chip", label: "그래픽카드" },
  },
  {
    marker: "2026 회계연도에 게임 부문은",
    grammar: "COMPARE", emotion: "sarcastic",
    purpose: "$16B is tiny next to ~$200B.",
    viewerFocus: "$160억 vs $2천억",
    slots: { left: "게임 $160억", right: "데이터센터 $2천억", leftAsset: "props/tv", rightAsset: "people/company" },
    beats: [
      { text: "데이터센터의 약 2천억 달러", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "그래픽카드는 한때",
    grammar: "SOLO", emotion: "neutral",
    purpose: "Now a side business — but it still matters.",
    viewerFocus: "이제는 부업",
    slots: { who: "characters/cat_think", keyword: "이제는 부업", prop: "props/tv" },
  },
  {
    marker: "이유는 규모예요.",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Huge volume.",
    viewerFocus: "cat at the busy checkout",
    slots: { stage: "assets/scenes/supermarket.svg", who: "characters/cat_happy", anchorA: "counter", caption: "엄청난 물량" },
  },
  {
    marker: "첫째, TSMC와의 협상력이에요.",
    grammar: "DIALOGUE_QA", emotion: "happy",
    purpose: "Big orders, better prices from TSMC.",
    viewerFocus: "Nvidia orders, TSMC discounts",
    slots: { asker: "jensen", answerer: "tsmc", askerText: "대량 주문이요!", answererText: "더 싸게 드릴게요." },
    beats: [
      { text: "더 좋은 가격을 받죠", importance: 0.6, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },
  {
    marker: "둘째, 연구 개발비를",
    grammar: "DIAGRAM", emotion: "neutral",
    purpose: "Fixed R&D spread over more cards.",
    viewerFocus: "R&D → more cards → cheaper",
    slots: { items: "큰 개발비|더 많은 카드|장당 더 싸게", icons: "finance/expense|props/chip|finance/trending_down" },
    beats: [
      { text: "카드를 많이 팔수록", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "엔비디아가 가격을 낮출", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "한마디로, 수많은 게이머",
    grammar: "CAUSE_EFFECT", emotion: "happy",
    purpose: "Gamers make chips cheaper and faster.",
    viewerFocus: "gamers → cheaper, faster",
    slots: { cause: "수많은 게이머", effect: "더 싸고 빠르게", causeIcon: "people/company", effectIcon: "finance/trending_up" },
    beats: [
      { text: "경쟁사보다 신제품을", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── 해자 ─────────────────────────────────────────────────────────────
  {
    marker: "이제 더 중요한 질문이에요.",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "Is it sustainable? The moat decides.",
    viewerFocus: "지속 가능?",
    slots: { q: "지속 가능할까?", a: "경쟁 우위가 결정", who: "characters/cat_think" },
    beats: [
      { text: "10년 뒤에도 엔비디아가", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "첫 번째 우위는 쿠다예요.",
    grammar: "CHAR_PROP", emotion: "urgent",
    purpose: "CUDA runs only on Nvidia.",
    viewerFocus: "CUDA only",
    slots: { who: "characters/cat_point_left", prop: "props/chip", label: "CUDA 전용" },
  },
  {
    marker: "20년 가까이 지나면서,",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Millions built careers on CUDA.",
    viewerFocus: "수백만 명",
    slots: { stat: "수백만 명", anchor: "people/company", who: "characters/cat_surprised", caption: "CUDA 위에서" },
  },
  {
    marker: "라이브러리, 도구, 강의,",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "The whole ecosystem orbits CUDA.",
    viewerFocus: "libraries, tools, courses, community",
    slots: { icons: "props/book|worker|props/school|people/company", items: "라이브러리|도구|강의|커뮤니티" },
    beats: [
      { text: "도구", importance: 0.4, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "강의", importance: 0.4, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "AI 커뮤니티 전체가", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "그래서 경쟁사가 똑같이",
    grammar: "POLICY_LIST", emotion: "concern",
    purpose: "Switching costs.",
    viewerFocus: "rewrite, retrain, risk",
    slots: { items: "코드 재작성|엔지니어 재교육|고장 위험", icons: "props/book|props/school|warning" },
    beats: [
      { text: "엔지니어를 다시 교육하고", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "시스템이 망가질 위험까지", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "쿼티 자판이랑 비슷해요.",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Not the best, but everyone learned it.",
    viewerFocus: "shrugging cat with a device",
    slots: { who: "characters/cat_shrug", prop: "props/smartphone", label: "쿼티 자판" },
  },
  {
    marker: "AI에서는 쿠다가 바로 그래요.",
    grammar: "TABLEAU", emotion: "hopeful",
    purpose: "The whole world stands on CUDA; stepping off is costly.",
    viewerFocus: "cat on the mountain",
    slots: { stage: "assets/scenes/mountain.svg", who: "characters/cat_sunglasses", anchorA: "stand", caption: "내려오기 어려움" },
  },
  {
    marker: "두 번째 우위는 칩 수천 개를",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Not one strong chip: tens of thousands as one.",
    viewerFocus: "one chip → many → one system",
    slots: { icons: "props/chip|people/company|props/muscle_arm", items: "칩 하나|수만 개|하나의 시스템" },
    beats: [
      { text: "칩 수만 개를", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "하나의 슈퍼컴퓨터로 묶어서", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "여기서 엔비디아는 많은 경쟁사보다",
    grammar: "COMPARE", emotion: "happy",
    purpose: "Loose parts vs a whole system.",
    viewerFocus: "loose GPUs vs whole system",
    slots: { left: "낱개 GPU", right: "시스템 통째로", leftAsset: "props/chip", rightAsset: "props/muscle_arm" },
    beats: [
      { text: "바로 쓸 수 있는 시스템 전체를", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── 마무리 ───────────────────────────────────────────────────────────
  {
    marker: "엔비디아 이야기를 한마디로",
    grammar: "TABLEAU", emotion: "hopeful",
    purpose: "Long game, hardest problem, 20 years.",
    viewerFocus: "cat on the rooftop at night",
    slots: { stage: "assets/scenes/rooftop_night.svg", who: "characters/cat_think", anchorA: "stand", caption: "20년의 베팅" },
  },
  {
    marker: "마침내 AI가 왔을 때,",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Only one ready when AI came.",
    viewerFocus: "cat with trophy",
    slots: { who: "characters/cat_happy", prop: "props/trophy", label: "유일한 준비생" },
  },
  {
    marker: "데니스의 테이블 하나와",
    grammar: "VISUAL_METAPHOR", emotion: "happy", heroVisual: true,
    purpose: "Close the loop: from one month of payroll to selling shovels.",
    viewerFocus: "wallet → shovel seller",
    slots: { setup: "남은 한 달", payoff: "삽 파는 회사", leftAsset: "finance/wallet", rightAsset: "finance/revenue" },
    beats: [
      { text: "AI 골드러시의 삽을", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
];
