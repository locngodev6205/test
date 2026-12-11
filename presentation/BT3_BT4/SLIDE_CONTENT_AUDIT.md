# Kiểm tra nội dung slide

BT3 dùng 25/10 ms và BT4 dùng S9_G1 từ repo trung gian commit 21a1341. Repo chính tại 1108965 vẫn có BT4 S7_G2. Slide 14 và 21 ghi riêng nguồn phân tích S7_G2 fold 2.

| Slide | Đối chiếu | Nguồn kỳ vọng |
|---|---|---|
| 01 · Nhận dạng nguyên âm độc lập người nói | Cùng tiêu đề và thứ tự với mục A–G trong hướng dẫn | [BT3/src/evaluation.py](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/src/evaluation.py) |
| 02 · Từ waveform đến chuỗi MFCC + Delta | Cùng tiêu đề và thứ tự với mục A–G trong hướng dẫn | [BT3/src/feature_extraction.py](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/src/feature_extraction.py) |
| 03 · Năm GMM-HMM chấm cùng một chuỗi | Cùng tiêu đề và thứ tự với mục A–G trong hướng dẫn | [BT3/src/hmm_model.py](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/src/hmm_model.py) |
| 04 · EM học lại Gaussian và xác suất chuyển | Cùng tiêu đề và thứ tự với mục A–G trong hướng dẫn | [BT3/experiments/framing_comparison/proposed_25ms_10ms/outputs/09_gmm_convergence](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/experiments/framing_comparison/proposed_25ms_10ms/outputs/09_gmm_convergence) |
| 05 · Hai chiều MFCC giúp nhìn vùng chồng lấn | Cùng tiêu đề và thứ tự với mục A–G trong hướng dẫn | [BT3/experiments/framing_comparison/proposed_25ms_10ms/outputs/10_vowel_distributions](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/experiments/framing_comparison/proposed_25ms_10ms/outputs/10_vowel_distributions) |
| 06 · Framing đổi cả số quan sát lẫn thang Delta | Cùng tiêu đề và thứ tự với mục A–G trong hướng dẫn | [BT3/experiments/framing_comparison](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/experiments/framing_comparison) |
| 07 · BT3: cấu hình thắng CV giảm điểm trên Test | Cùng tiêu đề và thứ tự với mục A–G trong hướng dẫn | [BT3/experiments/framing_comparison/comparison.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/experiments/framing_comparison/comparison.csv) |
| 08 · Từ năm nguyên âm đến 52 từ rời rạc | Cùng tiêu đề và thứ tự với mục A–G trong hướng dẫn | [BT4/results/dataset_summary.json](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/results/dataset_summary.json) |
| 09 · BT4 giữ cả vùng phát âm của từ | Cùng tiêu đề và thứ tự với mục A–G trong hướng dẫn | [BT4/results/edge_margin_audit.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/results/edge_margin_audit.csv) |
| 10 · 52 HMM, mỗi từ một mô hình | Cùng tiêu đề và thứ tự với mục A–G trong hướng dẫn | [BT4/src/hmm_model.py](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/src/hmm_model.py) |
| 11 · Lưới 24 cấu hình chọn 9 state | Cùng tiêu đề và thứ tự với mục A–G trong hướng dẫn | [BT4/experiments/extended_states/ranking.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/experiments/extended_states/ranking.csv) |
| 12 · EM 100 vòng ổn định hơn, CV gần như giữ nguyên | Cùng tiêu đề và thứ tự với mục A–G trong hướng dẫn | [BT4/experiments/em_iteration_study/ranking.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/experiments/em_iteration_study/ranking.csv) |
| 13 · BT4 đúng 867/1.040 WAV ngoài fold | Cùng tiêu đề và thứ tự với mục A–G trong hướng dẫn | [BT4/experiments/selection/validation_confusion.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/experiments/selection/validation_confusion.csv) |
| 14 · Speaker I: điểm thấp và lỗi tập trung | Cùng tiêu đề và thứ tự với mục A–G trong hướng dẫn | [BT4/experiments/speaker_I_analysis/ANALYSIS.md](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/experiments/speaker_I_analysis/ANALYSIS.md) |
| 15 · Chốt mô hình và chuẩn bị Test tại lớp | Cùng tiêu đề và thứ tự với mục A–G trong hướng dẫn | [BT4/experiments/selection/README.md](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/experiments/selection/README.md) |
| 16 · Test chính thức · điền tại buổi thi | Cùng tiêu đề và thứ tự với mục A–G trong hướng dẫn | [BT4/QUICK_TEST.md](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/QUICK_TEST.md) |
| 17 · Phụ lục · Mel, DCT và đặc trưng động | Cùng tiêu đề và thứ tự với mục A–G trong hướng dẫn | [BT3/src/feature_extraction.py](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/src/feature_extraction.py) |
| 18 · Phụ lục · Gaussian, EM, Forward và Viterbi | Cùng tiêu đề và thứ tự với mục A–G trong hướng dẫn | [BT4/src/recognition.py](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/src/recognition.py) |
| 19 · Phụ lục · 54 tổ hợp BT3 | Cùng tiêu đề và thứ tự với mục A–G trong hướng dẫn | [BT3/experiments/framing_comparison](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/experiments/framing_comparison) |
| 20 · Phụ lục · Điểm Forward trên một WAV thật | Cùng tiêu đề và thứ tự với mục A–G trong hướng dẫn | [BT3/experiments/framing_comparison/proposed_25ms_10ms/results/test_predictions.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/experiments/framing_comparison/proposed_25ms_10ms/results/test_predictions.csv) |
| 21 · Phụ lục · Speaker I: đối chiếu và độ nhạy | Cùng tiêu đề và thứ tự với mục A–G trong hướng dẫn | [BT4/experiments/speaker_I_analysis](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/experiments/speaker_I_analysis) |

## Kiểm tra bản bàn giao

- Thiết kế Canva DAHdYv5VwAY có đủ 21 trang tỷ lệ 16:9 và 21 phần ghi chú. Lời thoại Canva khớp bản nguồn theo từng trang.
- Đã mở thiết kế trong chế độ Editing với tài khoản chủ sở hữu Lộc Ngô; chế độ truy cập là Only you can access. Kiểm tra cấu trúc trang 1, 2, 5, 7, 11, 14, 16, 17, 18 và 21 xác nhận có các thành phần chữ, hình và khối rời.
- Đã xuất PDF trực tiếp từ thiết kế cuối, render xem cả 21 trang và đối chiếu thứ tự, tiêu đề tiếng Việt và các chú thích chính. Các trục nhỏ ở biểu đồ EM và ma trận 52 lớp có thể đọc chi tiết từ PDF phóng to hoặc tệp hình nguồn.
- Nền là bản PNG của đúng lớp ảnh toàn trang trong tệp PPTX xuất từ mẫu. Bố cục và chữ được viết riêng cho các bài nhận dạng tiếng nói.
- Hai phiên bản Validation và Mock được phân biệt với Test chính thức. Các ô Test chính thức để trống. Đã rà lại cách viết c1–c2, 257 bin, phần trăm và các công thức trong phụ lục.
- Phần nói chính có 1.297 đơn vị tách bằng khoảng trắng, chia 603 giây theo từng slide. Trang 16 và năm phụ lục không nằm trong 603 giây.
