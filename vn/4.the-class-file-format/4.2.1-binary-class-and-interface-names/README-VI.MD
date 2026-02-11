# 4.2.1. Binary Class and Interface Names

Tên class và interface xuất hiện trong cấu trúc class file luôn ở dạng **binary name** (JLS §13.1), biểu diễn bằng cấu trúc CONSTANT_Utf8_info (§4.4.7) và có thể dùng toàn bộ không gian mã Unicode (trừ khi bị ràng buộc thêm). Tên class/interface được tham chiếu từ CONSTANT_NameAndType_info (§4.4.6) (trong descriptor §4.3) và từ mọi CONSTANT_Class_info (§4.4.1).

Vì lý do lịch sử, cú pháp binary name trong class file khác với cú pháp trong JLS §13.1: ở **dạng nội bộ**, dấu chấm (.) ngăn cách các identifier trong binary name được thay bằng **dấu gạch chéo** (/). Các identifier phải là unqualified name (§4.2.2).

**Ví dụ:** Binary name thông thường của class Thread là `java.lang.Thread`. Trong class file, tham chiếu tên class Thread dùng CONSTANT_Utf8_info biểu diễn chuỗi `java/lang/Thread`.
