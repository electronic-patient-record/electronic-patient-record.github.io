# Hướng dẫn

Cách tải mã về và chạy một lần đối chiếu bệnh nhân.

Các bước dùng dữ liệu mẫu. Đừng dùng dữ liệu bệnh nhân thật. Bạn cần [Git](https://git-scm.com/) và [Rust](https://rustup.rs/); kho mã cố định phiên bản Rust, và phiên bản đúng sẽ tự cài.

## Bước 1: lấy mã

```sh
git clone https://github.com/electronic-patient-record/electronic-patient-record.git
cd electronic-patient-record/electronic-patient-record-matcher-with-rust
```

## Bước 2: tạo hai hồ sơ

Đối chiếu bệnh nhân đánh giá xem hai hồ sơ có chỉ cùng một người hay không. Tạo một tệp tên là `a.json`:

```json
{"names":[{"family":"Rivers","given":["Morgan"]}],"birth_date":"1980-02-14"}
```

Tạo một tệp tên là `b.json` có lỗi gõ trong tên:

```json
{"names":[{"family":"Rivers","given":["Morgen"]}],"birth_date":"1980-02-14"}
```

## Bước 3: chạy bộ đối chiếu

```sh
cargo run -- a.json b.json
```

Đầu ra gồm một quyết định và một kết quả cho từng trường:

```json
{ "score": 0.98, "decision": "auto_link", "fields": [
  { "field": "family_name", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "given_name", "similarity": 0.93, "note": "similarity 0.93" },
  { "field": "birth_date", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "sex", "similarity": null, "note": "sex unknown on one or both records" }
] }
```

Đầu ra ở trên đã được rút gọn. Trường `sex` bị thiếu, nên độ tương đồng của nó là `null` và nó bị loại khỏi điểm.

## Bước 4: bỏ một trường

Xóa trường `"birth_date"` khỏi `b.json`, giữ cho JSON hợp lệ, rồi chạy lại. Tên vẫn khớp và điểm vẫn cao, nhưng quyết định đổi thành `review`, tức là cần một người kiểm tra. `conflicts` cho biết lý do: `birth date not available to confirm the link`.

Các ngưỡng này chưa được xác nhận.

## Bước 5: chạy kiểm thử

```sh
cargo test
```

## Bước 6: các bước tiếp theo

- **Giao diện cho bác sĩ lâm sàng:** trong `electronic-patient-record-ui-with-svelte`, chạy `pnpm install` rồi `pnpm dev`. Cần Node 26 và pnpm, cùng API cho dữ liệu trực tiếp.
- **API:** nó bắt buộc đăng nhập, nên cần một nhà cung cấp danh tính. [README](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/README.md) có các lệnh, và [Keycloak cho phát triển](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/operations/keycloak/README.md) có phần còn lại.
- **Đặc tả:** bắt đầu từ [mục lục](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/index.md).
- **Đóng góp:** xem [giới thiệu](@/giới-thiệu/).
