import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface LetterProps {
  onOpen: () => void;
  isOpen: boolean;
}

const FLAP_PINK = '#ffb3c1';
const FLAP_LIGHT = '#ffccd5';
const PAPER = '#fffaf7';
const BACK = '#ffe8ee';

export const Letter = ({ onOpen, isOpen }: LetterProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const flapRef = useRef<THREE.Group>(null);
  const paperRef = useRef<THREE.Group>(null);

  const flapShape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-2.05, 0);
    s.lineTo(2.05, 0);
    s.lineTo(0, -1.6);
    s.lineTo(-2.05, 0);
    return s;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current || !flapRef.current || !paperRef.current) return;

    const t = state.clock.elapsedTime;

    if (!isOpen) {
      groupRef.current.position.y = Math.sin(t * 1.2) * 0.08;
      groupRef.current.rotation.y = Math.sin(t * 0.4) * 0.08;
    } else {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -0.15, delta * 2);
    }

    const targetFlapRotation = isOpen ? -Math.PI * 0.88 : 0;
    flapRef.current.rotation.x = THREE.MathUtils.lerp(
      flapRef.current.rotation.x,
      targetFlapRotation,
      delta * 4
    );

    if (isOpen && Math.abs(flapRef.current.rotation.x) > 0.5) {
      paperRef.current.position.y = THREE.MathUtils.lerp(paperRef.current.position.y, 2.5, delta * 2);
      paperRef.current.scale.setScalar(THREE.MathUtils.lerp(paperRef.current.scale.x, 1, delta * 2));
    } else if (!isOpen) {
      paperRef.current.position.y = THREE.MathUtils.lerp(paperRef.current.position.y, 0, delta * 5);
      paperRef.current.scale.setScalar(THREE.MathUtils.lerp(paperRef.current.scale.x, 0.1, delta * 5));
    }
  });

  return (
    <group
      ref={groupRef}
      onClick={onOpen}
      onPointerOver={() => {
        if (!isOpen) document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'default';
      }}
    >
      {/* Back (inside envelope) */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[4.1, 2.6, 0.05]} />
        <meshStandardMaterial color={BACK} roughness={0.9} metalness={0} />
      </mesh>

      {/* Paper that slides out */}
      <group ref={paperRef} position={[0, 0, 0.06]} scale={0.1}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[3.8, 2.4, 0.02]} />
          <meshStandardMaterial color={PAPER} roughness={0.95} metalness={0} />
        </mesh>
      </group>

      {/* Side flaps (triangles) */}
      <mesh position={[-1.025, 0, 0.15]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={new Float32Array([-1.025, 1.3, 0, 1.025, 0, 0, -1.025, -1.3, 0])}
            count={3}
            itemSize={3}
          />
        </bufferGeometry>
        <meshStandardMaterial color={FLAP_LIGHT} side={THREE.DoubleSide} roughness={0.85} />
      </mesh>
      <mesh position={[1.025, 0, 0.15]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={new Float32Array([1.025, 1.3, 0, -1.025, 0, 0, 1.025, -1.3, 0])}
            count={3}
            itemSize={3}
          />
        </bufferGeometry>
        <meshStandardMaterial color={FLAP_LIGHT} side={THREE.DoubleSide} roughness={0.85} />
      </mesh>

      {/* Bottom flap */}
      <mesh position={[0, -0.65, 0.2]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={new Float32Array([-2.05, -0.65, 0, 2.05, -0.65, 0, 0, 0.65, 0])}
            count={3}
            itemSize={3}
          />
        </bufferGeometry>
        <meshStandardMaterial color={FLAP_PINK} side={THREE.DoubleSide} roughness={0.85} />
      </mesh>

      {/* Top flap (animated) */}
      <group ref={flapRef} position={[0, 1.3, 0.1]}>
        <mesh rotation={[Math.PI, 0, 0]} position={[0, 0, 0]}>
          <shapeGeometry args={[flapShape]} />
          <meshStandardMaterial color={FLAP_LIGHT} side={THREE.DoubleSide} roughness={0.85} />
        </mesh>
      </group>

      {/* Wax seal */}
      {!isOpen && (
        <group position={[0, 0, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh>
            <cylinderGeometry args={[0.26, 0.26, 0.05, 32]} />
            <meshStandardMaterial
              color="#a0152e"
              roughness={0.4}
              metalness={0.1}
              emissive="#2d0509"
            />
          </mesh>
          <mesh position={[0, 0, 0.026]}>
            <circleGeometry args={[0.2, 32]} />
            <meshStandardMaterial
              color="#a0152e"
              roughness={0.5}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      )}
    </group>
  );
};
