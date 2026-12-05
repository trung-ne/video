---
model: opus
description: Full lean pipeline — transcript → script.txt → storyboard → TTS → contact sheet → MP4
argument-hint: <transcript-file> hoặc <project-id>
---

# /new-video — Lean production pipeline

Video mới luôn dùng profile **lean** (CLAUDE.md → *Quy trình lean*). Project strict
cũ (không khai `QUALITY_PROFILE`) dùng hợp đồng legacy:
[docs/reference/strict-new-video-command.md](../../docs/reference/strict-new-video-command.md).

## Các bước

1. **Project:** nếu đầu vào là file transcript →
   `npx ts-node scripts/new-project.ts --transcript <file> --name <slug>`
   (tạo `script.txt` + khung `storyboard-data.ts` lean). Nếu là project id → dùng luôn.
2. **Biên tập `projects/<id>/script.txt`:** sửa lỗi ASR, bỏ từ đệm, cold open bằng con số/
   câu hỏi mạnh nhất, mỗi dòng một đoạn, số liệu đúng sự thật.
3. **Viết `storyboard-data.ts`:** một scene = một ý trọn câu; `marker` nguyên văn từ
   `script.txt`; grammar/slot/pose chọn theo đúng câu đó (bảng grammar + beat trong
   CLAUDE.md). Video dài: viết theo từng phần, sau mỗi phần chạy
   `npm run lean -- --project <id> --to build` để bắt lỗi marker/slot sớm.
4. **`npm run lean -- --project <id>`** → build → TTS → align → compile → contact sheet.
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
