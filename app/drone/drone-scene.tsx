"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import type { Group } from "three";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const palettes = [
  { name: "Solar flare", body: "#ff704b", trim: "#ffcf56", arm: "#f5eee2", glow: "#ff754d" },
  { name: "Arctic mint", body: "#55d6bd", trim: "#e8ff9d", arm: "#edf7f4", glow: "#53e6ca" },
  { name: "Electric violet", body: "#a180ff", trim: "#ff8fca", arm: "#f4edff", glow: "#a180ff" },
];

function RoundedBox({ args, children, radius, smoothness }: { args: [number, number, number]; children: React.ReactNode; radius?: number; smoothness?: number }) {
  void radius;
  void smoothness;
  return <mesh castShadow receiveShadow><boxGeometry args={args} />{children}</mesh>;
}

function CameraControls() {
  const { camera, gl } = useThree();
  const controlsRef = useRef<OrbitControls | null>(null);
  useEffect(() => {
    const controls = new OrbitControls(camera, gl.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 4.4;
    controls.maxDistance = 10.5;
    controls.minPolarAngle = 0.45;
    controls.maxPolarAngle = Math.PI / 2.03;
    controls.target.set(0, 0, 0);
    controls.update();
    controlsRef.current = controls;
    return () => { controlsRef.current = null; controls.dispose(); };
  }, [camera, gl]);
  useFrame(() => controlsRef.current?.update());
  return null;
}

function Rotor({ position, color, speed, active }: { position: [number, number, number]; color: string; speed: number; active: boolean }) {
  const rotor = useRef<Group>(null);
  useFrame((_, delta) => { if (rotor.current && active) rotor.current.rotation.y += delta * speed; });
  return <group position={position}>
    <mesh castShadow position={[0, 0.09, 0]}><cylinderGeometry args={[0.17, 0.2, 0.11, 32]} /><meshStandardMaterial color="#202733" metalness={0.75} roughness={0.25} /></mesh>
    <mesh position={[0, 0.16, 0]}><cylinderGeometry args={[0.075, 0.09, 0.07, 24]} /><meshStandardMaterial color={color} metalness={0.55} roughness={0.25} /></mesh>
    <group ref={rotor} position={[0, 0.2, 0]}>
      <mesh rotation={[0, 0, 0.12]}><boxGeometry args={[1.2, 0.018, 0.09]} /><meshStandardMaterial color="#263343" transparent opacity={active ? 0.73 : 0.95} metalness={0.35} roughness={0.32} /></mesh>
      <mesh rotation={[0, Math.PI / 2, -0.12]}><boxGeometry args={[1.2, 0.018, 0.09]} /><meshStandardMaterial color="#263343" transparent opacity={active ? 0.73 : 0.95} metalness={0.35} roughness={0.32} /></mesh>
      {active && <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.018, 0]}><torusGeometry args={[0.58, 0.008, 6, 48]} /><meshBasicMaterial color={color} transparent opacity={0.42} /></mesh>}
    </group>
  </group>;
}

function Drone({ palette, active }: { palette: typeof palettes[number]; active: boolean }) {
  const root = useRef<Group>(null);
  useFrame((state, delta) => {
    if (!root.current) return;
    root.current.position.y = THREE.MathUtils.damp(root.current.position.y, active ? 0.48 + Math.sin(state.clock.elapsedTime * 2) * 0.06 : 0, 2.3, delta);
    root.current.rotation.z = THREE.MathUtils.damp(root.current.rotation.z, active ? Math.sin(state.clock.elapsedTime * 0.8) * 0.025 : 0, 2, delta);
  });
  const corners: [number, number, number][] = [[-1.38, 0, 1.27], [1.38, 0, 1.27], [-1.38, 0, -1.27], [1.38, 0, -1.27]];
  return <group ref={root}>
    {/* four compact carbon arms, with vivid end caps */}
    {corners.map(([x, , z], i) => <group key={i} position={[0, 0, 0]}>
      <mesh castShadow position={[x * 0.47, 0, z * 0.47]} rotation={[0, Math.atan2(x, z), 0]}><RoundedBox args={[1.88, 0.16, 0.22]} radius={0.075} smoothness={4}><meshStandardMaterial color={palette.arm} metalness={0.58} roughness={0.28} /></RoundedBox></mesh>
      <mesh castShadow position={[x * 0.88, 0.1, z * 0.84]}><sphereGeometry args={[0.22, 24, 16]} /><meshStandardMaterial color={i % 2 ? palette.trim : palette.body} metalness={0.38} roughness={0.25} /></mesh>
      <Rotor position={[x, 0.1, z]} color={palette.trim} speed={active ? 18 : 0} active={active} />
    </group>)}
    {/* sculpted central fuselage */}
    <mesh castShadow receiveShadow><sphereGeometry args={[0.8, 40, 28]} /><meshStandardMaterial color={palette.body} metalness={0.38} roughness={0.24} /></mesh>
    <mesh castShadow position={[0, 0.32, -0.03]} scale={[0.78, 0.28, 0.72]}><sphereGeometry args={[1, 32, 20]} /><meshStandardMaterial color={palette.trim} metalness={0.5} roughness={0.2} /></mesh>
    <mesh castShadow position={[0, -0.28, 0]}><RoundedBox args={[0.9, 0.38, 1.08]} radius={0.18} smoothness={5}><meshStandardMaterial color="#252d39" metalness={0.48} roughness={0.26} /></RoundedBox></mesh>
    <mesh position={[0, -0.53, 0.03]}><RoundedBox args={[0.7, 0.12, 0.78]} radius={0.06}><meshStandardMaterial color="#171e27" metalness={0.35} roughness={0.36} /></RoundedBox></mesh>
    {/* forward-facing gimbal camera */}
    <group position={[0, -0.08, 0.67]}>
      <mesh castShadow><RoundedBox args={[0.43, 0.35, 0.3]} radius={0.11}><meshStandardMaterial color="#e5e6df" metalness={0.54} roughness={0.25} /></RoundedBox></mesh>
      <mesh position={[0, -0.01, 0.17]}><sphereGeometry args={[0.13, 32, 24]} /><meshStandardMaterial color="#152332" metalness={0.7} roughness={0.14} /></mesh>
      <mesh position={[0, -0.01, 0.278]}><circleGeometry args={[0.068, 32]} /><meshStandardMaterial color="#55c8ff" emissive="#218ef5" emissiveIntensity={0.65} metalness={0.45} roughness={0.14} /></mesh>
    </group>
    <mesh position={[0, 0.27, 0.74]}><sphereGeometry args={[0.085, 20, 14]} /><meshStandardMaterial color="#fff1b8" emissive="#ffaf53" emissiveIntensity={0.9} /></mesh>
    {corners.map(([x, , z], i) => <mesh key={`led${i}`} position={[x * 0.88, 0.18, z * 0.84]}><sphereGeometry args={[0.055, 16, 12]} /><meshStandardMaterial color={i % 2 ? "#69d9ff" : "#ff626b"} emissive={i % 2 ? "#149cff" : "#ff1f3d"} emissiveIntensity={active ? 1.4 : 0.4} /></mesh>)}
  </group>;
}

