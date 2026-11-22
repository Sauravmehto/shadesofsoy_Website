"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";

/* ------------------------------------------------------------------ */
/* Flame — custom GLSL teardrop, additive, noise-swayed                */
/* ------------------------------------------------------------------ */
const flameVertex = /* glsl */ `
  uniform float uTime;
  varying float vH;
  varying vec3 vN;
  void main() {
    vec3 p = position;
    float h = (p.y + 1.0) * 0.5;
    float taper = 1.0 - pow(h, 1.5);
    p.xz *= taper;
    p.y = (p.y + 1.0);
    float sway = sin(uTime * 6.0 + h * 5.0) * 0.07 * h + sin(uTime * 11.0 + h * 9.0) * 0.035 * h;
    p.x += sway;
    p.z += cos(uTime * 7.0 + h * 4.0) * 0.045 * h;
    vH = h;
    vN = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;
const flameFragment = /* glsl */ `
  uniform float uTime;
  varying float vH;
  varying vec3 vN;
  void main() {
    float facing = pow(abs(vN.z), 1.4);
    vec3 outer = vec3(1.0, 0.52, 0.12);
    vec3 mid = vec3(1.0, 0.78, 0.30);
    vec3 core = vec3(1.0, 0.96, 0.78);
    vec3 col = mix(outer, mid, smoothstep(0.0, 0.7, facing));
    col = mix(col, core, smoothstep(0.55, 1.0, facing) * (1.0 - vH * 0.6));
    float flick = 0.93 + 0.07 * sin(uTime * 19.0) * sin(uTime * 7.3);
    float alpha = clamp(facing * 1.6, 0.0, 1.0) * (1.0 - vH * 0.3) * flick;
    gl_FragColor = vec4(col, alpha);
  }
