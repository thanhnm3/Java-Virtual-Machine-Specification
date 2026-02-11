# Scripts

## split-readme-by-sections.js

Tách file `README-ENG.MD` trong từng chapter thành nhiều file theo từng phần (1.1, 1.2, 2.1, 2.3.1, ...).

### Cách chạy

Từ thư mục gốc project:

```bash
node scripts/split-readme-by-sections.js
```

### Kết quả

- Mỗi chapter (ví dụ `1.introduction`) sẽ có:
  - **0-chapter-introduction**: Nội dung trước mục 1.1 (tiêu đề chapter + đoạn mở đầu).
  - **&lt;số&gt;-&lt;tên-mục&gt;**: Mỗi mục một thư mục, ví dụ:
    - `1.1-a-bit-of-history`
    - `1.2-the-java-virtual-machine`
    - `2.3.1-integral-types-and-values`
- Trong mỗi thư mục có file `README-ENG.MD` chứa nội dung tương ứng.

### Lưu ý

- Script đọc các thư mục có tên bắt đầu bằng số (1.xxx, 2.xxx, ...) trong thư mục gốc.
- Mục được nhận dạng theo dòng bắt đầu bằng số phần, ví dụ: `1.1. A Bit of History`, `2.3.1. Integral Types and Values`.
