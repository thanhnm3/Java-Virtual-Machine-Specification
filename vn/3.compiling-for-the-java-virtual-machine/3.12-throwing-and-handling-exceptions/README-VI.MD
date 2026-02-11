# 3.12. Ném và xử lý ngoại lệ

Ngoại lệ được ném từ chương trình bằng từ khóa **throw**. Biên dịch đơn giản:

```java
void cantBeZero(int i) throws TestExc {
    if (i == 0) {
        throw new TestExc();
    }
}
```

Biên dịch thành: iload_1, ifne 12, new #1, dup, invokespecial #7 (TestExc.<init>), athrow, 12: return.

Biên dịch try-catch trực tiếp:

```java
void catchOne() {
    try {
        tryItOut();
    } catch (TestExc e) {
        handleExc(e);
    }
}
```

Biên dịch: khối try như bình thường (aload_0, invokevirtual #6 tryItOut, return); tiếp theo là mã cho catch: astore_1 (lưu giá trị ném vào biến 1), aload_0, aload_1, invokevirtual #5 (handleExc), return. Bảng exception: From 0 To 4 Target 5 Type TestExc. Nếu không ném ngoại lệ trong try thì tryItOut được gọi và catchOne return bình thường. Có catch khiến trình biên dịch sinh mục bảng exception (§2.10, §4.7.3). Nếu thể hiện TestExc được ném giữa offset 0 và 4 thì điều khiển chuyển tới index 5 (khối catch). Nếu giá trị ném không phải thể hiện TestExc thì catch của catchOne không xử lý được và giá trị được ném lại cho người gọi catchOne.

try có nhiều catch:

```java
void catchTwo() {
    try {
        tryItOut();
    } catch (TestExc1 e) {
        handleExc(e);
    } catch (TestExc2 e) {
        handleExc(e);
    }
}
```

Mã JVM cho từng catch nối liền nhau và thêm mục vào bảng exception. Nếu giá trị ném khớp tham số của một hoặc nhiều catch thì catch đầu tiên (trong cùng) được chọn. try-catch lồng nhau biên dịch tương tự try có nhiều catch; sự lồng nhau chỉ thể hiện trong bảng exception. JVM không bắt buộc nesting hay thứ tự mục bảng (§2.10); trình biên dịch có thể sắp thứ tự mục bảng sao cho handler khớp đầu tiên tương ứng catch trong cùng. Khoảng catch bao gồm đầu "from", loại trừ đầu "to" (§4.7.3).
