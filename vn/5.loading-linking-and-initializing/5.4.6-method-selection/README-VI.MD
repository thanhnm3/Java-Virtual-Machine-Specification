# 5.4.6. Chọn Method (Method Selection)

Khi thực thi lệnh **invokeinterface** hoặc **invokevirtual**, một method được chọn dựa trên (i) run-time type của đối tượng trên stack và (ii) method đã được lệnh resolve trước đó. Quy tắc chọn method đối với class hoặc interface C và method mR:

1. Nếu mR được đánh dấu ACC_PRIVATE thì đó là method được chọn.
2. Nếu không, thủ tục tra cứu: (a) Nếu C chứa khai báo instance method m có thể override mR (§5.4.5) thì m là method được chọn. (b) Nếu C có superclass, tìm từ direct superclass trở lên cho tới khi tìm được instance method có thể override mR; nếu tìm được thì đó là method được chọn. (c) Xác định maximally-specific superinterface methods của C (§5.4.3.3); nếu đúng một method khớp tên và descriptor của mR và không abstract thì đó là method được chọn.

Method superinterface được chọn ở bước (c) có thể override mR; không cần kiểm tra tường minh. C thường là class nhưng có thể là interface khi áp dụng quy tắc này trong preparation (§5.4.2).
