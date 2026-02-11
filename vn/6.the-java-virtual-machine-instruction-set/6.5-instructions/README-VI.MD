# 6.5. Các lệnh

Phần dưới đây liệt kê các lệnh JVM theo thứ tự chữ cái. Mỗi mục gồm: **Operation** (thao tác), **Format** (định dạng byte), **Forms** (opcode), **Ngăn xếp toán hạng**, **Mô tả**, **Ngoại lệ** (nếu có), **Ghi chú** (nếu có). Cách đọc chi tiết xem §6.4.

---

## Ví dụ đại diện (minh họa nhanh)

### Ví dụ 1: Lệnh load (aload_0)

Đẩy tham chiếu từ biến cục bộ vị trí 0 lên stack. Thường dùng để đẩy `this` trong phương thức instance.

**Bytecode:** `aload_0`  
**Ngăn xếp:** `...` → `..., objectref`

### Ví dụ 2: Lệnh số học (iadd)

Lấy hai giá trị int trên đỉnh stack, cộng lại, đẩy kết quả int lên stack.

**Bytecode:** `iadd`  
**Ngăn xếp:** `..., value1, value2` → `..., result`  
**Java tương đương:** `int c = a + b;` (sau khi a, b đã nằm trên stack)

### Ví dụ 3: Lệnh điều khiển (ifeq)

Nếu giá trị int trên đỉnh stack bằng 0 thì nhảy theo offset; nếu không thì không nhảy.

**Bytecode:** `ifeq offset`  
**Ngăn xếp:** `..., value` → `...`  
**Java tương đương:** `if (x == 0) { ... }`

---

aaload
Operation
Tải tham chiếu từ mảng (Load reference from array)

Format

aaload

Forms
aaload = 50 (0x32)

Ngăn xếp toán hạng (Operand Stack)
..., arrayref, index →

..., value

Mô tả (Description)
arrayref phải có kiểu reference và phải tham chiếu tới một mảng mà các phần tử có kiểu reference. index phải có kiểu int. Cả arrayref và index được lấy ra khỏi ngăn xếp toán hạng. Giá trị tham chiếu tại phần tử mảng ở vị trí index được lấy ra và đẩy lên ngăn xếp toán hạng.

Ngoại lệ lúc chạy (Run-time Exceptions)
Nếu arrayref là null, aaload ném NullPointerException.

Nếu index nằm ngoài biên của mảng do arrayref tham chiếu, lệnh aaload ném ArrayIndexOutOfBoundsException.

aastore
Operation
Ghi vào mảng tham chiếu (Store into reference array)

Format

aastore

Forms
aastore = 83 (0x53)

Ngăn xếp toán hạng
..., arrayref, index, value →

...

Mô tả
arrayref phải có kiểu reference và tham chiếu tới mảng có phần tử kiểu reference. index phải có kiểu int, value phải có kiểu reference. arrayref, index và value được lấy ra khỏi ngăn xếp toán hạng.

Nếu value là null thì value được lưu vào phần tử mảng tại index. Ngược lại, nếu value là giá trị của kiểu phần tử mảng do arrayref tham chiếu thì value được lưu vào phần tử mảng tại index. Việc value có phải là giá trị của kiểu phần tử mảng hay không được xác định theo quy tắc cho §checkcast.

Ngoại lệ lúc chạy
Nếu arrayref là null, aastore ném NullPointerException.

Nếu index nằm ngoài biên mảng do arrayref tham chiếu, aastore ném ArrayIndexOutOfBoundsException.

Nếu value không null và không phải giá trị của kiểu phần tử mảng, aastore ném ArrayStoreException.

aconst_null
Operation
Đẩy null (Push null)

Format

aconst_null

Forms
aconst_null = 1 (0x1)

Ngăn xếp toán hạng
... →

..., null

Mô tả
Đẩy tham chiếu đối tượng null lên ngăn xếp toán hạng.

Ghi chú (Notes)
JVM không bắt buộc một giá trị cụ thể cho null.

aload
Operation
Tải tham chiếu từ biến cục bộ (Load reference from local variable)

Format

aload
index

Forms
aload = 25 (0x19)

Ngăn xếp toán hạng
... →

..., objectref

Mô tả
index là byte không dấu và phải là chỉ số vào mảng biến cục bộ của frame hiện tại (§2.6). Biến cục bộ tại index phải chứa một tham chiếu. objectref trong biến cục bộ tại index được đẩy lên ngăn xếp toán hạng.

Ghi chú
Lệnh aload không được dùng để tải giá trị kiểu returnAddress từ biến cục bộ lên ngăn xếp toán hạng. Sự bất đối xứng này với lệnh astore (§astore) là có chủ đích.

Opcode aload có thể dùng kèm lệnh wide (§wide) để truy cập biến cục bộ bằng chỉ số 2 byte không dấu.

aload_<n>
Operation
Tải tham chiếu từ biến cục bộ (Load reference from local variable)

Format

aload_<n>

Forms
aload_0 = 42 (0x2a)

aload_1 = 43 (0x2b)

aload_2 = 44 (0x2c)

aload_3 = 45 (0x2d)

Ngăn xếp toán hạng
... →

..., objectref

