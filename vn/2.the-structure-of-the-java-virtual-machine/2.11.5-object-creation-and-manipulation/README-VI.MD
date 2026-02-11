# 2.11.5. Tạo và thao tác đối tượng

Dù cả thể hiện class và mảng đều là đối tượng, JVM tạo và thao tác chúng bằng các nhóm lệnh riêng:

- **Tạo thể hiện class mới:** new.
- **Tạo mảng mới:** newarray, anewarray, multianewarray.
- **Truy cập field:** getstatic, putstatic (biến class/static), getfield, putfield (biến instance).
- **Load phần tử mảng lên ngăn xếp toán hạng:** baload, caload, saload, iaload, laload, faload, daload, aaload.
- **Lưu giá trị từ ngăn xếp toán hạng vào phần tử mảng:** bastore, castore, sastore, iastore, lastore, fastore, dastore, aastore.
- **Lấy độ dài mảng:** arraylength.
- **Kiểm tra thuộc tính thể hiện class hoặc mảng:** instanceof, checkcast.
