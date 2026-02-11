# 2.3. Kiểu và giá trị nguyên thủy

Các kiểu dữ liệu nguyên thủy mà JVM hỗ trợ gồm: kiểu số, kiểu boolean (§2.3.4) và kiểu returnAddress (§2.3.3).

Kiểu số gồm kiểu nguyên (§2.3.1) và kiểu dấu phẩy động (§2.3.2).

**Các kiểu nguyên:**

- **byte**: giá trị là số nguyên 8-bit bù hai có dấu, giá trị mặc định là 0.
- **short**: giá trị là số nguyên 16-bit bù hai có dấu, giá trị mặc định là 0.
- **int**: giá trị là số nguyên 32-bit bù hai có dấu, giá trị mặc định là 0.
- **long**: giá trị là số nguyên 64-bit bù hai có dấu, giá trị mặc định là 0.
- **char**: giá trị là số nguyên 16-bit không dấu biểu diễn mã điểm Unicode trong Basic Multilingual Plane, mã hóa UTF-16, giá trị mặc định là điểm mã null ('\u0000').

**Các kiểu dấu phẩy động:**

- **float**: giá trị tương ứng chính xác với giá trị biểu diễn được trong định dạng IEEE 754 binary32 32-bit, giá trị mặc định là dương không.
- **double**: giá trị tương ứng chính xác với định dạng IEEE 754 binary64 64-bit, giá trị mặc định là dương không.

Giá trị kiểu boolean mã hóa true và false; giá trị mặc định là false.

Ấn bản đầu của The Java® Virtual Machine Specification không coi boolean là kiểu JVM. Tuy nhiên, giá trị boolean vẫn được JVM hỗ trợ hạn chế. Ấn bản thứ hai đã làm rõ bằng cách coi boolean là một kiểu.

Giá trị kiểu returnAddress là con trỏ tới opcode của các lệnh JVM. Trong các kiểu nguyên thủy, chỉ returnAddress không tương ứng trực tiếp với kiểu trong ngôn ngữ Java.
