# 4.2.3. Tên Module và Package

**Tên module** tham chiếu từ attribute Module được lưu trong cấu trúc CONSTANT_Module_info trong constant pool (§4.4.11); CONSTANT_Module_info bọc CONSTANT_Utf8_info biểu diễn tên module. Tên module **không** mã hóa ở "internal form" như tên class/interface — tức dấu chấm (.) trong tên module không thay bằng dấu gạch chéo (/). Tên module có thể dùng toàn bộ Unicode với ràng buộc: không chứa code point U+0000..U+001F; ký tự `\` dành cho escape (phải đi kèm `\`, `:`, hoặc `@`); `:` và `@` dành cho tương lai, chỉ xuất hiện khi escape (`\:`, `\@`).

**Tên package** tham chiếu từ attribute Module được lưu trong CONSTANT_Package_info (§4.4.12); CONSTANT_Package_info bọc CONSTANT_Utf8_info biểu diễn tên package ở **internal form** (dấu chấm thay bằng gạch chéo).
