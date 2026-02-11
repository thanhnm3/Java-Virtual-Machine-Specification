# 4.4.1. Cấu trúc CONSTANT_Class_info

Dùng để biểu diễn class hoặc interface:

CONSTANT_Class_info { u1 tag; u2 name_index; }

**tag:** Giá trị CONSTANT_Class (7). **name_index:** Chỉ mục hợp lệ vào constant_pool; mục tương ứng phải là CONSTANT_Utf8_info (§4.4.7) biểu diễn binary name hợp lệ (internal form §4.2.1).

Vì mảng là object, opcode anewarray và multianewarray (không phải new) có thể tham chiếu “class” mảng qua CONSTANT_Class_info. Với class mảng, tên class là descriptor của kiểu mảng (§4.3.2). **Ví dụ:** int[][] → [[I; Thread[] → [Ljava/lang/Thread;. Descriptor kiểu mảng chỉ hợp lệ nếu ≤ 255 chiều.
