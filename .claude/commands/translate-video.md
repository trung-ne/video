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
| en | `--engine kokoro --voice am_michael` (tự nhiên nhất) hoặc Edge `en-US-GuyNeural` | en | |
| ja | Edge `ja-JP-KeitaNeural` / `ja-JP-NanamiNeural` | ja | **Cần sửa font trước** — xem dưới |
| ko | Edge `ko-KR-InJoonNeural` / `ko-KR-SunHiNeural` | ko | |
| zh | Edge `zh-CN-YunxiNeural` / `zh-CN-XiaoxiaoNeural` | zh | |
| khác | Edge `<locale>-<Name>Neural` | mã ISO 2 chữ | Hỏi người dùng nếu không rõ giọng |

## Font (đã kiểm tra 2026-12-06)

Render dùng font hệ thống (`'Segoe UI', …, sans-serif`), không có webfont. Máy hiện có
Yu Gothic, Malgun Gothic, Microsoft YaHei → **ko và zh hiển thị đúng, không ô vuông**.
**ja bị lỗi:** không có `lang="ja"` nên chữ Hán bị vẽ bằng font Trung (YaHei) trong khi
kana dùng font Nhật — lệch kiểu chữ, sai tự dạng. Trước video tiếng Nhật đầu tiên phải
sửa code chung (đặt `lang` hoặc font stack theo ngôn ngữ project) — dừng và báo người
dùng nếu chưa sửa. Ngôn ngữ chưa có trong bảng (Thái, Ả Rập, Hindi…): render thử một
khung có chữ đó và xem ảnh trước khi viết storyboard.

## Các bước

1. **Kiểm tra gốc:** đọc `projects/<gốc>/script.txt`, `storyboard-data.ts`; xác nhận
   `QUALITY_PROFILE = "lean"`. Kiểm tra font theo mục trên.
2. **Tạo project:** `projects/<số mới>-<lang>-<slug>/`. Số mới = số lớn nhất trong
   `projects/` + 1. Chép `transcript.txt` gốc (để truy nguồn) — **không** chép file sinh ra
   (`storyboard.json`, `timeline.json`, audio, `words.json`…).
3. **Dịch `script.txt`:** viết lại tự nhiên như người bản xứ kể chuyện, không dịch máy.
   Giữ số liệu đúng sự thật; bản địa hoá đơn vị/ví dụ khi cần (VNĐ → USD kèm quy đổi, tên
   gọi quen thuộc với khán giả đích). Giữ cold open mạnh, mỗi dòng một đoạn. Số viết theo
   cách TTS ngôn ngữ đó đọc đúng.
4. **Chép rồi sửa `storyboard-data.ts` từng scene** (luật 5: không regex/codemod hàng
   loạt). Với mỗi scene:
   - `marker` và `text` của beat → chuỗi con **nguyên văn** của script mới, đúng thứ tự.
   - Dịch chữ trên hình (`stat`, `caption`, `items`, `label`, `askerText`, `q`/`a`…), giữ
     1–3 từ; ngôn ngữ dài chữ (en/de) thì rút gọn thay vì để tràn.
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
