#include <Arduino.h>

// Pin configuration - adjust based on your wiring
const int LIGHT_PIN = 34;  // ADC pin for photoresistor

// Sampling configuration
const unsigned long SAMPLE_INTERVAL_MS = 16;  // ~60Hz
unsigned long lastSampleTime = 0;
uint32_t sequenceNumber = 0;

void setup() {
  Serial.begin(115200);

  // Wait for serial connection
  while (!Serial) {
    delay(10);
  }

  // Configure ADC
  analogReadResolution(12);  // 12-bit ADC (0-4095)
  analogSetAttenuation(ADC_11db);  // Full range 0-3.3V

  Serial.println("{\"type\":\"status\",\"message\":\"ESP32 ready\"}");
}

void loop() {
  unsigned long now = millis();

  if (now - lastSampleTime >= SAMPLE_INTERVAL_MS) {
    lastSampleTime = now;

    // Read light sensor (0-4095)
    int rawValue = analogRead(LIGHT_PIN);

    // Output as JSON line (newline-delimited)
    Serial.printf("{\"t\":%lu,\"v\":%d,\"seq\":%lu}\n",
                  now, rawValue, sequenceNumber++);
  }
}
