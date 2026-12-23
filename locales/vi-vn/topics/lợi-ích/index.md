# Lợi ích

Các lợi ích dự kiến theo nhóm người dùng.

Đây là các mục tiêu thiết kế, không phải kết quả đã đo. Phần mềm chưa từng được dùng trong lâm sàng. Xem [trang tình trạng](@/tình-trạng/) để biết hiện nay có gì.

## Bệnh nhân

### Nhật ký truy cập

Thiết kế có một nhật ký cho biết những vai trò và tổ chức nào đã mở hồ sơ.

### Thực thi sự đồng ý

Dịch vụ kiểm tra sự đồng ý ở mỗi lần đọc, thay vì dựa vào giao diện người dùng.

### Yêu cầu chỉnh sửa

Bệnh nhân có thể yêu cầu thay đổi. Mục gốc vẫn được giữ lại bên cạnh.

## Bác sĩ lâm sàng

### Hồ sơ theo lộ trình chăm sóc

Hồ sơ được tổ chức theo lộ trình chăm sóc, nên việc xuất viện khỏi một nhóm không làm kết thúc việc chăm sóc bệnh nhân.

### Truy cập khẩn cấp

"Phá kính" cấp cho bác sĩ đang điều trị bốn giờ quyền đọc. Cần có lý do, và sau đó việc truy cập được xem xét.

### Hiển thị dữ liệu bị thiếu

Dữ liệu bị thiếu được hiển thị là chưa rõ, kèm lý do, chứ không phải "không có" hay "bình thường".

## Tổ chức

### Giấy phép và khả năng chuyển đổi

Có năm giấy phép mở để chọn. FHIR R4 được dùng vừa làm mô hình dữ liệu vừa làm API.

### Nhật ký nguy cơ được công bố

Nhật ký nguy cơ là công khai. Chỉ cán bộ an toàn lâm sàng mới có thể đóng một nguy cơ.

### Lịch sử thay đổi được công bố

Mỗi mục trong nhật ký thay đổi công khai nêu rõ điều gì chưa được làm hoặc chưa được kiểm chứng.

## Nhà phát triển

### Phát triển dẫn dắt bởi đặc tả

Một thay đổi về hành vi là một commit duy nhất, gồm một chỉnh sửa đặc tả, một chỉnh sửa mã và một chỉnh sửa kiểm thử.

### Kiểm thử kiểm kê

Các kiểm thử tự động thất bại khi có một tuyến, cột hoặc quyền được thêm vào mà chưa được ghi nhận.

### Bộ công nghệ

Rust và loco.rs, PostgreSQL 18, SvelteKit và Svelte 5, Lily Design System.

## Sử dụng quốc tế

Các quy tắc quốc gia nằm trong các gói, không nằm trong lõi. Giao diện cho bác sĩ lâm sàng có 52 thiết lập ngôn ngữ và khu vực, do máy viết cho đến khi có người nói xem lại.
