# 4.7.9. Attribute Signature

Attribute Signature lưu signature generic (JLS) cho class, interface, method hoặc field — vì bytecode xóa thông tin generic nên signature lưu dạng chuỗi cho reflection. Xuất hiện trong ClassFile, field_info, method_info, record_component_info. Cấu trúc: signature_index (CONSTANT_Utf8_info). Cú pháp signature xem §4.7.9.1. Chi tiết đặc tả gốc §4.7.9.
