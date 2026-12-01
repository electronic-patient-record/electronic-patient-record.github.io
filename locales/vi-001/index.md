# Hồ sơ bệnh nhân điện tử mã nguồn mở

Phần mềm cho hồ sơ bệnh nhân theo chiều dọc, được phát triển công khai theo các giấy phép mở.

Dự án đang phát triển một hồ sơ bệnh nhân điện tử (EPR) với đặc tả đã công bố, mã nguồn và nhật ký nguy cơ lâm sàng. Các yêu cầu thiết kế gồm hồ sơ lâm sàng chỉ được bổ sung, kiểm toán mọi lượt truy cập và việc đối chiếu bệnh nhân ghi lại lý do của từng quyết định. Phần lớn chức năng dự kiến chưa được xây dựng, và phần mềm không phù hợp để dùng cho lâm sàng.

## Nguyên tắc thiết kế

### Hồ sơ lâm sàng chỉ được bổ sung

Một lần sửa tạo ra phiên bản mới. Bản gốc vẫn có thể được người đọc có thẩm quyền xem.

### Đối chiếu bệnh nhân có thể giải thích

Bộ đối chiếu báo cáo lý do theo từng trường. Dữ liệu thiếu được ghi là thiếu và không được coi là khớp.

### Kiểm toán mọi lượt truy cập

Cả đọc lẫn ghi đều được kiểm toán, kèm người dùng, hồ sơ và mục đích. Dấu vết kiểm toán được nối bằng băm để có thể phát hiện việc thay đổi.

### Tài liệu dự án công khai

Mã, đặc tả, nghiên cứu và nhật ký nguy cơ đều công khai. Mỗi mục trong nhật ký thay đổi nêu rõ điều gì chưa được làm hoặc chưa được kiểm chứng.

## Nên đi đâu tiếp

### Tổng quan

Xem [lợi ích](@/lợi-ích/) và [so sánh](@/so-sánh/) với các hệ thống khác.

### Đánh giá

[Hướng dẫn](@/hướng-dẫn/) chạy một lần đối chiếu bệnh nhân trên dữ liệu mẫu.

### Đóng góp

Dự án đang cần các bác sĩ lâm sàng và một cán bộ an toàn lâm sàng. Xem [giới thiệu](@/giới-thiệu/).

## Tình trạng hiện tại

Dự án là một bộ khung trước khi phát hành. Một số thành phần chạy được và có kiểm thử, nhưng chưa có hồ sơ lâm sàng hoạt động, và không được dùng phần mềm này để chăm sóc bệnh nhân. [Trang tình trạng](@/tình-trạng/) liệt kê những gì đã và chưa được xây dựng.
