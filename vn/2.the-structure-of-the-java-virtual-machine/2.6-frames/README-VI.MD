# 2.6. Frame

Frame dùng để lưu dữ liệu và kết quả trung gian, thực hiện liên kết động (dynamic linking), trả về giá trị cho phương thức và phát sinh ngoại lệ.

Một frame mới được tạo mỗi khi gọi một phương thức. Frame bị hủy khi lời gọi phương thức hoàn tất — dù bình thường hay đột ngột (ném ngoại lệ không bắt). Frame được cấp phát từ ngăn xếp JVM (§2.5.2) của luồng tạo frame. Mỗi frame có mảng biến cục bộ riêng (§2.6.1), ngăn xếp toán hạng riêng (§2.6.2) và tham chiếu tới run-time constant pool (§2.5.5) của class chứa phương thức hiện tại.

Frame có thể được mở rộng bằng thông tin đặc thù triển khai, ví dụ thông tin gỡ lỗi.

Kích thước mảng biến cục bộ và ngăn xếp toán hạng được xác định tại thời điểm biên dịch và cung cấp kèm mã của phương thức (§4.7.3). Do đó kích thước cấu trúc dữ liệu frame chỉ phụ thuộc bản triển khai JVM, và bộ nhớ cho các cấu trúc này có thể được cấp đồng thời khi gọi phương thức.

Chỉ một frame — frame của phương thức đang thực thi — là đang hoạt động tại mỗi thời điểm trong một luồng điều khiển. Frame này gọi là *frame hiện tại*, phương thức của nó là *phương thức hiện tại*. Class định nghĩa phương thức hiện tại là *class hiện tại*. Thao tác trên biến cục bộ và ngăn xếp toán hạng thường là đối với frame hiện tại.

Frame không còn là hiện tại khi phương thức của nó gọi phương thức khác hoặc khi phương thức hoàn tất. Khi gọi phương thức, frame mới được tạo và trở thành hiện tại khi điều khiển chuyển sang phương thức mới. Khi phương thức trả về, frame hiện tại truyền kết quả (nếu có) về frame trước; frame hiện tại bị loại bỏ và frame trước trở thành hiện tại.

Frame do một luồng tạo ra là cục bộ của luồng đó và không thể được luồng khác tham chiếu.
