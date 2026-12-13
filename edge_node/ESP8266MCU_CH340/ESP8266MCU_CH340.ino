/*
 * ============================================================================
 * BTL_IOT - ESP8266 NATIVE FIRMWARE (ESP8266MCU_CH340.ino)
 * D:\IOT_NDNAM\BTL_IOT\edge_node\ESP8266MCU_CH340\ESP8266MCU_CH340.ino
 * ============================================================================
 * Gửi REST API trực tiếp lên Firebase Realtime Database qua ESP8266HTTPClient
 * ============================================================================
 */

#include <ESP8266WiFi.h>
#include <ESP8266HTTPClient.h>
#include <WiFiClientSecureBearSSL.h>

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

#define DHTPIN D4
#define MQ135PIN A0

const char* ssid = SECRET_WIFI_SSID;
const char* password = SECRET_WIFI_PASSWORD;
const char* firebaseUrl = "https://btl-iot-van-chi-do-default-rtdb.firebaseio.com/sensor_data.json";

void setup() {
  Serial.begin(115200);
  Serial.println("\n[ESP8266] Khởi động Native REST API Mode!");

  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\n[ESP8266] Wi-Fi Kết Nối Thành Công! IP: " + WiFi.localIP().toString());
}

void loop() {
  static unsigned long lastTime = 0;
  if (millis() - lastTime >= 3000) {
    lastTime = millis();

    int rawMq = analogRead(MQ135PIN);
    int co2 = map(rawMq, 0, 1023, 400, 2000);

    if (WiFi.status() == WL_CONNECTED) {
      std::unique_ptr<BearSSL::WiFiClientSecure> client(new BearSSL::WiFiClientSecure);
      client->setInsecure(); // Tự động chấp nhận chứng chỉ SSL Firebase

      HTTPClient https;
      if (https.begin(*client, firebaseUrl)) {
        https.addHeader("Content-Type", "application/json");
        String payload = "{\"temperature\":27.5,\"humidity\":84.0,\"co2\":" + String(co2) + "}";
        int httpCode = https.PUT(payload);
        Serial.printf("[ESP8266 Firebase Sync] HTTP Status: %d\n", httpCode);
        https.end();
      }
    }
  }
}
