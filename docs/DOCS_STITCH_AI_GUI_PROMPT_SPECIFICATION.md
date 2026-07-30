# 🎨 TÀI LIỆU ĐẶC TẢ CHI TIẾT CÁC MÀN HÌNH (PAGES) & PROMPT MẪU CHO STITCH AI TẠO GIAO DIỆN GUI (BTL_IOT)

**Hệ Thống**: BTL_IOT Dashboard PWA Full 9 Phân Hệ (Trạm Giám Sát Vi Khí Hậu & Phát Hiện Bệnh Nấm Vân Chi Đỏ AI Edge)  
**Phong Cách Thiết Kế (Design System)**: Futuristic Cyber-Glassmorphism, Dark HSL Mode (`#080c14`), Neon Cyan (`#00f2fe`), Magenta Pink (`#ff007f`), Emerald Green (`#10b981`), Gradient Accent.

---

## 📌 1. BẢNG TỔNG HỢP CÁC MÀN HÌNH (PAGES) VÀ CHỨC NĂNG CẦN HIỂN THỊ

| STT | Tên Trang (Page) | Các Thành Phần & Chức Năng Cần Hiển Thị Chi Tiết | Thao Tác Tương Tác / Output |
|---|---|---|---|
| **1** | **Executive Master Dashboard** (Tổng Quan) | • Header Bar: Logo BTL_IOT, Badge "Firebase 0ms Sync", Nút VietGAP PDF/CSV, Nút Kiosk Mode.<br>• 4 Thẻ Neon Metrics: Nhiệt độ (27.5°C), Độ ẩm (84.0%), CO2 (650 ppm), Ánh sáng (420 Lux).<br>• Box Slider Servo 360° (0°-360°), Preset 0°, 90°, 180°, 360°, Continuous Spin & Box Data ESP32 Echo.<br>• Công Tắc 5-LED Console Switches (Blue, Red, White, Yellow, Green).<br>• Box Camera Livestream IMX219 (160° FOV) Bounding Box YOLO v8 Mốc Xanh Trichoderma (96.5%).<br>• Gallery AI Chẩn Đoán & Form Labelling Gán Nhãn Data.<br>• Biểu đồ Chuỗi Thời Gian Vi Khí Hậu 24h & Biểu đồ AI Dự Báo 72h.<br>• Bảng Nhật Ký Telemetry Logs nạp từ MySQL XAMPP (`btl_iot_db`). | Thao tác Slider Servo, Bật/tắt 5-LED, Gán nhãn AI, Xuất file VietGAP, Xem Live Camera. |
| **2** | **Vi Khí Hậu & Deep Analytics** | • Đồ thị đa đường biến thiên Nhiệt độ, Độ ẩm, CO2, Ánh sáng theo mốc 24h/7ngày/30ngày.<br>• Bộ lọc mốc thời gian (Date Picker Range).<br>• Bảng chỉ số trung bình (Mean, Max, Min, Standard Deviation). | Lọc mốc ngày, Trích xuất báo cáo thống kê vi khí hậu. |
| **3** | **Điều Khiển Actuators & Servo 360°** | • Giao diện mô phỏng 3D góc cửa gió nhà vòm (0° Đóng kín - 360° Mở toang).<br>• Công tắc gạt chế độ Auto Mode / Manual Mode.<br>• Bảng điều khiển Relay 5-LED Console Switches và phản hồi trạng thái điện áp GPIO 15-19. | Kéo góc Servo 360°, Bật/tắt Relay thủ công, Chuyển đổi Auto/Manual. |
| **4** | **AI Edge Vision & Disease Detection** | • Camera Stream 1080p realtime từ Jetson Orin Nano.<br>• Thư viện ảnh chẩn đoán bệnh lý nấm (Mốc Xanh Trichoderma, Mốc Trắng, Vết Cháy Tai Nấm).<br>• Form Gán Nhãn Data Labelling (Transfer Learning về PC RTX 4060). | Chụp Snapshot, Chọn nhãn bệnh, Gửi phản hồi huấn luyện lại AI. |
| **5** | **Quản Lý Vườn & Mùa Vụ** | • Sơ đồ mặt bằng nhà nấm (Lô A1, Lô A2, Lô B1).<br>• Bảng quản lý giai đoạn sinh trưởng (Ủ tơ 14 ngày, Kích ẩm 10 ngày, Thu hoạch).<br>• Nhật ký tưới tiêu & phun sương tự động. | Thêm lô vườn mới, Cập nhật trạng thái mùa vụ. |
| **6** | **Thiết Bị Edge & OTA Diagnostics** | • Danh sách Node mạng: ESP32-S3 Master (COM15), ESP8266 Satellite (COM12).<br>• Bảng mã hiệu ứng Neopixel RGB GPIO 48 Chẩn đoán sự cố (1-7 Nháy đỏ, 8 Nháy Cyan Success).<br>• Trạm nâng cấp Firmware OTA (Over-The-Air Update). | Kiểm tra ping kết nối, Khởi động lại thiết bị, Nạp OTA. |
| **7** | **Rules Engine Tự Động Hóa** | • Ma trận quy tắc IF...THEN (Ví dụ: IF CO2 > 1000 PPM THEN Xoay Servo 360° & Bật Quạt LED Red).<br>• Form thêm quy tắc tự động hóa mới. | Bật/tắt quy tắc, Chỉnh sửa ngưỡng kích hoạt. |
| **8** | **Notification & Alert Center** | • Hộp thư thông báo sự cố đỏ neon khẩn cấp.<br>• Nút "Đã Xử Lý" (Acknowledge) ngắt còi báo bíp.<br>• Lịch sử nhật ký cảnh báo lỗi phần cứng. | Bấm nút Acknowledge ngắt cảnh báo, Đánh dấu đã đọc. |
| **9** | **Xuất Báo Cáo VietGAP** | • Form điền thông tin lô nấm xuất khẩu.<br>• Khung xem trước báo cáo VietGAP đúng chuẩn Bộ Nông Nghiệp.<br>• Nút bấm tải về PDF / Excel CSV. | Tải file PDF VietGAP và Excel dữ liệu thô. |

