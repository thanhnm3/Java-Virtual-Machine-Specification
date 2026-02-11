# 2.8. Số học dấu phẩy động

Java Virtual Machine tích hợp một tập con của số học dấu phẩy động theo IEEE 754 Standard (JLS §1.7).

Từ Java SE 15 trở đi JVM dùng phiên bản 2019 của IEEE 754. Trước Java SE 15 JVM dùng phiên bản 1985 (binary32 gọi là single format, binary64 gọi là double format).

Nhiều lệnh JVM cho số học (§2.11.3) và chuyển kiểu (§2.11.4) làm việc với số dấu phẩy động. Các lệnh này thường tương ứng với phép IEEE 754 (Bảng 2.8-A), trừ một số lệnh mô tả bên dưới.

**Bảng 2.8-A. Tương ứng với phép IEEE 754**

| Lệnh JVM | Phép IEEE 754 |
|----------|----------------|
| dcmp\<op\>, fcmp\<op\> | compareQuietLess, compareQuietLessEqual, ... |
| dadd, fadd | addition |
| dsub, fsub | subtraction |
| dmul, fmul | multiplication |
| ddiv, fdiv | division |
| dneg, fneg | negate |
| i2d, i2f, l2d, l2f | convertFromInt |
| d2i, d2l, f2i, f2l | convertToIntegerTowardZero |
| d2f, f2d | convertFormat |

**Khác biệt chính** giữa số học dấu phẩy động của JVM và IEEE 754:

- Lệnh dư dấu phẩy động `drem`, `frem` không tương ứng phép remainder của IEEE 754; chúng dựa trên phép chia ngầm với chính sách làm tròn toward zero; remainder IEEE 754 dùng round to nearest.
- Lệnh đổi dấu `dneg`, `fneg` không khớp chính xác phép negate IEEE 754; đặc biệt không yêu cầu đảo bit dấu của toán hạng NaN.
- Lệnh dấu phẩy động của JVM không ném ngoại lệ, trap hay báo hiệu các điều kiện ngoại lệ IEEE 754 (invalid operation, division by zero, overflow, underflow, inexact).
- JVM không hỗ trợ so sánh dấu phẩy động signaling của IEEE 754 và không có giá trị signaling NaN.
- JVM không cung cấp cách thay đổi chính sách làm tròn của một lệnh dấu phẩy động.
- JVM không hỗ trợ định dạng binary32 extended và binary64 extended của IEEE 754.

Một số phép IEEE 754 không có lệnh tương ứng trong JVM được cung cấp qua các phương thức trong lớp `Math` và `StrictMath` (ví dụ `sqrt`, `fma`, `IEEEremainder`).

JVM yêu cầu hỗ trợ số dấu phẩy động subnormal và gradual underflow của IEEE 754.

**Chính sách làm tròn:** JVM định nghĩa hai chính sách: (1) *round to nearest* — áp dụng cho mọi lệnh dấu phẩy động trừ chuyển sang integer và remainder; kết quả inexact làm tròn tới giá trị biểu diễn được gần nhất; nếu hai giá trị gần nhất bằng nhau thì chọn giá trị có bit ít quan trọng nhất bằng 0 (tương ứng roundTiesToEven của IEEE 754). (2) *Round toward zero* — áp dụng cho chuyển dấu phẩy động sang integer (d2i, d2l, f2i, f2l) và cho drem, frem; tương ứng roundTowardZero của IEEE 754.

Mọi lệnh dấu phẩy động phải làm tròn kết quả theo độ chính xác kết quả, dùng một trong hai chính sách trên.

Từ Java SE 17 trở đi, nền tảng Java SE luôn yêu cầu đánh giá chặt (strict) biểu thức dấu phẩy động. Đặc tả không còn gắn float và double với bốn value set mở rộng; cờ ACC_STRICT không còn ảnh hưởng đánh giá phép dấu phẩy động.
