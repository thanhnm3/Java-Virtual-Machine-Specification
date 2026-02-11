# 4.7.2. Attribute ConstantValue

Attribute ConstantValue dùng trong field_info để biểu diễn giá trị hằng của field static. Cấu trúc: attribute_name_index, attribute_length (=2), constantvalue_index (chỉ mục vào constant_pool; mục phải là CONSTANT_Long, CONSTANT_Float, CONSTANT_Double, CONSTANT_Integer hoặc CONSTANT_String). Chỉ field static mới được có attribute này; nếu có thì không có hơn một. Dùng khi khởi tạo (§5.5).
