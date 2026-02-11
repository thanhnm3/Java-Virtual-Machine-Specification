# 5.5. Khởi tạo (Initialization)

**Initialization** của class hoặc interface gồm gán giá trị từ attribute ConstantValue cho static field và thực thi class/interface initialization method `<clinit>` (§2.9.2).

**Ví dụ (Java):** Khi class được khởi tạo (ví dụ lần đầu truy cập hoặc tạo thể hiện), JVM gán giá trị cho static field rồi thực thi khối `static { ... }` — tương ứng phương thức `<clinit>`:

```java
public class InitExample {
    static int counter = 0;
    static {
        counter = 10;  // thực thi trong <clinit>
    }
}
```

Class hoặc interface C chỉ được khởi tạo do: (1) Thực thi một trong các lệnh new, getstatic, putstatic, invokestatic tham chiếu C (với new thì class cần khởi tạo là class do lệnh tham chiếu; với getstatic/putstatic/invokestatic là class/interface khai báo field/method đã resolve). (2) Lần gọi đầu tiên instance MethodHandle từ method handle resolution kind 2, 4, 6 hoặc 8 (ví dụ class của bootstrap method được khởi tạo khi bootstrap được gọi cho invokedynamic). (3) Gọi một số reflective method trong thư viện (§2.12). (4) Nếu C là class thì việc khởi tạo subclass của nó. (5) Nếu C là interface có method non-abstract, non-static thì việc khởi tạo class triển khai C. (6) C được chỉ định là initial class/interface khi JVM khởi động (§5.2).

Trước khi khởi tạo, class/interface phải đã được link (verified, prepared, và tùy chọn resolved). Do JVM đa luồng, initialization cần đồng bộ cẩn thận. Đặc tả mô tả procedure dùng **initialization lock** LC cho mỗi C: đồng bộ trên LC; nếu đang khởi tạo bởi luồng khác thì chờ; nếu đang khởi tạo bởi luồng hiện tại (đệ quy) thì release LC và hoàn tất bình thường; nếu đã khởi tạo xong thì không làm gì thêm; nếu trạng thái lỗi thì ném NoClassDefFoundError; ngược lại đánh dấu đang khởi tạo, release LC, rồi: gán giá trị ConstantValue cho static field theo thứ tự trong ClassFile; khởi tạo đệ quy superclass và superinterface có method non-abstract; bật/tắt assertion theo defining loader; thực thi `<clinit>` nếu có; đánh dấu đã khởi tạo hoặc lỗi và thông báo các luồng đang chờ. Chi tiết trạng thái và ngoại lệ (ExceptionInInitializerError, OutOfMemoryError) theo đặc tả. JVM có thể tối ưu bằng cách bỏ qua việc acquire lock khi đã xác định class đã khởi tạo, với điều kiện happens-before vẫn bảo toàn.
