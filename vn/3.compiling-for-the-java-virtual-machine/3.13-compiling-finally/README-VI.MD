# 3.13. Biên dịch finally

(Phần này giả định trình biên dịch sinh class file phiên bản 50.0 trở xuống để có thể dùng lệnh jsr. Xem thêm §4.10.2.5.)

Biên dịch try-finally tương tự try-catch. Trước khi chuyển điều khiển ra ngoài try (dù bình thường hay đột ngột do ngoại lệ), khối finally phải được thực thi trước.

```java
void tryFinally() {
    try {
        tryItOut();
    } finally {
        wrapItUp();
    }
}
```

Biên dịch: đầu try aload_0, invokevirtual #6 (tryItOut); sau try jsr 14 (gọi khối finally), return; handler cho mọi throw: astore_1, jsr 14, aload_1, athrow; đầu khối finally (index 14): astore_2, aload_0, invokevirtual #5 (wrapItUp), ret 2. Bảng exception: From 0 To 4 Target 8 Type any. Điều khiển ra khỏi try có bốn cách: rơi qua cuối khối, return, break/continue, hoặc ném ngoại lệ. jsr 14 thực hiện "gọi subroutine" tới mã finally; jsr đẩy địa chỉ lệnh kế sau (return tại 7) lên ngăn xếp rồi nhảy; astore_2 lưu địa chỉ vào biến 2; khi finally hoàn tất, ret lấy địa chỉ từ biến 2 và tiếp tục tại đó. Try có finally được biên dịch với exception handler đặc biệt xử lý mọi ngoại lệ ném trong try; nếu tryItOut ném ngoại lệ thì handler đặc biệt chạy tại index 8, lưu giá trị ném vào biến 1, jsr gọi finally, rồi aload_1 và athrow ném lại.

Try vừa có catch vừa có finally phức tạp hơn:

```java
void tryCatchFinally() {
    try {
        tryItOut();
    } catch (TestExc e) {
        handleExc(e);
    } finally {
        wrapItUp();
    }
}
```

Sau try goto 16 (tới jsr finally); handler TestExc tại 7: astore_3, aload_0, aload_3, invokevirtual #6 (handleExc), goto 16; handler "any" tại 20: astore_1, jsr 26, aload_1, athrow; khối finally tại 26: astore_2, aload_0, invokevirtual #5 (wrapItUp), ret 2. Bảng exception: 0–4→7 TestExc; 0–16→20 any. Hoàn tất bình thường: goto 4 nhảy tới jsr finally, finally chạy, return tại 19. Nếu tryItOut ném TestExc thì handler tại 7 gọi handleExc rồi cùng jsr finally. Nếu ném giá trị không phải TestExc hoặc handleExc ném thì handler tại 20 lưu giá trị, gọi finally, rồi ném lại. Nếu finally ném giá trị mới thì finally bị hủy và tryCatchFinally hoàn tất đột ngột với giá trị mới.
