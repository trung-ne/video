---
model: opus
description: Tự chọn 3 đoạn dễ viral từ video dài đã render, cắt thành 3 Short dọc + ghi chú đăng dần
argument-hint: <project-id> [số short, mặc định 3]
---

# /shorts — 3 Short quảng cáo từ video dài

Đầu vào: `$ARGUMENTS` = project id (+ tuỳ chọn số short, mặc định **3**).
Đầu ra: N file `output/<id>/shorts/<short-id>.mp4` mới + `output/<id>/shorts/POSTING.md`.

Chạy lại lệnh này nhiều lần sẽ ra **lô mới** không trùng scene với các lô trước,
để đăng dần theo thời gian.

## 1. Kiểm tra điều kiện

- `output/<id>/video.mp4` phải có (chưa có → báo người dùng chạy `/render` trước, dừng).
- Đọc `projects/<id>/shorts.ts` nếu đã có: ghi lại mọi scene id đã dùng trong `SHORTS`
  — lô mới **không được dùng lại** các scene đó. Không sửa/xoá short cũ.

## 2. Đọc toàn bộ lời đọc

```powershell
npm run shorts -- --project <id> --list
```

Đọc **hết** danh sách (id, thời điểm, độ dài, lời đọc). Đây là quyết định biên tập
cho từng short — không chấm điểm bằng script, không chọn theo index/modulo.

## 3. Chọn N đoạn

Tìm các khoảnh khắc mạnh nhất còn lại, ưu tiên theo thứ tự:
1. **Con số sốc** có hệ quả rõ (vd. "-18% trong vài ngày").
2. **Nghịch lý / phản trực giác** ("rủi ro nhiều hơn mà kết quả không tốt hơn").
3. **Ví dụ tính tiền cụ thể** người xem tự hình dung được.
4. **Sự thật lạ** về một nước/hệ thống người xem chưa biết.
5. **Bài học phổ quát** (không chỉ đúng với một nước) — tầm tiếp cận rộng nhất.
6. **Góc đồng cảm** "hãy tưởng tượng bạn là…".

Mỗi short phải:
- **Tự đứng được.** Câu đầu tự gây tò mò, không cần ngữ cảnh trước. Không mở bằng
  "And…/So…/But…/Và…/Vì vậy…" hay đại từ trỏ về trước ("This…", "That group…").
  Câu đầu yếu → bắt đầu sớm hơn một scene, hoặc ghép một scene mở mạnh ở chỗ khác lên trước.
- **Kết ở một ý trọn**, tốt nhất là cú chốt/punchline. Không dừng ở câu chuyển ý.
- Dài **25–60 giây** (script cảnh báo khi >60s, chặn khi >180s hoặc <8s).
- Không chứa lời chào, giới thiệu kênh, hay kêu gọi đăng ký của video gốc.
- Ghép dải không liền nhau chỉ khi mạch vẫn trôi (cùng chủ đề, không nhảy ý).

Ba short trong một lô nên khác loại (vd. một con số sốc, một nghịch lý, một đồng cảm)
để người xem không thấy lặp khi đăng liền tuần.

**Hook** (chữ to phía trên, hiện suốt short): ≤ 2 dòng (~40 ký tự), cùng ngôn ngữ với
video, hứa hẹn điều người xem sẽ biết — không lặp nguyên văn câu đầu, không câu
clickbait sai sự thật. Số liệu trong hook phải khớp lời đọc.

## 4. Ghi `projects/<id>/shorts.ts`

Chưa có file → tạo theo mẫu
[projects/video-015-en-korea-leverage-full-v2/shorts.ts](../../projects/video-015-en-korea-leverage-full-v2/shorts.ts).
`SHORTS_CTA` theo ngôn ngữ video: tiếng Anh `"Full story on the channel"`, tiếng Việt
`"Xem bản đầy đủ trên kênh"`.

Đã có file → **thêm** N short mới vào cuối mảng `SHORTS`, kèm một dòng comment
`// Batch <n> — <ngày>` phía trên. Mỗi short có comment một dòng nói vì sao chọn.
`id`: chữ thường + gạch ngang, mô tả nội dung (`kospi-crash`, không `short-4`).

## 5. Render và kiểm tra

```powershell
npm run shorts -- --project <id> --only <id1>,<id2>,<id3>
```

Lỗi validate (scene không tồn tại, trùng scene, hook quá dài, render cũ) → sửa
`shorts.ts`, chạy lại. Không sửa `make-shorts.ts` để vượt lỗi.

Chụp kiểm tra mỗi short ở giây 2 và 2 giây cuối:

```bash
FF=$(node -e 'console.log(require("@ffmpeg-installer/ffmpeg").path)')
"$FF" -y -loglevel error -ss 2 -i output/<id>/shorts/<sid>.mp4 -frames:v 1 -vf scale=360:-2 <scratchpad>/<sid>-a.png
"$FF" -y -loglevel error -sseof -2 -i output/<id>/shorts/<sid>.mp4 -frames:v 1 -vf scale=360:-2 <scratchpad>/<sid>-b.png
```

Xem ảnh: hook đủ dòng, không đè nhau, không có từ lẻ một mình ở dòng cuối (có → rút
gọn hook); CTA hiện ở ảnh cuối. Lỗi → sửa hook, render lại short đó.

## 6. Ghi chú đăng dần

Ghi (hoặc nối thêm lô mới vào) `output/<id>/shorts/POSTING.md`:

```markdown
## Batch <n> — <ngày>
Thứ tự đăng gợi ý: <sid-mạnh-nhất> → <sid> → <sid> (cách nhau 2–3 ngày; short mạnh nhất đăng trước,
cùng tuần đăng video dài nếu video dài chưa lên)

### <sid> (<độ dài>s)
- Title: <≤ 60 ký tự, cùng ngôn ngữ video>
- Description: <1–2 câu> + link video dài: <LINK>
- Hashtags: #shorts + 3–5 thẻ chủ đề
- Ghim bình luận: <câu hỏi gợi tranh luận liên quan nội dung>
```

Không bịa số liệu mới ngoài lời đọc. Để `<LINK>` cho người dùng tự điền.

## 7. Báo lại

Bảng: short id | hook | độ dài | scene | vì sao chọn; thứ tự đăng gợi ý; đường dẫn
`POSTING.md`. Nói rõ còn bao nhiêu khoảnh khắc mạnh chưa dùng (đủ cho thêm mấy lô).
Không commit trừ khi người dùng yêu cầu.
