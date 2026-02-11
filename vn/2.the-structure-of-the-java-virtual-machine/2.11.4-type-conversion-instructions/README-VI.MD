# 2.11.4. Lệnh chuyển kiểu

Các lệnh chuyển kiểu cho phép chuyển giữa các kiểu số của JVM — dùng cho chuyển kiểu tường minh trong mã người dùng hoặc bù cho tính không trực giao của bộ lệnh.

**Mở rộng số (widening):** int → long, float, double; long → float, double; float → double. Lệnh: i2l, i2f, i2d, l2f, l2d, f2d. Phần lớn không mất thông tin độ lớn; int→long và int→double giữ nguyên giá trị; float→double cũng giữ nguyên. int→float, long→float, long→double có thể mất độ chính xác (làm tròn theo round to nearest §2.8). Chuyển mở rộng không bao giờ gây ngoại lệ lúc chạy. int→long: sign-extension; char→kiểu nguyên: zero-extension. Không có chuyển mở rộng từ byte, char, short sang int vì chúng đã được mở rộng ngầm sang int (§2.11.1).

**Thu hẹp số (narrowing):** int → byte, short, char; long → int; float → int, long; double → int, long, float. Lệnh: i2b, i2c, i2s, l2i, f2i, f2l, d2i, d2l, d2f. Có thể đổi dấu, đổi độ lớn hoặc mất độ chính xác. int/long → T nguyên: bỏ tất cả bit ngoài n bit thấp (n = số bit của T). Dấu phẩy động → int/long: NaN → 0; không vô cùng thì làm tròn toward zero; quá nhỏ → giá trị nhỏ nhất của int/long; quá lớn → giá trị lớn nhất. double → float: theo IEEE 754, làm tròn round to nearest; quá nhỏ → ±0; quá lớn → ±∞; NaN → NaN. Chuyển thu hẹp không gây ngoại lệ lúc chạy.
