# 3.7. Gọi phương thức

Lời gọi phương thức instance bình thường phân phối theo kiểu lúc chạy của đối tượng (trong C++ gọi là virtual). Lời gọi như vậy được triển khai bằng lệnh invokevirtual, nhận làm đối số chỉ mục vào mục run-time constant pool chứa dạng nội bộ của tên nhị phân kiểu class của đối tượng, tên phương thức cần gọi và descriptor của phương thức (§4.3.3). Để gọi phương thức addTwo (định nghĩa trước đó là phương thức instance):

```java
int add12and13() {
    return addTwo(12, 13);
}
```

biên dịch thành:

```
Method int add12and13()
0   aload_0             // Đẩy biến cục bộ 0 (this)
1   bipush 12           // Đẩy hằng int 12
3   bipush 13           // Đẩy hằng int 13
5   invokevirtual #4    // Method Example.addtwo(II)I
8   ireturn             // Trả int trên đỉnh ngăn xếp toán hạng
```

Lời gọi được thiết lập bằng cách trước hết đẩy tham chiếu tới thể hiện hiện tại (this) lên ngăn xếp, rồi đẩy đối số 12 và 13. Khi frame cho addTwo được tạo, đối số truyền cho phương thức trở thành giá trị ban đầu của biến cục bộ frame mới — tức this và hai đối số sẽ thành giá trị ban đầu của biến cục bộ 0, 1, 2 của phương thức được gọi. Khi addTwo trả về, giá trị int trả về được đẩy lên ngăn xếp toán hạng của frame người gọi (add12and13) và được ireturn của add12and13 trả tiếp. JVM cung cấp lệnh return riêng cho nhiều kiểu số và reference, và lệnh return cho phương thức không có giá trị trả về.

Toán hạng của invokevirtual (ví dụ chỉ mục #4) không phải offset của phương thức trong thể hiện class. Trình biên dịch không biết bố cục nội bộ thể hiện class; nó sinh tham chiếu ký hiệu tới phương thức, lưu trong run-time constant pool và được phân giải lúc chạy.

Gọi addTwoStatic (phiên bản static của addTwo) tương tự nhưng dùng lệnh gọi phương thức khác: không đẩy this; đối số nhận bắt đầu từ biến cục bộ 0 (§3.6). Luôn dùng invokestatic để gọi phương thức class.

invokespecial phải dùng để gọi phương thức khởi tạo thể hiện (§3.8) và khi gọi phương thức trong superclass (super). Ví dụ Far.getItFar gọi super.getItNear() biên dịch thành aload_0, invokespecial #4 (Method Near.getItNear()I), ireturn. Phương thức gọi bằng invokespecial luôn truyền this làm đối số đầu tiên (nhận ở biến cục bộ 0).

Để gọi đích của method handle, trình biên dịch phải tạo method descriptor ghi lại kiểu đối số và kiểu trả về thực tế; không được thực hiện method invocation conversions trên đối số mà phải đẩy chúng lên ngăn xếp theo đúng kiểu chưa chuyển. Trình biên dịch đẩy tham chiếu tới đối tượng method handle lên trước đối số và sinh invokevirtual tham chiếu descriptor mô tả kiểu đối số và trả về. Nhờ thỏa thuận đặc biệt với method resolution (§5.4.3.3), invokevirtual gọi invokeExact hoặc invoke của java.lang.invoke.MethodHandle sẽ luôn link nếu descriptor đúng cú pháp và các kiểu trong descriptor có thể phân giải.
