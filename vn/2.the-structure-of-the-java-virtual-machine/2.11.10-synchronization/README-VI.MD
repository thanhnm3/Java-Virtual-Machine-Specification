# 2.11.10. Đồng bộ hóa

Java Virtual Machine hỗ trợ đồng bộ hóa cả phương thức và chuỗi lệnh trong phương thức bằng một cấu trúc: **monitor**.

Đồng bộ mức phương thức thực hiện ngầm như phần của gọi và return (§2.11.8). Phương thức synchronized được đánh dấu trong method_info của run-time constant pool (§4.6) bằng cờ ACC_SYNCHRONIZED; lệnh gọi phương thức kiểm tra cờ này. Khi gọi phương thức có ACC_SYNCHRONIZED, luồng thực thi vào monitor, gọi phương thức, và thoát monitor dù hoàn tất bình thường hay đột ngột. Trong khi luồng sở hữu monitor, không luồng nào khác vào được. Nếu ném ngoại lệ trong phương thức synchronized và phương thức không xử lý, monitor được thoát tự động trước khi ném lại ngoại lệ.

Đồng bộ chuỗi lệnh thường dùng để mã hóa khối synchronized của Java. JVM cung cấp monitorenter và monitorexit. Triển khai đúng khối synchronized cần phối hợp với trình biên dịch (§3.14).

*Structured locking* là khi mọi lần thoát khỏi một monitor trong một lời gọi phương thức tương ứng với một lần vào monitor đó. JVM không đảm bảo mọi mã đều thực hiện structured locking; bản triển khai JVM được phép nhưng không bắt buộc thực thi hai quy tắc: (1) số lần vào monitor của T trên M trong lời gọi phương thức bằng số lần thoát; (2) tại mọi thời điểm số lần thoát không vượt quá số lần vào. Việc vào/thoát monitor khi gọi phương thức synchronized được coi xảy ra trong lời gọi của phương thức gọi.
