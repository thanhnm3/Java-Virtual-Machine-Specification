# 2.6.3. Liên kết động

Mỗi frame (§2.6) chứa tham chiếu tới run-time constant pool (§2.5.5) của kiểu phương thức hiện tại để hỗ trợ liên kết động mã phương thức. Mã class file của phương thức tham chiếu tới các phương thức cần gọi và biến cần truy cập qua tham chiếu ký hiệu. Liên kết động chuyển các tham chiếu phương thức ký hiệu thành tham chiếu phương thức cụ thể, tải class khi cần để phân giải ký hiệu chưa định nghĩa, và chuyển truy cập biến thành offset thích hợp trong cấu trúc lưu trữ gắn với vị trí lúc chạy của biến.

Việc liên kết muộn (late binding) phương thức và biến giúp thay đổi trong các class khác mà phương thức dùng ít gây vỡ mã hơn.
