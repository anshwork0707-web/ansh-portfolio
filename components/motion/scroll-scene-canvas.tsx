"use client";

import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { framedCameraDistance, heroKeyframes, timelineSegment, type SceneInput } from "./scene-timeline";

const orientations = heroKeyframes.map(({ rotation: [x, y, z] }) => new THREE.Quaternion().setFromEuler(
  new THREE.Euler(...[x, y, z].map(THREE.MathUtils.degToRad) as [number, number, number]),
));

function ImportedDrone({ input, onInvalidate, onModelReady }: { input: RefObject<SceneInput>; onInvalidate: (invalidate?: () => void) => void; onModelReady: () => void }) {
  const assembly = useRef<THREE.Group>(null);
  const pointerGroup = useRef<THREE.Group>(null);
  const spin = useRef(0);
  const { invalidate, camera, size } = useThree();
  const gltf = useLoader(GLTFLoader, "/animated-drone/drone-display.glb");
  const { scene, animations } = gltf;
  const mixer = useRef<THREE.AnimationMixer | null>(null);

  useEffect(() => {
    mixer.current = animations.length ? new THREE.AnimationMixer(scene) : null;
    mixer.current?.clipAction(animations[0]).play();
    onModelReady();
    onInvalidate(invalidate);
    if (input.current.active) invalidate();
    return () => {
      mixer.current?.stopAllAction();
      mixer.current = null;
      onInvalidate(undefined);
    };
  }, [animations, input, invalidate, onInvalidate, onModelReady, scene]);

  useFrame((_, delta) => {
    if (!assembly.current || !pointerGroup.current) return;
    mixer.current?.update(delta);
    spin.current += Math.min(delta, 0.05) * 0.24;
    const motion = input.current;
    const { from, to, index, mix } = timelineSegment(motion.progress);
    const lerp = THREE.MathUtils.lerp;
    const strength = motion.compact ? .15 : 1;
    assembly.current.quaternion.slerpQuaternions(orientations[index], orientations[index + 1], mix);
    if (motion.compact) assembly.current.quaternion.slerp(orientations[0], 1 - strength);
    assembly.current.position.set(
      lerp(from.position[0], to.position[0], mix) * strength,
      lerp(from.position[1], to.position[1], mix) * strength,
      lerp(from.position[2], to.position[2], mix) * strength,
    );
    assembly.current.scale.setScalar(lerp(from.scale, to.scale, mix));
    const explosion = lerp(from.explosion, to.explosion, mix) * (motion.compact ? .35 : 1);
    pointerGroup.current.position.y = explosion * .04 + .035 * Math.sin(spin.current * 2);
    camera.position.set(
      lerp(from.camera[0], to.camera[0], mix) * strength,
      lerp(from.camera[1], to.camera[1], mix),
      framedCameraDistance(size.width / size.height, lerp(from.camera[2], to.camera[2], mix)),
    );
    camera.lookAt(lerp(from.target[0], to.target[0], mix), lerp(from.target[1], to.target[1], mix), 0);
    const targetX = motion.pointer[1] * THREE.MathUtils.degToRad(2.5);
    const targetY = spin.current + motion.pointer[0] * THREE.MathUtils.degToRad(4);
    const pointer = pointerGroup.current;
    const dt = Math.min(delta, 1 / 30);
    pointer.rotation.x = THREE.MathUtils.damp(pointer.rotation.x, targetX, 14, dt);
    pointer.rotation.y = THREE.MathUtils.damp(pointer.rotation.y, targetY, 14, dt);
    const unsettled = Math.abs(pointer.rotation.x - targetX) + Math.abs(pointer.rotation.y - targetY) > .0001;
    if (!unsettled) pointer.rotation.set(targetX, targetY, 0);
    if (motion.active) invalidate();
  });

  return (
    <group ref={assembly} name="hero-drone">
      <group ref={pointerGroup} name="pointer-offset">
        <primitive object={scene} scale={7.5} position={[0, -.35, 0]} />
      </group>
    </group>
  );
}

function SceneRenderer({ input, onReady, onFailure }: {
  input: RefObject<SceneInput>; onReady: () => void; onFailure: () => void;
}) {
  const { gl } = useThree();
  const notified = useRef(false);
  useEffect(() => {
    const canvas = gl.domElement;
    const lost = (event: Event) => { event.preventDefault(); onFailure(); };
    canvas.addEventListener("webglcontextlost", lost);
    return () => canvas.removeEventListener("webglcontextlost", lost);
  }, [gl, input, onFailure]);
  // Own the final render so readiness means a successful draw, not renderer creation.
  useFrame(({ gl, scene, camera }) => {
    if (!input.current.active || !input.current.modelReady || gl.getContext().isContextLost()) return;
    try {
      gl.render(scene, camera);
      if (!notified.current) { notified.current = true; onReady(); }
    } catch {
      onFailure();
    }
  }, 1);
  return null;
}

export function ScrollSceneCanvas({ input, active, compact, onModelReady, onReady, onFailure, onInvalidate }: {
  input: RefObject<SceneInput>;
  active: boolean;
  compact: boolean;
  onModelReady: () => void;
  onInvalidate: (invalidate?: () => void) => void;
  onReady: () => void;
  onFailure: () => void;
}) {
  return (
    <Canvas
      className="scroll-scene-canvas"
      frameloop={active ? "demand" : "never"}
      dpr={[1, compact ? 1.25 : 1.5]}
      camera={{ position: [0, .3, 6.55], fov: 31, near: .1, far: 50 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
    >
      <ambientLight intensity={.8} />
      <directionalLight position={[-3, 4, 5]} intensity={2.2} color="#f0eee8" />
      <directionalLight position={[3, 1, -3]} intensity={1.6} color="#bcf5dd" />
      <directionalLight position={[2, -2, 3]} intensity={1.2} color="#d5d9e2" />
      <Suspense fallback={null}>
        <ImportedDrone input={input} onInvalidate={onInvalidate} onModelReady={onModelReady} />
      </Suspense>
      <SceneRenderer input={input} onReady={onReady} onFailure={onFailure} />
    </Canvas>
  );
}
