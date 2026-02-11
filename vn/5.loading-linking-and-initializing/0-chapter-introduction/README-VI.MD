# Chương 5. Tải, Liên kết và Khởi tạo

Java Virtual Machine tải, liên kết và khởi tạo class cũng như interface một cách động. **Tải** (loading) là quá trình tìm biểu diễn nhị phân của một class hoặc interface theo tên và tạo class/interface từ biểu diễn đó. **Liên kết** (linking) là quá trình đưa class hoặc interface vào trạng thái runtime của JVM để có thể thực thi. **Khởi tạo** (initialization) của class hoặc interface là việc thực thi phương thức khởi tạo `<clinit>` (§2.9.2).

Trong chương này: §5.1 mô tả cách JVM suy ra các tham chiếu tượng trưng từ biểu diễn nhị phân; §5.2 giải thích cách các quá trình tải, liên kết và khởi tạo được JVM khởi xướng; §5.3 quy định cách class loader tải biểu diễn nhị phân và tạo class/interface; §5.4 mô tả linking; §5.5 chi tiết cách khởi tạo class và interface; §5.6 giới thiệu việc gắn (binding) native method; §5.7 mô tả thời điểm JVM kết thúc.
