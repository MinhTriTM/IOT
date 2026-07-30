-- ==============================================================================
-- HE THONG GIAM SAT VI KHI HAU & PHAT HIEN BENH NAM VAN CHI DO BANG AI DEEP LEARNING
-- CO SO DU LIEU MYSQL (XAMPP SERVER) - DDL SCHEMA & INITIAL DATA
-- Tac gia: Expert Full-stack IoT Developer
-- ==============================================================================

CREATE DATABASE IF NOT EXISTS `btl_iot_db` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `btl_iot_db`;

-- ------------------------------------------------------------------------------
-- 1. BANG NGUOI DUNG (Users Table)
-- Quan ly danh sach tai khoan Admin, Ky su IoT va Nông dan quan ly trai nam
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `system_alerts`;
DROP TABLE IF EXISTS `ai_detection_logs`;
DROP TABLE IF EXISTS `actuator_logs`;
DROP TABLE IF EXISTS `telemetry_logs`;
DROP TABLE IF EXISTS `devices`;
DROP TABLE IF EXISTS `gardens`;
DROP TABLE IF EXISTS `users`;

CREATE TABLE `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY COMMENT 'ID nguoi dung',
  `username` VARCHAR(50) NOT NULL UNIQUE COMMENT 'Ten dang nhap duy nhat',
  `email` VARCHAR(100) NOT NULL UNIQUE COMMENT 'Email lien he/Thong bao',
  `password_hash` VARCHAR(255) NOT NULL COMMENT 'Mat khau ma hoa Bcrypt',
  `full_name` VARCHAR(100) NOT NULL COMMENT 'Ho va ten nguoi dung',
  `role` ENUM('ADMIN', 'ENGINEER', 'FARMER') DEFAULT 'FARMER' COMMENT 'Phan quyen nguoi dung',
  `phone_number` VARCHAR(20) DEFAULT NULL COMMENT 'So dien thoại nhan SMS/Zalo canh bao',
  `status` ENUM('ACTIVE', 'INACTIVE', 'SUSPENDED') DEFAULT 'ACTIVE' COMMENT 'Trang thai tai khoan',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'Thoi gian tao tai khoan',
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Thoi gian cap nhat'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Bang Quản lý Tai Khoan Nguoi Dung';

-- ------------------------------------------------------------------------------
-- 2. BANG TRAI NAM / NHA VUON (Gardens Table)
-- Quan ly danh sach cac khu vuc trong nam Van Chi Do
-- ------------------------------------------------------------------------------
CREATE TABLE `gardens` (
  `id` INT AUTO_INCREMENT PRIMARY KEY COMMENT 'ID Nha Vuon',
  `name` VARCHAR(100) NOT NULL COMMENT 'Ten khu vuc/Nha trong nam',
  `location` VARCHAR(255) DEFAULT NULL COMMENT 'Dia chi/Vị tri dia ly',
  `area_sqm` FLOAT DEFAULT 0 COMMENT 'Dien tich nha nam (m2)',
  `latitude` DECIMAL(10, 8) DEFAULT NULL COMMENT 'Vi do GPS phục vụ PWA Map',
  `longitude` DECIMAL(11, 8) DEFAULT NULL COMMENT 'Kinh do GPS phục vụ PWA Map',
  `description` TEXT DEFAULT NULL COMMENT 'Mo ta chi tiet điều kien môi truong',
  `owner_id` INT DEFAULT NULL COMMENT 'ID Chu trai nam (FK users)',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`owner_id`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Bang Quan ly Danh Sach Trai Nam';

-- ------------------------------------------------------------------------------
-- 3. BANG THIET BI IOT (Devices Table)
-- Quan ly ESP32-S3 Master, ESP8266 Backup va Trạm AI Jetson Orin Nano
-- ------------------------------------------------------------------------------
CREATE TABLE `devices` (
  `id` INT AUTO_INCREMENT PRIMARY KEY COMMENT 'ID Thiet bi',
  `device_code` VARCHAR(50) NOT NULL UNIQUE COMMENT 'Ma dinh danh thiet bi (VD: ESP32_S3_01, JETSON_NANO_01)',
  `device_name` VARCHAR(100) NOT NULL COMMENT 'Ten hien thi thiet bi',
  `garden_id` INT NOT NULL COMMENT 'Thuoc ve Trai nam nao (FK gardens)',
  `device_type` ENUM('ESP32_MASTER', 'ESP8266_BACKUP', 'JETSON_ORIN_AI') NOT NULL COMMENT 'Loai thiet bi phần cứng',
  `ip_address` VARCHAR(45) DEFAULT NULL COMMENT 'Dia chi IP noi bo trong mang Wi-Fi',
  `mac_address` VARCHAR(17) DEFAULT NULL COMMENT 'Dia chi MAC phần cứng',
  `status` ENUM('ONLINE', 'OFFLINE', 'MAINTENANCE') DEFAULT 'OFFLINE' COMMENT 'Trang thai ket noi real-time',
  `last_ping` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Lần cuoi phat tin hieu',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`garden_id`) REFERENCES `gardens`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Bang Quan ly Cac Node Thiet Bi IoT & AI Edge';

-- ------------------------------------------------------------------------------
-- 4. BANG LICH SU VI KHI HAU (Telemetry Logs Table)
-- Luu vet cac chi so vi khi hau dinh ky tu ESP32 (DHT11/DHT22, MQ-135, BH1750)
-- ------------------------------------------------------------------------------
CREATE TABLE `telemetry_logs` (
  `id` BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT 'ID Log vi khi hau',
  `device_id` INT NOT NULL COMMENT 'Thiet bi do (FK devices)',
  `temperature_c` FLOAT NOT NULL COMMENT 'Nhiet do (°C) tu DHT11/22',
  `humidity_percent` FLOAT NOT NULL COMMENT 'Do am (%RH) tu DHT11/22',
  `co2_ppm` FLOAT NOT NULL COMMENT 'Nong do CO2 (PPM) tu MQ-135',
  `light_lux` FLOAT NOT NULL COMMENT 'Cuong do anh sang (Lux) tu BH1750',
  `status_flag` ENUM('NORMAL', 'WARNING', 'DANGER') DEFAULT 'NORMAL' COMMENT 'Dánh gia an toan môi truong',
  `recorded_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'Thoi gian ghi nhan dữ lieu',
  FOREIGN KEY (`device_id`) REFERENCES `devices`(`id`) ON DELETE CASCADE,
  INDEX `idx_device_time` (`device_id`, `recorded_at`),
  INDEX `idx_recorded_at` (`recorded_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Bang Luu Vet Chi So Vi Khi Hau Lịch Su';

-- ------------------------------------------------------------------------------
-- 5. BANG LICH SU DIEU KHIEN CHAP HANH (Actuator Logs Table)
-- Luu vet hoat dong dieu khien Servo SG90 (0-180 deg) va Bang 5 LED Console
-- ------------------------------------------------------------------------------
CREATE TABLE `actuator_logs` (
  `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
  `device_id` INT NOT NULL COMMENT 'Thiet bi dieu khien (FK devices)',
  `actuator_name` ENUM('SERVO_VENT', 'LED_HUMIDITY', 'LED_CO2', 'LED_LIGHT', 'LED_TEMP', 'LED_SAFE') NOT NULL COMMENT 'Ten thiet bi chap hanh',
  `state_value` VARCHAR(50) NOT NULL COMMENT 'Gia tri trang thai (VD: OPEN_90_DEG, ON, OFF, 0_DEG)',
  `trigger_mode` ENUM('AUTO', 'MANUAL') DEFAULT 'AUTO' COMMENT 'Che do kiem soat: Tu dong bang AI/Threshold hoac Thu cong qua PWA',
  `triggered_by` INT DEFAULT NULL COMMENT 'Nguoi thuc hien lenh neu che do MANUAL (FK users)',
  `timestamp` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`device_id`) REFERENCES `devices`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`triggered_by`) REFERENCES `users`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Bang Nhat Ky Điều Khien Cửa Gió & LED Chap Hanh';

