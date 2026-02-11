# 2.9.2. Phương thức khởi tạo class

Một class hoặc interface có tối đa một phương thức khởi tạo class/interface và được khởi tạo bởi JVM thông qua việc gọi phương thức đó (§5.5).

Một phương thức là *phương thức khởi tạo class/interface* nếu tất cả đúng:

- Có tên đặc biệt `<clinit>`.
- Có kiểu trả về void (§4.3.3).
- Trong class file phiên bản 51.0 trở lên: phương thức có cờ ACC_STATIC và không nhận đối số (§4.6).

Yêu cầu ACC_STATIC có từ Java SE 7; không nhận đối số từ Java SE 9. Trong class file phiên bản 50.0 trở xuống, phương thức void tên `<clinit>` được coi là phương thức khởi tạo class/interface bất kể ACC_STATIC hay việc nhận đối số.

Các phương thức khác tên `<clinit>` trong class file không phải phương thức khởi tạo class/interface. Chúng không bao giờ được JVM gọi, không thể được lệnh JVM nào gọi (§4.9.1) và bị từ chối bởi format checking (§4.6, §4.8).

Vì `<clinit>` không phải định danh hợp lệ trong Java, nó không thể dùng trực tiếp trong chương trình Java. Trình biên dịch Java sinh phương thức `<clinit>` từ khối khởi tạo tĩnh và khởi tạo static field trong mã nguồn.

**Ví dụ (Java):** Khối `static { ... }` và khởi tạo static field dưới đây được biên dịch thành mã trong phương thức khởi tạo class `<clinit>`:

```java
public class Example {
    static int counter = 0;
    static {
        counter = 10;
    }
}
```
