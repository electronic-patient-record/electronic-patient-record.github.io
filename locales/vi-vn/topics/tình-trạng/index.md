# Tình trạng

Tình trạng bản dựng, tình trạng xem xét và các số liệu của dự án.

Ảnh chụp ngày 27 tháng 12 năm 2026. Phiên bản cập nhật là [tình trạng triển khai](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/14-implementation-status.md) được sinh ra, và [nhật ký thay đổi](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/CHANGELOG.md) nêu điều gì mỗi thay đổi chưa làm hoặc chưa kiểm chứng.

## Tóm tắt

Dự án là một bộ khung. Đã có mã cho các mục trong "Đã xây dựng" trên [trang tính năng](@/tính-năng/). Phần lớn hồ sơ lâm sàng chưa được xây dựng.

## An toàn và xem xét

- Chưa có cán bộ an toàn lâm sàng nào được chỉ định, nên **chưa có nguy cơ nào được chấp nhận hay đóng**.
- Các bảng vai trò và quyền là bản nháp đầu tiên và chưa được xem xét lâm sàng.
- Chưa có bác sĩ lâm sàng, luật sư hay cán bộ bảo vệ dữ liệu nào xem xét các đặc tả.
- Các bản dịch do máy viết cho đến khi có người nói xem lại.
- [Nhật ký nguy cơ](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/governance/clinical-safety/hazard-log.csv) là công khai.

## Số liệu

Đếm từ cây mã nguồn. Số liệu kiểm thử đếm các kiểm thử đã viết, không phải các kiểm thử vượt qua trong một lần chạy nhất định.

| Mục | Giá trị |
|---|---|
| Phiên bản dịch vụ | 0.9.0 |
| Phiên bản bộ đối chiếu | 0.13.0 |
| Phiên bản giao diện người dùng | 0.9.0 |
| Di chuyển cơ sở dữ liệu | 64 |
| Đăng ký tuyến | 174 |
| Kiểm thử dịch vụ | 1443, cộng 394 cần cơ sở dữ liệu |
| Kiểm thử bộ đối chiếu | 168 |
| Kiểm thử đơn vị giao diện người dùng | 718 |
| Kiểm thử đầu cuối giao diện người dùng | 228 |
| Công việc đã xong | 395 |
| Công việc còn mở | 530 |
