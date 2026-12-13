/*
 * ============================================================================
 * BTL_IOT - ESP32-S3 FIRMWARE ĐỌC CẢM BIẾN THỰC + ĐẨY DATA QUA HTTP
 * ============================================================================
 * Đọc 3 cảm biến thực: DHT11 (GPIO 6), MQ-135 (GPIO 5), BH1750 (I2C 0x23)
 * Điều khiển: 5 LED (GPIO 15-19), NeoPixel RGB (GPIO 48)
 * Đẩy data: HTTP POST → Backend API http://<IP>:5000/api/telemetry
 * Chu kỳ: Mỗi 3 giây đọc + gửi 1 lần
 * ============================================================================
 */

#include <Arduino.h>
#include <WiFi.h>
#include <HTTPClient.h>
#include <Adafruit_NeoPixel.h>
#include <DHT.h>
#include <Wire.h>
#include <BH1750.h>

// SEC-2026-12-14-378/379: secret nằm trong secrets.h (không commit, xem
// secrets.h.example). Thiếu file thì dùng placeholder để vẫn biên dịch được.
#if __has_include("secrets.h")
#include "secrets.h"
#else
#define SECRET_WIFI_SSID "YOUR_WIFI_SSID"
#define SECRET_WIFI_PASSWORD "YOUR_WIFI_PASSWORD"
#define SECRET_FIREBASE_LEGACY_TOKEN "YOUR_FIREBASE_LEGACY_TOKEN"
#define SECRET_BACKEND_API_KEY "YOUR_BACKEND_API_KEY"
#define SECRET_AP_PASSWORD "YOUR_AP_PASSWORD"
#endif

// ═══════════════════════════════════════════════
// CẤU HÌNH CHÂN KẾT NỐI PHẦN CỨNG
// ═══════════════════════════════════════════════
#define DHTPIN              6
#define DHTTYPE             DHT11
#define MQ135_PIN           5
#define I2C_SDA             8
#define I2C_SCL             9

#define LED1_BLUE_PIN       15   // Quạt thông gió
#define LED2_RED_PIN        16   // Còi cảnh báo CO2
#define LED3_WHITE_PIN      17   // Bơm phun sương
#define LED4_YELLOW_PIN     18   // Đèn quang hợp
#define LED5_GREEN_PIN      7    // Power status

#define RGB_NEOPIXEL_PIN    48
#define NUMPIXELS           1

// ═══════════════════════════════════════════════
// CẤU HÌNH WIFI & BACKEND API
// ═══════════════════════════════════════════════
// Thay đổi thông tin WiFi phù hợp với mạng của bạn
const char* WIFI_SSID     = SECRET_WIFI_SSID;
const char* WIFI_PASS     = SECRET_WIFI_PASSWORD;

// IP máy tính chạy Backend (đã lấy từ ipconfig → WiFi LAN)
// Nếu IP thay đổi, chạy lệnh: ipconfig | findstr "IPv4" để tìm lại
const char* BACKEND_URL   = "http://192.168.1.243:5000/api/telemetry";

// ═══════════════════════════════════════════════
// KHỞI TẠO CÁC ĐỐI TƯỢNG PHẦN CỨNG
// ═══════════════════════════════════════════════
Adafruit_NeoPixel rgbLed(NUMPIXELS, RGB_NEOPIXEL_PIN, NEO_GRB + NEO_KHZ800);
DHT dht(DHTPIN, DHTTYPE);
BH1750 lightMeter(0x23);

// Biến lưu giá trị cảm biến mới nhất
float tempVal   = 0;
float humVal    = 0;
int   co2Val    = 0;
int   lightVal  = 0;

// Trạng thái hệ thống
bool wifiConnected = false;

// ═══════════════════════════════════════════════
// HÀM ĐIỀU KHIỂN ĐÈN NEOPIXEL RGB GPIO 48
// ═══════════════════════════════════════════════
void setRGB(uint8_t r, uint8_t g, uint8_t b) {
  rgbLed.setPixelColor(0, rgbLed.Color(r, g, b));
  rgbLed.show();
}

// Nháy đèn báo lỗi (đỏ)
void blinkError(int times) {
  for (int i = 0; i < times; i++) {
    setRGB(255, 0, 0); delay(200);
    setRGB(0, 0, 0);   delay(200);
  }
}

