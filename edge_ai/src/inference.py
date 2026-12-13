#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# ============================================================================
# BTL_IOT - EDGE AI INFERENCE ENGINE (JETSON ORIN NANO 8GB)
# Trạm Xử Lý Đồ Họa Biên Chẩn Đoán Bệnh Nấm Vân Chi Đỏ Bằng YOLO v8/v9
# Camera Input: Waveshare IMX219 (160° FOV) / SWC-02 Full HD Camera
# ============================================================================

import os
import sys
import time
import json
import requests
import cv2
import numpy as np

# Thử nghiệm import Ultralytics YOLO v8/v9
try:
    from ultralytics import YOLO
    HAS_YOLO = True
except ImportError:
    HAS_YOLO = False
    print("[Edge AI Warning] Thư viện ultralytics chưa được cài đặt. Chạy mode mô phỏng Suy Luận AI Benchmark.")

# CẤU HÌNH ĐƯỜNG DẪN HỆ THỐNG
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_PATH = os.path.join(BASE_DIR, "models", "yolov8_van_chi_do_best.pt")
OUTPUT_IMG_DIR = os.path.join(os.path.dirname(BASE_DIR), "img", "detected_anomalies")

BACKEND_API_URL = "http://localhost:5000/api/ai-detection"
FIREBASE_ALERT_URL = "https://btl-iot-van-chi-do-default-rtdb.firebaseio.com/ai_alerts/garden_1.json"

os.makedirs(OUTPUT_IMG_DIR, exist_ok=True)

# DANH SÁCH NHÃN BỆNH LÝ NẤM VÂN CHI ĐỎ
CLASS_NAMES = {
    0: "HEALTHY",        # Tai nấm khỏe mạnh
    1: "GREEN_MOLD",     # Bệnh Mốc Xanh (Trichoderma)
    2: "WHITE_MOLD",     # Bệnh Mốc Trắng
    3: "DEFORMED"        # Tai nấm biến dạng / dị dạng
}

class EdgeAiInferenceEngine:
    def __init__(self, model_path=MODEL_PATH):
        self.model_path = model_path
        self.model = None
        
        print(f"[Edge AI Jetson Orin] Đang khởi tạo mô hình suy luận từ: {self.model_path}")
        if HAS_YOLO and os.path.exists(self.model_path):
            try:
                self.model = YOLO(self.model_path)
                print("[Edge AI Jetson Orin] Khởi tạo mô hình YOLO thành công trên GPU TensorRT!")
            except Exception as e:
                print(f"[Edge AI Error] Lỗi load trọng số mô hình YOLO: {e}")
                self.model = None

    def capture_and_detect(self, frame=None):
        """
        Thực hiện suy luận AI trên 1 khung hình Camera
        """
        if frame is None:
            # Tạo khung hình mô phỏng test nếu không có Camera thực tế
            frame = np.zeros((480, 640, 3), dtype=np.uint8)
            cv2.putText(frame, "Waveshare IMX219 (160 FOV) Test Stream", (50, 240),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 242, 254), 2)

        detections = []
        annotated_frame = frame.copy()

        if self.model is not None:
            # Chạy suy luận trực tiếp bằng YOLO v8/v9
            results = self.model(frame, conf=0.5)
            for r in results:
                for box in r.boxes:
                    cls_id = int(box.cls[0])
                    conf = float(box.conf[0])
                    xyxy = box.xyxy[0].cpu().numpy().astype(int)

                    disease_type = CLASS_NAMES.get(cls_id, "UNKNOWN")
                    detections.append({
                        "disease_type": disease_type,
                        "confidence": conf,
                        "bbox": xyxy.tolist()
                    })

                    # Vẽ Bounding Box Cyberpunk
                    color = (0, 0, 255) if disease_type == "GREEN_MOLD" else (0, 255, 255) if disease_type == "WHITE_MOLD" else (0, 255, 0)
                    cv2.rectangle(annotated_frame, (xyxy[0], xyxy[1]), (xyxy[2], xyxy[3]), color, 2)
                    cv2.putText(annotated_frame, f"{disease_type} {conf*100:.1f}%", (xyxy[0], max(xyxy[1]-10, 20)),
                                cv2.FONT_HERSHEY_SIMPLEX, 0.5, color, 2)
        else:
            # Giả lập kết quả chẩn đoán mô phỏng nếu chưa train model thực tế
            disease_type = "GREEN_MOLD"
            conf = 0.945
            detections.append({
                "disease_type": disease_type,
                "confidence": conf,
                "bbox": [120, 80, 340, 270]
            })

            # Vẽ Bounding Box Đỏ Cảnh Báo
            cv2.rectangle(annotated_frame, (120, 80), (340, 270), (0, 0, 255), 2)
            cv2.putText(annotated_frame, f"GREEN_MOLD 94.5%", (120, 70),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 0, 255), 2)

        return annotated_frame, detections

    def send_alert_to_backend(self, disease_type, confidence, image_path):
        """
        Gửi dữ liệu phát hiện bệnh lên Backend Server Node.js & Firebase Realtime Database
        """
        payload = {
            "gardenId": 1,
            "deviceId": 2, # Jetson Orin Nano AI Station
            "anomalyType": disease_type,
            "confidence": confidence,
            "imageUrl": image_path
        }

        # 1. Đẩy sang Backend Node.js API (Lưu MySQL XAMPP)
        try:
            res = requests.post(BACKEND_API_URL, json=payload, timeout=3, headers={"X-API-Key": os.environ.get("API_KEY", "")})
            print(f"[Edge AI -> Backend API Status]: {res.status_code} - {res.text}")
        except Exception as e:
            print(f"[Edge AI -> Backend Error]: Không thể gửi tới Backend: {e}")

        # 2. Đẩy trực tiếp sang Firebase Realtime Database
        try:
            fb_payload = {
                "device_id": 2,
                "disease_type": disease_type,
                "confidence": confidence,
                "image_url": image_path,
                "timestamp": int(time.time() * 1000)
            }
            res_fb = requests.post(FIREBASE_ALERT_URL, json=fb_payload, timeout=3)
            print(f"[Edge AI -> Firebase Status]: {res_fb.status_code}")
        except Exception as e:
            print(f"[Edge AI -> Firebase Error]: {e}")

