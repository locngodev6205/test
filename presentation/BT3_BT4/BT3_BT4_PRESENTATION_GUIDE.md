# Hướng dẫn trình bày và bảo vệ BT3–BT4

15 slide trình bày · 10 phút 3 giây. Một trang Test để cập nhật và năm slide phụ lục.

## Mục lục

1. Nhận dạng nguyên âm độc lập người nói
2. Từ waveform đến chuỗi MFCC + Delta
3. Năm GMM-HMM chấm cùng một chuỗi
4. EM học lại Gaussian và xác suất chuyển
5. Hai chiều MFCC giúp nhìn vùng chồng lấn
6. Framing đổi cả số quan sát lẫn thang Delta
7. BT3: cấu hình thắng CV giảm điểm trên Test
8. Từ năm nguyên âm đến 52 từ rời rạc
9. BT4 giữ cả vùng phát âm của từ
10. 52 HMM, mỗi từ một mô hình
11. Lưới 24 cấu hình chọn 9 state
12. EM 100 vòng ổn định hơn, CV gần như giữ nguyên
13. BT4 đúng 867/1.040 WAV ngoài fold
14. Speaker I: điểm thấp và lỗi tập trung
15. Chốt mô hình và chuẩn bị Test tại lớp
16. Test chính thức · điền tại buổi thi
17. Phụ lục · Mel, DCT và đặc trưng động
18. Phụ lục · Gaussian, EM, Forward và Viterbi
19. Phụ lục · 54 tổ hợp BT3
20. Phụ lục · Điểm Forward trên một WAV thật
21. Phụ lục · Speaker I: đối chiếu và độ nhạy

## 01 · Nhận dạng nguyên âm độc lập người nói

### A. Thông tin slide

![Preview slide 01](previews/slide-01.png)

- Mục đích: BT3 · 5 nhãn · Train 28 người / 140 WAV · Test 14 người / 70 WAV.
- Thời lượng: 35 giây.

### B. Lời thuyết trình

Ở Bài 3, mỗi tệp chứa một nguyên âm trong năm lớp a, e, i, o, u. Nhóm tách theo người nói để mô hình phải nhận dạng giọng chưa gặp khi fit. Bài 1 gom phổ FFT thành một vector và chọn centroid gần nhất. Bài 3 giữ cả chuỗi MFCC, rồi cho năm mô hình chấm cùng một chuỗi. Em bắt đầu từ chỗ chuỗi đó được tạo như thế nào.

### C. Giải thích từng thành phần

Hai hàng so đơn vị đưa vào bộ phân loại. BT1 gộp FFT của nhiều frame thành vector rồi dùng Euclidean với centroid. BT3 giữ T hàng MFCC, chấm cùng chuỗi bằng năm HMM và chọn điểm lớn nhất. Mỗi mũi tên chuyển dữ liệu sang khâu tiếp theo. 140 WAV Train thuộc 28 người, 70 WAV Test thuộc 14 người.

### D. Phân tích và giới hạn

Tách theo speaker cho phép đo trên giọng vắng mặt khi fit. Tập Test này đã được dùng trước đó và có 70 WAV.

### E. Câu hỏi phản biện

**Vì sao giữ chuỗi thay vì dùng trung bình?**

Lấy trung bình làm mất vị trí và thứ tự frame. HMM dùng đường state và mật độ phát xạ của từng frame.

### F. Nguồn minh chứng

- [BT3/src/hmm_model.py](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/src/hmm_model.py)
- [BT3/experiments/framing_comparison/proposed_25ms_10ms/results/dataset.json](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/experiments/framing_comparison/proposed_25ms_10ms/results/dataset.json)

### G. Checklist tự kiểm tra

- [ ] Tôi giải thích được tham số, ký hiệu, kích thước và mũi tên.
- [ ] Tôi đọc được trục, đơn vị và nguồn thực nghiệm.
- [ ] Tôi phân biệt được quan sát với giả thuyết và trả lời được câu phản biện.

## 02 · Từ waveform đến chuỗi MFCC + Delta

### A. Thông tin slide

![Preview slide 02](previews/slide-02.png)

- Mục đích: Ví dụ 01MDA/a.wav · 4 frame sau khi giữ 1/3 giữa.
- Thời lượng: 55 giây.

### B. Lời thuyết trình

Từ WAV 16 kHz, nhóm bỏ DC, phân đoạn và giữ một phần ba giữa. Sau RMS, mỗi frame có 400 mẫu và dịch 160 mẫu. Hamming giảm tác động ở biên. FFT 512 điểm cho 257 bin một phía, từ DC đến Nyquist. Ta lấy power rồi đưa qua 26 bộ lọc Mel để gom năng lượng lân cận thành 26 dải. Log nén dải động, DCT trực chuẩn cho hệ số cepstrum. Giữ 13 hệ số tĩnh và ghép 13 Delta tính riêng trong WAV. Ví dụ này có bốn hàng, nên đầu vào HMM là ma trận bốn nhân 26.

### C. Giải thích từng thành phần

WAV mono 16 kHz được bỏ DC, phân đoạn bằng năng lượng, giữ 1/3 giữa, chuẩn hóa RMS. Framing cắt bốn khung 400 mẫu cho ví dụ, hop 160 và overlap 240 mẫu. Hamming nhân theo mẫu. FFT 512 điểm sinh 257 bin không âm. Power chia bình phương biên độ cho 512. Nhân ngân hàng Mel Slaney 26 × 257, log với sàn 10⁻¹⁰, DCT-II trực chuẩn, giữ c0–c12. Delta hồi quy ±2 frame, ghép 13 + 13. Trục hình dưới cho biết frame và hệ số.

### D. Phân tích và giới hạn

Bốn frame chỉ là ví dụ WAV 01MDA/a.wav. 26 bộ lọc là giá trị cố định trong thực nghiệm. Bước bin 31,25 Hz khác độ phân giải vật lý của cửa sổ.

### E. Câu hỏi phản biện

**Tại sao rFFT có 257 bin?**

Có DC, 255 bin dương bên trong và Nyquist. Tín hiệu thực cho phổ đối xứng liên hợp. Xem mfcc và np.fft.rfft.

### F. Nguồn minh chứng

