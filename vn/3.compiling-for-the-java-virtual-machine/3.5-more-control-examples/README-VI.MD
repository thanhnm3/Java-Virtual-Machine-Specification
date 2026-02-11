# 3.5. Thêm ví dụ điều khiển

Biên dịch câu lệnh for đã được trình bày ở §3.2. Hầu hết cấu trúc điều khiển khác của Java (if-then-else, do, while, break, continue) cũng được biên dịch theo cách hiển nhiên. Biên dịch switch xem §3.10; ngoại lệ §3.12; finally §3.13.

Ví dụ thêm: vòng while được biên dịch theo cách hiển nhiên, dù lệnh chuyển điều khiển cụ thể do JVM cung cấp thay đổi theo kiểu dữ liệu. Như thường lệ, kiểu int được hỗ trợ nhiều hơn:

```java
void whileInt() {
    int i = 0;
    while (i < 100) {
        i++;
    }
}
```

biên dịch thành:

```
Method void whileInt()
0   iconst_0
1   istore_1
2   goto 8
5   iinc 1 1
8   iload_1
9   bipush 100
11  if_icmplt 5
14  return
```

Lưu ý: kiểm tra của while (thực hiện bằng if_icmplt) nằm ở cuối mã JVM của vòng lặp. Đặt kiểm tra ở cuối buộc phải dùng goto để tới kiểm tra trước lần lặp đầu; nếu kiểm tra thất bại và thân vòng không chạy thì lệnh thừa này bị lãng phí. Tuy nhiên vòng while thường dùng khi thân vòng được kỳ vọng chạy nhiều lần; với các lần lặp sau, đặt kiểm tra ở cuối tiết kiệm một lệnh JVM mỗi vòng (nếu kiểm tra ở đầu thì thân vòng cần goto về đầu).

Cấu trúc điều khiển với kiểu dữ liệu khác biên dịch tương tự nhưng phải dùng lệnh có sẵn cho kiểu đó, dẫn tới mã kém hiệu quả hơn vì cần nhiều lệnh JVM. Ví dụ whileDouble() với double: dùng dconst_0, dstore_1, goto 9, dload_1, dconst_1, dadd, dstore_1, dload_1, ldc2_w #4 (100.1), dcmpg, iflt 5, return. Mỗi kiểu dấu phẩy động có hai lệnh so sánh (fcmpl/fcmpg cho float, dcmpl/dcmpg cho double); hai biến thể khác nhau chỉ ở cách xử lý NaN. NaN không có thứ tự (§2.3.2) nên mọi so sánh dấu phẩy động “thất bại” nếu một toán hạng là NaN. Trình biên dịch chọn biến thể lệnh so sánh cho kiểu thích hợp sao cho kết quả giống nhau dù so sánh thất bại trên giá trị không phải NaN hay gặp NaN.

Ví dụ lessThan100(double): d < 100.0 → return 1, else → return -1. Biên dịch dùng dload_1, ldc2_w #4 (100.0), dcmpg (đẩy 1 nếu d là NaN hoặc d > 100.0; đẩy 0 nếu d == 100.0), ifge 10, iconst_1, ireturn, 10: iconst_m1, ireturn. Nếu d không phải NaN và d < 100.0 thì dcmpg đẩy -1 và ifge không nhánh. Nếu d > 100.0 hoặc NaN thì dcmpg đẩy 1 và ifge nhánh. Lệnh dcmpl cho hiệu quả tương tự khi so sánh đảo ngược (greaterThan100). Nhờ có cả dcmpg và dcmpl, không cần thêm công việc để phát hiện NaN.