Mô tả
<n> phải là chỉ số vào mảng biến cục bộ của frame hiện tại (§2.6). Biến cục bộ tại <n> phải chứa tham chiếu. objectref trong biến cục bộ tại <n> được đẩy lên ngăn xếp toán hạng.

Ghi chú
Lệnh aload_<n> không được dùng để tải giá trị kiểu returnAddress từ biến cục bộ lên ngăn xếp toán hạng. Sự bất đối xứng với lệnh astore_<n> (§astore_<n>) là có chủ đích.

Mỗi lệnh aload_<n> tương đương aload với index <n>, chỉ khác là toán hạng <n> là ngầm định.

anewarray
Operation
Tạo mảng mới kiểu tham chiếu (Create new array of reference)

Format

anewarray
indexbyte1
indexbyte2

Forms
anewarray = 189 (0xbd)

Ngăn xếp toán hạng
..., count →

..., arrayref

Mô tả
count phải có kiểu int và được lấy ra khỏi ngăn xếp toán hạng. count là số phần tử của mảng cần tạo. indexbyte1 và indexbyte2 không dấu dùng để xây chỉ số vào run-time constant pool của class hiện tại (§2.6), với giá trị index = (indexbyte1 << 8) | indexbyte2. Mục constant pool tại index phải là tham chiếu tượng trưng tới class, mảng hoặc interface. Class, mảng hoặc interface đó được resolve (§5.4.3.1). Một mảng mới có phần tử kiểu đó, độ dài count, được cấp phát từ heap (garbage-collected), và tham chiếu arrayref tới đối tượng mảng mới được đẩy lên ngăn xếp toán hạng. Mọi phần tử của mảng mới được khởi tạo là null (§2.4).

Ngoại lệ liên kết (Linking Exceptions)
Trong quá trình resolve tham chiếu tượng trưng tới class, mảng hoặc interface, bất kỳ ngoại lệ nào nêu trong §5.4.3.1 có thể được ném.

Ngoại lệ lúc chạy
Nếu count nhỏ hơn 0, lệnh anewarray ném NegativeArraySizeException.

Ghi chú
Lệnh anewarray dùng để tạo một chiều của mảng tham chiếu đối tượng hoặc một phần của mảng đa chiều.

areturn
Operation
Trả về tham chiếu từ phương thức (Return reference from method)

Format

areturn

Forms
areturn = 176 (0xb0)

Ngăn xếp toán hạng
..., objectref →

[empty]

Mô tả
objectref phải có kiểu reference và tham chiếu tới đối tượng có kiểu gán được (JLS §5.2) với kiểu trả về do return descriptor (§4.3.3) của phương thức hiện tại. Nếu phương thức hiện tại là synchronized, monitor đã vào (hoặc vào lại) khi gọi phương thức được cập nhật và có thể thoát như khi thực thi lệnh monitorexit (§monitorexit) trong luồng hiện tại. Nếu không ném ngoại lệ, objectref được lấy ra khỏi ngăn xếp toán hạng của frame hiện tại (§2.6) và được đẩy lên ngăn xếp toán hạng của frame của người gọi. Mọi giá trị khác trên ngăn xếp của phương thức hiện tại bị loại bỏ. Trình thông dịch sau đó khôi phục frame của người gọi và trả điều khiển cho người gọi.

Ngoại lệ lúc chạy
Nếu bản triển khai JVM không áp dụng quy tắc khóa có cấu trúc §2.11.10, và phương thức hiện tại là synchronized và luồng hiện tại không phải chủ sở hữu monitor đã vào khi gọi phương thức, areturn ném IllegalMonitorStateException.

Nếu bản triển khai JVM áp dụng quy tắc §2.11.10 và quy tắc đầu tiên bị vi phạm trong lúc gọi phương thức hiện tại, areturn ném IllegalMonitorStateException.

arraylength
Operation
Lấy độ dài mảng (Get length of array)

Format

arraylength

Forms
arraylength = 190 (0xbe)

Ngăn xếp toán hạng
..., arrayref →

..., length

Mô tả
arrayref phải có kiểu reference và tham chiếu tới một mảng. Nó được lấy ra khỏi ngăn xếp toán hạng. Độ dài của mảng được xác định và được đẩy lên ngăn xếp toán hạng dưới dạng int.

Ngoại lệ lúc chạy
Nếu arrayref là null, lệnh arraylength ném NullPointerException.

astore
Operation
Lưu tham chiếu vào biến cục bộ (Store reference into local variable)

Format

astore
index

Forms
astore = 58 (0x3a)

Ngăn xếp toán hạng
..., objectref →

...

Mô tả
index là byte không dấu và phải là chỉ số vào mảng biến cục bộ của frame hiện tại (§2.6). objectref trên đỉnh ngăn xếp toán hạng phải có kiểu returnAddress hoặc reference. Nó được lấy ra khỏi ngăn xếp và giá trị biến cục bộ tại index được gán bằng objectref.

Ghi chú
Lệnh astore dùng với objectref kiểu returnAddress khi triển khai mệnh đề finally (§3.13). Lệnh aload (§aload) không thể dùng để tải giá trị kiểu returnAddress từ biến cục bộ lên ngăn xếp; sự bất đối xứng với astore là có chủ đích. Opcode astore có thể dùng kèm wide (§wide) để truy cập biến cục bộ bằng chỉ số 2 byte không dấu.

