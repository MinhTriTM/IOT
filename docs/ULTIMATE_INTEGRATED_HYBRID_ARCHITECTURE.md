# 🏢 BÀI TẬP LỚN IOT - KIẾN TRÚC TỔNG QUAN NÂNG CẤP HOÀN THIỆN (ULTIMATE INTEGRATED HYBRID ARCHITECTURE)

**Dự án**: Nền Tảng Giám Sát Vi Khí Hậu & Phát Hiện Bệnh Nấm Vân Chi Đỏ Bằng AI Edge Deep Learning  
**Tác giả / Nhóm thực hiện**: BTL_IOT Team  
**Cấu hình phần cứng chính**: ESP32-S3 DevKitC-1 N16R8, Jetson Orin Nano 8GB AI Station, Waveshare IMX219 (160° FOV) Camera, 5-LED Console, Servo SG90, Pin LiPo 1600mAh (IP2312 + LM2596HVS).

---

## 1. MÔ HÌNH KIẾN TRÚC 5 TẦNG (5-LAYER ARCHITECTURE)

```mermaid
graph TD
    subgraph Layer1["Tầng 1: Sensor & Actuator Hardware Layer"]
        DHT11["DHT11 (Nhiệt độ / Độ ẩm - GPIO 4)"]
        MQ135["MQ-135 (Khí CO2 - GPIO 5 ADC1)"]
        BH1750["BH1750 (Ánh sáng - I2C 0x23)"]
        SERVO["Servo SG90 (Cửa gió - GPIO 14 PWM)"]
        LED5["5-LED Console (Relay GPIO 15-19)"]
        NEO["Neopixel RGB (Cảnh báo GPIO 48)"]
        POWER["IP2312 Charger + LM2596HVS (Pin LiPo)"]
    end

    subgraph Layer2["Tầng 2: Edge Node & AI Processing Layer"]
        ESP32["ESP32-S3 Master Node DevKitC-1 N16R8"]
        JETSON["Jetson Orin Nano 8GB AI Station"]
        YOLO["YOLO v8/v9 TensorRT Engine"]
        CAM["Waveshare IMX219 (160° FOV) Camera"]
    end

    subgraph Layer3["Tầng 3: Cloud & Realtime Data Sync Layer"]
        FB["Firebase Realtime Database (0ms Delay)"]
        MYSQL["MySQL XAMPP Database (25 Tables)"]
    end

    subgraph Layer4["Tầng 4: Hybrid Backend API Server"]
        EXPRESS["Node.js / Express API Server (Port 5000)"]
    end

    subgraph Layer5["Tầng 5: Cyber-Glassmorphic Frontend PWA"]
        NEXT["Next.js 14 / React PWA Dashboard"]
        HTML["Standalone Web PWA UI (index.html)"]
    end

    DHT11 -->|1-Wire| ESP32
    MQ135 -->|Analog| ESP32
    BH1750 -->|I2C| ESP32
    ESP32 -->|PWM| SERVO
    ESP32 -->|GPIO| LED5
    ESP32 -->|RGB| NEO
    
    CAM -->|CSI| JETSON
    JETSON -->|Infer| YOLO
    
    ESP32 -->|Wi-Fi / HTTPS| FB
    JETSON -->|MQTT / REST| EXPRESS
    EXPRESS -->|SQL| MYSQL
    FB <-->|Realtime Sync| NEXT
    EXPRESS <-->|REST APIs| NEXT
```

---

## 2. BẢNG ÁNH XẠ 60 CHỨC NĂNG VÀ 9 PHÂN HỆ VÀO MÃ NGUỒN

| STT | Phân Hệ Quản Trị Hệ Thống | Số Chức Năng | Tệp Mã Nguồn Đảm Nhận Chính |
|---|---|---|---|
| **1** | **Xác thực & Hồ sơ (Auth & Profile)** | 8 Chức năng | [`AuthProfileModal.jsx`](file:///D:/IOT_NDNAM/BTL_IOT/frontend/src/components/AuthProfileModal.jsx) |
| **2** | **Quản trị Admin & RBAC** | 6 Chức năng | [`UserManagement.jsx`](file:///D:/IOT_NDNAM/BTL_IOT/frontend/src/components/UserManagement.jsx) & [`01_schema_btl_iot.sql`](file:///D:/IOT_NDNAM/BTL_IOT/database/mysql_xampp/01_schema_btl_iot.sql) |
| **3** | **Quản lý Vườn & Mùa vụ (Gardens)** | 6 Chức năng | [`GardenManager.jsx`](file:///D:/IOT_NDNAM/BTL_IOT/frontend/src/components/GardenManager.jsx) |
| **4** | **Cấu hình Thiết bị Edge & OTA** | 8 Chức năng | [`DeviceProvisioning.jsx`](file:///D:/IOT_NDNAM/BTL_IOT/frontend/src/components/DeviceProvisioning.jsx) & [`main.cpp`](file:///D:/IOT_NDNAM/BTL_IOT/edge_node/esp32_s3_firmware/src/main.cpp) |
| **5** | **Giám sát Vi Khí Hậu & Kiosk** | 7 Chức năng | [`ClimateWidget.jsx`](file:///D:/IOT_NDNAM/BTL_IOT/frontend/src/components/ClimateWidget.jsx) & [`ClimateAnalytics.jsx`](file:///D:/IOT_NDNAM/BTL_IOT/frontend/src/components/ClimateAnalytics.jsx) |
| **6** | **Điều khiển & Rules Engine** | 6 Chức năng | [`ActuatorControl.jsx`](file:///D:/IOT_NDNAM/BTL_IOT/frontend/src/components/ActuatorControl.jsx) & [`AutomationEngine.jsx`](file:///D:/IOT_NDNAM/BTL_IOT/frontend/src/components/AutomationEngine.jsx) |
| **7** | **AI Vision YOLO & Feedback** | 6 Chức năng | [`AiDetectionGallery.jsx`](file:///D:/IOT_NDNAM/BTL_IOT/frontend/src/components/AiDetectionGallery.jsx) & [`inference.py`](file:///D:/IOT_NDNAM/BTL_IOT/edge_ai/src/inference.py) |
| **8** | **Trung tâm Cảnh báo & Acknowledge** | 5 Chức năng | [`NotificationCenter.jsx`](file:///D:/IOT_NDNAM/BTL_IOT/frontend/src/components/NotificationCenter.jsx) |
| **9** | **Database & Báo cáo VietGAP** | 8 Chức năng | [`VietgapExporter.jsx`](file:///D:/IOT_NDNAM/BTL_IOT/frontend/src/components/VietgapExporter.jsx) & [`server.js`](file:///D:/IOT_NDNAM/BTL_IOT/backend/src/server.js) |

---

## 3. CHỈ DẪN KHỞI CHẠY TỰ ĐỘNG (1-CLICK RUNNING GUIDE)

Để chạy toàn bộ hệ thống (MySQL XAMPP Database, Backend Server, Tester Tool và Edge AI Engine):

```powershell
python "D:\IOT_NDNAM\BTL_IOT\scripts\run_all_system.py"
```

Xem trực tiếp giao diện Web PWA 9 Phân Hệ:
👉 File Path: **[`D:\IOT_NDNAM\BTL_IOT\frontend\public\index.html`](file:///D:/IOT_NDNAM/BTL_IOT/frontend/public/index.html)**
