# 2.6.1. Biến cục bộ

Mỗi frame (§2.6) chứa một mảng biến gọi là *biến cục bộ*. Độ dài mảng biến cục bộ của frame được xác định tại thời điểm biên dịch và cung cấp trong biểu diễn nhị phân của class/interface cùng với mã của phương thức (§4.7.3).

Một biến cục bộ có thể chứa giá trị kiểu int, float, reference hoặc returnAddress. Một cặp biến cục bộ có thể chứa giá trị kiểu long hoặc double.

Biến cục bộ được truy cập bằng chỉ số. Chỉ số của biến cục bộ đầu tiên là 0. Một số nguyên được coi là chỉ số hợp lệ vào mảng biến cục bộ khi và chỉ khi nó từ 0 đến (độ dài mảng − 1).

Giá trị kiểu long hoặc double chiếm hai biến cục bộ liên tiếp. Giá trị đó chỉ có thể được truy cập bằng chỉ số nhỏ hơn. Ví dụ: giá trị double lưu tại chỉ số n thực tế chiếm các biến cục bộ n và n+1; biến tại n+1 không thể load, nhưng có thể store — việc store vào n+1 làm mất hiệu lực nội dung biến n.

JVM không yêu cầu n phải chẵn. Nói nôm na, giá trị long và double không cần căn 64-bit trong mảng biến cục bộ. Người triển khai tự quyết định cách biểu diễn bằng hai biến dành cho giá trị đó.

JVM dùng biến cục bộ để truyền tham số khi gọi phương thức. Khi gọi phương thức class, mọi tham số được truyền trong các biến cục bộ liên tiếp bắt đầu từ chỉ số 0. Khi gọi phương thức instance, biến cục bộ 0 luôn dùng để truyền tham chiếu tới đối tượng mà phương thức instance được gọi trên đó (`this` trong Java); các tham số sau đó truyền trong các biến cục bộ liên tiếp bắt đầu từ chỉ số 1.

**Ví dụ (Java):** Trong phương thức instance sau, frame có biến cục bộ: slot 0 = `this`, slot 1 = `a`, slot 2 = `b`, slot 3 = `sum` (biến cục bộ).

```java
int add(int a, int b) {
    int sum = a + b;
    return sum;
}
```
