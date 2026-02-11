# 4.10.2.4. Instance Initialization và Object Mới tạo

Verifier phân biệt trạng thái **uninitialized** (object vừa new, chưa gọi &lt;init&gt;) và **initialized**. Chỉ invokespecial &lt;init&gt; mới chuyển uninitialized sang initialized. Object uninitialized chỉ được dùng làm receiver của invokespecial gọi &lt;init&gt; tương ứng. Chi tiết đặc tả gốc §4.10.2.4.
