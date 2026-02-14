import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const Heart = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  const { heartShape, extrudeSettings } = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(0, -0.3, -0.6, -0.3, -0.6, 0);
    shape.bezierCurveTo(-0.6, 0.3, 0, 0.6, 0, 1);
    shape.bezierCurveTo(0, 0.6, 0.6, 0.3, 0.6, 0);
    shape.bezierCurveTo(0.6, -0.3, 0, -0.3, 0, 0);
    return {
      heartShape: shape,
      extrudeSettings: {
        depth: 0.4,
        bevelEnabled: true,
        bevelSegments: 6,
        steps: 2,
        bevelSize: 0.08,
        bevelThickness: 0.08,
      },
    };
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    const pulse = 1 + Math.sin(t * 3.5) * 0.08;
    meshRef.current.scale.setScalar(pulse);
    meshRef.current.rotation.y = t * 0.15;
    if (glowRef.current) {
      glowRef.current.scale.setScalar(pulse * 1.4);
      glowRef.current.rotation.y = meshRef.current.rotation.y;
    }
  });

  return (
    <group position={[0, 0, 0]} rotation={[0, 0, Math.PI]}>
      {/* Soft glow behind heart */}
      <mesh ref={glowRef} scale={1.4}>
        <extrudeGeometry args={[heartShape, { ...extrudeSettings, depth: 0.2, bevelEnabled: false }]} />
        <meshBasicMaterial
          color="#ff4d6d"
          transparent
          opacity={0.25}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh ref={meshRef}>
        <extrudeGeometry args={[heartShape, extrudeSettings]} />
        <meshStandardMaterial
          color="#ff4d6d"
          emissive="#c9184a"
          emissiveIntensity={0.35}
          roughness={0.25}
          metalness={0.15}
        />
      </mesh>
    </group>
  );
};