astore_<n>
Operation
Lưu tham chiếu vào biến cục bộ (Store reference into local variable)

Format

astore_<n>

Forms
astore_0 = 75 (0x4b)

astore_1 = 76 (0x4c)

astore_2 = 77 (0x4d)

astore_3 = 78 (0x4e)

Ngăn xếp toán hạng
..., objectref →

...

Mô tả
<n> phải là chỉ số vào mảng biến cục bộ của frame hiện tại (§2.6). objectref trên đỉnh ngăn xếp phải có kiểu returnAddress hoặc reference. Nó được lấy ra và giá trị biến cục bộ tại <n> được gán bằng objectref.

Ghi chú
Lệnh astore_<n> dùng với objectref kiểu returnAddress khi triển khai finally (§3.13). Lệnh aload_<n> (§aload_<n>) không thể tải giá trị kiểu returnAddress từ biến cục bộ lên ngăn xếp; sự bất đối xứng với astore_<n> là có chủ đích. Mỗi astore_<n> tương đương astore với index <n>, chỉ khác toán hạng <n> là ngầm định.

athrow
Operation
Ném ngoại lệ hoặc lỗi (Throw exception or error)

Format

athrow

Forms
athrow = 191 (0xbf)

Ngăn xếp toán hạng
..., objectref →

objectref

Mô tả
objectref phải có kiểu reference và tham chiếu tới đối tượng là thể hiện của lớp Throwable hoặc lớp con của Throwable. Nó được lấy ra khỏi ngăn xếp toán hạng. objectref sau đó được ném bằng cách tìm trong phương thức hiện tại (§2.6) bộ xử lý ngoại lệ đầu tiên khớp với lớp của objectref theo thuật toán §2.10. Nếu tìm thấy bộ xử lý khớp objectref, nó chứa vị trí mã xử lý ngoại lệ. Thanh ghi pc được đặt lại về vị trí đó, ngăn xếp toán hạng của frame hiện tại bị xóa, objectref được đẩy lại lên ngăn xếp và thực thi tiếp. Nếu không tìm thấy bộ xử lý khớp trong frame hiện tại, frame đó bị bỏ. Nếu frame hiện tại là lời gọi phương thức synchronized, monitor đã vào khi gọi phương thức được thoát như khi thực thi monitorexit (§monitorexit). Cuối cùng frame của người gọi được khôi phục (nếu có) và objectref được ném lại. Nếu không có frame đó, luồng hiện tại thoát.

Ngoại lệ lúc chạy
Nếu objectref là null, athrow ném NullPointerException thay vì ném objectref.

Nếu bản triển khai JVM không áp dụng quy tắc §2.11.10 và phương thức của frame hiện tại là synchronized và luồng hiện tại không phải chủ sở hữu monitor đã vào khi gọi phương thức, athrow ném IllegalMonitorStateException thay vì ném đối tượng trước đó.

Nếu bản triển khai JVM áp dụng quy tắc §2.11.10 và quy tắc đầu tiên bị vi phạm trong lúc gọi phương thức hiện tại, athrow ném IllegalMonitorStateException thay vì ném đối tượng trước đó.

Ghi chú
Sơ đồ ngăn xếp cho athrow có thể gây hiểu nhầm: nếu tìm thấy bộ xử lý trong phương thức hiện tại, athrow loại bỏ mọi giá trị trên ngăn xếp rồi đẩy đối tượng ném lên. Nếu không tìm thấy bộ xử lý và ngoại lệ được ném lên chuỗi gọi, ngăn xếp của phương thức xử lý ngoại lệ bị xóa và objectref được đẩy lên ngăn xếp trống đó. Mọi frame trung gian từ phương thức ném ngoại lệ tới (không gồm) phương thức xử lý ngoại lệ bị loại bỏ.

baload
Operation
Tải byte hoặc boolean từ mảng (Load byte or boolean from array)

Format

baload

Forms
baload = 51 (0x33)

Ngăn xếp toán hạng
..., arrayref, index →

..., value

Mô tả
arrayref phải có kiểu reference và tham chiếu tới mảng có phần tử kiểu byte hoặc boolean. index phải có kiểu int. arrayref và index được lấy ra khỏi ngăn xếp. Giá trị byte tại phần tử mảng ở index được lấy ra, mở rộng dấu thành int và đẩy lên đỉnh ngăn xếp toán hạng.

Ngoại lệ lúc chạy
Nếu arrayref là null, baload ném NullPointerException. Nếu index nằm ngoài biên mảng do arrayref tham chiếu, baload ném ArrayIndexOutOfBoundsException.

Ghi chú
Lệnh baload dùng để tải giá trị từ cả mảng byte và mảng boolean. Trong bản triển khai JVM của Oracle, mảng boolean (T_BOOLEAN §2.2, §newarray) được triển khai là mảng giá trị 8-bit.

bastore
Operation
Ghi vào mảng byte hoặc boolean (Store into byte or boolean array)

Format

bastore

Forms
bastore = 84 (0x54)

Ngăn xếp toán hạng
..., arrayref, index, value →

...

