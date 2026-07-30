# 📌 ĐẶC TẢ KỸ THUẬT TIÊU CHUẨN ĐỀ TÀI BTL_IOT

**Tên Đề Tài**: Nền Tảng Giám Sát Vi Khí Hậu & Phát Hiện Bệnh Nấm Vân Chi Đỏ AI Edge (ESP32-S3 Master Node + ESP8266 Redundant Node + Firebase Realtime DB + Blynk Cloud 2.0)

---

## 1. TỔNG QUAN ĐỀ TÀI & ĐIỀU KIỆN VI KHÍ HẬU THỰC TẾ
- **Nhiệt độ tối ưu**: 25.0°C - 30.0°C (> 32°C tơ nấm ngưng trệ).
- **Độ ẩm (%RH)**: 80.0% - 95.0%RH (< 75% tai nấm bị khô cứng).
- **Nồng độ CO2**: < 1000 ppm (CO2 cao gây biến dạng nấm).
- **Cường độ ánh sáng**: 500 - 1000 Lux (Ánh sáng giúp kích thích tạo sắc tố tai nấm).

---

## 2. BẢNG TRACỨU PINOUT CHI TIẾT VÀ 5-LED ACTUATOR CONSOLE (ESP32-S3)

| Tên Linh Kiện | Loại Tín Hiệu | Chân Linh Kiện | Trở Hạn Dòng | Chân ESP32-S3 | Điện Áp VCC | Chức Năng Chi Tiết Trong Hệ Thống |
|---|---|---|---|---|---|---|
| **DHT11** | Digital 1-Wire | DATA | — | **GPIO 4** | 3.3V | Đọc Nhiệt độ không khí & Độ ẩm tương đối |
| **MQ-135** | Analog ADC | A0 | Mạch chia áp | **GPIO 5 (ADC1_CH4)** | 5V VCC / 3.3V Logic | Đọc nồng độ khí Gas, CO2 & Chất lượng không khí |
| **BH1750** | I2C Bus | SDA / SCL | — | **GPIO 8 / 9** | 3.3V | Đọc Cường độ sáng (Lux) qua bus I2C (Addr 0x23) |
| **LED 1 (Xanh dương)** | Digital Output | Anode (+) | 220Ω | **GPIO 15** | 3.3V | Cảnh báo độ ẩm thấp (< 80%) / Kích hoạt máy phun sương |
| **LED 2 (Đỏ)** | Digital Output | Anode (+) | 220Ω | **GPIO 16** | 3.3V | Cảnh báo khí Gas/CO2 vượt ngưỡng nguy hiểm (> 1000ppm) |
| **LED 3 (Trắng)** | Digital Output | Anode (+) | 220Ω | **GPIO 17** | 3.3V | Bật đèn quang hợp chiếu sáng nhà nấm (< 400Lux) |
| **LED 4 (Vàng)** | Digital Output | Anode (+) | 220Ω | **GPIO 18** | 3.3V | Cảnh báo nhiệt độ vượt ngưỡng cho phép (> 31°C) |
| **LED 5 (Xanh lá)** | Digital Output | Anode (+) | 220Ω | **GPIO 19** | 3.3V | Hiển thị trạng thái vi khí hậu AN TOÀN (Safe OK) |
| **Neopixel RGB** | Addressable LED | DIN | Tích hợp bo | **GPIO 48** | 3.3V | Phát mã màu & Nhấp nháy chẩn đoán sự cố phần cứng |

---

## 3. BẢNG MÃ CHẨN ĐOÁN SỰ CỐ NEOPIXEL RGB (GPIO 48)

| Hiệu Ứng LED RGB | Ý Nghĩa Chi Tiết & Hành Động Của Mạch |
|---|---|
| 🟡 **VÀNG FLASH** | Mạch đang khởi động, đọc cấu hình Flash và quét cảm biến |
| 🟦 **XANH DƯƠNG** | Đã kết nối thành công Wi-Fi & Firebase Realtime DB! |
| 🟣 **TÍM** | Đã kết nối thành công Blynk Cloud 2.0 / MQTT! |
| 🟢 **XANH LÁ (Breathe)** | Hệ thống An toàn (System OK) — Cắm đủ 3 cảm biến & 5 LED |
| 🔴 **1 Nháy Đỏ** | Lỗi Kết Nối Wi-Fi |
| 🔴 **2 Nháy Đỏ** | Lỗi Kết Nối Firebase Realtime Database |
| 🔴 **3 Nháy Đỏ** | Lỗi Kết Nối Blynk Cloud / MQTT Host |
| 🔴 **4 Nháy Đỏ** | LỖI CẢM BIẾN DHT11 (Chưa cắm hoặc cắm sai dây GPIO 4) |
| 🔴 **5 Nháy Đỏ** | LỖI CẢM BIẾN BH1750 (Chưa cắm hoặc cắm sai bus I2C SDA=8, SCL=9) |
| 🔴 **6 Nháy Đỏ** | LỖI CẢM BIẾN MQ-135 (Chưa cắm hoặc cắm sai dây ADC GPIO 5) |
| 🔴 **7 Nháy Đỏ** | LỖI NGUỒN / CẮM NGƯỢC CỰC VCC - GND (Ngắn mạch) |
| ❇️ **8 Nháy Cyan/Emerald** | **CHECK ALL SUCCESS**: Đã kiểm tra toàn diện — cắm ĐẦY ĐỦ 100% 3 CẢM BIẾN & 5 BÓNG LED! |

---

## 4. LỆNH ARDUINO CLI BIÊN DỊCH & NẠP FIRMWARE TỰ ĐỘNG

### 4.1 Nạp code cho ESP32-S3 (Cổng COM15)
```powershell
& "C:\Program Files\Arduino CLI\arduino-cli.exe" compile --fqbn esp32:esp32:esp32s3 D:\IOT_NDNAM\BTL_IOT\edge_node\esp32_s3_blynk_firebase.ino
& "C:\Program Files\Arduino CLI\arduino-cli.exe" upload -p COM15 --fqbn esp32:esp32:esp32s3 D:\IOT_NDNAM\BTL_IOT\edge_node\esp32_s3_blynk_firebase.ino
& "C:\Program Files\Arduino CLI\arduino-cli.exe" monitor -p COM15 -c baudrate=115200
```

### 4.2 Nạp code cho ESP8266 NodeMCU (Cổng COM12)
```powershell
& "C:\Program Files\Arduino CLI\arduino-cli.exe" compile --fqbn esp8266:esp8266:nodemcuv2 D:\IOT_NDNAM\BTL_IOT\edge_node\ESP8266MCU_CH340.ino
& "C:\Program Files\Arduino CLI\arduino-cli.exe" upload -p COM12 --fqbn esp8266:esp8266:nodemcuv2 D:\IOT_NDNAM\BTL_IOT\edge_node\ESP8266MCU_CH340.ino
```
