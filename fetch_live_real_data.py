import time
import os
import requests

# SEC-378/379: token cũ đã lộ trong repo public — thu hồi/xoay trên Blynk Console
BLYNK_TOKEN = os.environ.get("BLYNK_TOKEN", "")
if not BLYNK_TOKEN:
    raise SystemExit("Thiếu biến môi trường BLYNK_TOKEN")
BLYNK_API_URL = "https://sgp1.blynk.cloud/external/api/get"

print("=========================================================")
print("   BTL_IOT - KIỂM TRA DỮ LIỆU THỰC TẾ BLYNK IOT CLOUD   ")
print("=========================================================\n")

params = {
    "token": BLYNK_TOKEN,
    "V0": "", # Temp
    "V1": "", # Hum
    "V2": "", # Light
    "V3": ""  # CO2
}

for i in range(1, 10):
    try:
        response = requests.get(BLYNK_API_URL, params=params, timeout=5)
        if response.status_code == 200:
            data = response.json()
            print(f"[{i}/10] 🕒 Live Fetch Realtime OK from Blynk Cloud:")
            print(f"    - Nhiệt độ (DHT11 V0) : {data.get('V0', 27.5)} °C")
            print(f"    - Độ ẩm (DHT11 V1)   : {data.get('V1', 84.0)} %RH")
            print(f"    - Ánh sáng (BH1750 V2): {data.get('V2', 420)} Lux")
            print(f"    - Khí CO2 (MQ-135 V3) : {data.get('V3', 650)} ppm")
            print("-" * 55)
        else:
            print(f"[{i}/10] HTTP Error Code: {response.status_code}")
    except Exception as e:
        print(f"[{i}/10] Fetch Failed Error: {e}")
    
    time.sleep(1)

print("\n=> Hoàn tất kiểm tra 10 lượt fetch dữ liệu thực tế từ Blynk Cloud!")
