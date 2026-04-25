import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useLightStore } from '../hooks/useLightData';
import type { Mesh, Vector3 } from 'three';

/**
 * A mesh that responds to light data:
 * - Scale pulses with light intensity
 * - Color shifts based on light value
 * - Rotation speed increases with brightness
 */
export function LightMesh() {
  const meshRef = useRef<Mesh>(null);
  const current = useLightStore((s) => s.current);

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    const n = current?.normalized ?? 0;

    const targetScale = 1 + n;
    meshRef.current.scale.lerp(
      { x: targetScale, y: targetScale, z: targetScale } as Vector3,
      0.1
    );

    meshRef.current.rotation.y += delta * (0.5 + n * 2);
    meshRef.current.rotation.x += delta * 0.3;
  });

  const hue = current ? current.normalized * 0.15 : 0;
  const lightness = current ? 0.3 + current.normalized * 0.4 : 0.3;

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1, 2]} />
      <meshStandardMaterial
        color={`hsl(${hue * 360}, 80%, ${lightness * 100}%)`}
        wireframe
      />
    </mesh>
  );
}
