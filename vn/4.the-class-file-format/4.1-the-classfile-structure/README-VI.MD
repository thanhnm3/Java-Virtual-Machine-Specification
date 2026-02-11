# 4.1. Cấu trúc ClassFile

Một class file gồm đúng một cấu trúc ClassFile:

```
ClassFile {
    u4             magic;
    u2             minor_version;
    u2             major_version;
    u2             constant_pool_count;
    cp_info        constant_pool[constant_pool_count-1];
    u2             access_flags;
    u2             this_class;
    u2             super_class;
    u2             interfaces_count;
    u2             interfaces[interfaces_count];
    u2             fields_count;
    field_info     fields[fields_count];
    u2             methods_count;
    method_info    methods[methods_count];
    u2             attributes_count;
    attribute_info attributes[attributes_count];
}
```

**magic:** Số magic nhận dạng định dạng class file; giá trị **0xCAFEBABE**.

**minor_version, major_version:** Số phiên bản minor và major của class file; cùng nhau xác định phiên bản định dạng (ký hiệu M.m). JVM tuân thủ Java SE N phải hỗ trợ đúng các major version trong cột "Supported majors" của Table 4.1-A. Ký hiệu A .. B nghĩa là từ A đến B (gồm cả hai). Từ Java SE 12, minor_version có vai trò chuẩn (0 và 65535 cho preview); class file major_version ≥ 56 thì minor_version phải là 0 hoặc 65535. Class file **phụ thuộc preview** của Java SE N (N ≥ 12) khi có major_version tương ứng N và minor_version 65535; chỉ được tải khi preview của Java SE N được bật.

**constant_pool_count:** Bằng số mục trong bảng constant_pool cộng 1. Chỉ mục constant_pool hợp lệ khi lớn hơn 0 và nhỏ hơn constant_pool_count (ngoại lệ cho long/double xem §4.4.5).

**constant_pool[]:** Bảng cấu trúc (§4.4) biểu diễn hằng chuỗi, tên class/interface, tên field, v.v. được tham chiếu trong ClassFile. Mỗi mục có byte "tag" đầu tiên chỉ định dạng. Bảng được chỉ mục từ 1 đến constant_pool_count - 1.

**access_flags:** Mặt nạ cờ (Table 4.1-B) chỉ quyền truy cập và tính chất: ACC_PUBLIC, ACC_FINAL, ACC_SUPER, ACC_INTERFACE, ACC_ABSTRACT, ACC_SYNTHETIC, ACC_ANNOTATION, ACC_ENUM, ACC_MODULE. Interface có ACC_INTERFACE và ACC_ABSTRACT; không được ACC_FINAL, ACC_SUPER, ACC_ENUM, ACC_MODULE. Class không được đồng thời ACC_FINAL và ACC_ABSTRACT. ACC_MODULE nghĩa là class file định nghĩa module; khi đó áp dụng quy tắc đặc biệt (cuối mục này). ACC_SUPER: từ Java SE 8 trở lên JVM coi như luôn được set.

**this_class:** Chỉ mục hợp lệ vào constant_pool; mục tương ứng phải là CONSTANT_Class_info biểu diễn class/interface do class file này định nghĩa.

**super_class:** Với class: 0 hoặc chỉ mục hợp lệ; nếu khác 0 thì CONSTANT_Class_info của direct superclass (superclass và tổ tiên không được ACC_FINAL). Nếu 0 thì class file phải biểu diễn Object. Với interface: luôn chỉ mục hợp lệ tới CONSTANT_Class_info của Object.

**interfaces_count, interfaces[]:** Số và danh sách direct superinterface (mỗi phần tử là chỉ mục CONSTANT_Class_info), thứ tự trái-phải như trong mã nguồn.

**fields_count, fields[]:** Số và bảng field_info (§4.5); chỉ gồm field do class/interface này khai báo, không gồm field kế thừa.

**methods_count, methods[]:** Số và bảng method_info (§4.6); gồm mọi method do class/interface khai báo (instance/class method, instance init §2.9.1, class/interface init §2.9.2). Nếu method không ACC_NATIVE và không ACC_ABSTRACT thì có bytecode. Không gồm method kế thừa.

**attributes_count, attributes[]:** Số và bảng attribute_info (§4.7); các attribute định nghĩa cho ClassFile liệt kê trong Table 4.7-C; quy tắc §4.7 và §4.7.1.

**Khi ACC_MODULE được set:** Không set cờ khác; major_version, minor_version ≥ 53.0; this_class: module-info; super_class, interfaces_count, fields_count, methods_count: 0; attributes: bắt buộc có một Module attribute; chỉ được dùng Module, ModulePackages, ModuleMainClass, InnerClasses, SourceFile, SourceDebugExtension, RuntimeVisibleAnnotations, RuntimeInvisibleAnnotations trong số attribute định nghĩa sẵn.

**Ví dụ (Java):** Class Java sau khi biên dịch sinh class file có magic 0xCAFEBABE; `this_class` trỏ tới constant pool mô tả class này (ví dụ "pkg/Sample"), `super_class` trỏ tới "java/lang/Object"; constant_pool, access_flags, interfaces, fields, methods, attributes lần lượt mô tả nội dung class.

```java
package pkg;

public class Sample {
    private int value;

    public int getValue() {
        return value;
    }
}
```

Class file của `java.lang.Thread` có magic 0xCAFEBABE, major/minor tương ứng Java SE, this_class trỏ tới "java/lang/Thread", super_class trỏ tới "java/lang/Object", rồi constant_pool, access_flags, interfaces, fields, methods, attributes.
