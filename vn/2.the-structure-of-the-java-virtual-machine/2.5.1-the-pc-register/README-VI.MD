# 2.5.1. Thanh ghi pc

Java Virtual Machine có thể hỗ trợ nhiều luồng thực thi cùng lúc (JLS §17). Mỗi luồng JVM có thanh ghi pc (program counter) riêng. Tại mỗi thời điểm, mỗi luồng đang thực thi mã của một phương thức duy nhất — phương thức hiện tại (§2.6) của luồng đó. Nếu phương thức đó không phải native, thanh ghi pc chứa địa chỉ lệnh JVM đang được thực thi. Nếu phương thức đang được luồng thực thi là native, giá trị thanh ghi pc của JVM là không xác định. Thanh ghi pc của JVM đủ rộng để chứa returnAddress hoặc con trỏ native trên nền tảng cụ thể.
