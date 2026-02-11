# 5.3. Tạo và Tải (Creation and Loading)

**Tạo** class hoặc interface C ký hiệu bởi tên N là việc xây dựng biểu diễn nội bộ (phụ thuộc triển khai) của C trong vùng method area của JVM (§2.5.4).

Việc tạo class/interface được kích hoạt bởi class hoặc interface D khác, có run-time constant pool tham chiếu tượng trưng tới C qua tên N (§5.4.3.1). Nếu N không phải class mảng, JVM nhờ một class loader định vị biểu diễn nhị phân cho class/interface tên N (§4.1). Khi class loader đã tìm được biểu diễn nhị phân, nó nhờ JVM suy ra và tạo C từ biểu diễn đó rồi tạo C trong method area. Class mảng không có biểu diễn nhị phân bên ngoài; JVM tạo chúng bằng quy trình khác (§5.3.3).

Tạo class/interface cũng có thể được kích hoạt khi D gọi các method trong thư viện nền tảng Java SE (§2.12), chẳng hạn reflection.

Có hai loại class loader: **bootstrap class loader** do JVM cung cấp và **user-defined class loader**. Mỗi user-defined class loader là một instance của lớp con của lớp trừu tượng `ClassLoader`. Ứng dụng dùng user-defined class loader để mở rộng cách JVM tạo class động — ví dụ class tải từ mạng, sinh trên bay, hoặc giải mã từ file mã hóa.

Khi JVM yêu cầu class loader L định vị biểu diễn nhị phân cho class/interface tên N, L **tải** class/interface C. L có thể tải C **trực tiếp** (tìm biểu diễn nhị phân rồi nhờ JVM suy ra và tạo C), hoặc **gián tiếp** (ủy quyền cho class loader khác tải C).

- Nếu L tải C trực tiếp: L **định nghĩa** C; L là **defining loader** của C.
- Dù trực tiếp hay gián tiếp: L **khởi xướng** việc tải C; L là **initiating loader** của C.

Do cơ chế delegation, loader L1 khởi xướng tải theo yêu cầu của JVM có thể khác với loader L2 hoàn tất tải bằng cách định nghĩa class. Khi đó cả L1 và L2 đều là initiating loader của C; các loader trên chuỗi delegation giữa L1 và L2 không được coi là initiating loader của C.

Ký hiệu: `<N, Ld>` — N là tên class/interface, Ld là defining loader. `NLi` — Li là một initiating loader của class/interface tên N.

Sau khi tạo, class/interface được xác định bởi cặp: **binary name** (§4.2.1) và **defining loader**, không chỉ bởi tên. Mỗi class/interface thuộc đúng một run-time package; run-time package được xác định bởi tên package và defining loader.

**Ví dụ:** Class `com.example.App` do class loader L định nghĩa thì được xác định bởi `<"com.example.App", L>`. Nếu L ủy quyền cho bootstrap loader tải `java.lang.String`, bootstrap loader là defining loader của `String`, còn L là initiating loader khi tải `String` theo yêu cầu đó.

Class loader “tốt” nên thỏa ba tính chất: (1) cùng tên luôn trả về cùng đối tượng `Class`; (2) khi L1 ủy quyền tải C cho L2, với mọi kiểu T (superclass, superinterface, kiểu field, tham số, kiểu trả về) L1 và L2 phải trả về cùng đối tượng `Class` cho T; (3) nếu prefetch hoặc tải nhóm class, lỗi tải chỉ nên phát sinh tại điểm chương trình tương ứng.

JVM dùng một trong ba quy trình để tạo C ký hiệu bởi N trong run-time constant pool của D: (1) N là class/interface không mảng và D do bootstrap loader định nghĩa → bootstrap class loader khởi xướng tải C (§5.3.1); (2) N là class/interface không mảng và D do user-defined loader định nghĩa → user-defined loader đó khởi xướng tải C (§5.3.2); (3) N là class mảng → JVM tạo class mảng C kết hợp với defining loader của D (§5.3.3). Lỗi xảy ra khi tải phải được ném tại điểm chương trình (trực tiếp hoặc gián tiếp) sử dụng class/interface đang tải.
