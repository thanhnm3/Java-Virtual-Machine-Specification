# 2.3.3. Kiểu returnAddress và giá trị

Kiểu returnAddress được dùng bởi các lệnh jsr, ret và jsr_w của JVM (§jsr, §ret, §jsr_w). Giá trị kiểu returnAddress là con trỏ tới opcode của các lệnh JVM. Khác với các kiểu nguyên thủy số, returnAddress không tương ứng với kiểu nào trong ngôn ngữ Java và không thể bị chương trình đang chạy sửa đổi.
