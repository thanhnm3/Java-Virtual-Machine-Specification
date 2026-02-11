# 2.11.8. Lệnh gọi phương thức và return

**Năm lệnh gọi phương thức:**

- **invokevirtual** — gọi phương thức instance của đối tượng, phân phối theo kiểu (ảo) của đối tượng.
- **invokeinterface** — gọi phương thức interface, tìm trong các phương thức do đối tượng lúc chạy triển khai.
- **invokespecial** — gọi phương thức instance cần xử lý đặc biệt: phương thức khởi tạo thể hiện (§2.9.1) hoặc phương thức của class hiện tại hoặc siêu kiểu.
- **invokestatic** — gọi phương thức class (static) trong class được đặt tên.
- **invokedynamic** — gọi phương thức là đích của call site object gắn với lệnh invokedynamic; call site được JVM gắn với một lần xuất hiện từ vựng cụ thể của invokedynamic sau khi chạy bootstrap method trước lần thực thi đầu. Mỗi lần xuất hiện invokedynamic có trạng thái liên kết riêng.

**Lệnh return** phân biệt theo kiểu trả về: ireturn (boolean, byte, char, short, int), lreturn, freturn, dreturn, areturn. Lệnh return dùng để trả về từ phương thức void, phương thức khởi tạo thể hiện và phương thức khởi tạo class/interface.
