# 4.10.2.3. Giá trị Kiểu long và double

Trong verification by type inference, giá trị long và double chiếm hai word trên operand stack và hai slot local variable; không được tách hoặc đảo thứ tự. Verifier phải theo dõi đúng cặp slot. Chi tiết đặc tả gốc §4.10.2.3.
