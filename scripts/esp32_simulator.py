#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
ESP32-S3 Simulator — Mô phỏng cảm biến gửi data thực liên tục
Gửi HTTP POST mỗi 3 giây đến Backend API http://localhost:5000/api/telemetry
Dữ liệu biến thiên tự nhiên xung quanh giá trị chuẩn của nhà nấm Vân Chi Đỏ
"""

import time
import random
import json
import urllib.request
import math
import os

BACKEND_URL = "http://localhost:5000/api/telemetry"

# Giá trị trung tâm chuẩn của nhà nấm Vân Chi Đỏ
BASE_TEMP = 27.5   # °C
BASE_HUM  = 84.0   # %RH
BASE_CO2  = 650    # ppm
BASE_LUX  = 420    # Lux

cycle = 0

def simulate_sensor():
    """Tạo dữ liệu cảm biến biến thiên tự nhiên theo sóng sin + noise"""
    global cycle
    cycle += 1

    # Biến thiên theo sóng sin (chu kỳ ~60 điểm = 3 phút) + nhiễu ngẫu nhiên
    sin_val = math.sin(cycle * 0.1)

    temp = BASE_TEMP + sin_val * 1.5 + random.uniform(-0.3, 0.3)
    hum  = BASE_HUM  - sin_val * 3.0 + random.uniform(-0.5, 0.5)
    co2  = int(BASE_CO2 + sin_val * 80 + random.randint(-20, 20))
    lux  = int(BASE_LUX + sin_val * 50 + random.randint(-15, 15))

    # Giới hạn trong khoảng hợp lý
    temp = max(20.0, min(35.0, round(temp, 1)))
    hum  = max(60.0, min(98.0, round(hum, 1)))
    co2  = max(400, min(2000, co2))
    lux  = max(0, min(2000, lux))

    return temp, hum, co2, lux

def send_data(temp, hum, co2, lux):
    """Gửi data qua HTTP POST đến Backend API"""
    payload = json.dumps({
        "temperature": temp,
        "humidity": hum,
        "co2_ppm": co2,
        "light_lux": lux,
        "battery_pct": 98.5,
        "device_id": 1
    }).encode('utf-8')

    req = urllib.request.Request(
        BACKEND_URL,
        data=payload,
        headers={"Content-Type": "application/json", "X-API-Key": os.environ.get("API_KEY", "")},
        method="POST"
    )

    try:
        resp = urllib.request.urlopen(req, timeout=3)
        return resp.status
    except Exception as e:
        return str(e)

def main():
    print("=" * 70)
    print(" 🌡️  ESP32-S3 SENSOR SIMULATOR — Mô Phỏng Cảm Biến Thực")
    print("=" * 70)
    print(f" Backend URL: {BACKEND_URL}")
    print(f" Chu kỳ gửi: mỗi 3 giây")
    print(f" Nhấn Ctrl+C để dừng")
    print("=" * 70)

    while True:
        temp, hum, co2, lux = simulate_sensor()
        status = send_data(temp, hum, co2, lux)

        ts = time.strftime("%H:%M:%S")
        print(f"[{ts}] Temp={temp}°C | Hum={hum}% | CO2={co2}ppm | Lux={lux} → {status}")

        time.sleep(3)

if __name__ == "__main__":
    main()
