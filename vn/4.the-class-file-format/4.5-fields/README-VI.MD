# 4.5. Fields

Mỗi field được mô tả bởi cấu trúc **field_info**. Không có hai field nào trong cùng class file có cùng tên và descriptor (§4.3.2).

Cấu trúc: access_flags, name_index, descriptor_index, attributes_count, attributes[]. **access_flags:** Mặt nạ cờ (Table 4.5-A): ACC_PUBLIC, ACC_PRIVATE, ACC_PROTECTED, ACC_STATIC, ACC_FINAL, ACC_VOLATILE, ACC_TRANSIENT, ACC_SYNTHETIC, ACC_ENUM. Field của class: tối đa một trong PUBLIC/PRIVATE/PROTECTED; không được đồng thời FINAL và VOLATILE. Field của interface: phải có PUBLIC, STATIC, FINAL; có thể SYNTHETIC. **name_index:** Chỉ mục CONSTANT_Utf8_info cho unqualified name (§4.2.2). **descriptor_index:** CONSTANT_Utf8_info cho field descriptor (§4.3.2). **attributes:** Bảng attribute_info (§4.7); các attribute định nghĩa cho field_info liệt kê Table 4.7-C; quy tắc §4.7, §4.7.1.
