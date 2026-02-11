# 2.9.1. Phương thức khởi tạo thể hiện

Một class có không hoặc nhiều phương thức khởi tạo thể hiện; mỗi phương thức thường tương ứng với một constructor viết bằng Java.

Một phương thức là *phương thức khởi tạo thể hiện* nếu tất cả đúng:

- Được định nghĩa trong class (không phải interface).
- Có tên đặc biệt `<init>`.
- Có kiểu trả về void (§4.3.3).

Trong class, mọi phương thức không void tên `<init>` không phải phương thức khởi tạo thể hiện. Trong interface, mọi phương thức tên `<init>` không phải phương thức khởi tạo thể hiện. Các phương thức đó không thể được bất kỳ lệnh JVM nào gọi (§4.4.2, §4.9.2) và bị từ chối bởi format checking (§4.6, §4.8).

Khai báo và sử dụng phương thức khởi tạo thể hiện bị ràng buộc bởi JVM. Về khai báo: access_flags và mảng code bị ràng buộc (§4.6, §4.9.2). Về sử dụng: phương thức khởi tạo thể hiện chỉ có thể được gọi bởi lệnh invokespecial trên thể hiện class chưa khởi tạo (§4.10.1.9).

Vì tên `<init>` không phải định danh hợp lệ trong Java, nó không thể dùng trực tiếp trong chương trình Java. Trình biên dịch Java sinh phương thức `<init>` từ constructor trong mã nguồn.

**Ví dụ (Java):** Constructor sau được biên dịch thành phương thức khởi tạo thể hiện có tên `<init>` và descriptor `(I)V`:

```java
public class MyClass {
    public MyClass(int x) {
        // thân constructor
    }
}
```