Mô tả
arrayref phải có kiểu reference và tham chiếu tới mảng có phần tử kiểu byte hoặc boolean. index và value đều phải có kiểu int. arrayref, index và value được lấy ra khỏi ngăn xếp. Nếu arrayref tham chiếu mảng phần tử kiểu byte thì giá trị int được cắt thành byte và lưu vào phần tử mảng tại index. Nếu arrayref tham chiếu mảng phần tử kiểu boolean thì value được thu hẹp bằng phép AND từng bit với 1 và kết quả được lưu vào phần tử mảng tại index.

Ngoại lệ lúc chạy
Nếu arrayref là null, bastore ném NullPointerException. Nếu index nằm ngoài biên mảng, bastore ném ArrayIndexOutOfBoundsException.

bipush
Operation
Đẩy byte (Push byte)

Format

bipush
byte

Forms
bipush = 16 (0x10)

Ngăn xếp toán hạng
... →

..., value

Mô tả
Byte hằng (immediate byte) được mở rộng dấu thành int. Giá trị đó được đẩy lên ngăn xếp toán hạng.

caload
Operation
Tải char từ mảng (Load char from array)

Format

caload

Forms
caload = 52 (0x34)

Ngăn xếp toán hạng
..., arrayref, index →

..., value

Mô tả
arrayref phải có kiểu reference và tham chiếu tới mảng có phần tử kiểu char. index phải có kiểu int. arrayref và index được lấy ra khỏi ngăn xếp. Phần tử mảng tại index được lấy ra và mở rộng không dấu thành int, rồi đẩy lên ngăn xếp toán hạng.

Ngoại lệ lúc chạy
Nếu arrayref là null, caload ném NullPointerException. Nếu index nằm ngoài biên mảng, caload ném ArrayIndexOutOfBoundsException.

castore
Operation
Ghi vào mảng char (Store into char array)

Format

castore

Forms
castore = 85 (0x55)

Ngăn xếp toán hạng
..., arrayref, index, value →

...

Mô tả
arrayref phải có kiểu reference và tham chiếu tới mảng có phần tử kiểu char. index và value đều phải có kiểu int. arrayref, index và value được lấy ra khỏi ngăn xếp. Giá trị int được cắt thành char và lưu vào phần tử mảng tại index.

Ngoại lệ lúc chạy
Nếu arrayref là null, castore ném NullPointerException. Nếu index nằm ngoài biên mảng, castore ném ArrayIndexOutOfBoundsException.

checkcast
Operation
Kiểm tra đối tượng có thuộc kiểu cho trước (Check whether object is of given type)

Format

checkcast
indexbyte1
indexbyte2

Forms
checkcast = 192 (0xc0)

Ngăn xếp toán hạng
..., objectref →

..., objectref

Mô tả
objectref phải có kiểu reference. indexbyte1 và indexbyte2 không dấu dùng để xây chỉ số vào run-time constant pool của class hiện tại (§2.6), với index = (indexbyte1 << 8) | indexbyte2. Mục constant pool tại index phải là tham chiếu tượng trưng tới class, mảng hoặc interface. Nếu objectref là null thì ngăn xếp không đổi. Ngược lại, class/mảng/interface được resolve (§5.4.3.1). Nếu objectref là giá trị của kiểu đã resolve thì ngăn xếp không đổi. Các quy tắc sau xác định tham chiếu không null có phải giá trị của kiểu tham chiếu T hay không: nếu tham chiếu tới thể hiện class C thì (1) nếu T là class D thì tham chiếu là giá trị của T khi C là D hoặc lớp con của D; (2) nếu T là interface I thì tham chiếu là giá trị của T khi C implements I. Nếu tham chiếu tới mảng có kiểu phần tử SC thì: T là class thì tham chiếu là giá trị của T khi T là Object; T là interface thì khi T là Cloneable hoặc java.io.Serializable (§5.3); T là mảng TC[] thì áp dụng quy tắc đệ quy (TC và SC cùng kiểu, hoặc TC là Object, hoặc quan hệ extends/implements, hoặc SC là mảng SCC[] và đệ quy cho TC).

Ngoại lệ liên kết
Trong khi resolve tham chiếu tượng trưng, các ngoại lệ trong §5.4.3.1 có thể được ném.

Ngoại lệ lúc chạy
Nếu objectref không null và không phải giá trị của kiểu đã resolve, checkcast ném ClassCastException.

Ghi chú
checkcast rất giống instanceof (§instanceof); khác ở cách xử lý null, khi kiểm tra thất bại (checkcast ném ngoại lệ, instanceof đẩy mã kết quả) và tác động lên ngăn xếp.

d2f
Operation
Chuyển double sang float (Convert double to float)

Format

d2f

Forms
d2f = 144 (0x90)

Ngăn xếp toán hạng
..., value →

..., result

Mô tả
Giá trị trên đỉnh ngăn xếp phải có kiểu double. Nó được lấy ra và chuyển thành kết quả float theo chính sách làm tròn “round to nearest” (§2.8). Giá trị hữu hạn quá nhỏ để biểu diễn float chuyển thành zero cùng dấu; quá lớn chuyển thành vô cùng cùng dấu. double NaN chuyển thành float NaN.

Ghi chú
d2f thực hiện chuyển đổi thu hẹp (JLS §5.1.3), có thể mất thông tin độ lớn và độ chính xác.

