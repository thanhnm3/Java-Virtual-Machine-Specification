# Chương 4. Định dạng Class File

Chương này mô tả định dạng class file của Java Virtual Machine. Mỗi class file chứa định nghĩa của đúng một class, interface hoặc module. Dù class/interface/module có thể không có biểu diễn trong file (ví dụ do class loader sinh ra), ta vẫn gọi mọi biểu diễn hợp lệ là ở định dạng class file.

Class file là luồng byte 8-bit. Số 16-bit và 32-bit được tạo bằng cách đọc hai và bốn byte; dữ liệu đa byte lưu big-endian. Chương này định nghĩa u1, u2, u4 cho số unsigned 1-, 2-, 4-byte. Trong Java SE Platform API, định dạng được hỗ trợ bởi java.io.DataInput, DataOutput, DataInputStream, DataOutputStream.

Định dạng được trình bày bằng cấu trúc giả kiểu C. Nội dung các cấu trúc mô tả class file gọi là item. Các item lưu tuần tự, không padding. Bảng gồm item kích thước thay đổi; không thể suy offset byte từ chỉ mục bảng. Khi gọi là array thì gồm item kích thước cố định liên tiếp. Tham chiếu ASCII nghĩa là code point Unicode tương ứng.
