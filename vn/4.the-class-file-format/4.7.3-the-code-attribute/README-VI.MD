# 4.7.3. Attribute Code

Attribute Code chứa bytecode và thông tin thực thi cho method, instance init (§2.9.1) và class/interface init (§2.9.2). Chỉ xuất hiện trong method_info; method không ACC_NATIVE và không ACC_ABSTRACT phải có đúng một Code. Cấu trúc gồm: max_stack, max_locals, code_length, code[], exception_table_length, exception_table[], attributes_count, attributes[]. Các attribute có thể có trong Code gồm StackMapTable, LineNumberTable, LocalVariableTable, LocalVariableTypeTable, v.v. (Table 4.7-C). Chi tiết đầy đủ xem đặc tả gốc §4.7.3.
