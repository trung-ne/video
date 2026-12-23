# Translation notes — ja (video-020-nvidia-shovel-seller/ja)

Nguồn: bản tiếng Anh đã duyệt `video-020-nvidia-shovel-seller/en` (script.txt 89 dòng, 90 scene, 13:00),
vốn dịch từ transcript tiếng Việt "Tôi tìm hiểu công ty Nvidia để bạn không phải làm".
Giọng: Kokoro `jf_nezumi`, speed 1.15 (mặc định folder ja), `--lang ja` (font Yu Gothic UI).
Văn phong: です・ます体, dấu câu toàn khổ 、。, câu hỏi tu từ kết 〜のでしょうか.

## Cấu trúc

- 91 dòng script = 89 dòng en, trong đó dòng 1 và dòng 2 được tách làm hai dòng mỗi dòng
  (mỗi nửa là một scene, như bản en). Lý do kỹ thuật: `sourceExcerpt()` (src/ai/transcriptCoverage.ts)
  kéo đoạn trích tới khoảng trắng tiếp theo; tiếng Nhật không có khoảng trắng nên scene tách
  giữa dòng sẽ nuốt luôn câu của scene sau (scene-001 đọc cả câu của scene-002). Tách dòng tránh
  được lỗi mà không sửa code chung. **Bug code chung nên sửa sau** (dừng ở dấu 。 với CJK).
- 90 scene, khớp một-một với bản en; không gộp/tách scene. Grammar/asset/stage/pose giữ nguyên.
  Scene 017 (Valentine) và 076 (TSMC) là DIALOGUE_QA không stage, như bản en.
- Marker/beat: builder tách token theo dấu câu (、。・), nên marker và beat là các cụm trọn giữa
  hai dấu câu. Câu được đặt 「、」 chủ ý để có ranh giới cho beat (vd. 「金を掘る人たちに、」).

## Phát âm (Kokoro ja / misaki)

Đã chạy G2P của misaki trên toàn bộ script trước TTS. Phát hiện và xử lý:

| Vấn đề | Cách viết trong script |
|---|---|
| Chữ Latin không được đọc (GPU, AI, CUDA, ChatGPT, % …) | viết katakana: ジーピーユー, シーピーユー, エーアイ, クーダ, チャットジーピーティー, エヌブイワン, エヌブイリンク, エーエムディー, ティーエスエムシー, アールティーエックス, エックスボックス; `%` → パーセント; "if A, do B" → エーが起きたら、ビーをする |
| `1か月` đọc "ichi kagetsu" | viết kana いっかげつ |
| `3人` đọc "san hito" | 三人 (kanji số) → さんにん |
| `1つ/2つ目` đọc sai | ひとつ, ふたつ目 |
| `ジーフォース256` đọc lộn xộn | ジーフォース二百五十六 |
| `2012年ごろ` đọc "toshigoro" | 2012年あたり |
| `1位` đọc "ichi kurai" | トップ |
| `8個` đọc "hachi ko" | ジーピーユーを8台 (hachi dai) |
| RTX 5060/5070/5090 | ゴーマルロクマル / ゴーマルナナマル / ゴーマルキューマル (cách game thủ Nhật gọi) |

Chữ trên hình giữ ký hiệu Latin ngắn người Nhật đọc quen: GPU, CPU, CUDA, NV1, RIVA 128, Xbox,
Intel · AMD, NVLink, RTX 5060, QWERTY, AI.

## Thuật ngữ và phiên âm

| en | ja (lời đọc) | ja (trên hình) |
|---|---|---|
| Nvidia | エヌビディア | エヌビディア |
| Jensen Huang / Chris Malachowsky / Curtis Priem | ジェンスン・フアン / クリス・マラコウスキー / カーティス・プリエム | ジェンスン・フアン / マラコウスキー / プリエム |
| Denny's, San Jose | デニーズ (khán giả Nhật biết chuỗi này — giải thích "安いファミレス"), サンノゼ | デニーズ · 1993 |
| Sequoia Capital, Don Valentine | セコイア・キャピタル, ドン・バレンタイン | セコイア |
| "lose my money, I will kill you" | 私の金を失ったら、君を殺すぞ | 失ったら殺すぞ / 肝に銘じます |
| rescue product | 起死回生の製品 | |
| "thirty days from going out of business" | わが社は、倒産まで30日だ | 倒産まで30日 |
| GPU (graphics processing unit) | ジーピーユー、つまり、グラフィックス処理装置 | 初のGPU |
| CPU = professor / GPU = elementary school kids | 天才的な教授 / 何千人もの小学生の軍団 | CPU＝教授 / 小学生が数千人 |
| deep learning / neural networks | ディープラーニング / ニューラルネットワーク | 深層学習 |
| weights | 重み | 重みを調整 |
| parallel computing | 並列計算 | 並列計算 |
| computing power | 計算能力 | 計算能力とは？ |
| data center / networking | データセンター / ネットワーク機器 | データセンター / ネットワーク |
| rack / highway | ラック / 高速道路 | NVLink＝高速道路 |
| Mellanox | メラノックス | メラノックス · 2019 |
| supercomputer | スーパーコンピューター | スパコン |
| bottleneck | ボトルネック | |
| graphics card | グラフィックスカード | グラボ |
| switching cost | スイッチングコスト | |
| competitive advantage | 競争優位 | 決め手は競争優位 |
| QWERTY keyboard | クワーティ配列のキーボード | QWERTY配列 |
| gold rush / shovels | ゴールドラッシュ / シャベル | 金を掘る / シャベルを売る |
| Cat ident | 解説ネコです。今回は、エヌビディアについて代わりに調べてきました。 | |

