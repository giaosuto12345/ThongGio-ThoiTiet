# Thông Gió & Thời Tiết v2.0 (Bản Gốc Admin + Bản Khách Cài Qua QR)

## Kiến trúc 2 phiên bản tự động từ 1 kho GitHub
1. **Bản Gốc (`ThongGioThoiTiet-BAN-GOC-Admin.apk` — chỉ tải trong Actions Artifacts riêng của bạn):**
   - Có nút **`▣ QR Cài đặt`** ngay trên thanh tiêu đề.
   - Tạo mã QR 100% offline bằng ZXing trỏ thẳng vào link GitHub Release của Bản Khách.
   - Tự sinh **mã kích hoạt 6 số đổi mỗi giờ** (hiệu lực 60–120 phút) giúp kiểm soát chặt ai được cài, chống lan truyền file `.apk`.
2. **Bản Khách (`ThongGioThoiTiet-CaiDat.apk` — tự đăng lên GitHub Release cho mã QR):**
   - **Không có nút QR, không có link tải.**
   - Lần mở đầu tiên yêu cầu nhập **mã 6 số** từ màn hình máy gốc → khóa cứng vĩnh viễn theo `ANDROID_ID` của đúng chiếc máy đó (`allowBackup="false"` chống nhân bản).
   - Kích hoạt xong lập tức hiện hộp thoại nhắc xóa tệp `.apk` kèm nút mở thẳng thư mục **Tải xuống (Downloads)** để xóa gọn trong 1 chạm.

## Lưu ý bắt buộc trên GitHub
- Để người khác quét QR tải được mà không cần đăng nhập GitHub, đặt kho `giaosuto12345/ThongGio-ThoiTiet` ở chế độ **Public** (Settings -> Change repository visibility -> Public). Bản Gốc vẫn nằm riêng trong Actions Artifacts và mã kích hoạt 6 số chỉ có trên máy bạn.
