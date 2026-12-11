---
model: opus
description: Dịch + viết lại kịch bản tiếng Việt sang một ngôn ngữ (en / ko / ja / de) theo style guide, tự tra cứu và đổi thông tin về Việt Nam sang nước của ngôn ngữ đích hoặc góc toàn cầu — bước đầu tiên, rồi chạy /new-video với file đã dịch
argument-hint: <file kịch bản tiếng Việt> <en|ko|ja|de>  (vd: scripts-vi/han-quoc.txt en)
---

# /translate-script — Kịch bản tiếng Việt → kịch bản bản ngữ (en / ko / ja / de)

Luồng dùng: **kịch bản tiếng Việt → `/translate-script` → `/new-video <file đã dịch>`**.
Skill này chỉ viết kịch bản; không tạo project, không viết storyboard, không chạy TTS.

Đầu vào: `$ARGUMENTS` = `<file nguồn> <lang>`. **Mỗi lần một ngôn ngữ**: `lang` là một mã
`en`, `ko`, `ja` hoặc `de`. Thiếu `lang` hoặc ghi nhiều mã → hỏi người dùng chọn một.
Ngôn ngữ khác → báo chưa có style guide, hỏi người dùng.
Nguồn là project id → đọc `projects/<id>/script.txt` (không có thì `transcript.txt`).

## Đọc trước khi viết

1. [docs/translation/README.md](../../docs/translation/README.md) — nguyên tắc chung, bảng quy
   đổi đơn vị số, mục **Bản địa hoá thông tin Việt Nam**.
2. Style guide ngôn ngữ đích: [en](../../docs/translation/en.md) ·
   [ko](../../docs/translation/ko.md) · [ja](../../docs/translation/ja.md) ·
   [de](../../docs/translation/de.md).
3. Toàn bộ kịch bản tiếng Việt — đọc hết trước khi viết dòng đầu, để nắm mạch, ẩn dụ lặp lại
   và cái kết khép vòng với hook.

## Các bước

1. **Làm sạch hiểu nghĩa:** kịch bản Việt có thể còn lỗi ASR (Marin→margin, đoàn bảy→đòn
   bẩy, CPI→KOSPI), từ đệm, lời chào. Hiểu đúng ý gốc trước; lời chào/kêu gọi đăng ký bỏ
   đi như `/new-video` vẫn làm.
2. **Lập bảng thuật ngữ + quy đổi:** tên riêng, thuật ngữ tài chính, mọi con số kèm đơn vị
   đã quy đổi (tỷ / nghìn tỷ ↔ billion / trillion ↔ 10억 / 조 ↔ 10億 / 兆 ↔ Milliarde /
   Billion — chỗ sai nhiều nhất; tiếng Đức `Billion` = 10¹²).
3. **Tự kiểm chứng điểm nghi ngờ — không đẩy sang người dùng khi tự tra được.** Với mỗi
   con số/sự kiện nghi ngờ (ASR méo như "7,2.000 tỷ đô", số liệu không ghi thời điểm, số
   lệch với hiểu biết chung, tên riêng không chắc) → dùng WebSearch (`standard`; kết quả
   mỏng hoặc cũ thì `extended`) tìm nguồn gốc: tổ chức công bố, năm/quý của số liệu, con số
   chính xác. Gửi nhiều truy vấn cùng lượt. Xử lý theo kết quả:
   - **Nguồn xác nhận cách hiểu** → giữ, ghi nguồn + thời điểm vào notes; nếu câu đọc chưa
     có mốc thời gian mà số dễ lỗi thời thì thêm mốc ("by 2025", "according to the IIF").
   - **Nguồn cho thấy ASR méo** (ý người nói rõ ràng là số đó) → sửa theo nguồn, ghi rõ
     "ASR → sửa thành …" kèm link.
   - **Nguồn mâu thuẫn với khẳng định của người nói** → không âm thầm đổi sự thật: viết
     thận trọng ("by some estimates", "roughly"), ghi cả hai con số + link vào notes, và nêu
     trong báo cáo cuối cho người dùng quyết định.
   - **Không tìm được nguồn** → viết thận trọng, giữ trong mục "Cần người dùng xác nhận".
   Chỉ gọi là "cần xác nhận" những gì đã tra mà vẫn chưa chắc. Không đưa thông tin trong
   query ngoài chính sự kiện cần tra.
