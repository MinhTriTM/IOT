#include "DHT.h"

// Bạn đang cắm cảm biến ở chân nào thì sửa số ở đây (ví dụ 4 hoặc 6)
#define DHTPIN 6

// Nếu cục cảm biến MÀU XANH DƯƠNG thì để DHT11
// Nếu cục cảm biến MÀU TRẮNG thì sửa chữ DHT11 thành DHT22
#define DHTTYPE DHT11

DHT dht(DHTPIN, DHTTYPE);

void setup() {
  Serial.begin(115200);
  Serial.println(F("\n--- BẮT ĐẦU TEST DHT ---"));
  dht.begin();
}

void loop() {
  delay(2000); // Đợi 2 giây giữa mỗi lần đọc

  float h = dht.readHumidity();
  float t = dht.readTemperature();

  // Kiểm tra nếu bị lỗi NaN (Not a Number)
  if (isnan(h) || isnan(t)) {
    Serial.println(F("❌ LỖI: Đọc DHT thất bại! Trả về NaN."));
    Serial.println(F(" -> Nguyên nhân: Sai chân cắm, sai loại cảm biến (DHT11/DHT22), đứt dây, hoặc thiếu trở 10k."));
    return;
  }

  Serial.print(F("✅ THÀNH CÔNG: Độ ẩm: "));
  Serial.print(h);
  Serial.print(F("%  Nhiệt độ: "));
  Serial.print(t);
  Serial.println(F("°C"));
}
