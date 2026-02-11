# 2.5.2. Ngăn xếp Java Virtual Machine

Mỗi luồng JVM có một ngăn xếp JVM riêng, tạo cùng lúc với luồng. Ngăn xếp JVM lưu các frame (§2.6). Ngăn xếp JVM tương tự ngăn xếp của ngôn ngữ truyền thống như C: chứa biến cục bộ và kết quả trung gian, tham gia vào việc gọi và trả về phương thức. Vì ngăn xếp JVM không bao giờ bị thao tác trực tiếp ngoài việc đẩy và lấy frame, frame có thể được cấp phát trên heap. Bộ nhớ cho ngăn xếp JVM không cần liên tục.

Trong Ấn bản đầu của The Java® Virtual Machine Specification, ngăn xếp JVM gọi là Java stack.

Đặc tả này cho phép ngăn xếp JVM có kích thước cố định hoặc mở rộng/thu nhỏ động theo nhu cầu tính toán. Nếu dùng kích thước cố định, kích thước mỗi ngăn xếp có thể chọn độc lập khi tạo.

Bản triển khai JVM có thể cho phép lập trình viên hoặc người dùng điều khiển kích thước ban đầu của ngăn xếp JVM, và (khi ngăn xếp mở rộng/thu nhỏ động) điều khiển kích thước tối đa và tối thiểu.

**Ví dụ (Java):** Gọi đệ quy không có điểm dừng khiến JVM đẩy frame liên tục lên ngăn xếp; khi vượt giới hạn cho phép JVM ném `StackOverflowError`:

```java
void recurse() {
    recurse();  // mỗi lần gọi thêm một frame lên ngăn xếp JVM
}
```

**Điều kiện ngoại lệ liên quan tới ngăn xếp JVM:**

- Nếu tính toán trong một luồng cần ngăn xếp JVM lớn hơn mức cho phép, JVM ném `StackOverflowError`.
- Nếu ngăn xếp JVM có thể mở rộng động mà việc mở rộng không đủ bộ nhớ, hoặc không đủ bộ nhớ để tạo ngăn xếp JVM ban đầu cho luồng mới, JVM ném `OutOfMemoryError`.
