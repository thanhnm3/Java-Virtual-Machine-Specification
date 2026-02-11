# 5.1. Run-Time Constant Pool

JVM duy trì một **run-time constant pool** cho mỗi class và interface (§2.5.5). Cấu trúc dữ liệu này phục vụ nhiều mục đích tương tự bảng ký hiệu (symbol table) trong triển khai ngôn ngữ lập trình truyền thống. Bảng `constant_pool` trong biểu diễn nhị phân của class/interface (§4.4) được dùng để xây dựng run-time constant pool khi tạo class hoặc interface (§5.3).

Run-time constant pool có hai loại mục: **tham chiếu tượng trưng** (symbolic references) — có thể được resolve sau (§5.4.3), và **hằng tĩnh** (static constants) — không cần xử lý thêm.

Các tham chiếu tượng trưng trong run-time constant pool được suy ra từ các mục trong bảng `constant_pool` theo cấu trúc từng mục:

- Tham chiếu tới class hoặc interface lấy từ cấu trúc `CONSTANT_Class_info` (§4.4.1). Tên class/interface có dạng:
  - Với class (không phải mảng) hoặc interface: tên là **binary name** (§4.2.1).
  - Với class mảng n chiều: tên bắt đầu bằng n ký tự `[`, tiếp theo là biểu diễn kiểu phần tử:
    - Nếu phần tử là kiểu primitive: dùng field descriptor tương ứng (§4.3.2).
    - Nếu phần tử là reference type: ký tự `L`, rồi binary name của kiểu phần tử, rồi `;`.
- Tham chiếu tới field lấy từ `CONSTANT_Fieldref_info` (§4.4.2): gồm tên và descriptor của field, cùng tham chiếu tới class/interface chứa field.
- Tham chiếu tới method của class lấy từ `CONSTANT_Methodref_info` (§4.4.2).
- Tham chiếu tới method của interface lấy từ `CONSTANT_InterfaceMethodref_info` (§4.4.2).
- Tham chiếu tới method handle lấy từ `CONSTANT_MethodHandle_info` (§4.4.8).
- Tham chiếu tới method type lấy từ `CONSTANT_MethodType_info` (§4.4.9): cho method descriptor (§4.3.3).
- Tham chiếu tới hằng tính toán động lấy từ `CONSTANT_Dynamic_info` (§4.4.10): gồm method handle để gọi tính giá trị, chuỗi tham chiếu/hằng tĩnh làm đối số, unqualified name và field descriptor.
- Tham chiếu tới call site tính toán động lấy từ `CONSTANT_InvokeDynamic_info` (§4.4.10): tương tự, dùng trong lệnh `invokedynamic`.

**Hằng tĩnh** trong run-time constant pool cũng suy từ bảng `constant_pool`:

- **String constant**: tham chiếu tới instance của `String`, từ `CONSTANT_String_info` (§4.4.3). JVM xem chuỗi code point; nếu `String.intern` đã được gọi trên instance có cùng nội dung thì dùng instance đó, không thì tạo instance mới rồi gọi `intern`.
- **Numeric constants**: từ `CONSTANT_Integer_info`, `CONSTANT_Float_info`, `CONSTANT_Long_info`, `CONSTANT_Double_info` (§4.4.4, §4.4.5). Float/Double theo định dạng IEEE 754.

Các cấu trúc `CONSTANT_NameAndType_info`, `CONSTANT_Module_info`, `CONSTANT_Package_info`, `CONSTANT_Utf8_info` chỉ dùng gián tiếp khi xây run-time constant pool; không có mục run-time constant pool tương ứng trực tiếp.

Một số mục trong run-time constant pool là **loadable**: có thể đưa lên stack bởi các lệnh `ldc` (§ldc, §ldc_w, §ldc2_w) hoặc dùng làm đối số tĩnh cho bootstrap method (§5.4.3.6). Theo Table 4.4-C, các mục loadable gồm: tham chiếu tới class/interface, method handle, method type, hằng tính toán động, và hằng tĩnh.
