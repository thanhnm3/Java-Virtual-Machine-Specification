# 2.9.3. Phương thức đa hình chữ ký

Một phương thức là *signature polymorphic* nếu tất cả đúng:

- Được khai báo trong class `java.lang.invoke.MethodHandle` hoặc `java.lang.invoke.VarHandle`.
- Có đúng một tham số hình thức kiểu `Object[]`.
- Có cờ ACC_VARARGS và ACC_NATIVE.

JVM xử lý đặc biệt các phương thức signature polymorphic trong lệnh invokevirtual (§invokevirtual), để thực hiện gọi method handle hoặc truy cập biến được tham chiếu bởi thể hiện `VarHandle`.

Method handle là tham chiếu kiểu mạnh động và thực thi trực tiếp tới phương thức/constructor/field nền hoặc thao tác cấp thấp tương tự (§5.4.3.5), có thể kèm biến đổi đối số hoặc giá trị trả về. Thể hiện `VarHandle` là tham chiếu kiểu mạnh động tới biến hoặc họ biến (static field, non-static field, phần tử mảng, thành phần cấu trúc off-heap). Xem package java.lang.invoke trong Java SE Platform API.
