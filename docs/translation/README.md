# Dịch kịch bản — nguyên tắc chung

Luồng chính: kịch bản tiếng Việt → [/translate-script](../../.claude/commands/translate-script.md)
→ [/new-video](../../.claude/commands/new-video.md) với file đã dịch. Cũng dùng ở bước 3–4
của [/translate-video](../../.claude/commands/translate-video.md) (dịch một video đã dựng). Style guide riêng:
[en.md](en.md) · [ko.md](ko.md) · [ja.md](ja.md) · [de.md](de.md). Không ghi ngôn ngữ,
/translate-script làm cả 4.

## Giọng kênh

Kênh "Money around the world": một con mèo giải thích tiền ở các nước khác. Giọng
**bình tĩnh, tò mò, con số đi trước, không giật gân** (pm `topics/money-world/topic.json`).
Khán giả 18–40 tuổi, mới tìm hiểu đầu tư — không giả định họ biết thuật ngữ. Nội dung chỉ
mang tính giáo dục, không phải lời khuyên đầu tư.

## Sáu nguyên tắc

1. **Kể lại, không dịch câu.** Đọc hết bản gốc, hiểu ý từng đoạn, rồi viết như một người
   bản xứ làm kênh giải thích sẽ nói. Đổi trật tự trong đoạn, gộp hay tách câu đều được.
   Sự thật, con số, mạch lập luận, ẩn dụ chính và cái kết khép vòng phải giữ nguyên.
2. **Viết cho tai.** TTS đọc nguyên văn: câu ngắn đến vừa, một ý một câu, không ngoặc đơn,
   không gạch đầu dòng, không viết tắt mà TTS đọc sai. Thử đọc thầm: phải ngắt hơi giữa câu
   thì tách câu.
3. **Hook không đổi sức nặng.** Dòng đầu vẫn là con số sốc nhất, không chào hỏi. Câu giới
   thiệu mèo đặt đúng chỗ như bản gốc (thường sau đoạn hook).
4. **Bản địa hoá có kiểm soát.** Giải thích thêm khi khán giả đích không có bối cảnh (ví dụ
   người Hàn không cần giải thích jeonse, người Anh/Nhật cần). Bỏ chi tiết chỉ người Việt
   hiểu. Câu lấy Việt Nam làm điểm quy chiếu của người xem ("người Việt mình", "ở nước ta",
   lương/lãi suất/giá nhà ở Việt Nam) → đổi sang số liệu đã tra nguồn của nước đích (ko → Hàn,
   ja → Nhật, de → Đức) hoặc góc toàn cầu (en); Việt Nam là chủ đề câu chuyện thì giữ. Quy
   trình: bước "Bản địa hoá thông tin Việt Nam" của
   [/translate-script](../../.claude/commands/translate-script.md). Ghi mọi thay đổi kiểu
   này vào notes.
5. **Không bịa, tự kiểm chứng.** Không thêm số liệu, trích dẫn hay sự kiện mà bản gốc không
   có. Thấy số gốc nghi sai hoặc méo do ASR → tự tra nguồn (WebSearch) trước, xử lý theo bước
   "Tự kiểm chứng" của [/translate-script](../../.claude/commands/translate-script.md); chỉ
   hỏi người dùng những gì tra rồi vẫn chưa chắc.
6. **Gọn hơn bản gốc nói.** Văn nói tiếng Việt lặp ý nhiều; bản đích bỏ câu diễn đạt lại,
   đoạn tóm tắt trùng và cụm thừa — giữ mọi dữ kiện, ví dụ, câu đùa và mạch lập luận. Xem bước
   "Rút gọn" của [/translate-script](../../.claude/commands/translate-script.md).

## Quy đổi số lớn (chỗ sai nhiều nhất)

| vi | Giá trị | en | ko | ja | de |
|---|---|---|---|---|---|
| nghìn | 10³ | thousand | 천 | 千 | Tausend |
| vạn (10 nghìn) | 10⁴ | ten thousand | 만 | 万 | zehntausend |
| triệu | 10⁶ | million | 백만 | 百万 | Million |
| trăm triệu | 10⁸ | hundred million | 억 | 億 | hundert Millionen |
| tỷ | 10⁹ | billion | 10억 | 10億 | **Milliarde** |
| nghìn tỷ | 10¹² | trillion | 조 | 兆 | **Billion** |

- Tiếng Hàn và Nhật đếm theo nhóm **4 chữ số** (만/万, 억/億, 조/兆); tiếng Anh và Việt nhóm
  3. Ví dụ: 1.900 nghìn tỷ won = 1.9 quadrillion won = **1,900조 원** = **1900兆ウォン** = **1900 Billionen Won**.
- Tiếng Đức: `Billion` = 10¹² (bằng `trillion` tiếng Anh), `Milliarde` = 10⁹ — số tra từ
  nguồn tiếng Anh phải đổi lại, đừng chép chữ "billion".
- Tiền tệ: giữ đồng tiền của câu chuyện (won ở video Hàn, yen ở video Nhật). Số tiền bằng VNĐ
  thì đổi sang tiền của khán giả đích (en → USD, ko → 원, ja → 円, de → Euro), làm tròn, ghi tỷ giá
  đã dùng vào notes. Ví dụ minh hoạ ("giả sử bạn có 100 triệu") → chọn số tròn tự nhiên
  với khán giả đích thay vì quy đổi lẻ.
- Phần trăm, năm, tỷ số giữ nguyên giá trị; chỉ đổi cách ghi theo style guide.

## Viết sao cho marker khớp được

- `marker` và `text` của beat phải là **chuỗi con nguyên văn** của script mới. Viết script
  trước, chọn marker sau — đừng sửa script cho vừa marker cũ.
- Marker nên là cụm 4–8 từ (en/ko) hoặc 8–15 ký tự (ja) **ở đầu câu**, có tính phân biệt —
  tránh cụm lặp lại nhiều lần trong bài ("But the problem is", 「しかし」).
- Sau khi TTS chạy, kiểm tra `alignment.json`; marker khớp kém → chọn cụm dài hơn, có dấu câu.

## Chữ trên hình

Chữ trên hình là nhãn, không phải câu: 1–3 từ, con số, tên riêng. Không chép lại lời đọc.
Giới hạn độ dài theo từng ngôn ngữ nằm trong style guide; vượt giới hạn → rút gọn, không
thu nhỏ chữ. Dấu `·` ngăn hai cụm dùng được cho mọi ngôn ngữ.

## Tự soát chung (trước khi ghi file)

- [ ] Mọi con số đối chiếu lại với bản gốc theo bảng quy đổi trên.
- [ ] Không còn chữ ngôn ngữ gốc (trừ tên riêng giữ có chủ đích).
- [ ] Dòng đầu là hook, không chào hỏi; câu giới thiệu mèo đúng chỗ; kết khép vòng.
- [ ] Không câu nào phải đọc hai lần mới hiểu.
- [ ] Không câu nào chỉ nhắc lại câu trước; thời lượng ước tính không dài hơn video gốc.
- [ ] Checklist riêng ở cuối style guide ngôn ngữ đích.
