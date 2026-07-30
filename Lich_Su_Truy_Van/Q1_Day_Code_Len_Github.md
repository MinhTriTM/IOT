# Câu hỏi
đẩy lên https://github.com/MinhTriTM/IOT.git từ D:\IOT_NDNAM\BTL_IOT

# Suy nghĩ (Thinking)
- Người dùng muốn đẩy code từ thư mục cục bộ `D:\IOT_NDNAM\BTL_IOT` lên kho lưu trữ GitHub `https://github.com/MinhTriTM/IOT.git`.
- Kiểm tra trạng thái bằng `git status`, nhận thấy thư mục này chưa được khởi tạo Git.
- Tiến hành chạy chuỗi lệnh: khởi tạo repo (`git init`), thêm toàn bộ file (`git add .`), tạo commit đầu tiên (`git commit -m "Initial commit"`), đổi tên nhánh chính thành `main` (`git branch -M main`), thêm remote origin (`git remote add origin ...`), và đẩy code lên (`git push -u origin main`).
- Tạo thư mục log và lưu lại file câu hỏi này theo đúng quy tắc MANDATE.

# Câu trả lời
Đã khởi tạo Git repository cho thư mục `D:\IOT_NDNAM\BTL_IOT` và thực hiện các lệnh thêm, commit toàn bộ mã nguồn hiện tại, sau đó đẩy nhánh `main` lên repository https://github.com/MinhTriTM/IOT.git thành công.
