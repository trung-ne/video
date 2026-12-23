# Translation notes — ja (video-027-three-kingdoms/ja)

Nguồn: bản tiếng Anh đã duyệt `video-027-three-kingdoms/en` (script.txt 157 dòng, 167 scene, ~23:39),
vốn dịch từ transcript tiếng Việt "Thế giới đang Tam Quốc như thế nào" (xem
`projects/video-027-three-kingdoms/transcript.en.notes.md` và `en/translation-notes.en.md`).
Giọng: Kokoro `jf_nezumi`, speed 1.15 (mặc định folder ja), `--lang ja` (font Yu Gothic UI).
Văn phong: です・ます体, dấu câu toàn khổ 、。, nhịp kể chuyện (「〜のです」「〜ました」).

## Cấu trúc

- 167 dòng script = 167 scene, mỗi scene một dòng (bản en có 10 dòng chứa 2 scene: các dòng đó tách đôi,
  vì `sourceExcerpt()` kéo đoạn trích tới khoảng trắng kế tiếp mà tiếng Nhật không có khoảng trắng —
  scene giữa dòng sẽ nuốt luôn câu của scene sau; một dòng một scene tránh được lỗi chung này).
- Grammar/asset/stage/pose giữ nguyên bản en, scene khớp một-một; không gộp/tách scene.
- Marker và `beats[].text` phải là **chuỗi token trọn** giữa các dấu 、。 (build tách token theo dấu câu,
  nên marker kiểu "tiền tố của một mệnh đề" bị báo "Marker not found"). Nhiều dòng script được chèn
  thêm 「、」 chủ ý để beat có ranh giới (vd. 「エイペックを、同じように使えます」).

## Phát âm (Kokoro ja / misaki) — đã chạy G2P trước TTS

| Vấn đề | Cách viết trong script |
|---|---|
| Chữ Latin không được đọc (APEC, GDP, EU, NATO, BYD, DJI, LNG) | katakana: エイペック, ジーディーピー, イーユー, ナトー, ビーワイディー, ディージェイアイ; trên hình giữ APEC, GDP, BYD, DJI, EU |
| `三国志` đọc thành "mikunishi" | viết kana さんごくし (cả さんごくしえんぎ) |
| `呉` đọc "kure" | viết kana ご |
| `漢` đọc "otoko" | かん (かんの皇帝, かんの朝廷) |
| `許` đọc "moto" (許都, 許攸) | きょの都, きょゆう |
| `烏巣` đọc "karasu su" | うそう |
| `一日を` đọc "tsuitachi" | もういちにちを |
| `二日間` đọc "ni kakan" | 最初のふつかは |
| `2022年` / `1972年` đọc "toshi" | 2022ねん / 1972ねん |
| `%` | パーセント |
| `20,000 dollars` | 二万ドル; `245 billion` → 約2450億ドル; `800 billion euros` → 8000億ユーロ |

Tên Trung Quốc theo cách đọc Nhật quen thuộc (kanji, G2P đọc đúng): 曹操 · 劉備 · 孫権 · 孫策 · 孫堅 ·
諸葛亮 · 司馬懿 · 周瑜 · 袁術 · 袁紹 · 劉表 · 関羽 · 張飛 · 趙雲 · 陸遜 · 姜維 · 劉禅 · 黄皓 · 馬謖 · 董卓 ·
羅貫中 · 習近平 · 鄧小平 · 毛沢東 · 深圳 · 釜山. Trump → トランプ, Putin → プーチン, Nixon → ニクソン.

## Thuật ngữ

| en | ja |
|---|---|
| Romance of the Three Kingdoms | さんごくしえんぎ / さんごくし |
| holding the emperor to command the lords | 天子を擁して諸侯に命ずる |
| straw boats that borrowed arrows | 藁の船で矢を借りる策 |
| Empty Fort Strategy | 空城の計 |
| Longzhong Plan | 隆中対 |
| Battle of Red Cliffs / Guandu / Yiling (Changban) | 赤壁の戦い / 官渡の戦い / 長坂 (夷陵 không gọi tên, chỉ kể diễn biến) |
| the clam and the heron fight, the fisherman takes both | シギとハマグリが争えば、漁師が両方をさらっていきます (鷸蚌の争い・漁夫の利) |
| reverse Kissinger | 逆キッシンジャー |
| triangular diplomacy | 三角外交 |
| rare earths / supply chain | レアアース / サプライチェーン |
| key interest rate | 政策金利 |
| coalition of countries ready to guarantee Ukraine's security | 「ウクライナの安全の保証を支える意思のある国々」 (mô tả, không nêu tên) |

