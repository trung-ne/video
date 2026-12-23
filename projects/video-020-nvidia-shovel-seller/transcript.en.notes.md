# transcript.en.txt — ghi chú dịch (vi → en)

Nguồn: `transcript.txt` (ASR thô, 18 phân cảnh, ~15:35 gồm ~1:03 quảng cáo Odoo → ~14:30 nội dung).
Đích: 89 dòng, ~2.358 từ. Giọng: Kokoro `am_echo --speed 1.15` (~160–168 từ/phút) → **~14–14,7 phút**.
Không có mã ngôn ngữ trong lệnh → mặc định `en` (như bản Samsung).

## Bảng thuật ngữ (đã sửa ASR)

| vi (ASR) | en |
|---|---|
| Jenson Hoang / Janson | Jensen Huang |
| Chris Malachowski | Chris Malachowsky |
| Cris Bram | Curtis Priem |
| quán Dennis / Danny | Denny's |
| Don Valentin | Don Valentine |
| Secua / Sequa Capital | Sequoia Capital |
| NV1 | NV1 |
| Revan 128 / Riva 128 | RIVA 128 |
| GeFox 256 | GeForce 256 |
| Kuda / GUDA / KUDA | CUDA |
| Envilink / NVL link | NVLink |
| Melanox, công ty của Xaren | Mellanox, an Israeli company |
| NVDA / NDV / NVDI / Nvidda / NVIDA | Nvidia |
| setbt / chat GPT | ChatGPT |
| RTX 5060, 5090, "707" | RTX fifty-sixty, fifty-seventy, fifty-ninety ("707" hiểu là 5070) |
| quti | QWERTY |
| TSMC, công ty Gia Công chip | TSMC, the company that manufactures chips to Nvidia's designs |
| hệ thống RP truyền thống | (đoạn quảng cáo — bỏ) |
| bộ xử lý đồ họa | graphics processing unit (GPU) |
| trọng số | weights |
| học máy / học sâu | machine learning / deep learning |
| mạng neuron nhân tạo | artificial neural networks |
| tính toán song song | parallel computing |
| sức mạnh tính toán | computing power |
| trung tâm dữ liệu | data center |
| thiết bị kết nối mạng | networking equipment |
| tủ máy | rack |
| chi phí chuyển đổi | switching cost |
| lợi thế cạnh tranh | competitive advantage |
| nút thắt | bottleneck |
| có tai nhọn "cóar" | pointy ears and whiskers ("có râu") |

## Quy đổi số

Không có số tiền VNĐ; mọi số đều là USD → giữ nguyên.

| vi gốc (ASR) | en | Ghi chú |
|---|---|---|
| 1993 | 1993 | |
| khoảng 40.000 đô | about 40,000 dollars | xem Kiểm chứng #2 |
| rót vốn 20 triệu đô | "By some accounts … about 20 million dollars" | **mâu thuẫn nguồn**, xem #3 |
| cuối năm 1995 | the end of 1995 | |
| 250.000 / 249.000 con, < 1% | 250,000 / 249,000 / less than one percent | 249.000 chưa xác minh, xem #4 |
| 1997, một tháng tiền lương | 1997, one month of payroll | |
| 30 ngày | thirty days | |
| cả triệu con / 4 tháng | about a million units / four months | |
| 1999 GeForce 256 | 1999 | |
| 2006 CUDA / 2012 | 2006 / around 2012 | |
| cuối năm 2022 | the end of 2022 | ChatGPT 30/11/2022 |
| hàng chục, hàng trăm lần | tens or hundreds of times | |
| hàng trăm, hàng nghìn năm | hundreds, maybe thousands of years | |
| vài tuần tới vài tháng | a few weeks or a few months | |
| 8 GPU, < 1 giây | eight GPUs, under a second | "By one estimate", xem #8 |
| năm 2025: 193,7 tỷ đô, +68%, ~90% | fiscal year ended January 2026: 193.7 billion dollars, 68 percent, about 90 percent | xem #5 |
| gần 15 tỷ đô / quý, gấp ba so với "quý 1525" | nearly 15 billion dollars, a single quarter in early 2026, almost three times a year earlier | ASR "quý 1525" → cùng kỳ 2025, xem #6 |
| 2019, gần 7 tỷ đô | 2019, nearly 7 billion dollars | |
| năm 2025 gaming 16 tỷ đô, +41% | fiscal 2026, 16 billion dollars, 41 percent | |
| ~200 tỷ đô | roughly 200 billion | làm tròn của 193,7 |
| gần 20 năm | nearly 20 years / 20 years | |
| 10 năm nữa | ten years from now | |

## Bản địa hoá

