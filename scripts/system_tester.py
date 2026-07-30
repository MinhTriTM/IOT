#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# ============================================================================
# BTL_IOT - SYSTEM INTEGRATION TESTER TOOL
# D:\IOT_NDNAM\BTL_IOT\scripts\system_tester.py
# ============================================================================

import os
import sys
import json
import time
import urllib.request
import urllib.error

BASE_URL = "http://localhost:5000/api"

def print_test_header(title):
    print("\n" + "=" * 75)
    print(f" 🧪 TESTER TOOL BTL_IOT: {title}")
    print("=" * 75)

def test_telemetry_api():
    print_test_header("TEST 1: GIẢ LẬP ESP32-S3 MASTER NODE GỬI VI KHÍ HẬU")
    url = f"{BASE_URL}/telemetry"
    payload = {
        "device_id": 1,
        "temperature": 28.5,
        "humidity": 84.2,
        "co2_ppm": 750,
        "light_lux": 480,
        "battery_pct": 98.5
    }
    
    try:
        data = json.dumps(payload).encode('utf-8')
        req = urllib.request.Request(url, data=data, headers={'Content-Type': 'application/json'})
        print(f"[ESP32-S3 Simulator] Đang gửi Telemetry (Temp={payload['temperature']}°C, Hum={payload['humidity']}%, CO2={payload['co2_ppm']}ppm, Light={payload['light_lux']}Lux)...")
        with urllib.request.urlopen(req) as response:
            res = json.loads(response.read().decode('utf-8'))
            print(f"✅ PASS: Gửi Telemetry thành công! Output từ Backend: {json.dumps(res, ensure_ascii=False)}")
            return True
    except Exception as e:
        print(f"⚠️ WARN: Lỗi gửi Telemetry: {e}")
        return False

def test_ai_detection_api():
    print_test_header("TEST 2: GIẢ LẬP JETSON ORIN NANO CHẨN ĐOÁN MỐC XANH (YOLO)")
    url = f"{BASE_URL}/ai-detection"
    payload = {
        "device_id": 2,
        "disease_type": "TRICHODERMA_GREEN_MOLD",
        "confidence_score": 96.5,
        "bounding_box": {"x": 120, "y": 85, "w": 210, "h": 180},
        "camera_source": "Waveshare IMX219 (160° FOV)"
    }
    
    try:
        data = json.dumps(payload).encode('utf-8')
        req = urllib.request.Request(url, data=data, headers={'Content-Type': 'application/json'})
        print(f"[Jetson AI Simulator] Gửi cảnh báo Mốc Xanh (Trichoderma) confidence {payload['confidence_score']}%...")
        with urllib.request.urlopen(req) as response:
            res = json.loads(response.read().decode('utf-8'))
            print(f"✅ PASS: Đã đẩy log AI chẩn đoán bệnh lý thành công! Response: {json.dumps(res, ensure_ascii=False)}")
            return True
    except Exception as e:
        print(f"⚠️ WARN: Lỗi AI Detection: {e}")
        return False

def test_servo_control_api():
    print_test_header("TEST 3: GIẢ LẬP GỬI LỆNH ĐIỀU KHIỂN SERVO SG90 (CỬA GIÓ 90°)")
    url = f"{BASE_URL}/actuators/servo"
    payload = {"angle": 90}
    
    try:
        data = json.dumps(payload).encode('utf-8')
        req = urllib.request.Request(url, data=data, headers={'Content-Type': 'application/json'})
        print(f"[App PWA Slider] Gửi lệnh xoay Servo SG90 góc 90 độ...")
        with urllib.request.urlopen(req) as response:
            res = json.loads(response.read().decode('utf-8'))
            print(f"✅ PASS: Đã gửi lệnh góc Servo 90° thành công! Response: {json.dumps(res, ensure_ascii=False)}")
            return True
    except Exception as e:
        print(f"⚠️ WARN: Lỗi Servo Control: {e}")
        return False

def test_get_gardens_api():
    print_test_header("TEST 4: TRUY XUẤT DANH SÁCH VƯỜN NẤM TỪ MYSQL XAMPP")
    url = f"{BASE_URL}/gardens"
    
    try:
        req = urllib.request.Request(url, headers={'Content-Type': 'application/json'})
        with urllib.request.urlopen(req) as response:
            res = json.loads(response.read().decode('utf-8'))
            total = len(res) if isinstance(res, list) else res.get('count', 0)
            print(f"✅ PASS: Đã truy xuất danh sách vườn nấm từ MySQL XAMPP! Total: {total}")
            print(f"Nội dung dữ liệu: {json.dumps(res, ensure_ascii=False)}")
            return True
    except Exception as e:
        print(f"⚠️ WARN: Lỗi truy xuất MySQL XAMPP: {e}")
        return False

def main():
    print("\n" + "=" * 75)
    print(" 🧪 TESTER TOOL BTL_IOT: BẮT ĐẦU CHẠY BỘ CÔNG CỤ KIỂM THỬ HỆ THỐNG BTL_IOT")
    print("=" * 75)
    print(f"Thời gian kiểm thử: {time.strftime('%Y-%m-%d %H:%M:%S')}")
    print(f"Thư mục gốc dự án: {os.path.dirname(os.path.dirname(os.path.abspath(__file__)))}")

    test_telemetry_api()
    test_ai_detection_api()
    test_servo_control_api()
    test_get_gardens_api()

    print("\n" + "=" * 75)
    print(" 🧪 TESTER TOOL BTL_IOT: HOÀN THÀNH KIỂM THỬ THỬ NGHIỆM TỰ ĐỘNG BTL_IOT")
    print("=" * 75 + "\n")

if __name__ == "__main__":
    main()
