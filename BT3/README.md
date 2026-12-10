# Nhận dạng nguyên âm độc lập người nói sử dụng đặc trưng MFCC và mô hình GMM-HMM

- **Học phần** Phân tích phổ và nhận dạng tiếng nói
- **Lớp học phần** TODO mã lớp chính thức. Tên tệp đề ghi K23KTMT.
- **Giảng viên hướng dẫn** TODO họ tên xác nhận từ lớp học.
- **Thành viên và GitHub** TODO điền danh sách chính thức, username và liên kết từng thành viên. Kho trung gian thuộc [locngodev6205](https://github.com/locngodev6205).

BT3 là thực nghiệm độc lập, đặt cạnh BT1. Các hàm dùng chung được sao chép vào `src/preprocessing.py`. Hai bài có thể đọc cùng bộ WAV. BT3 tạo kết quả và mô hình trong chính thư mục của nó.

## Chạy lại

Cài các gói trong môi trường Python riêng. Đường dẫn dữ liệu có hai thư mục `NguyenAmHuanLuyen-16k` và `NguyenAmKiemThu-16k`. Nếu chạy ngay tại workspace này, chương trình tự nhận `Dataset_vowels` bên cạnh repo.

```bash
python -m pip install -r requirements.txt
python run.py --data /duong/dan/Dataset_vowels --phase train
python run.py --data /duong/dan/Dataset_vowels --phase test
```

Pha Train chạy cả 27 tổ hợp với 7 fold tách người nói và ghi `results/locked.json`. Pha Test đọc khóa, xác minh cấu hình và băm Train rồi mới mở Test, re-train và xuất mô hình, CSV, đồ thị, báo cáo, Excalidraw. Dùng `--phase all` để chạy liên tục, hoặc `--phase figures` để dựng lại hình và báo cáo từ kết quả đã lưu. Có thể đặt số tiến trình bằng `--workers`. Để giảm quá tải BLAS khi chạy nhiều worker, có thể đặt `OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1` trước lệnh chạy.

Mở các [notebook](notebooks) theo thứ tự 00–07. Notebook 05 chạy CV nếu chưa có khóa. Notebook 06 chạy Test và tạo hình nếu chưa có kết quả. Các notebook đã có dữ liệu sẽ đọc sản phẩm của lần chạy tương ứng. Có thể truyền đường dẫn chung cho Jupyter qua biến `BT3_DATA`.

## Kết quả và ảnh

- [Báo cáo nghiên cứu](REPORT.md)
- [Bảng so sánh](results/summary.csv) · [Dự đoán từng WAV](results/test_predictions.csv) · [Lưới HMM](results/hmm_grid.csv)
- [Excalidraw tự chứa ảnh](BT3_Experiments.excalidraw) · [Danh mục hình](results/excalidraw_manifest.json) · [Ảnh tổng quan trong Obsidian](outputs/excalidraw_overview.png)
- [Các bảng tham số mô hình](models) lưu dạng NPZ với tên lớp, số trạng thái, số hỗn hợp, các vector trung bình và covariance của Gaussian. `D.npz` là mô hình được chọn theo CV.

Có thể tự dựng lại canvas từ PNG bằng `python scripts/generate_excalidraw.py`. PNG nhúng giữ nguyên byte và tỷ lệ. Các kết quả hiện tại dùng Test đã được đánh giá trước đó ở BT1.

## Đối chứng đầu vào Mel Filter Bank

[So sánh Magnitude và Power](outputs/08_magnitude_vs_power/README.md) dùng lại fold, seed và cấu hình HMM của C1. Chạy lại bằng `python scripts/compare_mel_input.py`. Kết quả được lưu trong thư mục đối chứng và ảnh được thêm vào mục 08 của canvas hiện có.
