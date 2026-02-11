# 5.7. Kết thúc Java Virtual Machine

JVM thực thi mã trong các **thread** (§2.5). Một thread có thể là non-daemon thread, daemon thread hoặc shutdown hook. Chi tiết cách thread có trạng thái daemon và cách đăng ký shutdown hook xem đặc tả API của Thread và Runtime.

Thread **kết thúc** khi (i) method run hoàn tất bình thường, hoặc (ii) method run hoàn tất đột ngột và handler cho uncaught exception (§2.10) hoàn tất bình thường hoặc đột ngột. Khi không còn mã để chạy, thread đã hoàn thành và không còn current method (§2.5.1).

**JVM kết thúc** khi xảy ra một trong các tình huống:

1. Một thread gọi `System.exit` hoặc `Runtime.exit`, và mọi shutdown hook do JVM khởi chạy đã kết thúc.
2. Một thread gọi `Runtime.halt` (không khởi chạy shutdown hook).
3. Triển khai JVM nhận sự kiện ngoại vi yêu cầu kết thúc JVM và mọi shutdown hook do JVM khởi chạy đã kết thúc (ví dụ tín hiệu từ hệ điều hành).
4. Sự kiện ngoại vi mà triển khai JVM không thể xử lý (không khởi chạy shutdown hook; ví dụ lỗi nghiêm trọng trong process hoặc mất nguồn).

Khi JVM kết thúc, mọi daemon hoặc non-daemon thread chưa kết thúc sẽ không thực thi thêm mã Java; current method của thread không hoàn tất bình thường hay đột ngột. Nếu JVM kết thúc do thread gọi Runtime.halt trong khi shutdown hook đang chạy thì mọi shutdown hook chưa kết thúc cũng không thực thi thêm mã Java. Ứng dụng native có thể dùng JNI Invocation API để tạo và hủy JVM; chương trình Java thoát khi mọi non-daemon thread đã kết thúc (JLS §12.8). JVM không tự động “tắt” khi thread non-daemon cuối cùng kết thúc.
