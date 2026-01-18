
import React, { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Html } from '@react-three/drei';
import * as THREE from 'three';

// Defining R3F elements as constants to avoid "Property does not exist on type 'JSX.IntrinsicElements'" errors
// in environments where @react-three/fiber type augmentation is not picked up correctly.
const Group = 'group' as any;
const Mesh = 'mesh' as any;
const IcosahedronGeometry = 'icosahedronGeometry' as any;
const MeshStandardMaterial = 'meshStandardMaterial' as any;
const SphereGeometry = 'sphereGeometry' as any;
const Points = 'points' as any;
const PointsMaterial = 'pointsMaterial' as any;
const AmbientLight = 'ambientLight' as any;
const PointLight = 'pointLight' as any;

const Loader = () => (
  <Html center>
    <div className="flex flex-col items-center gap-4 bg-slate-900/80 p-6 rounded-2xl backdrop-blur-md border border-white/5">
       <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent animate-spin rounded-full" />
       <span className="text-cyan-500 font-mono text-[10px] uppercase tracking-widest">Initialising 3D Scene</span>
    </div>
  </Html>
);

const GlobeMesh = () => {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHover] = useState(false);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.003;
      const { x, y } = state.mouse;
      const targetRotationX = -y * 0.4;
      const targetRotationY = x * 0.4;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.05);
    }
    
    if (meshRef.current) {
         const targetScale = hovered ? 1.3 : 1.1;
         meshRef.current.scale.x = THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.1);
         meshRef.current.scale.y = THREE.MathUtils.lerp(meshRef.current.scale.y, targetScale, 0.1);
         meshRef.current.scale.z = THREE.MathUtils.lerp(meshRef.current.scale.z, targetScale, 0.1);
    }
  });

  return (
    <Group ref={groupRef}>
      <Mesh ref={meshRef} onPointerOver={() => setHover(true)} onPointerOut={() => setHover(false)}>
        <IcosahedronGeometry args={[1.8, 2]} />
        <MeshStandardMaterial 
            color={hovered ? "#22d3ee" : "#4f46e5"} 
            wireframe 
            transparent
            opacity={0.7}
        />
      </Mesh>
      
      <Mesh>
        <SphereGeometry args={[1.2, 32, 32]} />
        <MeshStandardMaterial 
            color="#0f172a" 
            emissive="#1e1b4b"
            roughness={0.1}
            metalness={0.9}
        />
      </Mesh>
      
       <Points>
        <SphereGeometry args={[2.5, 32, 32]} />
        <PointsMaterial color="#ffffff" size={0.015} transparent opacity={0.3} />
      </Points>
    </Group>
  );
};

const Project3D = () => {
  return (
    <div className="h-full w-full">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 2]}>
        <Suspense fallback={<Loader />}>
          <AmbientLight intensity={0.6} />
          <PointLight position={[10, 10, 10]} intensity={1.5} color="#06b6d4" />
          <PointLight position={[-10, -10, -10]} intensity={0.8} color="#a855f7" />
          
          <GlobeMesh />
          
          <Stars radius={100} depth={50} count={1200} factor={4} saturation={0} fade speed={1} />
          <OrbitControls enableZoom={false} enablePan={false} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Project3D;
