# 1.4. Ký hiệu

Trong toàn bộ đặc tả này, khi nói đến class và interface lấy từ Java SE Platform API: nếu chỉ dùng một định danh N (trừ khi N được khai báo trong ví dụ), ta ngầm hiểu là class hoặc interface tên N trong package `java.lang`. Với class hoặc interface từ package khác `java.lang`, ta dùng tên đủ điều kiện (fully qualified name).

Khi nói đến class hoặc interface khai báo trong package `java` hoặc bất kỳ subpackage nào của nó, ta ngầm hiểu là class/interface đó được tải bởi bootstrap class loader (§5.3.1).

Khi nói đến subpackage của package tên `java`, ta ngầm hiểu là subpackage đó được xác định bởi bootstrap class loader.

Tham chiếu chéo trong đặc tả được viết dạng (§x.y). Đôi khi ta tham chiếu sang The Java Language Specification, Java SE 24 Edition dạng (JLS §x.y).

Quy ước font trong đặc tả:

- **Font cố định (fixed width)** dùng cho kiểu dữ liệu JVM, exception, error, cấu trúc class file, mã Prolog và đoạn mã Java. Ví dụ: `int i = 0;` hoặc `Object ref;`.
- *Italic* dùng cho “ngôn ngữ assembly” của JVM, opcode và toán hạng, cũng như các mục trong các vùng dữ liệu lúc chạy của JVM. Cũng dùng để giới thiệu thuật ngữ mới và nhấn mạnh.
- Phần văn bản không chuẩn hóa (non-normative), dùng để làm rõ phần chuẩn của đặc tả, được trình bày bằng chữ nhỏ hơn, thụt lề.

> Đây là văn bản không chuẩn hóa. Nó cung cấp trực quan, lý do, lời khuyên, ví dụ, v.v.
