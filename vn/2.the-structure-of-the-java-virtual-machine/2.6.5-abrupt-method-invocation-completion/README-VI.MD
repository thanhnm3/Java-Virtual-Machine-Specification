# 2.6.5. Hoàn tất đột ngột lời gọi phương thức

Một lời gọi phương thức hoàn tất *đột ngột* nếu việc thực thi một lệnh JVM trong phương thức khiến JVM ném ngoại lệ (§2.10) và ngoại lệ đó không được xử lý trong phương thức. Thực thi lệnh `athrow` (§athrow) cũng khiến ngoại lệ được ném tường minh; nếu không được phương thức hiện tại bắt, dẫn đến hoàn tất đột ngột. Lời gọi phương thức hoàn tất đột ngột không bao giờ trả giá trị về cho phương thức gọi.