d2i
Operation
Chuyển double sang int (Convert double to int)

Format

d2i

Forms
d2i = 142 (0x8e)

Ngăn xếp toán hạng
..., value →

..., result

Mô tả
Giá trị trên đỉnh ngăn xếp phải có kiểu double. Nó được lấy ra và chuyển thành int: nếu value là NaN thì kết quả là 0; nếu không phải vô cùng thì làm tròn về số nguyên V theo “round toward zero” (§2.8), nếu V biểu diễn được bằng int thì kết quả là V; nếu quá nhỏ hoặc âm vô cùng thì kết quả là giá trị int nhỏ nhất; nếu quá lớn hoặc dương vô cùng thì kết quả là giá trị int lớn nhất.

Ghi chú
d2i thực hiện chuyển đổi thu hẹp (JLS §5.1.3).

d2l
Operation
Chuyển double sang long (Convert double to long)

Format

d2l

Forms
d2l = 143 (0x8f)

Ngăn xếp toán hạng
..., value →

..., result

Mô tả
Giá trị trên đỉnh ngăn xếp phải có kiểu double. Nó được lấy ra và chuyển thành long (quy tắc tương tự d2i: NaN→0, làm tròn, quá nhỏ/lớn→giá trị long nhỏ nhất/lớn nhất).

Ghi chú
d2l thực hiện chuyển đổi thu hẹp (JLS §5.1.3).

dadd
Operation
Cộng double (Add double)

Format

dadd

Forms
dadd = 99 (0x63)

Ngăn xếp toán hạng
..., value1, value2 →

..., result

Mô tả
value1 và value2 phải có kiểu double. Chúng được lấy ra khỏi ngăn xếp. Kết quả double là value1 + value2, đẩy lên ngăn xếp. Kết quả tuân theo số học IEEE 754 (NaN, vô cùng, zero, hữu hạn; overflow/underflow). JVM yêu cầu hỗ trợ gradual underflow. Thực thi dadd không bao giờ ném ngoại lệ lúc chạy.

daload
Operation
Tải double từ mảng (Load double from array)

Format

daload

Forms
daload = 49 (0x31)

Ngăn xếp toán hạng
..., arrayref, index →

..., value

Mô tả
arrayref phải tham chiếu mảng phần tử kiểu double. index phải có kiểu int. arrayref và index được lấy ra; giá trị double tại phần tử mảng index được lấy và đẩy lên ngăn xếp.

Ngoại lệ lúc chạy
arrayref null → NullPointerException. index ngoài biên → ArrayIndexOutOfBoundsException.

dastore
Operation
Ghi vào mảng double (Store into double array)

Format

dastore

Forms
dastore = 82 (0x52)

Ngăn xếp toán hạng
..., arrayref, index, value →

...

Mô tả
arrayref tham chiếu mảng double, index kiểu int, value kiểu double. Cả ba được lấy ra; value được lưu vào phần tử mảng tại index.

Ngoại lệ lúc chạy
arrayref null → NullPointerException. index ngoài biên → ArrayIndexOutOfBoundsException.

dcmp<op>
Operation
So sánh double (Compare double)

Format

dcmp<op>

Forms
dcmpg = 152 (0x98)

dcmpl = 151 (0x97)

Ngăn xếp toán hạng
..., value1, value2 →

..., result

Mô tả
value1 và value2 phải có kiểu double. Chúng được lấy ra và so sánh: value1 > value2 → đẩy 1; value1 == value2 → đẩy 0; value1 < value2 → đẩy -1; nếu có NaN thì dcmpg đẩy 1, dcmpl đẩy -1. So sánh theo IEEE 754.

Ghi chú
dcmpg và dcmpl chỉ khác khi có NaN. Xem §3.5.

dconst_<d>
Operation
Đẩy hằng double (Push double)

Format

dconst_<d>

Forms
dconst_0 = 14 (0xe)

dconst_1 = 15 (0xf)

Ngăn xếp toán hạng
... →

..., <d>

Mô tả
Đẩy hằng double <d> (0.0 hoặc 1.0) lên ngăn xếp toán hạng.

ddiv
Operation
Chia double (Divide double)

Format

ddiv

Forms
ddiv = 111 (0x6f)

Ngăn xếp toán hạng
..., value1, value2 →

..., result

Mô tả
value1 và value2 kiểu double. Kết quả value1 / value2 theo IEEE 754 (NaN, vô cùng, zero, hữu hạn; overflow/underflow). Thực thi ddiv không ném ngoại lệ lúc chạy.

dload
Operation
Tải double từ biến cục bộ (Load double from local variable)

Format

dload
index

Forms
dload = 24 (0x18)

Ngăn xếp toán hạng
... →

..., value

Mô tả
index là byte không dấu; index và index+1 phải là chỉ số hợp lệ trong mảng biến cục bộ (§2.6). Biến tại index chứa double. Giá trị đó được đẩy lên ngăn xếp.

Ghi chú
dload có thể dùng với wide (§wide) để truy cập biến bằng chỉ số 2 byte.

dload_<n>
Operation
Tải double từ biến cục bộ (Load double from local variable)

Format

dload_<n>

Forms
dload_0 = 38 (0x26)  dload_1 = 39 (0x27)  dload_2 = 40 (0x28)  dload_3 = 41 (0x29)