function Scene({ palette, active }: { palette: typeof palettes[number]; active: boolean }) {
  return <Canvas shadows camera={{ position: [5.1, 4.4, 6.5], fov: 35 }} dpr={[1, 1.7]}>
    <color attach="background" args={["#f1f2ef"]} />
    <ambientLight intensity={0.7} />
    <directionalLight castShadow position={[4, 7, 5]} intensity={2.3} shadow-mapSize={[1024, 1024]} />
    <pointLight position={[-4, 1, -2]} intensity={0.85} color={palette.glow} />
    <Suspense fallback={null}><mesh position={[-3, 2, -3]}><sphereGeometry args={[0.01]} /><meshBasicMaterial color={palette.glow} /></mesh></Suspense>
    <Drone palette={palette} active={active} />
    <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.07, 0]}><planeGeometry args={[200, 200]} /><meshStandardMaterial color="#e5e7e3" roughness={0.88} /></mesh>
    <CameraControls />
  </Canvas>;
}

export default function DroneScene() {
  const [paletteIndex, setPaletteIndex] = useState(0);
  const [active, setActive] = useState(false);
  const palette = palettes[paletteIndex];
  return <main className="drone-page" style={{ "--drone-accent": palette.glow } as React.CSSProperties}>
    <header className="drone-header"><Link className="drone-brand" href="/">ANSH<span> / LAB</span></Link><Link className="drone-back" href="/">← <span>Back to portfolio</span></Link></header>
    <section className="drone-content">
      <div className="drone-heading"><div><p className="drone-kicker"><span className="status-dot" /> INTERACTIVE OBJECT STUDY <span className="drone-index">No. 001 / 026</span></p><h1>Meet the <span>Aero X1.</span></h1><p className="drone-description">A little flight of imagination. Grab the drone and spin it around.</p></div><div className="drone-spec"><span>QUADCOPTER</span><strong>4 <i>×</i> propellers</strong><span className="spec-line" /> <span>Flight ready</span></div></div>
      <div className="drone-stage"><Scene palette={palette} active={active} />
        <div className="stage-label"><span>01</span><span>OBJECT VIEW</span></div><div className="stage-hint"><span className="drag-icon">↔</span> DRAG TO ORBIT <span className="hint-separator">·</span> SCROLL TO ZOOM</div>
        <div className="stage-coordinate">37° 46′ 49.1″ N<br />122° 25′ 09.8″ W</div>
      </div>
      <div className="drone-controls"><div className="palette-control"><div className="control-heading"><span>01 / FINISH</span><strong>{palette.name}</strong></div><div className="swatches">{palettes.map((p, i) => <button key={p.name} className={`swatch ${paletteIndex === i ? "selected" : ""}`} style={{ "--swatch": p.body } as React.CSSProperties} onClick={() => setPaletteIndex(i)} aria-label={`Select ${p.name}`} title={p.name}><span /></button>)}</div></div>
        <button className={`flight-button ${active ? "powered" : ""}`} onClick={() => setActive(!active)}><span className="flight-icon">{active ? "Ⅱ" : "↗"}</span><span>{active ? "LAND DRONE" : "TAKE OFF"}</span><span className="button-arrow">{active ? "↓" : "↗"}</span></button>
        <div className="flight-status"><span className={active ? "status-dot live" : "status-dot"} />{active ? "MOTORS ACTIVE" : "MOTORS IDLE"}<span className="status-divider">/</span> GIMBAL STABLE</div>
      </div>
      <footer className="drone-footer"><span>DESIGNED FOR THE JOY OF GOING FURTHER.</span><span>ROTATE WITH YOUR CURSOR <b>✳</b></span><span>EST. 2025</span></footer>
    </section>
  </main>;
}
