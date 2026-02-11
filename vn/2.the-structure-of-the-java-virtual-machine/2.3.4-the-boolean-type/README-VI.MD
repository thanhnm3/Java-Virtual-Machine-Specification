# 2.3.4. Kiểu boolean

Dù JVM định nghĩa kiểu boolean, nó chỉ hỗ trợ rất hạn chế. Không có lệnh JVM nào dành riêng cho thao tác trên giá trị boolean. Thay vào đó, biểu thức trong ngôn ngữ Java thao tác trên boolean được biên dịch sang dùng giá trị kiểu int của JVM.

JVM có hỗ trợ trực tiếp mảng boolean. Lệnh `newarray` (§newarray) cho phép tạo mảng boolean. Mảng kiểu boolean được truy cập và sửa bằng các lệnh mảng byte `baload` và `bastore` (§baload, §bastore).

Trong bản triển khai JVM của Oracle, mảng boolean trong Java được mã hóa thành mảng byte JVM, 8 bit cho mỗi phần tử boolean.

JVM mã hóa thành phần mảng boolean dùng 1 cho true và 0 cho false. Khi trình biên dịch ánh xạ giá trị boolean của Java sang giá trị kiểu int của JVM, trình biên dịch phải dùng cùng cách mã hóa đó.