Ngăn xếp toán hạng
... →

..., value

Mô tả
<n> và <n>+1 phải là chỉ số hợp lệ. Biến tại <n> chứa double; giá trị được đẩy lên ngăn xếp. Mỗi dload_<n> tương đương dload với index <n>, toán hạng ngầm định.

dmul
Operation
Nhân double (Multiply double)

Format

dmul

Forms
dmul = 107 (0x6b)

Ngăn xếp toán hạng
..., value1, value2 →

..., result

Mô tả
value1 và value2 kiểu double. Kết quả value1 * value2 theo IEEE 754. Không ném ngoại lệ lúc chạy.

dneg
Operation
Đổi dấu double (Negate double)

Format

dneg

Forms
dneg = 119 (0x77)

Ngăn xếp toán hạng
..., value →

..., result

Mô tả
value kiểu double. Kết quả là phủ định số học của value. Với double, phủ định khác trừ cho zero: nếu x là +0.0 thì 0.0-x là +0.0 nhưng -x là -0.0. Trường hợp đặc biệt: NaN→NaN; vô cùng→vô cùng trái dấu; zero→zero trái dấu.

drem
Operation
Phần dư double (Remainder double)

Format

drem

Forms
drem = 115 (0x73)

Ngăn xếp toán hạng
..., value1, value2 →

..., result

Mô tả
value1 và value2 kiểu double. Kết quả phần dư theo quy tắc tương tự irem/lrem (làm tròn về zero), tương tự hàm fmod trong C. Không ném ngoại lệ lúc chạy.

Ghi chú
Phần dư theo IEEE 754 có thể tính bằng Math.IEEEremainder / StrictMath.IEEEremainder.

dreturn
Operation
Trả về double từ phương thức (Return double from method)

Format

dreturn

Forms
dreturn = 175 (0xaf)

Ngăn xếp toán hạng
..., value →

[empty]

Mô tả
Phương thức hiện tại phải có kiểu trả về double. value phải có kiểu double. Nếu phương thức synchronized thì cập nhật/thoát monitor như monitorexit. value được đẩy lên ngăn xếp của frame người gọi; điều khiển trả về người gọi.

Ngoại lệ lúc chạy
Vi phạm quy tắc khóa có cấu trúc §2.11.10 → IllegalMonitorStateException.

dstore
Operation
Lưu double vào biến cục bộ (Store double into local variable)

Format

dstore
index

Forms
dstore = 57 (0x39)

Ngăn xếp toán hạng
..., value →

...

Mô tả
index và index+1 phải là chỉ số hợp lệ. value trên đỉnh ngăn xếp phải là double. value được lấy ra và gán vào biến tại index và index+1. Có thể dùng với wide.

dstore_<n>
Operation
Lưu double vào biến cục bộ (Store double into local variable)

Forms
dstore_0 = 71 (0x47)  dstore_1 = 72 (0x48)  dstore_2 = 73 (0x49)  dstore_3 = 74 (0x4a)

Ngăn xếp toán hạng
..., value →

...

Mô tả
<n> và <n>+1 là chỉ số hợp lệ. value double được lấy ra và gán vào biến tại <n>, <n>+1. Tương đương dstore với index <n> ngầm định.

dsub
Operation
Trừ double (Subtract double)

Format

dsub

Forms
dsub = 103 (0x67)

Ngăn xếp toán hạng
..., value1, value2 →

..., result

Mô tả
value1 và value2 kiểu double. Kết quả value1 - value2. a-b giống a+(-b); trừ cho zero khác phủ định (0.0-x vs -x với +0.0). Không ném ngoại lệ lúc chạy.

dup
Operation
Nhân bản giá trị trên đỉnh ngăn xếp (Duplicate the top operand stack value)

Format

dup

Forms
dup = 89 (0x59)

Ngăn xếp toán hạng
..., value →

..., value, value

Mô tả
Nhân bản giá trị trên đỉnh ngăn xếp và đẩy bản sao lên. value phải là kiểu tính toán category 1 (§2.11.1).

dup_x1
Operation
Nhân bản giá trị đỉnh và chèn xuống hai vị trí (Duplicate the top operand stack value and insert two values down)

Format

dup_x1

Forms
dup_x1 = 90 (0x5a)

Ngăn xếp toán hạng
..., value2, value1 →

..., value1, value2, value1

Mô tả
Nhân bản value1 và chèn xuống hai vị trí. value1 và value2 phải là category 1 (§2.11.1).

dup_x2
Operation
Nhân bản giá trị đỉnh và chèn xuống hai hoặc ba vị trí (Duplicate the top operand stack value and insert two or three values down)

Format

dup_x2

Forms
dup_x2 = 91 (0x5b)

Ngăn xếp toán hạng
Dạng 1: ..., value3, value2, value1 → ..., value1, value3, value2, value1 (value1, value2, value3 đều category 1). Dạng 2: ..., value2, value1 → ..., value1, value2, value1 (value1 category 1, value2 category 2 §2.11.1).

Mô tả
Nhân bản giá trị đỉnh và chèn bản sao xuống hai hoặc ba vị trí.

dup2
Operation
Nhân bản một hoặc hai giá trị trên đỉnh ngăn xếp (Duplicate the top one or two operand stack values)

