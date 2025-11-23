import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';

interface AtomModelProps {
  isActive?: boolean;
}

export function AtomModel({ isActive = false }: AtomModelProps) {
  const groupRef = useRef<Group>(null);
  const orbit1Ref = useRef<Group>(null);
  const orbit2Ref = useRef<Group>(null);
  const orbit3Ref = useRef<Group>(null);

  useFrame((state) => {
    const speed = isActive ? 2 : 1;
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.2 * speed;
    }
    if (orbit1Ref.current) {
      orbit1Ref.current.rotation.z = state.clock.getElapsedTime() * 1 * speed;
    }
    if (orbit2Ref.current) {
      orbit2Ref.current.rotation.z = state.clock.getElapsedTime() * -1.5 * speed;
    }
    if (orbit3Ref.current) {
      orbit3Ref.current.rotation.z = state.clock.getElapsedTime() * 2 * speed;
    }
  });

  const primaryColor = '#FF6250';
  const secondaryColor = '#00CED1';
  const electronColor = '#FF6250';

  return (
    <group ref={groupRef}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial 
          color={primaryColor} 
          metalness={0.9} 
          roughness={0.1} 
          emissive={primaryColor} 
          emissiveIntensity={isActive ? 0.8 : 0.3} 
        />
      </mesh>

      <group ref={orbit1Ref} rotation={[0, 0, 0]}>
        <mesh position={[0, 0, 0]}>
          <torusGeometry args={[2, 0.05, 16, 100]} />
          <meshStandardMaterial 
            color={secondaryColor} 
            metalness={0.7} 
            roughness={0.2}
            emissive={secondaryColor}
            emissiveIntensity={isActive ? 0.4 : 0.1}
          />
        </mesh>
        <mesh position={[2, 0, 0]}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial 
            color={electronColor} 
            metalness={0.8} 
            roughness={0.2}
            emissive={electronColor}
            emissiveIntensity={isActive ? 0.8 : 0.3}
          />
        </mesh>
      </group>

      <group ref={orbit2Ref} rotation={[Math.PI / 3, 0, Math.PI / 4]}>
        <mesh position={[0, 0, 0]}>
          <torusGeometry args={[1.5, 0.05, 16, 100]} />
          <meshStandardMaterial 
            color={secondaryColor} 
            metalness={0.7} 
            roughness={0.2}
            emissive={secondaryColor}
            emissiveIntensity={isActive ? 0.4 : 0.1}
          />
        </mesh>
        <mesh position={[1.5, 0, 0]}>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshStandardMaterial 
            color={electronColor} 
            metalness={0.8} 
            roughness={0.2}
            emissive={electronColor}
            emissiveIntensity={isActive ? 0.8 : 0.3}
          />
        </mesh>
      </group>

      <group ref={orbit3Ref} rotation={[-Math.PI / 3, 0, -Math.PI / 4]}>
        <mesh position={[0, 0, 0]}>
          <torusGeometry args={[2.5, 0.05, 16, 100]} />
          <meshStandardMaterial 
            color={secondaryColor} 
            metalness={0.7} 
            roughness={0.2}
            emissive={secondaryColor}
            emissiveIntensity={isActive ? 0.4 : 0.1}
          />
        </mesh>
        <mesh position={[2.5, 0, 0]}>
          <sphereGeometry args={[0.18, 16, 16]} />
          <meshStandardMaterial 
            color={electronColor} 
            metalness={0.8} 
            roughness={0.2}
            emissive={electronColor}
            emissiveIntensity={isActive ? 0.8 : 0.3}
          />
        </mesh>
      </group>
    </group>
  );
}
