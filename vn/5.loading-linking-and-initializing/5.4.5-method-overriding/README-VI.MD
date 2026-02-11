# 5.4.5. Ghi đè Method (Method Overriding)

Instance method mC **có thể override** instance method mA khi và chỉ khi:

1. mC có cùng tên và descriptor với mA.
2. mC không được đánh dấu ACC_PRIVATE.
3. Một trong các điều sau đúng: (a) mA được đánh dấu ACC_PUBLIC; (b) mA được đánh dấu ACC_PROTECTED; (c) mA không public/protected/private và (i) khai báo mA nằm cùng run-time package với mC, hoặc (ii) tồn tại method mB trong class B sao cho C là subclass của B, B là subclass của A, mC override mB và mB override mA (ghi đè “bắc cầu” với default access).

**Ví dụ** (package P): `class A { void m() {} }`, `class B extends A { public void m() {} }`, `class C extends B { void m() {} }`; package khác: `class D extends P.C { void m() {} }`. Khi đó: B.m override A.m; C.m override B.m và A.m; D.m override B.m và (bắc cầu) A.m, nhưng không override C.m.
