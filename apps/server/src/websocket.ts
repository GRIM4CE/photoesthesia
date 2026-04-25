import { WebSocketServer, WebSocket } from 'ws';
import type { ServerMessage } from '@photoesthesia/types';

export class WebSocketBroadcaster {
  private wss: WebSocketServer;

  constructor(port: number) {
    this.wss = new WebSocketServer({ port });

    this.wss.on('connection', (ws) => {
      console.log(`Client connected (total: ${this.clientCount})`);

      ws.on('close', () => {
        console.log(`Client disconnected (total: ${this.clientCount})`);
      });
    });
  }

  broadcast(message: ServerMessage): void {
    const data = JSON.stringify(message);
    this.wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(data);
      }
    });
  }

  get clientCount(): number {
    return this.wss.clients.size;
  }

  close(): void {
    this.wss.close();
  }
}
