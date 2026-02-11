# 5.4.3.1. Giải quyết Class và Interface

Để resolve tham chiếu tượng trưng chưa giải quyết từ D tới class hoặc interface C ký hiệu bởi N, thực hiện:

1. Dùng **defining loader của D** để tải và tạo class/interface ký hiệu bởi N (§5.3). Class/interface đó là C. Mọi ngoại lệ do thất bại tải/tạo C có thể được ném do thất bại class/interface resolution.

2. Nếu C là array class và element type là reference type: resolve đệ quy tham chiếu tượng trưng tới class/interface biểu diễn element type theo thuật toán §5.4.3.1.

3. Áp dụng **access control** cho truy cập từ D tới C (§5.4.4).

Nếu bước 1 và 2 thành công nhưng bước 3 thất bại, C vẫn hợp lệ và dùng được; tuy nhiên resolution thất bại và D bị cấm truy cập C.
