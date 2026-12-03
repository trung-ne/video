// Lean profile — full-length Korea leverage story (~18 min).
// Narration source is script.txt (edited from transcript.txt: ASR errors fixed,
// filler cut, the KOSPI crash moved up as the cold open). Scenes 1–19 are the
// approved pilot (video-011); every scene is one whole idea, with visuals chosen
// for what that sentence says.
// video-013 = video-012 re-cut in the v2 "icon" look (less text, BUILD_UP chains,
// blurred-photo backdrops). Narration/audio are identical to video-012.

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
    grammar: "BUILD_UP", emotion: "urgent",
    purpose: "Name the three things people pile into; they stay on the canvas for the next line.",
    viewerFocus: "stocks, coin, real estate",
    slots: { items: "Cổ phiếu|Coin|Bất động sản", icons: "finance/stock|finance/crypto|finance/house", who: "characters/cat_surprised" },
    beats: [
      { text: "coin", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "bất động sản", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Và thứ khiến cuộc chơi này nguy hiểm hơn",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "Margin joins the pile of bets — the dangerous fourth ingredient.",
    viewerFocus: "borrowed money added to the bets",
    slots: { items: "Margin", icons: "finance/loan", who: "characters/cat_investor_contract", carry: "yes" },
    beats: [
      { text: "tiền vay để đầu tư", importance: 0.8, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Nhưng vì sao chuyện này lại xảy ra",
    grammar: "BUILD_UP", emotion: "curious",
    purpose: "Establish Korea as a mature, disciplined economy — the paradox, traits piling up over Seoul.",
    viewerFocus: "Seoul behind crisis, competition, discipline",
    slots: { photo: "backgrounds/korea_apartments.jpg", items: "Từng qua khủng hoảng|Cạnh tranh|Kỷ luật", icons: "finance/trending_down|props/trophy|props/book" },
    beats: [
      { text: "tính cạnh tranh", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "kỷ luật", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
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
    slots: { photo: "backgrounds/stock_board.jpg", caption: "Hàn Quốc · 2026" },
  },

  // ── Part 2: a generation and its debt ────────────────────────────────
  {
    marker: "Và cú sập này bắt đầu từ cách cả một thế hệ",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "Turn from the mechanism to the people behind it.",
    viewerFocus: "a generation's idea of getting rich",
    slots: { who: "characters/cat_think", prop: "props/thought_bubble", label: "Một thế hệ nghĩ gì về làm giàu?" },
  },
  {
    marker: "Hàn Quốc hiện là một trong những quốc gia", captionTreatment: "chapter-pill",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Household debt among the highest in the world.",
    viewerFocus: "a cat weighed down by debt at the bank",
    slots: { stage: "assets/scenes/bank_interior.svg", who: "characters/cat_debt_burden", anchorA: "counter_left", prop: "finance/debt", propPlacement: "right", caption: "Nợ hộ gia đình top đầu thế giới" },
  },
  {
    marker: "Suốt 20 năm qua",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Debt has grown to roughly the size of the whole economy.",
    viewerFocus: "household debt ≈ GDP",
    slots: { left: "Nợ hộ gia đình", right: "≈ GDP cả nước", leftAsset: "finance/debt", rightAsset: "finance/bank" },
    beats: [
      { text: "gần toàn bộ GDP", importance: 0.8, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Cuối năm 2025, tổng nợ tín dụng",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "The headline debt number.",
    viewerFocus: "2.000 nghìn tỷ won",
    slots: { stat: "2.000", anchor: "finance/debt", who: "characters/cat_surprised", caption: "nghìn tỷ won · nợ hộ gia đình 2025" },
  },
  {
    marker: "Và phần lớn số nợ đó liên quan đến nhà ở",
    grammar: "PHOTO_EVIDENCE", emotion: "neutral", photoTreatment: "full_bleed",
    purpose: "Most of it is housing — show the apartment blocks.",
    viewerFocus: "Korean apartment towers",
    slots: { photo: "backgrounds/korea_apartments.jpg", caption: "Phần lớn là nợ nhà ở" },
  },
  {
    marker: "Hàn Quốc có một mô hình thuê nhà rất đặc biệt",
    grammar: "SOLO", emotion: "curious",
    purpose: "Name the Jeonse system.",
    viewerFocus: "JEONSE",
    slots: { who: "characters/cat_explain", keyword: "JEONSE", prop: "finance/house" },
  },
  {
    marker: "Thay vì trả tiền thuê hằng tháng",
    grammar: "DIALOGUE_QA", emotion: "neutral",
    purpose: "Act out the deal: a huge deposit instead of monthly rent.",
    viewerFocus: "tenant hands a big deposit to the landlord",
    slots: { asker: "tenant", answerer: "landlord", askerText: "Tôi cọc nửa giá căn nhà", answererText: "Ở vài năm, khỏi trả tiền thuê!", stage: "assets/scenes/living_room.svg", anchorA: "floor_left", anchorB: "sofa_right" },
    beats: [
      { text: "Đổi lại", importance: 0.6, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },
  {
    marker: "Nghe thì hợp lý, nhưng vấn đề",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "The catch: you need a lump sum up front.",
    viewerFocus: "a big pile of cash needed",
    slots: { who: "characters/cat_shrug", prop: "finance/money", label: "Phải có sẵn một cục tiền to" },
    beats: [
      { text: "Muốn thuê được nhà", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_sad" },
    ],
  },
  {
    marker: "Thời lãi suất thấp thì mọi thứ vẫn ổn",
    grammar: "DIAGRAM", emotion: "happy",
    purpose: "Why Jeonse worked when money was cheap.",
    viewerFocus: "low rates → landlord invests deposit → everyone happy",
    slots: { items: "Lãi suất thấp|Chủ nhà đầu tư tiền cọc|Ai cũng vui", icons: "finance/interest_rate|finance/investment|finance/profit" },
    beats: [
      { text: "chủ nhà mang tiền cọc đi đầu tư", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "ai cũng vui", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Nhưng khi lãi suất tăng, nhiều chủ nhà",
    grammar: "CAUSE_EFFECT", emotion: "sad",
    purpose: "Rates rise and deposits can't be returned; tenants pay first.",
    viewerFocus: "rate hike → deposits stuck",
    slots: { cause: "Lãi suất tăng", effect: "Khó trả lại tiền cọc", causeIcon: "finance/interest_rate", effectIcon: "finance/loss" },
    beats: [
      { text: "khó trả lại tiền cọc", importance: 0.7, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Nếu bạn là người trẻ, câu chuyện còn khó hơn",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Youth employment is low.",
    viewerFocus: "a young worker at a desk, falling arrow",
    slots: { stage: "assets/scenes/office_desk.svg", who: "characters/cat_worker", anchorA: "desk", prop: "finance/trending_down", propPlacement: "right", caption: "Tỷ lệ có việc làm của thanh niên thấp" },
  },
  {
    marker: "Rất nhiều người phải làm hợp đồng ngắn hạn",
    grammar: "ICON_TRIPLE", emotion: "concern",
    purpose: "The three kinds of unstable work.",
    viewerFocus: "short contracts, part-time, unstable jobs",
    slots: { items: "Hợp đồng ngắn hạn|Bán thời gian|Việc thiếu ổn định", icons: "props/calendar|props/hourglass|finance/warning" },
    beats: [
      { text: "làm bán thời gian", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "những công việc thiếu ổn định", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Thu nhập vì thế tăng rất chậm",
    grammar: "COMPARE", emotion: "sad",
    purpose: "Income crawls while costs and asset prices climb.",
    viewerFocus: "slow wallet vs rising prices",
    slots: { left: "Thu nhập: tăng chậm", right: "Chi phí, giá tài sản: tăng nhanh", leftAsset: "finance/wallet", rightAsset: "finance/inflation" },
    beats: [
      { text: "chi phí sinh hoạt và giá tài sản", importance: 0.7, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Điều này tạo ra một cảm giác khá phổ biến",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Falling behind the parents' generation, at the family table.",
    viewerFocus: "young cat and father at dinner",
    slots: { stage: "assets/scenes/dinner_table.svg", who: "characters/cat_worker", anchorA: "seat_left", seatB: "characters/cat_dad", anchorB: "seat_right", caption: "Ngày càng xa thế hệ cha mẹ" },
  },
  {
    marker: "Mua nhà ngày càng khó",
    grammar: "PHOTO_EVIDENCE", emotion: "sad", photoTreatment: "full_bleed",
    purpose: "Let the towers carry the widening gap.",
    viewerFocus: "apartment towers out of reach",
    slots: { photo: "backgrounds/evidence-housing-pexels-13631997.jpg", caption: "Mua nhà ngày càng xa" },
  },
  {
    marker: "Trong bối cảnh ấy, thị trường tài chính",
    grammar: "FRAMEBOX", emotion: "curious",
    purpose: "The market starts to look like the way out.",
    viewerFocus: "a stock board on a screen",
    slots: { content: "backgrounds/stock_board.jpg", who: "characters/cat_think", caption: "Lối thoát duy nhất?" },
  },
  {
    marker: "Nếu tiền lương tăng chậm hơn giá tài sản",
    grammar: "VISUAL_METAPHOR", emotion: "concern",
    purpose: "Wages walk; stocks look like a shortcut.",
    viewerFocus: "walking vs a shortcut",
    slots: { setup: "Lương: đi bộ", payoff: "Chứng khoán: đường tắt", leftAsset: "finance/wallet", rightAsset: "finance/stock" },
    beats: [
      { text: "một con đường tắt", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Còn margin thì giống như đưa cho bạn",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Margin as a faster motorbike on that shortcut.",
    viewerFocus: "cool cat holding borrowed money",
    slots: { who: "characters/cat_sunglasses", prop: "finance/loan", label: "Margin = xe máy nhanh hơn" },
    beats: [
      { text: "Nhưng tốc độ cao", importance: 0.7, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_surprised" },
    ],
  },
  {
    marker: "Người trẻ Hàn Quốc có một cách diễn đạt",
    grammar: "SOLO", emotion: "sad",
    purpose: "Name the feeling.",
    viewerFocus: "BỊ BỎ LẠI PHÍA SAU",
    slots: { who: "characters/cat_sad", keyword: "BỊ BỎ LẠI PHÍA SAU" },
  },
  {
    marker: "Mọi thứ xung quanh đều tăng tốc",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Everything rises around you while you stand still.",
    viewerFocus: "worker standing still among rising buildings",
    slots: { stage: "assets/scenes/construction.svg", who: "characters/cat_sad", anchorA: "stand", prop: "finance/trending_up", propPlacement: "right", caption: "Mọi thứ tăng tốc, mình đứng yên" },
    beats: [
      { text: "những người đã có tài sản", importance: 0.6, kind: "keyword", action: "swap_asset", targetSlot: "prop", targetAssetId: "finance/money" },
    ],
  },
  {
    marker: "Khi cảm giác đó lan ra cả một thế hệ",
    grammar: "CAUSE_EFFECT", emotion: "concern",
    purpose: "A shared feeling changes financial decisions.",
    viewerFocus: "feeling → decisions",
    slots: { cause: "Cảm giác bị bỏ lại", effect: "Quyết định tài chính đổi khác", causeIcon: "props/thought_bubble", effectIcon: "finance/portfolio" },
    beats: [
      { text: "thay đổi cách người ta ra quyết định", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Có người lao vào thị trường sau khi đọc",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Some jump in after a couple of books.",
    viewerFocus: "phone investor with a book",
    slots: { who: "characters/cat_investor_phone", prop: "props/book", label: "Đọc vài cuốn sách là vào lệnh" },
  },
  {
    marker: "Có người lao vào vì thấy mình",
    grammar: "ICON_TRIPLE", emotion: "urgent",
    purpose: "Chased by time, house prices and living costs.",
    viewerFocus: "three things chasing you",
    slots: { items: "Thời gian|Giá nhà|Chi phí sinh hoạt", icons: "props/hourglass|finance/house|finance/expense" },
    beats: [
      { text: "bị giá nhà đuổi theo", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "bị chi phí sinh hoạt đuổi theo", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },

  // ── Part 3: the market's structure ───────────────────────────────────
  {
    marker: "Nhưng đó mới chỉ là một nửa câu chuyện",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "Pivot to the second half: market structure.",
    viewerFocus: "the other half",
    slots: { q: "Nửa còn lại của câu chuyện?", a: "Cấu trúc thị trường chứng khoán", who: "characters/cat_think" },
    beats: [
      { text: "Nửa còn lại nằm ở", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Một đặc điểm khá khác thường",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Retail investors carry unusual weight.",
    viewerFocus: "the retail investor",
    slots: { who: "host", prop: "people/person", label: "Nhà đầu tư cá nhân chiếm tỷ trọng lớn" },
  },
  {
    marker: "Ở nhiều thị trường phát triển",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Elsewhere institutions lead and retail follows.",
    viewerFocus: "institutions vs individuals",
    slots: { left: "Quỹ, ngân hàng: dẫn dắt", right: "Cá nhân: vai phụ", leftAsset: "people/company", rightAsset: "people/person" },
    beats: [
      { text: "Nhà đầu tư cá nhân vẫn có", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Còn ở Hàn Quốc, nhiều năm liền",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Retail made two thirds of volume in 2020.",
    viewerFocus: "2/3",
    slots: { stat: "2/3", anchor: "people/person", who: "characters/cat_think", caption: "Khối lượng giao dịch của cá nhân · 2020" },
  },
  {
    marker: "Đến năm 2026, con số này",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "Still about 60% today: six of ten orders.",
    viewerFocus: "6 of 10 orders",
    slots: { title: "~60% · NĂM 2026", body: "Cứ 10 lệnh mua bán thì 6 lệnh đến từ nhà đầu tư cá nhân" },
  },
  {
    marker: "Hệ quả là khi nhà đầu tư cá nhân hưng phấn",
    grammar: "COMPARE", emotion: "urgent",
    purpose: "Euphoria pours in, panic pours out — a crowd-driven market.",
    viewerFocus: "euphoria vs panic",
    slots: { left: "Hưng phấn: tiền đổ vào", right: "Hoảng loạn: bán tháo", leftAsset: "finance/trending_up", rightAsset: "finance/trending_down" },
    beats: [
      { text: "khi họ hoảng loạn", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Người Hàn Quốc thậm chí có hẳn một biệt danh",
    grammar: "SOLO", emotion: "happy",
    purpose: "The nickname: gaemi, the ants.",
    viewerFocus: "GAEMI = ĐÀN KIẾN",
    slots: { who: "characters/cat_talk", keyword: "GAEMI = ĐÀN KIẾN", prop: "people/person" },
  },
  {
    marker: "Nghe thì nhỏ bé, nhưng một triệu con kiến",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "A million ants in one direction — many carrying leverage.",
    viewerFocus: "an investor in a packed stadium",
    slots: { stage: "assets/scenes/stadium.svg", who: "characters/cat_investor_phone", anchorA: "stand", prop: "people/person", propPlacement: "held", caption: "1 triệu con kiến cùng một hướng" },
    beats: [
      { text: "đang mang theo đòn bẩy", importance: 0.7, kind: "keyword", action: "swap_asset", targetSlot: "prop", targetAssetId: "finance/loan" },
    ],
  },
  {
    marker: "Các nghiên cứu về hành vi đầu tư",
    grammar: "POLICY_LIST", emotion: "neutral",
    purpose: "Preview the familiar retail mistakes, starting with herding.",
    viewerFocus: "three classic mistakes",
    slots: { items: "Chạy theo đám đông|Săn cổ phiếu vé số|Bán lãi sớm, ôm lỗ", icons: "people/person|props/clover|finance/loss" },
  },
  {
    marker: "Thấy người khác mua thì FOMO",
    grammar: "DIALOGUE_QA", emotion: "sarcastic",
    purpose: "FOMO acted out in a café.",
    viewerFocus: "friend hypes a stock, the other buys",
    slots: { asker: "investor", answerer: "worker", askerText: "Mã này đang lên kìa!", answererText: "Mua luôn, kẻo lỡ!", stage: "assets/scenes/cafe.svg", anchorA: "counter_left", anchorB: "counter_right" },
    beats: [
      { text: "Thấy cổ phiếu tăng mạnh", importance: 0.6, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },
  {
    marker: "Nhiều người thích săn những mã cổ phiếu nhỏ",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Small risky stocks as lottery tickets.",
    viewerFocus: "a penny stock turning into a lucky clover",
    slots: { who: "characters/cat_sunglasses", prop: "finance/stock", label: "Cổ phiếu nhỏ = vé số?" },
    beats: [
      { text: "mua vé số", importance: 0.7, kind: "keyword", action: "swap_asset", targetSlot: "prop", targetAssetId: "props/clover" },
    ],
  },
  {
    marker: "Một xu hướng khác là bán quá sớm",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Sell winners early, hold losers.",
    viewerFocus: "winners sold vs losers held",
    slots: { left: "Đang lời: bán sớm", right: "Đang lỗ: ôm chặt", leftAsset: "finance/profit", rightAsset: "finance/loss" },
    beats: [
      { text: "cố giữ những khoản đang lỗ", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Đây là một hiện tượng rất nổi tiếng",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "Name it: a universal behavioral-finance bias.",
    viewerFocus: "behavioral finance",
    slots: { title: "TÀI CHÍNH HÀNH VI", body: "Bán lãi sớm, ôm lỗ lâu — sai lầm có ở mọi thị trường" },
  },
  {
    marker: "Nhưng ở Hàn Quốc, mọi thứ cực đoan hơn",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "Margin users are the most active traders.",
    viewerFocus: "borrowed money in the most active hands",
    slots: { who: "characters/cat_explain", prop: "finance/loan", label: "Dùng margin = giao dịch nhiều nhất" },
  },
  {
    marker: "Theo các nghiên cứu của Viện Thị trường Vốn",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "Few margin users, outsized trading volume.",
    viewerFocus: "small group, huge volume",
    slots: { left: "Số người dùng margin: rất ít", right: "Số giao dịch: lớn hơn nhiều", leftAsset: "people/person", rightAsset: "finance/exchange" },
    beats: [
      { text: "số lượng giao dịch họ tạo ra", importance: 0.7, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Nhóm này mua bán thường xuyên hơn",
    grammar: "POLICY_LIST", emotion: "urgent",
    purpose: "Their four habits.",
    viewerFocus: "frequent, volatile, concentrated, risky",
    slots: { items: "Mua bán liên tục|Cổ phiếu biến động mạnh|Danh mục tập trung|Rủi ro cao", icons: "finance/exchange|finance/trending_up|finance/portfolio|finance/warning" },
    beats: [
      { text: "thích cổ phiếu biến động mạnh hơn", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "danh mục tập trung hơn", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "chấp nhận rủi ro cao hơn", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Nói cách khác, đây là nhóm đạp ga mạnh nhất",
    grammar: "TABLEAU", emotion: "sarcastic",
    purpose: "Flooring the gas — in a car fuelled by loans.",
    viewerFocus: "cool cat driving, money turns into a loan",
    slots: { stage: "assets/scenes/car_interior.svg", who: "characters/cat_sunglasses", anchorA: "driver", prop: "finance/money", propPlacement: "right", caption: "Đạp ga bằng tiền đi vay" },
    beats: [
      { text: "chạy bằng tiền đi vay", importance: 0.8, kind: "keyword", action: "swap_asset", targetSlot: "prop", targetAssetId: "finance/loan" },
    ],
  },
  {
    marker: "Khi thị trường thuận lợi thì không sao",
    grammar: "VISUAL_METAPHOR", emotion: "sad",
    purpose: "Good times they win more; in a crash they crash first.",
    viewerFocus: "profit then panic",
    slots: { setup: "Thị trường thuận: lời hơn người", payoff: "Thị trường sập: tai nạn đầu tiên", leftAsset: "finance/profit", rightAsset: "characters/cat_investor_panic" },
    beats: [
      { text: "khi thị trường lao dốc", importance: 0.8, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Điều trớ trêu là sau khi cộng hết chi phí",
    grammar: "DIAGRAM", emotion: "concern",
    purpose: "Add up the costs that eat the returns.",
    viewerFocus: "fees + margin interest + losses",
    slots: { items: "Phí giao dịch|Lãi vay margin|Các khoản lỗ", icons: "finance/expense|finance/interest_rate|finance/loss" },
    beats: [
      { text: "lãi vay margin", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "các khoản lỗ", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Họ chấp nhận nhiều rủi ro hơn",
    grammar: "QA_REVEAL", emotion: "sarcastic",
    purpose: "The paradox: more risk, no better result.",
    viewerFocus: "more risk ≠ more return",
    slots: { q: "Rủi ro hơn thì lời hơn?", a: "Chẳng hơn, nhiều khi còn tệ hơn", who: "characters/cat_shrug" },
    beats: [
      { text: "kết quả cuối cùng lại chẳng tốt hơn", importance: 0.8, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── Part 4: four root causes ─────────────────────────────────────────
  {
    marker: "Vậy tại sao nhiều nhà đầu tư Hàn Quốc",
    grammar: "SOLO", emotion: "curious",
    purpose: "Ask the big why.",
    viewerFocus: "VÌ SAO CƯỢC LỚN?",
    slots: { who: "characters/cat_think", keyword: "VÌ SAO CƯỢC LỚN?", prop: "finance/money" },
  },
  {
    marker: "Đầu tiên là áp lực tài sản", captionTreatment: "chapter-pill",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Cause 1: asset pressure — a homebuyer looking at homes out of reach.",
    viewerFocus: "homebuyer on a balcony",
    slots: { stage: "assets/scenes/balcony.svg", who: "characters/cat_homebuyer", anchorA: "stand", prop: "finance/house", propPlacement: "right", caption: "1. Áp lực tài sản" },
  },
  {
    marker: "Và chứng khoán là một trong số ít nơi",
    grammar: "CHAR_PROP", emotion: "hopeful",
    purpose: "Stocks still feel like a chance to change your life.",
    viewerFocus: "a phone investor and a stock",
    slots: { who: "characters/cat_investor_phone", prop: "finance/stock", label: "Cơ hội đổi đời?" },
  },
  {
    marker: "Chỉ cần một chiếc điện thoại, một tài khoản",
    grammar: "PHOTO_EVIDENCE", emotion: "neutral", photoTreatment: "full_bleed",
    purpose: "A phone and an account is all it takes.",
    viewerFocus: "a phone with a trading chart",
    slots: { photo: "backgrounds/mobile_trading_flatlay.jpg", caption: "Một điện thoại + một tài khoản" },
  },
  {
    marker: "Với nhiều người trẻ, đây gần như là cơ hội",
    grammar: "SOLO", emotion: "sad",
    purpose: "Seen as the last realistic chance.",
    viewerFocus: "CƠ HỘI CUỐI CÙNG?",
    slots: { who: "characters/cat_sad", keyword: "CƠ HỘI CUỐI CÙNG?", prop: "props/hourglass" },
  },
  {
    marker: "Nhưng cơ hội lớn luôn đi kèm rủi ro lớn",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Margin makes gains bigger and losses faster.",
    viewerFocus: "bigger gains vs faster losses",
    slots: { left: "Lãi to hơn", right: "Mất nhanh hơn", leftAsset: "finance/profit", rightAsset: "finance/loss" },
    beats: [
      { text: "nhưng mất cũng nhanh hơn", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Gốc rễ thứ hai là một khái niệm",
    grammar: "SOLO", emotion: "neutral",
    purpose: "Cause 2: the Korea Discount.",
    viewerFocus: "2. KOREA DISCOUNT",
    slots: { who: "characters/cat_explain", keyword: "2. KOREA DISCOUNT", prop: "finance/trending_down" },
  },
  {
    marker: "Giới đầu tư dùng cụm từ này",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Korean stocks priced below similar foreign companies.",
    viewerFocus: "Korea cheap vs peers",
    slots: { left: "Hàn Quốc: định giá thấp", right: "Doanh nghiệp tương tự: định giá cao", leftAsset: "finance/trending_down", rightAsset: "finance/trending_up" },
    beats: [
      { text: "những doanh nghiệp tương tự", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Nguyên nhân một phần đến từ cấu trúc",
    grammar: "CAUSE_EFFECT", emotion: "concern",
    purpose: "Chaebol structure and minority-shareholder disputes.",
    viewerFocus: "chaebol → discount",
    slots: { cause: "Chaebol, quyền cổ đông nhỏ", effect: "Cổ phiếu bị định giá thấp", causeIcon: "people/company", effectIcon: "finance/trending_down" },
    beats: [
      { text: "một phần đến từ những tranh cãi", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Điều quan trọng là nhiều nhà đầu tư tin rằng",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "If holding isn't rewarded, people chase short waves.",
    viewerFocus: "patience swapped for short waves",
    slots: { who: "characters/cat_think", prop: "props/hourglass", label: "Giữ dài hạn không được thưởng?" },
    beats: [
      { text: "săn những con sóng ngắn", importance: 0.7, kind: "turn", action: "swap_asset", targetSlot: "prop", targetAssetId: "finance/trending_up" },
    ],
  },
  {
    marker: "Yếu tố thứ ba là chuyện bán khống",
    grammar: "SOLO", emotion: "neutral",
    purpose: "Cause 3: short selling.",
    viewerFocus: "3. BÁN KHỐNG",
    slots: { who: "characters/cat_explain", keyword: "3. BÁN KHỐNG", prop: "finance/trending_down" },
  },
  {
    marker: "Về lý thuyết, đây là một công cụ",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "In theory short selling is a normal price-discovery tool.",
    viewerFocus: "the teacher explains short selling",
    slots: { stage: "assets/scenes/shop_counter.svg", who: "teacher", anchorA: "counter_left", prop: "finance/trending_down", propPlacement: "right", caption: "Phát hiện giá phi lý, chống thổi phồng" },
  },
  {
    marker: "Nhưng trong mắt nhiều nhà đầu tư cá nhân",
    grammar: "COMPARE", emotion: "sad",
    purpose: "Retail sees it as a playground for big and foreign funds.",
    viewerFocus: "big funds vs small investors",
    slots: { left: "Quỹ lớn, quỹ ngoại: sân chơi riêng", right: "Cá nhân: ngày càng nghi ngờ", leftAsset: "people/company", rightAsset: "people/person" },
    beats: [
      { text: "Những vụ bê bối bán khống", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Khi niềm tin vào sự công bằng",
    grammar: "CHAR_PROP", emotion: "urgent",
    purpose: "Make money fast before becoming someone else's liquidity.",
    viewerFocus: "grab the money, then panic",
    slots: { who: "characters/cat_investor_phone", prop: "finance/money", label: "Kiếm nhanh trước khi bị úp" },
    beats: [
      { text: "trở thành thanh khoản cho người khác", importance: 0.7, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_investor_panic" },
    ],
  },
  {
    marker: "Và yếu tố cuối cùng, cũng là quan trọng nhất",
    grammar: "SOLO", emotion: "surprise",
    purpose: "Cause 4: it's too easy.",
    viewerFocus: "4. QUÁ DỄ",
    slots: { who: "characters/cat_surprised", keyword: "4. QUÁ DỄ", prop: "finance/exchange" },
  },
  {
    marker: "Chưa bao giờ trong lịch sử",
    grammar: "HISTORY_TIMELINE", emotion: "neutral",
    purpose: "How trading used to work: call, wait, pay.",
    viewerFocus: "the old slow way",
    slots: { items: "Gọi điện môi giới|Chờ xác nhận|Trả phí rất cao", icons: "props/speech_bubble|props/hourglass|finance/expense", dates: "Ngày trước" },
    beats: [
      { text: "chờ xác nhận", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "trả những khoản phí rất cao", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Còn bây giờ, chỉ cần chiếc điện thoại",
    grammar: "PHOTO_EVIDENCE", emotion: "neutral", photoTreatment: "full_bleed",
    purpose: "Now: seconds on a phone.",
    viewerFocus: "a trading app on a phone",
    slots: { photo: "backgrounds/evidence-market-pexels-28682356.jpg", caption: "Mua vài giây, bán vài giây" },
  },
  {
    marker: "Thêm vào đó, nội dung tài chính",
    grammar: "ICON_TRIPLE", emotion: "neutral",
    purpose: "Finance content everywhere.",
    viewerFocus: "videos, livestreams, groups",
    slots: { items: "Video phân tích|Livestream nhận định|Hội nhóm, diễn đàn", icons: "props/computer_desk|props/speech_bubble|people/person" },
    beats: [
      { text: "livestream nhận định", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "hội nhóm", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Mỗi ngày người ta lại được nhắc",
    grammar: "TABLEAU", emotion: "sarcastic",
    purpose: "The hype in your bedroom every night.",
    viewerFocus: "phone investor in bed hearing 'new wave'",
    slots: { stage: "assets/scenes/bedroom.svg", who: "characters/cat_investor_phone", anchorA: "bed", lineA: "Sắp có sóng mới rồi!" },
  },
  {
    marker: "Khi tất cả những thứ đó kết hợp lại",
    grammar: "FRAMEBOX", emotion: "sarcastic",
    purpose: "The market looks like social media.",
    viewerFocus: "a trading screen like a feed",
    slots: { content: "backgrounds/trading_workstation.jpg", who: "characters/cat_shrug", caption: "Đầu tư hay lướt mạng xã hội?" },
  },
  {
    marker: "Toàn bộ hệ thống đã khiến việc đầu tư dễ",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Buying is as easy as a like — and bad decisions multiply.",
    viewerFocus: "buy = like",
    slots: { who: "characters/cat_explain", prop: "finance/exchange", label: "Mua dễ như bấm like" },
    beats: [
      { text: "số quyết định dở hơi", importance: 0.7, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_shrug" },
    ],
  },
  {
    marker: "Bốn yếu tố này ghép lại",
    grammar: "ICON_TRIPLE", emotion: "concern",
    purpose: "Pressure, unfair rules, and tools in the middle.",
    viewerFocus: "three forces combined",
    slots: { items: "Áp lực kiếm tiền nhanh|Luật chơi thiếu công bằng|Công cụ tài chính", icons: "finance/house|people/company|finance/loan" },
    beats: [
      { text: "Một bên là cảm giác luật chơi", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Và ở giữa là hàng loạt công cụ", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Khi ba thứ đó xuất hiện cùng lúc",
    grammar: "CAUSE_EFFECT", emotion: "concern",
    purpose: "Demand creates products.",
    viewerFocus: "demand → products",
    slots: { cause: "Nhu cầu đầu cơ", effect: "Sản phẩm mới ra đời", causeIcon: "finance/money", effectIcon: "finance/portfolio" },
    beats: [
      { text: "sinh ra những sản phẩm", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── Part 5: the CFD case ─────────────────────────────────────────────
  {
    marker: "Một ví dụ điển hình là vụ bê bối CFD",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Name the case study.",
    viewerFocus: "CFD 2023",
    slots: { stat: "CFD", anchor: "finance/warning", who: "characters/cat_explain", caption: "Vụ bê bối năm 2023" },
  },
  {
    marker: "CFD là hợp đồng chênh lệch",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Define CFD: bet on price without owning; heavy leverage.",
    viewerFocus: "a bet on up/down, then leverage",
    slots: { who: "characters/cat_teacher", prop: "finance/exchange", label: "Cược giá lên/xuống, không cần sở hữu" },
    beats: [
      { text: "đi kèm đòn bẩy rất lớn", importance: 0.7, kind: "keyword", action: "swap_asset", targetSlot: "prop", targetAssetId: "finance/loan" },
    ],
  },
  {
    marker: "Theo cơ quan quản lý tài chính Hàn Quốc", captionTreatment: "chapter-pill",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Retail trades recorded as institutional or foreign.",
    viewerFocus: "regulator; a person becomes a company",
    slots: { stage: "assets/scenes/courtroom.svg", who: "regulator", anchorA: "stand", prop: "people/person", propPlacement: "right", caption: "Cá nhân, nhưng ghi danh tổ chức" },
    beats: [
      { text: "dưới danh nghĩa tổ chức", importance: 0.7, kind: "keyword", action: "swap_asset", targetSlot: "prop", targetAssetId: "people/company" },
    ],
  },
  {
    marker: "Điều này khiến thị trường bị méo mó",
    grammar: "PHOTO_EVIDENCE", emotion: "concern", photoTreatment: "full_bleed",
    purpose: "Nobody can read the data any more.",
    viewerFocus: "a wall of unreadable market data",
    slots: { photo: "backgrounds/evidence-market-pexels-16594724.jpg", caption: "Ai mua? Ai bán? Ai gánh rủi ro?" },
  },
  {
    marker: "Khi vụ việc bị phanh phui",
    grammar: "POLICY_LIST", emotion: "neutral",
    purpose: "The usual regulatory response.",
    viewerFocus: "four measures",
    slots: { items: "Siết quy định|Tăng ký quỹ|Nâng chuẩn tham gia|Tăng giám sát", icons: "finance/warning|finance/money|props/concept_card|props/computer_desk" },
    beats: [
      { text: "tăng yêu cầu ký quỹ", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "nâng chuẩn tham gia", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "tăng cường giám sát", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Nhưng đó chỉ là xử lý phần ngọn",
    grammar: "VISUAL_METAPHOR", emotion: "concern",
    purpose: "Close one door, people find another.",
    viewerFocus: "one door shut, another opens",
    slots: { setup: "Đóng cánh cửa này", payoff: "Tìm cánh cửa khác", leftAsset: "finance/warning", rightAsset: "ui/arrow_right" },
    beats: [
      { text: "người ta sẽ tìm một cánh cửa khác", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Khi CFD bị siết chặt",
    grammar: "MAP_FLOW", emotion: "neutral",
    purpose: "Money flows abroad and into harder-to-watch tools.",
    viewerFocus: "money flowing out on a world map",
    slots: { map: "backgrounds/evidence-map-01.jpg", items: "Đòn bẩy khác|Thị trường nước ngoài|Công cụ phức tạp", icons: "finance/loan|finance/exchange|finance/portfolio" },
  },
  {
    marker: "Đến cuối năm 2024",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Large foreign holdings, including leverage banned at home.",
    viewerFocus: "investor at the airport with foreign stocks",
    slots: { stage: "assets/scenes/airport.svg", who: "characters/cat_investor_contract", anchorA: "stand", prop: "finance/stock", propPlacement: "held", caption: "Cổ phiếu nước ngoài: quy mô rất lớn" },
    beats: [
      { text: "kể cả những dạng đòn bẩy", importance: 0.7, kind: "keyword", action: "swap_asset", targetSlot: "prop", targetAssetId: "finance/loan" },
    ],
  },
  {
    marker: "Không được chơi ở sân nhà",
    grammar: "SOLO", emotion: "sarcastic",
    purpose: "Punchline: no home field, find another.",
    viewerFocus: "TÌM SÂN KHÁC",
    slots: { who: "characters/cat_shrug", keyword: "TÌM SÂN KHÁC", prop: "ui/arrow_right" },
  },
  {
    marker: "Vì thế nhiều chuyên gia cho rằng đầu cơ",
    grammar: "DIAGRAM", emotion: "concern",
    purpose: "Speculation is like water.",
    viewerFocus: "block → reroute → harder to control",
    slots: { items: "Chặn một dòng|Nước tìm đường khác|Chảy tới nơi khó kiểm soát", icons: "finance/warning|ui/arrow_right|finance/loss" },
    beats: [
      { text: "nước sẽ tự tìm đường khác", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "chảy tới những nơi", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Cấm một sản phẩm tài chính",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "Banning a product only changes the form.",
    viewerFocus: "ban ≠ end of speculation",
    slots: { q: "Cấm sản phẩm thì hết đầu cơ?", a: "Chỉ đổi hình thức, khó thấy hơn", who: "characters/cat_think" },
    beats: [
      { text: "Nó chỉ khiến nhu cầu ấy đổi", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── Part 6: the human reason ─────────────────────────────────────────
  {
    marker: "Nhưng tất cả những điều trên không có nghĩa",
    grammar: "SOLO", emotion: "neutral",
    purpose: "This is not about greed.",
    viewerFocus: "KHÔNG PHẢI THAM LAM",
    slots: { who: "host", keyword: "KHÔNG PHẢI THAM LAM" },
  },
  {
    marker: "Khi cả một hệ thống tạo áp lực",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Irrational from outside, understandable from inside.",
    viewerFocus: "outsider vs insider",
    slots: { left: "Người ngoài: thật vô lý", right: "Người trong cuộc: dễ hiểu", leftAsset: "props/thought_bubble", rightAsset: "characters/cat_debt_burden" },
    beats: [
      { text: "rất dễ hiểu với người trong cuộc", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Thử tưởng tượng bạn là một người Hàn Quốc 28 tuổi", captionTreatment: "chapter-pill",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Meet the 28-year-old on one-year contracts.",
    viewerFocus: "young worker on a Seoul street",
    slots: { stage: "assets/scenes/street.svg", who: "characters/cat_worker", anchorA: "sidewalk", prop: "props/calendar", propPlacement: "right", caption: "28 tuổi · hợp đồng từng năm" },
  },
  {
    marker: "Bạn không biết bao giờ mới mua nổi nhà",
    grammar: "PHOTO_EVIDENCE", emotion: "sad", photoTreatment: "full_bleed",
    purpose: "Housing out of reach.",
    viewerFocus: "towering apartment blocks",
    slots: { photo: "backgrounds/evidence-housing-pexels-5505895.jpg", caption: "Giá nhà cao ngất ngưởng" },
  },
  {
    marker: "Mỗi ngày mở điện thoại",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Everyone else shows off gains on the commute.",
    viewerFocus: "worker on the train, profits then trophies",
    slots: { stage: "assets/scenes/train_interior.svg", who: "characters/cat_investor_phone", anchorA: "seat_left", prop: "finance/profit", propPlacement: "right", caption: "Ai cũng khoe lợi nhuận" },
    beats: [
      { text: "những câu chuyện đổi đời", importance: 0.6, kind: "keyword", action: "swap_asset", targetSlot: "prop", targetAssetId: "props/trophy" },
    ],
  },
  {
    marker: "Điều đáng sợ nhất không phải là margin",
    grammar: "EVIDENCE", emotion: "concern", heroVisual: true,
    purpose: "The thesis line of the video.",
    viewerFocus: "the reason, not the tool",
    slots: { title: "ĐIỀU ĐÁNG SỢ NHẤT", body: "Không phải margin — mà là lý do khiến người ta tìm đến margin" },
  },
  {
    marker: "Nếu một thế hệ lớn lên với cảm giác",
    grammar: "POLICY_LIST", emotion: "sad",
    purpose: "Three broken promises.",
    viewerFocus: "hard work, saving, old rules — not enough",
    slots: { items: "Chăm chỉ ≠ sống thoải mái|Tiết kiệm ≠ mua nổi nhà|Đúng luật cũ ≠ theo kịp", icons: "props/muscle_arm|finance/piggy_bank|ui/arrow_down" },
    beats: [
      { text: "tiết kiệm nhiều năm", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "đi đúng luật chơi cũ", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Đó không phải lòng tham",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Helplessness and fear of falling behind — a quiet beat.",
    viewerFocus: "a lone cat on a park bench",
    slots: { stage: "assets/scenes/park.svg", who: "characters/cat_sad", anchorA: "bench_left", caption: "Bất lực · sợ bị tụt lại" },
  },
  {
    marker: "Trớ trêu thay, thị trường lại thường thưởng",
    grammar: "CAUSE_EFFECT", emotion: "sarcastic",
    purpose: "Rebounds reward leverage in the short run.",
    viewerFocus: "rebound → 'I was right'",
    slots: { cause: "Giảm rồi bật tăng", effect: "Dùng đòn bẩy thấy mình đúng", causeIcon: "finance/trending_up", effectIcon: "characters/cat_sunglasses" },
    beats: [
      { text: "người dùng đòn bẩy lại thấy mình đúng", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Nhìn tài khoản lời một đống",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "The self-declared genius doubles down.",
    viewerFocus: "trophy, then a bigger loan",
    slots: { who: "characters/cat_sunglasses", prop: "props/trophy", label: "Thiên tài đầu tư?" },
    beats: [
      { text: "lần sau phải chơi mạnh tay hơn", importance: 0.7, kind: "turn", action: "swap_asset", targetSlot: "prop", targetAssetId: "finance/loan" },
    ],
  },
  {
    marker: "Đây là điểm chí mạng của thị trường",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Luck mistaken for skill.",
    viewerFocus: "luck vs skill",
    slots: { left: "May mắn", right: "Năng lực", leftAsset: "props/clover", rightAsset: "props/brain" },
    beats: [
      { text: "Thắng một lần không có nghĩa", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Một hai lần thắng thì ngon đấy",
    grammar: "POLICY_LIST", emotion: "sad",
    purpose: "What stays after a few losses.",
    viewerFocus: "loan, interest, time",
    slots: { items: "Khoản vay còn nguyên|Lãi vẫn chạy|Thời gian không chờ ai", icons: "finance/loan|finance/interest_rate|props/hourglass" },
    beats: [
      { text: "tiền lãi vẫn tiếp tục chạy", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "thời gian không bao giờ", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Về cốt lõi, đây là hệ quả",
    grammar: "DIAGRAM", emotion: "concern",
    purpose: "The macro loop underneath.",
    viewerFocus: "assets > income → debt & cheap money → risk",
    slots: { items: "Tài sản tăng nhanh hơn lương|Nợ tăng, tiền rẻ|Vốn dồn vào rủi ro", icons: "finance/house|finance/debt|finance/warning" },
    beats: [
      { text: "Nợ tăng dần qua từng năm", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "dòng vốn liên tục chảy", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Trong suốt quá trình đó, rất nhiều người tin",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Everyone thinks they'll get off in time.",
    viewerFocus: "investor on the platform, sure he'll step off",
    slots: { stage: "assets/scenes/subway_platform.svg", who: "characters/cat_investor_phone", anchorA: "stand", caption: "Ai cũng nghĩ mình kịp bước xuống" },
  },
  {
    marker: "Đó cũng là suy nghĩ xuất hiện trong hầu hết",
    grammar: "PHOTO_EVIDENCE", emotion: "sad", photoTreatment: "full_bleed",
    purpose: "Callback to the crash chart: that belief is what breaks it.",
    viewerFocus: "the crash chart again",
    slots: { photo: "backgrounds/evidence-market-pexels-10653886.jpg", caption: "Chính niềm tin ấy khiến mọi thứ sụp đổ" },
  },

  // ── Part 7: outlook and close ────────────────────────────────────────
  {
    marker: "Vậy bao giờ người Hàn Quốc mới dừng",
    grammar: "DIALOGUE_QA", emotion: "curious",
    purpose: "When will it stop? Nobody knows.",
    viewerFocus: "question and honest answer",
    slots: { asker: "worker", answerer: "host", askerText: "Bao giờ mới dừng?", answererText: "Chưa ai biết." },
    beats: [
      { text: "Nhưng câu trả lời", importance: 0.6, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },
  {
    marker: "Bước sang năm 2026",
    grammar: "COMPARE", emotion: "urgent",
    purpose: "Foreigners sell, retail keeps buying.",
    viewerFocus: "foreign outflow vs retail buying",
    slots: { left: "Nước ngoài: rút vốn", right: "Cá nhân: vẫn mua vào", leftAsset: "people/company", rightAsset: "people/person" },
    beats: [
      { text: "bên kia là nhà đầu tư cá nhân", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Nhiều người tin rằng thị trường chỉ đang giảm tạm thời",
    grammar: "CHAR_PROP", emotion: "hopeful",
    purpose: "Some keep borrowing, betting on the rebound.",
    viewerFocus: "signing for another loan",
    slots: { who: "characters/cat_investor_contract", prop: "finance/loan", label: "Vay tiếp, chờ hồi phục" },
    beats: [
      { text: "Biết đâu lần này mình đúng", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_think" },
    ],
  },
  {
    marker: "Tất nhiên kịch bản lạc quan",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "The optimistic case: chips, AI, world-class firms.",
    viewerFocus: "host in a factory, chart going up",
    slots: { stage: "assets/scenes/factory.svg", who: "characters/cat_happy", anchorA: "stand", prop: "finance/chart_up", propPlacement: "right", caption: "Bán dẫn · AI · tăng trưởng dài hạn" },
  },
  {
    marker: "Nếu mọi thứ thuận lợi",
    grammar: "CHAR_PROP", emotion: "hopeful",
    purpose: "The market could resume rising.",
    viewerFocus: "an upward trend",
    slots: { who: "characters/cat_happy", prop: "finance/trending_up", label: "Có thể đi lên sau điều chỉnh" },
  },
  {
    marker: "Nhưng có cơ hội thì luôn có rủi ro",
    grammar: "ICON_TRIPLE", emotion: "concern",
    purpose: "Three risks that remain.",
    viewerFocus: "leverage, household debt, slow economy",
    slots: { items: "Đòn bẩy rất cao|Nợ hộ gia đình top đầu|Kinh tế thực phục hồi chậm", icons: "finance/loan|finance/debt|finance/trending_down" },
    beats: [
      { text: "nợ hộ gia đình vẫn thuộc nhóm", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "nền kinh tế thực", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Khi một hệ thống đã chất đầy đòn bẩy",
    grammar: "POLICY_LIST", emotion: "urgent",
    purpose: "Any shock now hits harder.",
    viewerFocus: "four possible shocks",
    slots: { items: "Lãi suất toàn cầu|Địa chính trị|Ngành chip|Tâm lý đổi chiều", icons: "finance/interest_rate|finance/exchange|props/computer_desk|props/brain" },
    beats: [
      { text: "cú sốc địa chính trị", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "trong ngành chip", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "tâm lý thị trường đổi chiều", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Vì vậy, điều đáng quan sát nhất",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "The closing question, under the night sky.",
    viewerFocus: "host on a rooftop at night",
    slots: { stage: "assets/scenes/rooftop_night.svg", who: "characters/cat_think", anchorA: "stand", caption: "Làm giàu mà không phải cược lớn hơn?" },
  },
  {
    marker: "Cảm ơn các bạn đã theo dõi",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "CTA; the clover from the hook returns.",
    viewerFocus: "happy host with the clover",
    slots: { who: "characters/cat_happy", prop: "props/clover", label: "Đăng ký kênh nhé!" },
  },
];
