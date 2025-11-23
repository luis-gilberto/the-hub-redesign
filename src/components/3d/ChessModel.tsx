import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh, Group } from 'three';

interface ChessModelProps {
  isActive?: boolean;
}

export function ChessModel({ isActive = false }: ChessModelProps) {
  const groupRef = useRef<Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * (isActive ? 0.4 : 0.2);
      groupRef.current.position.y = Math.sin(state.clock.getElapsedTime() * (isActive ? 2 : 1)) * 0.1;
    }
  });

  const coralColor = '#F96F6E';
  const tealColor = '#00CED1';
  const woodColor = '#8B4513';

  return (
    <group ref={groupRef}>
      {/* Base */}
      <mesh position={[0, -1.5, 0]}>
        <cylinderGeometry args={[1.2, 1.4, 0.4, 32]} />
        <meshStandardMaterial 
          color={woodColor}
          metalness={0.1}
          roughness={0.8}
        />
      </mesh>

      {/* Lower pedestal */}
      <mesh position={[0, -1, 0]}>
        <cylinderGeometry args={[0.9, 1.1, 0.6, 32]} />
        <meshStandardMaterial 
          color={coralColor}
          metalness={0.2}
          roughness={0.6}
          emissive={coralColor}
          emissiveIntensity={isActive ? 0.3 : 0.1}
        />
      </mesh>

      {/* Main body */}
      <mesh position={[0, -0.3, 0]}>
        <cylinderGeometry args={[0.7, 0.8, 1, 32]} />
        <meshStandardMaterial 
          color={coralColor}
          metalness={0.2}
          roughness={0.6}
          emissive={coralColor}
          emissiveIntensity={isActive ? 0.3 : 0.1}
        />
      </mesh>

      {/* Neck */}
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.5, 0.6, 0.6, 32]} />
        <meshStandardMaterial 
          color={coralColor}
          metalness={0.2}
          roughness={0.6}
          emissive={coralColor}
          emissiveIntensity={isActive ? 0.3 : 0.1}
        />
      </mesh>

      {/* Horse head - simplified knight shape */}
      {/* Head base */}
      <mesh position={[0, 1.2, 0.3]} rotation={[Math.PI / 6, 0, 0]}>
        <boxGeometry args={[0.8, 1.2, 0.6]} />
        <meshStandardMaterial 
          color={coralColor}
          metalness={0.2}
          roughness={0.6}
          emissive={coralColor}
          emissiveIntensity={isActive ? 0.3 : 0.1}
        />
      </mesh>

      {/* Snout */}
      <mesh position={[0, 1.0, 1.0]} rotation={[Math.PI / 3, 0, 0]}>
        <boxGeometry args={[0.6, 0.5, 0.8]} />
        <meshStandardMaterial 
          color={coralColor}
          metalness={0.2}
          roughness={0.6}
          emissive={coralColor}
          emissiveIntensity={isActive ? 0.3 : 0.1}
        />
      </mesh>

      {/* Ears */}
      <mesh position={[-0.3, 1.9, 0.2]}>
        <coneGeometry args={[0.15, 0.4, 8]} />
        <meshStandardMaterial 
          color={coralColor}
          metalness={0.2}
          roughness={0.6}
        />
      </mesh>
      <mesh position={[0.3, 1.9, 0.2]}>
        <coneGeometry args={[0.15, 0.4, 8]} />
        <meshStandardMaterial 
          color={coralColor}
          metalness={0.2}
          roughness={0.6}
        />
      </mesh>

      {/* Mane */}
      <mesh position={[0, 1.5, -0.2]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.9, 0.8, 0.3]} />
        <meshStandardMaterial 
          color={tealColor}
          metalness={0.3}
          roughness={0.7}
          emissive={tealColor}
          emissiveIntensity={isActive ? 0.2 : 0.05}
        />
      </mesh>

      {/* Eye detail */}
      <mesh position={[-0.25, 1.3, 0.8]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial 
          color="#1a1a1a"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      <mesh position={[0.25, 1.3, 0.8]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial 
          color="#1a1a1a"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
    </group>
  );
}
