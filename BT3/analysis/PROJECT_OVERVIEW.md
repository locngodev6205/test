# Tổng quan BT3

Nhận dạng độc lập người nói cho /a e i o u/. Đề môn yêu cầu thử 13/26/39 chiều, 3/4/5 trạng thái, 1/2/3 Gaussian, xuất dự đoán từng WAV, accuracy, confusion matrix và quá trình học. Đề gốc nằm tại CK/K23KTMT_Yêu cầu bài thi CK_Phân tích phổ và nhận dạng tiếng nói.docx trong workspace. Kho công bố phần mô tả yêu cầu.

Luồng triển khai đi từ WAV 16 kHz qua phân đoạn, lấy 1/3 giữa, RMS, chia khung, MFCC hoặc đặc trưng đối chứng, sau đó dùng Forward log-likelihood của năm HMM để chọn nhãn. BT3 chứa bản sao các hàm cần thiết từ BT1.

- [src](../src) chứa các bước xử lý.
- [run.py](../run.py) điều phối Train, khóa cấu hình, Test và dựng hình.
- [notebooks](../notebooks) trình bày từng giai đoạn.
- [results](../results), [models](../models), [outputs](../outputs) lưu kết quả, tham số và hình.
- [DCT Study](../DCT_Study/README.md) phân tích riêng DCT, PCA và Log-Mel.
