# 3.15. Annotation

Cách biểu diễn annotation trong class file mô tả ở §4.7.16–§4.7.22. Các mục đó nêu rõ cách biểu diễn annotation trên khai báo class, interface, field, method, tham số method, tham số kiểu, và annotation trên kiểu dùng trong các khai báo đó. Annotation trên khai báo package cần quy tắc bổ sung, nêu ở đây.

Khi trình biên dịch gặp khai báo package có annotation phải có sẵn lúc chạy, nó xuất class file với các tính chất sau:

- Class file biểu diễn một interface (ACC_INTERFACE và ACC_ABSTRACT được set (§4.1)).
- Nếu số phiên bản class file < 50.0 thì ACC_SYNTHETIC không set; nếu ≥ 50.0 thì ACC_SYNTHETIC được set.
- Interface có quyền truy cập package (JLS §6.6.1).
- Tên interface là dạng nội bộ (§4.2.1) của package-name.package-info.
- Interface không có superinterface.
- Thành viên duy nhất của interface là những gì JLS §9.2 ngụ ý.
- Annotation trên khai báo package lưu dưới dạng thuộc tính RuntimeVisibleAnnotations và RuntimeInvisibleAnnotations trong bảng attributes của cấu trúc ClassFile.
