# 5.3.2. Tải bằng User-Defined Class Loader

Quy trình tải và tạo class hoặc interface không phải mảng C (ký hiệu bởi N) bằng **user-defined class loader** L như sau.

1. JVM kiểm tra xem L đã được ghi nhận là initiating loader của class/interface ký hiệu bởi N chưa. Nếu có thì class/interface đó là C, không cần tải hay tạo thêm.

2. Nếu chưa, JVM gọi method `loadClass` của lớp `ClassLoader` trên L với tên N. L phải thực hiện một trong hai thao tác:

   - **Tải trực tiếp:** Lấy mảng byte được coi là biểu diễn C dạng cấu trúc ClassFile (§4.1), rồi gọi `defineClass` của `ClassLoader`. Gọi `defineClass` khiến JVM suy ra và tạo C từ mảng byte với L theo §5.3.5. L nên dùng kết quả của `defineClass` làm kết quả của `loadClass`.
   - **Tải gián tiếp:** Ủy quyền tải C cho class loader khác L' bằng cách truyền N cho một method trên L' (thường là `loadClass`). L dùng kết quả method đó làm kết quả của `loadClass`.

3. Quy tắc chung: không tìm thấy biểu diễn → L phải ném `ClassNotFoundException`, quá trình thất bại với `NoClassDefFoundError`; tìm thấy nhưng suy ra C thất bại → thất bại vì lý do đó; ném ngoại lệ khác `ClassNotFoundException` → thất bại vì ngoại lệ đó.

4. Nếu `loadClass` trên L có kết quả: nếu null hoặc class/interface có tên khác N thì kết quả bị loại và quá trình thất bại với `NoClassDefFoundError`; ngược lại kết quả là C đã tạo, JVM ghi nhận L là initiating loader của C (§5.3.4), quá trình thành công.

Từ JDK 1.1, triển khai JVM của Oracle gọi `loadClass` một đối số để tải class/interface; từ JDK 1.1 trở đi JVM tự link class/interface đã tải, không dựa vào class loader.

**Ví dụ (Java):** User-defined class loader kế thừa `ClassLoader` và override `findClass` để tải class từ nguồn tùy ý (ví dụ mảng byte); JVM gọi `loadClass` trên loader này khi cần tải class do loader khởi xướng:

```java
public class MyClassLoader extends ClassLoader {
    @Override
    protected Class<?> findClass(String name) throws ClassNotFoundException {
        byte[] bytes = loadClassBytes(name);  // lấy byte class từ đâu đó
        return defineClass(name, bytes, 0, bytes.length);
    }
}
```
