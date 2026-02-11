# Đặc tả Java Virtual Machine — Bản dịch tiếng Việt (3 chương đầu)

Bản dịch dễ hiểu ba chương đầu của *The Java Virtual Machine Specification, Java SE 24 Edition*, kèm ví dụ minh họa. Nội dung gốc tiếng Anh nằm trong các thư mục `1.introduction`, `2.the-structure-of-the-java-virtual-machine`, `3.compiling-for-the-java-virtual-machine` ở root dự án (file README-ENG.MD).

---

## Mục lục

### [Chương 1. Giới thiệu](1.introduction/0-chapter-introduction/README-VI.MD)

- [1.1. Đôi nét về lịch sử](1.introduction/1.1-a-bit-of-history/README-VI.MD)
- [1.2. Java Virtual Machine](1.introduction/1.2-the-java-virtual-machine/README-VI.MD)
- [1.3. Tổ chức của đặc tả](1.introduction/1.3-organization-of-the-specification/README-VI.MD)
- [1.4. Ký hiệu](1.introduction/1.4-notation/README-VI.MD)

### [Chương 2. Cấu trúc của Java Virtual Machine](2.the-structure-of-the-java-virtual-machine/0-chapter-introduction/README-VI.MD)

- [2.1. Định dạng class File](2.the-structure-of-the-java-virtual-machine/2.1-the-class-file-format/README-VI.MD)
- [2.2. Kiểu dữ liệu](2.the-structure-of-the-java-virtual-machine/2.2-data-types/README-VI.MD)
- [2.3. Kiểu và giá trị nguyên thủy](2.the-structure-of-the-java-virtual-machine/2.3-primitive-types-and-values/README-VI.MD)
  - [2.3.1. Kiểu và giá trị nguyên](2.the-structure-of-the-java-virtual-machine/2.3.1-integral-types-and-values/README-VI.MD)
  - [2.3.2. Kiểu và giá trị dấu phẩy động](2.the-structure-of-the-java-virtual-machine/2.3.2-floating-point-types-and-values/README-VI.MD)
  - [2.3.3. Kiểu returnAddress](2.the-structure-of-the-java-virtual-machine/2.3.3-the-returnaddress-type-and-values/README-VI.MD)
  - [2.3.4. Kiểu boolean](2.the-structure-of-the-java-virtual-machine/2.3.4-the-boolean-type/README-VI.MD)
- [2.4. Kiểu tham chiếu và giá trị](2.the-structure-of-the-java-virtual-machine/2.4-reference-types-and-values/README-VI.MD)
- [2.5. Các vùng dữ liệu lúc chạy](2.the-structure-of-the-java-virtual-machine/2.5-run-time-data-areas/README-VI.MD)
  - [2.5.1. Thanh ghi pc](2.the-structure-of-the-java-virtual-machine/2.5.1-the-pc-register/README-VI.MD)
  - [2.5.2. Ngăn xếp JVM](2.the-structure-of-the-java-virtual-machine/2.5.2-java-virtual-machine-stacks/README-VI.MD)
  - [2.5.3. Heap](2.the-structure-of-the-java-virtual-machine/2.5.3-heap/README-VI.MD)
  - [2.5.4. Vùng phương thức](2.the-structure-of-the-java-virtual-machine/2.5.4-method-area/README-VI.MD)
  - [2.5.5. Run-time constant pool](2.the-structure-of-the-java-virtual-machine/2.5.5-run-time-constant-pool/README-VI.MD)
  - [2.5.6. Ngăn xếp phương thức native](2.the-structure-of-the-java-virtual-machine/2.5.6-native-method-stacks/README-VI.MD)
- [2.6. Frame](2.the-structure-of-the-java-virtual-machine/2.6-frames/README-VI.MD)
  - [2.6.1. Biến cục bộ](2.the-structure-of-the-java-virtual-machine/2.6.1-local-variables/README-VI.MD)
  - [2.6.2. Ngăn xếp toán hạng](2.the-structure-of-the-java-virtual-machine/2.6.2-operand-stacks/README-VI.MD)
  - [2.6.3. Liên kết động](2.the-structure-of-the-java-virtual-machine/2.6.3-dynamic-linking/README-VI.MD)
  - [2.6.4. Hoàn tất bình thường lời gọi phương thức](2.the-structure-of-the-java-virtual-machine/2.6.4-normal-method-invocation-completion/README-VI.MD)
  - [2.6.5. Hoàn tất đột ngột lời gọi phương thức](2.the-structure-of-the-java-virtual-machine/2.6.5-abrupt-method-invocation-completion/README-VI.MD)
- [2.7. Biểu diễn đối tượng](2.the-structure-of-the-java-virtual-machine/2.7-representation-of-objects/README-VI.MD)
- [2.8. Số học dấu phẩy động](2.the-structure-of-the-java-virtual-machine/2.8-floating-point-arithmetic/README-VI.MD)
- [2.9. Các phương thức đặc biệt](2.the-structure-of-the-java-virtual-machine/2.9-special-methods/README-VI.MD)
  - [2.9.1. Phương thức khởi tạo thể hiện](2.the-structure-of-the-java-virtual-machine/2.9.1-instance-initialization-methods/README-VI.MD)
  - [2.9.2. Phương thức khởi tạo class](2.the-structure-of-the-java-virtual-machine/2.9.2-class-initialization-methods/README-VI.MD)
  - [2.9.3. Phương thức đa hình chữ ký](2.the-structure-of-the-java-virtual-machine/2.9.3-signature-polymorphic-methods/README-VI.MD)