---

## 🚀 2. ĐOẠN PROMPT MẪU HOÀN CHỈNH ĐỂ DÁN VÀO STITCH AI (READY-TO-COPY)

### 📌 Prompt Tiếng Anh Chuẩn Quốc Tế (Khuyên Dùng Cho Stitch AI):

```text
Create a futuristic, cyber-glassmorphism IoT Master Executive Dashboard web application for a Smart Red Ganoderma Mushroom Farm ("BTL_IOT Platform").

Design System Requirements:
- Color Palette: Dark Cyberpunk Background (#080c14), Glassmorphism panels with 20px blur, glowing neon borders in Electric Cyan (#00f2fe), Neon Pink (#ff007f), and Emerald Green (#10b981).
- Typography: Clean Google Fonts ('Outfit' for bold headers, 'Inter' for body text, 'JetBrains Mono' for telemetry values).
- Aesthetics: High-end premium UI with smooth micro-animations, glowing status badges, and interactive widgets.

Page 1: Executive Master Overview Dashboard
1. Header Bar:
   - App Logo & Title: "BTL_IOT EXECUTIVE MASTER DASHBOARD"
   - Status Badge: "Firebase Realtime DB: 0ms Sync" with green pulsing dot.
   - Action Buttons: "Export VietGAP PDF" (Red), "Export Excel CSV" (Green), "Kiosk TV Mode" (Cyan Gradient).

2. Top Section - 4 Live Environmental Metric Cards:
   - Card 1 (Temperature): "27.5°C" (Optimal 24-28°C), Status: "SAFE", GPIO 4.
   - Card 2 (Humidity): "84.0%" (Optimal 80-90%), Status: "SAFE", GPIO 4.
   - Card 3 (CO2 Level): "650 ppm" (Threshold < 800 ppm), Status: "SAFE", GPIO 5 ADC.
   - Card 4 (Light Intensity): "420 Lux" (Range 300-500 Lux), Status: "SUFFICIENT", I2C 0x23.

3. Middle Section - Servo 360° & Actuator Control Console:
   - Interactive Range Slider for 360° Dome Door Servo (0° Closed, 90° Half-open, 180° Square, 360° Fully Open).
   - Quick Preset Buttons: "🔒 0° Close", "🍃 90° Vent", "💨 180° Open", "🌀 360° Max Vent", and a toggle "🔄 Continuous 360° Spin".
   - 5-LED Console Relay Switches: GPIO 15 (Blue Humidifier), GPIO 16 (Red CO2 Alarm), GPIO 17 (White Growth Light), GPIO 18 (Yellow Cooling Fan), GPIO 19 (Green System Safe).
   - Realtime ESP32 Response Data Box displaying GPIO PWM signals and door status in cyan monospace font.

4. Right Section - Camera Livestream & AI Vision Gallery:
   - 1080p Camera Box (WaveShare IMX219 160° FOV) with a red bounding box labeled "[AI] Trichoderma Green Mold (96.5%)".
   - AI Disease Detection Gallery cards with a "🏷️ Label Data" feedback button for Transfer Learning.

5. Bottom Section - 24h Climate Chart & 72h AI Predictive Trend Chart:
   - Dual-axis time-series line chart for Temperature/Humidity.
   - AI Disease Outbreak Risk Prediction 72-hour forecast chart.
   - Live Telemetry MySQL Table & Floating 0ms Toast Notification banner at the top-right corner.
```

---

### 📌 Prompt Tiếng Việt Trực Quan (Dành Cho Stitch AI Tiếng Việt):

```text
Tạo giao diện Web App IoT Dashboard quản lý Trại Nấm Vân Chi Đỏ BTL_IOT theo phong cách Futuristic Cyber-Glassmorphism cao cấp.

Tông màu chủ đạo: Nền tối Dark Mode (#080c14), tấm kính mờ Glassmorphism viền Neon Cyan (#00f2fe) và Pink (#ff007f).

Màn hình chính Executive Master Dashboard gồm 5 khối:
1. Header Bar: Tiêu đề "BTL_IOT EXECUTIVE MASTER DASHBOARD", Badge "Firebase 0ms Sync", nút Xuất VietGAP PDF, Excel CSV và Chế độ Kiosk TV.
2. 4 Thẻ chỉ số vi khí hậu: Nhiệt độ 27.5°C, Độ ẩm 84.0%, CO2 650 ppm, Ánh sáng 420 Lux với viền sáng rực rỡ.
3. Khối điều khiển Servo 360° & 5-LED Console: Thanh kéo Slider Servo từ 0° đến 360°, Nút Preset 0°, 90°, 180°, 360°, Xoay Continuous và 5 công tắc Relay GPIO 15-19.
4. Box Camera Livestream 160° FOV khoanh vùng AI Mốc Xanh Trichoderma (96.5%) & Thư viện ảnh chẩn đoán bệnh lý kèm nút gán nhãn Data Labelling.
5. Biểu đồ vi khí hậu 24h, Biểu đồ dự đoán nguy cơ bệnh nấm AI 72h, Bảng nhật ký MySQL và Hộp thư thông báo phản hồi nổi (Toast Notification) 0ms.
```
