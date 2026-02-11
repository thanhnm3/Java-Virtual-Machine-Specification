# 5.3.1. Tải bằng Bootstrap Class Loader

Quy trình tải và tạo class hoặc interface không phải mảng C (ký hiệu bởi N) bằng **bootstrap class loader** như sau.

1. JVM kiểm tra xem bootstrap class loader đã được ghi nhận là initiating loader của class/interface ký hiệu bởi N chưa. Nếu có thì class/interface đó chính là C, không cần tải hay tạo thêm.

2. Nếu chưa, JVM gọi một method trên bootstrap class loader với đối số N. Để tải C, bootstrap class loader định vị một biểu diễn được coi là của C theo cách phụ thuộc nền tảng (thường qua hệ thống file phân cấp, tên class mã hóa trong đường dẫn file), rồi yêu cầu JVM suy ra class/interface C từ biểu diễn đó bằng bootstrap class loader và tạo C theo thuật toán §5.3.5.

3. Nếu không tìm thấy biểu diễn: bootstrap class loader ném `ClassNotFoundException`; quá trình tải và tạo C thất bại với `NoClassDefFoundError` mà cause là `ClassNotFoundException`.

4. Nếu tìm thấy nhưng việc suy ra C từ biểu diễn thất bại thì quá trình tải và tạo C thất bại vì lý do đó.

5. Ngược lại, quá trình tải và tạo C thành công.
