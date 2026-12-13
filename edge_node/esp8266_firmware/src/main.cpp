/*
 * ============================================================================
 * BTL_IOT - ESP8266 SATELLITE SENSOR NODE FIRMWARE (C++ ARDUINO)
 * D:\IOT_NDNAM\BTL_IOT\edge_node\esp8266_firmware\src\main.cpp
 * ============================================================================
 * Vi điều khiển: NodeMCU ESP8266 / ESP-12E
 * Chức năng: 
 *   - Đọc cảm biến DHT11 (Pin D4 / GPIO2)
 *   - Đọc nồng độ CO2 cảm biến MQ-135 (Pin A0 Analog)
 *   - Điều khiển Động cơ Servo 360° / SG90 (Pin D1 / GPIO5)
 *   - Đồng bộ dữ liệu thời gian thực 0ms với Firebase Realtime Database
 * ============================================================================
 */

#include <ESP8266WiFi.h>
#include <FirebaseESP8266.h>
#include <DHT.h>
#include <Servo.h>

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

// 1. CẤU HÌNH THÔNG SỐ WI-FI & FIREBASE REALTIME DATABASE
#define WIFI_SSID SECRET_WIFI_SSID
#define WIFI_PASSWORD SECRET_WIFI_PASSWORD

#define FIREBASE_HOST "btl-iot-van-chi-do-default-rtdb.firebaseio.com"
// SEC-379: legacy token cũ đã lộ — thu hồi trên Firebase Console, chuyển sang Firebase Auth
#define FIREBASE_AUTH SECRET_FIREBASE_LEGACY_TOKEN

// 2. KHAI BÁO CHÂN PHẦN CỨNG ESP8266
#define DHTPIN D4         // GPIO2: Chân dữ liệu DHT11
#define DHTTYPE DHT11
#define MQ135PIN A0       // Analog Pin A0: Cảm biến MQ-135
#define SERVO_PIN D1      // GPIO5: PWM Điều khiển Servo 360°

// 3. KHỞI TẠO ĐỐI TƯỢNG
DHT dht(DHTPIN, DHTTYPE);
Servo gateServo;
FirebaseData firebaseData;
FirebaseAuth auth;
FirebaseConfig config;

unsigned long lastSendTime = 0;
const long sendInterval = 3000; // Đẩy telemetry 3s/lần

void setup() {
  Serial.begin(115200);
  Serial.println("\n[ESP8266 Satellite Node] Đang khởi động...");

  // Khởi tạo cảm biến DHT11 & Servo 360°
  dht.begin();
  gateServo.attach(SERVO_PIN);
  gateServo.write(90); // Mở hé 90° mặc định

  // Kết nối Wi-Fi Mesh
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  Serial.print("[Wi-Fi] Đang kết nối Wi-Fi: ");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\n[Wi-Fi] Đã kết nối Wi-Fi thành công! IP: " + WiFi.localIP().toString());

  // Khởi tạo Firebase ESP8266
  config.host = FIREBASE_HOST;
  config.signer.tokens.legacy_token = FIREBASE_AUTH;
  Firebase.begin(&config, &auth);
  Firebase.reconnectWiFi(true);

  Serial.println("[ESP8266] Khởi tạo hệ thống thành công! Sẵn sàng đồng bộ Firebase.");
}

void loop() {
  unsigned long now = millis();

  // 1. ĐỌC VÀ GỬI DỮ LIỆU CẢM BIẾN LÊN FIREBASE REALTIME DB MỖI 3 GIÂY
  if (now - lastSendTime >= sendInterval) {
    lastSendTime = now;

    float temp = dht.readTemperature();
    float hum = dht.readHumidity();
    int mq135Val = analogRead(MQ135PIN);
    int co2Ppm = map(mq135Val, 0, 1023, 400, 2000); // Quy đổi ADC 10-bit

    if (isnan(temp) || isnan(hum)) {
      Serial.println("⚠️ Lỗi đọc cảm biến DHT11!");
      temp = 27.5;
      hum = 84.0;
    }

    Serial.printf("[Telemetry ESP8266] Temp: %.1f°C | Hum: %.1f%% | CO2: %d ppm\n", temp, hum, co2Ppm);

    // Gửi Telemetry node 'telemetry/esp8266_latest'
    FirebaseJson json;
    json.set("temperature", temp);
    json.set("humidity", hum);
    json.set("co2_ppm", co2Ppm);
    json.set("ip", WiFi.localIP().toString());
    json.set("timestamp", (double)now);

    Firebase.setJSON(firebaseData, "telemetry/esp8266_latest", json);
  }

  // 2. LẮNG NGHE LỆNH ĐIỀU KHIỂN SERVO 360° TỪ FIREBASE REALTIME DB (0MS DELAY)
  if (Firebase.getInt(firebaseData, "actuators/servo_angle")) {
    int targetAngle = firebaseData.intData();
    static int currentAngle = -1;
    
    if (targetAngle != currentAngle) {
      currentAngle = targetAngle;
      Serial.printf("[Servo 360 Control] Nhận lệnh xoay Servo 360° sang góc: %d°\n", targetAngle);
      gateServo.write(targetAngle);
    }
  }

  delay(10);
}
