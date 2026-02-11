# 2.3.2. Kiểu và giá trị dấu phẩy động

Các kiểu dấu phẩy động là float và double, về khái niệm gắn với định dạng và phép toán IEEE 754 binary32 32-bit và binary64 64-bit, theo IEEE 754 Standard (JLS §1.7).

Từ Java SE 15 trở đi, JVM dùng phiên bản 2019 của IEEE 754. Trước Java SE 15, JVM dùng phiên bản 1985, trong đó binary32 gọi là single format và binary64 gọi là double format.

IEEE 754 bao gồm không chỉ số dương và âm (dấu và độ lớn) mà còn dương không và âm không, dương vô cùng và âm vô cùng, và giá trị đặc biệt Not-a-Number (viết tắt NaN). Giá trị NaN dùng để biểu diễn kết quả của một số phép không hợp lệ như chia không cho không. Hằng NaN kiểu float và double được định nghĩa sẵn là `Float.NaN` và `Double.NaN`.

Các giá trị hữu hạn khác không của kiểu dấu phẩy động có thể biểu diễn dạng s · m · 2^(e − N + 1), trong đó:

- s là +1 hoặc -1,
- m là số nguyên dương nhỏ hơn 2^N,
- e là số nguyên từ Emin = -(2^(K-1)-2) đến Emax = 2^(K-1)-1 (bao gồm),
- N và K là tham số phụ thuộc kiểu.

Một số giá trị có thể biểu diễn theo nhiều cách. Ví dụ: nếu giá trị v có thể biểu diễn với các giá trị s, m, e nào đó, mà m chẵn và e < 2^(K-1), ta có thể giảm m một nửa và tăng e lên 1 để có biểu diễn thứ hai cho cùng v.

Biểu diễn gọi là *chuẩn hóa* (normalized) nếu m ≥ 2^(N-1); ngược lại gọi là *dưới chuẩn* (subnormal). Nếu giá trị không thể biểu diễn với m ≥ 2^(N-1) thì gọi là giá trị dưới chuẩn (độ lớn nhỏ hơn độ lớn giá trị chuẩn nhỏ nhất).

Ràng buộc tham số N, K (và Emin, Emax) cho float và double tóm tắt trong Bảng 2.3.2-A.

**Bảng 2.3.2-A. Tham số dấu phẩy động**

| Tham số | float | double |
|---------|-------|--------|
| N       | 24    | 53     |
| K       | 8     | 11     |
| Emax    | +127  | +1023  |
| Emin    | -126  | -1022  |

Ngoại trừ NaN, các giá trị dấu phẩy động có thứ tự: từ nhỏ đến lớn là âm vô cùng, các giá trị hữu hạn âm khác không, dương không và âm không, các giá trị hữu hạn dương khác không, và dương vô cùng.

IEEE 754 cho phép nhiều giá trị NaN khác nhau cho binary32 và binary64. Tuy nhiên, nền tảng Java SE thường coi các NaN của một kiểu dấu phẩy động như gộp về một giá trị chuẩn; do đó đặc tả này thường nói "một NaN" như thể một giá trị chuẩn.

Theo IEEE 754, phép dấu phẩy động với toán hạng không phải NaN có thể cho kết quả NaN. IEEE 754 định nghĩa tập mẫu bit NaN nhưng không bắt buộc mẫu cụ thể; điều này do kiến trúc phần cứng quyết định. Lập trình viên có thể tạo NaN với mẫu bit khác nhau để mã hóa thông tin chẩn đoán. Có thể tạo các NaN này bằng `Float.intBitsToFloat` và `Double.longBitsToDouble`. Ngược lại, để xem mẫu bit của NaN có thể dùng `Float.floatToRawIntBits` và `Double.doubleToRawLongBits`.

Dương không và âm không so sánh bằng nhau, nhưng có phép khác phân biệt được; ví dụ 1.0/0.0 cho dương vô cùng, 1.0/(-0.0) cho âm vô cùng.

NaN không có thứ tự: so sánh số và kiểm tra bằng số có giá trị false nếu một hoặc cả hai toán hạng là NaN. Đặc biệt, so sánh bằng một giá trị với chính nó cho false khi và chỉ khi giá trị đó là NaN. So sánh khác số cho true nếu một toán hạng là NaN.