4. **Bản địa hoá thông tin Việt Nam — tự tra, tự sửa.** Làm đúng mục
   [Bản địa hoá thông tin Việt Nam](../../docs/translation/README.md#bản-địa-hoá-thông-tin-việt-nam)
   của README: liệt kê mọi chỗ nhắc Việt Nam → phân loại → chỗ lấy Việt Nam làm quy chiếu
   người xem đổi sang thị trường đích (en → toàn cầu, cần một nước thì Mỹ · ko → Hàn ·
   ja → Nhật · de → Đức) bằng số liệu **đã tra nguồn** (gửi các truy vấn cùng lượt với bước
   3); Việt Nam là chủ đề thì giữ; câu chuyện nói về chính nước đích thì so với thế giới;
   không có số tin cậy thì viết khái quát hoặc bỏ, không bịa.
5. **Viết kịch bản đích** theo style guide: như người bản xứ làm kênh giải thích kể lại,
   không dịch từng câu. Đây đã là bản biên tập xong (dạng `script.txt`): mỗi dòng một đoạn
   1–3 câu, dòng đầu là con số sốc nhất, không chào hỏi, câu giới thiệu mèo đúng chỗ. Số dòng
   có thể khác bản Việt nhưng **không thêm, bớt hay đổi sự thật** — ngoại lệ duy nhất là các
   thay thế bản địa hoá đã tra nguồn ở bước 4.
6. **Rút gọn — bỏ phần lặp ý.** Người nói Việt hay nhắc lại ý; đọc to bằng TTS, câu lặp làm
   video dài và chán. Rà toàn bài, bỏ:
   - câu chỉ diễn đạt lại câu trước ("In other words…", "To put it simply…", "Basically…");
   - đoạn tóm tắt giữa bài lặp nguyên ý đã nói (giữ một câu nối nếu cần);
   - vế chú thích hiển nhiên, cụm thừa ("a regular part of any economy", "according to your policy").
   **Không bỏ**: con số, sự kiện, ví dụ mới, câu chuyển ý, câu đùa của bản gốc, cái kết khép
   vòng; một chuỗi nhân quả cố ý lặp nhịp ("The more… the more…") là phong cách, không phải
   lặp ý. Mục tiêu: bản đích ngắn hơn bản dịch sát 10–20% và thời lượng ước tính (en ~160
   từ/phút ở `--speed 1.15`; de ~140 từ/phút; ko ~300 âm tiết/phút; ja ~350 ký tự/phút) không
   dài hơn video Việt gốc. Phần lặp thật ít hơn mục tiêu → dừng ở đó và ghi lý do trong
   notes, không cắt ý để đạt số.
7. **Tự soát** theo checklist trong README + cuối style guide, gồm bước **soát sót Việt Nam**
   (README, mục Bản địa hoá, bước 5): đọc thầm từng dòng ở tốc độ nói; câu phải đọc hai lần
   mới hiểu thì viết lại; số TTS có thể đọc sai thì đổi cách ghi.
8. **Ghi file** cạnh file nguồn (không ghi đè nguồn):
   - `<tên nguồn>.<lang>.txt` — kịch bản đích, UTF-8, chỉ có lời đọc (không tiêu đề, không
     ghi chú, không đánh số dòng) vì `/new-video` chép nguyên văn làm `transcript.txt` +
     `script.txt`.
   - `<tên nguồn>.<lang>.notes.md` — bảng thuật ngữ, bảng quy đổi số (kèm tỷ giá nếu đổi
     tiền), mục **Bản địa hoá Việt Nam** (mỗi chỗ: câu Việt gốc → loại → câu đích → nguồn +
     thời điểm), các chỗ bản địa hoá khác và vì sao, dòng gộp/tách so với bản Việt, mục
     **Rút gọn** (số từ trước → sau, thời lượng ước tính, các câu đã bỏ và vì sao lặp), mục
     **Kiểm chứng** (mỗi điểm: nghi ngờ gì → tra được gì → link nguồn + thời điểm → đã xử lý
     ra sao), mục "Cần người dùng xác nhận" chỉ gồm điểm tra rồi vẫn chưa chắc, và **gợi ý
     chữ trên hình** cho các con số/khái niệm chính (theo mục "Chữ trên hình" của style
     guide) để lúc viết storyboard dùng lại.

## Điều kiện hoàn thành

Có `.txt` + `.notes.md`; không còn chữ tiếng Việt (trừ tên riêng giữ có chủ đích); không
còn quy chiếu Việt Nam chưa xử lý; mọi con số đã đối chiếu với bản Việt và mọi số thay thế
đều có nguồn. Báo lại: đường dẫn file, số dòng Việt → đích, thời lượng ước tính, 3–5 quyết
định bản địa hoá quan trọng nhất (gồm các chỗ Việt Nam đã đổi thành gì), chỗ cần người dùng
xác nhận, và lệnh bước tiếp:

```
/new-video <tên nguồn>.<lang>.txt        (slug project: <lang>-<chủ đề>, vd en-korea-leverage)
```