-- ------------------------------------------------------------------------------
-- 6. BANG NHAT KY PHAT HIEN BENH NAM AI (AI Detection Logs Table)
-- Luu tru ket qua suy luan tu Jetson Orin Nano (YOLO v8/v9 Model Inference)
-- ------------------------------------------------------------------------------
CREATE TABLE `ai_detection_logs` (
  `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
  `device_id` INT NOT NULL COMMENT 'Tram Jetson Orin Nano (FK devices)',
  `image_path` VARCHAR(500) NOT NULL COMMENT 'Duong dan den anh crop phat hien benh (/img/detected_anomalies/...)',
  `disease_type` ENUM('RED_GANODERMA_HEALTHY', 'GREEN_MOLD_TRICHODERMA', 'WHITE_MOLD_NEUROSPORA', 'FRUIT_BODY_ROTTEN') NOT NULL COMMENT 'Loai nam/benh phat hien',
  `confidence_score` FLOAT NOT NULL COMMENT 'Do tin cay cua mo hinh YOLO (0.0 - 1.0)',
  `bounding_box_json` TEXT DEFAULT NULL COMMENT 'Toa do Khung dinh vi Bounding Box JSON [x, y, w, h]',
  `alert_level` ENUM('SAFE', 'LOW', 'MEDIUM', 'HIGH') DEFAULT 'SAFE' COMMENT 'Muc do nguy hiem cua benh nấm',
  `detected_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`device_id`) REFERENCES `devices`(`id`) ON DELETE CASCADE,
  INDEX `idx_disease_type` (`disease_type`),
  INDEX `idx_detected_at` (`detected_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Bang Luu Tru Ket Qua AI Nhan Dien Benh Nam Edge';

-- ------------------------------------------------------------------------------
-- 7. BANG CANH BAO HE THONG (System Alerts Table)
-- Luu tru cac su co vuot nguong vi khi hau hoac phat hien o dich benh nấm
-- ------------------------------------------------------------------------------
CREATE TABLE `system_alerts` (
  `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
  `garden_id` INT NOT NULL,
  `device_id` INT DEFAULT NULL,
  `alert_type` ENUM('TEMP_HIGH', 'HUMIDITY_LOW', 'CO2_DANGER', 'LIGHT_LOW', 'AI_DISEASE_DETECTED', 'DEVICE_OFFLINE') NOT NULL,
  `message` TEXT NOT NULL COMMENT 'Noi dung chi tiet canh bao',
  `is_resolved` BOOLEAN DEFAULT FALSE COMMENT 'Da duoc nong dan xu ly chua',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `resolved_at` TIMESTAMP NULL DEFAULT NULL,
  FOREIGN KEY (`garden_id`) REFERENCES `gardens`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`device_id`) REFERENCES `devices`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Bang Nhat Ky Canh Bao Nguy Hiem Va Vuot Nguong';