// ═══════════════════════════════════════════════
// HÀM GỬI DATA QUA HTTP POST ĐẾN BACKEND API
// ═══════════════════════════════════════════════
void pushDataToBackend() {
  if (WiFi.status() != WL_CONNECTED) return;

  HTTPClient http;
  http.begin(BACKEND_URL);
  http.addHeader("Content-Type", "application/json");
  http.addHeader("X-API-Key", SECRET_BACKEND_API_KEY); // SEC-380: backend yêu cầu API key

  // Tạo JSON payload từ dữ liệu cảm biến thực
  String payload = "{";
  payload += "\"temperature\":" + String(tempVal, 1) + ",";
  payload += "\"humidity\":"    + String(humVal, 1)  + ",";
  payload += "\"co2_ppm\":"    + String(co2Val)     + ",";
  payload += "\"light_lux\":"  + String(lightVal)   + ",";
  payload += "\"battery_pct\":98.5,";
  payload += "\"device_id\":1";
  payload += "}";

  int httpCode = http.POST(payload);

  if (httpCode == 200) {
    // Nháy tím 1 lần báo sync thành công
    setRGB(128, 0, 255); delay(100);
    setRGB(0, 255, 0); // Trở về xanh lá
    Serial.println("[HTTP] POST → Backend 200 OK");
  } else {
    Serial.printf("[HTTP] POST Failed, code: %d\n", httpCode);
  }

  http.end();
}

// ═══════════════════════════════════════════════
// HÀM FETCH ĐIỀU KHIỂN NGƯỢC TỪ BACKEND
// ═══════════════════════════════════════════════
void fetchControlFromBackend() {
  if (WiFi.status() != WL_CONNECTED) return;

  HTTPClient http;
  // Endpoint Backend trả về JSON: {"led_1": 1, "led_2": -1, ...}
  String controlUrl = String(BACKEND_URL);
  controlUrl.replace("/telemetry", "/actuators/latest"); 
  
  http.begin(controlUrl);
  int httpCode = http.GET();

  if (httpCode == 200) {
    String payload = http.getString();
    
    // Parse JSON đơn giản thủ công để khỏi cần thư viện nặng
    // Tìm "led_1":1 hoặc "led_1":-1
    int led1 = -1, led2 = -1, led3 = -1, led4 = -1;
    
    if (payload.indexOf("\"led_1\":1") > 0) led1 = 1;
    else if (payload.indexOf("\"led_1\":0") > 0) led1 = 0;
    
    if (payload.indexOf("\"led_2\":1") > 0) led2 = 1;
    else if (payload.indexOf("\"led_2\":0") > 0) led2 = 0;
    
    if (payload.indexOf("\"led_3\":1") > 0) led3 = 1;
    else if (payload.indexOf("\"led_3\":0") > 0) led3 = 0;
    
    if (payload.indexOf("\"led_4\":1") > 0) led4 = 1;
    else if (payload.indexOf("\"led_4\":0") > 0) led4 = 0;

    // Tìm servo_angle (Ví dụ: "servo_angle":90)
    int servo_angle = -1;
    int servoIndex = payload.indexOf("\"servo_angle\":");
    if (servoIndex > 0) {
      int commaIndex = payload.indexOf(",", servoIndex);
      int bracketIndex = payload.indexOf("}", servoIndex);
      int endIdx = (commaIndex > 0 && commaIndex < bracketIndex) ? commaIndex : bracketIndex;
      String angleStr = payload.substring(servoIndex + 14, endIdx);
      servo_angle = angleStr.toInt();
    }

    // --- ĐIỀU KHIỂN NGƯỢC (Ghi đè Logic Tự động) ---
    if (led1 != -1) digitalWrite(LED1_BLUE_PIN, led1 == 1 ? HIGH : LOW);
    if (led2 != -1) digitalWrite(LED2_RED_PIN, led2 == 1 ? HIGH : LOW);
    if (led3 != -1) digitalWrite(LED3_WHITE_PIN, led3 == 1 ? HIGH : LOW);
    if (led4 != -1) digitalWrite(LED4_YELLOW_PIN, led4 == 1 ? HIGH : LOW);
    
    // Xoay Servo nếu có lệnh
    if (servo_angle >= 0 && servo_angle <= 180) {
      // Tính duty cycle cho Servo SG90 (xung 1ms - 2ms trên chu kỳ 20ms)
      // Với ledc 16-bit (0-65535), 50Hz:
      // 0 độ (1ms) = ~3276
      // 180 độ (2ms) = ~6553
      int duty = map(servo_angle, 0, 180, 3276, 6553);
      ledcWrite(13, duty); 
    }

    if (led1 != -1 || led2 != -1 || led3 != -1 || led4 != -1 || servo_angle != -1) {
       Serial.println("[HTTP] GET ← Nhận lệnh điều khiển từ WEB Dashboard (Manual Override)");
    }
  }
  http.end();
}

