# Hướng dẫn thuyết trình và bảo vệ BT3

Phần chính 8 slide, ngân sách 5 phút 03 giây. Hai slide phụ lục dùng khi phản biện. Thời lượng là dự kiến và bao gồm thao tác chỉ hình, chuyển slide.

## 01 – Nhận dạng nguyên âm độc lập người nói

![Slide 01](previews/slide-01.png)

[Trang 1 của PDF](BT3_PRESENTATION.pdf#page=1) · [Preview](previews/slide-01.png)

### Mục đích

Đặt bài toán và hai thay đổi của BT3. Slide tiếp theo mở hộp MFCC.

### Lời thuyết trình · 30 giây

Ở BT1, nhóm nhận dạng một WAV nguyên âm bằng cách lấy phổ FFT trung bình rồi so khoảng cách với năm centroid. Cách lấy trung bình bỏ thứ tự khung. BT3 giữ chuỗi MFCC và học một mô hình cho mỗi nguyên âm. Khi có WAV mới, nhóm chấm cùng chuỗi với năm mô hình rồi chọn điểm cao nhất. Sau đây em đi từ tín hiệu thật đến chuỗi đó.

### Giải thích từng thành phần

Đọc từ trên xuống. Dòng học phần đặt bối cảnh. Năm ký hiệu là năm nhãn dữ liệu. Hình là waveform PCM đã đổi sang biên độ số của WAV mẫu Train 01MDA/a.wav; ngang là thời gian, dọc là biên độ tương đối. Phần yên trước và sau nguyên âm giải thích tại sao cần phân đoạn. Hàng BT1 đọc từ trái qua phải: FFT hai phía trên từng khung, lấy trung bình theo thời gian thành một vector, rồi chọn khoảng cách Euclidean nhỏ nhất tới năm centroid. Hàng BT3 truyền một chuỗi có số hàng T khác nhau theo WAV tới năm HMM, sau đó giữ nhãn có Forward log-likelihood lớn nhất. Các mũi tên biểu diễn luồng dữ liệu; nếu bỏ bước trung bình ở BT1 thì phép Euclidean tới một centroid cố định cần một quy tắc biểu diễn mới.

### Phân tích thực nghiệm

Quan sát: Mô hình BT1 giảm mỗi WAV về một vector. Thuật toán: mọi phép hoán vị khung giữ nguyên trung bình. Giả thuyết: thứ tự có thể giúp phân biệt một số WAV. Giới hạn: so BT1 với BT3 thay đổi cả đặc trưng và mô hình, không cô lập riêng đóng góp của thứ tự.

### Câu hỏi phản biện trực tiếp

**Vì sao giữ chuỗi?**

**Trả lời nhanh.** Để mô hình có thể dùng thứ tự khung.

**Giải thích.** HMM có xác suất chuyển trạng thái giữa hai thời điểm; ví dụ cùng tập vector, đổi thứ tự có thể đổi likelihood mà không đổi mean.

**Độc lập người nói nghĩa là gì?**

**Trả lời nhanh.** Người ở validation hoặc Test tách khỏi Train tương ứng.

**Giải thích.** Điều đó đánh giá trên người ngoài phần học, với giới hạn vẫn thuộc corpus hiện tại.

### Nguồn minh chứng

[Pipeline BT1](https://github.com/locngodev6205/Speech_Processing_CK/blob/ngovanloc/BT1/vowel_fft.py) · [BT3 run.py](../run.py) · [Waveform](../outputs/00_baseline_bt1/01_waveform.png) · [Thống kê split](../results/dataset.json)

### Checklist tự kiểm tra

- [ ] Giải thích được năm nhãn và hai luồng từ WAV tới nhãn
- [ ] Nêu được Mean bỏ thông tin nào

## 02 – Từ khung tín hiệu đến chuỗi MFCC

![Slide 02](previews/slide-02.png)

[Trang 2 của PDF](BT3_PRESENTATION.pdf#page=2) · [Preview](previews/slide-02.png)

### Mục đích

Giải mã các khối trích đặc trưng. Chuỗi ở cuối trở thành đầu vào slide GMM-HMM.

### Lời thuyết trình · 43 giây

Em lấy một WAV Train phát âm a, có 21 khung trong vùng ổn định. Nhóm chia khung dài mười mili giây, dịch hai phẩy năm, rồi nhân Hamming. Sau FFT 512 điểm, ta lấy phổ công suất một phía. Hai mươi sáu bộ lọc Mel gom các bin theo dải. Sau log và DCT, mỗi khung còn 13 hệ số. Hình bên phải cho thấy các khung vẫn xếp theo thời gian, nên HMM nhận cả chuỗi này thay vì một vector trung bình.

### Giải thích từng thành phần

Từ trái qua phải, dòng đầu: WAV mono 16 kHz được bỏ DC; bộ phân đoạn năng lượng Hamming 30 ms/hop 10 ms giữ dải liên tiếp dài nhất qua T = mean(E)/2, lấy 1/3 giữa, chia mức RMS của phần giữ. Framing tạo T×160, Hamming nhân từng mẫu nhằm giảm ảnh hưởng biên khung. NFFT 512 đệm 0 rồi rFFT giữ các bin 0…256, nên 257 giá trị gồm DC và Nyquist; Power = |rFFT|²/512. Bank W có 26×257 trọng số Slaney, nhân theo chiều bin tạo T×26. Hàng hai tiếp nối đầu ra Mel ở ô đầu, rồi Log với ref=1 và sàn 10⁻¹⁰, DCT-II trực chuẩn theo chiều dải, lấy c0…c12; T là số khung. Bỏ log đổi độ nhạy theo mức phổ; bỏ DCT cần dùng biểu diễn Log-Mel và học lại mô hình. Ba hình dưới lần lượt vẽ công suất theo Hz, log theo chỉ số lọc, rồi heatmap theo chỉ số khung và chỉ số hệ số. Ba hình lấy từ 01MDA/a.wav. Hai hình đầu ở khung giữa (11), heatmap gồm toàn bộ chuỗi; màu heatmap chỉ mức hệ số theo thanh màu.

### Phân tích thực nghiệm

Quan sát: 21 khung cho 21 hàng MFCC. Thuật toán: lọc Mel gộp các bin, DCT đổi cơ sở. Giả thuyết: làm mượt chi tiết phổ có thể giảm ảnh hưởng cao độ. Giới hạn: hình minh họa một WAV, không đo mức phân biệt lớp.

### Câu hỏi phản biện trực tiếp

**512 điểm sao chỉ có 257 bin?**

**Trả lời nhanh.** Vì tín hiệu thực có phổ đối xứng liên hợp.

**Giải thích.** 512/2 + 1 gồm cả bin 0 và Nyquist.

**T và thời lượng khung khác nhau thế nào?**

**Trả lời nhanh.** T là số khung ở một WAV; 10 ms là độ dài từng khung, 2,5 ms là bước dịch.

**Giải thích.** Hamming cùng 160 trọng số ở mọi khung.

### Nguồn minh chứng

[preprocessing.py · segment, frame_gain](../src/preprocessing.py) · [feature_extraction.py · mel_bank, mfcc](../src/feature_extraction.py) · [config](../config.json) · [Hình biến đổi](../outputs/01_fft_to_mfcc)

### Checklist tự kiểm tra

- [ ] Chỉ được kích thước từng bước
- [ ] Giải thích vì sao 257 bin và 13 hệ số

## 03 – Năm mô hình GMM-HMM cho năm nguyên âm

![Slide 03](previews/slide-03.png)

[Trang 3 của PDF](BT3_PRESENTATION.pdf#page=3) · [Preview](previews/slide-03.png)

### Mục đích

Đặt vai trò xác suất chuyển và phân bố phát xạ trước khi trình bày quá trình học.

### Lời thuyết trình · 42 giây

Mỗi nguyên âm có một HMM riêng. Hình bên trái là mô hình a đã học. Ta bắt đầu ở S1, rồi ở lại hoặc chuyển sang trạng thái kế tiếp. Mỗi trạng thái có một Gaussian mô tả các vector MFCC mà nó thường phát ra. Bên phải là hình chiếu lên hai hệ số. Vì dùng covariance đường chéo, ellipse thẳng theo hai trục. Phương án này giảm số tham số cần học trên bộ Train nhỏ. Slide sau cho thấy các tâm và phương sai thay đổi ra sao.

### Giải thích từng thành phần

Hình trái có bốn nút S1…S4 mang màu nhất quán. Số trên nút là A[j,j], số cạnh nối là A[j,j+1], làm tròn 3 chữ số: 0,936/0,064; 0,958/0,042; 0,960/0,040; S4 giữ 1,000. Mỗi hàng A cộng thành 1; startprob cố định tại S1. Mũi tên là chuyển trạng thái giữa hai khung theo topology left-to-right. Emission là mật độ b_j(x_t) của vector 13 chiều. Một Gaussian/state trong D tương ứng trọng số hỗn hợp 1; kiến trúc vẫn hỗ trợ nhiều Gaussian. Hình phải vẽ frame /a/ Train theo c1/c2, màu state từ Viterbi tính trên đủ 13 chiều. Dấu cộng là chiếu mean. Ellipse có bán trục 2√var(c1), 2√var(c2); không phải vùng quyết định. Diagonal có 13 mean và 13 variance; full thêm các cặp covariance, 13 mean + 91 covariance = 104. D có 5×4×26 = 520 tham số Gaussian và 15 xác suất chuyển tự do, tổng 535.

### Phân tích thực nghiệm

Quan sát: các tâm và ellipse khác nhau. Thuật toán: mỗi state có Gaussian riêng và ràng buộc chuyển. Giả thuyết: diagonal giúp mô hình ổn định với mẫu hạn chế. Giới hạn: chưa đối chứng full và chưa có nhãn ngữ âm cho các state.

### Câu hỏi phản biện trực tiếp

**Tại sao bốn Gaussian?**

**Trả lời nhanh.** Có bốn state và mỗi state có một Gaussian.

**Giải thích.** HMM quyết định trật tự chuyển; Gaussian mô tả phân bố vector tại state.

**Tại sao ellipse không nghiêng?**

**Trả lời nhanh.** Hai chiều đang vẽ có covariance ngoài chéo bằng 0 theo mô hình diagonal; bán trục phụ thuộc từng độ lệch chuẩn.

**Giải thích.** Đối chiếu mã và bảng bên dưới để xác định giá trị cụ thể.

### Nguồn minh chứng

[Mô hình D](../models/D.npz) · [hmm_model.py · fit_one](../src/hmm_model.py) · [Gaussian /a/](../outputs/10_vowel_distributions/02_viterbi_states_a.svg)

### Checklist tự kiểm tra

- [ ] Đọc được các số trên cạnh
- [ ] Tính được 26, 104 và 535 tham số

## 04 – Gaussian thay đổi qua các vòng EM

![Slide 04](previews/slide-04.png)

[Trang 4 của PDF](BT3_PRESENTATION.pdf#page=4) · [Preview](previews/slide-04.png)

### Mục đích

Giải thích HMM vừa xem được học ra sao và đọc được cả trường hợp dừng do giảm.

### Lời thuyết trình · 43 giây

Hàng trên giữ nguyên điểm Train của a, chỉ thay tham số Gaussian từ khởi tạo đến bước cuối. Qua những bước đầu, tâm và độ rộng ellipse thay đổi rõ hơn. Đường dưới biểu diễn log-likelihood của cả tập Train cho mô hình a. Mỗi vòng, EM tính mức phù hợp của trạng thái, rồi cập nhật tham số. Hai nguyên âm i và u có một bước cuối giảm rất nhẹ theo monitor. Vì phần mềm cũng có thể dừng khi điểm giảm, nhóm giữ nguyên trạng thái chẩn đoán đó.

### Giải thích từng thành phần

Mỗi panel trên dùng cùng điểm /a/, cùng hai trục c1/c2 và màu S1…S4; các mốc sau 0, 1, 2, 5, 10 lần cập nhật. Dấu cộng là mean, ellipse là bán trục 2σ. Đường dưới là tổng log-likelihood Train qua các lần monitor class /a/; x là số vòng monitor, y là log-likelihood, điểm hiện tại đo trước M-step cùng vòng. Vòng monitor 1 dùng tham số khởi tạo. E-step tính kỳ vọng state/chuyển trạng thái từ Forward–Backward, M-step cập nhật mean, variance, chuyển trạng thái có prior. Chênh lệch monitor cuối /i/ −1,3508×10⁻⁵ và /u/ −0,00209534 vượt ngưỡng đánh dấu decrease 10⁻⁵. 0,05 là ngưỡng cải thiện tổng trên Train và 45 là giới hạn vòng. Log-likelihood sau cập nhật cuối đo riêng và nằm trong CSV/JSON nghiên cứu. Lịch sử tái lập khớp tham số và monitor gốc. Các quỹ đạo và RMS đổi tham số riêng được giữ trong outputs.

### Phân tích thực nghiệm

Quan sát: đường /a/ phẳng dần và /i/, /u/ có bước monitor giảm. Thuật toán: khởi tạo xa nghiệm ổn định có thể cho cập nhật lớn hơn; prior làm mục tiêu cập nhật khác log-likelihood thô. Giả thuyết: prior góp phần vào giảm nhẹ. Giới hạn: chưa tách nguyên nhân chính xác hay chứng minh tối ưu toàn cục.

### Câu hỏi phản biện trực tiếp

**Dừng có phải hội tụ không?**

**Trả lời nhanh.** Chưa chắc.

**Giải thích.** Cải thiện giảm cũng thỏa điều kiện dừng; hai ca có nhãn decrease.

**Vì sao có hai cách đánh số mốc?**

**Trả lời nhanh.** Panel hình đếm số cập nhật đã áp dụng, monitor đếm vòng bắt đầu từ 1 và lấy điểm trước cập nhật của vòng đó.

**Giải thích.** Đối chiếu mã và bảng bên dưới để xác định giá trị cụ thể.

### Nguồn minh chứng

[Monitor gốc](../results/final_em.json) · [Đối chiếu tái lập](../outputs/09_gmm_convergence/replay_verification.json) · [Dữ liệu và hình EM](../outputs/09_gmm_convergence/README.md)

### Checklist tự kiểm tra

- [ ] Nói rõ pre-M-step
- [ ] Đọc được hai mức giảm và tiêu chí dừng

## 05 – Phân bố nguyên âm trên hai chiều MFCC

![Slide 05](previews/slide-05.png)

[Trang 5 của PDF](BT3_PRESENTATION.pdf#page=5) · [Preview](previews/slide-05.png)

### Mục đích

Kết nối Gaussian với mức chồng lấn giữa các nguyên âm. Dẫn sang cách HMM chấm cả chuỗi.

### Lời thuyết trình · 33 giây

Mỗi điểm ở đây là một frame Train. Năm màu là năm nguyên âm, còn trục ngang và dọc là c1 và c2 gốc. Theo phép đếm trên lưới, a và e chồng lấn nhiều nhất. Nhưng cặp i và u có chồng lấn thấp hơn mà Test vẫn có hai file i bị nhận thành u. Vì vậy hình này giúp đọc phân bố, còn quyết định cần xem toàn bộ 13 chiều và thứ tự khung.

### Giải thích từng thành phần

Hình trái lấy 4.602 frame thuộc 140 WAV, 28 người Train; mỗi điểm là một cặp hệ số c1/c2 có cùng nguồn từ một khung. Không qua PCA. Màu xanh dương /a/, cam /e/, xanh lá /i/, tím /o/, đỏ /u/. Chỉ số overlap là tổng min của hai histogram lớp đã chuẩn hóa trên cùng 20×20 ô. 0,476 cho /a,e/ là lớn nhất trong 10 cặp; 0,108 cho /i,u/. Không đọc chúng như tỷ lệ nhận dạng sai. Hai ô phải đặt cạnh Test của D: chỉ số trên Train là mô tả marginal 2D, số 2 là đếm WAV Test. Hình state và ellipse xuất hiện ở slide 3; biểu đồ này chỉ hiển thị điểm frame.

### Phân tích thực nghiệm

Quan sát: /a/–/e/ chồng lấn hơn /i/–/u/. Thuật toán: Forward dùng mật độ đa chiều và chuyển state. Giả thuyết: các dải MFCC khác hoặc thứ tự ảnh hưởng tới ca /i/→/u/. Giới hạn: phép chiếu và overlap không quy nguyên nhân cho một WAV.

### Câu hỏi phản biện trực tiếp

**Hai trục c1/c2 lấy ở đâu?**

**Trả lời nhanh.** Hai hệ số DCT trên véc-tơ log-Mel của cùng khung; giữ nguyên trục gốc.

**Giải thích.** Đối chiếu mã và bảng bên dưới để xác định giá trị cụ thể.

**Có xem Test để chọn trục không?**

**Trả lời nhanh.** Không.

**Giải thích.** c1/c2 chọn trước theo yêu cầu trực quan hóa. Hình và histogram chỉ dùng Train.

### Nguồn minh chứng

[Frame CSV](../outputs/10_vowel_distributions/train_frames.csv) · [Overlap](../outputs/10_vowel_distributions/overlap.csv) · [Confusion D](../results/confusion.csv)

### Checklist tự kiểm tra

- [ ] Phân biệt frame Train và WAV Test
- [ ] Đọc được giới hạn của độ chồng lấn

## 06 – Forward chọn mô hình có điểm cao nhất

![Slide 06](previews/slide-06.png)

[Trang 6 của PDF](BT3_PRESENTATION.pdf#page=6) · [Preview](previews/slide-06.png)

### Mục đích

Dùng một dự đoán thật để giải thích cách chọn nhãn. Sau đó chỉ ra cách đã chọn cấu hình cho mô hình đó.

### Lời thuyết trình · 37 giây

Với WAV ngoài Train này, nhóm tạo một chuỗi MFCC rồi chấm bằng cả năm mô hình D. Forward cộng các đường trạng thái khả dĩ để ra một log-likelihood cho mỗi nguyên âm. Điểm của a lớn nhất nên dự đoán là a. Các điểm đều âm, vậy ta chọn số gần không nhất trong bảng này. Viterbi dùng được để vẽ state theo từng khung, còn luật chọn nhãn ở đây dựa trên Forward.

### Giải thích từng thành phần

Tiêu đề phụ xác định WAV Test 32MTP/a.wav và nhãn thật lấy từ tên. Hàng a,e,i,o,u là điểm tổng qua toàn chuỗi dưới 5 mô hình D, không phải phần trăm. Giá trị lưu lần lượt −1603,137; −1839,157; −2321,047; −1706,470; −2380,215; slide làm tròn hai chữ số. HMM /a/ có điểm cao hơn đối thủ gần nhất /o/ khoảng 103,33 đơn vị log. Cùng WAV và cùng T mới là phép so trong bảng. Hộp chuỗi mô tả cùng input T×13; Forward khởi từ distribution ban đầu, nhân emission và xác suất chuyển rồi cộng các đường; làm trong miền log để tránh underflow. Viterbi lấy max và truy vết, tạo chuỗi state dài T làm đầu vào trực quan ở slide 3.

### Phân tích thực nghiệm

Quan sát: dự đoán đúng ở WAV minh họa. Thuật toán: argmax chọn điểm tương đối giữa các mô hình. Giả thuyết: khoảng cách hai điểm có thể hữu ích cho độ tự tin khi hiệu chỉnh. Giới hạn: một WAV và điểm thô chưa chứng minh hiệu chỉnh xác suất hay tính chính xác tổng thể.

### Câu hỏi phản biện trực tiếp

**Tại sao kết quả âm?**

**Trả lời nhanh.** Đây là log-likelihood tổng của một chuỗi theo mật độ liên tục.

**Giải thích.** Dấu âm hợp lệ và không làm đổi quy tắc argmax.

**Viterbi có quyết định nhãn không?**

**Trả lời nhanh.** Không trong mã BT3.

**Giải thích.** Hàm score của HMM là Forward, decode Viterbi được gọi để xem state.

### Nguồn minh chứng

[Điểm từng WAV](../results/test_predictions.csv) · [score](../src/hmm_model.py) · [final](../src/evaluation.py) · [Giải mã minh họa](../scripts/lecturer_visuals.py)

### Checklist tự kiểm tra

- [ ] Nói được vì sao −1603 thắng −1706
- [ ] Phân biệt score và decode

## 07 – Khóa cấu hình bằng CV theo người nói

![Slide 07](previews/slide-07.png)

[Trang 7 của PDF](BT3_PRESENTATION.pdf#page=7) · [Preview](previews/slide-07.png)

### Mục đích

Chỉ rõ giao thức và bằng chứng lựa chọn. Slide tiếp theo báo cáo Test sau khi khóa.

### Lời thuyết trình · 43 giây

Nhóm dùng bảy fold theo người nói trên 140 WAV Train. Mỗi lượt giữ bốn người để validation. Ba hình tương ứng ba kích thước đặc trưng. Mỗi ô là một cặp số trạng thái và số Gaussian, tổng cộng 27 tổ hợp. D đạt 89,29 phần trăm và có ít tham số nhất trong nhóm đồng điểm. Nhóm khóa cấu hình đó, học lại trên toàn bộ Train, rồi mới báo cáo Test trên 70 WAV. Như vậy kết quả Test của C1 và D có thể khác thứ tự trên CV.

### Giải thích từng thành phần

Nhãn các panel lần lượt 13/26/39 chiều (tĩnh, thêm Delta, thêm cả Delta-Delta), trục ngang Gaussian mỗi state, trục dọc số trạng thái. Màu biểu thị accuracy trung bình qua bảy validation fold. Viền đánh dấu D 13/4/1. Mỗi fold có 20 WAV và 4 người validation, Train của fold 24 người và 120 WAV. Không có mã speaker trùng hai tập trong một fold. Thứ hạng là CV trung bình, rồi số tham số ít hơn, số lượt hội tụ lớn hơn, độ lệch chuẩn nhỏ hơn. Mô hình cuối được học lại trên 28 người, Test 14 người khác. Mũi tên dưới chỉ thứ tự ra quyết định. Giá trị 89,29% là 125/140 đúng ngoài fold; SD giữa fold khoảng 3,19 điểm %. Ảnh dùng chung thang màu giữa ba panel.

### Phân tích thực nghiệm

Quan sát: D đồng hạng cao nhất trên CV của lưới, thắng qua tie-break số tham số. Thuật toán: gom theo speaker ngăn đánh giá trên một người đã có trong phần học của fold. Giả thuyết: một cấu hình ổn định trên nhiều seed có thể được ưu tiên nếu mở rộng. Giới hạn: CV của D đồng thời là CV chọn tham số, có thể lạc quan.

### Câu hỏi phản biện trực tiếp

**Vì sao không dùng 39 chiều?**

**Trả lời nhanh.** Lưới lựa chọn bằng CV.

**Giải thích.** D giữ 13 chiều và là cấu hình đơn giản nhất trong nhóm đồng điểm dẫn đầu.

**Tại sao D không phải cấu hình có Test cao nhất?**

**Trả lời nhanh.** Mô hình được khóa trước khi chấm Test.

**Giải thích.** Chọn lại theo bảng Test sẽ dùng Test làm validation.

### Nguồn minh chứng

[Fold](../results/folds.csv) · [27 tổ hợp](../results/hmm_grid.csv) · [Khoá D](../results/locked.json) · [Hình lưới](../outputs/05_hmm_hyperparameter_tuning/02_grid_heatmap.png) · [selection](../src/evaluation.py)

### Checklist tự kiểm tra

- [ ] Đọc đúng trục heatmap và ô D
- [ ] Nhớ 28 người Train, 14 người Test, 7 fold

## 08 – Kết quả Test và đánh đổi

![Slide 08](previews/slide-08.png)

[Trang 8 của PDF](BT3_PRESENTATION.pdf#page=8) · [Preview](previews/slide-08.png)

### Mục đích

Chốt kết quả nhận dạng và giới hạn. Phụ lục dành cho phản biện.

### Lời thuyết trình · 32 giây

Trên Test, FFT trung bình đúng 64 WAV, MFCC trung bình đúng 62, còn C1 dùng HMM đúng 65. D đã khóa đúng 63. Thêm đặc trưng động không cải thiện nhất quán. Ma trận bên phải cho thấy hai lỗi nổi bật là e sang a và i sang u. HMM mô hình hóa chuỗi nhưng chấm chậm hơn centroid. Với bộ Test đã dùng ở BT1, đây là kết quả đối chứng của bộ dữ liệu này.

### Giải thích từng thành phần

Bảng trái ghi accuracy CV chung 7 fold, accuracy Test, số đúng trên 70. A là FFT 512 Mean, B là MFCC 13 Mean; cả hai dùng Euclidean. C1–C3 cố định 3 state/1 Gaussian và lần lượt 13/26/39 chiều. Cột CV của FFT ở đây là quy trình 7 fold BT3, khác 91,43% LOSO lịch sử. D là 13/4/1. Bảng phải hàng là thật và cột là đoán, mỗi hàng tổng 14; đường chéo tổng 63. Hai lỗi lớn nhất /e/→/a/ và /i/→/u/ đều 2. 535 là tham số tự do của 5 HMM D, so với 400 C1, 790 C2, 1.180 C3. FFT Mean lưu 5×512 giá trị, MFCC Mean 5×13; số chiều và số tham số đo các khía cạnh khác nhau. Từ summary.csv, score cho 70 WAV đã trích đặc trưng đo khoảng 0,22 ms với FFT Mean, 98,69 ms với C1, 129,75 ms với D. Thời gian là một benchmark trong điều kiện đã ghi, chưa phải cam kết tốc độ trên máy khác.

### Phân tích thực nghiệm

Quan sát: đổi FFT→MFCC Mean giảm 2 WAV đúng; đổi MFCC Mean→C1 tăng 3; Delta không có lợi nhất quán. Thuật toán: đổi biểu diễn, độ phức tạp và rule chấm có thể đổi biên phân lớp. Giả thuyết: vùng giữa ổn định làm Delta ít hữu ích. Giới hạn: bộ Test đã sử dụng, mẫu nhỏ, không khẳng định phương pháp nào luôn tốt hơn.

### Câu hỏi phản biện trực tiếp

**Kết quả tốt nhất là 65 hay 63?**

**Trả lời nhanh.** 65 là C1 cao nhất khi đối chiếu Test; 63 là hiệu năng của D được chọn chính thức từ CV.

**Giải thích.** Đối chiếu mã và bảng bên dưới để xác định giá trị cụ thể.

**Ma trận đọc thế nào?**

**Trả lời nhanh.** Ô hàng i cột u bằng 2 nghĩa là 2 mẫu nhãn i bị đoán u.

**Giải thích.** Tổng đúng là tổng đường chéo.

### Nguồn minh chứng

[Summary](../results/summary.csv) · [Confusion](../results/confusion.csv) · [Accuracy từng lớp](../results/accuracy_by_class.csv) · [Chi tiết giới hạn](../REPORT.md)

### Checklist tự kiểm tra

- [ ] Đọc được ba cột so sánh và ma trận
- [ ] Giải thích được đánh đổi về thời gian, chiều và tham số

## 09 – Phụ lục · Lọc Mel và DCT

![Slide 09](previews/slide-09.png)

[Trang 9 của PDF](BT3_PRESENTATION.pdf#page=9) · [Preview](previews/slide-09.png)

### Mục đích

Dùng khi giảng viên hỏi sâu slide 2. Nối khâu gom tần số với giảm chiều cepstrum.

### Lời thuyết trình · khi được hỏi

Hình trái cho thấy mỗi lọc đọc một nhóm bin có trọng số. Sau log, DCT thay hệ trục và nhóm giữ 13 hệ số đầu. Bảng đối chứng trên Train cho thấy nén tốt không tự động nâng accuracy HMM.

### Giải thích từng thành phần

Ngang là tần số Hz, dọc là trọng số của 26 tam giác Slaney. Nhiều màu giúp tách lọc kề nhau; màu không mã hóa nguyên âm. Phổ power nhân bank tạo 26 giá trị cho một khung; log siết dải động rồi DCT-II nén biến thiên chậm theo chỉ số Mel. c0 tỷ lệ với mức log-Mel trung bình, những k lớn dao động nhanh hơn. Giữ 13 hệ số vẫn dùng cả 26 dải trước khi cắt. Dòng cuối là CV tách người nói cùng HMM 3 state/1 Gaussian trên Train, lần lượt 129, 127, 124 trên 140; đây là đối chứng DCT, không phải D ở slide 8.

### Phân tích thực nghiệm

Quan sát: Log-Mel trực tiếp đạt CV cao nhất ở đối chứng riêng. Thuật toán: truncation làm mất các thành phần DCT cuối. Giả thuyết: một số thành phần bỏ đi hỗ trợ phân biệt. Giới hạn: chưa kiểm chứng nhánh Log-Mel trên Test độc lập.

### Câu hỏi phản biện trực tiếp

**DCT có phải cắt 13 dải cao không?**

**Trả lời nhanh.** Không.

**Giải thích.** Mỗi hệ số là tích vô hướng với toàn bộ đường log-Mel.

**Giảm tương quan có chắc tăng accuracy?**

**Trả lời nhanh.** Không.

**Giải thích.** Đối chứng ở đây cho phát hiện ngược về thứ hạng CV.

### Nguồn minh chứng

[DCT Study](../DCT_Study/README.md) · [Số liệu HMM](../DCT_Study/results/hmm_comparison.csv) · [Hình bank](../outputs/01_fft_to_mfcc/04_mel_filter_bank.png)

### Checklist tự kiểm tra

- [ ] Giải thích khác nhau giữa lọc Mel và DCT
- [ ] Phân biệt CV đối chứng và Test chính

## 10 – Phụ lục · Forward và Viterbi

![Slide 10](previews/slide-10.png)

[Trang 10 của PDF](BT3_PRESENTATION.pdf#page=10) · [Preview](previews/slide-10.png)

### Mục đích

Dùng khi giảng viên hỏi ký hiệu hoặc thuật toán ở slide 6.

### Lời thuyết trình · khi được hỏi

Hai công thức chỉ khác phép gộp đường đi. Forward cộng các đường; Viterbi lấy đường có điểm cao nhất và truy vết state.

### Giải thích từng thành phần

Mỗi khung t có x_t là vector 13 chiều. i là state trước, j là state hiện tại, a_ij là một phần tử của A kích thước 4×4. b_j(x_t) là mật độ phát xạ của vector tại state j. α_t(j) cộng các đường đi kết thúc ở j, δ_t(j) là điểm của đường lớn nhất kết thúc ở j. Cả hai ở t=1 khởi bằng π_j b_j(x_1). Khi t=T, Forward cộng α_T(j) rồi lấy log; Viterbi chọn j đạt max δ_T(j), truy ngược argmax đã lưu cho từng khung. Trên slide dùng dạng miền xác suất để đọc dễ; code dùng log, phép tổng tương ứng log-sum-exp. Hộp trái dùng cho argmax giữa năm HMM. Hộp phải dùng cho gán state của một HMM.

### Phân tích thực nghiệm

Quan sát: hình ellipse dựa trên Viterbi của từng WAV. Thuật toán: max-path và tổng-path có thể cho thứ hạng khác nhau nếu thay luật chấm. Giả thuyết: có thể nghiên cứu một luật khác bằng đối chứng Train. Giới hạn: dự án hiện tại chỉ báo cáo Forward cho phân lớp.

### Câu hỏi phản biện trực tiếp

**Một ví dụ về tổng và max?**

**Trả lời nhanh.** Minh họa toán: hai đường có điểm 0,12 và 0,08.

**Giải thích.** Tổng là 0,20; max giữ 0,12 và truy lại đường đó.

**Tại sao cần log-sum-exp?**

**Trả lời nhanh.** Tích qua nhiều khung dễ rất nhỏ; log-sum-exp bảo toàn phép cộng trong biểu diễn log ổn định.

**Giải thích.** Đối chiếu mã và bảng bên dưới để xác định giá trị cụ thể.

### Nguồn minh chứng

[score](../src/hmm_model.py) · [Viterbi trên Train](../scripts/lecturer_visuals.py) · [Điểm Test](../results/test_predictions.csv)

### Checklist tự kiểm tra

- [ ] Giải thích được α, δ, b và A
- [ ] Viết được công thức ở t=1 và khung cuối
