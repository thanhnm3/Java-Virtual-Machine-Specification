# 5.4.3.6. Giải quyết Hằng tính toán động và Call Site

Để resolve tham chiếu tượng trưng R chưa giải quyết tới **dynamically-computed constant** hoặc **call site**, có ba nhiệm vụ.

**Nhiệm vụ 1 — Chuẩn bị:** (1) Resolve bootstrap method handle (§5.4.3.5). (2) Với hằng: descriptor của bootstrap phải có tham số đầu là `java.lang.invoke.MethodHandles.Lookup` nếu không → BootstrapMethodError; R cho field descriptor — nếu primitive thì lấy Class tương ứng, nếu reference/array thì resolve class/interface. (3) Với call site: R cho method descriptor; lấy MethodType tương ứng. (4) Resolve từng static argument theo thứ tự (string constant, numeric constant, symbolic reference to dynamically-computed constant, hoặc resolve symbolic reference khác). Không cho phép chu trình: nếu R và A cùng là tham chiếu tới dynamically-computed constant và A bằng R hoặc A tham chiếu R (trực tiếp/gián tiếp) thì resolution thất bại với StackOverflowError.

**Nhiệm vụ 2 — Gọi bootstrap:** Cấp phát mảng Object độ dài n+3 (n = số static argument). Thành phần 0: MethodHandles.Lookup của class chứa R; 1: String tên (unqualified name); 2: Class hoặc MethodType từ field/method descriptor; các thành phần tiếp: kết quả resolve static arguments. Gọi BMH.invokeWithArguments(args). Ném Error → resolution thất bại với ngoại lệ đó; ném ngoại lệ khác → BootstrapMethodError. Nếu nhiều luồng gọi bootstrap cùng lúc, JVM chọn một kết quả và cài đặt cho mọi luồng.

**Nhiệm vụ 3 — Kiểm tra kết quả:** Với hằng: chuyển kết quả o sang kiểu T (field descriptor); thất bại chuyển kiểu → BootstrapMethodError. Với call site: o phải không null, là instance của CallSite (hoặc lớp con), và type của CallSite bằng method descriptor của R; không thỏa → BootstrapMethodError.
