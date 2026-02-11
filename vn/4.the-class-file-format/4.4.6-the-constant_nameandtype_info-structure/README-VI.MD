# 4.4.6. Cấu trúc CONSTANT_NameAndType_info

Biểu diễn field hoặc method mà không chỉ class/interface chứa nó. Cấu trúc: tag (CONSTANT_NameAndType 12), name_index, descriptor_index. **name_index:** Chỉ mục tới CONSTANT_Utf8_info biểu diễn unqualified name hợp lệ (§4.2.2) hoặc tên đặc biệt <init> (§2.9.1). **descriptor_index:** Chỉ mục tới CONSTANT_Utf8_info biểu diễn field descriptor hoặc method descriptor hợp lệ (§4.3.2, §4.3.3).
