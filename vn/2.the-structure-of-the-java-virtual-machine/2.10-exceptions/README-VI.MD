# 2.10. Ngoại lệ

Ngoại lệ trong Java Virtual Machine được biểu diễn bởi thể hiện của class `Throwable` hoặc lớp con. Ném ngoại lệ dẫn đến chuyển điều khiển không cục bộ ngay lập tức từ điểm ném.

Hầu hết ngoại lệ xảy ra đồng bộ do hành động của luồng. Ngoại lệ bất đồng bộ có thể xảy ra tại bất kỳ điểm nào trong thực thi. JVM ném ngoại lệ vì một trong ba lý do:

1. Lệnh **athrow** (§athrow) được thực thi.
2. **Điều kiện thực thi bất thường** được JVM phát hiện đồng bộ — không ném tại điểm bất kỳ mà chỉ đồng bộ sau khi thực thi lệnh, ví dụ: lệnh vi phạm ngữ nghĩa Java (như truy cập ngoài biên mảng), lỗi khi tải/liên kết phần chương trình, hoặc vượt giới hạn tài nguyên (ví dụ dùng quá bộ nhớ).
3. **Ngoại lệ bất đồng bộ** do lỗi nội bộ trong bản triển khai JVM (§6.3).

Bản triển khai JVM có thể cho phép một lượng thực thi nhỏ có giới hạn trước khi ném ngoại lệ bất đồng bộ, để mã tối ưu phát hiện và ném tại chỗ xử lý được.

Ngoại lệ do JVM ném là *chính xác*: khi chuyển điều khiển xảy ra, mọi hiệu ứng của các lệnh đã thực thi trước điểm ném phải như đã xảy ra; không lệnh nào sau điểm ném được coi đã thực thi.

Mỗi phương thức trong JVM có thể gắn với không hoặc nhiều exception handler. Handler chỉ ra khoảng offset trong mã JVM của phương thức mà handler hoạt động, kiểu ngoại lệ handler xử lý được, và vị trí mã xử lý. Ngoại lệ *khớp* handler nếu offset của lệnh gây ngoại lệ nằm trong khoảng offset của handler và kiểu ngoại lệ là cùng class hoặc lớp con của class mà handler xử lý. Khi ném ngoại lệ, JVM tìm handler khớp trong phương thức hiện tại; nếu tìm thấy thì nhảy tới mã xử lý.

Nếu không tìm thấy handler trong phương thức hiện tại, lời gọi phương thức hiện tại hoàn tất đột ngột (§2.6.5): ngăn xếp toán hạng và biến cục bộ bị loại bỏ, frame bị pop, frame của phương thức gọi được khôi phục; ngoại lệ được ném lại trong ngữ cảnh frame của phương thức gọi, và cứ thế đi lên chuỗi gọi. Nếu không tìm thấy handler phù hợp trước khi tới đỉnh chuỗi gọi, thực thi của luồng bị kết thúc. Trước khi kết thúc: nếu luồng có uncaught exception handler thì handler đó chạy; nếu không thì gọi `uncaughtException` của ThreadGroup cha; nếu không override thì gọi default handler.

Thứ tự tìm kiếm exception handler trong bảng handler của phương thức (trong class file §4.7.3) quan trọng: JVM tìm theo thứ tự xuất hiện trong bảng, từ đầu bảng. JVM không bắt buộc nesting hay thứ tự các mục trong bảng; ngữ nghĩa xử lý ngoại lệ của Java được triển khai qua phối hợp với trình biên dịch (§3.12).

**Ví dụ (Java):** Đoạn `try/catch` sau được biên dịch thành mã JVM kèm bảng exception handler; khi ném ngoại lệ, JVM tìm handler khớp và chuyển điều khiển tới mã xử lý:

```java
try {
    int n = 1 / 0;
} catch (ArithmeticException e) {
    // xử lý ngoại lệ
}
```
