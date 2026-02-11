# 4.10.1.6. Type Checking Method có Code

Quy trình verification cho method có Code: kiểm tra frame tại offset 0 và tại mỗi vị trí branch target; với mỗi lệnh kiểm tra operand stack và local variable trước/sau lệnh theo verification type; đảm bảo mọi đường dẫn đến cùng offset có frame tương thích. Chi tiết đặc tả gốc §4.10.1.6.