-- ==============================================================================
-- CHEN DU LIEU MAU KHOI TAO (MOCK DATA FOR TESTING)
-- ==============================================================================

-- 1. Chen Nguoi dung
INSERT INTO `users` (`id`, `username`, `email`, `password_hash`, `full_name`, `role`, `phone_number`) VALUES
(1, 'admin_nam', 'admin@btliot.vn', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQOEg6L7n8l9d2P5W8z6.', 'Nguyễn Đăng Nam (Lead Engineer)', 'ADMIN', '0987654321'),
(2, 'farmer_hoang', 'hoang@trainam.vn', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQOEg6L7n8l9d2P5W8z6.', 'Trần Văn Hoàng (Chủ Trại Nấm)', 'FARMER', '0912345678');

-- 2. Chen Trai nam
INSERT INTO `gardens` (`id`, `name`, `location`, `area_sqm`, `latitude`, `longitude`, `description`, `owner_id`) VALUES
(1, 'Trại Nấm Vân Chi Đỏ - Thử Nghiệm 01', 'Khu Nông Nghiệp Công Nghệ Cao, Hà Nội', 150.5, 21.02851100, 105.80481700, 'Nhà lưới khép kín kiểm soát vi khí hậu tự động', 2);

-- 3. Chen Thiet bi
INSERT INTO `devices` (`id`, `device_code`, `device_name`, `garden_id`, `device_type`, `ip_address`, `mac_address`, `status`) VALUES
(1, 'ESP32_S3_MASTER_01', 'ESP32-S3 Master Vi Khí Hậu', 1, 'ESP32_MASTER', '192.168.1.105', 'C4:DE:E2:12:34:56', 'ONLINE'),
(2, 'JETSON_ORIN_AI_01', 'Jetson Orin Nano Edge AI Camera', 1, 'JETSON_ORIN_AI', '192.168.1.120', '48:B0:2D:78:90:AB', 'ONLINE'),
(3, 'ESP8266_BACKUP_01', 'ESP8266 Backup Node MCU', 1, 'ESP8266_BACKUP', '192.168.1.106', 'AC:67:B2:11:22:33', 'OFFLINE');

-- 4. Chen Telemetry mau
INSERT INTO `telemetry_logs` (`device_id`, `temperature_c`, `humidity_percent`, `co2_ppm`, `light_lux`, `status_flag`) VALUES
(1, 28.5, 85.0, 650.0, 450.0, 'NORMAL'),
(1, 29.2, 82.5, 780.0, 480.0, 'NORMAL'),
(1, 31.8, 76.0, 1150.0, 320.0, 'WARNING');

-- 5. Chen Log phat hien benh nhat mau
INSERT INTO `ai_detection_logs` (`device_id`, `image_path`, `disease_type`, `confidence_score`, `bounding_box_json`, `alert_level`) VALUES
(2, '/img/detected_anomalies/mold_sample_01.jpg', 'GREEN_MOLD_TRICHODERMA', 0.945, '{"x": 120, "y": 85, "w": 210, "h": 190}', 'HIGH'),
(2, '/img/detected_anomalies/healthy_sample_02.jpg', 'RED_GANODERMA_HEALTHY', 0.982, '{"x": 45, "y": 60, "w": 300, "h": 280}', 'SAFE');
