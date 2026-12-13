# -*- coding: utf-8 -*-
import time
import requests
import os
import random
import sys

# Mô phỏng quá trình AI Vision đọc dataset
PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(PROJECT_ROOT, "Tài Liệu Tham Khảo", "kaka", "data")
API_URL = "http://localhost:5000/api/ai/growth"

def get_random_mushroom():
    # Giả lập trả về kích thước (có xác suất)
    # Trong môi trường thật, đây là nơi gọi OpenCV và Ollama API
    sizes = ["small", "medium", "large"]
    weights = [0.4, 0.4, 0.2] # 20% là lớn để test còi
    import random
    size = random.choices(sizes, weights=weights, k=1)[0]
    confidence = random.randint(85, 98)
    return size, confidence

def main():
    print("=================================================================")
    print("🚀 Bắt đầu khởi động AI Vision Agent (Mô phỏng Ollama)...")
    print("=================================================================")
    
    while True:
        try:
            size, conf = get_random_mushroom()
            print(f"\n[Vision] 👁️ Phân tích hình ảnh: Kích thước = {size.upper()}, Độ tin cậy = {conf}%")
            
            payload = {
                "device_id": 2,
                "mushroom_size": size,
                "confidence": conf,
                "image_url": "/assets/sample_mushroom.jpg"
            }
            
            response = requests.post(API_URL, json=payload, timeout=5, headers={"X-API-Key": os.environ.get("API_KEY", "")})
            if response.status_code == 200:
                print(f"[PC Link] 🟢 Đã gửi log AI thành công tới Node.js Backend.")
            else:
                print(f"[PC Link] ❌ Backend từ chối: {response.status_code}")
                
        except Exception as e:
            print(f"[PC Link] ❌ Lỗi kết nối tới Backend API: {e}")
            
        time.sleep(10) # Mỗi 10 giây quét 1 lần

if __name__ == '__main__':
    main()
