# 4.9. Ràng buộc đối với Mã JVM

Mã của method, instance initialization (§2.9.1) hoặc class/interface initialization (§2.9.2) được lưu trong mảng code của attribute Code của method_info (§4.7.3). Mục này mô tả ràng buộc liên quan tới nội dung Code_attribute. **Static constraints** (§4.9.1) quy định cách lệnh JVM phải bố trí trong mảng code và operand của từng lệnh. **Structural constraints** (§4.9.2) quy định quan hệ giữa các lệnh (độ sâu stack, kiểu, local variable, invokespecial, v.v.).
