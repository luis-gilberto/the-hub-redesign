import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh, Group } from 'three';
import * as THREE from 'three';

interface CompassModelProps {
  isActive?: boolean;
}

export function CompassModel({ isActive = false }: CompassModelProps) {
  const groupRef = useRef<Group>(null);
  const starRef = useRef<Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * (isActive ? 0.3 : 0.15);
    }
    if (starRef.current) {
      starRef.current.rotation.y = state.clock.getElapsedTime() * (isActive ? 0.2 : 0.1);
    }
  });

  const coralColor = '#F96F6E';
  const tealColor = '#00CED1';

  // Create 8-point star shape
  const createStarShape = () => {
    const shape = new THREE.Shape();
    const outerRadius = 1.5;
    const innerRadius = 0.6;
    const points = 8;

    for (let i = 0; i < points * 2; i++) {
      const radius = i % 2 === 0 ? outerRadius : innerRadius;
      const angle = (i * Math.PI) / points;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      
      if (i === 0) {
        shape.moveTo(x, y);
      } else {
        shape.lineTo(x, y);
      }
    }
    shape.closePath();
    return shape;
  };

  return (
    <group ref={groupRef}>
      {/* Outer ring - dark background */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[2.5, 2.5, 0.4, 64]} />
        <meshStandardMaterial 
          color="#1a1a1a"
          metalness={0.6} 
          roughness={0.4}
        />
      </mesh>

      {/* Outer rim */}
      <mesh position={[0, 0, 0]}>
        <torusGeometry args={[2.5, 0.15, 16, 64]} />
        <meshStandardMaterial 
          color={coralColor}
          metalness={0.7}
          roughness={0.3}
          emissive={coralColor}
          emissiveIntensity={isActive ? 0.4 : 0.15}
        />
      </mesh>

      {/* Inner ring */}
      <mesh position={[0, 0, 0]}>
        <torusGeometry args={[2.0, 0.1, 16, 64]} />
        <meshStandardMaterial 
          color={coralColor}
          metalness={0.7}
          roughness={0.3}
          emissive={coralColor}
          emissiveIntensity={isActive ? 0.4 : 0.15}
        />
      </mesh>

      {/* 8-point star in center */}
      <group ref={starRef} position={[0, 0.25, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh>
          <extrudeGeometry 
            args={[
              createStarShape(), 
              { 
                depth: 0.2, 
                bevelEnabled: true, 
                bevelThickness: 0.05, 
                bevelSize: 0.05, 
                bevelSegments: 3 
              }
            ]} 
          />
          <meshStandardMaterial 
            color={coralColor}
            metalness={0.7}
            roughness={0.3}
            emissive={coralColor}
            emissiveIntensity={isActive ? 0.5 : 0.2}
          />
        </mesh>
      </group>

      {/* Center circle */}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.15, 32]} />
        <meshStandardMaterial 
          color={coralColor}
          metalness={0.8}
          roughness={0.2}
          emissive={coralColor}
          emissiveIntensity={isActive ? 0.6 : 0.25}
        />
      </mesh>

      {/* Cardinal letters N, E, S, W */}
      {[
        { angle: 0, pos: [0, 0.25, 2.2] },
        { angle: 90, pos: [2.2, 0.25, 0] },
        { angle: 180, pos: [0, 0.25, -2.2] },
        { angle: 270, pos: [-2.2, 0.25, 0] },
      ].map((dir, i) => (
        <mesh key={i} position={dir.pos as [number, number, number]}>
          <boxGeometry args={[0.3, 0.15, 0.1]} />
          <meshStandardMaterial 
            color={coralColor}
            metalness={0.7}
            roughness={0.3}
            emissive={coralColor}
            emissiveIntensity={isActive ? 0.5 : 0.2}
          />
        </mesh>
      ))}
    </group>
  );
}
