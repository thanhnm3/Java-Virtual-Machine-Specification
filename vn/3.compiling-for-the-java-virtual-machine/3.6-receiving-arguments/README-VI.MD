# 3.6. Nhận đối số

Nếu n đối số được truyền cho phương thức instance, theo quy ước chúng được nhận trong các biến cục bộ đánh số 1 đến n của frame tạo cho lời gọi phương thức mới. Đối số được nhận theo thứ tự truyền. Ví dụ:

```java
int addTwo(int i, int j) {
    return i + j;
}
```

biên dịch thành:

```
Method int addTwo(int,int)
0   iload_1        // Đẩy giá trị biến cục bộ 1 (i)
1   iload_2        // Đẩy giá trị biến cục bộ 2 (j)
2   iadd           // Cộng; để kết quả int trên ngăn xếp toán hạng
3   ireturn        // Trả kết quả int
```

Theo quy ước, phương thức instance nhận tham chiếu tới thể hiện của nó trong biến cục bộ 0. Trong Java thể hiện đó truy cập qua từ khóa `this`.

Phương thức class (static) không có thể hiện nên với chúng việc dùng biến cục bộ 0 cho this không cần thiết. Phương thức class bắt đầu dùng biến cục bộ từ chỉ số 0. Nếu addTwo là phương thức class thì đối số truyền tương tự phiên bản đầu:

```java
static int addTwoStatic(int i, int j) {
    return i + j;
}
```

biên dịch thành:

```
Method int addTwoStatic(int,int)
0   iload_0
1   iload_1
2   iadd
3   ireturn
```

Khác biệt duy nhất là đối số phương thức bắt đầu từ biến cục bộ 0 thay vì 1.
