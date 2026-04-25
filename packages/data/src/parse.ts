import type { RawSensorMessage, LightDataMessage } from '@photoesthesia/types';
import { normalize } from '@photoesthesia/utils';
import { SENSOR_MIN, SENSOR_MAX } from './constants.js';

/**
 * Parse a raw serial line into a RawSensorMessage.
 * Returns null if parsing fails.
 */
export function parseSerialMessage(line: string): RawSensorMessage | null {
  try {
    const parsed = JSON.parse(line.trim());
    if (
      typeof parsed.t === 'number' &&
      typeof parsed.v === 'number' &&
      typeof parsed.seq === 'number'
    ) {
      return parsed as RawSensorMessage;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Transform a raw sensor message into a normalized light data message.
 */
export function transformToLightMessage(
  raw: RawSensorMessage
): LightDataMessage {
  return {
    type: 'light',
    timestamp: Date.now(),
    deviceTimestamp: raw.t,
    value: raw.v,
    normalized: normalize(raw.v, SENSOR_MIN, SENSOR_MAX),
    sequence: raw.seq,
  };
}