## Quy đổi số (giữ USD — tiền của câu chuyện; nhóm theo 万/億/兆)

| en | ja |
|---|---|
| 40,000 dollars | 約4万ドル |
| about 20 million dollars | 約2000万ドル |
| 250,000 / 249,000 chips | 25万個 / 24万9000個 (hình: 24.9万個) |
| less than one percent | 1パーセントにも満たない |
| about a million units / four months | 約100万個 / わずか4か月 |
| 193.7 billion dollars, 68 percent, about 90 percent | 1937億ドル, 68パーセント, 約90パーセント (hình: 売上の9割) |
| nearly 15 billion dollars, a single quarter in early 2026, almost three times | 2026年初めの1四半期に、150億ドル近く, 約3倍 |
| nearly 7 billion dollars (2019) | 70億ドル近く (hình: 約70億ドル) |
| 16 billion dollars, 41 percent / roughly 200 billion | 160億ドル, 41パーセント / 約2000億ドル |
| eight GPUs, under a second | ジーピーユーを8台, 1秒以内 |
| fiscal year that ended in January 2026 / fiscal 2026 | 2026年1月に終わった会計年度 / 2026年度 |
| tens or hundreds of times | 数十倍、いや数百倍 / 数十倍から数百倍 |
| hundreds, maybe thousands of years | 何百年、いや何千年 |

## Bản địa hoá Việt Nam

Không có. Bản en (nguồn) không còn quy chiếu Việt Nam nào (quảng cáo Odoo, lời chào series
đã bỏ ở bước vi→en). Đã rà script ja: không có ベトナム/ドン/VN; chữ trên hình cũng không.
Chủ đề là công ty Mỹ, góc nhìn toàn cầu giữ nguyên.

Chỉnh nhẹ cho khán giả Nhật (không thêm dữ kiện): "elementary school kids" → 小学生;
Denny's → デニーズ kèm "安いファミレス" (ở Nhật Denny's là chuỗi quen thuộc);
"Ninety percent." → 「90パーセントです。」 giữ nhấn; câu disclaimer theo mẫu kênh ja.

## Kiểm chứng

Mọi số liệu giữ nguyên giá trị bản en; nguồn đã tra nằm ở
`projects/video-020-nvidia-shovel-seller/transcript.en.notes.md` mục "Kiểm chứng"
(NVIDIA FY2026: data center 193,7 tỷ USD +68%, ~89,7% tổng doanh thu 215,9 tỷ; gaming 16,0 tỷ +41%;
networking Q1 FY2027 14,8 tỷ +199%; Mellanox 6,9 tỷ USD công bố 3/2019; RIVA 128 ~1 triệu chiếc
trong 4 tháng; Denny's San Jose 1993). Không thêm số mới.

## Cần người dùng xác nhận (kế thừa từ bản en, vẫn viết thận trọng)

1. 約2000万ドル vốn mạo hiểm ban đầu — nguồn chia đôi (~2 triệu vòng đầu vs ~20 triệu tổng giai
   đoạn đầu). Lời đọc: 「一説によると」.
2. 24万9000個 bị trả về — chỉ có nguồn cho 25万個 đã giao. Lời đọc: 「よく知られた話では」.
3. ジーピーユー8台 cho một câu hỏi tìm kiếm AI — không có nguồn cụ thể. Lời đọc: 「ある試算では」.
4. Laptop 何百年、いや何千年 — ước lượng phổ biến, giữ như người nói.
5. Câu ident 「解説ネコです。」 theo style guide ja — đổi nếu kênh ja chốt tên khác.
