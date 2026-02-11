# 3.4. Truy cập run-time constant pool

Nhiều hằng số, cũng như đối tượng, field và method, được truy cập qua run-time constant pool của class hiện tại. Truy cập đối tượng xem sau (§3.8). Dữ liệu kiểu int, long, float, double và tham chiếu tới thể hiện class String được quản lý bằng các lệnh ldc, ldc_w và ldc2_w.

ldc và ldc_w dùng để truy cập giá trị trong run-time constant pool (kể cả thể hiện String) có kiểu khác double và long. ldc_w chỉ dùng thay ldc khi có nhiều mục trong constant pool và cần chỉ mục lớn hơn. ldc2_w dùng để truy cập mọi giá trị kiểu double và long; không có biến thể không-wide.

Hằng nguyên kiểu byte, char, short và giá trị int nhỏ có thể được biên dịch bằng bipush, sipush hoặc iconst_<i> (§3.2). Một số hằng dấu phẩy động nhỏ có thể dùng fconst_<f> và dconst_<d>.

Trong mọi trường hợp việc biên dịch khá trực tiếp. Ví dụ các hằng trong:

```java
void useManyNumeric() {
    int i = 100;
    int j = 1000000;
    long l1 = 1;
    long l2 = 0xffffffff;
    double d = 2.2;
    ...do some calculations...
}
```

được thiết lập như sau:

```
Method void useManyNumeric()
0   bipush 100   // Đẩy hằng int nhỏ bằng bipush
2   istore_1
3   ldc #1       // Đẩy hằng int lớn (1000000) bằng ldc
5   istore_2
6   lconst_1     // Giá trị long rất nhỏ dùng lconst_1 nhanh
7   lstore_3
8   ldc2_w #6    // Đẩy long 0xffffffff (tức int -1)
                 // Mọi hằng long có thể đẩy bằng ldc2_w
11  lstore 5
13  ldc2_w #8    // Đẩy hằng double 2.200000
                 // Giá trị double không phổ biến cũng đẩy bằng ldc2_w
16  dstore 7
...do those calculations...
```
