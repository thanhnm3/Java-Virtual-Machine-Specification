# 5.4.1. Xác minh (Verification)

**Verification** (§4.10) đảm bảo biểu diễn nhị phân của class hoặc interface đúng cấu trúc (§4.9). Verification có thể khiến thêm class/interface được tải (§5.3) nhưng không bắt buộc verify hay prepare chúng.

Nếu biểu diễn nhị phân không thỏa các ràng buộc tĩnh hoặc cấu trúc trong §4.9 thì phải ném `VerifyError` tại điểm chương trình khiến class/interface được verify.

Nếu lần thử verify class/interface thất bại do ném lỗi là instance của `LinkageError` (hoặc lớp con), thì mọi lần thử verify sau luôn thất bại với cùng lỗi đó.
