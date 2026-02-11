# 2.5.5. Run-time constant pool

Run-time constant pool là biểu diễn lúc chạy, theo từng class hoặc interface, của bảng `constant_pool` trong class file (§4.4). Nó chứa nhiều loại hằng: từ literal số biết tại thời điểm biên dịch đến tham chiếu method và field phải được phân giải lúc chạy. Run-time constant pool đóng vai trò tương tự bảng ký hiệu của ngôn ngữ lập trình truyền thống, nhưng chứa phạm vi dữ liệu rộng hơn.

Mỗi run-time constant pool được cấp phát từ vùng phương thức của JVM (§2.5.4). Run-time constant pool của một class hoặc interface được xây dựng khi class/interface được tạo (§5.3) bởi JVM.

**Điều kiện ngoại lệ:** Khi tạo class hoặc interface, nếu việc xây run-time constant pool cần nhiều bộ nhớ hơn mức có trong vùng phương thức của JVM, JVM ném `OutOfMemoryError`.

Xem §5 (Loading, Linking, and Initializing) để biết thêm về việc xây run-time constant pool.
