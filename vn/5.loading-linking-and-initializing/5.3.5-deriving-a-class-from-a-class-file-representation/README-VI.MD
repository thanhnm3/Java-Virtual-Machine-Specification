# 5.3.5. Suy ra Class từ Biểu diễn Class File

Class loader cần sự phối hợp của JVM để **suy ra** (derive) và tạo class/interface từ biểu diễn nhị phân do loader cung cấp (§5.3.1, §5.3.2). Các bước suy ra class/interface C ký hiệu bởi N từ một biểu diễn được coi là class file, khi class loader L yêu cầu:

1. **Cho phép yêu cầu:** Nếu L đã được ghi nhận là initiating loader của class/interface ký hiệu bởi N → ném `LinkageError`. Nếu JVM đang trong quá trình suy ra class/interface ký hiệu bởi N theo yêu cầu của L → ném `ClassCircularityError`.

2. **Parse biểu diễn:** Nếu không phải cấu trúc ClassFile hợp lệ (§4.1, §4.8) → `ClassFormatError`. Phiên bản major/minor không hỗ trợ (§4.1) → `UnsupportedClassVersionError`. Biểu diễn không thực sự là class/interface tên N (ví dụ `this_class` khác N, hoặc `access_flags` có ACC_MODULE) → `NoClassDefFoundError`.

3. **Superclass:** Nếu C có direct superclass, resolve tham chiếu tượng trưng tới superclass theo §5.4.3.1 với L là defining loader của C. Interface phải có `Object` là direct superclass. Chỉ `Object` không có direct superclass. Nếu superclass thực ra là interface hoặc final class → `IncompatibleClassChangeError`. Nếu superclass có attribute PermittedSubclasses (§4.7.31) và C không nằm trong danh sách cho phép (hoặc vi phạm module/package) → `IncompatibleClassChangeError`. Nếu C có method ghi đè final method của superclass → `IncompatibleClassChangeError`.

4. **Superinterface:** Resolve tham chiếu tới từng direct superinterface theo §5.4.3.1. Nếu superinterface không phải interface hoặc vi phạm PermittedSubclasses/module/package → `IncompatibleClassChangeError`.

5. Nếu không có ngoại lệ ở bước 1–4: suy ra C thành công. JVM đánh dấu C có L là defining loader, ghi nhận L là initiating loader của C (§5.3.4), và tạo C trong method area (§2.5.4). Quá trình tải và tạo C chỉ hoàn tất khi mọi class loader tham gia (trực tiếp hoặc gián tiếp) đều trả về C; tùy hành vi user-defined class loader, quá trình vẫn có thể thất bại (§5.3.2).

Nếu có ngoại lệ ở bước 1–4 thì suy ra C thất bại với ngoại lệ đó. Các yêu cầu suy ra có thể được đưa ra đồng thời từ nhiều luồng, nhưng JVM đảm bảo xử lý tuần tự: chỉ một yêu cầu từ một class loader cho một tên được xử lý tại một thời điểm; các yêu cầu khác chờ. ClassLoader API cung cấp cơ chế đồng bộ và cache kết quả để tránh yêu cầu suy ra trùng lặp.
