# 4.7. Attributes

Attribute dùng trong ClassFile, field_info, method_info, Code_attribute và record_component_info (§4.1, §4.5, §4.6, §4.7.3, §4.7.30). Định dạng chung: attribute_info { attribute_name_index, attribute_length, info[] }. attribute_name_index trỏ tới CONSTANT_Utf8_info là tên attribute; attribute_length là độ dài info (byte), không tính 6 byte đầu.

Đặc tả định nghĩa sẵn 30 attribute, liệt kê trong Table 4.7-A (theo mục), 4.7-B (theo phiên bản), 4.7-C (theo vị trí xuất hiện). Tên các attribute định nghĩa sẵn được bảo lưu trong ngữ cảnh sử dụng.

Ba nhóm: (1) **Quan trọng cho JVM:** ConstantValue, Code, StackMapTable, BootstrapMethods, NestHost, NestMembers, PermittedSubclasses — JVM phải nhận và đọc đúng nếu hỗ trợ phiên bản class file tương ứng. (2) **Quan trọng cho thư viện hoặc công cụ:** Exceptions, InnerClasses, EnclosingMethod, Synthetic, Signature, Record, SourceFile, LineNumberTable, LocalVariableTable, LocalVariableTypeTable. (3) **Metadata:** SourceDebugExtension, Deprecated, RuntimeVisible/Invisible Annotations và ParameterAnnotations, TypeAnnotations, AnnotationDefault, MethodParameters, Module, ModulePackages, ModuleMainClass. Quy tắc cho attribute mới §4.7.1. Các mục 4.7.2 trở đi mô tả từng attribute.
