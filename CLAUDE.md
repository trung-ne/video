# Cat Explainer Video System

Hệ thống tạo video giải thích tài chính 2D phong cách "Mèo giải thích" (Remotion).
Mục tiêu: làm hàng trăm video chỉ bằng cách đổi script, không vẽ lại asset hay
làm lại animation.

Pipeline: **transcript → `script.txt` đã biên tập → `storyboard-data.ts` viết tay →
TTS đo thời lượng → alignment → compile → contact sheet → render một lần.**

## Hai profile — video mới luôn dùng LEAN

| | **lean** (mặc định cho video mới) | strict (legacy, video-001…010) |
|---|---|---|
| Khai báo | `export const QUALITY_PROFILE = "lean"` trong `storyboard-data.ts` | không khai |
| Narration | `script.txt` đã biên tập | `transcript.txt` thô |
| Scene | 1 ý trọn câu (1–3 câu, ~5–15s) | chia theo mật độ/cadence |
| Gate chặn | chỉ lỗi kỹ thuật (`LEAN_HARD_RULES` trong [leanProfile.ts](src/ai/leanProfile.ts)) | ~105 luật, gồm cả thẩm mỹ |
| Cổng hình ảnh | duyệt contact sheet | pixel visual audit |
| Chunk / SECTIONS / VISUAL_TREATMENT_PLAN | không cần | bắt buộc với video dài |

Vì sao: khi luật thẩm mỹ thành gate, agent tối ưu con số thay vì video (Goodhart) —
video-007…010 chậm hơn và tệ hơn bản cũ chỉ check cuối. Luật strict đầy đủ:
[docs/reference/strict-profile.md](docs/reference/strict-profile.md) — chỉ áp dụng
cho project không khai lean.

## Quy trình lean

