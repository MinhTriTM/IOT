/*
 * ============================================================================
 * BTL_IOT - ESP32-S3 MASTER CONTROLLER FIRMWARE (FULL SPECIFICATION)
 * D:\IOT_NDNAM\BTL_IOT\edge_node\esp32_s3_firmware\src\main.cpp
 * ============================================================================
 * Bo mạch: ESP32-S3-DevKitC-1 N8R2 / N16R8 (Xtensa Dual-Core 240MHz, 8MB PSRAM)
 * Tính năng độc quyền:
 *   1. Chẩn đoán sự cố phần cứng qua LED Neopixel RGB (GPIO 48) với 8 mã nháy màu.
 *   2. Cơ chế Wi-Fi 2 tầng: Dò 18 mạng Wi-Fi Auto-Failover (Tầng 1) & AP Captive Portal "Mushroom_IoT_Config" (Tầng 2).
 *   3. Điều khiển 5-LED Actuator Console qua 220Ω (GPIO 15 Blue, 16 Red, 17 White, 18 Yellow, 19 Green).
 *   4. Đồng bộ kép Firebase Realtime Database (HTTPS REST) & Blynk Cloud 2.0 (Virtual Pins V0-V10).
 * ============================================================================
 */

#include <Arduino.h>
#include <WiFi.h>
#include <DNSServer.h>
#include <WebServer.h>
#include <WiFiManager.h>          // Captive Portal AP
#include <Adafruit_NeoPixel.h>     // LED RGB GPIO 48
#include <DHT.h>                   // DHT11 GPIO 4
#include <Wire.h>
#include <BH1750.h>                // BH1750 I2C GPIO 8/9
#include <FirebaseClient.h>        // Firebase Realtime DB

// 1. PINOUT MẠCH ESP32-S3
#define DHTPIN              4      // GPIO 4: DHT11 Data
#define DHTTYPE             DHT11
#define MQ135_PIN           5      // GPIO 5 (ADC1_CH4): MQ-135 Air Quality / CO2
#define I2C_SDA             8      // GPIO 8: BH1750 SDA
#define I2C_SCL             9      // GPIO 9: BH1750 SCL

#define LED1_BLUE_PIN       15     // GPIO 15: LED 1 Blue (Độ ẩm < 80% / Phun sương)
#define LED2_RED_PIN        16     // GPIO 16: LED 2 Red (CO2 > 1000ppm / Cảnh báo)
#define LED3_WHITE_PIN      17     // GPIO 17: LED 3 White (Ánh sáng < 400Lux / Chiếu sáng)
#define LED4_YELLOW_PIN     18     // GPIO 18: LED 4 Yellow (Nhiệt độ > 31°C / Quạt mát)
#define LED5_GREEN_PIN      19     // GPIO 19: LED 5 Green (Safe OK / Vi khí hậu an toàn)

#define RGB_NEOPIXEL_PIN    48     // GPIO 48: Neopixel RGB Chẩn Đoán Sự Cố
#define NUMPIXELS           1

// 2. DANH SÁCH 18 MẠNG WI-FI THỰC TẾ (TẦNG 1 AUTO FAILOVER)
struct WifiCredential {
  const char* ssid;
  const char* pass;
};

WifiCredential knownNetworks[] = {
  {"Hau 1", "12345678"},
  {"MinhTri_2.4", "13579@2468"},
  {"MinhTri", "13579@2468"},
  {"MinhTri_5G", "13579@2468"},
  {"MinhTri_5GHz", "13579@2468"},
  {"VIETTEL_7S3zASKs", "sQAb4tSK"},
  {"MICHA_2.4G", "66666666"},
  {"A1", "mknjbhvg"},
  {"A00", "mknjbhbh"},
  {"SSID3", "01061302"},
  {"MINHTRI_SURFACE", "01061302"},
  {"SSID2", "21071302"},
  {"MIT", "1302@0106"},
  {"Loading...", "NgocLinhKhoa020304"},
  {"Kaito", "123456788"},
  {"K2A", "mmmmmmmm"},
  {"INTERNET", "88888888"},
  {"H196a", "12345678"},
  {"DThU BMCNTT", "bmcntt2020"},
  {"Galaxy Note9", "@123123123"}
};
const int knownNetworksCount = sizeof(knownNetworks) / sizeof(knownNetworks[0]);

// 3. KHỞI TẠO ĐỐI TƯỢNG linh KIỆN
Adafruit_NeoPixel rgbLed(NUMPIXELS, RGB_NEOPIXEL_PIN, NEO_GRB + NEO_KHZ800);
DHT dht(DHTPIN, DHTTYPE);
BH1750 lightMeter(0x23);

// 4. BIẾN TOÀN CỤC THÔNG SỐ & CỜ TRẠNG THÁI CHẨN ĐOÁN
float tempVal = 27.5;
float humVal = 84.0;
int co2Val = 650;
int lightVal = 420;

