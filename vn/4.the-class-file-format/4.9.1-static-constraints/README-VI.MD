# 4.9.1. Ràng buộc Tĩnh (Static Constraints)

**Static constraints** trên class file định nghĩa tính well-formed; các ràng buộc tĩnh trên **code** quy định cách lệnh JVM phải bố trí trong mảng code và operand phải thỏa điều gì.

Ràng buộc bố trí: Chỉ instance lệnh trong §6.5; không dùng opcode dành riêng (§6.2) hay opcode không đặc tả. Từ 51.0 không dùng jsr, jsr_w, ret. Opcode lệnh đầu ở chỉ mục 0; opcode lệnh tiếp theo = opcode hiện tại + độ dài lệnh (wide xử lý đặc biệt). Byte cuối của lệnh cuối ở code_length - 1.

Ràng buộc operand: Đích của jump/branch phải là opcode lệnh trong method; không được là opcode bị wide sửa. tableswitch/lookupswitch: mọi đích và default phải opcode lệnh trong method; số entry và npairs nhất quán; lookupswitch sắp xếp theo match value. ldc/ldc_w: chỉ mục constant pool hợp lệ, mục loadable, không Long/Double hay CONSTANT_Dynamic với descriptor J/D. Chi tiết đầy đủ xem đặc tả gốc.
