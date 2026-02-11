# 4.3.2. Field Descriptor

Field descriptor biểu diễn kiểu field, tham số, biến cục bộ hoặc giá trị.

**FieldDescriptor:** FieldType. **FieldType:** BaseType | ClassType | ArrayType. **BaseType:** B | C | D | F | I | J | S | Z. **ClassType:** L ClassName ; **ArrayType:** [ ComponentType. ClassName là binary name (internal form §4.2.1). Field descriptor chỉ tên class/interface nếu tên xuất hiện là ClassName trong descriptor (kể cả trong ComponentType của ArrayType).

Bảng 4.3-A: B=byte, C=char, D=double, F=float, I=int, J=long, L ClassName;=class/interface, S=short, Z=boolean, [ ComponentType=mảng. Field descriptor cho mảng chỉ hợp lệ nếu biểu diễn tối đa 255 chiều.

**Ví dụ (Java):** Khai báo field sau tương ứng các field descriptor I, Ljava/lang/Object;, [[[D:

```java
public class DescriptorExample {
    int count;              // descriptor: I
    Object ref;             // descriptor: Ljava/lang/Object;
    double[][][] threeDim;   // descriptor: [[[D
}
```

Tóm tắt: field kiểu int → I; field kiểu Object → Ljava/lang/Object;; mảng double[][][] → [[[D.
