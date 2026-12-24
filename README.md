# Hệ Sinh Thái Quản Lý Tài v5.7 (App Gốc Full + App Khách "Thông gió")

## 1. Điểm mới nổi bật ở bản v5.7 (`versionCode = 14`)
- **📦 Cập nhật trực tiếp bằng file `.apk` ngay trong app (không cần gỡ cài lại):**
  - Có sẵn ở **Cài đặt** của cả **Quản Lý Tài** và **Thông gió** (`Chọn file .apk cập nhật ngay`).
  - Tự kiểm tra file `.apk` hợp lệ, kiểm tra khớp đúng mã gói ứng dụng (tránh chọn nhầm App Gốc / App Khách), kiểm tra phiên bản không hạ cấp, tự mở quyền "Cho phép từ nguồn này" nếu thiếu rồi tự bật trình cập nhật đè của Android — **giữ nguyên 100% dữ liệu, cài đặt, kích hoạt và `ANDROID_ID`** nhờ dùng chung khóa ký cố định `quanlytai-fixed.jks` từ v5.5.
- **Nâng cấp công thái học & dọn sạch dư thừa toàn ứng dụng:**
  - Chuẩn hóa toàn bộ chữ lên tối thiểu `12px` (chống nhỏ chữ, chồng chữ, cắt dấu tiếng Việt), khóa `textZoom = 100`, hỗ trợ xoay ngang (`--safe-left`/`--safe-right`), đồng bộ màu nền mở app chống chớp sáng/tối, gỡ `LAYER_TYPE_HARDWARE` gây nặng VRAM và dọn sạch 37 class CSS thừa.
  - Bọc `AbortController` timeout cho toàn bộ 22 lời gọi `fetch()`, thêm `shouldOverrideUrlLoading`, `onRenderProcessGone`, `onPause/onResume` tiết kiệm pin.
- **Nâng cấp tính năng từng phân hệ:**
  - **Trang chủ (Home):** Thêm thanh trạng thái nhanh 2 ô (*Thông gió nhanh* + *Lịch hôm nay*).
  - **Thông gió (cả 2 app):** Thêm nút **📋 Chép kết quả thông gió** 1 chạm.
  - **Danh mục Excel (mới v5.7):** Hỗ trợ tìm kiếm đa từ khóa cách nhau bởi dấu cách (`a b c`) với 2 chế độ **🔗 VÀ** (dòng chứa đủ tất cả từ khóa, dù nằm ở nhiều cột khác nhau) và **🔀 HOẶC** (dòng chứa ít nhất 1 từ khóa), tự tô sáng từ khớp (hỗ trợ có/không dấu), lưu nhớ chế độ đã chọn, kèm Thêm debounce 180ms chống giật khi gõ tìm kiếm, nút `✕` xóa nhanh và nút **Xem thêm dòng** (không còn bị cắt cứng ở 600 dòng).
  - **Tài chính & Sao lưu:** Thêm nút **📤 Chia sẻ ảnh hóa đơn** và **📤 Chia sẻ JSON** trực tiếp sang Zalo/Drive qua `FileProvider`, kiểm tra định dạng hợp lệ trước khi khôi phục JSON.
  - **Quản lý Thiết bị:** Thêm **ô tìm nhanh theo tên/model** (không dấu) + **3 chip lọc nhanh (`Tất cả · Đang dùng · Đã khóa`)**.

## 2. Cập nhật từ v5.5 lên v5.7 (Cài đè giữ nguyên dữ liệu)
1. Giải nén gói v5.7 và chạy `DAY_LEN_GITHUB.bat` để GitHub Actions build ra `QuanLyTai-v5.7-BAN-GOC.apk` và `ThongGio-CaiDat.apk`.
2. Tải file `.apk` về máy, mở app hiện tại → vào **Cài đặt** → bấm **📦 Chọn file .apk cập nhật ngay** → chọn file vừa tải → bấm **Cập nhật** (dữ liệu giữ nguyên 100%, không cần gỡ bản v5.5).
*(Nếu đang từ bản v5.4 trở xuống chưa dùng khóa ký cố định, hãy sao lưu JSON và gỡ bản cũ 1 lần duy nhất trước khi cài v5.7.)*
