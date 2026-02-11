# 5.4.3.2. Giải quyết Field

Để resolve tham chiếu tượng trưng chưa giải quyết từ D tới field trong class hoặc interface C, trước hết phải resolve tham chiếu tới C do field reference cung cấp (§5.4.3.1). Do đó mọi ngoại lệ do thất bại resolution class/interface có thể ném khi field resolution thất bại. Nếu tham chiếu tới C resolve thành công thì có thể ném ngoại lệ liên quan tới chính field reference.

**Tra cứu field:** tìm field được tham chiếu trong C và superclass của C: (1) Nếu C khai báo field đúng tên và descriptor → thành công, field đó là kết quả. (2) Nếu không, áp dụng đệ quy cho direct superinterface của C. (3) Nếu C có superclass S, áp dụng đệ quy cho S. (4) Nếu không tìm thấy → tra cứu thất bại.

**Kết quả:** Nếu tra cứu thất bại → field resolution ném `NoSuchFieldError`. Nếu thành công: áp dụng access control từ D tới field tìm được (§5.4.4); nếu access control thất bại thì resolution thất bại. Nếu access control thành công: gọi &lt;E, L1&gt; là class/interface thực sự khai báo field, L2 là defining loader của D; với mỗi tên class/interface N trong descriptor của field (§4.3.2), JVM áp đặt loading constraint NL1 = NL2 (§5.3.4). Vi phạm constraint → field resolution thất bại; ngược lại thành công.
