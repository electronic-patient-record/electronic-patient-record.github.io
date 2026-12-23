# Tính năng

Các chức năng đã xây dựng đến nay, và các chức năng đã thiết kế nhưng chưa xây dựng.

Mọi thứ trong mục "Đã xây dựng" đều có mã và kiểm thử trong kho mã. Không thứ nào đã được xem xét lâm sàng hay xác nhận để dùng trong chăm sóc.

## Đã xây dựng

### Định danh bệnh nhân

Đăng ký và tìm kiếm, có kiểm tra trùng lặp. Cả gộp và hủy gộp đều được hỗ trợ.

### Đối chiếu có thể giải thích

Một bộ đối chiếu Rust thuần với lý do cho từng trường. Nó không bao giờ tự động liên kết các cặp song sinh và từ chối khi thiếu bằng chứng.

### Kiểm soát truy cập

Vai trò, quan hệ chăm sóc, sự đồng ý, mục đích sử dụng và phá kính, được quyết định trong dịch vụ.

### Kiểm toán nối bằng băm

Mọi lượt đọc và ghi, trong một dấu vết được bảo vệ bằng trigger cơ sở dữ liệu và có thể xác minh qua một tuyến.

### Dữ liệu lâm sàng ban đầu

Dị ứng, quan sát, ảnh bệnh nhân và yêu cầu chỉnh sửa. Các dấu hiệu sinh tồn cho biết từng chỉ số được đo lúc nào và được ghi lúc nào. Ngoài ra còn có danh sách vấn đề, thiết bị cấy ghép, kết quả xét nghiệm có chữ ký xác nhận của bác sĩ và nhãn bảo mật che một số mục.

### Báo cáo tử vong

Một ca tử vong được lưu dưới dạng báo cáo có nguồn và lý do, và chỉ một con người mới có thể xác nhận hoặc rút lại. Khi báo cáo còn hiệu lực, nó giữ lại các sự kiện gửi đi, và một ca tử vong đã xác nhận sẽ chặn quyền truy cập của người đại diện và việc đăng nhập của chính bệnh nhân. Chưa có bác sĩ lâm sàng hay người mất người thân nào xem xét điều này.

### Nhu cầu và điều chỉnh hợp lý

Điều một người cần để dùng được dịch vụ chăm sóc, như thông dịch viên, bản in chữ lớn hay lối vào không bậc thang, từ một danh sách cố định và có ngày để kiểm tra lại. Nó hiện trong biểu ngữ, nhân viên ghi lại, bệnh nhân xem và sửa phần của mình, và có sẵn dưới dạng FHIR Flag. Nó thông báo cho nhân viên và tự nó không thay đổi gì. Chưa có bác sĩ lâm sàng hay người khuyết tật nào xem xét điều này.

### Chuyển tuyến vòng khép kín

Chuyển tuyến kèm danh sách công việc. Một chuyển tuyến không có phản hồi sẽ bị đánh dấu.

### Khả năng tương tác

Đọc FHIR R4 và R5 cho Patient, AllergyIntolerance và Observation. Một luồng HL7 v2 ADT đầu vào, có hàng đợi xem xét cho các thông điệp bị từ chối.

### Giao diện cho bác sĩ lâm sàng

SvelteKit với backend-for-frontend: trình duyệt không giữ token nào. 52 thiết lập ngôn ngữ và khu vực do máy viết.

## Đã thiết kế, chưa xây dựng

Mỗi mục sau đều có đặc tả hoặc trang nghiên cứu, và chưa có mã.

- Phần lớn hồ sơ lâm sàng: lượt khám, y lệnh, ghi chú và kê đơn
- Các lộ trình chăm sóc do bác sĩ lâm sàng thiết kế và thiết kế lại
- Hồ sơ theo bối cảnh cho chăm sóc cấp tính, cộng đồng và sức khỏe tâm thần, và các góc nhìn theo chuyên khoa
- Bố cục di động cho hồ sơ
- Một môi trường đào tạo và một [lớp phủ đào tạo](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/training-overlay/index.md)
- Nhập hàng loạt và xuất hàng loạt FHIR
- Sao lưu và khôi phục

Xem [nghiên cứu](@/nghiên-cứu/) đứng sau chúng.
