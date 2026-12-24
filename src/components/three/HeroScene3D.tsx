"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import type { Group, Mesh, Points } from "three";

const R = 1.42;

/** Crisp dot-matrix surface so the globe reads as a sphere, not a blob. */
function DotMatrix() {
 const ref = useRef<Points>(null);

 const positions = useMemo(() => {
 const N = 1100;
 const arr = new Float32Array(N * 3);
 const golden = Math.PI * (3 - Math.sqrt(5));
 for (let i = 0; i < N; i++) {
 const y = 1 - (i / (N - 1)) * 2;
 const r = Math.sqrt(Math.max(0, 1 - y * y));
 const theta = golden * i;
 arr[i * 3] = Math.cos(theta) * r * (R * 1.004);
 arr[i * 3 + 1] = y * (R * 1.004);
 arr[i * 3 + 2] = Math.sin(theta) * r * (R * 1.004);
 }
 return arr;
 }, []);

 useFrame((_, delta) => {
 if (ref.current) ref.current.rotation.y += delta * 0.05;
 });

 return (
 <points ref={ref}>
 <bufferGeometry>
 <bufferAttribute attach="attributes-position" args={[positions, 3]} />
 </bufferGeometry>
 <pointsMaterial size={0.028} color="#7CFAF4" sizeAttenuation transparent opacity={0.75} />
 </points>
 );
}

/** Solid core + glass shell: guarantees a clean circular silhouette. */
function GlobeCore() {
 const shell = useRef<Mesh>(null);
 useFrame((state, delta) => {
 if (!shell.current) return;
 shell.current.rotation.y += delta * 0.12;
 shell.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.12;
 });

 return (
 <group>
 <mesh>
 <sphereGeometry args={[R * 0.965, 64, 64]} />
 <meshPhysicalMaterial
 color="#0A6E78"
 emissive="#008B93"
 emissiveIntensity={0.3}
 roughness={0.24}
 metalness={0.42}
 clearcoat={0.7}
 clearcoatRoughness={0.25}
 transparent
 opacity={0.94}
 />
 </mesh>
 <mesh ref={shell}>
 <sphereGeometry args={[R * 1.02, 48, 48]} />
 <meshPhysicalMaterial
 color="#00E5DF"
 roughness={0.1}
 metalness={0}
 transmission={0.6}
 thickness={0.4}
 transparent
 opacity={0.16}
 side={2}
 />
 </mesh>
 </group>
 );
}

/** Latitude + longitude graticule lines. */
function Graticule() {
 const group = useRef<Group>(null);
 useFrame((_, delta) => {
 if (group.current) group.current.rotation.y += delta * 0.06;
 });

 const lats = [-0.78, -0.42, 0, 0.42, 0.78];

 return (
 <group ref={group}>
 {lats.map((yNorm, i) => {
 const y = yNorm * R;
 const r = Math.sqrt(Math.max(0.0001, R * R - y * y));
 return (
 <mesh key={`lat-${i}`} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
 <torusGeometry args={[r, 0.006, 6, 128]} />
 <meshBasicMaterial color="#00E5DF" transparent opacity={yNorm === 0 ? 0.55 : 0.3} />
 </mesh>
 );
 })}
 {Array.from({ length: 6 }, (_, i) => (
 <mesh key={`lon-${i}`} rotation={[0, (i * Math.PI) / 6, 0]}>
 <torusGeometry args={[R * 1.005, 0.005, 6, 128]} />
 <meshBasicMaterial color="#00C2B8" transparent opacity={0.28} />
 </mesh>
 ))}
 </group>
 );
}

/** Atmosphere halo, keeps the edge crisp against any background. */
function Atmosphere() {
 return (
 <group>
 <mesh>
 <sphereGeometry args={[R * 1.14, 48, 48]} />
 <meshBasicMaterial color="#00E5DF" transparent opacity={0.09} side={2} />
 </mesh>
 <mesh>
 <sphereGeometry args={[R * 1.26, 48, 48]} />
 <meshBasicMaterial color="#008B93" transparent opacity={0.05} side={2} />
 </mesh>
 </group>
 );
}

/** Tilted orbit rings with a travelling satellite. */
function Orbits() {
 const group = useRef<Group>(null);
 const sat = useRef<Mesh>(null);

 useFrame((state) => {
 const t = state.clock.elapsedTime;
 if (group.current) {
 group.current.rotation.z = t * 0.16;
 group.current.rotation.x = -0.42 + Math.sin(t * 0.2) * 0.08;
 }
 if (sat.current) {
 const a = t * 0.9;
 sat.current.position.set(Math.cos(a) * 2.28, 0, Math.sin(a) * 2.28);
 }
 });

 return (
 <group ref={group}>
 <mesh rotation={[Math.PI / 2, 0, 0]}>
 <torusGeometry args={[2.28, 0.008, 6, 200]} />
 <meshBasicMaterial color="#00C2B8" transparent opacity={0.5} />
 </mesh>
 <mesh ref={sat}>
 <sphereGeometry args={[0.055, 16, 16]} />
 <meshBasicMaterial color="#7CFAF4" />
 </mesh>
 <mesh rotation={[Math.PI / 2.6, 0.5, 0]}>
 <torusGeometry args={[2.62, 0.006, 6, 200]} />
 <meshBasicMaterial color="#00E5DF" transparent opacity={0.28} />
 </mesh>
 </group>
 );
}

/** Whole-globe pointer parallax so it feels alive without being distracting. */
function Rig({ children }: { children: React.ReactNode }) {
 const group = useRef<Group>(null);

 useFrame((state, delta) => {
 if (!group.current) return;
 const targetY = state.pointer.x * 0.45;
 const targetX = -state.pointer.y * 0.28;
 group.current.rotation.y += (targetY - group.current.rotation.y) * Math.min(1, delta * 3);
 group.current.rotation.x += (targetX - group.current.rotation.x) * Math.min(1, delta * 3);
 });

 return <group ref={group}>{children}</group>;
}

export default function HeroScene3D() {
 return (
 <Canvas
 dpr={[1, 1.75]}
 camera={{ position: [0, 0, 6.2], fov: 42 }}
 gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
 style={{ pointerEvents: "none" }}
 >
 <ambientLight intensity={0.6} />
 <directionalLight position={[4, 5, 4]} intensity={1.6} color="#EAFBFB" />
 <pointLight position={[-4, -2, 3]} intensity={1.2} color="#00E5DF" />
 <pointLight position={[3, -4, -2]} intensity={0.9} color="#0E6E78" />

 <Rig>
 <GlobeCore />
 <DotMatrix />
 <Graticule />
 <Atmosphere />
 <Orbits />
 </Rig>

 <Sparkles count={90} scale={[7, 5.5, 4]} size={2} speed={0.32} opacity={0.7} color="#00E5DF" />
 <Sparkles count={36} scale={[5, 4, 3]} size={1.3} speed={0.2} opacity={0.5} color="#7CFAF4" />
 </Canvas>
 );
}
