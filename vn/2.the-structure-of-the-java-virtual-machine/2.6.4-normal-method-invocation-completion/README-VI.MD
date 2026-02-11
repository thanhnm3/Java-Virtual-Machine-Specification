# 2.6.4. Hoàn tất bình thường lời gọi phương thức

Một lời gọi phương thức hoàn tất *bình thường* nếu lời gọi đó không gây ra ngoại lệ (§2.10) — dù do JVM ném trực tiếp hay do thực thi câu lệnh throw tường minh. Nếu lời gọi phương thức hiện tại hoàn tất bình thường thì có thể có giá trị trả về cho phương thức gọi. Điều này xảy ra khi phương thức được gọi thực thi một trong các lệnh return (§2.11.8); lựa chọn lệnh phải phù hợp với kiểu giá trị trả về (nếu có).

Trong trường hợp này frame hiện tại (§2.6) được dùng để khôi phục trạng thái của phương thức gọi, gồm biến cục bộ và ngăn xếp toán hạng; program counter của phương thức gọi được tăng thích hợp để bỏ qua lệnh gọi phương thức. Thực thi sau đó tiếp tục bình thường trong frame của phương thức gọi, với giá trị trả về (nếu có) được đẩy lên ngăn xếp toán hạng của frame đó.
