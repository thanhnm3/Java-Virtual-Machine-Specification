# 6.4. Định dạng mô tả lệnh

Các lệnh JVM được trình bày trong chương này theo từng mục có dạng như dưới đây, theo thứ tự chữ cái và mỗi lệnh bắt đầu trên một trang mới.

**mnemonic**  
Operation  
Mô tả ngắn của lệnh

**Format**

```
mnemonic
operand1
operand2
...
```

**Forms**  
mnemonic = opcode

**Ngăn xếp toán hạng (Operand Stack)**

..., value1, value2 →

..., value3

**Mô tả (Description)**  
Mô tả dài hơn về ràng buộc trên nội dung ngăn xếp toán hạng hoặc mục constant pool, thao tác thực hiện, kiểu kết quả, v.v.

**Ngoại lệ liên kết (Linking Exceptions)**  
Nếu lệnh có thể ném bất kỳ ngoại lệ liên kết nào khi thực thi, chúng được liệt kê mỗi dòng một ngoại lệ, theo thứ tự phải ném.

**Ngoại lệ lúc chạy (Run-time Exceptions)**  
Nếu lệnh có thể ném bất kỳ ngoại lệ lúc chạy nào khi thực thi, chúng được liệt kê mỗi dòng một ngoại lệ, theo thứ tự phải ném.

Ngoài các ngoại lệ liên kết và lúc chạy (nếu có) đã liệt kê cho một lệnh, lệnh đó không được ném bất kỳ ngoại lệ lúc chạy nào khác ngoại trừ các thể hiện của VirtualMachineError hoặc các lớp con của nó.

**Ghi chú (Notes)**  
Các nhận xét không thuộc chặt chẽ đặc tả của lệnh được đưa vào phần ghi chú ở cuối mô tả.

Mỗi ô trong sơ đồ định dạng lệnh tương ứng với một byte 8-bit. **Mnemonic** của lệnh là tên lệnh. **Opcode** là biểu diễn số của lệnh và được cho ở cả dạng thập phân và thập lục phân. Trong mã JVM trong class file, chỉ có biểu diễn số thực sự tồn tại.

Cần nhớ rằng có "toán hạng" được tạo lúc biên dịch và nhúng trong các lệnh JVM, cũng như "toán hạng" được tính lúc chạy và cung cấp trên ngăn xếp toán hạng. Dù được cung cấp từ nhiều nguồn khác nhau, tất cả các toán hạng này đều biểu diễn cùng một thứ: các giá trị để lệnh JVM đang thực thi thao tác. Bằng cách ngầm lấy nhiều toán hạng từ ngăn xếp toán hạng thay vì biểu diễn chúng rõ ràng trong mã đã biên dịch (dưới dạng byte toán hạng thêm, số thanh ghi, v.v.), mã JVM giữ được gọn.

Một số lệnh được trình bày như thành viên của một họ lệnh liên quan dùng chung một mô tả, một định dạng và một sơ đồ ngăn xếp toán hạng. Trong trường hợp đó, một họ lệnh gồm nhiều opcode và mnemonics; chỉ mnemonic của họ xuất hiện trong sơ đồ định dạng lệnh, và một dòng Forms riêng liệt kê tất cả mnemonic và opcode của từng thành viên. Ví dụ, dòng Forms cho họ lệnh lconst_<l>, cung cấp thông tin mnemonic và opcode cho hai lệnh trong họ (lconst_0 và lconst_1), là:

lconst_0 = 9 (0x9)

lconst_1 = 10 (0xa)

Trong mô tả các lệnh JVM, tác động của việc thực thi lệnh lên ngăn xếp toán hạng (§2.6.2) của frame hiện tại (§2.6) được biểu diễn dạng văn bản: stack tăng từ trái sang phải và mỗi giá trị được biểu diễn riêng. Do đó,

..., value1, value2 →

..., result

cho thấy một thao tác bắt đầu với value2 nằm trên đỉnh ngăn xếp toán hạng và value1 ngay bên dưới. Sau khi lệnh thực thi, value1 và value2 bị lấy ra khỏi ngăn xếp toán hạng và được thay bằng giá trị result do lệnh tính ra. Phần còn lại của ngăn xếp toán hạng (ký hiệu ...) không bị ảnh hưởng bởi việc thực thi lệnh.

Giá trị kiểu long và double được biểu diễn bằng **một** mục trên ngăn xếp toán hạng.

Trong Ấn bản thứ nhất của The Java® Virtual Machine Specification, giá trị kiểu long và double trên ngăn xếp toán hạng được biểu diễn trong sơ đồ stack bằng hai mục.

---

## Ví dụ minh họa cách đọc mô tả lệnh

Dưới đây là một ví dụ cụ thể cho lệnh **iconst_1** (đẩy hằng số int 1 lên stack) để minh họa cách đọc các mục Format, Operand Stack và Mô tả trong các trang lệnh ở §6.5.

**iconst_1**

**Operation**  
Đẩy hằng số int 1 lên stack

**Format**

```
iconst_1
```

**Forms**  
iconst_1 = 4 (0x4)

**Ngăn xếp toán hạng**

... →

..., 1

**Mô tả**  
Đẩy hằng số int có giá trị 1 lên ngăn xếp toán hạng. Lệnh này không có byte toán hạng; opcode duy nhất (4) đã mã hóa cả giá trị. Các lệnh iconst_0, iconst_1, ..., iconst_5 là dạng viết tắt thường dùng khi biên dịch các hằng int 0–5.

Sau khi đọc ví dụ này, khi gặp bất kỳ lệnh nào trong §6.5, bạn có thể đọc lần lượt: **Format** (cấu trúc byte), **Forms** (opcode), **Operand Stack** (stack trước → sau), rồi **Mô tả** và **Ngoại lệ** (nếu có).
