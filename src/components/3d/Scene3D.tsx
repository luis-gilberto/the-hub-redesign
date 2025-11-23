import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { CompassModel } from './CompassModel';
import { ChessModel } from './ChessModel';
import { TelescopeModel } from './TelescopeModel';
import { AtomModel } from './AtomModel';

interface Scene3DProps {
  model: 'compass' | 'chess' | 'telescope' | 'atom';
  isActive?: boolean;
}

export function Scene3D({ model, isActive = false }: Scene3DProps) {
  return (
    <div className="w-full h-full">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
        />
        
        <ambientLight intensity={isActive ? 2.2 : 1.5} />
        <directionalLight position={[10, 10, 5]} intensity={isActive ? 3.5 : 2.2} castShadow />
        <directionalLight position={[-10, -10, -5]} intensity={isActive ? 2.5 : 1.5} />
        <pointLight position={[0, 0, 5]} intensity={isActive ? 2.5 : 1.2} color="#F96F6E" />
        <pointLight position={[5, 5, 5]} intensity={isActive ? 1.8 : 0.8} color="#00CED1" />
        <pointLight position={[-5, -5, 5]} intensity={isActive ? 1.8 : 0.8} color="#F96F6E" />
        <spotLight position={[0, 10, 0]} intensity={isActive ? 1.5 : 0.8} angle={0.6} penumbra={0.5} color="#ffffff" />
        <hemisphereLight intensity={isActive ? 1.2 : 0.8} groundColor="#00CED1" />

        {model === 'compass' && <CompassModel isActive={isActive} />}
        {model === 'chess' && <ChessModel isActive={isActive} />}
        {model === 'telescope' && <TelescopeModel isActive={isActive} />}
        {model === 'atom' && <AtomModel isActive={isActive} />}
      </Canvas>
    </div>
  );
}
