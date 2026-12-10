# Thuyết trình và bảo vệ BT3

- [PPTX chỉnh sửa được](BT3_PRESENTATION.pptx)
- [PDF 16:9](BT3_PRESENTATION.pdf)
- [Hướng dẫn theo thứ tự slide, có preview](BT3_PRESENTATION_GUIDE.md)
- [Ảnh preview từng slide](previews/)
- [Biểu đồ và nền](assets/) · [Mã dựng](source/)

Gồm **8 slide chính** và **2 slide phụ lục**, dùng khoảng **5 phút** cho phần chính. Hướng dẫn mô tả từng thành phần, đưa lời thoại, câu trả lời ngắn và phần giải thích chi tiết để ôn bảo vệ. Phần thời gian là dự kiến, chưa đo một lượt trình bày thực tế.

Đã xem trực tiếp [mẫu Canva](https://www.canva.com/design/DAHdI7vA3AE/eaIjO_eI2HFA7wQN8rzqGQ/edit). Nền vector được dựng lại theo các đường cong trắng, xanh, vàng quan sát trong mẫu. PPTX dùng bố cục và nội dung BT3 riêng. Nền dựng lại gần với mẫu, không phải tệp ảnh nền gốc được trích xuất. Thiết kế Canva gốc không bị chỉnh sửa.

Biểu đồ chọn để kể mạch từ waveform, Power, Log-Mel, chuỗi MFCC đến ellipse state, Gaussian qua EM, log-likelihood, độ chồng lấn c1/c2, lưới CV và ma trận Test. Slide phụ lục dùng Mel bank và công thức Forward/Viterbi. Các biểu đồ đầy đủ hơn, gồm Mean trajectory, PCA và các tổ hợp chi tiết, được dẫn trong hướng dẫn để giữ thời lượng phần chính.

Tạo PPTX bằng Node.js và PptxGenJS, nền SVG, chữ, sơ đồ và bảng số liệu có thể chỉnh sửa. Biểu đồ thực nghiệm SVG hoặc ảnh PNG gốc. Từ thư mục presentation, chạy `node source/build.cjs` với pptxgenjs có sẵn trên Node path. `python source/write_guide.py` dựng hướng dẫn từ nguồn nội dung. Có thể xuất lại PDF bằng LibreOffice Impress và preview bằng pdftoppm.

Đây là bản trao đổi ở kho trung gian [test](https://github.com/locngodev6205/test). Kho nộp bài [Speech_Processing_CK](https://github.com/locngodev6205/Speech_Processing_CK) là đích riêng sau khi nội dung được duyệt.
