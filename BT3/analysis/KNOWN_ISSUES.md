# Hạn chế đã biết

- Đề mô tả 105/105 file. Corpus đã dùng có 140/70. Dữ liệu WAV không có trong kho chia sẻ.
- Tập Test đã được dùng ở BT1. C1 có điểm Test cao hơn D, nhưng D được chọn bằng CV. Điểm CV của D được báo cáo trên chính các fold dùng để chọn cấu hình.
- Một số lượt EM chạm số vòng tối đa hoặc có bước cuối giảm. Xem [chẩn đoán fold](../results/hmm_folds.csv) và [re-train](../results/final_diagnostics.json).
- Dùng covariance đường chéo và một seed. Kết quả hiện có chưa nói được độ ổn định theo seed hoặc corpus mới. DCT giảm tương quan nhưng Log-Mel trực tiếp đạt CV cao nhất trong đối chứng cùng HMM.
- Các tài liệu tham khảo bên ngoài được dẫn trong [báo cáo](../REPORT.md). Liên kết đến tài liệu cục bộ và WAV cần workspace nguồn.
- Không có slide PDF BT3 riêng trong các tệp nguồn BT3. Hai canvas Excalidraw đã lưu được đồng bộ.
- Bỏ BT3/outputs.zip vì đã lưu thư mục outputs dưới dạng giải nén; giữ các PNG, CSV, JSON gốc. Kho dùng mã speaker của bộ dữ liệu trong dự đoán theo WAV; không kèm danh tính, PCM hoặc WAV.

## Trực quan hóa bổ sung

Hình c1/c2 là phép chiếu hai chiều. Ellipse 2σ biểu diễn covariance theo hai trục đó, chưa đủ để giải thích dự đoán 13 chiều. Bản thông báo 05/12 chưa có trong các tài liệu đã kiểm tra. Thông tin lớp, giảng viên và thành viên cần xác nhận.
