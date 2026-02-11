# 4.2.2. Unqualified Names

Tên method, field, biến cục bộ và tham số hình thức được lưu dưới dạng **unqualified name**. Unqualified name phải chứa ít nhất một code point Unicode và không được chứa các ký tự ASCII: `.` `;` `[` `/` (chấm, chấm phẩy, ngoặc vuông trái, gạch chéo).

Tên method còn bị ràng buộc: ngoại trừ tên đặc biệt `<init>` và `<clinit>` (§2.9), không được chứa `<` hoặc `>`.

Không có lệnh gọi method nào được tham chiếu `<clinit>`; chỉ lệnh invokespecial (§invokespecial) được tham chiếu `<init>`.
