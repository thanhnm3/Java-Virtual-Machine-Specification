# 4.4.2. CONSTANT_Fieldref_info, CONSTANT_Methodref_info, CONSTANT_InterfaceMethodref_info

Field, method và interface method được biểu diễn bởi cấu trúc tương tự, mỗi cấu trúc có: tag (CONSTANT_Fieldref 9, CONSTANT_Methodref 10, CONSTANT_InterfaceMethodref 11), class_index, name_and_type_index.

**class_index:** Chỉ mục hợp lệ tới CONSTANT_Class_info (§4.4.1) biểu diễn class/interface có field/method là thành viên. Fieldref: class_index có thể class hoặc interface. Methodref: nên là class. InterfaceMethodref: nên là interface.

**name_and_type_index:** Chỉ mục hợp lệ tới CONSTANT_NameAndType_info (§4.4.6) chỉ tên và descriptor của field/method. Với Fieldref, descriptor phải là field descriptor (§4.3.2); với Methodref/InterfaceMethodref phải là method descriptor (§4.3.3). Nếu tên method trong Methodref bắt đầu bằng '<' thì phải là <init> (instance initialization §2.9.1); kiểu trả về phải void.
