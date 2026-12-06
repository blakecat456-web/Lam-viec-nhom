# Quy tắc cho agent – Dự án website-nhom

## Công nghệ
- Next.js, TypeScript, Tailwind CSS.
- Giao diện tiếng Việt, hiển thị tốt trên điện thoại và máy tính.

## Tuyệt đối không
- Không sửa: package.json, package-lock.json, styles/, components/shared/, các file cấu hình.
- Không cài thêm thư viện.
- Không tạo hay sửa file .env.
- Không push, không merge vào nhánh main.

## Luôn luôn
- Chỉ sửa file trong thư mục người dùng cho phép.
- Dùng component có sẵn trong components/shared/ (Button, Card, Section...).
- Dùng màu và font đã khai báo, không tự đặt mã màu mới.
- Cần component mới thì tạo trong thư mục _components của trang đang làm.
- Ảnh đặt trong public/images/<tên-trang>/, có chữ thay thế (alt) bằng tiếng Việt.
- Trước khi kết thúc, liệt kê các file đã tạo hoặc sửa.

## Đặt tên
- Nhánh: feature/<tên-việc> hoặc fix/<tên-lỗi>.
- Commit: động từ tiếng Việt ở đầu, ví dụ "Thêm form liên hệ".
