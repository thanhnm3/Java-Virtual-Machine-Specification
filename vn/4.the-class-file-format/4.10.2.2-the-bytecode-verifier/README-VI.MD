# 4.10.2.2. Bytecode Verifier

Bytecode verifier là thành phần thực hiện verification by type inference: mô phỏng thực thi, suy luận kiểu và độ sâu stack tại mỗi offset, kiểm tra mọi lệnh và mọi đường đi. Có thể triển khai bằng dataflow analysis hoặc mô phỏng. Chi tiết đặc tả gốc §4.10.2.2.
