# 5.4.3.3. Giải quyết Method

Để resolve tham chiếu tượng trưng từ D tới method trong **class** C, trước hết resolve tham chiếu tới C do method reference cung cấp (§5.4.3.1). Nếu C là interface → method resolution ném `IncompatibleClassChangeError`.

**Tra cứu method trong C và superclass:** (1) Nếu C khai báo đúng một method cùng tên và là signature polymorphic method (§2.9.3) → thành công; resolve descriptor như method type (§5.4.3.5). (2) Nếu C khai báo method cùng tên và descriptor → thành công. (3) Nếu C có superclass, gọi đệ quy trên direct superclass. (4) Nếu không: tìm trong superinterface của C — nếu có đúng một maximally-specific superinterface method cùng tên và descriptor và không abstract thì chọn method đó; nếu có method cùng tên và descriptor (không ACC_PRIVATE, không ACC_STATIC) thì chọn tùy ý một; ngược lại tra cứu thất bại.

**Kết quả:** Tra cứu thất bại → `NoSuchMethodError`. Thành công: áp dụng access control (§5.4.4); áp đặt loading constraints (NL1 = NL2 cho mỗi tên N trong descriptor, với &lt;E, L1&gt; là nơi khai báo method, L2 là defining loader của D). Vi phạm → resolution thất bại; ngược lại thành công.

Method private/static của interface bị bỏ qua khi resolution. Hành vi không được phụ thuộc việc method được chọn là abstract hay không. Kết quả resolution có thể là abstract method trong khi class C tham chiếu không abstract.
