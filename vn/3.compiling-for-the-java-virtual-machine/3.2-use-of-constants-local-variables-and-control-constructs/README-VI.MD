# 3.2. Sử dụng hằng, biến cục bộ và cấu trúc điều khiển

Mã Java Virtual Machine thể hiện một tập đặc trưng chung do thiết kế và cách dùng kiểu của JVM. Trong ví dụ đầu ta gặp nhiều đặc trưng này và xem xét chi tiết.

Phương thức spin chỉ lặp 100 lần quanh vòng for rỗng:

```java
void spin() {
    int i;
    for (i = 0; i < 100; i++) {
        ;    // Thân vòng lặp rỗng
    }
}
```

Trình biên dịch có thể biên dịch spin thành:

```
0   iconst_0       // Đẩy hằng int 0
1   istore_1       // Lưu vào biến cục bộ 1 (i=0)
2   goto 8         // Lần đầu không tăng
5   iinc 1 1       // Tăng biến cục bộ 1 lên 1 (i++)
8   iload_1        // Đẩy biến cục bộ 1 (i)
9   bipush 100     // Đẩy hằng int 100
11  if_icmplt 5    // So sánh và lặp nếu nhỏ hơn (i < 100)
14  return         // Trả void khi xong
```

JVM định hướng ngăn xếp: hầu hết thao tác lấy một hoặc nhiều toán hạng từ ngăn xếp toán hạng của frame hiện tại hoặc đẩy kết quả lên ngăn xếp. Mỗi lần gọi phương thức tạo frame mới, cùng với ngăn xếp toán hạng và tập biến cục bộ mới (§2.6). Tại mỗi thời điểm có thể có nhiều frame và nhiều ngăn xếp toán hạng trên mỗi luồng, tương ứng nhiều lời gọi phương thức lồng nhau. Chỉ ngăn xếp toán hạng trong frame hiện tại đang hoạt động.

Bộ lệnh JVM phân biệt kiểu toán hạng bằng bytecode riêng cho từng kiểu dữ liệu. Phương thức spin chỉ thao tác trên giá trị kiểu int; các lệnh trong mã biên dịch (iconst_0, istore_1, iinc, iload_1, if_icmplt) đều chuyên cho int.

Hai hằng 0 và 100 trong spin được đẩy lên ngăn xếp bằng hai lệnh khác nhau: 0 dùng iconst_0 (một trong họ iconst_<i>), 100 dùng bipush (lấy giá trị làm toán hạng tức thì). JVM tận dụng khả năng cao của một số toán hạng (hằng int -1, 0, 1, 2, 3, 4, 5) bằng cách đưa chúng ngầm vào opcode; iconst_0 không cần lưu hay giải mã toán hạng. Dùng bipush 0 cũng đúng nhưng làm mã dài thêm một byte và máy ảo đơn giản phải tốn thêm thời gian lấy/giải mã toán hạng mỗi vòng lặp.

Biến int i trong spin lưu ở biến cục bộ JVM 1. Vì hầu hết lệnh JVM thao tác trên giá trị lấy từ ngăn xếp chứ không trực tiếp trên biến cục bộ, các lệnh chuyển giá trị giữa biến cục bộ và ngăn xếp rất phổ biến. Trong spin, istore_1 và iload_1 chuyển giá trị tới/và từ biến cục bộ 1. Việc dùng (và tái dùng) biến cục bộ là trách nhiệm của người viết trình biên dịch; lệnh load/store chuyên biệt khuyến khích tái dùng biến cục bộ tối đa — mã gọn hơn, nhanh hơn, tốn ít chỗ trong frame.

Lệnh iinc tăng nội dung biến cục bộ bằng giá trị có dấu 1 byte; trong spin nó tăng biến 1 lên 1. iinc rất tiện khi triển khai vòng lặp. Vòng for của spin chủ yếu thực hiện bằng:

```
5   iinc 1 1       // Tăng biến cục bộ 1 lên 1 (i++)
8   iload_1        // Đẩy biến cục bộ 1 (i)
9   bipush 100     // Đẩy hằng int 100
11  if_icmplt 5    // So sánh và lặp nếu nhỏ hơn (i < 100)
```

bipush đẩy 100 lên ngăn xếp, if_icmplt lấy giá trị đó và so sánh với i; nếu i < 100 thì chuyển điều khiển tới index 5; không thì sang lệnh sau if_icmplt.

**Ví dụ dùng double:** Nếu dùng double thay int cho biến vòng lặp:

```java
void dspin() {
    double i;
    for (i = 0.0; i < 100.0; i++) {
        ;    // Thân vòng lặp rỗng
    }
}
```

mã biên dịch sẽ dùng các lệnh chuyên cho double (dconst_0, dstore_1, dload_1, dconst_1, dadd, dstore_1, ldc2_w #4, dcmpg, iflt 5). Giá trị double chiếm hai biến cục bộ, chỉ truy cập bằng chỉ số nhỏ hơn. Ví dụ doubleLocals(d1, d2) return d1+d2 biên dịch thành dload_1, dload_3, dadd, dreturn; các cặp biến cục bộ lưu double không được thao tác từng biến riêng lẻ.

Opcode 1 byte khiến mã biên dịch rất gọn nhưng bộ lệnh phải nhỏ. JVM không hỗ trợ đồng đều mọi kiểu (không hoàn toàn trực giao, Bảng 2.11.1-A). So sánh int trong for của spin có thể dùng một lệnh if_icmplt; với double không có lệnh nhánh có điều kiện trực tiếp, nên dspin dùng dcmpg rồi iflt. JVM hỗ trợ trực tiếp nhất cho kiểu int.

**Ví dụ dùng short:** spin viết với short phải biên dịch dùng lệnh thao tác trên kiểu khác (thường int), chuyển đổi short↔int khi cần để kết quả nằm trong khoảng short:

```
Method void sspin()
0   iconst_0
1   istore_1
2   goto 10
5   iload_1        // short được coi như int
6   iconst_1
7   iadd
8   i2s            // Cắt int thành short
9   istore_1
10  iload_1
11  bipush 100
13  if_icmplt 5
16  return
```

Thiếu hỗ trợ trực tiếp cho byte, char, short không quá phiền vì giá trị các kiểu đó được nâng lên int nội bộ; thao tác có thể dùng lệnh int, chỉ thêm chi phí cắt giá trị về khoảng hợp lệ. Kiểu long và dấu phẩy động có mức hỗ trợ trung gian, thiếu đủ bộ lệnh chuyển điều khiển có điều kiện.
