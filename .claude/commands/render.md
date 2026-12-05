---
model: sonnet
description: Production render → output/<id>/video.mp4, kèm encoding/visual/audio audit
argument-hint: <project-id-or-path>
---

# /render — Production render

```powershell
npm run render -- --project <id-or-path>
```

Mặc định ghi ra `output/<id>/video.mp4` (kèm `contact.jpg`, `*-audit.json`,
`production-report.json` trong cùng folder). Chỉ định `--out` khi cần path khác.

Render chỉ chạy khi schema, semantic quality, measured timing provenance và
artifact hash gate đều pass. Mỗi run dùng lock + staging; build cũ chỉ bị thay sau
khi toàn bộ audit pass, và promotion có rollback. Sau render tự chạy:

- encoding audit: H.264, 1920×1080, 30fps, bitrate floor;
- visual audit bỏ subtitle band;
- thresholds edge `0.16`, saturation `0.15`, near duplicate `22%`.

**Project lean** (`QUALITY_PROFILE = "lean"`): chỉ gate kỹ thuật chặn
(`LEAN_HARD_RULES`); điểm đạo diễn, pixel visual audit và saturation in ra như
tham khảo, report ghi `qualityProfile: "lean"`. Duyệt contact sheet trước khi render.
`--strict` ép lại profile strict.

Các flag `--skip-quality`, `--skip-validate`, `--skip-visual-audit` chỉ dành cho
diagnostic, không dùng để xuất bản.

Khi render hoặc audit tạo failed report, chạy triage read-only với report đó trước:

```powershell
npm run triage -- --report output/<id>/.runs/<run-id>/production-report.json
```

Triage chỉ đọc report/artifact hiện có để phân loại failure evidence;
không repair, compile, render, promote hoặc bypass. Sửa Route A source of
record (`storyboard-data.ts`, transcript, hoặc production asset) rồi chạy lại
các canonical gate đầy đủ. Không sửa `timeline.json` hay report/output đã sinh.
