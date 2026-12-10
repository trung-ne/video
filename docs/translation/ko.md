# 한국어 (ko) — 대본 스타일 가이드

Giọng: Edge `ko-KR-InJoonNeural` (mặc định, pm `config/languages.json`) hoặc
`ko-KR-SunHiNeural`. Khán giả: Hàn Quốc. Nguyên tắc chung: [README.md](README.md).
Hướng dẫn viết bằng tiếng Việt, ví dụ bằng tiếng Hàn.

## Giọng và kính ngữ

- Dùng **해요체** xuyên suốt (…예요, …거든요, …죠, …해요) — giọng kênh giải thích trên
  YouTube Hàn, thân thiện mà vẫn lịch sự. Không trộn 합니다체 (nghe như tin thời sự) trừ
  khi trích lời chính thức. Không dùng 반말.
- Xưng hô với người xem: tránh 당신 (lạnh, xa cách). Dùng chủ ngữ ẩn hoặc 여러분 ở chỗ
  cần gọi: "여러분이 1억 원을 가지고 있다고 해 볼게요."
- Câu giới thiệu mèo: **"저는 설명하는 고양이예요. 오늘은 … 이야기를 해 볼게요."**
  (đổi nếu người dùng chốt tên kênh tiếng Hàn khác).
- Giọng bình tĩnh: tránh 대박, 미쳤다, 충격… lặp đi lặp lại; dùng một lần ở hook là đủ.

## Hình câu

- Câu tiếng Hàn dồn động từ về cuối — câu dài làm TTS đọc một hơi khó nghe. Giữ ~15–40 âm
  tiết một câu; câu dài nối bằng -고/-는데 nhiều lần → tách thành hai câu.
- Liên từ đầu câu tự nhiên: 그런데, 문제는, 그래서, 다시 말해, 쉽게 말하면. Không mở ba
  dòng liền bằng cùng một từ.
- Câu hỏi tu từ kết bằng -까요? ("왜 이런 일이 생긴 걸까요?").

## Số (cách Edge đọc đúng)

| Viết | Tránh | Ghi chú |
|---|---|---|
| `18퍼센트` | `18%` | an toàn hơn khi đọc liền với số âm/dương |
| `2026년` | `'26년` | |
| `1,900조 원`, `약 2천조 원` | `1900000000억` | nhóm 4 chữ số: 만 · 억 · 조 |
| `1억 원` | `100,000,000원` | chuỗi số dài đọc sai hoặc rất chậm |
| `두 배`, `세 명` | `2배`, `3명` | số đếm thuần Hàn (하나/둘…) với 배, 명, 개, 번 → viết bằng chữ để TTS không đọc thành 이 배 |
| `10퍼센트 하락` | `-10%` | dấu trừ trong lời đọc dễ bị bỏ |

- Tiền: "원", "달러", "엔". Số tiền VNĐ → đổi sang 원 (ghi tỷ giá vào notes).
- Nghe lại các scene có số sau khi TTS chạy — số đếm thuần Hàn vs Hán Hàn là lỗi hay gặp.

## Tên và thuật ngữ

- Khán giả Hàn tự biết bối cảnh Hàn: **bỏ phần giải thích những gì người Hàn đã biết**
  (jeonse, KOSPI, 개미), thay bằng góc nhìn "từ bên ngoài nhìn vào" — đó là giá trị của kênh.
  Ghi phần đã bỏ vào notes.
- Video về nước khác (Nhật, Mỹ, Việt Nam): giải thích khái niệm địa phương một lần.
- Thuật ngữ: đòn bẩy = 레버리지 · vay margin = 신용거래, 빚투 · margin call = 마진콜 ·
  bán giải chấp = 반대매매 · nhà đầu tư cá nhân = 개인투자자, 개미 · vay hết sức để mua =
  영끌 · nợ hộ gia đình = 가계부채 · lãi suất = 금리 · ngân hàng trung ương = 중앙은행
  (Hàn: 한국은행) · bong bóng = 거품 · suy thoái = 경기 침체 · tiền mã hoá = 코인, 가상자산 ·
  chỉ số = 지수 · vốn hoá = 시가총액.
- Tên nước/người: theo cách báo Hàn viết (베트남, 일본은행, 기시다 후미오).

## Chữ trên hình

- Tối đa ~8 ký tự Hangul một nhãn (một chữ Hangul rộng gần gấp đôi chữ Latin).
- Danh từ hoá, bỏ đuôi câu: "금리 인상", "가계부채", "반대매매". Số: `-18%`, `2배`, `1,900조`
  (trên hình được dùng ký hiệu).

## Checklist

- [ ] Toàn bài 해요체, không lẫn 합니다체/반말.
- [ ] Đơn vị 만/억/조 đã đối chiếu lại từng con số với bản gốc.
- [ ] Số đếm thuần Hàn viết bằng chữ; không `%`, dấu trừ trong lời đọc.
- [ ] Không giải thích lại điều người Hàn đã biết như thể họ là người ngoài.
