# 5.3.4. Ràng buộc Tải (Loading Constraints)

Đảm bảo **type-safe linkage** khi có class loader đòi hỏi cẩn trọng đặc biệt: hai class loader khác nhau có thể cùng khởi xướng tải class/interface ký hiệu bởi tên N, và N có thể chỉ hai class/interface khác nhau ở mỗi loader.

Khi class/interface C = &lt;N1, L1&gt; tham chiếu tượng trưng tới field hoặc method của D = &lt;N2, L2&gt;, tham chiếu có descriptor chỉ kiểu field hoặc kiểu trả về/đối số của method. Mọi tên class/interface N xuất hiện trong descriptor (§4.3.2, §4.3.3) phải chỉ cùng một class/interface khi được L1 tải và khi được L2 tải.

Để đảm bảo điều đó, JVM áp đặt **loading constraints** dạng NL1 = NL2 trong giai đoạn preparation (§5.4.2) và resolution (§5.4.3). Sau khi ghi nhận loader là initiating loader của class (§5.3.1, §5.3.2, §5.3.3, §5.3.5) hoặc sau khi áp đặt constraint (§5.4.2, §5.4.3.2, §5.4.3.3, §5.4.3.4), JVM phải ngay lập tức kiểm tra xem có constraint nào bị vi phạm không. Nếu có: thu hồi ghi nhận/constraint, ném `LinkageError`, và thao tác gây ra (tải, resolution hoặc preparation) thất bại.

Một loading constraint bị **vi phạm** khi và chỉ khi đủ bốn điều kiện: (1) tồn tại loader L đã được ghi nhận là initiating loader của class C tên N; (2) tồn tại loader L' đã được ghi nhận là initiating loader của class C' tên N; (3) quan hệ tương đương từ tập constraints áp đặt (bao đóng phản xạ, bắc cầu) suy ra NL = NL'; (4) C ≠ C'.

Thảo luận đầy đủ về class loader và type safety nằm ngoài phạm vi đặc tả này; xem *Dynamic Class Loading in the Java Virtual Machine* (Liang & Bracha, OOPSLA 1998).
