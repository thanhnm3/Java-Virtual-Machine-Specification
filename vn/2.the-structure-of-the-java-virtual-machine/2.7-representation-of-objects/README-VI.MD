# 2.7. Biểu diễn đối tượng

Java Virtual Machine không bắt buộc bất kỳ cấu trúc nội bộ cụ thể nào cho đối tượng.

Trong một số bản triển khai JVM của Oracle, tham chiếu tới thể hiện class là con trỏ tới một handle; handle đó là một cặp con trỏ: một tới bảng chứa các phương thức của đối tượng và con trỏ tới đối tượng Class đại diện kiểu đối tượng, con trỏ kia tới vùng bộ nhớ cấp phát từ heap cho dữ liệu đối tượng.
