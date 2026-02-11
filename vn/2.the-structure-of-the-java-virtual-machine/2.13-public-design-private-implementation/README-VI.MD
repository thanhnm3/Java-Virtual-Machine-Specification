# 2.13. Thiết kế công khai, triển khai riêng tư

Đến đây đặc tả đã phác họa góc nhìn công khai của Java Virtual Machine: định dạng class file và bộ lệnh. Các thành phần này quan trọng cho tính độc lập phần cứng, hệ điều hành và triển khai của JVM. Người triển khai có thể coi chúng như phương tiện trao đổi an toàn các mảnh chương trình giữa các máy chủ cùng triển khai nền tảng Java SE, hơn là bản vẽ phải tuân theo y nguyên.

Cần hiểu ranh giới giữa thiết kế công khai và triển khai riêng tư. Bản triển khai JVM phải đọc được class file và phải triển khai đúng ngữ nghĩa mã JVM trong đó. Một cách là coi tài liệu này là đặc tả và triển khai theo đúng từng chữ. Nhưng cũng hoàn toàn khả thi và mong muốn cho người triển khai sửa đổi hoặc tối ưu trong ràng buộc của đặc tả. Miễn là định dạng class file có thể đọc và ngữ nghĩa mã được duy trì, người triển khai có thể triển khai ngữ nghĩa đó bằng bất kỳ cách nào. Phần "dưới nắp capô" là việc của người triển khai, miễn giao diện bên ngoài đúng được duy trì cẩn thận.

Có một số ngoại lệ: debugger, profiler và bộ sinh mã JIT có thể cần truy cập các thành phần JVM thường coi là "dưới nắp capô". Oracle phối hợp với các bên triển khai JVM và nhà cung cấp công cụ để phát triển giao diện chung cho các công cụ đó.

Người triển khai có thể dùng sự linh hoạt này để điều chỉnh JVM cho hiệu năng cao, dùng ít bộ nhớ hoặc tính di động. Các lựa chọn triển khai gồm: dịch mã JVM lúc tải hoặc lúc chạy sang bộ lệnh máy ảo khác; dịch sang bộ lệnh native của CPU máy chủ (JIT). Sự tồn tại của máy ảo và định dạng object file được định nghĩa chính xác không cần hạn chế đáng kể sự sáng tạo của người triển khai. JVM được thiết kế để hỗ trợ nhiều bản triển khai khác nhau, vừa giữ tương thích vừa cho phép các giải pháp mới.
