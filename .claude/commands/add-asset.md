---
model: sonnet
description: Bổ sung asset production còn thiếu vào generated-assets/ rồi rebuild manifest
argument-hint: <logical ref hoặc mô tả asset cần thêm>
---

# /add-asset — Bổ sung asset production

Dùng khi gate báo `LEGACY_ASSET` / `ASSET_EXISTS`, hoặc khi authoring cần một
asset chưa có trong bộ hiện tại.

## Nguồn asset được phép

| Thư mục | Dùng cho | styleFamily |
|---|---|---|
| `public/generated-assets/characters/` | nhân vật mèo (PNG nền trong) | `editorial_cat_v1` |
| `public/generated-assets/icons/` | icon/prop | `flat_icon_v1` |
| `public/generated-assets/scenes/` | stage/bối cảnh vẽ | `flat_stage_v1` |
| `public/generated-backgrounds/` | bản nền chất lượng cao, **đè** `scenes/` khi trùng tên | `flat_stage_v1` |
| `public/backgrounds/` | ảnh thật (JPG) cho BEAT/photo | `photo` |

⛔ **Không thêm vào `public/assets/`** — bộ SVG vẽ tay đã ngừng dùng, chỉ giữ để
tương thích ngược. Không tạo emoji/text placeholder thay cho asset thật.

## Quy ước đặt tên (quyết định alias tự động)

Alias `logical ref → file thật` do [build-asset-manifest.ts](scripts/build-asset-manifest.ts)
suy ra từ tên file, **không có bảng khai báo tay**. Đặt đúng tên là đủ:

| Logical ref cần | Tên file phải đặt |
|---|---|
| `characters/cat_angry` | `generated-assets/characters/cat_angry.png` |
| `finance/tax_rate` | `generated-assets/icons/finance-tax-rate.png` |
| `props/laptop` | `generated-assets/icons/props-laptop.png` |
| `ui/arrow_left` | `generated-assets/icons/ui-arrow-left.png` |
| `assets/scenes/rooftop.svg` (stage) | `generated-assets/scenes/rooftop.png` |

Quy tắc: `<category>-<tên đổi _ thành ->.png`. Riêng characters giữ nguyên `_`.

## Tự vẽ bằng model ảnh (icon + nhân vật)

`npm run lean` tự chạy bước này trước build (`--no-auto-assets` để bỏ). Chạy tay:

```powershell
npm run generate-assets -- --project <id> --dry-run           # liệt kê ref thiếu + prompt, không gọi API
npm run generate-assets -- --project <id>                     # vẽ mọi icon/nhân vật thiếu của style hiện tại
npm run generate-assets -- --ref props/fire --brief "a burning car"   # vẽ một ref
npm run generate-assets -- --ref characters/cat_explain --force       # vẽ lại art có sẵn (đổi mọi video dùng ref đó)
```

- Thiếu = style `ASSET_STYLE` không resolve được ref ([assetNeeds.ts](src/engine/assetNeeds.ts)).
  Chỉ vẽ `characters/<tên>` và `finance|props|people|ui/<tên>`; stage thiếu chỉ được báo
  (stage còn cần anchor trong `stageAnchors.ts` — vẽ tay theo bảng trên).
- Mô tả cho model: `export const ASSET_BRIEFS = { "props/fire": "a burning car" }` trong
  `storyboard-data.ts`; không có thì dùng tên ref.
- Model nhận 3 asset cùng style làm mẫu, vẽ trên nền xanh #00FF00;
  [asset_chroma_key.py](scripts/asset_chroma_key.py) tách nền, cắt, đặt giữa canvas 1254² theo
  cỡ trung vị của mẫu. File ghi **style-local** `public/styles/<style>/generated-assets/…`,
  provenance (prompt, model, mẫu, hash) ở `auto-generated.json` cùng thư mục, bản thô ở
  `diagnostics/asset-gen/<style>/`.
- Key: `AISTUDIO_API_KEY` (hoặc `GEMINI_API_KEY`/`GOOGLE_API_KEY`); model `ASSET_IMAGE_MODEL`
  (mặc định `gemini-2.5-flash-image`), endpoint `ASSET_IMAGE_ENDPOINT`.
- Asset tự vẽ phải được xem lại trên contact sheet như mọi hình khác; vẽ chưa đạt → sửa
  brief, chạy lại `--ref … --force`.

## Sau khi thêm file

```powershell
npm run build-assets                              # sinh lại manifest + alias
npm run list-assets -- <topic>                    # xác nhận đã index
npm run quality -- projects/<id>/timeline.json    # LEGACY_ASSET phải hết
```

Không cần hardcode alias trong prompt/code: `listAvailableAssets()` đọc thẳng
alias-map, nên asset mới vào vocabulary Route A ngay sau `build-assets`.

## Khi asset thiếu lúc authoring Route A

`build-storyboard.ts` ghi semantic request không resolve được vào
`projects/<id>/asset-needs.json` và dừng trước TTS. Xử lý: thêm/chọn lại asset theo
hướng dẫn trên → `build-assets` → sửa scene-local trong `storyboard-data.ts` → build
lại. Không dùng Route B generate/repair và không hạ ngưỡng gate. (`generate-assets` chỉ vẽ
asset cho ref đã viết tay trong storyboard — không sinh scene, không phải Route B.)