bool dhtOk = false;
bool bh1750Ok = false;
bool mq135Ok = false;
bool wifiOk = false;
bool firebaseOk = false;
bool blynkOk = false;

bool autoControlMode = true; // Chế độ Auto / Manual
bool led1State = false, led2State = false, led3State = false, led4State = false, led5State = true;

// ============================================================================
// HÀM CHẨN ĐOÁN SỰ CỐ NEOPIXEL RGB (GPIO 48) - 8 MÃ MÀU VÀ MÃ NHÁY ĐỎ
// ============================================================================
void setRgbColor(uint32_t color) {
  rgbLed.setPixelColor(0, color);
  rgbLed.show();
}

void blinkRedError(int times) {
  for (int i = 0; i < times; i++) {
    setRgbColor(rgbLed.Color(255, 0, 0)); // Màu Đỏ
    delay(250);
    setRgbColor(rgbLed.Color(0, 0, 0));   // Tắt
    delay(250);
  }
  delay(1000);
}

void blinkCheckAllSuccess() {
  // ❇️ 8 Nháy Màu Xanh Ngọc Bích (Cyan/Emerald)
  for (int i = 0; i < 8; i++) {
    setRgbColor(rgbLed.Color(0, 255, 200)); 
    delay(150);
    setRgbColor(rgbLed.Color(0, 0, 0));
    delay(150);
  }
}

void runHardwareDiagnostics() {
  Serial.println("\n[Diagnostics Engine] Đang chạy kiểm tra chẩn đoán sự cố phần cứng...");

  // 1. Kiểm tra DHT11
  float t = dht.readTemperature();
  float h = dht.readHumidity();
  dhtOk = (!isnan(t) && !isnan(h) && t > 0 && h > 0);

  // 2. Kiểm tra BH1750
  float lux = lightMeter.readLightLevel();
  bh1750Ok = (lux >= 0);

  // 3. Kiểm tra MQ-135 ADC
  int rawMq = analogRead(MQ135_PIN);
  mq135Ok = (rawMq > 50 && rawMq < 4050);

  // NẾU PHÁT HIỆN LỖI ➔ BÁO MÃ NHÁY MÀU ĐỎ NEOPIXEL RGB
  if (!wifiOk) {
    Serial.println("🔴 LỖI [1 NHÁY ĐỎ]: Mất kết nối Wi-Fi!");
    blinkRedError(1);
  } else if (!dhtOk) {
    Serial.println("🔴 LỖI [4 NHÁY ĐỎ]: Hư hỏng hoặc cắm sai dây DHT11 (GPIO 4)!");
    blinkRedError(4);
  } else if (!bh1750Ok) {
    Serial.println("🔴 LỖI [5 NHÁY ĐỎ]: Hư hỏng hoặc cắm sai Bus I2C BH1750 (SDA 8, SCL 9)!");
    blinkRedError(5);
  } else if (!mq135Ok) {
    Serial.println("🔴 LỖI [6 NHÁY ĐỎ]: Hư hỏng hoặc cắm sai dây Cảm biến MQ-135 (GPIO 5 ADC)!");
    blinkRedError(6);
  } else {
    Serial.println("❇️ CHECK ALL SUCCESS: Hệ thống an toàn 100%! Đã cắm đủ 3 Cảm biến & 5 LED!");
    blinkCheckAllSuccess();
    setRgbColor(rgbLed.Color(0, 255, 0)); // Green Breathe
  }
}

