import { SerialReader } from './serial.js';
import { WebSocketBroadcaster } from './websocket.js';
import { config } from './config.js';
import type { StatusMessage, LightDataMessage } from '@photoesthesia/types';

const serial = new SerialReader(config.serial.port, config.serial.baudRate);
const broadcaster = new WebSocketBroadcaster(config.ws.port);

let isConnected = false;

serial.on('connected', (port: string) => {
  console.log(`Serial connected: ${port}`);
  isConnected = true;
  broadcastStatus();
});

serial.on('disconnected', () => {
  console.log('Serial disconnected, will retry...');
  isConnected = false;
  broadcastStatus();
});

serial.on('data', (message: LightDataMessage) => {
  broadcaster.broadcast(message);
});

serial.on('error', (err: Error) => {
  console.error('Serial error:', err.message);
});

function broadcastStatus(): void {
  const status: StatusMessage = {
    type: 'status',
    connected: isConnected,
    port: isConnected ? config.serial.port : null,
    clientCount: broadcaster.clientCount,
  };
  broadcaster.broadcast(status);
}

console.log(`WebSocket server starting on port ${config.ws.port}`);
serial.connect();

process.on('SIGINT', () => {
  console.log('\nShutting down...');
  serial.close();
  broadcaster.close();
  process.exit(0);
});
