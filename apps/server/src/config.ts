import { DEFAULT_BAUD_RATE, DEFAULT_WS_PORT } from '@photoesthesia/data';

export const config = {
  serial: {
    port: process.env.SERIAL_PORT || '/dev/tty.usbserial-0001',
    baudRate: parseInt(process.env.BAUD_RATE || String(DEFAULT_BAUD_RATE), 10),
  },
  ws: {
    port: parseInt(process.env.WS_PORT || String(DEFAULT_WS_PORT), 10),
  },
};