- [BT3/src/preprocessing.py](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/src/preprocessing.py)
- [BT3/src/feature_extraction.py](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/src/feature_extraction.py)
- [BT3/experiments/framing_comparison/proposed_25ms_10ms/outputs/01_fft_to_mfcc/08_sequence.png](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/experiments/framing_comparison/proposed_25ms_10ms/outputs/01_fft_to_mfcc/08_sequence.png)

### G. Checklist tự kiểm tra

- [ ] Tôi giải thích được tham số, ký hiệu, kích thước và mũi tên.
- [ ] Tôi đọc được trục, đơn vị và nguồn thực nghiệm.
- [ ] Tôi phân biệt được quan sát với giả thuyết và trả lời được câu phản biện.

## 03 · Năm GMM-HMM chấm cùng một chuỗi

### A. Thông tin slide

![Preview slide 03](previews/slide-03.png)

- Mục đích: M26_S4_G1 · 4 state · 1 Gaussian/state · covariance đường chéo.
- Thời lượng: 43 giây.

### B. Lời thuyết trình

Mỗi nguyên âm có một HMM riêng. Với chuỗi bốn frame, mỗi hàng là một vector 26 chiều. Topology buộc bắt đầu ở state một, rồi tự lặp hoặc tiến sang state kế tiếp. Mỗi state dùng một Gaussian, tức GMM với một thành phần. Mean mô tả vị trí trung tâm, variance theo chiều mô tả độ phân tán. Forward cộng đóng góp từ các đường hợp lệ và so điểm năm lớp. Viterbi chỉ truy một đường tốt nhất để minh họa state.

### C. Giải thích từng thành phần

Các khối S1–S4 biểu diễn topology. Bắt đầu ở S1, mỗi bước tự lặp hoặc tiến đúng một state; S4 hấp thụ. aᵢⱼ là xác suất từ hàng i tới cột j. Gaussian có μ và variance mỗi vector 26 chiều. Một thành phần là trường hợp GMM trọng số bằng 1. Forward cộng mọi đường hợp lệ, Viterbi lấy đường đi có điểm cao nhất.

### D. Phân tích và giới hạn

Diagonal giữ covariance chéo bằng 0 để giảm tham số. State mô hình là biến ẩn, không gán thành âm vị nếu thiếu căn chỉnh.

### E. Câu hỏi phản biện

**Mũi tên S2→S3 nghĩa gì?**

Đó là chuyển trạng thái giữa hai frame, với xác suất a₂₃. Ma trận quan sát T × 26 vẫn giữ nguyên qua phép chấm.

### F. Nguồn minh chứng

- [BT3/src/hmm_model.py](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/src/hmm_model.py)
- [BT3/experiments/framing_comparison/proposed_25ms_10ms/results/locked.json](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/experiments/framing_comparison/proposed_25ms_10ms/results/locked.json)

### G. Checklist tự kiểm tra

- [ ] Tôi giải thích được tham số, ký hiệu, kích thước và mũi tên.
- [ ] Tôi đọc được trục, đơn vị và nguồn thực nghiệm.
- [ ] Tôi phân biệt được quan sát với giả thuyết và trả lời được câu phản biện.

## 04 · EM học lại Gaussian và xác suất chuyển

### A. Thông tin slide

![Preview slide 04](previews/slide-04.png)

- Mục đích: M26_S4_G1 · refit trên Train · ví dụ /a/.
- Thời lượng: 42 giây.

### B. Lời thuyết trình

Ở hình trên, các ellipse cho thấy Gaussian của từng state dịch như thế nào qua các vòng. Trong E-step, mô hình dùng tham số hiện tại để ước lượng trách nhiệm của từng state đối với frame và từng chuyển trạng thái. M-step cập nhật mean, variance và xác suất dựa trên các trách nhiệm đó. Đồ thị dưới theo dõi tham số và likelihood. Mô hình dừng theo ngưỡng cải thiện hoặc giới hạn 45 vòng. Bước likelihood giảm cũng được ghi riêng, vì EM có prior và monitor quan sát likelihood.

### C. Giải thích từng thành phần

Hàng trên là snapshot c1–c2 của Gaussian /a/ theo các vòng EM. Màu chỉ state, tâm là mean và ellipse phản ánh variance hai chiều. Ba hình dưới theo dõi quỹ đạo mean, likelihood và độ đổi tham số theo iteration. E-step ước lượng trách nhiệm state và chuyển tiếp. M-step cập nhật mean, variance, transition và mixture có prior.

### D. Phân tích và giới hạn

Tolerance 0,05 và trần 45 là điều kiện dừng. Dấu giảm likelihood được theo dõi riêng; prior có thể ảnh hưởng nhưng chưa cô lập nguyên nhân. /a/ dừng ở vòng 14 trong bản tái lập.

### E. Câu hỏi phản biện

**Ellipse đổi do đâu?**

Trách nhiệm của các frame thay đổi khi tham số đổi, dẫn tới mean và variance khác ở M-step. Xem fit_one và replay_verification.

### F. Nguồn minh chứng

- [BT3/src/hmm_model.py](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/src/hmm_model.py)
- [BT3/scripts/lecturer_visuals.py](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/scripts/lecturer_visuals.py)
- [BT3/experiments/framing_comparison/proposed_25ms_10ms/outputs/09_gmm_convergence/replay_verification.json](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/experiments/framing_comparison/proposed_25ms_10ms/outputs/09_gmm_convergence/replay_verification.json)

### G. Checklist tự kiểm tra

- [ ] Tôi giải thích được tham số, ký hiệu, kích thước và mũi tên.
- [ ] Tôi đọc được trục, đơn vị và nguồn thực nghiệm.
- [ ] Tôi phân biệt được quan sát với giả thuyết và trả lời được câu phản biện.

## 05 · Hai chiều MFCC giúp nhìn vùng chồng lấn

### A. Thông tin slide

![Preview slide 05](previews/slide-05.png)

- Mục đích: c1–c2 là hình chiếu của 26 chiều · bên phải là Test 70 WAV.
- Thời lượng: 35 giây.

### B. Lời thuyết trình

Mỗi điểm ở bên trái là một frame Train chiếu lên c1 và c2. Ellipse cho thấy mean và variance của Gaussian trong hình chiếu. Hai nhãn có thể chồng lấn ở đây, trong khi mô hình còn dùng 24 chiều khác và thứ tự frame. Ma trận bên phải đọc hàng là nhãn thật, cột là nhãn đoán. Nhóm dùng ma trận để đếm lỗi, còn hình chiếu giúp đặt câu hỏi xem cụm nào gần nhau.

