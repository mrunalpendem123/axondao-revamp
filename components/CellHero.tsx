"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { MeshTransmissionMaterial, Environment, Float } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/* ─── Simplex-ish noise via trig (no external dep) ───────────────────── */
function pseudoNoise(x: number, y: number, z: number) {
  return (
    Math.sin(x * 1.7 + y * 1.3 + z * 0.9) * 0.5 +
    Math.sin(x * 2.9 - z * 1.7) * 0.25 +
    Math.sin(y * 3.7 + z * 2.1) * 0.15 +
    Math.sin(x * 0.8 + y * 0.6 + z * 1.5) * 0.4
  );
}

/* ─── Organic displaced sphere geometry ──────────────────────────────── */
function useCellGeometry() {
  return useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1, 64);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const n = v.clone().normalize();
      const big = pseudoNoise(n.x * 1.6, n.y * 1.6, n.z * 1.6) * 0.06;
      const small = pseudoNoise(n.x * 6, n.y * 6, n.z * 6) * 0.018;
      const r = 1 + big + small;
      v.copy(n).multiplyScalar(r);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);
}

/* ─── Glassy outer membrane ──────────────────────────────────────────── */
function Membrane() {
  const ref = useRef<THREE.Mesh>(null);
  const geo = useCellGeometry();
  useFrame((_, dt) => {
    if (ref.current) {
      ref.current.rotation.y += dt * 0.06;
      ref.current.rotation.x += dt * 0.015;
    }
  });
  return (
    <mesh ref={ref} geometry={geo}>
      <MeshTransmissionMaterial
        backside
        thickness={0.9}
        roughness={0.18}
        transmission={1}
        ior={1.45}
        chromaticAberration={0.06}
        anisotropy={0.4}
        distortion={0.35}
        distortionScale={0.4}
        temporalDistortion={0.18}
        color="#cfe2ff"
        attenuationDistance={1.2}
        attenuationColor="#7ea6ff"
      />
    </mesh>
  );
}

/* ─── Glowing nucleus ────────────────────────────────────────────────── */
function Nucleus() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.elapsedTime;
      ref.current.rotation.y = t * 0.2;
      ref.current.rotation.x = Math.sin(t * 0.3) * 0.2;
      const s = 1 + Math.sin(t * 0.8) * 0.04;
      ref.current.scale.setScalar(s);
    }
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[0.42, 8]} />
      <meshStandardMaterial
        color="#a98bff"
        emissive="#4ec3d4"
        emissiveIntensity={1.4}
        roughness={0.35}
        metalness={0.0}
      />
    </mesh>
  );
}

/* ─── Inner halo sphere (soft glow) ──────────────────────────────────── */
function Halo() {
  return (
    <mesh>
      <sphereGeometry args={[0.78, 64, 64]} />
      <meshBasicMaterial
        color="#7ea6ff"
        transparent
        opacity={0.18}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

/* ─── Scene ──────────────────────────────────────────────────────────── */
function Scene() {
  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 2, 4]} intensity={2.2} color="#a4c8ff" />
      <directionalLight position={[-3, -1, -2]} intensity={1.4} color="#a98bff" />
      <pointLight position={[0, 0, 3]} intensity={1.6} color="#4ec3d4" />
      <Environment preset="night" />
      <Float floatIntensity={0.35} rotationIntensity={0.18} speed={0.9}>
        <Halo />
        <Nucleus />
        <Membrane />
      </Float>
    </>
  );
}

export default function CellHero() {
  return (
    <Canvas
      camera={{ position: [0, 0, 3.4], fov: 38 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <Scene />
    </Canvas>
  );
}
