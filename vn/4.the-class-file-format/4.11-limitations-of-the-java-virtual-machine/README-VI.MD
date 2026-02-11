# 4.11. Giới hạn của JVM

Các giới hạn sau ngầm định từ định dạng class file:

- **Constant pool** mỗi class/interface: tối đa 65535 mục (constant_pool_count 16-bit §4.1).
- **Số field** khai báo bởi class/interface: tối đa 65535 (fields_count). Không tính field kế thừa.
- **Số method** khai báo: tối đa 65535 (methods_count). Không tính method kế thừa.
- **Số direct superinterface:** tối đa 65535 (interfaces_count).
- **Số local variable** trong frame: tối đa 65535 (max_locals §4.7.3, chỉ mục 16-bit). long/double tính 2.
- **Kích thước operand stack:** tối đa 65535 giá trị (max_stack). long/double tính 2.
- **Số tham số method:** tối đa 255 (method descriptor §4.3.3; this tính 1 cho instance/interface method). long/double tính 2.
- **Độ dài** tên field/method, descriptor, chuỗi hằng (kể cả trong ConstantValue): tối đa 65535 **byte** (length trong CONSTANT_Utf8_info §4.4.7). Ký tự multi-byte UTF-8 làm giảm số ký tự tối đa.
- **Số chiều mảng:** tối đa 255 (§4.9.1, §4.9.2, multianewarray, anewarray, newarray).