### C. Giải thích từng thành phần

Trái là frame Train trên c1 và c2, màu theo nguyên âm, dấu cộng là mean của state và ellipse có bán trục bằng một độ lệch chuẩn trên c1, c2. Phải là ma trận Test của D, màu biểu thị số WAV. Hàng là nhãn thật, cột là nhãn dự đoán. Tổng đường chéo 58, ngoài đường chéo 12.

### D. Phân tích và giới hạn

Hình chiếu mô tả hai chiều trên Train; HMM tính likelihood từ 26 chiều và thứ tự chuỗi. Mật độ chồng lấn không trực tiếp cho tỷ lệ lỗi.

### E. Câu hỏi phản biện

**Tìm hướng nhầm từ một ô thế nào?**

Đọc nhãn thật ở đầu hàng và nhãn đoán ở đầu cột. CSV dự đoán cho biết từng WAV thuộc ô đó.

### F. Nguồn minh chứng

- [BT3/experiments/framing_comparison/proposed_25ms_10ms/results/confusion.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/experiments/framing_comparison/proposed_25ms_10ms/results/confusion.csv)
- [BT3/experiments/framing_comparison/proposed_25ms_10ms/results/test_predictions.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/experiments/framing_comparison/proposed_25ms_10ms/results/test_predictions.csv)
- [BT3/experiments/framing_comparison/proposed_25ms_10ms/outputs/10_vowel_distributions/train_frames.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/experiments/framing_comparison/proposed_25ms_10ms/outputs/10_vowel_distributions/train_frames.csv)
- [BT3/experiments/framing_comparison/proposed_25ms_10ms/models/D.npz](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/experiments/framing_comparison/proposed_25ms_10ms/models/D.npz)

### G. Checklist tự kiểm tra

- [ ] Tôi giải thích được tham số, ký hiệu, kích thước và mũi tên.
- [ ] Tôi đọc được trục, đơn vị và nguồn thực nghiệm.
- [ ] Tôi phân biệt được quan sát với giả thuyết và trả lời được câu phản biện.

## 06 · Framing đổi cả số quan sát lẫn thang Delta

### A. Thông tin slide

![Preview slide 06](previews/slide-06.png)

- Mục đích: 27 cấu hình mỗi framing · cùng 7 fold tách theo người nói.
- Thời lượng: 42 giây.

### B. Lời thuyết trình

Bên trái là cùng một WAV với hai cách chia frame. Trên toàn bộ Train và Test, số frame giảm từ 6.793 xuống 1.454. Bán kính Delta vẫn là hai frame, nhưng theo thời gian tăng từ 5 lên 20 mili giây. Nhóm chạy 27 tổ hợp cho mỗi framing. Với 25/10, cấu hình 26 chiều, bốn state và một Gaussian đạt CV cao nhất. Vì hai thông số framing thay đổi cùng nhau, so sánh này cho thấy tác động kết hợp của chúng.

### C. Giải thích từng thành phần

Hai dải khung nằm trên cùng waveform, trục x là thời gian gốc. Vùng đậm là overlap. Tổng 210 WAV có 6.793 so với 1.454 frame. Delta dùng hai hop về mỗi phía, 5 so với 20 ms. Mỗi framing có 27 tổ hợp từ các trục chiều, state và mixture. Cấu hình thắng riêng của framing mới là M26_S4_G1.

### D. Phân tích và giới hạn

Frame và hop cùng đổi nên tác động lên mật độ thời gian và cửa sổ quan sát chưa được tách riêng.

### E. Câu hỏi phản biện

**20 ms là khoảng nào?**

Từ tâm frame tới frame ngoài cùng ở một phía. Hai điểm ngoài cùng cách nhau 40 ms ở 25/10 ms.

### F. Nguồn minh chứng

- [BT3/experiments/framing_comparison/frame_summary.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/experiments/framing_comparison/frame_summary.csv)
- [BT3/experiments/framing_comparison/comparison.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/experiments/framing_comparison/comparison.csv)
- [BT3/src/feature_extraction.py](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/src/feature_extraction.py)

### G. Checklist tự kiểm tra

- [ ] Tôi giải thích được tham số, ký hiệu, kích thước và mũi tên.
- [ ] Tôi đọc được trục, đơn vị và nguồn thực nghiệm.
- [ ] Tôi phân biệt được quan sát với giả thuyết và trả lời được câu phản biện.

## 07 · BT3: cấu hình thắng CV giảm điểm trên Test

### A. Thông tin slide

![Preview slide 07](previews/slide-07.png)

- Mục đích: Test đã được dùng trước đó · D khóa theo CV trên Train.
- Thời lượng: 39 giây.

### B. Lời thuyết trình

D cũ đạt 89,29 phần trăm CV và 90 phần trăm Test. D chính thức đạt 88,57 phần trăm CV và 82,86 phần trăm Test. Nhánh C1 lại đạt 94,29 phần trăm Test với framing mới, nên thứ hạng ở Test khác CV. Nhóm giữ cấu hình đã khóa và báo cáo rõ kết quả này. D mới dùng nhiều tham số hơn dù có ít frame hơn. Đây là đánh đổi trên bộ dữ liệu hiện tại, từ đó nhóm chuyển sang từ rời rạc ở Bài 4.

### C. Giải thích từng thành phần

Các hàng so D cũ 13–4–1, D mới 26–4–1 và C1 13–3–1 cùng framing mới. CV tính trên 140 WAV, Test 70. Tham số là tổng 5 HMM, mỗi lớp có 2dSM + S(M−1) + S−1 tham số. C1 đúng 66 Test, D mới 58 và D cũ 63.

### D. Phân tích và giới hạn

D mới thắng nội bộ CV của framing mới. Test quan sát cho thứ hạng khác; kết quả không chứng minh Delta làm tăng accuracy nhất quán.

### E. Câu hỏi phản biện

**Tại sao C1 có 94,29% vẫn không chọn?**

Cấu hình đã khóa bằng CV. Chọn từ mức 94,29% sẽ dùng lại Test để quyết định.

