# 2.11.2. Lệnh load và store

Các lệnh load và store chuyển giá trị giữa biến cục bộ (§2.6.1) và ngăn xếp toán hạng (§2.6.2) của frame JVM (§2.6):

- **Đưa biến cục bộ lên ngăn xếp toán hạng:** iload, iload_<n>, lload, lload_<n>, fload, fload_<n>, dload, dload_<n>, aload, aload_<n>.
- **Lưu giá trị từ ngăn xếp toán hạng vào biến cục bộ:** istore, istore_<n>, lstore, lstore_<n>, fstore, fstore_<n>, dstore, dstore_<n>, astore, astore_<n>.
- **Đưa hằng lên ngăn xếp toán hạng:** bipush, sipush, ldc, ldc_w, ldc2_w, aconst_null, iconst_m1, iconst_<i>, lconst_<l>, fconst_<f>, dconst_<d>.
- **Truy cập thêm biến cục bộ bằng chỉ số rộng hơn hoặc toán hạng tức thì lớn hơn:** wide.

Các lệnh truy cập field của đối tượng và phần tử mảng (§2.11.5) cũng chuyển dữ liệu tới/và từ ngăn xếp toán hạng.

Ký hiệu mnemonic có chữ trong ngoặc góc (ví dụ iload_<n>) chỉ họ lệnh (iload_0, iload_1, iload_2, iload_3). Các họ này là chuyên biệt hóa của lệnh chung (iload) nhận một toán hạng; với lệnh chuyên biệt toán hạng là ngầm định. Ngữ nghĩa giống nhau (iload_0 tương đương iload với toán hạng 0). <n> = số nguyên không âm; <i> = int; <l> = long; <f> = float; <d> = double.

Ký hiệu này dùng xuyên suốt đặc tả.
