# 4.10.2.1. Quy trình Verification by Type Inference

Quy trình tổng quát: verifier duyệt bytecode, duy trì tập trạng thái (operand stack + local variable) có thể tại mỗi offset; mỗi lệnh cập nhật trạng thái; nếu có nhánh hội tụ thì merge trạng thái; phát hiện vi phạm (overflow/underflow, kiểu sai) → VerifyError. Chi tiết đặc tả gốc §4.10.2.1.