### F. Nguồn minh chứng

- [BT3/experiments/framing_comparison/comparison.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/experiments/framing_comparison/comparison.csv)
- [BT3/experiments/framing_comparison/ANALYSIS.md](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/experiments/framing_comparison/ANALYSIS.md)

### G. Checklist tự kiểm tra

- [ ] Tôi giải thích được tham số, ký hiệu, kích thước và mũi tên.
- [ ] Tôi đọc được trục, đơn vị và nguồn thực nghiệm.
- [ ] Tôi phân biệt được quan sát với giả thuyết và trả lời được câu phản biện.

## 08 · Từ năm nguyên âm đến 52 từ rời rạc

### A. Thông tin slide

![Preview slide 08](previews/slide-08.png)

- Mục đích: BT4 · 20 speaker A–T · 1.040 WAV · 46.355 frame.
- Thời lượng: 28 giây.

### B. Lời thuyết trình

Bài 4 mở rộng sang 52 nhãn từ, mỗi người nói có một bản thu cho mỗi nhãn. Mỗi lớp có một HMM riêng. Một từ có phần đầu, thân và cuối, nên ta giữ vùng dài hơn thay vì chỉ lấy một phần ba giữa. Đặc trưng có 39 chiều gồm MFCC, Delta và Delta-Delta. Năm fold chia theo speaker, mỗi fold giữ bốn người để đánh giá.

### C. Giải thích từng thành phần

Bảng phân biệt số lớp, số mô hình, Train, feature và fold. 20 người × 52 nhãn = 1.040 WAV; 46.355 frame được tính sau phân đoạn. 39 chiều ghép 13 tĩnh, 13 Delta, 13 Delta-Delta. Mỗi fold giữ bốn người và fit trên 16 người.

### D. Phân tích và giới hạn

Từ rời rạc có phần đầu, giữa và cuối cần giữ, thường dài hơn vùng giữa nguyên âm. Số lớp quyết định số HMM, số chiều do trích xuất đặc trưng.

### E. Câu hỏi phản biện

**Tại sao chia theo speaker?**

Giúp một giọng không xuất hiện ở cả fit và validation trong cùng fold. Kiểm tra speaker_folds.csv.

### F. Nguồn minh chứng

- [BT4/results/dataset_manifest.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/results/dataset_manifest.csv)
- [BT4/results/speaker_folds.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/results/speaker_folds.csv)
- [BT4/src/training.py](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/src/training.py)

### G. Checklist tự kiểm tra

- [ ] Tôi giải thích được tham số, ký hiệu, kích thước và mũi tên.
- [ ] Tôi đọc được trục, đơn vị và nguồn thực nghiệm.
- [ ] Tôi phân biệt được quan sát với giả thuyết và trả lời được câu phản biện.

## 09 · BT4 giữ cả vùng phát âm của từ

### A. Thông tin slide

![Preview slide 09](previews/slide-09.png)

- Mục đích: Cùng cấu hình 25/10 ms · giữ vùng liên tục và đệm 100 ms mỗi biên.
- Thời lượng: 45 giây.

### B. Lời thuyết trình

Hình bên trái có waveform, năng lượng ngắn hạn và phổ thời gian của từ Bài. Ta giữ vùng liên tục giữa hai mốc năng lượng, cộng thêm đệm ở hai đầu, để cả đoạn yếu bên trong còn trong chuỗi. Cột bên phải đếm WAV có cửa sổ ngoài vùng vẫn đạt từ một phần trăm đỉnh STE. Từ 0 đến 100 mili giây, số cờ giảm từ 538 còn 23. Thêm lên 150 còn 16 nhưng giữ thêm khoảng lặng. Cờ chỉ cho biết bản thu nên được xem lại.

### C. Giải thích từng thành phần

Waveform, STE và spectrogram O37 dùng thời gian gốc. Spectrogram có trục Hz và màu PSD dB. Ngưỡng STE là mean(E)/2. Giữ từ mốc hoạt động đầu tới mốc cuối cộng đệm hai biên. Dải 1/3 giữa chỉ để đối chiếu. Các cột đếm WAV có cửa sổ ngoài vùng quan sát đạt ≥1% đỉnh STE, lần lượt 538, 74, 23, 16.

### D. Phân tích và giới hạn

100 ms giảm mạnh so với 50 ms. 150 ms giảm thêm 7 cờ, có thể giữ thêm lặng. Thiếu biên âm vị chuẩn nên chưa thể gọi số cờ là số lỗi.

### E. Câu hỏi phản biện

**23 có nghĩa là 23 WAV bị cắt sai?**

Đó là 23 cờ chẩn đoán theo năng lượng. Cần xem hoặc nghe để kết luận cắt mất âm.

### F. Nguồn minh chứng

- [BT4/src/preprocessing.py](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/src/preprocessing.py)
- [BT4/results/edge_margin_audit.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/results/edge_margin_audit.csv)
- [BT4/outputs/01_preprocessing/example_1.png](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/outputs/01_preprocessing/example_1.png)

### G. Checklist tự kiểm tra

- [ ] Tôi giải thích được tham số, ký hiệu, kích thước và mũi tên.
- [ ] Tôi đọc được trục, đơn vị và nguồn thực nghiệm.
- [ ] Tôi phân biệt được quan sát với giả thuyết và trả lời được câu phản biện.

## 10 · 52 HMM, mỗi từ một mô hình

### A. Thông tin slide

![Preview slide 10](previews/slide-10.png)

- Mục đích: Mô hình cuối S9_G1 · 9 state · 1 Gaussian/state · tối đa 45 vòng.
- Thời lượng: 34 giây.

### B. Lời thuyết trình

Mỗi WAV đi qua phân đoạn rồi tạo ma trận T nhân 39. Cả 52 HMM chấm chuỗi đó và argmax chọn điểm cao nhất. Hình Viterbi dưới minh họa một lộ trình state có thứ tự theo thời gian. Ta chưa có nhãn âm vị để gán tên cho từng state. So với mô hình cũ, số state tăng lên chín nhưng số Gaussian mỗi state giảm từ hai xuống một, nên tổng số Gaussian và tổng số tham số đều giảm.

### C. Giải thích từng thành phần

