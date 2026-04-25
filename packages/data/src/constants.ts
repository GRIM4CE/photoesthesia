/** ESP32 12-bit ADC range */
export const SENSOR_MIN = 0;
export const SENSOR_MAX = 4095;

/** Default serial configuration */
export const DEFAULT_BAUD_RATE = 115200;

/** WebSocket configuration */
export const DEFAULT_WS_PORT = 8080;

/** Message types */
export const MESSAGE_TYPES = {
  LIGHT: 'light',
  STATUS: 'status',
  ERROR: 'error',
  CONFIG: 'config',
} as const;
