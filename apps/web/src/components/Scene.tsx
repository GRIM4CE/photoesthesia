import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { LightMesh } from './LightMesh';

export function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <LightMesh />
      <OrbitControls />
    </Canvas>
  );
}
