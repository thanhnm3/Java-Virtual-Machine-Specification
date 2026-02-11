# 2.5.4. Vùng phương thức (Method Area)

Java Virtual Machine có một vùng phương thức (method area) dùng chung cho mọi luồng JVM. Vùng phương thức tương tự vùng lưu mã đã biên dịch của ngôn ngữ truyền thống hoặc đoạn "text" trong tiến trình hệ điều hành. Nó lưu các cấu trúc theo từng class như run-time constant pool, dữ liệu field và method, và mã của method và constructor, bao gồm các phương thức đặc biệt dùng khi khởi tạo class/interface và khởi tạo thể hiện (§2.9).

Vùng phương thức được tạo khi máy ảo khởi động. Dù về logic là phần của heap, bản triển khai đơn giản có thể chọn không thu gom rác hay nén vùng này. Đặc tả không bắt buộc vị trí vùng phương thức hay chính sách quản lý mã đã biên dịch. Vùng phương thức có thể có kích thước cố định hoặc mở rộng/thu nhỏ theo nhu cầu. Bộ nhớ không cần liên tục.

Bản triển khai JVM có thể cho phép điều khiển kích thước ban đầu của vùng phương thức, và (khi kích thước thay đổi) điều khiển kích thước tối đa và tối thiểu.

**Điều kiện ngoại lệ:** Nếu không thể cấp đủ bộ nhớ trong vùng phương thức cho yêu cầu cấp phát, JVM ném `OutOfMemoryError`.
