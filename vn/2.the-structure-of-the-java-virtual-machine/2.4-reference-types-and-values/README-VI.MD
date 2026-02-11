# 2.4. Kiểu tham chiếu và giá trị

Có ba loại kiểu tham chiếu: kiểu class, kiểu mảng và kiểu interface. Giá trị của chúng lần lượt là tham chiếu tới thể hiện class tạo động, mảng, hoặc thể hiện class/mảng triển khai interface.

Kiểu mảng gồm một kiểu thành phần với một chiều (độ dài không nằm trong kiểu). Kiểu thành phần của mảng có thể lại là kiểu mảng. Nếu từ một kiểu mảng ta xét kiểu thành phần của nó, rồi (nếu cũng là mảng) kiểu thành phần của kiểu đó, và cứ thế, cuối cùng ta gặp kiểu thành phần không phải mảng; đó gọi là *kiểu phần tử* (element type) của kiểu mảng. Kiểu phần tử của mảng bắt buộc là kiểu nguyên thủy, kiểu class hoặc kiểu interface.

Giá trị tham chiếu cũng có thể là tham chiếu đặc biệt *null* — tham chiếu không trỏ tới đối tượng, ký hiệu null. Tham chiếu null ban đầu không có kiểu lúc chạy, nhưng có thể ép kiểu sang bất kỳ kiểu nào. Giá trị mặc định của kiểu tham chiếu là null.

Đặc tả này không bắt buộc cách mã hóa cụ thể cho giá trị null.
