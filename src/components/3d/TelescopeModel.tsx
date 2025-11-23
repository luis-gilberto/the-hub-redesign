import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh, Group } from 'three';

interface TelescopeModelProps {
  isActive?: boolean;
}

export function TelescopeModel({ isActive = false }: TelescopeModelProps) {
  const groupRef = useRef<Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * (isActive ? 0.3 : 0.15);
    }
  });

  const tealColor = '#00CED1';
  const coralColor = '#F96F6E';
  const silverColor = '#C0C0C0';

  return (
    <group ref={groupRef}>
      {/* Tripod base */}
      <mesh position={[0, -2, 0]}>
        <cylinderGeometry args={[0.8, 0.8, 0.2, 32]} />
        <meshStandardMaterial 
          color="#2a2a2a"
          metalness={0.6}
          roughness={0.4}
        />
      </mesh>

      {/* Tripod legs */}
      {[0, 120, 240].map((angle, i) => (
        <mesh
          key={i}
          position={[
            Math.cos((angle * Math.PI) / 180) * 0.4,
            -1.5,
            Math.sin((angle * Math.PI) / 180) * 0.4,
          ]}
          rotation={[0, 0, Math.PI / 8]}
        >
          <cylinderGeometry args={[0.08, 0.08, 1.2, 16]} />
          <meshStandardMaterial 
            color="#2a2a2a"
            metalness={0.6}
            roughness={0.4}
          />
        </mesh>
      ))}

      {/* Mount/pivot */}
      <mesh position={[0, -0.8, 0]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial 
          color={silverColor}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>

      {/* Main telescope tube - horizontal */}
      <mesh position={[1.5, -0.8, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.4, 0.45, 3.5, 32]} />
        <meshStandardMaterial 
          color={tealColor}
          metalness={0.6}
          roughness={0.4}
          emissive={tealColor}
          emissiveIntensity={isActive ? 0.3 : 0.1}
        />
      </mesh>

      {/* Decorative bands on main tube */}
      {[0.5, 1.5, 2.5].map((offset, i) => (
        <mesh key={i} position={[offset, -0.8, 0]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.43, 0.43, 0.12, 32]} />
          <meshStandardMaterial 
            color={silverColor}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      ))}

      {/* Eyepiece (back end) */}
      <mesh position={[-0.3, -0.8, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.25, 0.3, 0.6, 32]} />
        <meshStandardMaterial 
          color="#2a2a2a"
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>

      {/* Front lens housing */}
      <mesh position={[3.3, -0.8, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.48, 0.45, 0.3, 32]} />
        <meshStandardMaterial 
          color={silverColor}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Front lens */}
      <mesh position={[3.45, -0.8, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.42, 0.42, 0.05, 32]} />
        <meshPhysicalMaterial
          color={coralColor}
          metalness={0.1}
          roughness={0.05}
          transparent
          opacity={0.7}
          transmission={0.9}
          thickness={0.2}
          emissive={coralColor}
          emissiveIntensity={isActive ? 0.4 : 0.15}
        />
      </mesh>

      {/* Focus knobs on side */}
      {[-0.3, 0.3].map((offset, i) => (
        <mesh key={i} position={[1.5, -0.8 + offset, 0.45]}>
          <cylinderGeometry args={[0.1, 0.1, 0.12, 16]} />
          <meshStandardMaterial 
            color={silverColor}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* Finder scope on top */}
      <mesh position={[1.2, -0.3, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 1.2, 16]} />
        <meshStandardMaterial 
          color="#2a2a2a"
          metalness={0.6}
          roughness={0.4}
        />
      </mesh>
    </group>
  );
}
