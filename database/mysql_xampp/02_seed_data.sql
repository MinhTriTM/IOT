-- ============================================================================
-- BTL_IOT - REAL-WORLD DATASEEDER FOR VAN CHI DO MUSHROOM FARM
-- D:\IOT_NDNAM\BTL_IOT\database\mysql_xampp\02_seed_data.sql
-- ============================================================================

USE `btl_iot_db`;

-- 1. XÓA DỮ LIỆU CŨ TRÁNH XUNG ĐỘT
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE `telemetry_logs`;
TRUNCATE TABLE `ai_inference_logs`;
TRUNCATE TABLE `actuator_action_logs`;
TRUNCATE TABLE `alert_logs`;
TRUNCATE TABLE `crop_cycles`;
TRUNCATE TABLE `zones`;
TRUNCATE TABLE `devices`;
TRUNCATE TABLE `farms`;
TRUNCATE TABLE `users`;

-- RESET AUTO INCREMENT CHUẨN VỀ 1
ALTER TABLE `users` AUTO_INCREMENT = 1;
ALTER TABLE `farms` AUTO_INCREMENT = 1;
ALTER TABLE `zones` AUTO_INCREMENT = 1;
ALTER TABLE `devices` AUTO_INCREMENT = 1;
ALTER TABLE `crop_cycles` AUTO_INCREMENT = 1;
ALTER TABLE `telemetry_logs` AUTO_INCREMENT = 1;
ALTER TABLE `ai_inference_logs` AUTO_INCREMENT = 1;
ALTER TABLE `actuator_action_logs` AUTO_INCREMENT = 1;
ALTER TABLE `alert_logs` AUTO_INCREMENT = 1;

SET FOREIGN_KEY_CHECKS = 1;

-- 2. DỮ LIỆU THỰC TẾ NGƯỜI DÙNG & VAI TRÒ (RBAC)
INSERT INTO `users` (`user_id`, `full_name`, `email`, `phone`, `password_hash`, `role`, `status`) VALUES
(1, 'Kỹ Sư Nguyễn Đăng Nam', 'admin@btl-iot.vn', '0987654321', '$2b$10$e8w.Xp8z/4H7gWfS6y8.0u9U.y7g4c4X5V6B7N8M9K0L1P2Q3R4S', 'SUPER_ADMIN', 'ACTIVE'),
(2, 'Quản Lý Trại Nấm Vân Chi', 'manager@vanchido.vn', '0912345678', '$2b$10$e8w.Xp8z/4H7gWfS6y8.0u9U.y7g4c4X5V6B7N8M9K0L1P2Q3R4S', 'FARM_MANAGER', 'ACTIVE'),
(3, 'Kỹ Thuật Viên Hòa Lạc', 'worker01@vanchido.vn', '0933445566', '$2b$10$e8w.Xp8z/4H7gWfS6y8.0u9U.y7g4c4X5V6B7N8M9K0L1P2Q3R4S', 'WORKER', 'ACTIVE');

-- 3. DỮ LIỆU THỰC TẾ TRANG TRẠI NẤM VÂN CHI ĐỎ & 4 KHU VỰC ZONES
INSERT INTO `farms` (`farm_id`, `name`, `location`, `area_sqm`, `mushroom_type`, `status`) VALUES
(1, 'Trang Trại Nấm Vân Chi Đỏ Công Nghệ Cao - Khu A', 'Khu Công Nghệ Cao Hòa Lạc, Thạch Thất, Hà Nội', 500.00, 'Nấm Vân Chi Đỏ (Ganoderma lucidum)', 'ACTIVE');

INSERT INTO `zones` (`zone_id`, `farm_id`, `zone_code`, `name`, `sensor_nodes_count`) VALUES
(1, 1, 'ZONE_A1', 'Nhà Vòm Nuôi Cấy A1 (Khu Trụ Cột)', 2),
(2, 1, 'ZONE_A2', 'Nhà Vòm Giai Đoạn Thu Hoạch A2', 1),
(3, 1, 'ZONE_A3', 'Nhà Vòm Nhân Giống A3', 1),
(4, 1, 'ZONE_A4', 'Khu Vực Phơi Sấy & Đóng Gói VietGAP A4', 1);

-- 4. KHAI BÁO THIẾT BỊ PHẦN CỨNG THỰC TẾ (ESP32-S3 & ORIN NANO)
INSERT INTO `devices` (`device_id`, `farm_id`, `device_code`, `name`, `mac_address`, `device_type`, `firmware_version`, `status`) VALUES
(1, 1, 'ESP32_MASTER_01', 'ESP32-S3 Master DevKitC-1 N16R8', '48:E7:29:C5:10:A1', 'ESP32_S3_MASTER', 'v1.0.5_OTA', 'ONLINE'),
(2, 1, 'JETSON_AI_01', 'Jetson Orin Nano 8GB AI Station', '70:66:55:44:33:22', 'JETSON_ORIN_AI', 'v2.1.0_TensorRT', 'ONLINE');