WAV → vùng từ liên tục → ma trận T × 39. 52 HMM tính 52 điểm Forward, argmax lấy mã từ. Hình Viterbi phía dưới kết hợp waveform, heatmap hệ số và state theo thời gian; vạch đứng là mốc chuyển state. Mỗi từ giảm từ 14 Gaussian xuống 9.

### D. Phân tích và giới hạn

Tăng state tăng độ chi tiết topology, giảm mixture làm giảm số mean và variance. Đường Viterbi chỉ dùng để quan sát, chưa gán âm vị.

### E. Câu hỏi phản biện

**Có chấm đủ 52 mô hình không?**

Có. recognition.scores chấm mọi lớp, evaluation.prediction_rows lấy điểm cao nhất.

### F. Nguồn minh chứng

- [BT4/src/recognition.py](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/src/recognition.py)
- [BT4/models/final/locked.json](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/models/final/locked.json)
- [BT4/experiments/selection/current/outputs/05_decoding/viterbi_VC007.png](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/experiments/selection/current/outputs/05_decoding/viterbi_VC007.png)

### G. Checklist tự kiểm tra

- [ ] Tôi giải thích được tham số, ký hiệu, kích thước và mũi tên.
- [ ] Tôi đọc được trục, đơn vị và nguồn thực nghiệm.
- [ ] Tôi phân biệt được quan sát với giả thuyết và trả lời được câu phản biện.

## 11 · Lưới 24 cấu hình chọn 9 state

### A. Thông tin slide

![Preview slide 11](previews/slide-11.png)

- Mục đích: 3–10 state × 1–3 Gaussian/state · OOF trên cùng năm fold.
- Thời lượng: 44 giây.

### B. Lời thuyết trình

Trên heatmap, mỗi ô là accuracy từ dự đoán ngoài fold. Lưới cũ dừng ở bảy state nên nhóm mở rộng đến mười để kiểm tra biên. Với một Gaussian, chín và mười state cùng đúng 867 WAV. Chín state ít tham số hơn nên thắng tiêu chí phụ. Đường bên phải cũng cho thấy thêm mixture không làm kết quả tăng đều. Nhiều state hoặc mixture sẽ chia số frame của mỗi từ thành nhiều phần, nên số quan sát dùng để ước lượng từng Gaussian có thể giảm.

### C. Giải thích từng thành phần

Hàng là state 3–10, cột là mixture 1–3. Mỗi ô phần trăm có mẫu số 1.040. Hai ô xanh đậm cùng 867 WAV đúng. Lưới mở rộng vì thắng cũ ở biên 7 state. Mỗi từ có 16 WAV ở phần fit của fold; khởi tạo chia frame theo phase rồi EM học lại.

### D. Phân tích và giới hạn

Tăng Gaussian làm tăng tham số mà accuracy không tăng đều. Với state cố định, số frame trên mỗi mixture có thể giảm. Không ngoại suy ngoài 3–10.

### E. Câu hỏi phản biện

**Tại sao chọn 9×1 khi 10×1 đồng điểm?**

9×1 có 36.920 tham số, 10×1 có 41.028; tiêu chí phụ ưu tiên ít tham số.

### F. Nguồn minh chứng

- [BT4/experiments/extended_states/ranking.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/experiments/extended_states/ranking.csv)
- [BT4/experiments/extended_states/initialization_audit.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/experiments/extended_states/initialization_audit.csv)

### G. Checklist tự kiểm tra

- [ ] Tôi giải thích được tham số, ký hiệu, kích thước và mũi tên.
- [ ] Tôi đọc được trục, đơn vị và nguồn thực nghiệm.
- [ ] Tôi phân biệt được quan sát với giả thuyết và trả lời được câu phản biện.

## 12 · EM 100 vòng ổn định hơn, CV gần như giữ nguyên

### A. Thông tin slide

![Preview slide 12](previews/slide-12.png)

- Mục đích: Đối chứng giữ topology, seed, tolerance và pipeline.
- Thời lượng: 40 giây.

### B. Lời thuyết trình

Khi nâng giới hạn lên 100, nhiều mô hình dừng theo ngưỡng hơn và các đường likelihood của những từ chạm mốc 45 còn có thể tăng. Nhưng trên CV, S7_G2 vẫn đúng 864 WAV ở cả hai mức. S9_G1 đổi từ 867 xuống 866. Likelihood đo độ phù hợp với dữ liệu của từng HMM, còn accuracy so quyết định trên người nói ngoài tập fit. Chênh một WAV không đủ để suy ra 45 vòng luôn tốt hơn, nhưng với tiêu chí đã đặt nhóm giữ 45.

### C. Giải thích từng thành phần

Bảng ghép OOF và số HMM dừng tolerance trên lần fit toàn Train. Hình bên phải cho OOF, accuracy theo speaker, số iteration, tình trạng dừng, chi phí fit và đường likelihood chuẩn hóa theo frame trừ giá trị tại vòng 45. Các đường tính trên từng từ chạm trần cũ.

### D. Phân tích và giới hạn

7×2 giữ 864 đúng, 9×1 từ 867 xuống 866. Tăng vòng cải thiện một số HMM trên Train nhưng phân lớp so điểm giữa các lớp trên Validation. Chênh một WAV không chứng minh ưu thế phổ quát.

### E. Câu hỏi phản biện

**Tại sao không chốt 100 khi 51/52 dừng theo ngưỡng?**

51/52 đo hội tụ trên Train. Tiêu chí chọn chính là OOF; phiên bản 100 thấp hơn một WAV.

### F. Nguồn minh chứng

- [BT4/experiments/em_iteration_study/ranking.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/experiments/em_iteration_study/ranking.csv)
- [BT4/experiments/em_iteration_study/parameter_changes_after_45.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/experiments/em_iteration_study/parameter_changes_after_45.csv)

### G. Checklist tự kiểm tra

- [ ] Tôi giải thích được tham số, ký hiệu, kích thước và mũi tên.
- [ ] Tôi đọc được trục, đơn vị và nguồn thực nghiệm.
- [ ] Tôi phân biệt được quan sát với giả thuyết và trả lời được câu phản biện.

## 13 · BT4 đúng 867/1.040 WAV ngoài fold

### A. Thông tin slide

![Preview slide 13](previews/slide-13.png)

- Mục đích: S9_G1 · CV 83,37% · 52 lớp.
- Thời lượng: 35 giây.

