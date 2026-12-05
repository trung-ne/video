# AGENTS.md — Cat Explainer Video System

> **Nguồn sự thật là [CLAUDE.md](CLAUDE.md). Đọc file đó trước khi làm bất cứ việc gì.**
> File này là điểm vào cho agent không tự nạp `CLAUDE.md` (Codex, Copilot…). Khi hai
> file mâu thuẫn → `CLAUDE.md` thắng.

Video giải thích tài chính 2D "Mèo giải thích" bằng Remotion:
`transcript → script.txt → storyboard-data.ts → TTS → alignment → compile → contact sheet → MP4`.

## Profile

- **Video mới dùng lean**: `export const QUALITY_PROFILE = "lean"` trong
  `projects/<id>/storyboard-data.ts`. Chỉ lỗi kỹ thuật chặn; thẩm mỹ được duyệt trên
  contact sheet. Quy trình: CLAUDE.md → *Quy trình lean*, runbook
  [docs/runbooks/lean-pipeline.md](docs/runbooks/lean-pipeline.md).
- **Strict (legacy)**: project không khai lean (video-001…010) giữ luật cũ ở
  [docs/reference/strict-profile-agents.md](docs/reference/strict-profile-agents.md).

## Luật không được vi phạm

1. **Chỉ Route A.** Agent đọc script và viết tay `storyboard-data.ts`. Không chạy
   `npm run generate`, `scripts/generate-timeline.ts`, `new-project.ts --auto`.
2. **Sửa đúng tầng.** Nguồn = `script.txt`, `storyboard-data.ts`, asset. Không sửa tay
   `storyboard.json`, `timeline.json`, audio, `words.json`, report hay output; không lưu
   `events[]` ra đĩa.
3. **TTS + alignment trước compile.**
4. **Không bypass gate kỹ thuật** (`--skip-*`, `--diagnostic*` chỉ để chẩn đoán, không
   xuất bản). Fail → sửa nguồn rồi chạy lại.
5. **Không sinh scene cơ học** (modulo/index, `BEATS.map(helper)`, regex/codemod hàng loạt).
6. **Cùng một lỗi lặp lại sau 2 lần sửa → dừng và báo**, không lặp mù.
7. **Lỗi khách quan lặp lại → thêm check/test hoặc sửa code chung; lỗi thẩm mỹ → không
   biến thành gate.**
8. Không thêm asset vào `public/assets/` (legacy); không sửa/commit `COPILOT.md` của người dùng.

## Lệnh

```bash
npx ts-node scripts/new-project.ts --transcript <file> --name <slug>
npm run lean -- --project <id> [--from build|tts|align|compile|contact]
npm run contact-sheet -- --project <id> [--scene scene-007]
npm run render -- --project <id>
npm run check
```

## Thay thế tính năng riêng của Claude Code (cho Codex)

| Trong CLAUDE.md | Với Codex |
|---|---|
| `/new-video`, `/translate-video`, `/render`, `/shorts`, `/add-asset`, `/preview`, `/triage`, `/validate`, `/edit-timeline`, `/list-assets` | Đọc `.claude/commands/<tên>.md` rồi làm theo từng bước |
| `/generate` | **Bị khóa**, không làm |
| Agent `visual-reviewer` | Đọc `.claude/agents/visual-reviewer.md`, tự mở và xem từng ảnh `diagnostics/<id>/contact/sheet-*.png` theo checklist đó; chỉ báo lỗi kèm cách sửa, chưa sửa ngay |

Lưu ý môi trường: `npm run lean` cần mạng (Edge TTS), sandbox chặn thì xin quyền;
`NoAudioReceived` → chạy lại, scene xong đã cache.
