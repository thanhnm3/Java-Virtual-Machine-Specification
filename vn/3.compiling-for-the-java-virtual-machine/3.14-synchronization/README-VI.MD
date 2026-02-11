# 3.14. Đồng bộ hóa

Đồng bộ hóa trong Java Virtual Machine được triển khai bằng vào và ra monitor, tường minh (monitorenter, monitorexit) hoặc ngầm (lệnh gọi và return phương thức).

Với mã Java, dạng đồng bộ phổ biến nhất là phương thức synchronized. Phương thức synchronized thường không triển khai bằng monitorenter/monitorexit mà chỉ được đánh dấu trong run-time constant pool bằng cờ ACC_SYNCHRONIZED, do lệnh gọi phương thức kiểm tra (§2.11.10).

Lệnh monitorenter và monitorexit cho phép biên dịch câu lệnh synchronized:

```java
void onlyMe(Foo f) {
    synchronized (f) {
        doSomething();
    }
}
```

Biên dịch: aload_1, dup, astore_2 (lưu bản sao f), monitorenter, aload_0, invokevirtual #5 (doSomething), aload_2, monitorexit, goto 18, return; handler cho mọi throw (From 4 To 10 Target 13): astore_3, aload_2, monitorexit, aload_3, athrow. Bảng exception có thêm From 13 To 16 Target 13 Type any để đảm bảo monitorexit được gọi ngay cả khi ném trong handler.

Trình biên dịch đảm bảo tại mọi lúc hoàn tất lời gọi phương thức, với mỗi monitorenter đã thực thi sẽ có monitorexit tương ứng đã thực thi — dù hoàn tất bình thường (§2.6.4) hay đột ngột (§2.6.5). Để ghép đúng monitorenter/monitorexit khi hoàn tất đột ngột, trình biên dịch sinh exception handler (§2.10) khớp mọi ngoại lệ và mã handler thực thi các lệnh monitorexit cần thiết.
