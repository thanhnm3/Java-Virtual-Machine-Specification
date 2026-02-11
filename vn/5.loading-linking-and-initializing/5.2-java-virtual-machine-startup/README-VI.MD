# 5.2. Khởi động Java Virtual Machine

JVM khởi động bằng cách tạo một class hoặc interface ban đầu qua **bootstrap class loader** (§5.3.1) hoặc **user-defined class loader** (§5.3.2). Sau đó JVM liên kết (link) class/interface ban đầu đó, khởi tạo nó và gọi phương thức `public static void main(String[])`. Việc gọi phương thức này điều khiển toàn bộ phần thực thi tiếp theo. Khi thực thi các lệnh JVM của `main`, có thể xảy ra thêm việc liên kết (và do đó tạo) thêm class/interface cũng như gọi thêm method.

**Ví dụ (Java):** Khi chạy `java com.example.App`, JVM tải class có điểm vào `main`, link và khởi tạo, rồi gọi `App.main(String[])`:

```java
package com.example;

public class App {
    public static void main(String[] args) {
        // điểm vào ứng dụng; JVM gọi phương thức này sau khi khởi tạo class App
    }
}
```

Khi chạy `java com.example.App`, JVM thường dùng bootstrap class loader để tải class `com.example.App`, link và khởi tạo nó, rồi gọi `App.main(String[])`; từ đó ứng dụng chạy và có thể tải thêm class khác.

Class hoặc interface ban đầu được chỉ định theo cách phụ thuộc triển khai — chẳng hạn tham số dòng lệnh, hoặc class do bản thân JVM cung cấp để thiết lập class loader rồi tải ứng dụng. Các lựa chọn khác đều được miễn là thỏa đoạn đặc tả trên.
