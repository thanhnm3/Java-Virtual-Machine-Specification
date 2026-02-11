# Chương 6. Bộ lệnh của Java Virtual Machine

Một lệnh của Java Virtual Machine (JVM) gồm một **opcode** (mã thao tác) xác định thao tác cần thực hiện, theo sau là không hoặc nhiều **toán hạng** (operand) chứa các giá trị để thao tác. Chương này mô tả chi tiết định dạng của từng lệnh JVM và thao tác mà lệnh đó thực hiện.

**Ví dụ (Java):** Đoạn mã sau khi biên dịch sinh ra các lệnh JVM như `aload_0` (đẩy `this`), `invokevirtual` (gọi phương thức instance), `ireturn` (trả giá trị int). Xem thêm ví dụ Java và bytecode tương ứng tại Chương 3 (Biên dịch cho JVM).

```java
public class Demo {
    public int add(int a, int b) {
        return a + b;
    }
}
```
