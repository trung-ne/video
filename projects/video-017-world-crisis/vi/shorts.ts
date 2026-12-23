// Promo Shorts cut from the rendered long video (npm run shorts -- --project <id>).
// Each pick is a hand-made editorial call: it must open on a line that grabs
// on its own, and close on a complete payoff. Scene ids come from
// `npm run shorts -- --project <id> --list` (same v2-* ids as the en version).

import type { ShortSpec } from "../../../src/engine/shortsPlan";

export const SHORTS_CTA = "Xem bản đầy đủ trên kênh";

export const SHORTS: ShortSpec[] = [
  // Batch 1 — 2026-12-13
  {
    // Con số sốc (365 nghìn tỷ đô, ~310% GDP) → ví dụ tính tiền: cùng khoản nợ 1 tỷ, lãi gấp 4.
    id: "no-toan-cau-365-nghin-ty",
    hook: "Thế giới đang nợ 365 nghìn tỷ đô",
    ranges: [["v2-023", "v2-026"], ["v2-030", "v2-032"]],
  },
  {
    // Ví dụ cụ thể + vòng luẩn quẩn: bão → bảo hiểm rút → giá nhà giảm → hạ tầng yếu.
    id: "bao-va-bao-hiem",
    hook: "Vì sao bão làm nhà bạn mất giá?",
    ranges: [["v2-101", "v2-106"]],
  },
  {
    // Góc đồng cảm, phổ quát: nhà tăng giá gấp nhiều lần vs người trẻ; "luật viết sẵn trước khi họ xuất hiện".
    id: "tro-choi-cua-nguoi-tre",
    hook: "Vì sao người trẻ thấy cuộc chơi bất công?",
    ranges: [["v2-124", "v2-126"], ["v2-132", "v2-133"]],
  },
];
