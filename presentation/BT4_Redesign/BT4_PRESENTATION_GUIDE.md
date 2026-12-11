# Hướng dẫn trình bày BT4

Thời gian nội dung chính 310 giây. Các ghi chú dưới đây dùng để chuẩn bị bảo vệ.

## 08 · 52 từ, 20 người nói và 5 fold độc lập

![Trang 8](previews/slide-08.png)

**Mục đích** 20 × 52 = 1.040 WAV · 46.355 frame sau phân đoạn.

**Giải thích và thông điệp** Vào bài bằng một WAV thật. Mỗi fold giữ bốn người khác hẳn 16 người dùng fit. Tử số gộp từ dự đoán ngoài fold.

**Câu hỏi phản biện** Vì sao giữ nguyên speaker trong fold?

**Mã triển khai** [dataset.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/dataset.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [presentation_assets/ASSET_INDEX.md](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/ASSET_INDEX.md)

**Chuyển ý** Tiếp theo là “Giữ toàn bộ diễn biến phát âm của từ”.

## 09 · Giữ toàn bộ diễn biến phát âm của từ

![Trang 9](previews/slide-09.png)

**Mục đích** O37 · “Bài” · giữ đoạn liên tục giữa hai biên hoạt động.

**Giải thích và thông điệp** Chỉ hai đường ngưỡng riêng. Phần xanh là vùng giữ có đệm, tín hiệu cuối được chuẩn hóa theo RMS của chính vùng giữ.

**Câu hỏi phản biện** Hai ngưỡng khác nhau ở đâu?

**Mã triển khai** [preprocessing.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/preprocessing.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [presentation_assets/02_preprocessing/edges.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/02_preprocessing/edges.png)

**Chuyển ý** Tiếp theo là “Biến đổi tín hiệu thành chuỗi T × 39”.

## 10 · Biến đổi tín hiệu thành chuỗi T × 39

![Trang 10](previews/slide-10.png)

**Mục đích** A07 · “Kế” · T = 48 · 16 kHz · hop 160 mẫu.

**Giải thích và thông điệp** Theo dõi chiều dữ liệu qua cả hai hàng. T luôn là số frame. Ghép ba block 13 chiều theo cột và giữ đúng thứ tự thời gian.

**Câu hỏi phản biện** Tại sao 257 bin?

**Mã triển khai** [feature_extraction.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/feature_extraction.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [presentation_assets/03_mfcc/combined.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/03_mfcc/combined.png)

**Chuyển ý** Tiếp theo là “Khởi tạo 9 pha ẩn từ chuỗi MFCC”.

## 11 · Khởi tạo 9 pha ẩn từ chuỗi MFCC

![Trang 11](previews/slide-11.png)

**Mục đích** VC007 · “Kế” · 20 WAV khi refit, 16 WAV mỗi fold fit.

**Giải thích và thông điệp** Mỗi WAV chia chín đoạn liên tiếp bằng array_split. Gom cùng số pha từ nhiều speaker vào pool. Pha khởi tạo, posterior và Viterbi là ba đối tượng khác nhau.

**Câu hỏi phản biện** Pha khởi tạo khác đường Viterbi thế nào?

**Mã triển khai** [hmm_model.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/hmm_model.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [presentation_assets/04_initialization/phase_split.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/04_initialization/phase_split.png)

**Chuyển ý** Tiếp theo là “EM học lại Gaussian và xác suất chuyển”.

## 12 · EM học lại Gaussian và xác suất chuyển

![Trang 12](previews/slide-12.png)

**Mục đích** VC007 · snapshot vòng 0, 11, 21 · cùng miền c1–c2.

**Giải thích và thông điệp** Chỉ vào thay đổi ellipse. E-step dùng forward–backward để ước lượng trách nhiệm mềm. M-step cập nhật transition, mean và variance có prior. Monitor dùng tolerance và trần vòng.

**Câu hỏi phản biện** Tại sao ellipse đổi sau M-step?

**Mã triển khai** [hmm_model.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/hmm_model.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [presentation_assets/07_convergence/snapshots.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/07_convergence/snapshots.png)
- [presentation_assets/07_convergence/likelihood.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/07_convergence/likelihood.png)

**Chuyển ý** Tiếp theo là “52 HMM chấm cùng một chuỗi quan sát”.

## 13 · 52 HMM chấm cùng một chuỗi quan sát

![Trang 13](previews/slide-13.png)

**Mục đích** E01 · “Chủ” · 47 × 39 · Mock fold 1, speaker E vắng mặt khi fit.

**Giải thích và thông điệp** Forward cộng xác suất các đường; Viterbi truy đường tốt nhất để giải thích. Đọc top ba trên cùng WAV và nhấn mạnh argmax dùng Forward.

**Câu hỏi phản biện** Vì sao argmax dùng Forward?

**Mã triển khai** [recognition.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/recognition.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [presentation_assets/08_forward/trellis_E01.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/08_forward/trellis_E01.png)
- [presentation_assets/09_viterbi/E01.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/09_viterbi/E01.png)

**Chuyển ý** Tiếp theo là “9 state đồng hạng cao nhất, ít tham số hơn”.

## 14 · 9 state đồng hạng cao nhất, ít tham số hơn

![Trang 14](previews/slide-14.png)

**Mục đích** 24 cấu hình · 3–10 state × 1–3 Gaussian/state · cùng 5 fold.

**Giải thích và thông điệp** Hai cấu hình cùng đúng 867 WAV. Khóa cấu hình ít tham số hơn, sau đó xem giới hạn EM cho thấy chênh một WAV.

**Câu hỏi phản biện** Tại sao 9 state thắng khi đồng điểm?

**Mã triển khai** [training.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/training.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [presentation_assets/ASSET_INDEX.md](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/ASSET_INDEX.md)

**Chuyển ý** Tiếp theo là “867/1.040 WAV được nhận dạng đúng ngoài fold”.

## 15 · 867/1.040 WAV được nhận dạng đúng ngoài fold

![Trang 15](previews/slide-15.png)

**Mục đích** S9_G1 · 83,37% · 20 speaker, mỗi người 52 WAV.

**Giải thích và thông điệp** Đọc accuracy theo speaker rồi chỉ vào các ô nhầm lớn, mỗi ô là số WAV. Speaker I thấp nhất; kết quả cho thấy hiệu năng không đồng đều.

**Câu hỏi phản biện** Mẫu số mỗi cột speaker là bao nhiêu?

**Mã triển khai** [evaluation.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/evaluation.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [presentation_assets/13_speaker_I/accuracy.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/13_speaker_I/accuracy.png)
- [experiments/selection/current/outputs/07_validation/confusion_focus.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/experiments/selection/current/outputs/07_validation/confusion_focus.png)

**Chuyển ý** Tiếp theo là “Speaker I: khác biệt âm học và lỗi tập trung”.

## 16 · Speaker I: khác biệt âm học và lỗi tập trung

![Trang 16](previews/slide-16.png)

**Mục đích** S9_G1: 10/52 · chẩn đoán Top-K và bỏ block dùng baseline S7_G2 fold 2.

**Giải thích và thông điệp** Trọng tâm phổ thấp hơn và hạng nhãn thật thay đổi. Khi bỏ từng block chỉ đếm đảo thứ tự nhãn thật và top-1 cũ. Chưa xác định nguyên nhân.

**Câu hỏi phản biện** 12 cặp đảo có phải 12 WAV đúng?

**Mã triển khai** [recognition.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/recognition.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [presentation_assets/13_speaker_I/spectral_centroid_hz.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/13_speaker_I/spectral_centroid_hz.png)
- [presentation_assets/13_speaker_I/top_k.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/13_speaker_I/top_k.png)

**Chuyển ý** Tiếp theo là “Chốt S9_G1: giảm tham số, CV tăng nhẹ”.

## 17 · Chốt S9_G1: giảm tham số, CV tăng nhẹ

![Trang 17](previews/slide-17.png)

**Mục đích** 52 HMM đã refit toàn Train · Test chính thức chờ dữ liệu giảng viên.

**Giải thích và thông điệp** Mô hình mới giảm 35,75 phần trăm tham số và tăng ba WAV đúng OOF. Speaker I không đổi. Mock phục vụ diễn tập CLI trước khi có dữ liệu thi.

**Câu hỏi phản biện** Mock và Test chính thức khác gì?

**Mã triển khai** [recognition.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/recognition.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [presentation_assets/ASSET_INDEX.md](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/ASSET_INDEX.md)

## 18 · Test chính thức · điền tại buổi thi

![Trang 18](previews/slide-18.png)

**Mục đích** Chờ WAV và nhãn từ giảng viên.

**Giải thích và thông điệp** Điền số phát hiện, đọc được, chấm được và có nhãn. Mẫu số accuracy là số WAV chấm được có nhãn hợp lệ.

**Câu hỏi phản biện** Với WAV lỗi, mẫu số Accuracy là gì?

**Mã triển khai** [evaluation.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/evaluation.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [presentation_assets/ASSET_INDEX.md](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/ASSET_INDEX.md)

## 23 · STE và đệm biên

![Trang 23](previews/slide-23.png)

**Mục đích** O37 · hai ngưỡng, hai vai trò.

**Giải thích và thông điệp** Vạch đứt đứng là biên hoạt động. Cờ hậu kiểm sử dụng khung hoàn toàn ngoài vùng có STE ít nhất 1% đỉnh. Bốn cột là 538, 74, 23, 16; O37 vẫn bị gắn cờ.

**Câu hỏi phản biện** Chỉ vào đại lượng trên hình. Nó được tính ở bước nào và cho phép kết luận đến đâu?

**Mã triển khai** [feature_extraction.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/feature_extraction.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [presentation_assets/02_preprocessing/edges.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/02_preprocessing/edges.png)
- [outputs/01_preprocessing/edge_margin_audit.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/outputs/01_preprocessing/edge_margin_audit.png)

## 24 · Framing, Hamming và rFFT

![Trang 24](previews/slide-24.png)

**Mục đích** A07 · 400 mẫu/frame · hop 160 · overlap 240.

**Giải thích và thông điệp** Nhân Hamming trên 400 mẫu. 112 mẫu đệm cho rFFT 512 điểm; 257 bin từ 0 đến 8 kHz, bước 31,25 Hz. Padding làm dày lưới bin.

**Câu hỏi phản biện** Chỉ vào đại lượng trên hình. Nó được tính ở bước nào và cho phép kết luận đến đâu?

**Mã triển khai** [feature_extraction.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/feature_extraction.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [presentation_assets/03_mfcc/framing.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/03_mfcc/framing.png)
- [presentation_assets/03_mfcc/power.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/03_mfcc/power.png)

## 25 · Mel Filter Bank và DCT-II

![Trang 25](previews/slide-25.png)

**Mục đích** A07 · 257 bin → 26 dải → 13 hệ số tĩnh.

**Giải thích và thông điệp** Mel Slaney nhân power với ma trận 26 × 257. Trục lọc theo Hz, log theo dB. DCT-II trực chuẩn trên 26 giá trị Log-Mel, giữ c0–c12.

**Câu hỏi phản biện** Chỉ vào đại lượng trên hình. Nó được tính ở bước nào và cho phép kết luận đến đâu?

**Mã triển khai** [feature_extraction.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/feature_extraction.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [presentation_assets/03_mfcc/mel.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/03_mfcc/mel.png)
- [presentation_assets/03_mfcc/dct.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/03_mfcc/dct.png)

## 26 · Delta và Delta-Delta có thay số

![Trang 26](previews/slide-26.png)

**Mục đích** A07 · c1 tại năm tâm frame · bước 10 ms.

**Giải thích và thông điệp** Delta ≈ 0,501; Delta-Delta ≈ −0,646. Mẫu số 10 là 2(1²+2²). Delta-Delta áp dụng cùng hồi quy lên chuỗi Delta; biên lặp frame cuối hoặc đầu.

**Câu hỏi phản biện** Chỉ vào đại lượng trên hình. Nó được tính ở bước nào và cho phép kết luận đến đâu?

**Mã triển khai** [feature_extraction.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/feature_extraction.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [presentation_assets/03_mfcc/delta.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/03_mfcc/delta.png)
- [presentation_assets/03_mfcc/delta_delta.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/03_mfcc/delta_delta.png)

## 27 · Gaussian diagonal lúc khởi tạo

![Trang 27](previews/slide-27.png)

**Mục đích** VC007 · pool của S1, S5 và S9.

**Giải thích và thông điệp** Điểm là observation Train. Dấu cộng là mean. Ellipse bán trục một SD theo c1–c2; covariance chéo bằng 0. Giá trị mean và variance có trên poster.

**Câu hỏi phản biện** Chỉ vào đại lượng trên hình. Nó được tính ở bước nào và cho phép kết luận đến đâu?

**Mã triển khai** [hmm_model.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/hmm_model.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [presentation_assets/04_initialization/gaussians.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/04_initialization/gaussians.png)

## 28 · Topology HMM và transition matrix

![Trang 28](previews/slide-28.png)

**Mục đích** VC007 · 9 state · start ở S1.

**Giải thích và thông điệp** Hàng là state nguồn, cột là đích. Khởi tạo 0,65 / 0,35 và state cuối hấp thụ. So với xác suất đã fit bên phải.

**Câu hỏi phản biện** Chỉ vào đại lượng trên hình. Nó được tính ở bước nào và cho phép kết luận đến đâu?

**Mã triển khai** [hmm_model.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/hmm_model.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [presentation_assets/05_hmm_topology/transition.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/05_hmm_topology/transition.png)
- [presentation_assets/05_hmm_topology/topology.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/05_hmm_topology/topology.png)

## 29 · E-step và M-step

![Trang 29](previews/slide-29.png)

**Mục đích** Posterior A07 dùng tham số cuối của VC007.

**Giải thích và thông điệp** Cột là frame, hàng là state, màu là gamma. Mỗi cột tổng 1. Pool khởi tạo dùng chia đều; posterior mềm dùng forward–backward. M-step có prior.

**Câu hỏi phản biện** Chỉ vào đại lượng trên hình. Nó được tính ở bước nào và cho phép kết luận đến đâu?

**Mã triển khai** [hmm_model.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/hmm_model.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [presentation_assets/06_em_training/posterior.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/06_em_training/posterior.png)
- [presentation_assets/06_em_training/loop.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/06_em_training/loop.png)

## 30 · Mean, variance và transition qua 21 vòng

![Trang 30](previews/slide-30.png)

**Mục đích** VC007 · S1, S5 và S9.

**Giải thích và thông điệp** Vòng 0 là khởi tạo. Ba đường màu theo state, vẽ mean c1, variance c1 và self-loop. Likelihood monitor đánh giá trước cập nhật của vòng.

**Câu hỏi phản biện** Chỉ vào đại lượng trên hình. Nó được tính ở bước nào và cho phép kết luận đến đâu?

**Mã triển khai** [hmm_model.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/hmm_model.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [presentation_assets/07_convergence/parameter_tracks.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/07_convergence/parameter_tracks.png)
- [presentation_assets/07_convergence/likelihood.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/07_convergence/likelihood.png)

## 31 · Forward trellis của E01

![Trang 31](previews/slide-31.png)

**Mục đích** Mock fold 1 · Chủ · log α trên bốn frame đầu.

**Giải thích và thông điệp** State chưa tới được để trống. logsumexp gộp đường tự lặp và tiến state. Tổng ở frame cuối được −3700,77 và trùng điểm lưu.

**Câu hỏi phản biện** Chỉ vào đại lượng trên hình. Nó được tính ở bước nào và cho phép kết luận đến đâu?

**Mã triển khai** [recognition.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/recognition.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [presentation_assets/08_forward/trellis_E01.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/08_forward/trellis_E01.png)
- [presentation_assets/08_forward/scores_E01.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/08_forward/scores_E01.png)

## 32 · J02: nhãn thật Về, dự đoán Hủy

![Trang 32](previews/slide-32.png)

**Mục đích** Mock fold 1 · 57 × 39 · margin 119,64.

**Giải thích và thông điệp** Hủy −4898,40; Về −5018,04. Trục score đã trừ max; Viterbi minh họa đường của HMM Hủy. Margin chưa được hiệu chuẩn xác suất.

**Câu hỏi phản biện** Chỉ vào đại lượng trên hình. Nó được tính ở bước nào và cho phép kết luận đến đâu?

**Mã triển khai** [recognition.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/recognition.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [presentation_assets/08_forward/scores_J02.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/08_forward/scores_J02.png)
- [presentation_assets/09_viterbi/J02.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/09_viterbi/J02.png)

## 33 · Phân bố từ trong không gian c1–c2

![Trang 33](previews/slide-33.png)

**Mục đích** S9_G1 · ellipse từ bundle refit toàn Train.

**Giải thích và thông điệp** Trái Kế/Tiếp có nhầm OOF. Phải Xóa/Thổ địa đạt 20/20 OOF. Ellipse 1σ, dấu cộng là mean. Hai chiều không đủ suy ra độ tách 39 chiều.

**Câu hỏi phản biện** Chỉ vào đại lượng trên hình. Nó được tính ở bước nào và cho phép kết luận đến đâu?

**Mã triển khai** [recognition.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/recognition.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [presentation_assets/10_feature_distribution/confused.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/10_feature_distribution/confused.png)
- [presentation_assets/10_feature_distribution/correct.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/10_feature_distribution/correct.png)

## 34 · Đối chứng topology và giới hạn EM

![Trang 34](previews/slide-34.png)

**Mục đích** OOF dùng cùng 5 fold · hội tụ xem riêng trên toàn Train.

**Giải thích và thông điệp** Các đường theo số state và ba mức mixture. S9_G1 có 36.920 = 52 × (78 × 9 + 8) tham số. 45/100 vòng cho 867/866 đúng. 41/52 refit dừng ngưỡng ở 45; CV dừng ngưỡng 218/260.

**Câu hỏi phản biện** Chỉ vào đại lượng trên hình. Nó được tính ở bước nào và cho phép kết luận đến đâu?

**Mã triển khai** [recognition.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/recognition.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [experiments/extended_states/figures/extended_grid.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/experiments/extended_states/figures/extended_grid.png)
- [experiments/em_iteration_study/figures/iterations.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/experiments/em_iteration_study/figures/iterations.png)

## 35 · Confusion Matrix đầy đủ

![Trang 35](previews/slide-35.png)

**Mục đích** S9_G1 · 1.040 dự đoán ngoài fold.

**Giải thích và thông điệp** Hàng nhãn thật, cột dự đoán theo mã VC. Màu là số WAV. Đường chéo có 867 WAV. Dùng hình vector gốc để phóng to 52 nhãn.

**Câu hỏi phản biện** Chỉ vào đại lượng trên hình. Nó được tính ở bước nào và cho phép kết luận đến đâu?

**Mã triển khai** [recognition.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/recognition.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [experiments/selection/current/outputs/07_validation/confusion.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/experiments/selection/current/outputs/07_validation/confusion.png)

## 36 · Speaker I: waveform và mức tín hiệu

![Trang 36](previews/slide-36.png)

**Mục đích** Đối chiếu I51 với A51 · cùng nhãn U.

**Giải thích và thông điệp** Biên xanh từ VAD. Spectrogram chung thang dB, MFCC chung thang màu. RMS trong/ngoài là tỷ số theo biên VAD. Chưa có căn chỉnh thủ công để kết luận mất âm.

**Câu hỏi phản biện** Chỉ vào đại lượng trên hình. Nó được tính ở bước nào và cho phép kết luận đến đâu?

**Mã triển khai** [recognition.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/recognition.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [experiments/speaker_I_analysis/figures/segments_VC051.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/experiments/speaker_I_analysis/figures/segments_VC051.png)
- [presentation_assets/13_speaker_I/region_to_edge_rms_db.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/13_speaker_I/region_to_edge_rms_db.png)

## 37 · Speaker I: đích lỗi, variance và độ nhạy

![Trang 37](previews/slide-37.png)

**Mục đích** Baseline S7_G2 · Fold 2 · 42 WAV sai.

**Giải thích và thông điệp** Mỗi điểm là một WAV sai. X là biên thật–top-1 cũ trên mỗi frame, y là biên sau khi bỏ block. Trên 0 là đảo thứ tự, không đồng nghĩa đúng top-1 mới.

**Câu hỏi phản biện** Chỉ vào đại lượng trên hình. Nó được tính ở bước nào và cho phép kết luận đến đâu?

**Mã triển khai** [recognition.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/recognition.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [presentation_assets/13_speaker_I/prediction_targets.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/13_speaker_I/prediction_targets.png)
- [experiments/speaker_I_analysis/figures/block_sensitivity.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/experiments/speaker_I_analysis/figures/block_sensitivity.png)

## 38 · Speaker I: tham số các HMM dự đoán nhiều

![Trang 38](previews/slide-38.png)

**Mục đích** Baseline S7_G2 · Fold 2.

**Giải thích và thông điệp** So median variance, mixture weight và self-loop của Thổ địa, Trước và các lớp khác. Hộp mô tả phân bố tham số, chưa xác định cơ chế gây nhầm.

**Câu hỏi phản biện** Chỉ vào đại lượng trên hình. Nó được tính ở bước nào và cho phép kết luận đến đâu?

**Mã triển khai** [recognition.py](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/src/recognition.py) · [Hướng dẫn kỹ thuật](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/presentation_assets/TECHNICAL_EXPLANATION.md)
- [experiments/speaker_I_analysis/figures/overpredicted_parameters.png](https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/experiments/speaker_I_analysis/figures/overpredicted_parameters.png)
