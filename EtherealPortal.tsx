import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { EffectComposer, Bloom, Vignette, ChromaticAberration, Noise } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { motion } from 'motion/react';
import SubjectGateways from './SubjectGateways';
import TherapeuticQuiz from './TherapeuticQuiz';

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
uniform float u_time;
uniform vec2 u_mouse;
uniform vec2 u_resolution;
uniform float u_burst;
varying vec2 vUv;

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 = v - i + dot(i, C.xxx) ;
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute( permute( permute( i.z + vec4(0.0, i1.z, i2.z, 1.0 )) + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));
  float n_ = 0.142857142857;
  vec3  ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );
  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;
  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3) ) );
}

void main() {
  vec2 st = vUv;
  st.x *= u_resolution.x / u_resolution.y;
  float t = u_time * 0.15; 
  vec2 mouse = u_mouse * 0.05;
  vec2 pos = st - mouse;

  float n1 = snoise(vec3(pos * 2.0, t));
  float n2 = snoise(vec3(pos * 4.0 + n1 * 0.5, t * 1.2));
  float n3 = snoise(vec3(pos * 8.0 + n2 * 0.5, t * 1.5));
  float fluid = n1 * 0.5 + n2 * 0.25 + n3 * 0.125;
  fluid = fluid * 0.5 + 0.5;

  float contrastFluid = pow(fluid, 2.0); 

  // DYNAMIC CHROMATIC SHIFT
  float slowTime = u_time * 0.3;
  vec3 deepVoid = vec3(0.01, 0.01, 0.03); 
  
  // Color 1 shifts between Deep Blue, Teal, and Emerald
  vec3 color1 = vec3(
    0.1 + 0.1 * sin(slowTime),
    0.4 + 0.2 * cos(slowTime * 0.8),
    0.6 + 0.2 * sin(slowTime * 1.2)
  );
  
  // Color 2 shifts between Purple, Magenta, and Peach
  vec3 color2 = vec3(
    0.5 + 0.3 * cos(slowTime * 1.1),
    0.1 + 0.1 * sin(slowTime * 0.9),
    0.5 + 0.2 * cos(slowTime * 1.3)
  );

  vec3 color = mix(deepVoid, color1, smoothstep(0.1, 0.5, contrastFluid));
  color = mix(color, color2, smoothstep(0.5, 0.95, contrastFluid));

  float edge = smoothstep(0.85, 1.0, fluid);
  // Highlight shifts color slightly too
  vec3 highlightColor = vec3(0.8 + 0.2*sin(slowTime), 0.9, 1.0);
  vec3 highlight = highlightColor * edge * (0.6 + 0.4 * sin(u_time * 2.0)); 

  float burstProgress = 1.0 - u_burst;
  vec2 center = vec2(0.5);
  vec2 uvCorrected = vUv - center;
  uvCorrected.x *= u_resolution.x / u_resolution.y;
  float dist = length(uvCorrected);
  float ringWidth = 0.05 + 0.15 * burstProgress;
  float ring = smoothstep(burstProgress - ringWidth, burstProgress, dist) - smoothstep(burstProgress, burstProgress + ringWidth, dist);
  float centralGlow = smoothstep(0.5, 0.0, dist) * pow(u_burst, 2.0);
  vec3 burstFinal = highlightColor * (ring * u_burst * 2.0 + centralGlow * 3.0);

  gl_FragColor = vec4(color + highlight + burstFinal, 1.0);
}
`;

const auroraFragmentShader = `
uniform float u_time;
uniform vec2 u_resolution;
varying vec2 vUv;

