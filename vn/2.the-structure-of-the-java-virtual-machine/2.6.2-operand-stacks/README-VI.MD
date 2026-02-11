# 2.6.2. Ngăn xếp toán hạng

Mỗi frame (§2.6) chứa một ngăn xếp LIFO (last-in-first-out) gọi là *ngăn xếp toán hạng*. Độ sâu tối đa của ngăn xếp toán hạng được xác định tại thời điểm biên dịch và cung cấp kèm mã của phương thức (§4.7.3).

Khi ngữ cảnh rõ ràng, đôi khi ta gọi ngăn xếp toán hạng của frame hiện tại đơn giản là "ngăn xếp toán hạng".

Ngăn xếp toán hạng rỗng khi frame chứa nó được tạo. JVM cung cấp các lệnh để đưa hằng hoặc giá trị từ biến cục bộ hoặc field lên ngăn xếp toán hạng. Các lệnh khác lấy toán hạng từ ngăn xếp, thao tác và đẩy kết quả trở lại. Ngăn xếp toán hạng cũng dùng để chuẩn bị tham số truyền cho phương thức và nhận kết quả phương thức.

Ví dụ: lệnh `iadd` (§iadd) cộng hai giá trị int. Nó yêu cầu hai giá trị int cần cộng nằm ở đỉnh ngăn xếp, do các lệnh trước đẩy lên. Hai giá trị int được lấy ra khỏi ngăn xếp, được cộng, và tổng được đẩy lại lên ngăn xếp. Các tính toán con có thể lồng nhau trên ngăn xếp, tạo ra giá trị dùng cho tính toán bao ngoài.

Mỗi ô trên ngăn xếp toán hạng có thể chứa giá trị của bất kỳ kiểu JVM nào, kể cả long hoặc double.

Giá trị từ ngăn xếp toán hạng phải được thao tác đúng theo kiểu. Không thể, chẳng hạn, đẩy hai int rồi coi chúng là long, hay đẩy hai float rồi cộng bằng `iadd`. Một số ít lệnh JVM (các lệnh dup (§dup) và swap (§swap)) thao tác trên vùng dữ liệu lúc chạy như giá trị thô không quan tâm kiểu; các lệnh này được định nghĩa sao cho không thể dùng để sửa hay tách từng giá trị. Các ràng buộc này được thực thi qua xác minh class file (§4.10).

Tại mỗi thời điểm, ngăn xếp toán hạng có một độ sâu tương ứng: giá trị long hoặc double đóng góp 2 đơn vị, giá trị kiểu khác đóng góp 1 đơn vị.
