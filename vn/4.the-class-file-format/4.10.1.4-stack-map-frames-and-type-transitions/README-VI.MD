# 4.10.1.4. Stack Map Frame và Chuyển Kiểu

Stack map frame mô tả verification type của từng slot operand stack và local variable tại một offset. Chuyển đổi (transition) giữa frame tại offset khác nhau phải hợp lệ: kiểu được gán phải assignable; độ sâu stack và số local nhất quán. Full frame vs chopped frame. Chi tiết đặc tả gốc §4.10.1.4.