float random(vec2 st) { return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123); }
float noise(vec2 st) {
    vec2 i = floor(st); vec2 f = fract(st);
    float a = random(i); float b = random(i + vec2(1.0, 0.0));
    float c = random(i + vec2(0.0, 1.0)); float d = random(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

void main() {
    vec2 st = vUv;
    st.x *= u_resolution.x / u_resolution.y;
    float t = u_time * 0.1;
    
    float q = noise(vec2(st.x * 2.0 + t, st.y * 3.0 - t));
    float aurora = noise(vec2(st.x * 4.0 - q + t, st.y * 5.0 + t));
    
    vec3 deepSpace = vec3(0.01, 0.03, 0.05);
    vec3 cyanGlow = vec3(0.0, 0.6, 0.7);
    vec3 purpleGlow = vec3(0.3, 0.1, 0.5);
    
    vec3 color = mix(deepSpace, purpleGlow, smoothstep(0.2, 0.8, q));
    color = mix(color, cyanGlow, smoothstep(0.4, 1.0, aurora) * 0.5);
    
    gl_FragColor = vec4(color, 1.0);
}
`;

function AuroraBackground() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { size, viewport } = useThree();

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.u_time.value = state.clock.elapsedTime;
      materialRef.current.uniforms.u_resolution.value.set(size.width, size.height);
    }
  });

  return (
    <mesh scale={[viewport.width * 1.5, viewport.height * 1.5, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={auroraFragmentShader}
        uniforms={{ u_time: { value: 0 }, u_resolution: { value: new THREE.Vector2() } }}
      />
    </mesh>
  );
}

export function AdvancedFluidScene({ burstRef }: { burstRef: React.MutableRefObject<number> }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { size, viewport } = useThree();
  const mouseRef = useRef(new THREE.Vector2(0, 0));
  const targetMouseRef = useRef(new THREE.Vector2(0, 0));

  const uniforms = useMemo(
    () => ({
      u_time: { value: 0 },
      u_mouse: { value: new THREE.Vector2(0, 0) },
      u_resolution: { value: new THREE.Vector2(size.width, size.height) },
      u_burst: { value: 0 },
    }),
    [size]
  );

  useFrame((state, delta) => {
    if (materialRef.current) {
      materialRef.current.uniforms.u_time.value = state.clock.elapsedTime;
      
      // Smooth mouse movement (heavy dampening)
      targetMouseRef.current.x = (state.pointer.x * viewport.width) / 2;
      targetMouseRef.current.y = (state.pointer.y * viewport.height) / 2;
      
      mouseRef.current.lerp(targetMouseRef.current, 0.015);
      
      materialRef.current.uniforms.u_mouse.value.copy(mouseRef.current);
      materialRef.current.uniforms.u_resolution.value.set(size.width, size.height);
      
      // Frame-rate independent decay for the burst effect
      burstRef.current = THREE.MathUtils.lerp(burstRef.current, 0, delta * 5.0);
      materialRef.current.uniforms.u_burst.value = burstRef.current;
    }
  });

  return (
    <>
      <mesh scale={[viewport.width, viewport.height, 1]}>
        <planeGeometry args={[1, 1]} />
        <shaderMaterial
          ref={materialRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
        />
      </mesh>
      <EffectComposer>
        <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} intensity={1.5} />
        <ChromaticAberration blendFunction={BlendFunction.NORMAL} offset={new THREE.Vector2(0.002, 0.002)} />
        <Noise opacity={0.03} blendFunction={BlendFunction.OVERLAY} />
        <Vignette eskil={false} offset={0.1} darkness={1.1} />
      </EffectComposer>
    </>
  );
}

export function PortalUI({ onBurst }: { onBurst: () => void }) {
  return (
    <div className="absolute inset-0 z-10 flex flex-col justify-between p-5 sm:p-8 md:p-12 overflow-hidden pointer-events-none">
      {/* Optimized Top HUD with Prominent Author Branding */}
      <div className="w-full flex justify-between items-start font-mono text-[10px] md:text-xs text-[#00ffcc]/50 tracking-[0.2em] uppercase mix-blend-screen">
        <div className="flex flex-col gap-1">
          <span>System.Core_v2.0</span>
          <span className="text-white font-bold tracking-[0.1em]">By Khalid Mohamed</span>
        </div>
        <div className="flex flex-col gap-1 text-right">
          <span>Subject: Advanced_Chemistry</span>
          <span>Status: <span className="text-[#00ffcc] animate-pulse">Online</span></span>
        </div>
      </div>

      {/* Fluid Responsive Center Layout */}
      <div className="flex-1 flex flex-col items-center justify-center relative w-full px-2">
        {/* Responsive Text Stroke */}
        <motion.div 
          className="absolute text-[22vw] lg:text-[18vw] font-black text-transparent uppercase tracking-tighter opacity-10 pointer-events-none select-none"
          style={{ WebkitTextStroke: '1px rgba(255,255,255,0.4)' }}
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.1 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
        >
          QUANTUM
        </motion.div>

        <motion.h1 
          className="relative text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black tracking-[0.15em] md:tracking-[0.2em] text-white uppercase text-center mix-blend-screen drop-shadow-[0_0_40px_rgba(0,255,204,0.4)] mb-8 md:mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.1 }}
        >
          ATOMICA
        </motion.h1>

        <motion.button
          onClick={onBurst}
          className="pointer-events-auto relative group overflow-hidden border border-white/20 bg-black/50 px-10 py-4 md:px-12 md:py-5 backdrop-blur-md transition-all duration-500 hover:border-[#00ffcc]"
          whileHover={{ scale: 1.02, boxShadow: "0 0 35px rgba(0,255,204,0.25)" }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="absolute inset-0 w-0 bg-[#00ffcc]/15 transition-all duration-500 ease-out group-hover:w-full" />
          <span className="relative z-10 text-xs md:text-sm font-bold tracking-[0.3em] text-white uppercase group-hover:text-[#00ffcc] transition-colors duration-300">
            Initiate Sequence
          </span>
        </motion.button>
      </div>
      
      {/* Empty buffer to maintain flex layout structure safely without lower text */}
      <div className="w-full h-2 pointer-events-none" />
    </div>
  );
}

export default function EtherealPortal() {
  const burstRef = useRef(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [activeView, setActiveView] = useState<'portal' | 'gateways' | 'quiz'>('portal');
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const handleBurst = () => {
    burstRef.current = 1.0;
    
    if (audioRef.current) {
      audioRef.current.volume = 0.25; // Adjusted volume for optimal immersive ambient experience
      audioRef.current.play()
        .then(() => setIsMusicPlaying(true))
        .catch((e) => console.log("Audio autoplay blocked by browser, waiting for user interaction.", e));
    }

    setTimeout(() => {
      setActiveView('gateways');
      burstRef.current = 0; // FORCE RESET GLOW
    }, 1200); // Wait for the burst effect to expand before transitioning
  };

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch((e) => console.log(e));
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-black font-sans">
      <audio ref={audioRef} src="https://raw.githubusercontent.com/zeusgraphic333-droid/chem-matrix/main/Innerbloom%20(1).mp3" loop />
      
      {activeView !== 'portal' && (
        <button
          onClick={toggleAudio}
          className="absolute top-4 right-4 md:top-8 md:right-8 z-50 p-3 rounded-full bg-black/40 border border-[#00ffcc]/30 text-[#00ffcc] backdrop-blur-md hover:bg-[#00ffcc]/10 transition-colors"
        >
          {isMusicPlaying ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>
          )}
        </button>
      )}

      <Canvas
        camera={{ position: [0, 0, 1] }}
        gl={{ antialias: false, powerPreference: "high-performance" }}
        dpr={[1, 1.5]}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}
      >
        {/* Dynamic Scene Switching */}
        {activeView === 'quiz' ? (
          <AuroraBackground />
        ) : (
          <AdvancedFluidScene burstRef={burstRef} />
        )}
      </Canvas>
      
      {/* UI Overlays */}
      <div className="relative z-10 w-full h-full pointer-events-none">
        <div className="pointer-events-auto w-full h-full">
          {activeView === 'portal' && <PortalUI onBurst={handleBurst} />}
          {activeView === 'gateways' && <SubjectGateways onSelectQuiz={() => setActiveView('quiz')} />}
          {activeView === 'quiz' && <TherapeuticQuiz subject="chemistry" onReturn={() => setActiveView('gateways')} />}
        </div>
      </div>
    </main>
  );
}
