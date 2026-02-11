# 2.11. Tóm tắt bộ lệnh

Một lệnh Java Virtual Machine gồm một opcode một byte chỉ ra thao tác thực hiện, theo sau là không hoặc nhiều toán hạng cung cấp đối số hoặc dữ liệu. Nhiều lệnh không có toán hạng và chỉ gồm opcode.

Bỏ qua ngoại lệ, vòng lặp trong của trình thông dịch JVM có dạng:

```
do {
    tính pc và lấy opcode tại pc (nguyên tử);
    nếu có toán hạng thì lấy toán hạng;
    thực thi hành động cho opcode;
} while (còn việc);
```

Số lượng và kích thước toán hạng do opcode quyết định. Nếu toán hạng lớn hơn một byte thì lưu theo thứ tự big-endian (byte cao trước). Ví dụ: chỉ số 16-bit không dấu vào biến cục bộ lưu thành hai byte byte1 và byte2 sao cho giá trị là (byte1 << 8) | byte2.

Luồng lệnh bytecode chỉ căn theo byte. Hai ngoại lệ là lệnh lookupswitch và tableswitch (§lookupswitch, §tableswitch), được đệm để căn một số toán hạng nội bộ theo biên 4 byte.

Việc giới hạn opcode JVM một byte và không giả định căn chỉnh dữ liệu trong mã biên dịch phản ánh thiên hướng rõ ràng về sự gọn nhẹ, có thể đánh đổi một chút hiệu năng ở bản triển khai đơn giản. Opcode một byte cũng giới hạn kích thước bộ lệnh.
