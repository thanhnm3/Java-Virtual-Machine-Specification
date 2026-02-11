# 4.4.3. Cấu trúc CONSTANT_String_info

Biểu diễn hằng đối tượng kiểu String. Cấu trúc: tag (CONSTANT_String 8), string_index. **string_index:** Chỉ mục hợp lệ vào constant_pool; mục tương ứng phải là CONSTANT_Utf8_info (§4.4.7) biểu diễn chuỗi code point Unicode để khởi tạo String.
