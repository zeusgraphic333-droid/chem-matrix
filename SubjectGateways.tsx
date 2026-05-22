import React, { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial, Environment, Sparkles, Torus } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

// --- Awwwards-Level 3D Component ---
function AlchemyCore({ isHovered }: { isHovered: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!groupRef.current || !innerCoreRef.current || !ring1Ref.current || !ring2Ref.current) return;
    const t = state.clock.elapsedTime;
    const speed = isHovered ? 1.5 : 0.3;

    groupRef.current.position.y = Math.sin(t * 1.5) * 0.15;
    groupRef.current.rotation.y += delta * speed * 0.5;

    const scale = 1 + Math.sin(t * 3) * 0.1;
    innerCoreRef.current.scale.set(scale, scale, scale);
    innerCoreRef.current.rotation.x -= delta * speed * 2;
    innerCoreRef.current.rotation.y += delta * speed * 1.5;

    ring1Ref.current.rotation.x += delta * speed * 1.5;
    ring1Ref.current.rotation.y -= delta * speed * 2.1;
    ring2Ref.current.rotation.y += delta * speed * 1.8;
    ring2Ref.current.rotation.z -= delta * speed * 1.3;
  });

  return (
    <group ref={groupRef} scale={[1.8, 1.8, 1.8]}>
      <mesh ref={innerCoreRef}>
        <icosahedronGeometry args={[0.3, 1]} />
        <meshStandardMaterial color="#00ffcc" emissive="#00ffcc" emissiveIntensity={isHovered ? 6 : 2} wireframe />
      </mesh>

      <mesh ref={ring1Ref}>
        <torusGeometry args={[0.9, 0.008, 16, 100]} />
        <meshStandardMaterial color="#ff00ff" emissive="#ff00ff" emissiveIntensity={isHovered ? 4 : 1.5} />
      </mesh>
      <mesh ref={ring2Ref}>
        <torusGeometry args={[1.1, 0.005, 16, 100]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} />
      </mesh>

      <mesh>
        <octahedronGeometry args={[0.7, 0]} />
        <MeshTransmissionMaterial backside thickness={0.8} chromaticAberration={0.4} transmission={1} clearcoat={1} color="#ff00ff" resolution={256} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.5, 0]} />
        <MeshTransmissionMaterial backside thickness={2.0} chromaticAberration={0.2} anisotropicBlur={0.3} transmission={1} clearcoat={1} roughness={0.1} color="#e0ffff" resolution={256} />
      </mesh>

      <Sparkles count={300} scale={6} size={1.5} speed={0.6} opacity={isHovered ? 1 : 0.3} color="#00ffcc" />
      <Sparkles count={150} scale={4} size={2.5} speed={1.0} opacity={isHovered ? 0.8 : 0.2} color="#ff00ff" />
    </group>
  );
}

// --- Immersive Full-Screen Layout ---
export default function SubjectGateways({ onSelectQuiz }: { onSelectQuiz: (subject: 'chemistry') => void }) {
  const [hoveredCard, setHoveredCard] = useState<'chemistry' | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleSelect = (subject: 'chemistry') => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => onSelectQuiz(subject), 600);
  };

  return (
    <div className="absolute inset-0 z-20 w-full h-full overflow-hidden bg-black/60 backdrop-blur-sm">
      
      {/* FULL SCREEN 3D CANVAS */}
      <div className="absolute inset-0 z-0 opacity-90 pointer-events-none mix-blend-screen flex items-center justify-center lg:justify-end lg:pr-[10%]">
        <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.5]} className="w-full h-full">
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 10]} intensity={3} color="#ffffff" />
          <directionalLight position={[-10, -10, -10]} intensity={3} color="#00ffcc" />
          <Suspense fallback={null}>
            <Environment preset="city" />
            <AlchemyCore isHovered={hoveredCard === 'chemistry'} />
          </Suspense>
        </Canvas>
      </div>

      {/* FOREGROUND BRUTALIST UI */}
      <div className="relative z-10 w-full h-full p-6 md:p-12 lg:p-20 flex flex-col justify-between pointer-events-none">
        
        {/* Top HUD */}
        <div className="flex justify-between items-start w-full font-mono text-[10px] text-[#ff00ff] tracking-[0.3em] uppercase">
          <motion.span initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>Module // 01</motion.span>
          <motion.span initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>Synapse.Ready</motion.span>
        </div>

        {/* Bottom Split Layout */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between w-full mt-auto gap-12 lg:gap-0">
          
          {/* Left: Giant Typography */}
          <motion.div 
            className="flex-1 max-w-3xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
          >
            <h2 className="text-white/40 font-mono tracking-[0.4em] uppercase text-[10px] md:text-xs mb-4 ml-1">
              Data Assimilation Matrix
            </h2>
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[9rem] font-black text-white uppercase tracking-tighter leading-[0.9] mix-blend-difference drop-shadow-2xl">
              CHEM<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ffcc] to-[#ff00ff]">ISTRY</span>
            </h1>
          </motion.div>

          {/* Right: Interaction Area */}
          <motion.div 
            className="flex flex-col items-start lg:items-end gap-8 pointer-events-auto"
            onMouseEnter={() => setHoveredCard('chemistry')}
            onMouseLeave={() => setHoveredCard(null)}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
          >
            <p className="text-white/60 font-light text-sm md:text-base max-w-xs text-left lg:text-right border-l-2 lg:border-l-0 lg:border-r-2 border-[#00ffcc]/50 pl-4 lg:pl-0 lg:pr-4">
              Engage with therapeutic neural feedback. Master atomic bonds, industrial polymers, and quantum phenomena.
            </p>
            
            <button 
              onClick={() => handleSelect('chemistry')}
              className="relative group overflow-hidden px-10 py-5 bg-transparent border border-white/30 backdrop-blur-md hover:border-[#00ffcc] transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#00ffcc]/0 via-[#00ffcc]/10 to-[#00ffcc]/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              <span className="relative z-10 text-xs md:text-sm font-bold tracking-[0.3em] text-white uppercase group-hover:text-[#00ffcc] transition-colors duration-300">
                Execute Test
              </span>
            </button>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
