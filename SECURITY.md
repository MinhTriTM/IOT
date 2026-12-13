# Bảo mật — SEC-2026-12-14-378/379/380

Bản vá này gỡ secret khỏi mã nguồn hiện tại và khóa backend, nhưng các giá trị
đã từng nằm trong repo public phải coi như **đã lộ vĩnh viễn**. Việc còn lại
thuộc về chủ repo (không tự động hóa được):

1. **Đổi mật khẩu các Wi-Fi quan trọng** (nhà riêng, mạng thiết bị) — dump
   `wifi.txt` và mật khẩu ghi cứng trong firmware đã bị gỡ khỏi cây hiện tại,
   nhưng vẫn còn trong lịch sử git và có thể đã bị sao chép.
2. **Thu hồi/xoay Firebase legacy database secret** trên Firebase Console
   (Project settings → Service accounts → Database secrets), chuyển thiết bị
   sang Firebase Auth. Token cũ bỏ qua toàn bộ security rules.
3. **Xoay Blynk auth token** trên Blynk Console (token cũ từng nằm trong
   `fetch_live_real_data.py`, `temp.js`, `frontend/public/index.html`).
4. **Quyết định viết lại lịch sử git** (ví dụ `git filter-repo`) để xóa
   `wifi.txt`/secret khỏi các commit cũ. Bản vá này không viết lại lịch sử.
5. **Deploy `database/firebase_rules/database.rules.json` mới** lên Firebase
   (mặc định `auth != null`; telemetry ghi yêu cầu auth) và kiểm tra thiết bị
   vẫn ghi được bằng tài khoản Auth của nó.
6. Đặt `API_KEY` thật cho backend (xem `backend/.env.example`), cùng giá trị
   vào `secrets.h` của firmware (`SECRET_BACKEND_API_KEY`, xem
   `secrets.h.example` cạnh từng firmware) và biến môi trường của script
   Python. Chưa đặt khóa thì backend từ chối mọi POST (fail-closed).

Quy tắc từ nay: không commit `wifi.txt`, `secrets.h`, `*service-key*.json`,
`.env` (đã chặn trong `.gitignore`).
