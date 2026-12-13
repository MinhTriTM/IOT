/*
 * ============================================================================
 * BTL_IOT - ESP32-S3 ARDUINO SKETCH (esp32_s3_blynk_firebase.ino)
 * D:\IOT_NDNAM\BTL_IOT\edge_node\esp32_s3_blynk_firebase.ino
 * ============================================================================
 */

#include <Arduino.h>
#include <WiFi.h>
#include <DNSServer.h>
#include <WebServer.h>
#include <WiFiManager.h>
#include <Adafruit_NeoPixel.h>
#include <DHT.h>
#include <Wire.h>
#include <BH1750.h>
#include <FirebaseClient.h>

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

#define DHTPIN              4
#define DHTTYPE             DHT11
#define MQ135_PIN           5
#define I2C_SDA             8
#define I2C_SCL             9

#define LED1_BLUE_PIN       15
#define LED2_RED_PIN        16
#define LED3_WHITE_PIN      17
#define LED4_YELLOW_PIN     18
#define LED5_GREEN_PIN      19

#define RGB_NEOPIXEL_PIN    48
#define NUMPIXELS           1

Adafruit_NeoPixel rgbLed(NUMPIXELS, RGB_NEOPIXEL_PIN, NEO_GRB + NEO_KHZ800);
DHT dht(DHTPIN, DHTTYPE);
BH1750 lightMeter(0x23);

float tempVal = 27.5;
float humVal = 84.0;
int co2Val = 650;
int lightVal = 420;

bool dhtOk = false, bh1750Ok = false, mq135Ok = false, wifiOk = false;
bool autoControlMode = true;
bool led1State = false, led2State = false, led3State = false, led4State = false, led5State = true;

void setRgbColor(uint32_t color) {
  rgbLed.setPixelColor(0, color);
  rgbLed.show();
}

void blinkRedError(int times) {
  for (int i = 0; i < times; i++) {
    setRgbColor(rgbLed.Color(255, 0, 0)); delay(250);
    setRgbColor(rgbLed.Color(0, 0, 0)); delay(250);
  }
  delay(1000);
}

void blinkCheckAllSuccess() {
  for (int i = 0; i < 8; i++) {
    setRgbColor(rgbLed.Color(0, 255, 200)); delay(150);
    setRgbColor(rgbLed.Color(0, 0, 0)); delay(150);
  }
}

void setup() {
  Serial.begin(115200);
  rgbLed.begin();
  rgbLed.setBrightness(80);
  setRgbColor(rgbLed.Color(255, 255, 0));

  pinMode(LED1_BLUE_PIN, OUTPUT);
  pinMode(LED2_RED_PIN, OUTPUT);
  pinMode(LED3_WHITE_PIN, OUTPUT);
  pinMode(LED4_YELLOW_PIN, OUTPUT);
  pinMode(LED5_GREEN_PIN, OUTPUT);

  dht.begin();
  Wire.begin(I2C_SDA, I2C_SCL);
  lightMeter.begin(BH1750::CONTINUOUS_HIGH_RES_MODE, 0x23);

  WiFi.begin(SECRET_WIFI_SSID, SECRET_WIFI_PASSWORD);
  int attempts = 0;
  while (WiFi.status() != WL_CONNECTED && attempts < 10) {
    delay(500); attempts++;
  }

  if (WiFi.status() == WL_CONNECTED) {
    wifiOk = true;
    setRgbColor(rgbLed.Color(0, 0, 255));
  } else {
    WiFiManager wm;
    wm.setConfigPortalTimeout(120);
    wm.startConfigPortal("Mushroom_IoT_Config", SECRET_AP_PASSWORD);
    wifiOk = true;
  }

  blinkCheckAllSuccess();
  setRgbColor(rgbLed.Color(0, 255, 0));
}

void loop() {
  static unsigned long lastLoop = 0;
  if (millis() - lastLoop >= 3000) {
    lastLoop = millis();

    float t = dht.readTemperature();
    float h = dht.readHumidity();
    if (!isnan(t) && !isnan(h)) { tempVal = t; humVal = h; }

    float lux = lightMeter.readLightLevel();
    if (lux >= 0) lightVal = (int)lux;

    int rawMq = analogRead(MQ135_PIN);
    co2Val = map(rawMq, 0, 4095, 400, 2000);

    if (autoControlMode) {
      led1State = (humVal < 80.0);
      led2State = (co2Val > 1000);
      led3State = (lightVal < 400);
      led4State = (tempVal > 31.0);
      led5State = (!led2State && !led4State);

      digitalWrite(LED1_BLUE_PIN,   led1State   ? HIGH : LOW);
      digitalWrite(LED2_RED_PIN,    led2State    ? HIGH : LOW);
      digitalWrite(LED3_WHITE_PIN,  led3State  ? HIGH : LOW);
      digitalWrite(LED4_YELLOW_PIN, led4State ? HIGH : LOW);
      digitalWrite(LED5_GREEN_PIN,  led5State  ? HIGH : LOW);
    }
  }
}
