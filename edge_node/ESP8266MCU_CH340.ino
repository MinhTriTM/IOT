/*
 * ============================================================================
 * BTL_IOT - ESP8266 ARDUINO SKETCH (ESP8266MCU_CH340.ino)
 * D:\IOT_NDNAM\BTL_IOT\edge_node\ESP8266MCU_CH340.ino
 * ============================================================================
 */

#include <ESP8266WiFi.h>
#include <FirebaseESP8266.h>
#include <DHT.h>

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
#define DHTTYPE DHT11
#define MQ135PIN A0

DHT dht(DHTPIN, DHTTYPE);
FirebaseData firebaseData;
FirebaseAuth auth;
FirebaseConfig config;

void setup() {
  Serial.begin(115200);
  dht.begin();

  WiFi.begin(SECRET_WIFI_SSID, SECRET_WIFI_PASSWORD);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  config.host = "btl-iot-van-chi-do-default-rtdb.firebaseio.com";
  config.signer.tokens.legacy_token = SECRET_FIREBASE_LEGACY_TOKEN; // SEC-379: thu hồi token cũ trên Console
  Firebase.begin(&config, &auth);
}

void loop() {
  static unsigned long lastTime = 0;
  if (millis() - lastTime >= 3000) {
    lastTime = millis();

    float temp = dht.readTemperature();
    float hum = dht.readHumidity();
    int rawMq = analogRead(MQ135PIN);
    int co2 = map(rawMq, 0, 1023, 400, 2000);

    FirebaseJson json;
    json.set("temperature", temp);
    json.set("humidity", hum);
    json.set("co2", co2);
    Firebase.setJSON(firebaseData, "sensor_data", json);
  }
}
