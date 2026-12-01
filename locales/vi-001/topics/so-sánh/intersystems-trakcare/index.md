# InterSystems TrakCare

Một hệ thống thông tin bệnh viện được dùng ở nhiều quốc gia.

Ghi chú dựa trên các nguồn công khai, đọc ngày 4 tháng 11 năm 2026. Không điều gì ở đây được kiểm chứng bằng cách dùng sản phẩm. Tuyên bố của nhà cung cấp chỉ là tuyên bố. Đây không phải là bài đánh giá sản phẩm, và "không tìm thấy" chỉ có nghĩa là các nguồn đã đọc không nói đến.

## Đó là gì

TrakCare do InterSystems, một công ty tư nhân có trụ sở ở Boston, tạo ra và được xây trên nền tảng IRIS for Health của họ. Nhà cung cấp nói nó được dùng ở hơn 600 bệnh viện tại 29 quốc gia, điều này chưa được đếm độc lập. Bằng chứng công khai bao gồm Scotland, Anh, Ireland, Úc và châu Á.

## Bối cảnh chăm sóc

Chăm sóc cấp tính và ngoại trú là cốt lõi. Việc dùng trong sức khỏe tâm thần được báo cáo ở Scotland và Ireland. Chăm sóc cộng đồng và ban đầu không tìm thấy.

## So sánh

| Lĩnh vực | InterSystems TrakCare | Dự án này hiện nay |
|---|---|---|
| Phạm vi | Hệ thống bệnh viện, với lập lịch, y lệnh và quản lý sức khỏe tâm thần | Bộ khung: định danh, sự đồng ý, dị ứng, quan sát, chuyển tuyến, kiểm toán |
| Khả năng tương tác | FHIR, SMART on FHIR và các hồ sơ NHS (nhà cung cấp) | Đọc FHIR R4 và R5 cho ba tài nguyên; HL7 v2 ADT đầu vào |
| Di động và quyền truy cập của bệnh nhân | Tuyên bố ưu tiên di động (nhà cung cấp) | Bố cục di động và cổng bệnh nhân chưa được xây dựng |

## Hàm ý đối với dự án này

Các khó khăn được báo cáo khi đưa vào chạy tập trung vào chất lượng dữ liệu và báo cáo thời gian chờ, nên dữ liệu di chuyển cần được kiểm thử sớm. Việc triển khai theo từng hội đồng ở Scotland là một mô hình để áp dụng từng giai đoạn theo bối cảnh.

[Đọc toàn bộ ghi chú, kèm nguồn (bằng tiếng Anh)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/intersystems-trakcare/index.md) · [Tất cả các so sánh](@/so-sánh/)