`;

function Flame({ position }: { position: [number, number, number] }) {
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  const light = useRef<THREE.PointLight>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    uniforms.uTime.value = t;
    if (light.current) {
      light.current.intensity = 2.6 + Math.sin(t * 13) * 0.35 + Math.sin(t * 5.1) * 0.3;
    }
  });
  return (
    <group position={position}>
      <mesh scale={[0.24, 0.42, 0.24]}>
        <sphereGeometry args={[1, 32, 32]} />
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={flameVertex}
          fragmentShader={flameFragment}
          transparent
          depthWrite={false}
        />
      </mesh>
      <pointLight ref={light} position={[0, 0.3, 0]} color="#ffb454" distance={7} decay={1.6} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Embers — rising gold particles                                      */
/* ------------------------------------------------------------------ */
function Embers({ origin, count = 26 }: { origin: [number, number, number]; count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const data = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const seed = Array.from({ length: count }, () => ({
      speed: 0.12 + Math.random() * 0.22,
      x: (Math.random() - 0.5) * 0.5,
      z: (Math.random() - 0.5) * 0.5,
      phase: Math.random() * 6.28,
      life: Math.random(),
    }));
    return { pos, seed };
  }, [count]);

  useFrame(({ clock }, dt) => {
    const t = clock.getElapsedTime();
    const { pos, seed } = data;
    seed.forEach((s, i) => {
      s.life += dt * s.speed;
      if (s.life > 1) s.life = 0;
      pos[i * 3] = origin[0] + s.x * s.life + Math.sin(t * 1.4 + s.phase) * 0.06 * s.life;
      pos[i * 3 + 1] = origin[1] + 0.3 + s.life * 2.0;
      pos[i * 3 + 2] = origin[2] + s.z * s.life;
    });
    const attr = ref.current?.geometry.getAttribute("position") as THREE.BufferAttribute | undefined;
    if (attr) attr.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.pos, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#E4C66A"
        size={0.035}
        sizeAttenuation
        transparent
        opacity={0.8}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* ------------------------------------------------------------------ */
/* Candle — amber jar, soy wax, wick                                   */
/* ------------------------------------------------------------------ */
function Candle({ interactive }: { interactive: boolean }) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ pointer, clock }, dt) => {
    const g = group.current;
    if (!g) return;
    const t = clock.getElapsedTime();
    const targetY = t * 0.22 + (interactive ? pointer.x * 0.5 : 0);
    const targetX = interactive ? -pointer.y * 0.18 : 0;
    g.rotation.y += (targetY - g.rotation.y) * Math.min(1, dt * 3);
    g.rotation.x += (targetX - g.rotation.x) * Math.min(1, dt * 3);
    g.position.y = Math.sin(t * 0.8) * 0.04;
  });

  return (
    <group ref={group}>
      {/* jar */}
      <mesh position={[0, 0.85, 0]}>
        <cylinderGeometry args={[0.78, 0.74, 1.7, 64, 1, true]} />
        <meshPhysicalMaterial
          color="#8a4f1c"
          transmission={0.55}
          thickness={0.6}
          roughness={0.12}
          ior={1.45}
          metalness={0}
          transparent
          opacity={0.92}
          side={THREE.DoubleSide}
          envMapIntensity={1.2}
        />
      </mesh>
      {/* jar base */}
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.74, 0.74, 0.06, 64]} />
        <meshPhysicalMaterial color="#6e3d14" roughness={0.2} />
      </mesh>
      {/* wax */}
      <mesh position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.71, 0.71, 1.3, 64]} />
        <meshStandardMaterial color="#f1e6c8" roughness={0.55} emissive="#f0b860" emissiveIntensity={0.12} />
      </mesh>
      {/* melt pool */}
      <mesh position={[0, 1.351, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.66, 48]} />
        <meshStandardMaterial color="#f7e9bd" roughness={0.25} emissive="#ffc46b" emissiveIntensity={0.35} />
      </mesh>
      {/* wick */}
      <mesh position={[0, 1.42, 0]}>
        <cylinderGeometry args={[0.012, 0.016, 0.16, 8]} />
        <meshStandardMaterial color="#1a1410" />
      </mesh>
      {/* label band (gold foil hint) */}
      <mesh position={[0, 0.78, 0]}>
        <cylinderGeometry args={[0.792, 0.792, 0.5, 64, 1, true, -0.9, 1.8]} />
        <meshStandardMaterial color="#e9dcc0" roughness={0.7} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.78, 0]}>
        <cylinderGeometry args={[0.795, 0.795, 0.015, 64, 1, true, -0.9, 1.8]} />
        <meshStandardMaterial color="#C9A64A" metalness={0.9} roughness={0.25} side={THREE.DoubleSide} />
      </mesh>

      <Flame position={[0, 1.5, 0]} />
      <Embers origin={[0, 1.5, 0]} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Scenes                                                              */
/* ------------------------------------------------------------------ */
export default function CandleCanvas({
  variant = "hero",
  active = true,
}: {
  variant?: "hero" | "flame";
  active?: boolean;
}) {
  const hero = variant === "hero";
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      camera={{ position: hero ? [0, 1.9, 8.2] : [0, 0.6, 3.2], fov: hero ? 28 : 34 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.25} />
      <spotLight position={[3, 5, 4]} angle={0.4} penumbra={1} intensity={30} color="#ffe9bf" />

      {hero ? (
        <>
          <group position={[0, -0.75, 0]}>
            <Candle interactive />
            <ContactShadows position={[0, 0, 0]} opacity={0.55} scale={5} blur={2.6} far={2.5} color="#000" />
          </group>
          <Environment resolution={128}>
            <Lightformer form="rect" intensity={2.2} color="#ffd9a0" position={[-3, 2, 3]} scale={[4, 3, 1]} />
            <Lightformer form="rect" intensity={1.4} color="#C9A64A" position={[4, 1, -2]} scale={[3, 4, 1]} />
            <Lightformer form="ring" intensity={1} color="#fff2d0" position={[0, 4, 0]} scale={3} />
          </Environment>
        </>
      ) : (
        <>
          <group position={[0, -0.5, 0]} scale={1.4}>
            <Flame position={[0, 0, 0]} />
            <Embers origin={[0, 0, 0]} count={22} />
            <mesh position={[0, -0.05, 0]}>
              <cylinderGeometry args={[0.012, 0.016, 0.16, 8]} />
              <meshStandardMaterial color="#1a1410" />
            </mesh>
          </group>
        </>
      )}
    </Canvas>
  );
}