Format

dup2

Forms
dup2 = 92 (0x5c)

Ngăn xếp toán hạng
Dạng 1: ..., value2, value1 → ..., value2, value1, value2, value1 (value1, value2 category 1). Dạng 2: ..., value → ..., value, value (value category 2).

Mô tả
Nhân bản một hoặc hai giá trị đỉnh và đẩy lại theo thứ tự ban đầu.

dup2_x1
Operation
Nhân bản một hoặc hai giá trị đỉnh và chèn xuống hai hoặc ba vị trí (Duplicate the top one or two operand stack values and insert two or three values down)

Format

dup2_x1

Forms
dup2_x1 = 93 (0x5d)

Ngăn xếp toán hạng
Dạng 1: ..., value3, value2, value1 → ..., value2, value1, value3, value2, value1 (value1, value2, value3 category 1). Dạng 2: ..., value2, value1 → ..., value1, value2, value1 (value1 category 2, value2 category 1).

Mô tả
Nhân bản một hoặc hai giá trị đỉnh và chèn bản sao (theo thứ tự) xuống một vị trí dưới giá trị gốc.

dup2_x2
Operation
Nhân bản một hoặc hai giá trị đỉnh và chèn xuống hai, ba hoặc bốn vị trí (Duplicate the top one or two operand stack values and insert two, three, or four values down)

Format

dup2_x2

Forms
dup2_x2 = 94 (0x5e)

Ngăn xếp toán hạng
Bốn dạng theo §2.11.1: (1) bốn giá trị category 1; (2) value1 category 2, value2 value3 category 1; (3) value1 value2 category 1, value3 category 2; (4) value1 value2 category 2.

Mô tả
Nhân bản một hoặc hai giá trị đỉnh và chèn xuống hai, ba hoặc bốn vị trí tùy dạng.

swap — Hoán đổi hai giá trị trên đỉnh ngăn xếp. swap = 95 (0x5f). Ngăn xếp: ..., value2, value1 → ..., value1, value2. value1 và value2 phải là category 1 (§2.11.1).

f2d — Chuyển float sang double. f2d = 141 (0x8d). Mở rộng (JLS §5.1.2).
f2i — Chuyển float sang int. f2i = 139 (0x8b). Thu hẹp, NaN→0, làm tròn về zero.
f2l — Chuyển float sang long. f2l = 140 (0x8c). Thu hẹp, quy tắc tương tự f2i.
fadd — Cộng float. fadd = 98 (0x62). IEEE 754, không ném ngoại lệ.
faload / fastore — Tải/ghi float từ/ra mảng. 48 (0x30) / 81 (0x51). Ngoại lệ: null, ngoài biên.
fcmpg / fcmpl — So sánh float; khi có NaN: fcmpg đẩy 1, fcmpl đẩy -1. 150 (0x96) / 149 (0x95).
fconst_0, fconst_1, fconst_2 — Đẩy hằng float 0.0, 1.0, 2.0. 11, 12, 13 (0xb, 0xc, 0xd).
fdiv, fmul, fneg, frem, fsub — Chia, nhân, đổi dấu, phần dư, trừ float. IEEE 754. Không ném ngoại lệ (fdiv/frem).
fload, fload_<n>, fstore, fstore_<n> — Tải/lưu float từ/vào biến cục bộ. Có thể dùng wide.
freturn — Trả về float từ phương thức. 174 (0xae). Cập nhật monitor nếu synchronized.

getfield — Lấy giá trị trường từ đối tượng. 180 (0xb4). objectref → value. Ngoại lệ: field static → IncompatibleClassChangeError; objectref null → NullPointerException.
getstatic — Lấy trường static từ class. 178 (0xb2). → value. Có thể kích hoạt khởi tạo class (§5.5).
goto — Nhảy vô điều kiện. 167 (0xa7). branchoffset 16-bit.
goto_w — Nhảy vô điều kiện (offset 32-bit). 200 (0xc8).

