# 3.8. Làm việc với thể hiện class

Thể hiện class JVM được tạo bằng lệnh **new** của JVM. Ở mức JVM, constructor xuất hiện như phương thức có tên do trình biên dịch cung cấp `<init>`, gọi là phương thức khởi tạo thể hiện (§2.9). Một class có thể có nhiều phương thức khởi tạo thể hiện tương ứng nhiều constructor. Sau khi thể hiện class được tạo và các biến instance (của class và mọi superclass) được khởi tạo về giá trị mặc định, một phương thức khởi tạo thể hiện của thể hiện mới được gọi. Ví dụ:

```java
Object create() {
    return new Object();
}
```

biên dịch thành:

```
Method java.lang.Object create()
0   new #1              // Class java.lang.Object
3   dup
4   invokespecial #4    // Method java.lang.Object.<init>()V
7   areturn
```

Thể hiện class được truyền và trả về (như kiểu reference) tương tự giá trị số, dù kiểu reference có bộ lệnh riêng. Ví dụ example() tạo MyObj, gọi silly(o), trả kết quả: new #2, dup, invokespecial #5 (MyObj.<init>), astore_1, aload_0, aload_1, invokevirtual #4 (silly), areturn. silly(MyObj) kiểm tra o != null rồi areturn tương ứng.

Field của thể hiện class (biến instance) được truy cập bằng getfield và putfield. Nếu i là biến instance kiểu int, setIt(value) và getIt() biên dịch thành:

```
Method void setIt(int)
0   aload_0
1   iload_1
2   putfield #4    // Field Example.i I
5   return

Method int getIt()
0   aload_0
1   getfield #4    // Field Example.i I
4   ireturn
```

Toán hạng putfield/getfield (chỉ mục run-time constant pool #4) không phải offset của field trong thể hiện class. Trình biên dịch sinh tham chiếu ký hiệu tới field, lưu trong run-time constant pool và được phân giải lúc chạy để xác định vị trí field trong đối tượng.