### B. Lời thuyết trình

Ở ma trận, hàng là từ thật và cột là từ dự đoán. Đường chéo tập trung phần lớn WAV đúng. Biểu đồ bên phải cho thấy accuracy thay đổi đáng kể giữa các speaker, dù mỗi người đều có 52 WAV. Speaker I ở mức 10 trên 52, trong khi có người đúng toàn bộ. Đây là kết quả ngoài fold của S9_G1. Khoảng chênh giữa người nói là lý do nhóm phân tích sâu speaker I.

### C. Giải thích từng thành phần

Ma trận 52 × 52 đếm WAV OOF theo nhãn thật ở hàng và đoán ở cột. Cột bên phải theo speaker A–T, trục dọc tính phần trăm trong 52 WAV mỗi người. Cả hai lấy S9_G1. Mã VC ánh xạ bằng vocabulary.csv.

### D. Phân tích và giới hạn

Tổng 867/1.040, nhưng I chỉ 10/52. Có 11 speaker đạt ít nhất 80%, 5 đạt 100%, median 90,38%. Không suy kết quả mọi speaker từ accuracy trung bình.

### E. Câu hỏi phản biện

**I có bị fit vào chính model chấm I không?**

Không. Mỗi người được chấm bởi fold giữ họ ngoài phần fit. Bundle cuối fit toàn Train để chạy Test thật.

### F. Nguồn minh chứng

- [BT4/experiments/selection/validation_confusion.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/experiments/selection/validation_confusion.csv)
- [BT4/experiments/extended_states/by_speaker/S9_G1_I45.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/experiments/extended_states/by_speaker/S9_G1_I45.csv)
- [BT4/results/vocabulary.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/results/vocabulary.csv)

### G. Checklist tự kiểm tra

- [ ] Tôi giải thích được tham số, ký hiệu, kích thước và mũi tên.
- [ ] Tôi đọc được trục, đơn vị và nguồn thực nghiệm.
- [ ] Tôi phân biệt được quan sát với giả thuyết và trả lời được câu phản biện.

## 14 · Speaker I: điểm thấp và lỗi tập trung

### A. Thông tin slide

![Preview slide 14](previews/slide-14.png)

- Mục đích: Kết quả sâu dùng baseline S7_G2 · fold 2 · I vắng mặt khi fit.
- Thời lượng: 50 giây.

### B. Lời thuyết trình

Speaker I đúng 10 trên 52. Trong phân tích baseline fold hai, hạng thật nằm trong top ba ở 24 WAV và top năm ở 29 WAV. Tỷ số RMS trong ngoài và trọng tâm phổ của I đều thấp hơn median nhóm còn lại, nhưng đó chưa phải bằng chứng về microphone hay giọng. Thổ địa và Trước là hai nhãn bị đoán quá nhiều. Khi bỏ từng block trong phép chấm chẩn đoán, MFCC tĩnh đảo thứ tự 12 cặp, nhiều nhất trong ba block. Đó là đảo thứ tự cặp điểm, chưa phải 12 dự đoán đúng. Nhóm chưa xác định nguyên nhân chính xác.

### C. Giải thích từng thành phần

Histogram đếm hạng nhãn thật và bar đếm nhãn thắng baseline S7_G2 ngoài fold 2. Thổ địa 10 lần gồm 9 sai, Trước 7 lần gồm 6 sai. Các cặp 732/971 Hz và 25,7/32,6 dB là median I và 19 người khác. Tỷ số RMS dựa trên biên VAD. Bỏ block chỉ tính lại score từ tham số đã fit, xét cặp thật và top-1 cũ.

### D. Phân tích và giới hạn

Chênh âm học chưa xác định do thiết bị, giọng hay nhãn. 12/2/6 cặp đổi thứ tự chưa phải số WAV đoán đúng. Chưa nghe thủ công để xác minh phát âm.

### E. Câu hỏi phản biện

**12/42 có phải 12 WAV nhận đúng sau bỏ MFCC tĩnh?**

Không. Cặp đảo thứ tự nhưng nhãn thật còn có thể thua 50 mô hình khác. Xem projected_truth_rank trong CSV.

### F. Nguồn minh chứng

- [BT4/experiments/speaker_I_analysis/ANALYSIS.md](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/experiments/speaker_I_analysis/ANALYSIS.md)
- [BT4/experiments/speaker_I_analysis/top_k_metrics.json](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/experiments/speaker_I_analysis/top_k_metrics.json)
- [BT4/experiments/speaker_I_analysis/block_sensitivity.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/experiments/speaker_I_analysis/block_sensitivity.csv)

### G. Checklist tự kiểm tra

- [ ] Tôi giải thích được tham số, ký hiệu, kích thước và mũi tên.
- [ ] Tôi đọc được trục, đơn vị và nguồn thực nghiệm.
- [ ] Tôi phân biệt được quan sát với giả thuyết và trả lời được câu phản biện.

## 15 · Chốt mô hình và chuẩn bị Test tại lớp

### A. Thông tin slide

![Preview slide 15](previews/slide-15.png)

- Mục đích: S9_G1 · giảm 35,75% tham số · 52 HMM đã refit toàn Train.
- Thời lượng: 36 giây.

### B. Lời thuyết trình

Nhóm chốt chín state, một Gaussian, giới hạn 45 vòng. CV tăng nhẹ và số tham số giảm gần 36 phần trăm. Mock fold một tăng từ 175 lên 179 trên 208 WAV, còn kết quả speaker I giữ nguyên. Khi có thư mục Test, CLI nạp bundle đã khóa và xuất dự đoán, score, confusion cùng số tệp hợp lệ. Phần Test thật sẽ được điền sau khi nhận dữ liệu, nên điểm Mock chỉ minh họa kiểm thử end-to-end.

### C. Giải thích từng thành phần

Bảng so OOF, tham số, I và Mock. Giảm tương đối (57.460 − 36.920)/57.460 là 35,75%. Model chính thức refit toàn Train. Mock fold 1 thực hiện với người nói giữ ngoài fit và đi qua CLI.

### D. Phân tích và giới hạn

OOF tăng 0,29 điểm phần trăm, Mock thêm 4 WAV, I giữ nguyên. Các fold đã dùng chọn mô hình nên chưa có đánh giá Test độc lập mới.

