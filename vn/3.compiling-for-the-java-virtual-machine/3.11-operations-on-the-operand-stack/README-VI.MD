# 3.11. Thao tác trên ngăn xếp toán hạng

Java Virtual Machine có nhiều lệnh thao tác nội dung ngăn xếp toán hạng như giá trị không kiểu. Chúng hữu ích vì JVM dựa vào thao tác khéo léo trên ngăn xếp toán hạng. Ví dụ:

```java
public long nextIndex() {
    return index++;
}
private long index = 0;
```

biên dịch thành:

```
Method long nextIndex()
0   aload_0        // Đẩy this
1   dup            // Tạo bản sao
2   getfield #4    // Một bản sao this bị dùng để đẩy field long index
5   dup2_x1        // long trên đỉnh ngăn xếp được chèn xuống dưới this gốc
6   lconst_1       // Đẩy hằng long 1
7   ladd           // Giá trị index được tăng...
8   putfield #4    // ...và kết quả lưu vào field
11  lreturn        // Giá trị gốc của index trên đỉnh ngăn xếp, sẵn sàng trả về
```

JVM không bao giờ cho phép lệnh thao tác ngăn xếp toán hạng sửa hay tách từng giá trị riêng lẻ trên ngăn xếp.
