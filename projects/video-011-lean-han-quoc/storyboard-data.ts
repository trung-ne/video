// Lean-profile test: the first ~2.5 minutes of the Korea leverage story.
// Narration source is script.txt (edited from transcript.txt: ASR errors fixed,
// filler cut, the KOSPI crash moved up as the cold open). Every scene is one
// whole idea — never a sentence fragment — and its visuals are chosen for what
// that sentence says. Aesthetic rules are judged on contact sheets, not quotas.

import type { LeanAuthoredScene } from "../../src/types/storyboard";

export const QUALITY_PROFILE = "lean";

export const CAST = {
  host: { src: "characters/cat_explain", poseFamily: "narrator" as const },
  teacher: { src: "characters/cat_teacher" },
  broker: { src: "characters/cat_business" },
  investor: { src: "characters/cat_investor_phone" },
};

export const SCENES: LeanAuthoredScene[] = [
  // ── Cold open: the crash ─────────────────────────────────────────────
  {
    marker: "Đầu năm 2026, chỉ trong vài ngày",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Open on the shock number, no greeting.",
    viewerFocus: "KOSPI -18%",
    slots: { stat: "-18%", anchor: "finance/trending_down", who: "characters/cat_surprised", caption: "KOSPI · chỉ trong vài ngày" },
  },
  {
    marker: "Hàng trăm tỷ đô la giá trị thị trường bốc hơi",
    grammar: "PHOTO_EVIDENCE", emotion: "sad", photoTreatment: "full_bleed",
    purpose: "Let a real falling chart carry the loss; no cat over it.",
    viewerFocus: "a red market chart collapsing",
    slots: { photo: "backgrounds/evidence-market-pexels-10653886.jpg", caption: "Hàng trăm tỷ USD bốc hơi" },
  },
  {
    marker: "Điều đáng chú ý là rất nhiều nhà đầu tư",
    grammar: "EVIDENCE", emotion: "concern",
    purpose: "The surprising detail: brokers hit their lending ceiling.",
    viewerFocus: "brokers stopped lending",
    slots: { title: "CHẠM TRẦN CHO VAY", body: "Một số công ty chứng khoán phải tạm dừng cho vay margin" },
  },

  // ── Setup: the get-rich-quick belief ─────────────────────────────────
  {
    marker: "Nhắc tới Hàn Quốc, người ta nghĩ ngay",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Contrast the cute Korea image with the investing obsession.",
    viewerFocus: "investing as a lucky shortcut",
    slots: { who: "characters/cat_talk", prop: "props/clover", label: "Đầu tư để đổi đời?" },
    beats: [
      { text: "một chuyện đau đầu hơn", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_think" },
      { text: "con đường ngắn nhất để đổi đời", importance: 0.7, kind: "keyword", action: "swap_asset", targetSlot: "prop", targetAssetId: "finance/trending_up" },
    ],
  },
  {
    marker: "Cổ phiếu, coin, bất động sản",
    grammar: "ICON_TRIPLE", emotion: "urgent",
    purpose: "Name the three things people pile into.",
    viewerFocus: "stocks, coin, real estate",
    slots: { items: "Cổ phiếu|Coin|Bất động sản", icons: "finance/stock|finance/crypto|finance/house" },
    beats: [
      { text: "coin", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "bất động sản", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Và thứ khiến cuộc chơi này nguy hiểm hơn",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "Introduce margin as the dangerous ingredient.",
    viewerFocus: "borrowed money",
    slots: { who: "characters/cat_investor_contract", prop: "finance/money", label: "Margin = tiền vay để đầu tư" },
    beats: [
      { text: "tiền vay để đầu tư", importance: 0.8, kind: "keyword", action: "swap_asset", targetSlot: "prop", targetAssetId: "finance/loan" },
    ],
  },
  {
    marker: "Nhưng vì sao chuyện này lại xảy ra",
    grammar: "PHOTO_EVIDENCE", emotion: "curious", photoTreatment: "full_bleed",
    purpose: "Establish Korea as a mature, disciplined economy — the paradox.",
    viewerFocus: "Seoul skyline",
    slots: { photo: "backgrounds/urban_apartments.jpg", caption: "Nền kinh tế lớn hàng đầu châu Á" },
  },
  {
    marker: "Vì sao nhiều người sẵn sàng vay tiền",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "State the two questions the video answers.",
    viewerFocus: "the two questions",
    slots: { q: "Vì sao sẵn sàng vay để đặt cược?", a: "Vì sao đòn bẩy phổ biến đến thế?", who: "characters/cat_shrug" },
    beats: [
      { text: "Và vì sao đòn bẩy", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Tôi là Mèo",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Short channel ident after the hook.",
    viewerFocus: "the host in the library",
    slots: { stage: "assets/scenes/library.svg", who: "host", anchorA: "table", prop: "props/book", propPlacement: "right", caption: "Cơn sốt đòn bẩy Hàn Quốc" },
  },

  // ── How margin works ─────────────────────────────────────────────────
  {
    marker: "Trước hết, ôn lại một chút",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Define margin in a classroom beat.",
    viewerFocus: "borrow from the broker to buy more shares",
    slots: { stage: "assets/scenes/classroom.svg", who: "teacher", anchorA: "board", prop: "finance/loan", propPlacement: "right", caption: "Margin là gì?" },
    beats: [
      { text: "mua thêm cổ phiếu", importance: 0.7, kind: "keyword", action: "swap_asset", targetSlot: "prop", targetAssetId: "finance/stock" },
    ],
  },
  {
    marker: "Ví dụ bạn có 100 triệu",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Worked example: own capital vs buying power.",
    viewerFocus: "100 triệu becomes 200 triệu",
    slots: { left: "Vốn: 100 triệu", right: "Sức mua: 200 triệu", leftAsset: "finance/wallet", rightAsset: "finance/money" },
    beats: [
      { text: "giờ bạn mua được 200 triệu", importance: 0.8, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Nếu cổ phiếu tăng 10%",
    grammar: "STAT_REVEAL", emotion: "happy",
    purpose: "The upside: gains double.",
    viewerFocus: "+20 triệu",
    slots: { stat: "+20 TRIỆU", anchor: "finance/profit", who: "characters/cat_happy", caption: "Tăng 10% → lãi gấp đôi" },
  },
  {
    marker: "Nhưng thị trường đâu chỉ đi lên",
    grammar: "CHAR_PROP", emotion: "sad",
    purpose: "The flip: losses double and the debt stays.",
    viewerFocus: "loss doubled, debt still due",
    slots: { who: "characters/cat_sad", prop: "finance/loss", label: "Giảm 10% → lỗ gấp đôi" },
    beats: [
      { text: "tiền vay vẫn phải trả", importance: 0.7, kind: "keyword", action: "swap_asset", targetSlot: "prop", targetAssetId: "finance/debt" },
    ],
  },
  {
    marker: "Margin giống như gắn động cơ xe đua",
    grammar: "VISUAL_METAPHOR", emotion: "concern",
    purpose: "Race-engine metaphor: fast when right, crash on a sharp turn.",
    viewerFocus: "speed then crash",
    slots: { setup: "Gắn động cơ đua cho danh mục", payoff: "Cua gấp là văng khỏi đường", leftAsset: "finance/trending_up", rightAsset: "finance/trending_down" },
    beats: [
      { text: "chỉ cần cua gấp một phát", importance: 0.8, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Và thứ nguy hiểm nhất gọi là margin call",
    grammar: "SOLO", emotion: "surprise",
    purpose: "Name the most dangerous mechanism.",
    viewerFocus: "MARGIN CALL",
    slots: { who: "characters/cat_surprised", keyword: "MARGIN CALL", prop: "finance/warning" },
  },
  {
    marker: "Khi tài sản trong tài khoản giảm xuống",
    grammar: "DIALOGUE_QA", emotion: "urgent",
    purpose: "Act out the margin call between broker and investor.",
    viewerFocus: "broker demands cash, investor cannot pay",
    slots: { asker: "broker", answerer: "investor", askerText: "Nộp thêm tiền ngay!", answererText: "Tôi chưa xoay kịp…", stage: "assets/scenes/boardroom.svg", anchorA: "seat_left", anchorB: "seat_right" },
    beats: [
      { text: "Nếu không nộp kịp", importance: 0.7, kind: "turn", action: "handoff", targetSlot: "answerer" },
      { text: "bán cổ phiếu của bạn", importance: 0.8, kind: "keyword", action: "swap_pose", targetSlot: "answerer", targetAssetId: "characters/cat_investor_panic" },
    ],
  },

  // ── The cascade ──────────────────────────────────────────────────────
  {
    marker: "Vấn đề nằm ở đây",
    grammar: "DIAGRAM", emotion: "urgent",
    purpose: "The feedback loop: price falls → margin calls → forced selling.",
    viewerFocus: "the self-feeding loop",
    slots: { items: "Giá giảm|Margin call|Bán tháo", icons: "finance/trending_down|finance/warning|finance/loss" },
    beats: [
      { text: "cùng nhận margin call", importance: 0.7, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Mọi người cùng bán", importance: 0.7, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Giống như một hàng người đứng trên cầu thang",
    grammar: "VISUAL_METAPHOR", emotion: "sad",
    purpose: "Staircase metaphor: one falls, many follow.",
    viewerFocus: "a chain of falls",
    slots: { setup: "Một người ngã", payoff: "Cả hàng ngã theo", leftAsset: "characters/cat_investor_panic", rightAsset: "people/person" },
    beats: [
      { text: "rất nhiều người phía sau", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Và đó chính xác là những gì đã xảy ra",
    grammar: "PHOTO_EVIDENCE", emotion: "sad", photoTreatment: "full_bleed",
    purpose: "Close the loop back to the crash from the cold open.",
    viewerFocus: "the crash chart",
    slots: { photo: "backgrounds/market_monitor.jpg", caption: "Hàn Quốc · 2026" },
  },
];
