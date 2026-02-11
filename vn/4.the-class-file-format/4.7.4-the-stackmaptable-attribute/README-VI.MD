# 4.7.4. Attribute StackMapTable

Attribute StackMapTable dùng trong Code attribute (§4.7.3) để cung cấp thông tin kiểu (stack map frame) cho verification by type checking (§4.10.1). Mỗi frame mô tả trạng thái operand stack và local variable tại vị trí bytecode xác định. JVM dùng để verify class file version ≥ 50.0 mà không cần type inference. Định dạng: số lượng entry và chuỗi stack_map_frame. Chi tiết cú pháp frame xem §4.10.1.4 và đặc tả gốc.
