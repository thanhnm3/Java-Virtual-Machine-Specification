# 4.7.23. Attribute BootstrapMethods

Attribute BootstrapMethods trong ClassFile chứa bảng bootstrap method cho invokedynamic và CONSTANT_Dynamic. Mỗi entry: bootstrap_method_ref (CONSTANT_MethodHandle_info), num_bootstrap_arguments, bootstrap_arguments[] (chỉ mục constant pool). CONSTANT_Dynamic và CONSTANT_InvokeDynamic_info tham chiếu entry qua bootstrap_method_attr_index (§4.4.10). Chi tiết §4.7.23.
