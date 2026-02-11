# 4.4.12. Cấu trúc CONSTANT_Package_info

Biểu diễn package được export hoặc open bởi module. Cấu trúc: tag (20), name_index. **name_index:** Chỉ mục tới CONSTANT_Utf8_info biểu diễn tên package hợp lệ ở internal form (§4.2.3). CONSTANT_Package_info chỉ hợp lệ trong constant pool của class file khai báo module (ACC_MODULE); trong class file khác thì bất hợp lệ.
