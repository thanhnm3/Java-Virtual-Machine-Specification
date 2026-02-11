# 4.3.3. Method Descriptor

Method descriptor chứa không hoặc nhiều parameter descriptor (kiểu tham số) và return descriptor (kiểu trả về). Cú pháp: ( {ParameterDescriptor} ) ReturnDescriptor. ParameterDescriptor là FieldType. ReturnDescriptor là FieldType hoặc VoidDescriptor. VoidDescriptor là V (method không trả về giá trị). Method descriptor chỉ tên class/interface nếu tên xuất hiện là ClassName trong FieldType của tham số hoặc kiểu trả về.

**Ví dụ:** Method `Object m(int i, double d, Thread t)` có descriptor (IDLjava/lang/Thread;)Ljava/lang/Object;

Method descriptor chỉ hợp lệ nếu tổng “độ dài” tham số ≤ 255 (long/double tính 2 đơn vị, kiểu khác 1 đơn vị; với instance/interface method, this cũng tính vào). Method descriptor giống nhau cho class method và instance method; tham chiếu this được truyền ngầm bởi lệnh JVM (§2.6.1, §4.11).
