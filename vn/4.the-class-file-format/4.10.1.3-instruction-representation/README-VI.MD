# 4.10.1.3. Biểu diễn Lệnh

Lệnh JVM được biểu diễn trong verification bằng opcode và offset; verifier xác định ảnh hưởng lên operand stack và local variable (số và kiểu giá trị pop/push, thay đổi local). Là cơ sở cho type checking từng lệnh (§4.10.1.9). Chi tiết đặc tả gốc §4.10.1.3.
