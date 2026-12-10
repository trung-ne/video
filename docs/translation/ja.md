# 日本語 (ja) — 台本スタイルガイド

Giọng: Edge `ja-JP-KeitaNeural` (mặc định, pm `config/languages.json`) hoặc
`ja-JP-NanamiNeural`. Khán giả: Nhật Bản. Nguyên tắc chung: [README.md](README.md).
Hướng dẫn viết bằng tiếng Việt, ví dụ bằng tiếng Nhật.

## Giọng và văn thể

- **です・ます体** xuyên suốt, kết câu đa dạng: …です / …んです / …ですよね / …でしょうか /
  …というわけです. Không dùng である体 (văn viết) hay だ体 (thân mật quá).
- Gọi người xem: tránh あなた lặp lại; dùng chủ ngữ ẩn hoặc 「例えば、手元に100万円あるとします。」
- Câu giới thiệu mèo: **「解説ネコです。今回は…についてお話しします。」**
  — đặt sau hook, không chào hỏi (đổi nếu người dùng chốt tên kênh khác).
- Khán giả Nhật nhạy với cường điệu: diễn đạt chừng mực (「かなり」「異例の」) thay vì
  「ヤバい」「衝撃」 lặp lại.

## Hình câu

- 20–50 ký tự một câu. Câu dài nối bằng 〜て、〜が、〜ので nhiều lần → tách câu.
- Dùng 「、」 để tạo chỗ ngắt hơi cho TTS; dùng 「。」 cuối câu, không dùng `.` `,` Latin.
- Liên từ đầu câu: しかし、ところが、つまり、実は、では、問題は. Không mở ba dòng liền bằng
  cùng một từ.
- Câu hỏi tu từ kết bằng 「のでしょうか。」

## Số (cách Edge đọc đúng)

| Viết | Tránh | Ghi chú |
|---|---|---|
| `18%` hoặc `18パーセント` | `18 %` | Edge ja đọc `%` ổn; nghe lại lần đầu |
| `2026年` | `'26年` | |
| `1900兆ウォン`, `約2000兆ウォン` | `1,900,000,000億` | nhóm 4 chữ số: 万 · 億 · 兆 |
| `100万円`, `1億円` | `1,000,000円` | chuỗi số dài đọc chậm/sai |
| `2倍`, `3人` | | Edge ja đọc trợ số từ đúng; nghe lại 1本/3杯 kiểu đặc biệt |
| `10%下落` | `-10%` | dấu trừ trong lời đọc dễ bị bỏ |

- Tiền: ウォン, ドル, 円, ドン. Số tiền VNĐ → đổi sang 円 (ghi tỷ giá vào notes).

## Đọc kanji và tên riêng

- Kanji dễ đọc sai → viết bằng kana hoặc chọn từ khác, ví dụ 追証 → 「追い証」 hoặc
  「追加証拠金」. Không chú âm trong ngoặc (TTS đọc cả ngoặc). Nghe lại mọi scene có
  thuật ngữ chuyên môn.
- Tên Hàn/Việt viết katakana theo cách báo Nhật dùng (イ・ジェミョン, ベトナム). Chỉ số giữ
  Latin: KOSPI, S&P500, 日経平均.
- Không có dấu cách nên alignment dễ lệch: marker chọn cụm 8–15 ký tự có 「、」 hoặc đầu câu
  rõ ràng; tránh marker là cụm lặp lại (「しかし」「つまり」).

## Tên và thuật ngữ

- Khái niệm Hàn/Việt: giữ âm đọc katakana + giải thích một lần — 「チョンセと呼ばれる、
  とても珍しい賃貸の仕組みがあります。」
- Video về Nhật: bỏ phần giải thích người Nhật đã biết (日銀, 円安, NISA), giữ góc nhìn
  so sánh từ bên ngoài. Ghi phần đã bỏ vào notes.
- Thuật ngữ: đòn bẩy = レバレッジ · vay margin = 信用取引 · margin call = 追い証 / マージンコール ·
  bán giải chấp = 強制決済 · nhà đầu tư cá nhân = 個人投資家 · nợ hộ gia đình = 家計債務 ·
  lãi suất = 金利 · ngân hàng trung ương = 中央銀行 (Nhật: 日銀) · bong bóng = バブル ·
  suy thoái = 景気後退 · tiền mã hoá = 暗号資産 · vốn hoá = 時価総額 · chỉ số = 指数.

## Chữ trên hình

- Tối đa ~8 ký tự toàn giác một nhãn. Danh từ ngắn: 「金利上昇」「家計債務」「強制決済」.
- Không để 、。」 đứng đầu dòng (renderer đã xử lý ở shorts; nhãn ngắn thì tránh xuống dòng).
- Font: `--lang ja` khi chạy `npm run lean` — sai lang là chữ Hán rơi về font Trung.

## Checklist

- [ ] Toàn bài です・ます体; dấu câu toàn giác 、。「」.
- [ ] Đơn vị 万/億/兆 đã đối chiếu từng con số với bản gốc.
- [ ] Kanji chuyên ngành đã nghe lại sau TTS; từ đọc sai đã đổi sang kana/từ khác.
- [ ] Marker đủ dài, có tính phân biệt.