def main():
    print("============================================================================")
    print("🚀 BTL_IOT - EDGE AI INFERENCE ENGINE RUNNING ON JETSON ORIN NANO 8GB")
    print("============================================================================")

    engine = EdgeAiInferenceEngine()

    # Mở luồng Camera IMX219 / SWC-02 Webcam
    cap = cv2.VideoCapture(0)
    if not cap.isOpened():
        print("[Edge AI Warning] Không mở được Camera phần cứng 0. Chạy ở chế độ mô phỏng Loop Snapshot.")
        
    loop_count = 0
    try:
        while True:
            ret, frame = cap.read() if cap.isOpened() else (True, None)
            if not ret:
                print("[Camera Error] Mất tín hiệu luồng Camera.")
                break

            annotated_frame, detections = engine.capture_and_detect(frame)

            # Nếu phát hiện bệnh nấm (GREEN_MOLD, WHITE_MOLD, DEFORMED) -> Lưu ảnh & phát cảnh báo
            for det in detections:
                if det["disease_type"] in ["GREEN_MOLD", "WHITE_MOLD", "DEFORMED"]:
                    timestamp_str = time.strftime("%Y%m%d_%H%M%S")
                    img_name = f"anomaly_{det['disease_type']}_{timestamp_str}.jpg"
                    save_path = os.path.join(OUTPUT_IMG_DIR, img_name)
                    
                    # Lưu ảnh xuống đĩa cứng
                    cv2.imwrite(save_path, annotated_frame)
                    print(f"⚠️ [AI DISEASE DETECTED] Bệnh {det['disease_type']} (Confidence {det['confidence']*100:.1f}%)! Đã lưu ảnh: {save_path}")

                    # Gửi alert tới Backend & Firebase
                    engine.send_alert_to_backend(det["disease_type"], det["confidence"], f"/img/detected_anomalies/{img_name}")

            time.sleep(5) # Chu kỳ suy luận 5 giây/lần
            loop_count += 1
            if loop_count >= 3 and not cap.isOpened():
                print("[Edge AI Demo] Đã hoàn thành 3 lượt suy luận mô phỏng.")
                break

    except KeyboardInterrupt:
        print("\n[Edge AI] Dừng chương trình suy luận.")
    finally:
        if cap.isOpened():
            cap.release()

if __name__ == "__main__":
    main()
