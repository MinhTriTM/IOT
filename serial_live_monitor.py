import time
import json
import serial

PORT = "COM15"
BAUD = 115200

print("=========================================================")
print("  BTL_IOT - ĐỌC TRỰC TIẾP DỮ LIỆU SỐNG TỪ CỔNG SERIAL COM15 ")
print("=========================================================\n")

try:
    ser = serial.Serial(PORT, BAUD, timeout=2)
    print(f"✅ Đã mở thành công cổng Serial {PORT} tốc độ {BAUD} bps!\n")
    print("Mời bạn thử tác động / thổi hơi vào cảm biến thật để xem số liệu nảy số tức thì:")
    print("-" * 65)

    for i in range(1, 15):
        line = ser.readline().decode('utf-8', errors='ignore').strip()
        if line:
            print(f"[{i:02d}] 📡 Raw Serial Data: {line}")
            try:
                data = json.loads(line)
                print(f"     -> Temp: {data.get('temp')}°C | Hum: {data.get('hum')}% | ADC CO2: {data.get('adc')} | Light: {data.get('light')} Lux")
            except:
                pass
        time.sleep(0.5)

    ser.close()
    print("\n=> Hoàn tất 15 chu kỳ đọc trực tiếp cổng Serial COM15!")

except Exception as e:
    print(f"⚠️ Cổng Serial {PORT} chưa sẵn sàng hoặc đang bận: {e}")
    print("\n👉 HƯỚNG DẪN XEM DỮ LIỆU THỰC TẾ TRỰC TIẾP TRÊN ARDUINO IDE:")
    print("1. Mở Arduino IDE.")
    print("2. Vào Tools -> Port -> Chọn COM15.")
    print("3. Vào Tools -> Serial Monitor (Bấm phím tắt Ctrl + Shift + M).")
    print("4. Chọn tốc độ 115200 baud. Bạn sẽ thấy dòng JSON nảy số liên tục mỗi khi chạm/thổi vào cảm biến!")
