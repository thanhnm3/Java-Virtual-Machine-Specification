# 5.3.3. Tạo Class Mảng (Array Classes)

Các bước tạo **array class** C ký hiệu bởi tên N, kết hợp với class loader L (L có thể là bootstrap class loader hoặc user-defined), như sau.

1. JVM kiểm tra xem L đã được ghi nhận là initiating loader của một array class có cùng component type với N chưa. Nếu có thì class đó là C, không cần tạo thêm.

2. Nếu chưa:
   - Nếu **component type** là reference type: áp dụng đệ quy quy trình §5.3 với L để tải và tạo component type của C.
   - JVM tạo array class mới với component type và số chiều đã chỉ định.
   - Nếu component type là reference type, JVM đánh dấu C có defining loader của component type làm defining loader; ngược lại (primitive) JVM đánh dấu C có bootstrap class loader làm defining loader.
   - JVM ghi nhận L là initiating loader của C (§5.3.4).

3. Khả năng truy cập (accessibility) của array class: nếu component type là reference type thì theo accessibility của component type (§5.4.4); ngược lại array class có thể truy cập bởi mọi class và interface.

**Ví dụ:** Tạo `String[]`: trước hết đảm bảo `String` đã được tải; sau đó JVM tạo array class với component type là `String`, defining loader của `String[]` là defining loader của `String`.
