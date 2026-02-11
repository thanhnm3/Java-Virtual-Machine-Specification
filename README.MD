# Java Virtual Machine Specification

Repo này chứa **Java Virtual Machine Specification** (Đặc tả Máy ảo Java) được tổ chức theo từng chương và mục, thuận tiện đọc, tra cứu và đối chiếu bản tiếng Anh với bản dịch tiếng Việt.

## Mục đích

- Lưu trữ nội dung đặc tả JVM (Java SE) dưới dạng Markdown, tách theo section.
- Hỗ trợ dịch/tham khảo: bản gốc tiếng Anh (`README-ENG.MD`) và bản ví dụ/dịch tiếng Việt trong thư mục `example/` (`README-VI.MD`).
- Cung cấp script để tự động tách nội dung theo các mục (1.1, 1.2, 2.3.1, ...).

## Cấu trúc thư mục

| Thư mục | Nội dung |
|--------|----------|
| **1.introduction** | Chương 1 – Giới thiệu (lịch sử, JVM, cấu trúc đặc tả, ký hiệu) |
| **2.the-structure-of-the-java-virtual-machine** | Chương 2 – Cấu trúc JVM (class file, kiểu dữ liệu, vùng dữ liệu runtime, frames, …) |
| **3.compiling-for-the-java-virtual-machine** | Chương 3 – Biên dịch cho JVM (ví dụ bytecode, control flow, exceptions, …) |
| **4.the-class-file-format** | Chương 4 – Định dạng class file (constant pool, fields, methods, attributes, …) |
| **5.loading-linking-and-initializing** | Chương 5 – Loading, linking và khởi tạo |
| **6.the-java-virtual-machine-instruction-set** | Chương 6 – Tập lệnh JVM (opcodes, mô tả lệnh) |
| **7.opcode-mnemonics-by-opcode** | Chương 7 – Opcode mnemonics theo opcode |
| **example/** | Bản dịch/bản mẫu tiếng Việt (README-VI.MD) tương ứng từng section |
| **scripts/** | Script Node.js để tách README theo section và tạo cấu trúc example |

## Quy ước file

- **Ở mỗi chapter (ví dụ `1.introduction`):**
  - **0-chapter-introduction**: Phần mở đầu chương (tiêu đề + đoạn giới thiệu).
  - **&lt;số&gt;-&lt;tên-mục&gt;**: Mỗi mục đặc tả một thư mục (ví dụ `1.1-a-bit-of-history`, `2.3.1-integral-types-and-values`).
- Trong mỗi thư mục section:
  - **README-ENG.MD**: Nội dung đặc tả gốc tiếng Anh.
- Trong `example/`: cấu trúc thư mục section giống bên ngoài, mỗi section có **README-VI.MD** (bản tiếng Việt / bản mẫu).

## Scripts

- **split-readme-by-sections.js**: Đọc các chapter (thư mục tên bắt đầu bằng số), tách file `README-ENG.MD` theo từng mục (1.1, 1.2, 2.3.1, …) và ghi vào đúng thư mục section.  
  Chạy từ thư mục gốc: `node scripts/split-readme-by-sections.js`
- **create-example-structure.js**: Tạo cấu trúc thư mục cho `example/`.
- Chi tiết cách dùng: xem `scripts/README.md`.

## Tóm tắt

Repo phục vụ việc **học, tra cứu và dịch Java Virtual Machine Specification**: nội dung gốc tiếng Anh được tách theo section, kèm bản tiếng Việt trong `example/` và công cụ tách section trong `scripts/`.
