# 2.11.3. Lệnh số học

Các lệnh số học tính kết quả thường là hàm của hai giá trị trên ngăn xếp toán hạng và đẩy kết quả trở lại. Có hai nhóm chính: thao tác trên số nguyên và trên số dấu phẩy động; trong mỗi nhóm lệnh được chuyên cho từng kiểu số của JVM. Không có hỗ trợ trực tiếp số học nguyên cho byte, short, char (§2.11.1) hay boolean; các thao tác đó do lệnh thao tác trên int xử lý. Lệnh nguyên và dấu phẩy động cũng khác về overflow và chia cho không.

**Các lệnh:** Cộng (iadd, ladd, fadd, dadd), Trừ (isub, lsub, fsub, dsub), Nhân (imul, lmul, fmul, dmul), Chia (idiv, ldiv, fdiv, ddiv), Dư (irem, lrem, frem, drem), Đổi dấu (ineg, lneg, fneg, dneg), Dịch bit (ishl, ishr, iushr, lshl, lshr, lushr), OR/AND/XOR bit (ior, lor, iand, land, ixor, lxor), Tăng biến cục bộ (iinc), So sánh (dcmpg, dcmpl, fcmpg, fcmpl, lcmp).

Ngữ nghĩa toán tử Java cho số nguyên và dấu phẩy động (JLS §4.2.2, §4.2.4) được hỗ trợ trực tiếp bởi ngữ nghĩa bộ lệnh JVM.

JVM không báo overflow khi thao tác trên kiểu nguyên. Chỉ idiv, ldiv, irem, lrem có thể ném ngoại lệ (ArithmeticException khi chia cho không).

JVM không báo overflow/underflow cho dấu phẩy động. Lệnh dấu phẩy động không bao giờ khiến JVM ném ngoại lệ lúc chạy. Overflow → vô cùng có dấu; underflow → giá trị subnormal hoặc zero có dấu; kết quả không xác định toán học → NaN. Mọi phép số với NaN cho toán hạng đều cho kết quả NaN.

So sánh long (lcmp) là so sánh có dấu. So sánh dấu phẩy động (dcmpg, dcmpl, fcmpg, fcmpl) dùng so sánh nonsignaling của IEEE 754.
