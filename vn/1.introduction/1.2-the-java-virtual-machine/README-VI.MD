# 1.2. Java Virtual Machine

Java Virtual Machine (JVM) là nền tảng của nền tảng Java. Đây là thành phần công nghệ chịu trách nhiệm cho tính độc lập phần cứng và hệ điều hành, kích thước nhỏ của mã đã biên dịch, và khả năng bảo vệ người dùng khỏi chương trình độc hại.

Java Virtual Machine là một máy tính *trừu tượng*. Giống như máy tính thật, nó có một bộ lệnh và thao tác trên các vùng bộ nhớ khác nhau lúc chạy. Việc triển khai ngôn ngữ lập trình bằng máy ảo khá phổ biến; máy ảo nổi tiếng có thể kể đến máy P-Code của UCSD Pascal.

*Tức là JVM được mô tả bằng đặc tả, không gắn với một phần cứng hay hệ điều hành cụ thể.*

Bản triển khai nguyên mẫu đầu tiên của Java Virtual Machine, thực hiện tại Sun Microsystems, Inc., mô phỏng bộ lệnh JVM bằng phần mềm chạy trên thiết bị cầm tay giống PDA đương thời. Các bản triển khai hiện tại của Oracle mô phỏng JVM trên thiết bị di động, máy để bàn và máy chủ, nhưng bản thân JVM không giả định bất kỳ công nghệ triển khai, phần cứng máy chủ hay hệ điều hành máy chủ cụ thể nào. Nó không nhất thiết phải được thông dịch, mà cũng có thể triển khai bằng cách biên dịch bộ lệnh của nó sang lệnh của CPU silic. Nó cũng có thể được triển khai bằng microcode hoặc trực tiếp trên silic.

Java Virtual Machine không “biết” gì về ngôn ngữ lập trình Java, mà chỉ biết một định dạng nhị phân cụ thể: *định dạng class file*. Một class file chứa các lệnh của JVM (hay bytecode), bảng ký hiệu và các thông tin phụ trợ khác.

**Ví dụ (Java):** Một class Java tối thiểu sau khi biên dịch bằng `javac` sẽ sinh ra class file chứa bytecode; JVM tải class file đó và thực thi phương thức `main`:

```java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
```

Vì lý do bảo mật, JVM áp đặt các ràng buộc cú pháp và cấu trúc mạnh lên mã trong class file. Tuy nhiên, bất kỳ ngôn ngữ nào có chức năng có thể biểu diễn dưới dạng class file hợp lệ đều có thể được JVM chạy. Thu hút bởi nền tảng độc lập máy, sẵn có rộng rãi, những người triển khai ngôn ngữ khác có thể dùng JVM làm phương tiện phân phối ngôn ngữ của họ.

Java Virtual Machine được đặc tả ở đây tương thích với nền tảng Java SE 24 và hỗ trợ ngôn ngữ lập trình Java được đặc tả trong The Java Language Specification, Java SE 24 Edition.
