# 5.4.3. Giải quyết tham chiếu (Resolution)

Nhiều lệnh JVM — anewarray, checkcast, getfield, getstatic, instanceof, invokedynamic, invokeinterface, invokespecial, invokestatic, invokevirtual, ldc, ldc_w, ldc2_w, multianewarray, new, putfield, putstatic — dựa vào tham chiếu tượng trưng trong run-time constant pool. Thực thi các lệnh này đòi hỏi **resolution** của tham chiếu tượng trưng.

**Resolution** là quá trình xác định động một hoặc nhiều giá trị cụ thể từ tham chiếu tượng trưng trong run-time constant pool. Ban đầu mọi tham chiếu tượng trưng đều ở trạng thái chưa giải quyết (unresolved).

Resolution tham chiếu tượng trưng chưa giải quyết tới (i) class/interface, (ii) field, (iii) method, (iv) method type, (v) method handle, hoặc (vi) dynamically-computed constant tiến hành theo §5.4.3.1–§5.4.3.5. Trong ba mục đầu, class/interface mà run-time constant pool chứa tham chiếu được gọi là D. Nếu không có lỗi thì resolution thành công; các lần resolve sau luôn thành công và cho cùng thực thể. Nếu có lỗi thì phải ném tại điểm chương trình (trực tiếp hoặc gián tiếp) dùng tham chiếu; lỗi là IncompatibleClassChangeError, Error từ resolution/bootstrap, hoặc LinkageError (tải thất bại hoặc vi phạm loader constraint); các lần resolve sau luôn thất bại với cùng lỗi.

Resolution tham chiếu tượng trưng tới **dynamically-computed call site** theo §5.4.3.6: thành công chỉ cho đúng lệnh trong class file (opcode invokedynamic) yêu cầu resolution; các lệnh khác cùng chỉ mục constant pool vẫn coi là chưa resolve. Lỗi và lần resolve sau xử lý tương tự.

Một số lệnh còn yêu cầu kiểm tra linking bổ sung khi resolve (ví dụ getfield phải kiểm tra field không phải static); các ngoại lệ linking do kiểm tra đặc thù lệnh được mô tả trong đặc tả lệnh đó.
