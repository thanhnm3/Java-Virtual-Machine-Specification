# 6.2. Các opcode dành riêng

Ngoài các opcode của các lệnh được đặc tả ở phần sau trong chương này (dùng trong class file §4 – Định dạng class file), có ba opcode được **dành riêng** cho việc sử dụng nội bộ bởi bản triển khai JVM. Nếu bộ lệnh JVM được mở rộng trong tương lai, ba opcode dành riêng này được đảm bảo sẽ không bị sử dụng.

Hai trong số các opcode dành riêng, số 254 (0xfe) và 255 (0xff), lần lượt có mnemonics **impdep1** và **impdep2**. Các lệnh này nhằm cung cấp "cửa sau" hoặc bẫy tới chức năng đặc thù triển khai, tương ứng trong phần mềm và phần cứng. Opcode dành riêng thứ ba, số 202 (0xca), có mnemonic **breakpoint** và dùng cho trình gỡ lỗi (debugger) để triển khai điểm dừng.

Dù đã được dành riêng, các opcode này chỉ có thể được dùng bên trong bản triển khai JVM. Chúng **không được xuất hiện** trong class file hợp lệ. Các công cụ như debugger hay bộ sinh mã JIT (§2.13) có thể tương tác trực tiếp với mã JVM đã được tải và thực thi có thể gặp các opcode này. Các công cụ đó nên xử lý một cách an toàn nếu gặp bất kỳ lệnh dành riêng nào.
