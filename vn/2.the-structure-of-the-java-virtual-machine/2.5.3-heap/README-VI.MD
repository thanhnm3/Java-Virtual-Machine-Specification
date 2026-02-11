# 2.5.3. Heap

Java Virtual Machine có một heap dùng chung cho mọi luồng JVM. Heap là vùng dữ liệu lúc chạy từ đó cấp phát bộ nhớ cho mọi thể hiện class và mảng.

Heap được tạo khi máy ảo khởi động. Bộ nhớ heap cho đối tượng được thu hồi bởi hệ thống quản lý bộ nhớ tự động (garbage collector); đối tượng không bao giờ được giải phóng tường minh. JVM không giả định loại hệ thống quản lý bộ nhớ cụ thể; kỹ thuật quản lý do người triển khai chọn theo yêu cầu hệ thống. Heap có thể có kích thước cố định hoặc mở rộng theo nhu cầu và thu nhỏ nếu heap lớn hơn không còn cần. Bộ nhớ heap không cần liên tục.

Bản triển khai JVM có thể cho phép điều khiển kích thước ban đầu của heap, và (nếu heap có thể mở rộng/thu nhỏ động) điều khiển kích thước heap tối đa và tối thiểu.

**Điều kiện ngoại lệ:** Nếu tính toán cần thêm heap hơn mức hệ thống quản lý bộ nhớ có thể cung cấp, JVM ném `OutOfMemoryError`.
