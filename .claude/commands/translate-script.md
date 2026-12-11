---
model: opus
description: Dịch + viết lại kịch bản tiếng Việt sang cả 4 ngôn ngữ (en / ko / ja / de) theo style guide từng ngôn ngữ, tự tra cứu và đổi thông tin về Việt Nam sang nước của ngôn ngữ đích hoặc góc toàn cầu — bước đầu tiên, rồi chạy /new-video với từng file đã dịch
argument-hint: <file kịch bản tiếng Việt> [en|ko|ja|de,…]  (mặc định cả 4; vd: scripts-vi/han-quoc.txt  hoặc  scripts-vi/han-quoc.txt en,de)
---

# /translate-script — Kịch bản tiếng Việt → 4 kịch bản bản ngữ (en / ko / ja / de)

Luồng dùng: **kịch bản tiếng Việt → `/translate-script` → `/new-video <file đã dịch>`** (mỗi
ngôn ngữ một lần). Skill này chỉ viết kịch bản; không tạo project, không viết storyboard,
không chạy TTS.

Đầu vào: `$ARGUMENTS` = `<file nguồn> [lang]`.
- **Không ghi `lang` → làm cả 4: `en,ko,ja,de`** (các ngôn ngữ đích của topic `money-world`,
  pm `topics/money-world/topic.json` trừ `vi`). Không hỏi lại người dùng có muốn làm đủ không.
- Có `lang` → chỉ làm các mã đó (ngăn bằng dấu phẩy). Mã ngoài en/ko/ja/de → báo chưa có
  style guide, hỏi người dùng.
- Nguồn là project id → đọc `projects/<id>/script.txt` (không có thì `transcript.txt`).

Mỗi ngôn ngữ viết độc lập từ bản Việt — không dịch bắc cầu qua tiếng Anh. Phần hiểu nghĩa,
kiểm chứng và tra cứu bản địa hoá làm **một lần chung** (Giai đoạn A), rồi viết từng ngôn ngữ
(Giai đoạn B).

## Đọc trước khi viết

1. [docs/translation/README.md](../../docs/translation/README.md) — nguyên tắc chung, bảng quy
   đổi đơn vị số.
2. Style guide của mọi ngôn ngữ đích: [en](../../docs/translation/en.md) ·
   [ko](../../docs/translation/ko.md) · [ja](../../docs/translation/ja.md) ·
   [de](../../docs/translation/de.md).
3. Toàn bộ kịch bản tiếng Việt — đọc hết trước khi viết dòng đầu, để nắm mạch, ẩn dụ lặp lại
   và cái kết khép vòng với hook.

## Giai đoạn A — làm một lần cho mọi ngôn ngữ

1. **Làm sạch hiểu nghĩa:** kịch bản Việt có thể còn lỗi ASR (Marin→margin, đoàn bảy→đòn
   bẩy, CPI→KOSPI), từ đệm, lời chào. Hiểu đúng ý gốc trước; lời chào/kêu gọi đăng ký bỏ
   đi như `/new-video` vẫn làm.
2. **Lập bảng thuật ngữ + quy đổi:** tên riêng, thuật ngữ tài chính, mọi con số kèm đơn vị
   đã quy đổi cho cả 4 ngôn ngữ (tỷ / nghìn tỷ ↔ billion / trillion ↔ 10억 / 조 ↔ 10億 / 兆 ↔
   Milliarde / Billion — chỗ sai nhiều nhất; tiếng Đức `Billion` = 10¹²).
3. **Tự kiểm chứng điểm nghi ngờ — không đẩy sang người dùng khi tự tra được.** Với mỗi
   con số/sự kiện nghi ngờ (ASR méo như "7,2.000 tỷ đô", số liệu không ghi thời điểm, số
   lệch với hiểu biết chung, tên riêng không chắc) → dùng WebSearch (`standard`; kết quả
   mỏng hoặc cũ thì `extended`) tìm nguồn gốc: tổ chức công bố, năm/quý của số liệu, con số
   chính xác. Gửi nhiều truy vấn cùng lượt. Xử lý theo kết quả:
   - **Nguồn xác nhận cách hiểu** → giữ, ghi nguồn + thời điểm; nếu câu đọc chưa có mốc thời
     gian mà số dễ lỗi thời thì thêm mốc ("by 2025", "according to the IIF").
   - **Nguồn cho thấy ASR méo** (ý người nói rõ ràng là số đó) → sửa theo nguồn, ghi rõ
     "ASR → sửa thành …" kèm link.
   - **Nguồn mâu thuẫn với khẳng định của người nói** → không âm thầm đổi sự thật: viết
     thận trọng ("by some estimates", "roughly"), ghi cả hai con số + link, và nêu trong báo
     cáo cuối cho người dùng quyết định.
   - **Không tìm được nguồn** → viết thận trọng, giữ trong mục "Cần người dùng xác nhận".
   Chỉ gọi là "cần xác nhận" những gì đã tra mà vẫn chưa chắc. Không đưa thông tin trong
   query ngoài chính sự kiện cần tra.
