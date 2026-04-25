/**
 * Raw message from ESP32 over serial.
 * Compact keys to minimize serial bandwidth.
 */
export interface RawSensorMessage {
  /** Timestamp in milliseconds since ESP32 boot */
  t: number;
  /** Raw sensor value (0-4095 for 12-bit ADC) */
  v: number;
  /** Sequence number for detecting dropped messages */
  seq: number;
}

/**
 * Normalized light data message sent to WebSocket clients.
 */
export interface LightDataMessage {
  type: 'light';
  /** Server timestamp (Unix ms) */
  timestamp: number;
  /** Original ESP32 timestamp */
  deviceTimestamp: number;
  /** Raw sensor value (0-4095) */
  value: number;
  /** Normalized to 0-1 range */
  normalized: number;
  /** Sequence number */
  sequence: number;
}

/**
 * Server status message.
 */
export interface StatusMessage {
  type: 'status';
  /** Serial connection status */
  connected: boolean;
  /** Connected port name */
  port: string | null;
  /** Number of connected WebSocket clients */
  clientCount: number;
}

/**
 * Error message.
 */
export interface ErrorMessage {
  type: 'error';
  code: string;
  message: string;
}

/**
 * All possible messages from server to client.
 */
export type ServerMessage = LightDataMessage | StatusMessage | ErrorMessage;

/**
 * Client to server messages (for future expansion).
 */
export interface ClientConfigMessage {
  type: 'config';
}

export type ClientMessage = ClientConfigMessage;
