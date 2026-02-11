# 4.10.2. Xác minh bằng Suy luận Kiểu (Verification by Type Inference)

Verification by type inference (type inference) dùng **bytecode verifier** suy luận kiểu tại mỗi điểm thay vì dựa vào StackMapTable. Bắt buộc hỗ trợ để verify class file version &lt; 50.0; không dùng cho version ≥ 50.0 (dùng type checking §4.10.1). Các mục §4.10.2.1–§4.10.2.5 mô tả quy trình verification, bytecode verifier, giá trị long/double, instance init và object mới tạo, exception và finally. Chi tiết đặc tả gốc §4.10.2.
