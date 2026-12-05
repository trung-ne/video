# AGENTS.md

Dành cho Codex và các agent khác không phải Claude Code.

## Luật: đọc CLAUDE.md trước khi làm bất cứ việc gì

**[CLAUDE.md](CLAUDE.md) là nguồn luật duy nhất của repo này.** Đọc toàn bộ file đó
và tuân thủ y như được viết cho bạn. File này không lặp lại luật để tránh hai bản
lệch nhau; nếu có mâu thuẫn, CLAUDE.md thắng.

Nhắc lại các luật hay bị vi phạm nhất (chi tiết ở CLAUDE.md):
- Chỉ Route A: tự đọc script và viết tay `storyboard-data.ts`. **Không** chạy
  `npm run generate`, `generate-timeline.ts`, `new-project.ts --auto`.
- Chỉ sửa nguồn (`script.txt`, `storyboard-data.ts`, asset). Không sửa tay
  `storyboard.json`, `timeline.json`, audio, `words.json`, report, output.
- Không sinh scene cơ học (modulo/index, `.map(helper)`, regex/codemod hàng loạt).
  Mỗi scene là một quyết định riêng.
- Không bỏ qua gate kỹ thuật, không hạ ngưỡng. Cùng một lỗi sau 2 lần sửa → dừng, báo blocker.
- Không sửa, không commit `COPILOT.md`.

## Thay thế cho tính năng riêng của Claude Code

CLAUDE.md nhắc tới slash command và subagent. Codex không có, nên làm như sau:

| Trong CLAUDE.md | Với Codex |
|---|---|
| `/new-video`, `/render`, `/shorts`, `/add-asset`, `/preview`, `/triage`, `/validate`, `/edit-timeline`, `/list-assets` | Đọc `.claude/commands/<tên>.md` rồi làm theo từng bước trong đó |
| `/generate` | **Bị khóa**, không làm |
| Agent `visual-reviewer` | Đọc `.claude/agents/visual-reviewer.md`, rồi tự mở và **xem từng ảnh** `diagnostics/<id>/contact/sheet-*.png` theo checklist đó. Chỉ báo lỗi kèm cách sửa, chưa sửa ngay trong bước duyệt |

## Môi trường

- Windows; lệnh `npm run lean` cần mạng (Edge TTS). Nếu sandbox chặn mạng, xin quyền.
- TTS hay lỗi `NoAudioReceived` → chạy lại; scene đã xong được cache.
- Kiểm tra trước khi báo xong: `npm run check`.