### E. Câu hỏi phản biện

**Mock và Test khác gì?**

Mock là validation để kiểm tra nạp bundle, chấm và xuất báo cáo. Test thật chờ giảng viên.

### F. Nguồn minh chứng

- [BT4/experiments/selection/official.json](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/experiments/selection/official.json)
- [BT4/experiments/selection/mock_cli/test_metrics.json](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/experiments/selection/mock_cli/test_metrics.json)
- [BT4/QUICK_TEST.md](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/QUICK_TEST.md)

### G. Checklist tự kiểm tra

- [ ] Tôi giải thích được tham số, ký hiệu, kích thước và mũi tên.
- [ ] Tôi đọc được trục, đơn vị và nguồn thực nghiệm.
- [ ] Tôi phân biệt được quan sát với giả thuyết và trả lời được câu phản biện.

## 16 · Test chính thức · điền tại buổi thi

### A. Thông tin slide

![Preview slide 16](previews/slide-16.png)

- Mục đích: Chờ dữ liệu Test có nhãn từ giảng viên.
- Ngoài phần trình bày chính.

### B. Lời thuyết trình

Sau khi nhận dữ liệu, chạy lệnh trong hướng dẫn và điền số WAV phát hiện, số chấm hợp lệ, số đúng, accuracy và thời gian. Chèn confusion matrix do CLI tạo và ghi mẫu số của accuracy.

### C. Giải thích từng thành phần

Ô trống chờ số phát hiện, số chấm hợp lệ, số đúng, accuracy, thời gian và nhận xét. Khung phải đặt ma trận CLI. Accuracy cần mẫu số là WAV có nhãn hợp lệ và đã chấm.

### D. Phân tích và giới hạn

Giữ trắng cho đến khi có dữ liệu. Nếu thiếu nhãn hay lỗi đọc, mẫu số accuracy có thể nhỏ hơn tổng file.

### E. Câu hỏi phản biện

**Với WAV hỏng, báo cáo ra sao?**

Báo số phát hiện, đọc, chấm và có nhãn riêng, cùng danh sách lỗi; accuracy chỉ tính trên WAV chấm được có nhãn.

### F. Nguồn minh chứng

- [BT4/run.py](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/run.py)
- [BT4/src/evaluation.py](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/src/evaluation.py)
- [BT4/QUICK_TEST.md](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/QUICK_TEST.md)

### G. Checklist tự kiểm tra

- [ ] Tôi giải thích được tham số, ký hiệu, kích thước và mũi tên.
- [ ] Tôi đọc được trục, đơn vị và nguồn thực nghiệm.
- [ ] Tôi phân biệt được quan sát với giả thuyết và trả lời được câu phản biện.

## 17 · Phụ lục · Mel, DCT và đặc trưng động

### A. Thông tin slide

![Preview slide 17](previews/slide-17.png)

- Mục đích: Công thức dùng trong pipeline thực tế.
- Ngoài phần trình bày chính.

### B. Lời thuyết trình

Chỉ vào mỗi công thức để giải thích phép biến đổi từ power 257 bin sang 26 năng lượng Mel, log và DCT. Delta là hồi quy trên hai frame mỗi phía. Delta-Delta lặp phép tính trên Delta.

### C. Giải thích từng thành phần

X là FFT một phía; P là power chia 512. H có 26 × 257 trọng số Mel. L là log 10 của năng lượng với sàn 10⁻¹⁰. DCT-II trực chuẩn tạo hệ số c, giữ c0–c12. Delta dùng n=1,2, mẫu số 2(1²+2²)=10. Delta-Delta tính trên Delta. Ở biên, chỉ số được kẹp vào chính WAV.

### D. Phân tích và giới hạn

DCT là biến đổi tọa độ, cắt hệ số mới giảm chiều. Delta không làm đổi số frame và dùng thời gian xác định bởi hop.

### E. Câu hỏi phản biện

**Tại sao cần 10⁻¹⁰?**

Để log hữu hạn khi một dải có năng lượng bằng 0 hoặc rất thấp.

### F. Nguồn minh chứng

- [BT3/src/feature_extraction.py](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/src/feature_extraction.py)
- [BT4/src/feature_extraction.py](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/src/feature_extraction.py)
- [BT4/config.json](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/config.json)

### G. Checklist tự kiểm tra

- [ ] Tôi giải thích được tham số, ký hiệu, kích thước và mũi tên.
- [ ] Tôi đọc được trục, đơn vị và nguồn thực nghiệm.
- [ ] Tôi phân biệt được quan sát với giả thuyết và trả lời được câu phản biện.

## 18 · Phụ lục · Gaussian, EM, Forward và Viterbi

### A. Thông tin slide

![Preview slide 18](previews/slide-18.png)

- Mục đích: Cùng topology · ba câu hỏi khác nhau.
- Ngoài phần trình bày chính.

### B. Lời thuyết trình

Gaussian cung cấp mật độ phát xạ, EM học tham số, Forward tính điểm của cả mô hình, Viterbi lấy một đường tốt nhất. Với covariance đường chéo, ellipse song song trục trong hình chiếu hệ số gốc.

### C. Giải thích từng thành phần

bⱼ là mật độ state j, weights cộng thành một, μ và variance cùng 39 hệ số ở BT4. Diagonal khiến ellipse song song trục. αₜ(j) gộp đường tới state j, aᵢⱼ là chuyển tiếp. Viterbi thay tổng bằng max và lưu backpointer. Công thức tham số gồm 78SM mean/variance, S(M−1) mixture và S−1 transition trên mỗi từ.

### D. Phân tích và giới hạn

EM ước lượng trách nhiệm để cập nhật tham số. Forward tính điểm lớp, Viterbi cho một đường state. Mỗi công thức phục vụ một mục đích.

### E. Câu hỏi phản biện

**Tại sao chuyển state chỉ có S−1 tham số?**

State cuối hấp thụ. Các state còn lại có hai xác suất tổng bằng một, nên mỗi state một bậc tự do.

### F. Nguồn minh chứng

- [BT4/src/hmm_model.py](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/src/hmm_model.py)
- [BT4/src/recognition.py](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/src/recognition.py)

### G. Checklist tự kiểm tra

