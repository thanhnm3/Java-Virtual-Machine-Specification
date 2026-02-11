# 2.11.1. Kiểu và Java Virtual Machine

Hầu hết lệnh trong bộ lệnh JVM mã hóa thông tin kiểu về thao tác chúng thực hiện. Ví dụ: lệnh `iload` (§iload) đưa nội dung biến cục bộ (phải là int) lên ngăn xếp toán hạng; `fload` làm tương tự với giá trị float. Hai lệnh có thể có triển khai giống nhau nhưng opcode khác nhau.

Với đa số lệnh có kiểu, kiểu được biểu thị tường minh trong opcode mnemonic bằng chữ: i (int), l (long), s (short), b (byte), c (char), f (float), d (double), a (reference). Một số lệnh mà kiểu rõ ràng không có chữ kiểu trong mnemonic (ví dụ arraylength luôn thao tác trên mảng). Một số lệnh như goto không thao tác trên toán hạng có kiểu.

Với opcode một byte, việc mã hóa kiểu vào opcode gây áp lực lên thiết kế bộ lệnh. Nếu mỗi lệnh có kiểu hỗ trợ mọi kiểu dữ liệu lúc chạy của JVM thì sẽ có quá nhiều lệnh so với một byte. Thay vào đó bộ lệnh JVM cung cấp mức hỗ trợ kiểu giảm cho một số thao tác; bộ lệnh cố ý không trực giao. Có thể dùng lệnh chuyển kiểu riêng khi cần.

Bảng 2.11.1-A tóm tắt hỗ trợ kiểu trong bộ lệnh JVM (thay T trong template opcode bằng chữ cột type). Ô trống nghĩa là không có lệnh cho kiểu đó. Ví dụ: có iload cho int nhưng không có lệnh load cho byte.

Lưu ý: hầu hết lệnh trong bảng không có dạng cho byte, char, short. Không có dạng cho boolean. Khi giá trị byte/short được load lên ngăn xếp toán hạng chúng được chuyển ngầm (sign extension) sang int. Giá trị boolean và char được zero-extend sang int. Do đó hầu hết thao tác trên giá trị từ biến boolean, byte, char, short được thực hiện đúng bằng lệnh thao tác trên int.

**Bảng 2.11.1-B** tóm tắt ánh xạ giữa storage type và computational type: boolean/byte/char/short/int/float/reference/returnAddress → category 1; long và double → category 2. Một số lệnh như pop, swap thao tác trên ngăn xếp không quan tâm kiểu nhưng bị ràng buộc chỉ dùng trên giá trị thuộc category trong bảng.
