# 3.16. Module

Đơn vị biên dịch chứa khai báo module (JLS §7.7) được biên dịch thành class file chứa thuộc tính **Module**.

Theo quy ước, tên đơn vị biên dịch chứa khai báo module là module-info.java (tương tự package-info.java cho đơn vị chỉ chứa khai báo package). Do đó tên dạng biên dịch của khai báo module theo quy ước là module-info.class.

Cờ trong access_flags của cấu trúc ClassFile, **ACC_MODULE** (0x8000), cho biết class file này khai báo một module. ACC_MODULE đóng vai trò tương tự ACC_ANNOTATION và ACC_ENUM trong việc đánh dấu class file "không phải class thông thường". ACC_MODULE không mô tả quyền truy cập của class hay interface.

Thuộc tính Module nêu rõ phụ thuộc của module; không có chỉ thị requires ngầm ở mức ClassFile. Nếu requires_count bằng 0 thì nền tảng Java SE không suy ra bảng requires hay mục nào trong đó. java.base là module duy nhất mà requires_count bằng 0 là hợp lệ (module gốc). Mọi module khác phải có bảng requires ít nhất độ dài 1 vì phụ thuộc java.base. Nếu đơn vị biên dịch chứa khai báo module (trừ java.base) không nêu rõ phụ thuộc java.base thì trình biên dịch phải xuất mục cho java.base trong bảng requires và gắn cờ ACC_MANDATED để chỉ rằng nó được khai báo ngầm.

Để đóng gói, thuộc tính Module nêu rõ package được export và open bởi module thường; không có chỉ thị exports hay opens ngầm ở mức ClassFile cho module thường. Nếu exports_count hoặc opens_count bằng 0 thì không suy ra bảng exports hay opens. Với open module, thuộc tính Module ngầm về package được open: mọi package của open module được open cho mọi module khác dù opens_count bằng 0.

Thuộc tính Module nêu rõ việc module sử dụng và cung cấp service; không có chỉ thị uses hay provides ngầm ở mức ClassFile.
