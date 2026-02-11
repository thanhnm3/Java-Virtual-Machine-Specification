# 2.11.7. Lệnh chuyển điều khiển

Các lệnh chuyển điều khiển có điều kiện hoặc không điều kiện khiến JVM tiếp tục thực thi tại lệnh khác lệnh kế sau. Gồm:

- **Nhánh có điều kiện:** ifeq, ifne, iflt, ifle, ifgt, ifge, ifnull, ifnonnull, if_icmpeq, if_icmpne, if_icmplt, if_icmple, if_icmpgt, if_icmpge, if_acmpeq, if_acmpne.
- **Nhánh có điều kiện phức hợp:** tableswitch, lookupswitch.
- **Nhánh vô điều kiện:** goto, goto_w, jsr, jsr_w, ret.

JVM có các lệnh nhánh có điều kiện riêng cho so sánh dữ liệu kiểu int và reference, và lệnh kiểm tra tham chiếu null (không cần giá trị cụ thể cho null §2.4).

Nhánh có điều kiện cho so sánh boolean, byte, char, short thực hiện bằng lệnh so sánh int (§2.11.1). So sánh long, float, double dùng lệnh so sánh cho ra kết quả int (§2.11.3), sau đó lệnh so sánh int kiểm tra kết quả và thực hiện nhánh. JVM cung cấp nhiều lệnh nhánh có điều kiện cho kiểu int. Mọi lệnh chuyển điều khiển có điều kiện cho int thực hiện so sánh có dấu.
