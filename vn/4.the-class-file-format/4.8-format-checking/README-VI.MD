# 4.8. Kiểm tra Định dạng (Format Checking)

Khi JVM tải class file (§5.3), trước hết đảm bảo file có **định dạng cơ bản** class file (§4.1) — gọi là **format checking**. Các kiểm tra: (1) Bốn byte đầu phải là magic number đúng. (2) Mọi attribute định nghĩa sẵn (§4.7) phải có độ dài đúng (ngoại trừ StackMapTable, các attribute annotation và AnnotationDefault có độ dài biến đổi). (3) Class file không bị cắt cụt và không có byte thừa ở cuối. (4) Constant pool thỏa ràng buộc trong §4.4 (ví dụ mỗi CONSTANT_Class_info có name_index hợp lệ tới CONSTANT_Utf8_info). (5) Mọi field reference và method reference trong constant pool phải có tên, class và descriptor hợp lệ (§4.3).

Format checking không đảm bảo field/method thực sự tồn tại trong class hay descriptor chỉ class thật; chỉ đảm bảo các mục **well-formed**. Kiểm tra chi tiết hơn khi verify bytecode và khi resolution.
