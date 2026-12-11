# Deutsch (de) — Skript-Styleguide

Giọng: Edge `de-DE-ConradNeural` (mặc định, pm `config/languages.json`) hoặc
`de-DE-KillianNeural` / `de-DE-KatjaNeural`. Khán giả: Đức, Áo, Thuỵ Sĩ (DACH).
Nguyên tắc chung: [README.md](README.md). Hướng dẫn viết bằng tiếng Việt, ví dụ bằng tiếng Đức.

## Giọng và cách xưng hô

- Kênh giải thích trên YouTube tiếng Đức dùng **du** — thân thiện, không suồng sã. Giữ
  `du` nhất quán cả video (không lẫn `Sie`). Đặt người xem vào câu chuyện:
  „Stell dir vor, du hast zehntausend Euro gespart…" (cách ghi số: xem mục Số).
- Câu giới thiệu mèo: **„Ich bin die Erklär-Katze, und heute geht es um …"** — đặt sau
  hook, không chào hỏi (đổi nếu người dùng chốt tên kênh tiếng Đức khác).
- Khán giả Đức chuộng sự chính xác, ghét cường điệu: tránh „krass", „Wahnsinn", „unglaublich"
  lặp lại; dùng „bemerkenswert", „ungewöhnlich", „deutlich". Con số nói thay tính từ.

## Hình câu

- Tiếng Đức đẩy động từ về cuối câu phụ — câu lồng nhiều tầng (Schachtelsatz) làm TTS đọc
  một hơi khó theo. Giữ 8–20 từ một câu, tối đa một mệnh đề phụ; câu dài → tách hai câu.
- Danh từ ghép dài (Haushaltsverschuldung) đọc được, nhưng đừng xếp hai cái liền nhau.
- Liên từ đầu câu: Aber, Das Problem ist:, Genau hier…, Mit anderen Worten…, Und jetzt
  wird es spannend. Không mở ba dòng liền bằng cùng một từ.
- Câu hỏi tu từ cho chỗ chuyển đoạn, tối đa hai câu liền nhau.

## Số — bẫy lớn nhất: Milliarde / Billion

| vi | de | Sai thường gặp |
|---|---|---|
| tỷ (10⁹) | **Milliarde** | ~~Billion~~ (= 10¹² trong tiếng Đức) |
| nghìn tỷ (10¹²) | **Billion** | ~~Trillion~~ (= 10¹⁸) |
| triệu tỷ (10¹⁵) | Billiarde | |

Tiếng Anh `billion` = tiếng Đức `Milliarde`. Mọi con số lớn phải đối chiếu lại theo bảng
trong [README.md](README.md), nhất là khi dùng nguồn tiếng Anh để kiểm chứng.

| Viết | Tránh | Vì sao |
|---|---|---|
| `18 Prozent` | `18 %`, `18%` | chữ đầy đủ an toàn cho TTS |
| `1,9 Billionen Won` | `1.9`, `1,9 Bio.` | dấu phẩy thập phân kiểu Đức; không viết tắt |
| `rund 1900 Billionen Won` | `1.900 Bio. Won` | số 4 chữ số viết liền, không dấu chấm |
| `zehntausend Euro`, `100 Millionen Won` | `10.000 €`, `100.000.000 Won` | chuỗi số dài + ký hiệu dễ đọc sai |
| `im Jahr 2026`, `die Neunzigerjahre` | `'26`, `90er` | |
| `etwa`, `zum Beispiel`, `Milliarden` | `ca.`, `z. B.`, `Mrd.`, `Mio.` | TTS đọc chữ viết tắt từng chữ cái |
| `minus 10 Prozent` / `fiel um 10 Prozent` | `-10%` | dấu trừ hay bị bỏ |

- Tiền: Won, Yen, Dollar, Euro (không ký hiệu trong lời đọc). Số tiền lớn của nước khác lần
  đầu xuất hiện → thêm quy đổi Euro: „umgerechnet etwa 1,2 Billionen Euro". Số VNĐ → Euro.
- Nghe lại scene có số thập phân hoặc số 5+ chữ số sau TTS.

## Tên và thuật ngữ

- Tên Hàn/Nhật theo cách báo Đức dùng (Lee Jae-myung, Shigeru Ishiba). Chỉ số giữ nguyên:
  KOSPI, Nikkei 225, DAX, S&P 500.
- Khái niệm địa phương: giữ từ gốc + giải thích một lần — „ein sehr ungewöhnliches
  Mietmodell namens Jeonse". Sau đó chỉ nói „Jeonse".
- Khán giả Đức đã quen: EZB, Leitzins, Inflation, Riester, ETF-Sparplan, Bausparvertrag —
  dùng làm điểm so sánh khi bản địa hoá.
- Thuật ngữ: đòn bẩy = Hebel · vay margin = Wertpapierkredit, „auf Pump investieren" ·
  margin call = Margin Call / Nachschussforderung · bán giải chấp = Zwangsverkauf ·
  nhà đầu tư cá nhân = Privatanleger · nợ hộ gia đình = Schulden der privaten Haushalte ·
  lãi suất = Zinsen (lãi suất điều hành = Leitzins) · ngân hàng trung ương = Zentralbank ·
  bong bóng = Blase · suy thoái = Rezession · tiền mã hoá = Kryptowährungen ·
  vốn hoá = Börsenwert · chỉ số = Index · lạm phát = Inflation.

## Chữ trên hình

- Tối đa ~14 ký tự một nhãn, 1–3 từ. Tiếng Đức dài hơn tiếng Việt: chọn danh từ ngắn,
  bỏ mạo từ ("Lãi suất tăng" → „Zinsen steigen", "Nợ hộ gia đình" → „Haushaltsschulden").
- Trên hình được dùng ký hiệu và số rút gọn: `-18%`, `1,9 Bio. ₩`, `x2` (chỉ lời đọc phải tránh).
- Font: Latin, Segoe UI hiển thị đủ ä ö ü ß; vẫn truyền `--lang de` khi chạy `npm run lean`
  để alignment đúng ngôn ngữ.

## Checklist

- [ ] Mọi `tỷ` → Milliarde, mọi `nghìn tỷ` → Billion; số từ nguồn tiếng Anh đã đổi đúng.
- [ ] Lời đọc không có `%`, `€`, `$`, `Mrd.`, `Mio.`, `ca.`, `z. B.`, dấu chấm phân cách nghìn.
- [ ] `du` nhất quán cả bài.
- [ ] Không câu nào lồng quá một mệnh đề phụ; đọc thầm không phải ngắt hơi giữa câu.
