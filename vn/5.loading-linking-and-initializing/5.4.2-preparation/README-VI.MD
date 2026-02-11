# 5.4.2. Chuẩn bị (Preparation)

**Preparation** gồm tạo các static field cho class hoặc interface và khởi gán chúng bằng giá trị mặc định (§2.3, §2.4). Không cần thực thi mã JVM; initializer tường minh cho static field được thực thi trong giai đoạn initialization (§5.5), không phải preparation.

Trong lúc preparation class/interface C, JVM còn áp đặt **loading constraints** (§5.3.4):

- Gọi L1 là defining loader của C. Với mỗi instance method m khai báo trong C có thể override (§5.4.5) instance method khai báo trong superclass hoặc superinterface D = &lt;N2, L2&gt;, với mỗi tên class/interface N xuất hiện trong descriptor của m (§4.3.3), JVM áp đặt ràng buộc NL1 = NL2.
- Với mỗi instance method m khai báo trong superinterface I = &lt;N3, L3&gt; của C, nếu C không tự khai báo instance method có thể override m thì chọn method (§5.4.6) đối với C và m trong I; gọi D = &lt;N2, L2&gt; là class/interface khai báo method được chọn; với mỗi tên N trong descriptor của m, JVM áp đặt NL2 = NL3.

Preparation có thể diễn ra bất kỳ lúc nào sau khi tạo nhưng phải hoàn tất trước initialization.