## Quy đổi số

| en | ja |
|---|---|
| one hundred thousand arrows | 十万本の矢 (hình: 10万本) |
| nearly eighteen million people | 人口が1800万人に迫り |
| twenty-one economies, ~60% GDP, nearly half of trade | 二十一の国と地域, 約60パーセント, 半分近く |
| about 245 billion dollars (2024) | 約2450億ドル |
| around 6 percent of GDP or more / 21 percent | 約6パーセント、あるいはそれ以上 / ピーク時には21パーセント |
| about 40 percent of EU gas imports | 約40パーセント |
| another twenty thousand dollars | 二万ドルほど上乗せ (không đổi sang yên: câu đùa mua nhà giữ USD, tỷ lệ tự nhiên với người xem Nhật cũng hiểu) |
| 5 percent of GDP by 2035 / up to 800 billion euros | 5パーセント / 最大8000億ユーロ |

## Bản địa hoá Việt Nam

Không có. Bản en (nguồn) không còn quy chiếu Việt Nam nào (đã xử lý ở bước vi→en: bỏ lời chào series,
đổi câu đùa mua nhà từ VNĐ sang USD). Đã rà script ja: không có ベトナム/ドン; chữ trên hình cũng không.

Chỉnh nhẹ cho khán giả Nhật (không thêm dữ kiện): danh sách đồng minh Mỹ ở châu Á giữ 日本、韓国、
オーストラリア (người xem Nhật là một trong số đó, giữ đúng bản en); các cặp 「日本と韓国は、監視し、分析し、
対応せざるをえません」 giữ nguyên ý.

## Kiểm chứng

Mọi số liệu giữ nguyên giá trị bản en; nguồn đã tra nằm ở `projects/video-027-three-kingdoms/en/translation-notes.en.md`
mục "Kiểm chứng" (APEC Thâm Quyến 11/2026; dân số Thâm Quyến 17,99 triệu cuối 2024; thương mại Nga–Trung 244,8 tỷ
USD 2024; SIPRI 2025 Nga 7,5% GDP; khí Nga ~40% khí đường ống EU 2021; liên minh các nước sẵn sàng từ đầu 2025;
kế hoạch 800 tỷ euro là của EU). Không thêm số mới.

## Cần người dùng xác nhận

1. **Tên riêng/giọng đọc kanji** — nghe lại: 劉禅 (G2P: りゅうぜん, chuẩn là りゅうぜん/りゅうせん), 黄皓 (こうこう),
   司馬懿 (しばい), 馬謖 (ばしょく), 姜維 (きょうい), 隆中対, 空城の計, 五丈原, 官渡; và các cách kana đặc biệt
   (さんごくし, ご=呉, かん=漢, きょ=許, うそう=烏巣).
2. **Chi tiêu quốc phòng Nga**: script ghi 「約6パーセント、あるいはそれ以上」 (SIPRI 2025: 7,5%); đổi nếu muốn số mới nhất.
3. **「今年」エイペック (2026)**: đăng sau 2026 thì đổi thành 「2026年」 (scene 17 trên hình đã ghi 深圳・2026).
4. Câu ident 「解説ネコです。」 theo style guide ja — đổi nếu kênh ja chốt tên khác. Thời lượng dài hơn bản Việt
   (~23:40) tương tự bản en; muốn ngắn hơn thì bỏ một điển tích (長坂 hoặc 十八諸侯) — quyết định biên tập.
5. Lỗi code chung (đã biết, không sửa): phụ đề tiếng Nhật không chia cue theo 。、 nên scene dài bị cắt "…" ở 2 dòng
   (rất nhiều scene ở bản này dài 60–150 ký tự).
