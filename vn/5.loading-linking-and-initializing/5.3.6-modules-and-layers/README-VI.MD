# 5.3.6. Module và Layer

JVM hỗ trợ tổ chức class và interface thành **module**. Việc class/interface C thuộc module M dùng để kiểm soát truy cập tới C từ class/interface trong module khác M (§5.4.4).

Thành viên module được định nghĩa qua **run-time package** (§5.3). Chương trình xác định tên package trong mỗi module và class loader sẽ tạo class/interface của các package đó, rồi truyền package và class loader vào lời gọi `defineModules` của lớp `ModuleLayer`. Gọi `defineModules` khiến JVM tạo các run-time module mới gắn với run-time package của các class loader.

Mỗi run-time module chỉ ra run-time package mà nó **export** (ảnh hưởng truy cập tới class/interface public trong các package đó) và các run-time module mà nó **read** (ảnh hưởng truy cập từ code của chính nó tới type public trong các module đó).

Class được coi **trong** run-time module khi và chỉ khi run-time package của class được (hoặc sẽ được) gắn với run-time module đó. Mỗi class do một class loader tạo nằm trong đúng một run-time package và đúng một run-time module. Một run-time module ngầm định gắn với đúng một class loader; một class loader có thể tạo class trong nhiều run-time module.

Mỗi run-time module tạo bởi `defineModules` thuộc một **layer**. Layer biểu diễn tập class loader cùng phục vụ tạo class trong tập run-time module. Có hai loại: **boot layer** do JVM cung cấp (tạo lúc khởi động, gắn module chuẩn `java.base` với package do bootstrap class loader định nghĩa) và **user-defined layer** do chương trình tạo. Một run-time module thuộc đúng một layer; một class loader có thể tạo class trong module của nhiều layer. Kiểm soát truy cập do run-time module của class quyết định, không do class loader hay layer.

Class loader có thể định nghĩa class/interface trong run-time package chưa được bất kỳ layer nào gắn với run-time module — chẳng hạn package không được chỉ định cho `defineModules`, hoặc class có simple binary name (package không tên). Khi đó class/interface được coi thuộc **unnamed module** của class loader: module đặc biệt ngầm gắn với class loader, run-time package của class gắn với unnamed module đó. Quy tắc: unnamed module khác mọi run-time module khác (cùng loader hoặc loader khác); mọi unnamed module read mọi run-time module và export mọi run-time package của nó tới mọi run-time module.