// ═══════════════════════════════════════════════
// SETUP - KHỞI ĐỘNG HỆ THỐNG
// ═══════════════════════════════════════════════
void setup() {
  Serial.begin(115200);
  delay(500);
  Serial.println("\n[BOOT] ESP32-S3 DevKitC-1 (N16R8) Starting...");

  // Khởi tạo NeoPixel RGB
  rgbLed.begin();
  rgbLed.setBrightness(80);
  setRGB(255, 255, 0); // Vàng = đang khởi tạo

  // Khởi tạo 5 LED output
  pinMode(LED1_BLUE_PIN, OUTPUT);
  pinMode(LED2_RED_PIN, OUTPUT);
  pinMode(LED3_WHITE_PIN, OUTPUT);
  pinMode(LED4_YELLOW_PIN, OUTPUT);
  pinMode(LED5_GREEN_PIN, OUTPUT);
  digitalWrite(LED5_GREEN_PIN, HIGH); // Bật Power LED

  // Khởi tạo PWM cho Servo trên GPIO 13 (Tần số 50Hz, Phân giải 16-bit)
  ledcAttach(13, 50, 16);

  // Khởi tạo cảm biến DHT11
  dht.begin();
  Serial.println("[SENSOR] DHT11 (GPIO 6) initialized");

  // Khởi tạo cảm biến BH1750 qua I2C (Thử cả 2 địa chỉ 0x23 và 0x5C)
  Wire.begin(I2C_SDA, I2C_SCL);
  if (lightMeter.begin(BH1750::CONTINUOUS_HIGH_RES_MODE, 0x23, &Wire)) {
    Serial.println("[SENSOR] BH1750 (0x23) initialized OK");
  } else if (lightMeter.begin(BH1750::CONTINUOUS_HIGH_RES_MODE, 0x5C, &Wire)) {
    Serial.println("[SENSOR] BH1750 (0x5C) initialized OK");
  } else {
    Serial.println("[ERROR] BH1750 init FAILED!");
    blinkError(6); // 6 nháy hồng = lỗi BH1750
  }

  // Kết nối WiFi
  Serial.printf("[WIFI] Connecting to %s...\n", WIFI_SSID);
  WiFi.begin(WIFI_SSID, WIFI_PASS);

  int attempts = 0;
  while (WiFi.status() != WL_CONNECTED && attempts < 20) {
    delay(500);
    Serial.print(".");
    attempts++;
  }

  if (WiFi.status() == WL_CONNECTED) {
    wifiConnected = true;
    Serial.printf("\n[WIFI] Connected! IP: %s, RSSI: %d dBm\n",
                  WiFi.localIP().toString().c_str(), WiFi.RSSI());
    setRGB(0, 0, 255); delay(500); // Xanh dương = WiFi OK
  } else {
    Serial.println("\n[WIFI] Connection FAILED! Running offline mode.");
    blinkError(3);
  }

  // Đèn xanh lá = hệ thống sẵn sàng
  setRGB(0, 255, 0);
  Serial.println("[BOOT] System Ready. Reading sensors every 3 seconds.\n");
}

// ═══════════════════════════════════════════════
// LOOP - VÒNG LẶP CHÍNH (MỖI 3 GIÂY)
// ═══════════════════════════════════════════════
void loop() {
  static unsigned long lastRead = 0;

  if (millis() - lastRead >= 3000) {
    lastRead = millis();

    // ── Đọc DHT11: Nhiệt độ & Độ ẩm ──
    float t = dht.readTemperature();
    float h = dht.readHumidity();
    if (!isnan(t) && !isnan(h)) {
      tempVal = t;
      humVal  = h;
    } else {
      Serial.println("[WARN] DHT11 read failed, using last known values");
    }

    // ── Đọc BH1750: Ánh sáng (Lux) ──
    float lux = lightMeter.readLightLevel();
    if (lux >= 0) {
      lightVal = (int)lux;
    }

    // ── Đọc MQ-135: CO₂ (ADC → ppm) ──
    int rawAdc = analogRead(MQ135_PIN);
    co2Val = map(rawAdc, 0, 4095, 400, 2000);

    // ── In ra Serial Monitor ──
    Serial.printf("[DATA] Temp=%.1f°C | Hum=%.1f%% | CO2=%dppm | Light=%dLux | ADC=%d\n",
                  tempVal, humVal, co2Val, lightVal, rawAdc);

    // ── Gửi data lên Backend API qua HTTP POST ──
    pushDataToBackend();

    // ── Tự động điều khiển LED theo ngưỡng ──
    // LED 1 Quạt: Bật khi nhiệt > 28.5°C
    digitalWrite(LED1_BLUE_PIN, tempVal > 28.5 ? HIGH : LOW);
    // LED 2 Còi: Bật khi CO₂ > 1000 ppm
    digitalWrite(LED2_RED_PIN, co2Val > 1000 ? HIGH : LOW);
    // LED 3 Bơm: Bật khi ẩm < 80%
    digitalWrite(LED3_WHITE_PIN, humVal < 80.0 ? HIGH : LOW);
    // LED 4 Đèn: Bật khi ánh sáng < 400 Lux
    digitalWrite(LED4_YELLOW_PIN, lightVal < 400 ? HIGH : LOW);
    // LED 5 Power: Luôn bật nếu không có lỗi nghiêm trọng
    digitalWrite(LED5_GREEN_PIN, (co2Val < 1500) ? HIGH : LOW);

    // ── Lấy lệnh điều khiển ngược từ Dashboard (Manual Override) ──
    fetchControlFromBackend();
  }
}