1. **Bỏ quảng cáo Odoo** (phân cảnh 9, ~1 phút), lời chào series "300 doanh nghiệp", lời mời comment sửa lỗi, câu "anh em muốn tua tới phần AI", "Tôi là …" (tên người nói) và kêu gọi đăng ký.
2. **Câu giới thiệu mèo** theo mẫu Samsung và tiêu đề gốc: "I am the Cat. I dug into Nvidia so you don't have to." Giữ dòng "for information only, not investment advice" như bản Samsung (bản gốc có câu "tổng hợp từ nhiều nguồn, sai thì comment" — thay bằng câu disclaimer chuẩn của kênh).
3. **Hook đảo thứ tự:** gốc mở bằng ChatGPT → chip; style guide yêu cầu dòng đầu là con số sốc nhất → đưa "1997, đúng một tháng tiền lương" và "giá trị nhất hành tinh" lên dòng 1, ChatGPT xuống dòng 2. Kết khép vòng: "From a booth at Denny's and one month of payroll, to selling the shovels of the AI gold rush" (không thêm dữ kiện).
4. **Bỏ tham chiếu hình ảnh của video gốc:** "như các bạn thấy trên màn hình, cái màu xanh xanh này là NVLink" — storyboard mới không có hình đó.
5. **"học sinh cấp một"** → "elementary school kids" (khán giả Mỹ). **"bàn phím quti"** → "the QWERTY keyboard".
6. **Số model card** viết "fifty-sixty / fifty-ninety" để Kokoro đọc như người chơi game nói, không đọc "five thousand sixty".
7. **"năm 2025"** của người nói = năm tài chính 2026 của Nvidia (2/2025–1/2026) → viết "In its fiscal year that ended in January 2026" một lần, sau đó "fiscal 2026".
8. **"Sau gần hai thập kỷ cuối cùng cũng thành công"** (1999 → 2012 chỉ 13 năm) → viết "were finally paying off", bỏ khoảng thời gian không khớp.

## Gộp / tách dòng

- Bản Việt 18 phân cảnh / 137 dòng ASR cắt theo thời gian → 89 dòng theo ý.
- Gộp: ChatGPT + "sức mạnh tính toán nằm trong tay Nvidia"; phần mềm truyền thống + học máy; NVLink + "đường cao tốc"; Mellanox + "kết nối nhiều tủ máy"; ba câu giải thích card đồ hoạ thành một dòng; "Lợi thế 1 là CUDA" + "chỉ chạy trên chip Nvidia".
- Tách: hook gốc (một câu dài) thành ba dòng; NV1 thất bại / Sega + sa thải / RIVA 128 + một tháng lương.

## Rút gọn

- Bản nháp sát nghĩa (đã bỏ quảng cáo): ~2.630 từ (~16,4 phút ở 160 từ/phút) → bản cuối **~2.358 từ** (~14,7 phút ở 160; ~14 phút ở 168). Giảm ~10% so với nháp; ước tính bản dịch sát từng câu ~2.750 từ → giảm ~14%. Không dài hơn video Việt (~14:30 nội dung).
- Câu đã bỏ vì lặp ý:
  - "Đầu tiên chúng ta sẽ nhìn vào lịch sử…", "Ok, chúng ta đã đi qua phần lịch sử… bây giờ nói về kinh doanh", "Ok, như vậy là đã phân tích xong hoạt động kinh doanh" — câu dẫn; thay bằng một câu nối ngắn.
  - "Cụ thể như nào thì tôi sẽ nói trong phần sau của video" — câu hẹn, phần sau tự nói.
  - "Tại vì huấn luyện AI như vừa nói thì cũng chỉ là hàng tỷ phép tính đơn giản lặp đi lặp lại" — nhắc lại nguyên đoạn trọng số ngay trước; giữ "It fits AI perfectly".
  - "Nhắc lại một chút thì Kuda là nền tảng phần mềm ra mắt 2006 cho phép lập trình viên…" — đã giải thích ở phân cảnh 7.
  - Giải thích card đồ hoạ: "mỗi khung hình có hàng triệu điểm ảnh phải tính màu… cùng một lúc" — lặp nguyên ý của phân cảnh 11 (GPU vẽ game); rút còn "dozens of frames every second, far too much work for a CPU".
  - "Tóm lại với hai mảng này thì có hai nguồn thu: bán chip và thiết bị mạng" — lặp câu "hai nguồn thu" trước đó; giữ phần mới "nhiều doanh thu và lợi nhuận nhất".
  - "Mảng game của họ đã teo lại thành một phần rất nhỏ" (phân cảnh 13) — phân cảnh 15 nói lại với số liệu; giữ ở phân cảnh 15.
  - "Một nút thắt lớn trong thời đại AI là khả năng cung cấp năng lực tính toán" (phân cảnh 17) — lặp phân cảnh 12/14.
  - "Đấy là ở cấp độ một cái tủ máy… nhìn rộng ra hơn" — gộp thành "To connect many racks together".
  - "Họ đặt tên theo nơi sản phẩm được lắp vào" + "giải thích một chút đi" — gộp một câu.
