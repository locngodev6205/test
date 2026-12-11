# Thuyết trình BT3 và BT4

- [Thiết kế Canva chỉnh sửa](CANVA_LINK.md)
- [PDF xuất từ Canva](BT3_BT4_PRESENTATION.pdf)
- [PowerPoint có thành phần riêng để nhập Canva](BT3_BT4_PRESENTATION.pptx)
- [Hướng dẫn bảo vệ từng slide](BT3_BT4_PRESENTATION_GUIDE.md)
- [Kiểm tra nội dung và nguồn](SLIDE_CONTENT_AUDIT.md)

Nền là ảnh của lớp phủ toàn trang đầu trong [thiết kế tham chiếu](https://www.canva.com/design/DAHdI7vA3AE/eaIjO_eI2HFA7wQN8rzqGQ/edit), được trích nguyên từ tệp PowerPoint xuất của chính Canva. Chỉ dùng ảnh nền, không mang theo nội dung hoặc bố cục của mẫu. Các hình thực nghiệm dùng dữ liệu ở hai commit ghi trong CANVA_LINK.md. Hình chiếu Gaussian mới dựng lại từ trace c1–c2 và bundle BT3 đã lưu.

Dữ liệu slide nằm trong source/data.json. Từ thư mục này, chạy node source/build.mjs với biến môi trường RUNTIME_NODE_MODULES trỏ tới thư mục Node có gói artifact-tool để xuất PPTX. Lời thoại và nội dung bảo vệ nằm trong source/story.txt và source/defense.txt. Dùng python source/make_guide.py để dựng lại hướng dẫn. Preview PNG được render từ PDF Canva.
