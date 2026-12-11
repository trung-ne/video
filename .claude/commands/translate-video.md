---
model: opus
description: Làm bản ngôn ngữ khác của một video lean đã duyệt — dịch script, sửa storyboard từng scene, TTS đúng giọng, render
argument-hint: <project-id> <lang>  (vd: video-013-lean-v2-han-quoc en)
---

# /translate-video — Bản đa ngôn ngữ từ một video gốc

Đầu vào: `$ARGUMENTS` = `<project-id gốc> <lang>`. Project gốc phải là **lean** và đã
được duyệt (tốt nhất đã render). Bản dịch là **project mới**, project gốc không bị sửa.
Mẫu đã làm: `video-015-en-korea-leverage-full-v2` (bản tiếng Anh của video-012/013).

## Giọng đọc theo ngôn ngữ

| lang | Engine / voice | `--lang` align | Ghi chú |
|---|---|---|---|
| en | `--engine kokoro --voice am_echo --speed 1.15` (tự nhiên nhất) hoặc Edge `en-US-GuyNeural` | en | |
| ja | Edge `ja-JP-KeitaNeural` / `ja-JP-NanamiNeural` | ja | font tự chọn theo `--lang` — xem dưới |
| ko | Edge `ko-KR-InJoonNeural` / `ko-KR-SunHiNeural` | ko | |
| de | Edge `de-DE-ConradNeural` / `de-DE-KatjaNeural` | de | font Latin, không cần font riêng |
| zh | Edge `zh-CN-YunxiNeural` / `zh-CN-XiaoxiaoNeural` | zh | |
| khác | Edge `<locale>-<Name>Neural` | mã ISO 2 chữ | Hỏi người dùng nếu không rõ giọng |

## Font (sửa 2026-12-09)

Font chọn theo ngôn ngữ đọc (`--lang` → alignment → `timeline.language`), code ở
[scriptFonts.ts](../../src/engine/scriptFonts.ts):
- **Video:** khung gốc mang `lang` + ép stack `'Segoe UI', <font CJK>` — ja: Yu Gothic UI
  (đúng tự dạng Nhật, không rơi về font Trung), ko: Malgun Gothic, zh: Microsoft YaHei UI.
  Chữ Latin/số vẫn là Segoe UI.
- **Shorts:** hook/CTA vẽ bằng YuGothB / malgunbd / msyhbd; ja/zh ngắt dòng theo ký tự
  (、。」 không đứng đầu dòng), chữ CJK tính rộng gấp đôi.
- Vì vậy **`--lang` phải đúng** khi chạy `npm run lean` — sai lang là sai font.
- Ngôn ngữ chưa có trong bảng (Thái, Ả Rập, Hindi…): render thử một khung có chữ đó
  và xem ảnh trước khi viết storyboard; thêm vào `scriptFonts.ts` nếu cần font riêng.

## Các bước

1. **Kiểm tra gốc:** đọc `projects/<gốc>/script.txt`, `storyboard-data.ts`; xác nhận
   `QUALITY_PROFILE = "lean"`. Ngôn ngữ ngoài bảng → kiểm tra font theo mục trên.
2. **Tạo project:** `projects/<số mới>-<lang>-<slug>/`. Số mới = số lớn nhất trong
   `projects/` + 1. Chép `transcript.txt` gốc (để truy nguồn) — **không** chép file sinh ra
   (`storyboard.json`, `timeline.json`, audio, `words.json`…).
3. **Dịch `script.txt`** theo cùng luật với [/translate-script](translate-script.md) — bắt buộc đọc
   [docs/translation/README.md](../../docs/translation/README.md) + style guide ngôn ngữ đích
   (`docs/translation/<lang>.md`; en/ko/ja/de đã có, ngôn ngữ khác thì hỏi người dùng). Viết lại
   tự nhiên như người bản xứ kể chuyện, không dịch máy; đối chiếu mọi con số theo bảng quy
   đổi đơn vị; số viết theo cách TTS ngôn ngữ đó đọc đúng. Ghi kèm
   `projects/<id mới>/translation-notes.<lang>.md` (thuật ngữ, quy đổi, chỗ bản địa hoá — thông tin Việt Nam đổi theo bước
   "Bản địa hoá thông tin Việt Nam" của /translate-script).
4. **Chép rồi sửa `storyboard-data.ts` từng scene** (luật 5: không regex/codemod hàng
   loạt). Với mỗi scene:
   - `marker` và `text` của beat → chuỗi con **nguyên văn** của script mới, đúng thứ tự.
   - Dịch chữ trên hình (`stat`, `caption`, `items`, `label`, `askerText`, `q`/`a`…) theo
     mục "Chữ trên hình" của style guide (giới hạn ký tự riêng từng ngôn ngữ); vượt thì rút
     gọn thay vì để tràn.
   - Câu dịch đổi nhịp (gộp/tách câu) → gộp/tách scene, sửa số beat `advance` cho khớp.
   - Giữ grammar/asset/stage/pose khi vẫn hợp; đổi khi câu dịch nói khác đi.
   - Ghi chú đầu file: dịch từ project nào, ngôn ngữ, giọng.
   - Video dài: làm theo từng phần, sau mỗi phần chạy `npm run lean -- --project <id> --to build`.
5. **Chạy:** `npm run lean -- --project <id> --voice <voice> --lang <lang>`
   (thêm `--engine kokoro` cho en nếu dùng Kokoro).
6. **Nghe thử + kiểm tra align:** xem `projects/<id>/alignment.json` có marker nào khớp
   kém/thiếu không — ja/zh không có dấu cách nên dễ lệch; nếu lệch, chọn marker là cụm
   dài hơn, có dấu câu. Nghe vài `public/audio/<id>/sceneNN.wav` xem số/tên riêng đọc đúng.
7. **Duyệt hình:** subagent `visual-reviewer` đọc `diagnostics/<id>/contact/`; chú ý
   riêng: chữ tràn/bị cắt, ô vuông thiếu glyph, chữ chưa dịch còn sót. Sửa, chạy
   `--from build`. Tối đa 2 vòng cho cùng một lỗi.
8. **Render:** `npm run render -- --project <id>`.
9. **Gợi ý bước tiếp:** nhắc người dùng `/shorts <id>` (hook phải viết bằng ngôn ngữ đích).

## Điều kiện hoàn thành

`output/<id>/video.mp4` mới với gate kỹ thuật pass, contact sheet đã duyệt, không còn chữ
ngôn ngữ gốc trên hình hay trong lời đọc. Báo lại: đường dẫn MP4, thời lượng so với bản
gốc, số scene (và scene nào đã gộp/tách), chỗ đã bản địa hoá, điểm còn yếu.

Lỗi lặp lại sau 2 lần sửa → dừng, báo blocker kèm log (`npm run triage -- --report <report>`).
