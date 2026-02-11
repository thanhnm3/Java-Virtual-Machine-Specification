# 5.4.3.4. Giải quyết Interface Method

Để resolve tham chiếu tượng trưng từ D tới **interface method** trong interface C, trước hết resolve tham chiếu tới C (§5.4.3.1). Nếu C không phải interface → interface method resolution ném `IncompatibleClassChangeError`.

**Tra cứu:** (1) Nếu C khai báo method cùng tên và descriptor → thành công. (2) Nếu class Object khai báo method cùng tên và descriptor, có ACC_PUBLIC và không ACC_STATIC → thành công. (3) Nếu maximally-specific superinterface methods của C (§5.4.3.3) cho tên và descriptor có đúng một method không abstract → chọn method đó, thành công. (4) Nếu có superinterface khai báo method cùng tên và descriptor (không ACC_PRIVATE, không ACC_STATIC) → chọn tùy ý một, thành công. (5) Ngược lại tra cứu thất bại.

**Kết quả:** Thất bại tra cứu → `NoSuchMethodError`. Thành công: áp dụng access control (§5.4.4); áp đặt loading constraints (NL1 = NL2 cho mỗi tên N trong descriptor). Access control cần thiết vì kết quả có thể là method private của interface C. (Từ Java SE 8 trở lên, kết quả không được là non-public method của Object hay static method của Object.)
