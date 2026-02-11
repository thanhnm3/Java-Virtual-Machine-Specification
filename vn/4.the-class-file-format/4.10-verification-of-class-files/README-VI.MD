# 4.10. Xác minh Class File (Verification)

JVM không đảm bảo class file được tải do compiler “đáng tin” tạo ra hay đúng định dạng (ví dụ trình duyệt tải class file đã biên dịch). Thêm nữa, version skew: class đã biên dịch có thể không tương thích với thay đổi sau của superclass (method/field xóa hoặc đổi kiểu/modifier). Xem JLS Chương 13 Binary Compatibility.

Vì vậy JVM phải **tự xác minh** rằng class file thỏa ràng buộc cần thiết khi linking (§5.4). Verification lúc link giúp tăng hiệu năng: không cần kiểm tra mỗi lệnh lúc chạy (stack overflow/underflow, local variable, kiểu đối số).

Hai chiến lược: (1) **Verification by type checking** (§4.10.1): bắt buộc cho class file version ≥ 50.0. (2) **Verification by type inference** (§4.10.2): mọi triển khai JVM (trừ CLDC/Java Card) phải hỗ trợ để verify class file version &lt; 50.0. Cả hai chủ yếu áp dụng static và structural constraints §4.9 lên code array của Code attribute (§4.7.3). Ba kiểm tra thêm ngoài Code: final class không bị subclass; final method không bị override (§5.4.5); mọi class (trừ Object) có direct superclass.
