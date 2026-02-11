# Chương 3. Biên dịch cho Java Virtual Machine

Java Virtual Machine được thiết kế để hỗ trợ ngôn ngữ lập trình Java. Phần mềm JDK của Oracle gồm trình biên dịch từ mã nguồn Java sang bộ lệnh JVM và hệ thống thực thi triển khai bản thân JVM. Hiểu cách một trình biên dịch sử dụng JVM hữu ích cho người viết trình biên dịch tương lai cũng như người muốn hiểu JVM. Các mục có đánh số trong chương này không mang tính chuẩn hóa (non-normative).

Lưu ý: thuật ngữ "compiler" đôi khi dùng để chỉ bộ dịch từ bộ lệnh JVM sang bộ lệnh CPU cụ thể — ví dụ bộ sinh mã just-in-time (JIT) chỉ sinh lệnh phụ thuộc nền tảng sau khi mã JVM đã được tải. Chương này không đề cập vấn đề sinh mã, chỉ đề cập việc biên dịch mã nguồn Java sang lệnh JVM.
