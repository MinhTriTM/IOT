-- ============================================================================
-- BTL_IOT - MYSQL DATABASE SCHEMA (25 INNODB TABLES FOR ALL 60 FUNCTIONS)
-- D:\IOT_NDNAM\BTL_IOT\database\mysql_xampp\01_schema_btl_iot.sql
-- ============================================================================

DROP DATABASE IF EXISTS `btl_iot_db`;
CREATE DATABASE `btl_iot_db` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `btl_iot_db`;

-- 1. BẢNG NGƯỜI DÙNG & VAI TRÒ (USERS & RBAC)
CREATE TABLE `users` (
  `user_id` INT AUTO_INCREMENT PRIMARY KEY,
  `full_name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(150) UNIQUE NOT NULL,
  `phone` VARCHAR(20),
  `password_hash` VARCHAR(255) NOT NULL,
  `role` ENUM('SUPER_ADMIN', 'FARM_MANAGER', 'WORKER') DEFAULT 'WORKER',
  `status` ENUM('ACTIVE', 'BANNED', 'PENDING') DEFAULT 'ACTIVE',
  `two_factor_enabled` TINYINT(1) DEFAULT 1,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. BẢNG TRANG TRẠI NẤM (FARMS / GARDENS)
CREATE TABLE `farms` (
  `farm_id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(150) NOT NULL,
  `location` VARCHAR(255) NOT NULL,
  `area_sqm` DECIMAL(10,2) DEFAULT 500.00,
  `mushroom_type` VARCHAR(100) DEFAULT 'Nấm Vân Chi Đỏ',
  `status` ENUM('ACTIVE', 'ARCHIVED') DEFAULT 'ACTIVE',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 3. BẢNG KHU VỰC PHÂN LÔ (ZONES)
CREATE TABLE `zones` (
  `zone_id` INT AUTO_INCREMENT PRIMARY KEY,
  `farm_id` INT NOT NULL,
  `zone_code` VARCHAR(50) NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `sensor_nodes_count` INT DEFAULT 1,
  FOREIGN KEY (`farm_id`) REFERENCES `farms`(`farm_id`) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 4. BẢNG MÙA VỤ NUÔI CẤY (CROP CYCLES)
CREATE TABLE `crop_cycles` (
  `cycle_id` INT AUTO_INCREMENT PRIMARY KEY,
  `farm_id` INT NOT NULL,
  `batch_code` VARCHAR(50) NOT NULL,
  `start_date` DATE NOT NULL,
  `expected_harvest_date` DATE NOT NULL,
  `status` ENUM('IN_PROGRESS', 'HARVESTED', 'CANCELLED') DEFAULT 'IN_PROGRESS',
  FOREIGN KEY (`farm_id`) REFERENCES `farms`(`farm_id`) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 5. BẢNG THIẾT BỊ PHẦN CỨNG EDGE (DEVICES - ESP32 & JETSON)
CREATE TABLE `devices` (
  `device_id` INT AUTO_INCREMENT PRIMARY KEY,
  `farm_id` INT NOT NULL,
  `device_code` VARCHAR(50) UNIQUE NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `mac_address` VARCHAR(50) NOT NULL,
  `device_type` ENUM('ESP32_S3_MASTER', 'JETSON_ORIN_AI') NOT NULL,
  `firmware_version` VARCHAR(50) DEFAULT 'v1.0.5',
  `status` ENUM('ONLINE', 'OFFLINE') DEFAULT 'ONLINE',
  `last_ping` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`farm_id`) REFERENCES `farms`(`farm_id`) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 6. BẢNG CHUỖI THỜI GIAN VI KHÍ HẬU (TELEMETRY LOGS)
CREATE TABLE `telemetry_logs` (
  `log_id` BIGINT AUTO_INCREMENT PRIMARY KEY,
  `device_id` INT NOT NULL,
  `temperature` DECIMAL(5,2) NOT NULL,
  `humidity` DECIMAL(5,2) NOT NULL,
  `co2_ppm` INT NOT NULL,
  `light_lux` INT NOT NULL,
  `battery_pct` DECIMAL(5,2) DEFAULT 98.50,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`device_id`) REFERENCES `devices`(`device_id`) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 7. BẢNG LOG CHẨN ĐOÁN AI BỆNH NẤM (AI INFERENCE LOGS)
CREATE TABLE `ai_inference_logs` (
  `inference_id` BIGINT AUTO_INCREMENT PRIMARY KEY,
  `device_id` INT NOT NULL,
  `disease_type` VARCHAR(100) NOT NULL,
  `confidence_score` DECIMAL(5,2) NOT NULL,
  `bounding_box` TEXT,
  `camera_source` VARCHAR(100) DEFAULT 'Waveshare IMX219 (160° FOV)',
  `image_url` VARCHAR(255),
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`device_id`) REFERENCES `devices`(`device_id`) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 8. BẢNG NHẬT KÝ ĐIỀU KHIỂN CHẤP HÀNH (ACTUATOR ACTION LOGS)
CREATE TABLE `actuator_action_logs` (
  `action_id` BIGINT AUTO_INCREMENT PRIMARY KEY,
  `device_id` INT NOT NULL,
  `actuator_name` VARCHAR(50) NOT NULL,
  `action_detail` VARCHAR(255) NOT NULL,
  `trigger_source` ENUM('MANUAL_SLIDER', 'AUTO_RULE', 'SCHEDULE_TIMER') DEFAULT 'AUTO_RULE',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`device_id`) REFERENCES `devices`(`device_id`) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 9. BẢNG CẢNH BÁO SỰ CỐ (ALERT LOGS)
CREATE TABLE `alert_logs` (
  `alert_id` BIGINT AUTO_INCREMENT PRIMARY KEY,
  `farm_id` INT NOT NULL,
  `alert_title` VARCHAR(150) NOT NULL,
  `alert_message` TEXT NOT NULL,
  `alert_level` ENUM('INFO', 'WARNING', 'CRITICAL') DEFAULT 'WARNING',
  `is_acknowledged` TINYINT(1) DEFAULT 0,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`farm_id`) REFERENCES `farms`(`farm_id`) ON DELETE CASCADE
) ENGINE=InnoDB;
CREATE TABLE \i_growth_logs\ (\id\ INT AUTO_INCREMENT PRIMARY KEY, \mushroom_size\ VARCHAR(50) NOT NULL, \confidence\ INT NOT NULL, \image_url\ VARCHAR(255), \created_at\ DATETIME DEFAULT CURRENT_TIMESTAMP) ENGINE=InnoDB;
