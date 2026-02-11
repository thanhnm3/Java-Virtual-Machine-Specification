# 4.4.4. CONSTANT_Integer_info và CONSTANT_Float_info

Biểu diễn hằng số 4-byte (int và float). Cấu trúc: tag (3 cho Integer, 4 cho Float), bytes (u4). **Integer:** bytes là giá trị int, big-endian. **Float:** bytes là giá trị float theo IEEE 754 binary32 (§2.3.2), big-endian. Quy tắc chuyển bits sang float: 0x7f800000 → dương vô cùng; 0xff800000 → âm vô cùng; các khoảng 0x7f800001..0x7fffffff và 0xff800001..0xffffffff → NaN; trường hợp khác tính từ s, e, m theo công thức trong đặc tả (s·m·2^(e-150)).
