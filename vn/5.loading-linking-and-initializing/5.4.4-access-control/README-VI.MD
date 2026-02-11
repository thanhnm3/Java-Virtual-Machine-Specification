# 5.4.4. Kiểm soát Truy cập (Access Control)

**Access control** được áp dụng trong resolution (§5.4.3) để đảm bảo tham chiếu tới class, interface, field hoặc method được phép. Access control thành công khi class/interface/field/method được chỉ định có thể truy cập từ class/interface tham chiếu (D).

**Class hoặc interface C** có thể truy cập từ D khi và chỉ khi: (1) C là public và thuộc cùng run-time module với D (§5.3.6); hoặc (2) C là public, thuộc module khác D, module của C được module của D read, và module của C export run-time package của C cho module của D; hoặc (3) C không public và C, D cùng run-time package. Nếu C không accessible từ D → ném `IllegalAccessError`.

**Field hoặc method R** có thể truy cập từ D khi và chỉ khi: (1) R là public; hoặc (2) R là protected, khai báo trong class C, và D là subclass của C hoặc chính C (và nếu R không static thì tham chiếu tới R phải chứa tham chiếu tới class T là subclass/superclass của D hoặc D); hoặc (3) R protected hoặc default access, khai báo bởi class cùng run-time package với D; hoặc (4) R là private, khai báo bởi class/interface C thuộc cùng **nest** với D (nestmate test). Nếu R không accessible → IllegalAccessError.

**Nest:** Tập class/interface cho phép truy cập lẫn nhau tới member private. Một class/interface là nest host, liệt kê thành viên bằng NestMembers (§4.7.29); mỗi thành viên chỉ định host bằng NestHost (§4.7.28). Class/interface không có NestHost thuộc nest mà chính nó là host. **Nestmate test:** C và D cùng nest khi và chỉ khi nest host của C và D (xác định theo thuật toán trong đặc tả) là cùng một class/interface.
