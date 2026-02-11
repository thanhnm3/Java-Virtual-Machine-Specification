# 2.12. Thư viện class

Java Virtual Machine phải cung cấp đủ hỗ trợ để triển khai thư viện class của nền tảng Java SE. Một số class trong các thư viện này không thể triển khai nếu không có sự phối hợp của JVM.

Các class có thể cần hỗ trợ đặc biệt từ JVM gồm những class hỗ trợ:

- **Reflection** — ví dụ các class trong package java.lang.reflect và class Class.
- **Tải và tạo class/interface** — ví dụ rõ ràng nhất là class ClassLoader.
- **Liên kết và khởi tạo class/interface** — các class ví dụ trên cũng thuộc nhóm này.
- **Hệ thống module** — ví dụ class ModuleLayer.
- **Đa luồng** — ví dụ class Thread.
- **Tham chiếu yếu** — ví dụ các class trong package java.lang.ref.

Danh sách trên mang tính minh họa. Chi tiết xem đặc tả thư viện class Java SE Platform.
