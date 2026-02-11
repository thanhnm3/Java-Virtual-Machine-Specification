# Chương 2. Cấu trúc của Java Virtual Machine

Tài liệu này đặc tả một máy trừu tượng. Nó không mô tả bất kỳ bản triển khai cụ thể nào của Java Virtual Machine.

Để triển khai Java Virtual Machine đúng, bạn chỉ cần có khả năng đọc định dạng class file và thực hiện đúng các thao tác được đặc tả trong đó. Các chi tiết triển khai không thuộc đặc tả JVM sẽ hạn chế không cần thiết sự sáng tạo của người triển khai. Ví dụ: bố cục bộ nhớ của các vùng dữ liệu lúc chạy, thuật toán thu gom rác sử dụng, và mọi tối ưu nội bộ của các lệnh JVM (ví dụ biên dịch chúng sang mã máy) đều do người triển khai quyết định.

Mọi tham chiếu tới Unicode trong đặc tả này dựa trên The Unicode Standard, Version 16.0.0, tại https://www.unicode.org/.