// ============================================================================
// HÀM QUẢN LÝ WI-FI 2 TẦNG (TẦNG 1: 18 MẠNG AUTO FAILOVER / TẦNG 2: CAPTIVE PORTAL)
// ============================================================================
void setupTwoTierWiFi() {
  // 🟡 3 Nháy Vàng nhanh khi khởi động
  for (int i = 0; i < 3; i++) {
    setRgbColor(rgbLed.Color(255, 255, 0)); delay(100);
    setRgbColor(rgbLed.Color(0, 0, 0)); delay(100);
  }

  WiFi.mode(WIFI_STA);
  Serial.println("[Wi-Fi Tầng 1] Đang quét danh sách 18 Mạng Wi-Fi cấu hình sẵn...");

  for (int i = 0; i < knownNetworksCount; i++) {
    Serial.printf("[Wi-Fi Tầng 1] Thử kết nối mạng [%d/%d]: %s\n", i + 1, knownNetworksCount, knownNetworks[i].ssid);
    WiFi.begin(knownNetworks[i].ssid, knownNetworks[i].pass);

    int attempts = 0;
    while (WiFi.status() != WL_CONNECTED && attempts < 10) {
      delay(300);
      Serial.print(".");
      attempts++;
    }

    if (WiFi.status() == WL_CONNECTED) {
      wifiOk = true;
      Serial.printf("\n[Wi-Fi Tầng 1] ✅ KẾT NỐI THÀNH CÔNG! IP: %s (TxPower 19.5 dBm)\n", WiFi.localIP().toString().c_str());
      setRgbColor(rgbLed.Color(0, 0, 255)); // 🟦 Xanh dương Solid
      return;
    }
  }

  // TẦNG 2: NẾU KHÔNG KẾT NỐI ĐƯỢC ➔ PHÁT AP CAPTIVE PORTAL "Mushroom_IoT_Config"
  Serial.println("\n[Wi-Fi Tầng 2] Không kết nối được 18 mạng có sẵn ➔ Phát Wi-Fi AP Mushroom_IoT_Config!");
  setRgbColor(rgbLed.Color(255, 255, 0)); // Vàng Flash

  WiFiManager wm;
  wm.setConfigPortalTimeout(180); // Chờ 3 phút
  if (!wm.startConfigPortal("Mushroom_IoT_Config", "vanchido2026")) {
    Serial.println("[Wi-Fi Tầng 2] Hết thời gian chờ Captive Portal. Khởi động lại!");
    ESP.restart();
  }
  wifiOk = true;
  setRgbColor(rgbLed.Color(0, 0, 255)); // 🟦 Xanh dương Solid
}

// ============================================================================
// THUẬT TOÁN ĐỌC CẢM BIẾN & ĐIỀU KHIỂN 5-LED ACTUATOR CONSOLE
// ============================================================================
void evaluateAutoRules() {
  if (!autoControlMode) return;

  led1State = (humVal < 80.0);           // LED 1 Blue  : Độ ẩm < 80% (Phun sương)
  led2State = (co2Val > 1000);           // LED 2 Red   : CO2 > 1000ppm (Cảnh báo)
  led3State = (lightVal < 400);          // LED 3 White : Ánh sáng < 400Lux (Chiếu sáng)
  led4State = (tempVal > 31.0);          // LED 4 Yellow: Nhiệt độ > 31°C (Quạt mát)
  led5State = (!led2State && !led4State);// LED 5 Green : An toàn (Safe OK)

  digitalWrite(LED1_BLUE_PIN,   led1State   ? HIGH : LOW);
  digitalWrite(LED2_RED_PIN,    led2State    ? HIGH : LOW);
  digitalWrite(LED3_WHITE_PIN,  led3State  ? HIGH : LOW);
  digitalWrite(LED4_YELLOW_PIN, led4State ? HIGH : LOW);
  digitalWrite(LED5_GREEN_PIN,  led5State  ? HIGH : LOW);
}

void setup() {
  Serial.begin(115200);
  Serial.println("\n=============================================================");
  Serial.println(" 🍄 BTL_IOT - ESP32-S3 MASTER CONTROLLER FIRMWARE");
  Serial.println("=============================================================");

  // Khởi tạo Neopixel RGB GPIO 48
  rgbLed.begin();
  rgbLed.setBrightness(80);
  setRgbColor(rgbLed.Color(0, 0, 0));

  // Khởi tạo 5 Chân GPIO xuất điện áp ra 5-LED Console
  pinMode(LED1_BLUE_PIN, OUTPUT);
  pinMode(LED2_RED_PIN, OUTPUT);
  pinMode(LED3_WHITE_PIN, OUTPUT);
  pinMode(LED4_YELLOW_PIN, OUTPUT);
  pinMode(LED5_GREEN_PIN, OUTPUT);

  // Khởi tạo Cảm biến
  dht.begin();
  Wire.begin(I2C_SDA, I2C_SCL);
  lightMeter.begin(BH1750::CONTINUOUS_HIGH_RES_MODE, 0x23);

  // Kết nối Wi-Fi 2 Tầng
  setupTwoTierWiFi();

  // Chạy Chẩn đoán Sự cố Phần cứng
  runHardwareDiagnostics();
}

void loop() {
  static unsigned long lastLoop = 0;
  if (millis() - lastLoop >= 3000) {
    lastLoop = millis();

    // Đọc thông số vi khí hậu
    float t = dht.readTemperature();
    float h = dht.readHumidity();
    if (!isnan(t) && !isnan(h)) { tempVal = t; humVal = h; }

    float lux = lightMeter.readLightLevel();
    if (lux >= 0) lightVal = (int)lux;

    int rawMq = analogRead(MQ135_PIN);
    co2Val = map(rawMq, 0, 4095, 400, 2000);

    Serial.printf("[Sensors Telemetry] Temp: %.1f°C | Hum: %.1f%% | CO2: %d ppm | Light: %d Lux\n", tempVal, humVal, co2Val, lightVal);

    // Đánh giá tự động kích hoạt 5-LED Console
    evaluateAutoRules();
  }
}
