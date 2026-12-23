// Promo Shorts cut from the rendered Korean long video (npm run shorts -- --project <id>).
// Same scene structure as the English cut (../en/shorts.ts); ranges were re-checked against
// the Korean narration (--list) and trimmed where the Korean read runs longer than 60s.

import type { ShortSpec } from "../../../src/engine/shortsPlan";

export const SHORTS_CTA = "전체 영상은 채널에서";

export const SHORTS: ShortSpec[] = [
  // Batch 1 — 2026-12-13
  {
    // Shock number + comeback: one month of payroll, 249,000 of 250,000 chips returned, "30 days" motto, RIVA 128.
    id: "nvidia-near-death",
    hook: "엔비디아, 1997년에 망할 뻔했다",
    ranges: [["scene-001", "scene-001"], ["scene-019", "scene-019"], ["scene-021", "scene-022"], ["scene-024", "scene-024"]],
  },
  {
    // Universal explainer: why chips made for games ended up running AI.
    id: "gaming-chips-run-ai",
    hook: "AI는 왜 게임용 칩으로 돌아갈까?",
    ranges: [["scene-045", "scene-047"]],
  },
  {
    // Counter-intuitive moat: CUDA, not the chip — QWERTY analogy, ends on the lasting advantage.
    id: "cuda-qwerty-moat",
    hook: "엔비디아의 진짜 무기는 칩이 아니다",
    ranges: [["scene-081", "scene-081"], ["scene-084", "scene-085"]],
  },
];
