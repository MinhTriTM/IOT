# 🍄 BTL_IOT: HỆ THỐNG GIÁM SÁT VI KHÍ HẬU & PHÁT HIỆN BỆNH NẤM VÂN CHI ĐỎ BẰNG AI EDGE DEEP LEARNING

Dự án BÀI TẬP LỚN IOT phát triển Nền tảng IoT Hybrid kết hợp trí tuệ nhân tạo biên (Edge AI) phục vụ trồng nấm Vân Chi Đỏ công nghệ cao, đáp ứng tiêu chuẩn VietGAP.

---

## 🌟 ĐIỂM NỔI BẬT CỦA HỆ THỐNG
- **60 Chức Năng Hoàn Chỉnh Phân Bổ Trong 9 Phân Hệ Quản Trị**: Bao gồm Xác thực & Profile, Quản trị RBAC, Quản lý Vườn, Thiết bị Edge & OTA, Vi khống vi khí hậu, Rules Engine NẾU-THÌ, AI Vision YOLO v8/v9, Trung tâm cảnh báo & Báo cáo VietGAP PDF/Excel.
- **Phần Cứng Chuẩn Hóa**: ESP32-S3 Master DevKitC-1 N16R8, Jetson Orin Nano 8GB, Waveshare IMX219 (160° FOV) Camera, Servo SG90, 5-LED Console, Neopixel RGB GPIO 48, Pin LiPo 1600mAh (IP2312 + LM2596HVS).
- **Hạ Tầng Hybrid Cloud**: Firebase Realtime Database (Độ trễ 0ms) + MySQL XAMPP Database (25 bảng InnoDB).
- **Giao Diện Cyber-Glassmorphism PWA**: Next.js 14 Responsive UI + Standalone Web PWA 9 Tab linh hoạt.

---

## 📂 CẤU TRÚC THƯ MỤC DỰ ÁN

```text
D:\IOT_NDNAM\BTL_IOT
├── backend/                       # API Server Node.js (Port 5000)
│   ├── config/                    # Cấu hình db.js (MySQL) & firebase.js (Admin SDK)
│   └── src/server.js              # RESTful APIs Endpoints
├── database/                      # Cơ sở dữ liệu
│   ├── mysql_xampp/               # 01_schema_btl_iot.sql & 02_seed_data.sql
│   └── firebase_rules/            # database.rules.json
├── edge_ai/                       # Jetson Orin Nano 8GB AI Station
│   └── src/inference.py           # Suy luận YOLO v8/v9 chẩn đoán bệnh mốc nấm
├── edge_node/                     # Master Node ESP32-S3
│   └── esp32_s3_firmware/src/     # main.cpp (Firmware C++ Arduino)
├── frontend/                      # Giao diện Cyber-Glassmorphic UI
│   ├── public/index.html          # Standalone PWA UI Full 9 Phân Hệ
│   └── src/                       # Components Next.js 14 (9 Phân Hệ)
├── scripts/                       # Bộ công cụ vận hành tự động
│   ├── create_mysql_db.py         # Khởi tạo tự động MySQL Database
│   ├── system_tester.py           # Bộ Tester Tool tự động 100% PASS
│   └── run_all_system.py          # Script Launcher 1-Click vận hành toàn hệ thống
├── docs/                          # Tài liệu kiến trúc Ultimate Architecture
└── Lich_Su_Truy_Van/              # Nhật ký log truy vấn theo quy tắc MANDATE
```

---

## 🚀 HƯỚNG DẪN KHỞI CHẠY HỆ THỐNG (1-CLICK RUN)

Chỉ cần chạy 1 dòng lệnh duy nhất để khởi tạo Database, bật Backend Server và chạy Tester Tool:

```powershell
python "D:\IOT_NDNAM\BTL_IOT\scripts\run_all_system.py"
```

### Trải Nghiệm Giao Diện Web PWA:
- Mở trực tiếp trình duyệt và nhấp đúp vào tệp: **[`D:\IOT_NDNAM\BTL_IOT\frontend\public\index.html`](file:///D:/IOT_NDNAM/BTL_IOT/frontend/public/index.html)**
- Hoặc chạy phiên Next.js dev server:
  ```powershell
  cd "D:\IOT_NDNAM\BTL_IOT\frontend"
  npm run dev
  ```