i2b, i2c, i2d, i2f, i2l, i2s — Chuyển int sang byte, char, double, float, long, short. Thu hẹp/mở rộng (JLS §5.1.2, §5.1.3).
iadd — Cộng int. 96 (0x60). 32 bit thấp, overflow không ném ngoại lệ.
iaload, iastore — Tải/ghi int từ/ra mảng. 46 (0x2e) / 79 (0x4f).
iand, ior, ixor — AND, OR, XOR bit int. 126, 128, 130 (0x7e, 0x80, 0x82).
iconst_m1, iconst_0, ..., iconst_5 — Đẩy hằng int -1, 0, 1, 2, 3, 4, 5. 2–8 (0x2–0x8).
idiv — Chia int. 108 (0x6c). Làm tròn về 0. Chia cho 0 → ArithmeticException.
if_acmpeq, if_acmpne — Nhảy nếu so sánh tham chiếu = hoặc ≠. 165, 166 (0xa5, 0xa6).
if_icmpeq, if_icmpne, if_icmplt, if_icmpge, if_icmpgt, if_icmple — Nhảy nếu so sánh int. 159–164 (0x9f–0xa4).
ifeq, ifne, iflt, ifle, ifgt, ifge — Nhảy nếu so sánh value với 0. 153–158 (0x99–0x9e).
ifnonnull, ifnull — Nhảy nếu tham chiếu ≠ null hoặc = null. 199 (0xc7), 198 (0xc6).
iinc — Tăng biến cục bộ int theo hằng. 132 (0x84). Có thể dùng wide.
iload, iload_<n>, istore, istore_<n> — Tải/lưu int từ/vào biến cục bộ.
imul — Nhân int. 104 (0x68). 32 bit thấp, overflow không ném ngoại lệ.
ineg — Đổi dấu int. 116 (0x74). -Integer.MIN_VALUE = Integer.MIN_VALUE (overflow, không ném).
instanceof — Kiểm tra đối tượng có thuộc kiểu cho trước; đẩy 1 hoặc 0. 193 (0xc1). Giống checkcast nhưng không ném, đẩy mã kết quả.
invokedynamic — Gọi call site động (MethodHandle). 186 (0xba). Resolve §5.4.3.6.
invokeinterface — Gọi phương thức interface. 185 (0xb9). objectref + nargs → ...
invokespecial — Gọi phương thức instance trực tiếp (init, private, super). 183 (0xb7).
invokestatic — Gọi phương thức static. 184 (0xb8).
invokevirtual — Gọi phương thức instance, dispatch theo class. 182 (0xb6). Hỗ trợ MethodHandle/VarHandle signature polymorphic.

ireturn — Trả về int. 172 (0xac). Cập nhật monitor nếu synchronized.
ishl, ishr, iushr — Dịch trái, dịch phải số học, dịch phải logic int. 120, 122, 124 (0x78, 0x7a, 0x7c).
jsr, jsr_w — Nhảy tới subroutine (đẩy địa chỉ return). 168 (0xa8), 201 (0xc9). Dùng với ret.

ladd, lsub, lmul, ldiv, lrem — Cộng, trừ, nhân, chia, phần dư long. 97, 101, 105, 109, 113 (0x61, 0x65, 0x69, 0x6d, 0x71). Chia 0 → ArithmeticException (ldiv, lrem).
laload, lastore — Tải/ghi long từ/ra mảng. 47 (0x2f), 80 (0x50).
land, lor, lxor — AND, OR, XOR bit long. 127, 129, 131 (0x7f, 0x81, 0x83).
lconst_0, lconst_1 — Đẩy hằng long 0, 1. 9, 10 (0x9, 0xa).
lcmp — So sánh long; đẩy 1, 0, hoặc -1. 148 (0x94).
ldc, ldc_w, ldc2_w — Đẩy mục constant pool (1 byte index, 2 byte index, hoặc long/double). 18, 19, 20 (0x12, 0x13, 0x14).
lload, lload_<n>, lstore, lstore_<n> — Tải/lưu long từ/vào biến cục bộ (2 slot).
lneg — Đổi dấu long. 117 (0x75).
lookupswitch — Nhảy theo bảng key–offset. 171 (0xab). index int → offset.
lshl, lshr, lushr — Dịch trái, dịch phải số học, dịch phải logic long. 121, 123, 125 (0x79, 0x7b, 0x7d).
lreturn — Trả về long. 173 (0xad).

monitorenter — Vào monitor của objectref. 194 (0xc2). objectref null → NullPointerException.
monitorexit — Thoát monitor. 195 (0xc3). Luồng phải là chủ sở hữu; không thì IllegalMonitorStateException.
multianewarray — Tạo mảng đa chiều. 197 (0xc5). dimensions + count1, count2... → arrayref. count < 0 → NegativeArraySizeException.

new — Tạo đối tượng mới. 187 (0xbb). Resolve class, cấp phát heap, đẩy objectref. Chưa gọi <init>.
newarray — Tạo mảng kiểu nguyên thủy (atype: T_BOOLEAN=4, T_CHAR=5, ... T_LONG=11). 188 (0xbc). count → arrayref.
nop — Không làm gì. 0 (0x0).

pop — Bỏ một giá trị category 1 trên đỉnh ngăn xếp. 87 (0x57).
pop2 — Bỏ một giá trị category 2 hoặc hai giá trị category 1. 88 (0x58).
putfield — Gán giá trị vào trường instance. 181 (0xb5). objectref, value → ... Trường final chỉ gán trong <init>.
putstatic — Gán giá trị vào trường static. 179 (0xb3). value → ... Có thể kích hoạt khởi tạo class.

ret — Trả từ subroutine (ghi returnAddress từ biến cục bộ vào pc). 169 (0xa9). Dùng với jsr/jsr_w.
return — Trả void từ phương thức. 177 (0xb1). Cập nhật monitor nếu synchronized.

saload, sastore — Tải/ghi short từ/ra mảng (sign-extend / truncate). 53 (0x35), 86 (0x56).
sipush — Đẩy short (2 byte immediate, sign-extend thành int). 17 (0x11).

tableswitch — Nhảy theo bảng: index trong [low, high] → offset tương ứng; ngoài → default. 170 (0xaa). Căn chỉnh 4 byte.
wide — Mở rộng chỉ số biến cục bộ (và với iinc: hằng tăng 2 byte). 196 (0xc4). Áp dụng cho iload, fload, aload, lload, dload, istore, fstore, astore, lstore, dstore, ret, iinc.
