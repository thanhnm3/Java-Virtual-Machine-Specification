# 6.3. Lỗi máy ảo (Virtual Machine Errors)

Bản triển khai JVM ném một đối tượng là thể hiện của lớp con của lớp **VirtualMachineError** khi lỗi nội bộ hoặc giới hạn tài nguyên khiến nó không thể thực hiện đúng ngữ nghĩa mô tả trong chương này. Đặc tả này không thể dự đoán nơi gặp lỗi nội bộ hoặc giới hạn tài nguyên và không bắt buộc thời điểm báo cáo chính xác. Do đó, bất kỳ lớp con VirtualMachineError nào nêu dưới đây đều có thể được ném bất kỳ lúc nào trong quá trình hoạt động của JVM:

- **InternalError**: Đã xảy ra lỗi nội bộ trong bản triển khai JVM do lỗi phần mềm triển khai máy ảo, lỗi phần mềm hệ thống máy chủ bên dưới, hoặc lỗi phần cứng. Lỗi này được đưa ra không đồng bộ (§2.10) khi được phát hiện và có thể xảy ra tại bất kỳ điểm nào trong chương trình.

- **OutOfMemoryError**: Bản triển khai JVM đã hết bộ nhớ ảo hoặc vật lý, và bộ quản lý bộ nhớ tự động không thể thu hồi đủ bộ nhớ để đáp ứng yêu cầu tạo đối tượng.

- **StackOverflowError**: Bản triển khai JVM đã hết vùng stack cho một luồng, thường do luồng thực hiện số lần gọi đệ quy không giới hạn vì lỗi trong chương trình đang chạy.

- **UnknownError**: Đã xảy ra một ngoại lệ hoặc lỗi, nhưng bản triển khai JVM không thể báo cáo ngoại lệ hoặc lỗi thực tế.