4. **Bản địa hoá thông tin Việt Nam — tự tra, tự sửa.** Khán giả đích không sống ở Việt Nam;
   câu nào lấy Việt Nam làm *điểm quy chiếu của người xem* phải đổi sang nước của ngôn ngữ
   đích, hoặc sang góc toàn cầu. Rà toàn bài, liệt kê mọi chỗ nhắc tới Việt Nam (người Việt,
   "ở mình", "nước ta", VNĐ, lương/giá nhà/lãi suất ở Việt Nam, VN-Index, thói quen gửi tiết
   kiệm/mua vàng, Tết, ngân hàng hay công ty Việt…) và phân loại:

   | Loại | Ví dụ | Xử lý |
   |---|---|---|
   | **Quy chiếu người xem** | "người Việt mình cũng hay vay mua nhà", "so với lãi suất tiết kiệm ở Việt Nam" | Thay bằng số liệu/hiện tượng tương đương của **thị trường đích** (bảng dưới), đã tra nguồn |
   | **Việt Nam là một ví dụ** trong danh sách nước | "Hàn, Nhật, cả Việt Nam" | Thay bằng nước đích nếu hợp ý; không thì bỏ Việt Nam |
   | **Việt Nam là chủ đề** của câu chuyện | video về chứng khoán Việt Nam | **Giữ**, thêm bối cảnh người nước ngoài cần (đổi số tiền sang tiền của khán giả) |
   | Số tiền minh hoạ bằng VNĐ | "giả sử bạn có 100 triệu" | Số tròn tự nhiên bằng tiền đích (README), không quy đổi lẻ |

   Thị trường đích (pm `config/languages.json` → `markets`):

   | lang | Đổi "Việt Nam" thành | Tiền |
   |---|---|---|
   | en | Góc **toàn cầu** trước (thế giới, trung bình OECD, "in most countries"); cần một nước cụ thể thì **Mỹ** | USD |
   | ko | **Hàn Quốc** | 원 |
   | ja | **Nhật Bản** | 円 |
   | de | **Đức** (nhắc Áo/Thuỵ Sĩ nếu khác biệt lớn) | Euro |

   - **Trùng chủ đề:** câu chuyện nói về chính nước đích (video về Hàn → bản ko) thì phép so
     sánh "so với Việt Nam" mất nghĩa → đổi sang góc toàn cầu/trung bình OECD, hoặc bỏ nếu nó
     chỉ là câu phụ. Không so Hàn với Hàn.
   - **Phải tra nguồn cho từng thay thế** (WebSearch, gửi cùng lượt cho cả 4 thị trường: ví dụ
     "household debt to GDP South Korea 2025", "Japan average savings interest rate 2025",
     "Germany homeownership rate"). Ưu tiên nguồn chính thức (ngân hàng trung ương, cơ quan
     thống kê, OECD, IMF, World Bank) và số mới nhất có mốc thời gian.
   - **Giữ vai trò của câu, không đổi luận điểm:** con số thay thế phải làm đúng việc câu gốc
     làm (ví dụ "lãi suất ở mình cao hơn nhiều" → nếu ở Nhật thì ngược lại, viết lại cho đúng
     sự thật của Nhật — "ở Nhật gần như bằng 0" — miễn mạch lập luận vẫn đứng).
     Thay thế làm gãy luận điểm → dùng góc toàn cầu, hoặc bỏ câu.
   - **Không tìm được số tin cậy → không bịa:** viết khái quát không số ("in many countries,
     including Germany…") hoặc bỏ câu; ghi lại lý do.
   - Ghi tất cả vào file nghiên cứu chung (bước 5), mỗi chỗ một dòng: câu Việt gốc → loại →
     thay thế cho từng ngôn ngữ → nguồn + thời điểm.
5. **Ghi file nghiên cứu chung** `<tên nguồn>.research.md` cạnh file nguồn: bảng thuật ngữ
   4 ngôn ngữ, bảng quy đổi số (kèm tỷ giá nếu đổi tiền), mục **Kiểm chứng** (mỗi điểm: nghi
   ngờ gì → tra được gì → link nguồn + thời điểm → xử lý ra sao), mục **Bản địa hoá Việt Nam**
   (bảng ở bước 4), mục "Cần người dùng xác nhận". Các file notes từng ngôn ngữ dẫn tới file
   này thay vì chép lại nguồn.

## Giai đoạn B — viết từng ngôn ngữ

Làm lần lượt en → ko → ja → de (hoặc các mã được chỉ định). Sau Giai đoạn A các ngôn ngữ độc
lập với nhau: có công cụ Agent thì được giao mỗi ngôn ngữ cho một subagent chạy song song,
brief gồm đường dẫn file nguồn, `.research.md`, README, style guide ngôn ngữ đó và mục Giai
đoạn B này; khi nhận lại vẫn tự soát từng bản theo bước 4 trước khi báo cáo.

1. **Viết kịch bản đích** theo style guide: như người bản xứ làm kênh giải thích kể lại,
   không dịch từng câu. Đây đã là bản biên tập xong (dạng `script.txt`): mỗi dòng một đoạn
   1–3 câu, dòng đầu là con số sốc nhất, không chào hỏi, câu giới thiệu mèo đúng chỗ. Số dòng
   có thể khác bản Việt. **Không thêm, bớt hay đổi sự thật** — ngoại lệ duy nhất là các thay
   thế bản địa hoá đã tra nguồn ở bước A4.
2. **Rút gọn — bỏ phần lặp ý.** Người nói Việt hay nhắc lại ý; đọc to bằng TTS, câu lặp làm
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
3. **Soát sót Việt Nam:** đọc lại bản đích tìm mọi chữ "Vietnam / 베트남 / ベトナム / Vietnam",
   "VND / đồng / 동 / ドン" và đại từ "chúng ta / ở mình" dịch sát ("here in our country",
   "우리나라", "我が国", "bei uns"). Mỗi chỗ còn lại phải đúng loại "Việt Nam là chủ đề" ở bước
   A4; không thì sửa. "우리나라 / 我が国 / bei uns" chỉ đúng khi nói về chính nước đích.
4. **Tự soát** theo checklist trong README + cuối style guide: đọc thầm từng dòng ở tốc độ
   nói; câu phải đọc hai lần mới hiểu thì viết lại; số TTS có thể đọc sai thì đổi cách ghi.
5. **Ghi file** cạnh file nguồn (không ghi đè nguồn):
   - `<tên nguồn>.<lang>.txt` — kịch bản đích, UTF-8, chỉ có lời đọc (không tiêu đề, không
     ghi chú, không đánh số dòng) vì `/new-video` chép nguyên văn làm `transcript.txt` +
     `script.txt`.
   - `<tên nguồn>.<lang>.notes.md` — link tới `<tên nguồn>.research.md`; thuật ngữ và quy đổi
     số của riêng ngôn ngữ này; mục **Bản địa hoá** (mỗi chỗ Việt Nam: câu gốc → câu đích →
     nguồn, lấy từ research); dòng gộp/tách so với bản Việt; mục **Rút gọn** (số từ/ký tự
     trước → sau, thời lượng ước tính, các câu đã bỏ và vì sao lặp); "Cần người dùng xác nhận"
     của ngôn ngữ này; **gợi ý chữ trên hình** cho các con số/khái niệm chính (theo mục
     "Chữ trên hình" của style guide) để lúc viết storyboard dùng lại.

## Điều kiện hoàn thành

Đủ `.research.md` chung + mỗi ngôn ngữ có `.txt` + `.notes.md`; không còn chữ tiếng Việt
(trừ tên riêng giữ có chủ đích); không còn quy chiếu Việt Nam chưa xử lý; mọi con số đã đối
chiếu với bản Việt và mọi số thay thế đều có nguồn. Báo lại một bảng cho cả bộ: mỗi ngôn ngữ
— đường dẫn file, số dòng Việt → đích, thời lượng ước tính; rồi 3–5 quyết định bản địa hoá
quan trọng nhất (gồm các chỗ Việt Nam đã đổi thành gì), chỗ cần người dùng xác nhận, và lệnh
bước tiếp cho từng ngôn ngữ:

```
/new-video <tên nguồn>.en.txt        (slug project: en-<chủ đề>, vd en-korea-leverage)
/new-video <tên nguồn>.ko.txt        (ko-<chủ đề>)
/new-video <tên nguồn>.ja.txt        (ja-<chủ đề>)
/new-video <tên nguồn>.de.txt        (de-<chủ đề>)
```
