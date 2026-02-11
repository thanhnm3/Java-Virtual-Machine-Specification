# 3.9. Mảng

Mảng Java Virtual Machine cũng là đối tượng. Mảng được tạo và thao tác bằng bộ lệnh riêng. Lệnh **newarray** dùng để tạo mảng kiểu số.

**Ví dụ (Java):** createBuffer() có thể biên dịch thành các lệnh JVM tương ứng (bipush 100, istore_2, newarray int, ...):

```java
void createBuffer() {
    int buffer[];
    int bufsz = 100;
    int value = 12;
    buffer = new int[bufsz];
    buffer[10] = value;
    value = buffer[11];
}
```

Biên dịch có thể là: bipush 100, istore_2, bipush 12, istore_3, iload_2, newarray int, astore_1, aload_1, bipush 10, iload_3, iastore, aload_1, bipush 11, iaload, istore_3, return.

Lệnh **anewarray** dùng để tạo mảng một chiều các tham chiếu đối tượng:

```java
void createThreadArray() {
    Thread threads[];
    int count = 10;
    threads = new Thread[count];
    threads[0] = new Thread();
}
```

Biên dịch thành: bipush 10, istore_2, iload_2, anewarray class #1, astore_1, aload_1, iconst_0, new #1, dup, invokespecial #5 (Thread.<init>), aastore, return. anewarray cũng có thể dùng để tạo chiều đầu tiên của mảng đa chiều. Hoặc dùng **multianewarray** để tạo nhiều chiều cùng lúc:

```java
int[][][] create3DArray() {
    int grid[][][];
    grid = new int[10][5][];
    return grid;
}
```

Biên dịch dùng bipush 10, iconst_5, multianewarray #1 dim #2, astore_1, aload_1, areturn. Toán hạng đầu của multianewarray là chỉ mục run-time constant pool tới kiểu mảng cần tạo; toán hạng thứ hai là số chiều thực sự tạo. Mảng đa chiều chỉ là đối tượng nên được load và return bằng aload_1 và areturn. Xem §4.4.1 về tên class mảng.

Mọi mảng có độ dài liên kết, truy cập bằng lệnh **arraylength**.
