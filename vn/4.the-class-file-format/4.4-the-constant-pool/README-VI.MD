# 4.4. Constant Pool

Lệnh JVM không phụ thuộc bố cục runtime của class, interface, instance hay mảng; thay vào đó tham chiếu thông tin tượng trưng trong bảng **constant_pool**.

Mỗi mục constant_pool có dạng: cp_info { u1 tag; u1 info[]; }. Byte tag 1 byte chỉ loại hằng; có 17 loại (Table 4.4-A theo mục, Table 4.4-B theo tag và phiên bản class file/Java SE). Mỗi tag theo sau bởi hai hoặc nhiều byte; định dạng phụ thuộc tag. Trong class file phiên bản v, mỗi mục phải có tag đã được định nghĩa trong phiên bản v trở về trước (§4.1).

Một số mục **loadable** vì biểu diễn thực thể có thể đưa lên stack lúc runtime (Table 4.4-C). Trừ CONSTANT_Class, tag được coi loadable từ đúng phiên bản định dạng đầu tiên định nghĩa tag đó.
