---
model: opus
description: Full lean pipeline — transcript → script.txt → storyboard → TTS → contact sheet → MP4
argument-hint: <transcript-file> hoặc <project-id>
---

# /new-video — Lean production pipeline

Video mới luôn dùng profile **lean** (CLAUDE.md → *Quy trình lean*). Project strict
cũ (không khai `QUALITY_PROFILE`) dùng hợp đồng legacy:
[docs/reference/strict-new-video-command.md](../../docs/reference/strict-new-video-command.md).

## Ngôn ngữ

Xác định ngôn ngữ của kịch bản trước khi làm. File `<tên>.<lang>.txt` do
[/translate-script](translate-script.md) tạo ra là bản en/ko/ja/de đã biên tập; đọc kèm
`<tên>.<lang>.notes.md` và style guide [docs/translation/<lang>.md](../../docs/translation/README.md).

Một video = một folder, mỗi ngôn ngữ một folder con: project id là `<video>/<lang>`
(vd `video-019-samsung-empire/ko`). `npm run lean` tự lấy giọng, engine, tốc độ và `--lang`
theo folder ngôn ngữ — không cần truyền cờ:

| lang | Mặc định theo folder (`src/engine/projectPaths.ts`) |
|---|---|
| vi | Edge `vi-VN-NamMinhNeural` |
| en | Kokoro `am_echo`, `--speed 1.15` |
| ko | Edge `ko-KR-InJoonNeural`, `--speed 1.15` |
| ja | Kokoro `jf_nezumi`, `--speed 1.15` (cần `pyopenjtalk` + `misaki[ja]` + `python -m unidic download` trong `.venv-kokoro`) |
| de | Edge `de-DE-ChristophNeural`, `--speed 1.15` |

Chỉ truyền `--voice/--engine/--speed` khi muốn đổi giọng. Project cũ dạng phẳng
(`video-015-…`) không có folder ngôn ngữ → vẫn phải truyền `--lang` + giọng như trước;
`--lang` sai là sai alignment và sai font (chữ Nhật rơi về font Trung).

`--speed` (hệ số tốc độ đọc, cả Kokoro lẫn Edge) nằm trong khoá cache TTS: chạy lại
`--from tts|align|…` phải truyền đúng giá trị cũ, không thì TTS đọc lại toàn bộ ở tốc độ khác.
Kokoro 1.0 chỉ ~146 từ/phút — chậm với video giải thích tiếng Anh, nên mặc định 1.15 (~168).

## Các bước

1. **Project:** nếu đầu vào là file transcript →
   - video mới: `npx ts-node scripts/new-project.ts --transcript <file> --name <slug> --lang <lang>`
     → `projects/video-NNN-<slug>/<lang>/` (slug không chứa mã ngôn ngữ);
   - ngôn ngữ mới của video đã có (vd file `projects/video-019-samsung-empire/transcript.ko.txt`
     do `/translate-script` tạo): `npx ts-node scripts/new-project.ts --transcript <file> --video 019 --lang ko`
     → `projects/video-019-samsung-empire/ko/` — dùng lại số của video, **không** cấp số mới.
   Script tạo `script.txt` + khung `storyboard-data.ts` lean. Nếu là project id → dùng luôn.
   File từ `/translate-script`: chép thêm `.notes.md` vào project thành
   `translation-notes.<lang>.md`.
2. **Biên tập `projects/<id>/script.txt`:** sửa lỗi ASR, bỏ từ đệm, cold open bằng con số/
   câu hỏi mạnh nhất, mỗi dòng một đoạn, số liệu đúng sự thật. Kịch bản từ
   `/translate-script` đã biên tập xong — chỉ sửa khi thấy lỗi, theo style guide ngôn ngữ đó,
   không viết lại.
3. **Viết `storyboard-data.ts`:** một scene = một ý trọn câu; `marker` nguyên văn từ
   `script.txt`; grammar/slot/pose chọn theo đúng câu đó (bảng grammar + beat trong
   CLAUDE.md). Chữ trên hình viết bằng ngôn ngữ của kịch bản, theo mục "Chữ trên hình" của
   style guide (dùng gợi ý trong notes); marker ja chọn cụm 8–15 ký tự có 「、」.
   Video dài: viết theo từng phần, sau mỗi phần chạy
   `npm run lean -- --project <id> --to build` để bắt lỗi marker/slot sớm.
4. **`npm run lean -- --project <id> [cờ ngôn ngữ]`** → build → TTS → align → compile →
   contact sheet. Không phải tiếng Việt: nghe vài `public/audio/<id>/sceneNN.wav` có số/tên
   riêng, xem `alignment.json` có marker khớp kém không.
5. **Duyệt hình:** giao subagent `visual-reviewer` (ngữ cảnh mới) đọc
   `diagnostics/<id>/contact/`, hoặc tự xem. Sửa scene bị báo, chạy
   `npm run lean -- --project <id> --from build`. Tối đa 2 vòng sửa cho cùng một lỗi.
6. **`npm run render -- --project <id>`** → `output/<id>/video.mp4`.
7. **Gợi ý bước tiếp:** khi báo xong, nhắc người dùng chạy `/shorts <id>` để cắt 3 Short
   quảng cáo (chạy lại sau vài ngày cho lô mới). Không tự chạy trừ khi được yêu cầu.

## Điều kiện hoàn thành

Xong khi `output/<id>/video.mp4` mới được tạo trong lần chạy này với production report
đạt (gate kỹ thuật pass; điểm đạo diễn/pixel audit chỉ là tham khảo) **và** contact sheet
đã được duyệt. Báo lại: đường dẫn MP4, thời lượng, số scene, các lỗi đã sửa và những
điểm còn yếu.

Nếu render fail: `npm run triage -- --report <report>` (read-only), sửa nguồn, chạy lại.
Cùng một lỗi lặp lại sau 2 lần sửa → dừng, báo blocker kèm log.
