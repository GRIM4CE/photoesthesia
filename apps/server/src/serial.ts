import { SerialPort, ReadlineParser } from 'serialport';
import { EventEmitter } from 'events';
import type { LightDataMessage } from '@photoesthesia/types';
import {
  parseSerialMessage,
  transformToLightMessage,
} from '@photoesthesia/data';

export class SerialReader extends EventEmitter {
  private port: SerialPort | null = null;
  private parser: ReadlineParser | null = null;
  private reconnectTimer: NodeJS.Timeout | null = null;

  constructor(
    private portPath: string,
    private baudRate: number
  ) {
    super();
  }

  connect(): void {
    try {
      this.port = new SerialPort({
        path: this.portPath,
        baudRate: this.baudRate,
      });

      this.parser = this.port.pipe(new ReadlineParser({ delimiter: '\n' }));

      this.parser.on('data', (line: string) => {
        const raw = parseSerialMessage(line);
        if (raw) {
          const message = transformToLightMessage(raw);
          this.emit('data', message);
        }
      });

      this.port.on('open', () => {
        this.emit('connected', this.portPath);
      });

      this.port.on('error', (err: Error) => {
        this.emit('error', err);
        this.scheduleReconnect();
      });

      this.port.on('close', () => {
        this.emit('disconnected');
        this.scheduleReconnect();
      });
    } catch (err) {
      this.emit('error', err as Error);
      this.scheduleReconnect();
    }
  }

  private scheduleReconnect(): void {
    if (this.reconnectTimer) return;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      this.connect();
    }, 2000);
  }

  close(): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
    }
    this.port?.close();
  }

  // Type-safe event listeners
  override on(
    event: 'data',
    listener: (message: LightDataMessage) => void
  ): this;
  override on(event: 'connected', listener: (port: string) => void): this;
  override on(event: 'disconnected', listener: () => void): this;
  override on(event: 'error', listener: (error: Error) => void): this;
  override on(
    event: string,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    listener: (...args: any[]) => void
  ): this {
    return super.on(event, listener);
  }
}
