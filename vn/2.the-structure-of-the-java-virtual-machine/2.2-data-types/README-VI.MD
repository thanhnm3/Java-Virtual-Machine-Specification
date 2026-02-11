# 2.2. Kiểu dữ liệu

Giống ngôn ngữ lập trình Java, Java Virtual Machine thao tác trên hai loại kiểu: *kiểu nguyên thủy* (primitive) và *kiểu tham chiếu* (reference). Tương ứng có hai loại giá trị có thể lưu trong biến, truyền làm đối số, trả về bởi phương thức và dùng trong thao tác: giá trị nguyên thủy và giá trị tham chiếu.

JVM giả định rằng gần như mọi kiểm tra kiểu được thực hiện trước lúc chạy, thường bởi trình biên dịch, và không cần do bản thân JVM thực hiện. Giá trị kiểu nguyên thủy không cần được gắn thẻ hay kiểm tra để xác định kiểu lúc chạy, hay để phân biệt với giá trị kiểu tham chiếu. Thay vào đó, bộ lệnh của JVM phân biệt kiểu toán hạng bằng các lệnh dành cho từng kiểu cụ thể. Ví dụ: `iadd`, `ladd`, `fadd`, `dadd` đều là lệnh JVM cộng hai giá trị số và cho kết quả số, nhưng mỗi lệnh chuyên cho kiểu toán hạng: lần lượt int, long, float, double. Xem §2.11.1 để biết tóm tắt hỗ trợ kiểu trong bộ lệnh JVM.

JVM có hỗ trợ rõ ràng cho đối tượng. Một đối tượng là thể hiện class cấp phát động hoặc mảng. Tham chiếu tới đối tượng được coi có kiểu JVM là reference. Tham chiếu là đa hình: một tham chiếu có thể là giá trị của nhiều kiểu class, interface hoặc mảng. Giá trị kiểu reference có thể coi như con trỏ tới đối tượng. Có thể tồn tại nhiều tham chiếu tới cùng một đối tượng. Đối tượng luôn được thao tác, truyền và kiểm tra qua giá trị kiểu reference.
