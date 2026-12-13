---
model: opus
description: Làm bản ngôn ngữ khác của một video lean đã duyệt — dịch script, tự tra cứu và đổi thông tin Việt Nam sang nước của ngôn ngữ đích hoặc góc toàn cầu, sửa storyboard từng scene, TTS đúng giọng, render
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
| ja | `--engine kokoro --voice jf_nezumi --speed 1.15` (mặc định) hoặc Edge `ja-JP-KeitaNeural` | ja | font tự chọn theo `--lang` — xem dưới |
| ko | Edge `ko-KR-InJoonNeural` (mặc định) / `ko-KR-SunHiNeural` | ko | |
| de | Edge `de-DE-ChristophNeural` (mặc định) / `de-DE-TanjaNeural` | de | font Latin, không cần font riêng |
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
- Vì vậy **`--lang` phải đúng** — project `<video>/<lang>` tự lấy đúng từ tên folder.
- Ngôn ngữ chưa có trong bảng (Thái, Ả Rập, Hindi…): render thử một khung có chữ đó
  và xem ảnh trước khi viết storyboard; thêm vào `scriptFonts.ts` nếu cần font riêng.

## Các bước

1. **Kiểm tra gốc:** đọc `projects/<gốc>/script.txt`, `storyboard-data.ts`; xác nhận
   `QUALITY_PROFILE = "lean"`. Ngôn ngữ ngoài bảng → kiểm tra font theo mục trên.
2. **Tạo project trong folder của video gốc:** `projects/<video>/<lang>/` — cùng số với
   video gốc, không cấp số mới:
   `npx ts-node scripts/new-project.ts --transcript projects/<gốc>/transcript.txt --video <video> --lang <lang>`
   (transcript gốc chép vào để truy nguồn). **Không** chép file sinh ra (`storyboard.json`,
   `timeline.json`, audio, `words.json`…). Gốc là project phẳng cũ (`video-015-…`) → hỏi
   người dùng có chuyển nó vào layout mới bằng `scripts/migrate-project-layout.ts` trước không.
3. **Dịch `script.txt`** theo cùng luật với [/translate-script](translate-script.md) — bắt buộc đọc
   [docs/translation/README.md](../../docs/translation/README.md) + style guide ngôn ngữ đích
   (`docs/translation/<lang>.md`; en/ko/ja/de đã có, ngôn ngữ khác thì hỏi người dùng). Viết lại
   tự nhiên như người bản xứ kể chuyện, không dịch máy; đối chiếu mọi con số theo bảng quy
   đổi đơn vị; số viết theo cách TTS ngôn ngữ đó đọc đúng. Số liệu nghi ngờ → tự tra nguồn
   như bước "Tự kiểm chứng" của /translate-script.
   **Bản địa hoá thông tin Việt Nam — tự tra, tự sửa** theo mục
   [Bản địa hoá thông tin Việt Nam](../../docs/translation/README.md#bản-địa-hoá-thông-tin-việt-nam)
   của README: liệt kê mọi chỗ nhắc Việt Nam (lời đọc **và** chữ/hình trong
   `storyboard-data.ts`) → phân loại → chỗ lấy Việt Nam làm quy chiếu người xem đổi sang thị
   trường đích (en → toàn cầu, cần một nước thì Mỹ · ko → Hàn · ja → Nhật · de → Đức) bằng số
   liệu **đã tra nguồn** (WebSearch, gửi các truy vấn cùng lượt); Việt Nam là chủ đề thì giữ;
   video nói về chính nước đích thì so với thế giới; không có số tin cậy thì viết khái quát
   hoặc bỏ câu, không bịa. Cuối bước, soát sót Việt Nam trên script mới.
   Ghi kèm `projects/<id mới>/translation-notes.<lang>.md`: thuật ngữ, quy đổi, mục
   **Bản địa hoá Việt Nam** (câu Việt gốc → loại → câu đích → nguồn + thời điểm, kèm scene
   bị ảnh hưởng), mục **Kiểm chứng**, mục "Cần người dùng xác nhận".
4. **Chép rồi sửa `storyboard-data.ts` từng scene** (luật 5: không regex/codemod hàng
   loạt). Với mỗi scene:
   - `marker` và `text` của beat → chuỗi con **nguyên văn** của script mới, đúng thứ tự.
   - Dịch chữ trên hình (`stat`, `caption`, `items`, `label`, `askerText`, `q`/`a`…) theo
     mục "Chữ trên hình" của style guide (giới hạn ký tự riêng từng ngôn ngữ); vượt thì rút
     gọn thay vì để tràn.
   - Câu dịch đổi nhịp (gộp/tách câu) → gộp/tách scene, sửa số beat `advance` cho khớp.
   - **Hình theo bản địa hoá:** scene có câu đã đổi Việt Nam → nước đích/toàn cầu thì hình
     phải đổi theo: con số (`stat`), nhãn/caption nhắc Việt Nam hay VNĐ, icon/cờ/ảnh/stage
     mang dấu hiệu Việt Nam (đồng, cờ đỏ sao vàng, nón lá, phố Việt…) → asset của nước đích
     hoặc asset trung tính (`npm run list-assets`; thiếu thì icon tự sinh qua `ASSET_BRIEFS`,
     xem /add-asset). Câu đã bỏ → bỏ hoặc gộp scene đó. Không để hình nói Việt Nam khi lời
     đọc đã nói nước khác.
   - Giữ grammar/asset/stage/pose khi vẫn hợp; đổi khi câu dịch nói khác đi.
   - Ghi chú đầu file: dịch từ project nào, ngôn ngữ, giọng.
   - Video dài: làm theo từng phần, sau mỗi phần chạy `npm run lean -- --project <id> --to build`.
5. **Chạy:** `npm run lean -- --project <video>/<lang>` — giọng, engine và `--lang` tự lấy
   theo folder ngôn ngữ (bảng trên chỉ cần khi muốn đổi giọng: thêm `--voice …`).
6. **Nghe thử + kiểm tra align:** xem `projects/<id>/alignment.json` có marker nào khớp
   kém/thiếu không — ja/zh không có dấu cách nên dễ lệch; nếu lệch, chọn marker là cụm
   dài hơn, có dấu câu. Nghe vài `public/audio/<id>/sceneNN.wav` xem số/tên riêng đọc đúng.
7. **Duyệt hình:** subagent `visual-reviewer` đọc `diagnostics/<id>/contact/`; chú ý
   riêng: chữ tràn/bị cắt, ô vuông thiếu glyph, chữ chưa dịch còn sót, hình còn mang dấu
   hiệu Việt Nam ở scene đã bản địa hoá. Sửa, chạy
   `--from build`. Tối đa 2 vòng cho cùng một lỗi.
8. **Render:** `npm run render -- --project <id>`.
9. **Gợi ý bước tiếp:** nhắc người dùng `/shorts <id>` (hook phải viết bằng ngôn ngữ đích).

## Điều kiện hoàn thành

`output/<id>/video.mp4` mới với gate kỹ thuật pass, contact sheet đã duyệt, không còn chữ
ngôn ngữ gốc trên hình hay trong lời đọc, không còn quy chiếu Việt Nam chưa xử lý (lời đọc
lẫn hình), mọi số thay thế đều có nguồn. Báo lại: đường dẫn MP4, thời lượng so với bản
gốc, số scene (và scene nào đã gộp/tách), các chỗ Việt Nam đã đổi thành gì (kèm nguồn), chỗ
cần người dùng xác nhận, điểm còn yếu.

Lỗi lặp lại sau 2 lần sửa → dừng, báo blocker kèm log (`npm run triage -- --report <report>`).
