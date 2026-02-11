# 4.4.11. Cấu trúc CONSTANT_Module_info

Biểu diễn module. Cấu trúc: tag (19), name_index. **name_index:** Chỉ mục tới CONSTANT_Utf8_info biểu diễn tên module hợp lệ (§4.2.3). CONSTANT_Module_info chỉ hợp lệ trong constant pool của class file khai báo module (access_flags có ACC_MODULE); trong class file khác thì bất hợp lệ.