- [2.10. Ngoại lệ](2.the-structure-of-the-java-virtual-machine/2.10-exceptions/README-VI.MD)
- [2.11. Tóm tắt bộ lệnh](2.the-structure-of-the-java-virtual-machine/2.11-instruction-set-summary/README-VI.MD)
  - [2.11.1. Kiểu và JVM](2.the-structure-of-the-java-virtual-machine/2.11.1-types-and-the-java-virtual-machine/README-VI.MD)
  - [2.11.2. Lệnh load và store](2.the-structure-of-the-java-virtual-machine/2.11.2-load-and-store-instructions/README-VI.MD)
  - [2.11.3. Lệnh số học](2.the-structure-of-the-java-virtual-machine/2.11.3-arithmetic-instructions/README-VI.MD)
  - [2.11.4. Lệnh chuyển kiểu](2.the-structure-of-the-java-virtual-machine/2.11.4-type-conversion-instructions/README-VI.MD)
  - [2.11.5. Tạo và thao tác đối tượng](2.the-structure-of-the-java-virtual-machine/2.11.5-object-creation-and-manipulation/README-VI.MD)
  - [2.11.6. Lệnh quản lý ngăn xếp toán hạng](2.the-structure-of-the-java-virtual-machine/2.11.6-operand-stack-management-instructions/README-VI.MD)
  - [2.11.7. Lệnh chuyển điều khiển](2.the-structure-of-the-java-virtual-machine/2.11.7-control-transfer-instructions/README-VI.MD)
  - [2.11.8. Lệnh gọi phương thức và return](2.the-structure-of-the-java-virtual-machine/2.11.8-method-invocation-and-return-instructions/README-VI.MD)
  - [2.11.9. Ném ngoại lệ](2.the-structure-of-the-java-virtual-machine/2.11.9-throwing-exceptions/README-VI.MD)
  - [2.11.10. Đồng bộ hóa](2.the-structure-of-the-java-virtual-machine/2.11.10-synchronization/README-VI.MD)
- [2.12. Thư viện class](2.the-structure-of-the-java-virtual-machine/2.12-class-libraries/README-VI.MD)
- [2.13. Thiết kế công khai, triển khai riêng tư](2.the-structure-of-the-java-virtual-machine/2.13-public-design-private-implementation/README-VI.MD)

### [Chương 3. Biên dịch cho Java Virtual Machine](3.compiling-for-the-java-virtual-machine/0-chapter-introduction/README-VI.MD)

- [3.1. Định dạng ví dụ](3.compiling-for-the-java-virtual-machine/3.1-format-of-examples/README-VI.MD)
- [3.2. Hằng, biến cục bộ và cấu trúc điều khiển](3.compiling-for-the-java-virtual-machine/3.2-use-of-constants-local-variables-and-control-constructs/README-VI.MD)
- [3.3. Số học](3.compiling-for-the-java-virtual-machine/3.3-arithmetic/README-VI.MD)
- [3.4. Truy cập run-time constant pool](3.compiling-for-the-java-virtual-machine/3.4-accessing-the-run-time-constant-pool/README-VI.MD)
- [3.5. Thêm ví dụ điều khiển](3.compiling-for-the-java-virtual-machine/3.5-more-control-examples/README-VI.MD)
- [3.6. Nhận đối số](3.compiling-for-the-java-virtual-machine/3.6-receiving-arguments/README-VI.MD)
- [3.7. Gọi phương thức](3.compiling-for-the-java-virtual-machine/3.7-invoking-methods/README-VI.MD)
- [3.8. Làm việc với thể hiện class](3.compiling-for-the-java-virtual-machine/3.8-working-with-class-instances/README-VI.MD)
- [3.9. Mảng](3.compiling-for-the-java-virtual-machine/3.9-arrays/README-VI.MD)
- [3.10. Biên dịch switch](3.compiling-for-the-java-virtual-machine/3.10-compiling-switches/README-VI.MD)
- [3.11. Thao tác trên ngăn xếp toán hạng](3.compiling-for-the-java-virtual-machine/3.11-operations-on-the-operand-stack/README-VI.MD)
- [3.12. Ném và xử lý ngoại lệ](3.compiling-for-the-java-virtual-machine/3.12-throwing-and-handling-exceptions/README-VI.MD)
- [3.13. Biên dịch finally](3.compiling-for-the-java-virtual-machine/3.13-compiling-finally/README-VI.MD)
- [3.14. Đồng bộ hóa](3.compiling-for-the-java-virtual-machine/3.14-synchronization/README-VI.MD)
- [3.15. Annotation](3.compiling-for-the-java-virtual-machine/3.15-annotations/README-VI.MD)
- [3.16. Module](3.compiling-for-the-java-virtual-machine/3.16-modules/README-VI.MD)

---

## Bảng thuật ngữ Anh – Việt

| English | Tiếng Việt |
|---------|------------|
| abstract machine | máy trừu tượng |
| bootstrap class loader | bootstrap class loader |
| bytecode | bytecode |
| class file | class file / file class |
| constant pool | constant pool / bảng hằng |
| frame | frame |
| heap | heap |
| instruction set | bộ lệnh |
| local variable | biến cục bộ |
| method area | vùng phương thức |
| operand stack | ngăn xếp toán hạng |
| opcode | opcode |
| primitive type | kiểu nguyên thủy |
| reference type | kiểu tham chiếu |
| run-time constant pool | run-time constant pool |
| stack | ngăn xếp |
| throw / throwing exception | ném ngoại lệ |

Tham chiếu chéo trong đặc tả giữ nguyên dạng (§x.y) hoặc (JLS §x.y); số mục tương ứng với bản gốc tiếng Anh.
