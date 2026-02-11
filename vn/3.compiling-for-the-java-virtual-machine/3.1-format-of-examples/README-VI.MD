# 3.1. Định dạng ví dụ

Chương này chủ yếu gồm ví dụ mã nguồn kèm danh sách có chú thích mã JVM mà trình biên dịch javac trong JDK release 1.0.2 của Oracle sinh ra. Mã JVM được viết bằng "ngôn ngữ assembly máy ảo" không chính thức do công cụ javap của Oracle (đi kèm JDK) xuất ra. Bạn có thể dùng javap để sinh thêm ví dụ phương thức đã biên dịch.

Định dạng ví dụ quen thuộc với ai đã đọc mã assembly. Mỗi lệnh có dạng:

```
<index> <opcode> [ <operand1> [ <operand2>... ]] [<comment>]
```

**&lt;index&gt;** là chỉ số opcode của lệnh trong mảng chứa byte mã JVM của phương thức (hoặc có thể coi là offset byte từ đầu phương thức). **&lt;opcode&gt;** là mnemonic của opcode; **&lt;operandN&gt;** là các toán hạng (không hoặc nhiều). **&lt;comment&gt;** tùy chọn, theo cú pháp comment cuối dòng, ví dụ:

```
8   bipush 100     // Đẩy hằng int 100
```

Một phần nội dung comment do javap sinh; phần còn lại do tác giả thêm. Index đứng trước mỗi lệnh có thể dùng làm đích của lệnh chuyển điều khiển (ví dụ `goto 8` chuyển điều khiển tới lệnh tại index 8). Toán hạng thực tế của lệnh chuyển điều khiển JVM là offset từ địa chỉ opcode; javap (và chương này) hiển thị dưới dạng offset vào phương thức cho dễ đọc.

Toán hạng biểu diễn chỉ mục run-time constant pool được đặt dấu # và theo sau lệnh là comment xác định mục constant pool được tham chiếu, ví dụ:

```
10  ldc #1         // Đẩy hằng float 100.0
```

hoặc:

```
9   invokevirtual #4    // Method Example.addTwo(II)I
```

Trong phạm vi chương này ta không đi sâu chi tiết như kích thước toán hạng.