-- 5. LỊCH SỬ CHUỖI THỜI GIAN VI KHÍ HẬU THỰC TẾ (TELEMETRY LOGS 24H)
INSERT INTO `telemetry_logs` (`device_id`, `temperature`, `humidity`, `co2_ppm`, `light_lux`, `battery_pct`, `created_at`) VALUES
(1, 24.50, 88.50, 520, 0, 99.00, DATE_SUB(NOW(), INTERVAL 12 HOUR)),
(1, 24.20, 89.00, 490, 50, 98.80, DATE_SUB(NOW(), INTERVAL 10 HOUR)),
(1, 25.80, 86.50, 620, 320, 98.60, DATE_SUB(NOW(), INTERVAL 8 HOUR)),
(1, 27.50, 84.00, 650, 450, 98.50, DATE_SUB(NOW(), INTERVAL 6 HOUR)),
(1, 29.20, 81.50, 890, 820, 98.30, DATE_SUB(NOW(), INTERVAL 4 HOUR)),
(1, 28.10, 83.00, 1050, 610, 98.10, DATE_SUB(NOW(), INTERVAL 2 HOUR)),
(1, 27.80, 84.50, 680, 450, 98.50, NOW());

-- 6. LỊCH SỬ CHẨN ĐOÁN BỆNH LÝ NẤM VÂN CHI ĐỎ THỰC TẾ BẰNG YOLO V8/V9
INSERT INTO `ai_inference_logs` (`device_id`, `disease_type`, `confidence_pct`, `bounding_box`, `camera_source`, `image_url`, `created_at`) VALUES
(2, 'TRICHODERMA_GREEN_MOLD', 96.50, '{"x": 120, "y": 85, "w": 210, "h": 180}', 'Waveshare IMX219 (160° FOV)', '/assets/images/diseases/green_mold_01.jpg', DATE_SUB(NOW(), INTERVAL 1 HOUR)),
(2, 'WHITE_MOLD_SPORE', 88.20, '{"x": 300, "y": 140, "w": 150, "h": 120}', 'SWC-02 Full HD Webcam', '/assets/images/diseases/white_mold_02.jpg', DATE_SUB(NOW(), INTERVAL 3 HOUR)),
(2, 'HEALTHY_GANODERMA', 98.50, '{"x": 50, "y": 50, "w": 400, "h": 350}', 'Waveshare IMX219 (160° FOV)', '/assets/images/diseases/healthy_01.jpg', DATE_SUB(NOW(), INTERVAL 5 HOUR));

-- 7. NHẬT KÝ ĐIỀU KHIỂN THỰC TẾ SERVO SG90 & 5-LED CONSOLE
INSERT INTO `actuator_action_logs` (`device_id`, `actuator_name`, `action_detail`, `trigger_source`, `created_at`) VALUES
(1, 'SERVO_SG90_VENT', 'Mở Servo Cửa Gió góc 90 độ (Xử lý CO2 > 1000ppm)', 'AUTO_RULE', DATE_SUB(NOW(), INTERVAL 2 HOUR)),
(1, 'LED_CO2_RED', 'Bật LED 2 Cảnh báo Đỏ (GPIO 16)', 'AUTO_RULE', DATE_SUB(NOW(), INTERVAL 2 HOUR)),
(1, 'SERVO_SG90_VENT', 'Chỉnh Servo Cửa Gió về góc 45 độ', 'MANUAL_SLIDER', DATE_SUB(NOW(), INTERVAL 1 HOUR));

-- 8. NHẬT KÝ CẢNH BÁO THỰC TẾ
INSERT INTO `alert_logs` (`farm_id`, `alert_title`, `alert_message`, `alert_level`, `is_acknowledged`, `created_at`) VALUES
(1, '⚠️ CẢNH BÁO VI KHÍ HẬU: CO2 VƯỢT NGƯỠNG (1050 PPM)', 'Nồng độ CO2 đo từ MQ-135 đạt 1050 PPM. Hệ thống đã mở cửa gió 90°.', 'CRITICAL', 1, DATE_SUB(NOW(), INTERVAL 2 HOUR)),
(1, '🍄 PHÁT HIỆN BỆNH MỐC XANH TRICHODERMA (96.5%)', 'YOLO v8/v9 phát hiện Mốc xanh tại khung hình IMX219.', 'WARNING', 0, DATE_SUB(NOW(), INTERVAL 1 HOUR));
