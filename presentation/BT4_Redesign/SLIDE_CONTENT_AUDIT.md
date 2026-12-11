# Kiểm tra bộ slide BT4

- 08 · 52 từ, 20 người nói và 5 fold độc lập · 20 × 52 = 1.040 WAV · 46.355 frame sau phân đoạn.
- 09 · Giữ toàn bộ diễn biến phát âm của từ · O37 · “Bài” · giữ đoạn liên tục giữa hai biên hoạt động.
- 10 · Biến đổi tín hiệu thành chuỗi T × 39 · A07 · “Kế” · T = 48 · 16 kHz · hop 160 mẫu.
- 11 · Khởi tạo 9 pha ẩn từ chuỗi MFCC · VC007 · “Kế” · 20 WAV khi refit, 16 WAV mỗi fold fit.
- 12 · EM học lại Gaussian và xác suất chuyển · VC007 · snapshot vòng 0, 11, 21 · cùng miền c1–c2.
- 13 · 52 HMM chấm cùng một chuỗi quan sát · E01 · “Chủ” · 47 × 39 · Mock fold 1, speaker E vắng mặt khi fit.
- 14 · 9 state đồng hạng cao nhất, ít tham số hơn · 24 cấu hình · 3–10 state × 1–3 Gaussian/state · cùng 5 fold.
- 15 · 867/1.040 WAV được nhận dạng đúng ngoài fold · S9_G1 · 83,37% · 20 speaker, mỗi người 52 WAV.
- 16 · Speaker I: khác biệt âm học và lỗi tập trung · S9_G1: 10/52 · chẩn đoán Top-K và bỏ block dùng baseline S7_G2 fold 2.
- 17 · Chốt S9_G1: giảm tham số, CV tăng nhẹ · 52 HMM đã refit toàn Train · Test chính thức chờ dữ liệu giảng viên.
- 18 · Test chính thức · điền tại buổi thi · Chờ WAV và nhãn từ giảng viên.
- 23 · STE và đệm biên · O37 · hai ngưỡng, hai vai trò.
- 24 · Framing, Hamming và rFFT · A07 · 400 mẫu/frame · hop 160 · overlap 240.
- 25 · Mel Filter Bank và DCT-II · A07 · 257 bin → 26 dải → 13 hệ số tĩnh.
- 26 · Delta và Delta-Delta có thay số · A07 · c1 tại năm tâm frame · bước 10 ms.
- 27 · Gaussian diagonal lúc khởi tạo · VC007 · pool của S1, S5 và S9.
- 28 · Topology HMM và transition matrix · VC007 · 9 state · start ở S1.
- 29 · E-step và M-step · Posterior A07 dùng tham số cuối của VC007.
- 30 · Mean, variance và transition qua 21 vòng · VC007 · S1, S5 và S9.
- 31 · Forward trellis của E01 · Mock fold 1 · Chủ · log α trên bốn frame đầu.
- 32 · J02: nhãn thật Về, dự đoán Hủy · Mock fold 1 · 57 × 39 · margin 119,64.
- 33 · Phân bố từ trong không gian c1–c2 · S9_G1 · ellipse từ bundle refit toàn Train.
- 34 · Đối chứng topology và giới hạn EM · OOF dùng cùng 5 fold · hội tụ xem riêng trên toàn Train.
- 35 · Confusion Matrix đầy đủ · S9_G1 · 1.040 dự đoán ngoài fold.
- 36 · Speaker I: waveform và mức tín hiệu · Đối chiếu I51 với A51 · cùng nhãn U.
- 37 · Speaker I: đích lỗi, variance và độ nhạy · Baseline S7_G2 · Fold 2 · 42 WAV sai.
- 38 · Speaker I: tham số các HMM dự đoán nhiều · Baseline S7_G2 · Fold 2.

## Kiểm tra sau khi cập nhật

Canva trả về 38 trang. Đã xem preview Canva của từng trang, kiểm tra chữ tiếng Việt, phông nền, công thức, phân biệt S9_G1 và baseline S7_G2 fold 2. Bốn phụ lục đã giữ lại có số chân trang cũ vì trang gốc được giữ nguyên; dùng chỉ mục Canva 19–22 để điều hướng. Các trang BT4 mới đánh số theo thứ tự mới. ID trang và Speaker Notes của các trang BT3 chính và bốn trang phụ lục giữ nguyên đều khớp trước và sau chỉnh sửa. Các đồ thị mật độ và ma trận 52 lớp nên đọc từ Canva khi phóng to hoặc hình nguồn. Bản PDF là các preview Canva do trình duyệt cục bộ bị tắt và connector không cung cấp xuất PDF toàn bộ.