- Giữ nguyên: chuỗi ẩn dụ đào vàng/bán xẻng, giáo sư vs học sinh, đường cao tốc, QWERTY, câu doạ của Valentine, "Ninety percent." (nhấn của người nói).

## Kiểm chứng

1. **Denny's, San Jose, 1993, ba nhà sáng lập** → đúng (Jensen Huang, Chris Malachowsky, Curtis Priem; Denny's ở Berryessa Road, East San Jose, 4/1993). [Fortune](https://fortune.com/2023/06/01/nvidia-started-dennys-now-worth-trillion/), [Sequoia – Crucible Moments](https://sequoiacap.com/podcast/crucible-moments-nvidia).
2. **"Vay từ bạn bè, gia đình ~40.000 đô"** → con số 40.000 USD đúng, nhưng nhiều nguồn ghi là **tiền túi của ba nhà sáng lập**, không phải vay người thân. Viết trung tính "could only scrape together about 40,000 dollars" (giữ số, bỏ nguồn gốc tiền đang tranh cãi). [wccftech – NVIDIA Chronicles ep. 2](https://wccftech.com/nvidia-chronicles-episode-2-how-a-late-night-meeting-at-dennys-booth-in-1993-gave-birth-to-an-unusual-chip-startup/amp/).
3. **Sequoia rót 20 triệu đô** → **mâu thuẫn**: vòng đầu 1993 nhiều nguồn ghi **~2 triệu USD** (Sequoia + Sutter Hill, định giá ~6 triệu); một số nguồn ghi ~20 triệu USD là tổng vốn mạo hiểm giai đoạn đầu. Viết "By some accounts, Nvidia's early venture money added up to about 20 million dollars". Sếp cũ giới thiệu = Wilf Corrigan (LSI Logic); Valentine đầu tư vì lời giới thiệu; câu "lose my money … kill you" có trong lời Jensen kể lại. [Inc.](https://www.inc.com/peter-cohan/against-a-wall-how-jensen-huang-saved-nvidia-in-the-1990s/91065579), [Dealroom timeline](https://app.dealroom.co/news/note/nvidia-historic-timeline), [Benzinga](https://www.benzinga.com/news/24/04/38521828/jensen-huangs-initial-nvidia-pitch-dubbed-one-of-the-worst-by-former-boss-yet-backed-by-belief-in-go).
4. **NV1: giao 250.000, bị trả 249.000** → 250.000 chip đúng (Diamond Multimedia mua cho card Edge 3D, phần lớn không bán được, bị trả lại; Diamond xoá sổ 5 triệu USD tồn kho năm 1996). **Không tìm được nguồn cho đúng 249.000** → viết "By one well-known account". [Wikipedia – NV1](https://en.wikipedia.org/wiki/NV1), [IEEE Computer Society – NV1](https://www.computer.org/publications/tech-news/chasing-pixels/nvidias-quadratic-processor-the-nv1/).
5. **Data center 2025: 193,7 tỷ, +68%, ~90%; gaming 16 tỷ, +41%** → đúng cho **năm tài chính 2026** (kết thúc 25/1/2026): data center 193,7 tỷ USD (+68%), tổng doanh thu 215,9 tỷ (→ 89,7%), gaming 16,0 tỷ (+41%). Thêm mốc "fiscal year that ended in January 2026". [NVIDIA Q4 & FY2026](https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-fourth-quarter-and-fiscal-2026) (25/2/2026), [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/nvidia-posts-record-usd215-billion-annual-revenue-in-latest-quarterly-earnings-report-gaming-gpus-now-only-11-45-percent-of-revenue).
6. **Networking gần 15 tỷ/quý, gấp 3 "quý 1525"** → Q1 năm tài chính 2027 (2–4/2026, công bố 20/5/2026): 14,8 tỷ USD, +199% so với cùng kỳ. ASR "quý 1525" → cùng quý năm 2025. Viết "in a single quarter in early 2026, almost three times as much as a year earlier". [Converge Digest](https://convergedigest.com/nvidia-networking-revenue-jumps-199/), [Calcalist](https://www.calcalistech.com/ctechnews/article/bkddbq2jme).
7. **Mellanox 2019, gần 7 tỷ, công ty "Xaren"** → ASR: Israel. Thỏa thuận 6,9 tỷ USD công bố 3/2019 (hoàn tất 4/2020) → "in 2019, it agreed to pay nearly 7 billion dollars". [Calcalist](https://www.calcalistech.com/ctechnews/article/bkddbq2jme).
8. **"Một công cụ tìm kiếm AI cần 8 GPU để trả lời một câu hỏi trong < 1 giây"** → không tìm được nguồn trực tiếp; gần nhất: Perplexity chạy trên hệ H100 4–8 GPU cho yêu cầu cần độ trễ thấp. Viết "By one estimate". [NVIDIA Developer – Perplexity](https://developer.nvidia.com/blog/spotlight-perplexity-ai-serves-400-million-search-queries-a-month-using-nvidia-inference-stack).
9. **Một tháng tiền lương khi ra RIVA 128 (8/1997); bán ~1 triệu chiếc trong 4 tháng** → đúng. Không tìm được nguồn ghi đúng câu "30 days from going out of business"; giữ như người nói kể ("unofficial motto"). [Moneywise](https://moneywise.com/news/investing/nvidia-jensen-huang-riva-128-gamble-saved-company), [Wikipedia – RIVA 128](https://en.wikipedia.org/wiki/RIVA_128).
10. **Hiểu biết chung, không cần tra thêm:** GeForce 256 (1999) được quảng bá là "GPU đầu tiên"; chip đồ hoạ Xbox đời đầu (2001) của Nvidia; CUDA 2006; AlexNet thắng ImageNet 2012 trên GPU Nvidia; ChatGPT ra mắt 30/11/2022; Sequoia đầu tư Apple (1978) và Google (1999).

## Cần người dùng xác nhận

Đã tra mà vẫn chưa chắc; script đều viết thận trọng:

1. **20 triệu đô của Sequoia** — nguồn chia đôi 2 triệu (vòng đầu) / ~20 triệu (tổng vốn mạo hiểm giai đoạn đầu). Script: "By some accounts … about 20 million dollars". Muốn chắc chắn hơn có thể đổi thành "Sequoia invested" (bỏ số).
2. **249.000 / 250.000 chip NV1 bị trả về** — 250.000 có nguồn, 249.000 không. Script: "By one well-known account".
3. **8 GPU cho một câu hỏi tìm kiếm AI** — không có nguồn cụ thể. Script: "By one estimate".
4. **"Laptop chạy hàng trăm, hàng nghìn năm" để huấn luyện mô hình cỡ ChatGPT** — ước lượng phổ biến, phụ thuộc mô hình/laptop; giữ "hundreds, maybe thousands of years" như người nói.

## Phát âm TTS cần nghe thử

- `NVLink` — Kokoro có thể đọc liền "nvlink"; nếu sai, sửa script thành "N V Link".
- `CUDA`, `QWERTY`, `RIVA 128`, `GeForce 256`, `TSMC`, `Mellanox` — thường ổn, nghe lại ở scene đầu tiên xuất hiện.

## Gợi ý chữ trên hình

| Khái niệm | Nhãn (≤16 ký tự) |
|---|---|
| Hook: một tháng lương | `1 month payroll` · `1997` |
| Giá trị nhất hành tinh | `Top of the world` |
| Bán xẻng | `Sell the shovels` |
| Denny's 1993 | `Denny's · 1993` |
| Ba nhà sáng lập | `3 founders` |
| 3D cho game | `3D gaming` |
| 40.000 USD | `$40K` |
| Sequoia | `Sequoia` · `~$20M?` |
| NV1 thất bại | `250K shipped` · `249K back` |
| 30 ngày | `30 days` |
| RIVA 128 | `1M in 4 months` |
| GPU 1999 | `GeForce 256 · GPU` |
| Xbox | `First Xbox` |
| CUDA 2006 | `CUDA · 2006` |
| Giáo sư vs học sinh | `1 professor` · `1,000s of kids` |
| AlexNet 2012 | `2012 · AI wakes` |
| ChatGPT 2022 | `ChatGPT · 2022` |
| Trọng số | `Weights` · `Billions` |
| Tính toán song song | `Parallel` |
| Laptop vs GPU | `1,000 years` · `Weeks` |
| 8 GPU / câu hỏi | `8 GPUs · <1s` |
| Data center | `$193.7B · +68%` |
| 90% doanh thu | `90% of revenue` |
| Networking | `~$15B/quarter` · `x3` |
| NVLink | `NVLink` |
| Mellanox | `Mellanox · $7B` |
| Nút thắt | `Bottleneck` |
| Gaming | `$16B · +41%` |
| Gaming vs DC | `$16B vs $200B` |
| TSMC | `TSMC` · `Bulk discount` |
| Chi phí R&D | `R&D spread` |
| CUDA khoá khách hàng | `CUDA only` · `Switching cost` |
| QWERTY | `QWERTY` |
| Bán cả hệ thống | `Whole system` |
| Kết | `Denny's → AI` |