- [ ] Tôi giải thích được tham số, ký hiệu, kích thước và mũi tên.
- [ ] Tôi đọc được trục, đơn vị và nguồn thực nghiệm.
- [ ] Tôi phân biệt được quan sát với giả thuyết và trả lời được câu phản biện.

## 19 · Phụ lục · 54 tổ hợp BT3

### A. Thông tin slide

![Preview slide 19](previews/slide-19.png)

- Mục đích: OOF (%) · hai framing, mỗi framing 27 tổ hợp.
- Ngoài phần trình bày chính.

### B. Lời thuyết trình

Mỗi panel đặt số chiều theo hàng và state theo nhóm cột. Ba giá trị trong ô lần lượt là một, hai, ba Gaussian. Hai panel dùng cùng fold, theo hai framing.

### C. Giải thích từng thành phần

Hai panel là hai framing. Mỗi panel có ba dòng số chiều, ba cột số state và ba số theo thứ tự Gaussian 1–3 trong từng ô. Mỗi số là OOF %, mẫu số 140.

### D. Phân tích và giới hạn

Giữ cùng fold để so sánh, thay framing làm thay đổi cả frame size và hop. Mỗi panel khóa riêng bằng OOF.

### E. Câu hỏi phản biện

**Ô 26 chiều, 4 state panel phải, dòng trên cho gì?**

Một Gaussian/state, đạt 88,57% và là cấu hình khóa của 25/10 ms.

### F. Nguồn minh chứng

- [BT3/experiments/framing_comparison/baseline_10ms_2_5ms/results/hmm_grid.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/experiments/framing_comparison/baseline_10ms_2_5ms/results/hmm_grid.csv)
- [BT3/experiments/framing_comparison/proposed_25ms_10ms/results/hmm_grid.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/experiments/framing_comparison/proposed_25ms_10ms/results/hmm_grid.csv)

### G. Checklist tự kiểm tra

- [ ] Tôi giải thích được tham số, ký hiệu, kích thước và mũi tên.
- [ ] Tôi đọc được trục, đơn vị và nguồn thực nghiệm.
- [ ] Tôi phân biệt được quan sát với giả thuyết và trả lời được câu phản biện.

## 20 · Phụ lục · Điểm Forward trên một WAV thật

### A. Thông tin slide

![Preview slide 20](previews/slide-20.png)

- Mục đích: BT3 · 32MTP/a.wav · M26_S4_G1.
- Ngoài phần trình bày chính.

### B. Lời thuyết trình

Bảng giữ năm điểm trên cùng một WAV, nên có thể so sánh trực tiếp để chọn điểm lớn nhất. Dấu âm không có nghĩa mô hình sai. Đây là log-likelihood, chưa phải xác suất hậu nghiệm.

### C. Giải thích từng thành phần

Năm hàng là năm HMM chấm cùng 32MTP/a.wav bằng Forward. Mỗi tổng điểm được tính qua đúng các frame của một chuỗi. Hai thẻ bên phải lấy nhãn thật và argmax từ hàng CSV.

### D. Phân tích và giới hạn

Dấu âm vẫn so được thứ tự. Tổng điểm giữa WAV khác độ dài chịu ảnh hưởng số frame. Điểm không có hiệu chuẩn confidence.

### E. Câu hỏi phản biện

**Có thể đổi điểm âm thành xác suất tin cậy không?**

Không trực tiếp. Đây là log mật độ dưới mô hình, thiếu prior và calibration để dùng như xác suất hậu nghiệm.

### F. Nguồn minh chứng

- [BT3/experiments/framing_comparison/proposed_25ms_10ms/results/test_predictions.csv](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/experiments/framing_comparison/proposed_25ms_10ms/results/test_predictions.csv)
- [BT3/src/hmm_model.py](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT3/src/hmm_model.py)

### G. Checklist tự kiểm tra

- [ ] Tôi giải thích được tham số, ký hiệu, kích thước và mũi tên.
- [ ] Tôi đọc được trục, đơn vị và nguồn thực nghiệm.
- [ ] Tôi phân biệt được quan sát với giả thuyết và trả lời được câu phản biện.

## 21 · Phụ lục · Speaker I: đối chiếu và độ nhạy

### A. Thông tin slide

![Preview slide 21](previews/slide-21.png)

- Mục đích: Baseline S7_G2 · fold 2 · không refit khi bỏ block.
- Ngoài phần trình bày chính.

### B. Lời thuyết trình

Cùng nhãn U được đặt cạnh nhau để so waveform, STE, phổ và MFCC. Biểu đồ thứ hai xét 42 WAV baseline đoán sai, ở mỗi WAV chỉ so nhãn thật với nhãn thắng ban đầu. Điểm trên đường ngang 0 nghĩa là cặp đảo thứ tự.

### C. Giải thích từng thành phần

I51 và A51 cùng nhãn U. Waveform dùng chung thang, STE chuẩn hóa từng WAV, spectrogram chung dB và heatmap chung màu. Vạch xanh là vùng giữ. Mỗi điểm scatter phải là WAV sai, x là biên thật trừ top-1 gốc mỗi frame, y là biên sau khi bỏ block. Đường chéo là hiệu giữ nguyên, đường ngang 0 là đảo cặp.

### D. Phân tích và giới hạn

Phép chấm chẩn đoán dùng đúng model S7_G2 fit ngoài fold 2, không huấn luyện lại. Quan sát waveform không xác nhận mất âm hoặc gán nhãn sai.

### E. Câu hỏi phản biện

**Điểm vượt 0 nói lên gì?**

Nhãn thật vượt nhãn thắng cũ trong cặp. Một nhãn thứ ba vẫn có thể dẫn đầu.

### F. Nguồn minh chứng

- [BT4/experiments/speaker_I_analysis/figures/segments_VC051.svg](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/experiments/speaker_I_analysis/figures/segments_VC051.svg)
- [BT4/experiments/speaker_I_analysis/figures/block_sensitivity.svg](https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/BT4/experiments/speaker_I_analysis/figures/block_sensitivity.svg)

### G. Checklist tự kiểm tra

- [ ] Tôi giải thích được tham số, ký hiệu, kích thước và mũi tên.
- [ ] Tôi đọc được trục, đơn vị và nguồn thực nghiệm.
- [ ] Tôi phân biệt được quan sát với giả thuyết và trả lời được câu phản biện.
