# 2.5.6. Ngăn xếp phương thức native

Bản triển khai JVM có thể dùng ngăn xếp truyền thống (thường gọi "C stack") để hỗ trợ phương thức native (viết bằng ngôn ngữ khác Java). Ngăn xếp phương thức native cũng có thể được dùng bởi bản triển khai trình thông dịch cho bộ lệnh JVM bằng ngôn ngữ như C. Bản triển khai JVM không tải phương thức native và không dựa vào ngăn xếp truyền thống thì không bắt buộc cung cấp ngăn xếp phương thức native. Nếu có, ngăn xếp phương thức native thường được cấp theo từng luồng khi luồng được tạo.

Đặc tả cho phép ngăn xếp phương thức native có kích thước cố định hoặc mở rộng/thu nhỏ động. Nếu cố định, kích thước mỗi ngăn xếp có thể chọn độc lập khi tạo.

Bản triển khai JVM có thể cho phép điều khiển kích thước ban đầu và (khi kích thước thay đổi) kích thước tối đa/tối thiểu của ngăn xếp phương thức native.

**Điều kiện ngoại lệ:**

- Nếu luồng cần ngăn xếp phương thức native lớn hơn mức cho phép → JVM ném `StackOverflowError`.
- Nếu có thể mở rộng động mà mở rộng hoặc tạo ngăn xếp ban đầu cho luồng mới không đủ bộ nhớ → JVM ném `OutOfMemoryError`.
