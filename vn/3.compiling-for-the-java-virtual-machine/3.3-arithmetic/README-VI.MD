# 3.3. Số học

Java Virtual Machine thường thực hiện số học trên ngăn xếp toán hạng. (Ngoại lệ là lệnh iinc, tăng trực tiếp giá trị biến cục bộ.) Ví dụ, phương thức align2grain căn giá trị int theo lũy thừa 2 cho trước:

```java
int align2grain(int i, int grain) {
    return ((i + grain-1) & ~(grain-1));
}
```

Toán hạng của phép số học được lấy từ ngăn xếp toán hạng, kết quả được đẩy lại lên ngăn xếp. Kết quả tính toán con có thể dùng làm toán hạng của tính toán bao ngoài. Ví dụ, tính ~(grain-1) được xử lý bởi:

```
5   iload_2        // Đẩy grain
6   iconst_1       // Đẩy hằng int 1
7   isub           // Trừ; đẩy kết quả
8   iconst_m1      // Đẩy hằng int -1
9   ixor           // XOR; đẩy kết quả
```

Trước hết grain-1 được tính từ biến cục bộ 2 và hằng 1; hai toán hạng được lấy ra, hiệu được đẩy lại và ngay lập tức dùng làm một toán hạng của ixor. (Nhắc lại: ~x == -1^x.) Tương tự, kết quả ixor trở thành toán hạng cho lệnh iand tiếp theo.

Mã cho toàn bộ phương thức:

```
Method int align2grain(int,int)
0   iload_1
1   iload_2
2   iadd
3   iconst_1
4   isub
5   iload_2
6   iconst_1
7   isub
8   iconst_m1
9   ixor
10  iand
11  ireturn
```