1. **Tạo project:** `npx ts-node scripts/new-project.ts --transcript <file> --name <slug> --lang <lang>`
   (video mới) hoặc `… --video <NNN> --lang <lang>` (thêm ngôn ngữ cho video đã có) — tạo sẵn
   `script.txt` + khung `storyboard-data.ts` lean. Xem [Một video một folder](#một-video-một-folder).
2. **Biên tập `script.txt`** — mỗi dòng một đoạn. Sửa lỗi ASR (Marin→margin,
   CPI→KOSPI, đoàn bảy→đòn bẩy), bỏ từ đệm/lặp, đưa con số sốc nhất lên làm cold
   open, không chào hỏi. Số liệu phải đúng sự thật; nghi ngờ thì viết thận trọng.
   TTS đọc nguyên văn file này.
3. **Viết `storyboard-data.ts`** (xem [Viết storyboard](#viết-storyboard)).
4. **Chạy một lệnh:** `npm run lean -- --project <id>`
   → build → TTS (tự retry) → align → compile → contact sheet. Chạy lại từ một bước:
   `--from build|tts|align|compile|contact`. TTS/alignment dùng cache, sửa hình
   rồi `--from build` rất nhanh.
5. **Duyệt hình** `diagnostics/<id>/contact/sheet-*.png` — tự xem hoặc giao agent
   `visual-reviewer` (ngữ cảnh mới, độc lập với người viết). Sửa scene trong
   `storyboard-data.ts`; lỗi lặp ở mọi scene cùng một grammar → sửa grammar trong
   [visualGrammars.ts](src/engine/visualGrammars.ts). Chụp lại scene đã sửa:
   `npm run contact-sheet -- --project <id> --scene scene-007,scene-012`.
6. **Render một lần:** `npm run render -- --project <id>` → `output/<id>/video.mp4`.
   Schema, timing/provenance, va chạm không gian, encoding, audio vẫn chặn; điểm
   đạo diễn và pixel audit chỉ in ra để tham khảo. Render tự trộn tiếng whoosh ở mỗi lần
   cắt cảnh và pop ở mỗi beat ([sfxCues.ts](src/audio/sfxCues.ts) → [mix-sfx.py](scripts/mix-sfx.py),
   tổng hợp bằng code, không cần file âm thanh) trước bước master loudness.

Runbook chi tiết: [docs/runbooks/lean-pipeline.md](docs/runbooks/lean-pipeline.md).

## Luật cứng (mọi profile)

1. **Chỉ Route A.** Agent đọc script và viết tay `storyboard-data.ts`. Route B/API
   đã khóa: không chạy `npm run generate`, `generate-timeline.ts`, `new-project.ts --auto`.
2. **Sửa đúng tầng.** Nguồn = `script.txt` + `storyboard-data.ts` (+ asset).
   `storyboard.json`, `timeline.json`, audio, `words.json`, report, output đều là
   sản phẩm sinh ra — không sửa tay, không lưu `events[]` ra đĩa.
3. **TTS + alignment chạy trước compile** — compiler chốt khung hình theo audio thật.
4. **Không bỏ qua gate kỹ thuật.** `--skip-*`, `--diagnostic*` chỉ để chẩn đoán,
   không xuất bản. Gate kỹ thuật fail → sửa nguồn, không hạ ngưỡng.
5. **Không sinh scene cơ học.** Không dùng modulo/index, `BEATS.map(helper)`,
   regex/codemod hàng loạt để điền grammar/pose/slot. Mỗi scene là một quyết định
   đạo diễn riêng cho câu đó.
6. **Cùng một lỗi lặp lại y hệt sau 2 lần sửa → dừng**, báo blocker kèm log; không
   lặp mù để vượt gate.
7. **Không thêm asset vào `public/assets/`** (legacy). Asset mới → [/add-asset](.claude/commands/add-asset.md).

## Nguyên tắc gate: lỗi thành check, nhưng chỉ lỗi khách quan

Mỗi lỗi tìm được nên làm hệ thống tốt hơn, không chỉ sửa một video:
- **Lỗi khách quan** (đè hình, chữ bị cắt, thiếu asset, phụ đề chồng chữ, sai dấu
  câu/số trong TTS, ảnh có mặt người) gặp lần thứ 2 → thêm check kỹ thuật/test
  (`LEAN_HARD_RULES`, `scripts/test.ts`) hoặc sửa code chung (grammar, compiler).
- **Lỗi thẩm mỹ** (nhàm, ít mèo, hình chưa hợp ý) → ghi vào checklist duyệt hình
  hoặc phần gợi ý dưới đây. **Không** biến thành gate chặn hay chỉ số để tối ưu.

## Viết storyboard

```ts
import type { LeanAuthoredScene } from "../../src/types/storyboard";
export const QUALITY_PROFILE = "lean";
export const VISUAL_STYLE = "icon";   // video mới: icon trần, không pill chữ, không đĩa màu sau mèo
// export const SUBTITLES = false;    // tuỳ chọn: tắt phụ đề burned-in cho cả video
export const CAST = { host: { src: "characters/cat_explain", poseFamily: "narrator" as const } };
export const SCENES: LeanAuthoredScene[] = [
  { marker: "Đầu năm 2026, chỉ trong vài ngày",       // cụm nguyên văn trong script.txt, theo thứ tự
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Mở bằng con số sốc.", viewerFocus: "KOSPI -18%",
    slots: { stat: "-18%", anchor: "finance/trending_down", who: "characters/cat_surprised", caption: "KOSPI · vài ngày" },
    beats: [ /* tuỳ chọn, xem dưới */ ] },
];
```
Mẫu đầy đủ: [projects/video-011-lean-han-quoc/storyboard-data.ts](projects/video-011-lean-han-quoc/storyboard-data.ts).

**Grammar → slot bắt buộc** (nguồn: [grammarRegistry.ts](src/engine/grammarRegistry.ts)):

| Grammar | Slot | Dùng khi |
|---|---|---|
| STAT_REVEAL | stat, anchor, caption (+who) | một con số |
| CHAR_PROP | who, prop (+label) | mèo + đồ vật nói thay lời |
| TABLEAU | stage, who, anchorA (+seatB, anchorB, lineA/B, prop, caption) | cảnh có bối cảnh |
| DIALOGUE_QA | asker, answerer, askerText, answererText (+stage, anchorA/B) | hai nhân vật đối đáp |
| COMPARE / VISUAL_METAPHOR | left,right / setup,payoff + leftAsset, rightAsset | đối chiếu, ẩn dụ |
| CAUSE_EFFECT | cause, effect, causeIcon, effectIcon | một nhân → một quả |
| ICON_TRIPLE / DIAGRAM | items, icons (ngăn bằng `\|`) | 3 khái niệm / vòng lặp, quy trình |
| POLICY_LIST | items, icons (3–4 mục) | danh sách nguyên nhân/biện pháp |
| QA_REVEAL | q, a (+who) | hỏi rồi trả lời |
| SOLO | who, keyword (+prop) | mèo nói thẳng với khán giả |
| EVIDENCE | body (+title, source) | trích dẫn, số liệu dạng thẻ |
| FRAMEBOX | content (ảnh) (+caption, who) | ảnh trong khung TV, mèo bình luận |
| PHOTO_EVIDENCE | photo (+caption), `photoTreatment` | ảnh thật làm "cú đấm" |
| BUILD_UP | icons (+items nhãn ngắn, who, photo, carry) | icon hiện dần trên một khung; `carry: "yes"` nối tiếp khung của scene BUILD_UP trước (≤6 icon/chuỗi); `photo` = ảnh mờ làm nền |

**Beat** (đổi hình đúng lúc đọc tới cụm từ; `text` phải là chuỗi con nguyên văn của narration scene):
- `swap_pose` — TABLEAU/DIALOGUE_QA/CHAR_PROP, `targetAssetId: "characters/..."`
- `swap_asset` — TABLEAU/CHAR_PROP, `targetSlot: "prop"`
- `advance`, `targetSlot: "next"` — COMPARE/VISUAL_METAPHOR/CAUSE_EFFECT/QA_REVEAL: 1 lần; ICON_TRIPLE/DIAGRAM/POLICY_LIST: số mục − 1; BUILD_UP: số icon − 1 (có `carry`: số icon)
- `handoff`, `targetSlot: "answerer"` — DIALOGUE_QA

Chỉ thêm beat khi câu thật sự có khoảnh khắc đổi; không thêm để đủ số.

**Bối cảnh (stage):** mỗi stage chỉ dùng **một lần mỗi video** (compiler tự đổi
stage trùng sang stage khác — tránh để không mất ý). Anchor hợp lệ:
[stageAnchors.ts](src/engine/stageAnchors.ts).

**Gợi ý thẩm mỹ** (từ phân tích video mẫu `refer/meo.mp4`; dùng khi duyệt, không phải gate):
- Nền trắng + nhân vật to là mặc định. Ảnh thật: tràn màn hình làm "cú đấm", hoặc làm mờ làm nền cho icon (BUILD_UP `photo`) — kênh gốc dùng cả hai.
- Ít chữ: kênh gốc gần như không có chữ ngoài con số/nhãn 1–3 từ. Dồn ý vào icon, để lời đọc nói phần còn lại.
- Ít cắt: chuỗi ý liên tiếp về cùng một chủ đề → BUILD_UP + `carry` để icon tích luỹ thay vì xoá trắng mỗi câu.
- Pose đổi theo từng câu: lo → `cat_sad`/`cat_surprised`, hỏi → `cat_think`/`cat_shrug`,
  giải thích → `cat_explain`, `cat_happy` chỉ khi thật sự tích cực.
- Một khung hình một lớp chữ; vùng y > 0.75 dành cho phụ đề.
- 3 giây đầu phải thấy rõ nhân vật/tiêu đề. Đa dạng grammar; tránh nhiều SOLO liền nhau.
- Mèo tương tác với đồ vật (nhìn/chỉ vào prop); nhắc danh từ có icon → hiện icon.
- Nhịp: giải thích dài hơn, cao trào ngắn và dồn; sau reveal lớn để khoảng thở.
- Khép vòng: hình ảnh ở hook quay lại ở kết.

## Shorts quảng cáo (cắt từ video dài đã render)

Sau `npm run render`, cắt 4–6 short dọc 1080×1920 để quảng bá video dài:
1. `npm run shorts -- --project <id> --list` — danh sách scene kèm thời gian + lời đọc.
2. Viết tay `projects/<id>/shorts.ts` (mẫu: [video-015](projects/video-015-en-korea-leverage-full-v2/shorts.ts)):
   `SHORTS_CTA` + mỗi short `{ id, hook, ranges: [["v2-001","v2-003"], …] }`. Dải scene
   phát theo thứ tự viết, ghép được đoạn không liền nhau; cắt luôn đúng biên scene.
3. `npm run shorts -- --project <id> [--only a,b]` → `output/<id>/shorts/<id>.mp4`
   (nền mờ, hook trên, video 16:9 giữa, CTA 4 giây cuối).

Chọn đoạn là quyết định biên tập, không chấm điểm tự động. Đoạn dễ viral: con số sốc,
nghịch lý/phản trực giác, ví dụ tính tiền cụ thể, sự thật lạ (jeonse, "ants"), bài học
phổ quát, góc đồng cảm "đặt mình vào vai". Mỗi short tự đứng được: câu đầu phải tự gây
tò mò (không mở bằng "And…", "So…", không cần ngữ cảnh trước), kết ở một ý trọn; 25–60s;
bỏ lời chào/kêu gọi đăng ký của video gốc. Hook ≤ 2 dòng (~40 ký tự), không lặp nguyên
văn câu đầu. Script chặn nếu `video.mp4` lệch thời lượng với `timeline.json` (render cũ).

## Asset

- Viết **ref logic** (`characters/cat_explain`, `finance/money`, `props/book`,
  `assets/scenes/cafe.svg`); [assetPaths.ts](src/engine/assetPaths.ts) tra alias trong
  `public/assets.manifest.json`. Style hiện dùng: `ASSET_STYLE` trong `.env`
  (`public/styles/<style>/generated-assets/`).
- Ref thiếu art (icon `finance|props|people|ui/<tên>`, nhân vật `characters/<tên>`) được
  `npm run lean` tự vẽ trước build bằng `scripts/generate-assets.ts` (style-local, cần
  `AISTUDIO_API_KEY`; mô tả qua `export const ASSET_BRIEFS` trong storyboard-data.ts;
  `--no-auto-assets` để bỏ). Stage thiếu vẫn phải vẽ tay + anchor. Chi tiết: /add-asset.
- Xem asset có sẵn: `npm run list-assets`. Ảnh thật chỉ dùng danh sách
  `approvedPhotoPaths()` ([photoPolicy.ts](src/engine/photoPolicy.ts)) — không có mặt người.
- Pose mèo: `cat` `cat_explain` `cat_talk` `cat_think` `cat_surprised` `cat_happy`
  `cat_sad` `cat_shrug` `cat_point_left`; vai: `cat_teacher` `cat_business`
  `cat_investor_phone|contract|panic` `cat_worker` `cat_homebuyer` `cat_debt_burden` `cat_mom` `cat_dad`…

## Một video một folder

Mỗi video là một folder, mỗi ngôn ngữ một folder con; **project id = `<video>/<lang>`**
(vd `video-019-samsung-empire/ko`). Mọi chỗ ghi `<id>` dưới đây đều theo nghĩa đó:
`projects/<id>` = `projects/video-019-samsung-empire/ko/`, tương tự `public/audio/<id>`,
`output/<id>`, `diagnostics/<id>`.
- Mọi ngôn ngữ của một video dùng chung số `NNN` → không còn trùng số giữa các bản dịch.
  Thêm ngôn ngữ: `new-project.ts --video NNN --lang <lang>`, không cấp số mới.
- Folder `<video>/` chứa thêm file nguồn chung (transcript tiếng Việt, `transcript.<lang>.txt`
  + notes của /translate-script) cạnh các folder ngôn ngữ.
- `npm run lean` tự lấy giọng/engine/tốc độ/`--lang` theo folder ngôn ngữ
  ([projectPaths.ts](src/engine/projectPaths.ts) → `LANGUAGE_DEFAULTS`).
- `storyboard-data.ts` / `shorts.ts` ở sâu 3 cấp: import `../../../src/…`.
- Mọi script tính đường dẫn qua [projectPaths.ts](src/engine/projectPaths.ts); không tự ghép
  `path.join("projects", id)` hay lấy id bằng `path.basename`.
- Project phẳng cũ (`video-012`, `014`, `015`, `016` — `pm` đang trỏ tới 012/015) vẫn chạy
  như trước. Chuyển sang layout mới: `npx ts-node scripts/migrate-project-layout.ts
  --move <id cũ>=<video>/<lang> [--source <folder nguồn>=<video>] [--apply]` (mặc định chỉ in
  kế hoạch; `--apply` chuyển project/audio/output/diagnostics, sửa import và compile lại
  timeline từ cache, không chạy lại TTS; MP4 cũ cần render lại trước khi `publish`).

## Cấu trúc & lệnh

```
projects/<video>/        transcript.txt (nguồn tiếng Việt)  transcript.<lang>.txt + .notes.md
projects/<id>/   transcript.txt  script.txt  storyboard-data.ts   ← nguồn  (<id> = <video>/<lang>)
                 storyboard.json tts_scenes.json durations.json words.json alignment.json timeline.json ← sinh ra
public/audio/<id>/  sceneNN.wav voice.wav                          ← sinh ra
diagnostics/<id>/contact/   contact sheet (review, không publish)
output/<id>/video.mp4 + production-report.json                    ← render
```

```bash
npm run lean -- --project <id> [--from build|tts|align|compile|contact]
npm run lean -- --project <id> --engine kokoro [--voice am_echo] --speed 1.15   # tiếng Anh: Kokoro local (.venv-kokoro), không có tiếng Việt; --speed nằm trong khoá cache TTS
npm run contact-sheet -- --project <id> [--scene a,b]
npm run render -- --project <id>          # --strict để ép strict trên project lean; --no-sfx bỏ tiếng hiệu ứng
npm start                                 # Remotion Studio
npm run check                             # typecheck + toàn bộ test
npm run triage -- --report output/<id>/.runs/<run-id>/production-report.json   # chẩn đoán read-only
```

## Lưu ý vận hành

- Windows + Python: đặt `PYTHONIOENCODING=utf-8` (đã có sẵn trong `npm run lean`).
- Edge TTS hay lỗi `NoAudioReceived`: chạy lại, scene xong đã cache.
- Video 18 phút: TTS ~10–20 phút, align vài phút, render ~1,6× thời lượng video (4 tab Chrome song song, `--concurrency N` để đổi).
- `COPILOT.md` có thay đổi của người dùng — không sửa, không commit.

## Tài liệu tham khảo

- [docs/runbooks/lean-pipeline.md](docs/runbooks/lean-pipeline.md) — quy trình lean chi tiết
- [docs/reference/strict-profile.md](docs/reference/strict-profile.md) — luật strict/V4/V5, chunk, event types (legacy)
- [docs/rules_history.md](docs/rules_history.md) — luật V3 + phân tích 241 frame video mẫu
- [docs/runbooks/failure-triage.md](docs/runbooks/failure-triage.md) — chẩn đoán render fail
