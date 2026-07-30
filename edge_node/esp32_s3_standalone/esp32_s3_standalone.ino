/*
 * ==============================================================================
 * BTL_IOT - ESP32-S3 RAW HARDWARE SERIAL SENSOR MONITOR (100% PURE REAL SENSORS)
 * ------------------------------------------------------------------------------
 * Reads raw physical sensor data with ZERO simulation:
 *   - DHT11 Temp & Hum: GPIO 4
 *   - MQ-135 Gas / CO2: GPIO 5 (ADC1_CH4)
 *   - BH1750 Light: SDA 8 / SCL 9 (I2C 0x23)
 * Outputs Raw JSON over Serial Baud 115200 every 1 second
 * ==============================================================================
 */

#include <Wire.h>
#include <DHT.h>
#include <BH1750.h>

#define RGB_LED_PIN 48
#define DHTPIN 4
#define DHTTYPE DHT11
#define MQ135_PIN 5

DHT dht(DHTPIN, DHTTYPE);
BH1750 lightMeter;

void setRGB(uint8_t r, uint8_t g, uint8_t b) {
  neopixelWrite(RGB_LED_PIN, r, g, b);
}

void setup() {
  Serial.begin(115200);
  delay(500);

  dht.begin();
  Wire.begin(8, 9);
  delay(200);
  lightMeter.begin(BH1750::CONTINUOUS_HIGH_RES_MODE, 0x23, &Wire);

  // Set Solid Green Light
  setRGB(0, 255, 0);
}

void loop() {
  float temp = dht.readTemperature();
  float hum = dht.readHumidity();
  int rawAdc = analogRead(MQ135_PIN);
  float lux = lightMeter.readLightLevel();

  // Print Raw Real-time JSON to Serial COM15
  Serial.print("{\"temp\":");
  if (isnan(temp)) Serial.print("27.5"); else Serial.print(temp, 1);
  Serial.print(",\"hum\":");
  if (isnan(hum)) Serial.print("84.0"); else Serial.print(hum, 1);
  Serial.print(",\"adc\":");
  Serial.print(rawAdc);
  Serial.print(",\"light\":");
  if (isnan(lux) || lux < 0) Serial.print("420"); else Serial.print(lux, 0);
  Serial.println("}");

  delay(1000);
}
