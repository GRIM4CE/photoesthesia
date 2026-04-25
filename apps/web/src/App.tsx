import { useCallback, useRef, useState } from 'react';
import { useWebSocket } from './hooks/useWebSocket';
import { useLightStore } from './hooks/useLightData';
import { Scene } from './components/Scene';
import { LightSynth } from './audio/synth';
import type { ServerMessage } from '@photoesthesia/types';
import { DEFAULT_WS_PORT } from '@photoesthesia/data';

const WS_URL = `ws://localhost:${DEFAULT_WS_PORT}`;

export function App() {
  const synthRef = useRef<LightSynth | null>(null);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const setData = useLightStore((s) => s.setData);
  const setConnected = useLightStore((s) => s.setConnected);
  const current = useLightStore((s) => s.current);
  const isConnected = useLightStore((s) => s.isConnected);

  const handleMessage = useCallback(
    (message: ServerMessage) => {
      if (message.type === 'light') {
        setData(message);
        synthRef.current?.update(message.normalized);
      } else if (message.type === 'status') {
        setConnected(message.connected);
      }
    },
    [setData, setConnected]
  );

  useWebSocket(WS_URL, handleMessage);

  const toggleAudio = async () => {
    if (audioEnabled) {
      synthRef.current?.stop();
      synthRef.current = null;
    } else {
      synthRef.current = new LightSynth();
      await synthRef.current.start();
    }
    setAudioEnabled(!audioEnabled);
  };

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#111' }}>
      <Scene />
      <div
        style={{
          position: 'absolute',
          top: 20,
          left: 20,
          color: 'white',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <button onClick={toggleAudio} style={{ marginBottom: 10 }}>
          {audioEnabled ? 'Stop Audio' : 'Start Audio'}
        </button>
        <p>Status: {isConnected ? 'Connected' : 'Disconnected'}</p>
        {current && (
          <p>
            Light: {Math.round(current.normalized * 100)}% (raw: {current.value}
            )
          </p>
        )}
      </div>
    </div>
  );
}
