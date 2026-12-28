"use client";

import { useRef, useMemo, Suspense, Component, type ReactNode, type ErrorInfo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Float,
  ContactShadows,
} from "@react-three/drei";
import * as THREE from "three";

/* ── Error boundary for the 3-D scene ── */
class SceneErrorBoundary extends Component<
  { children: ReactNode; fallback?: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback?: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("ThreeATV error:", error, info);
  }
  render() {
    if (this.state.hasError) return this.props.fallback ?? null;
    return this.props.children;
  }
}

/* ═══════════════════════════════════════════════════
   PROCEDURAL ATV MODEL — Built entirely with Three.js
   primitives: chassis, roll cage, wheels, exhaust, lights
   ═══════════════════════════════════════════════════ */

function Wheel({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  const wheelRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (wheelRef.current) {
      wheelRef.current.rotation.x = state.clock.elapsedTime * 3;
    }
  });

  return (
    <group position={position} scale={scale}>
      <group ref={wheelRef}>
        {/* Tire */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.35, 0.15, 16, 32]} />
          <meshStandardMaterial
            color="#2b2b32"
            roughness={0.75}
            metalness={0.2}
          />
        </mesh>
        {/* Rim */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.2, 0.2, 0.12, 16]} />
          <meshStandardMaterial
            color="#666875"
            roughness={0.3}
            metalness={0.85}
          />
        </mesh>
        {/* Spokes */}
        {[0, 60, 120, 180, 240, 300].map((angle, i) => (
          <mesh
            key={i}
            rotation={[
              0,
              0,
              Math.PI / 2,
            ]}
            position={[
              0,
              Math.cos((angle * Math.PI) / 180) * 0.17,
              Math.sin((angle * Math.PI) / 180) * 0.17,
            ]}
          >
            <boxGeometry args={[0.08, 0.02, 0.02]} />
            <meshStandardMaterial color="#e63939" metalness={0.8} roughness={0.3} />
          </mesh>
        ))}
      </group>
      {/* Axle */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 0.3, 8]} />
        <meshStandardMaterial color="#444" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}

function SparkParticles() {
  const count = 60;
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 3;
      pos[i * 3 + 1] = Math.random() * 0.5 - 0.6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 2;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (ref.current) {
      const posArray = ref.current.geometry.attributes.position
        .array as Float32Array;
      for (let i = 0; i < count; i++) {
        posArray[i * 3 + 1] -= 0.01;
        if (posArray[i * 3 + 1] < -1) {
          posArray[i * 3] = (Math.random() - 0.5) * 3;
          posArray[i * 3 + 1] = Math.random() * 0.3;
          posArray[i * 3 + 2] = (Math.random() - 0.5) * 2;
        }
      }
      ref.current.geometry.attributes.position.needsUpdate = true;
      ref.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#f77f00"
        transparent
        opacity={0.7}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function ATVModel() {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame((state) => {
    if (groupRef.current) {
      // Auto rotation
      groupRef.current.rotation.y =
        state.clock.elapsedTime * 0.3 + pointer.x * 0.5;
      // Mouse tilt
      groupRef.current.rotation.x =
        pointer.y * 0.15 + Math.sin(state.clock.elapsedTime * 0.5) * 0.03;
      groupRef.current.rotation.z = pointer.x * -0.08;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]}>
      {/* ── MAIN CHASSIS ── */}
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[1.8, 0.25, 0.9]} />
        <meshStandardMaterial
          color="#34343d"
          roughness={0.5}
          metalness={0.65}
        />
      </mesh>

      {/* Body - upper */}
      <mesh position={[0, 0.45, 0]}>
        <boxGeometry args={[1.4, 0.3, 0.8]} />
        <meshStandardMaterial
          color="#26262f"
          roughness={0.45}
          metalness={0.7}
        />
      </mesh>

      {/* Hood / Front */}
      <mesh position={[0.7, 0.35, 0]} rotation={[0, 0, -0.2]}>
        <boxGeometry args={[0.6, 0.15, 0.75]} />
        <meshStandardMaterial
          color="#e63939"
          roughness={0.4}
          metalness={0.6}
          emissive="#e63939"
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* Rear panel */}
      <mesh position={[-0.7, 0.35, 0]} rotation={[0, 0, 0.15]}>
        <boxGeometry args={[0.5, 0.15, 0.75]} />
        <meshStandardMaterial
          color="#e63939"
          roughness={0.4}
          metalness={0.6}
          emissive="#e63939"
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* ── ROLL CAGE ── */}
      {/* Front posts */}
      {[-0.3, 0.3].map((z, i) => (
        <mesh key={`fp${i}`} position={[0.4, 0.7, z]}>
          <cylinderGeometry args={[0.025, 0.025, 0.7, 8]} />
          <meshStandardMaterial
            color="#e63939"
            metalness={0.9}
            roughness={0.3}
          />
        </mesh>
      ))}
      {/* Rear posts */}
      {[-0.3, 0.3].map((z, i) => (
        <mesh key={`rp${i}`} position={[-0.4, 0.7, z]}>
          <cylinderGeometry args={[0.025, 0.025, 0.7, 8]} />
          <meshStandardMaterial
            color="#e63939"
            metalness={0.9}
            roughness={0.3}
          />
        </mesh>
      ))}
      {/* Top bars (front-back) */}
      {[-0.3, 0.3].map((z, i) => (
        <mesh
          key={`tb${i}`}
          position={[0, 1.05, z]}
          rotation={[0, 0, Math.PI / 2]}
        >
          <cylinderGeometry args={[0.025, 0.025, 0.8, 8]} />
          <meshStandardMaterial
            color="#e63939"
            metalness={0.9}
            roughness={0.3}
          />
        </mesh>
      ))}
      {/* Top cross bar */}
      <mesh position={[0, 1.05, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.6, 8]} />
        <meshStandardMaterial
          color="#e63939"
          metalness={0.9}
          roughness={0.3}
        />
      </mesh>

      {/* ── SEAT ── */}
      <mesh position={[-0.1, 0.55, 0]}>
        <boxGeometry args={[0.5, 0.12, 0.4]} />
        <meshStandardMaterial color="#222" roughness={0.9} metalness={0.1} />
      </mesh>
      <mesh position={[-0.35, 0.7, 0]} rotation={[0, 0, 0.3]}>
        <boxGeometry args={[0.3, 0.25, 0.38]} />
        <meshStandardMaterial color="#222" roughness={0.9} metalness={0.1} />
      </mesh>

      {/* ── STEERING ── */}
      <mesh position={[0.35, 0.75, 0]} rotation={[0, 0, -0.4]}>
        <cylinderGeometry args={[0.015, 0.015, 0.35, 8]} />
        <meshStandardMaterial color="#555" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0.5, 0.88, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.1, 0.015, 8, 16]} />
        <meshStandardMaterial color="#333" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* ── WHEELS (4) ── */}
      <Wheel position={[0.75, -0.15, 0.6]} scale={1.1} />
      <Wheel position={[0.75, -0.15, -0.6]} scale={1.1} />
      <Wheel position={[-0.75, -0.15, 0.6]} scale={1.1} />
      <Wheel position={[-0.75, -0.15, -0.6]} scale={1.1} />

      {/* ── SUSPENSION ARMS ── */}
      {[
        [0.75, 0.05, 0.45],
        [0.75, 0.05, -0.45],
        [-0.75, 0.05, 0.45],
        [-0.75, 0.05, -0.45],
      ].map((pos, i) => (
        <mesh
          key={`susp${i}`}
          position={pos as [number, number, number]}
          rotation={[0, 0, pos[2] > 0 ? 0.3 : -0.3]}
        >
          <cylinderGeometry args={[0.018, 0.018, 0.35, 6]} />
          <meshStandardMaterial color="#444" metalness={0.9} roughness={0.3} />
        </mesh>
      ))}

      {/* ── EXHAUST PIPE ── */}
      <mesh position={[-0.95, 0.15, 0.35]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.04, 0.06, 0.4, 12]} />
        <meshStandardMaterial color="#333" metalness={0.95} roughness={0.2} />
      </mesh>
      {/* Exhaust tip glow */}
      <mesh position={[-1.15, 0.15, 0.35]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial
          color="#f77f00"
          emissive="#f77f00"
          emissiveIntensity={2}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* ── HEADLIGHTS ── */}
      {[-0.2, 0.2].map((z, i) => (
        <mesh key={`hl${i}`} position={[1.0, 0.35, z]}>
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={1.5}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}

      {/* ── TAILLIGHTS ── */}
      {[-0.25, 0.25].map((z, i) => (
        <mesh key={`tl${i}`} position={[-1.0, 0.35, z]}>
          <sphereGeometry args={[0.05, 12, 12]} />
          <meshStandardMaterial
            color="#e63939"
            emissive="#e63939"
            emissiveIntensity={3}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}

      {/* ── FRONT BUMPER GUARD ── */}
      <mesh position={[1.0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.25, 0.02, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#e63939" metalness={0.9} roughness={0.3} />
      </mesh>

      {/* ── NUMBER PLATE / DECAL ── */}
      <mesh position={[0, 0.62, 0.41]}>
        <planeGeometry args={[0.4, 0.15]} />
        <meshStandardMaterial color="#f77f00" emissive="#f77f00" emissiveIntensity={0.3} />
      </mesh>

      {/* Sparks */}
      <SparkParticles />
    </group>
  );
}

export default function ThreeATV() {
  return (
    <SceneErrorBoundary
      fallback={
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-center">
            <p className="font-orbitron text-xs text-gray-500 uppercase tracking-wider">
              3D Model
            </p>
          </div>
        </div>
      }
    >
      <div className="w-full h-full" style={{ background: "transparent" }}>
        <Canvas
          camera={{ position: [3, 2, 3], fov: 45 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
          onCreated={({ gl, scene }) => {
            gl.setClearColor(0x000000, 0);
            scene.background = null;
          }}
          style={{ background: "transparent" }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.8} />
            <hemisphereLight args={["#ffffff", "#e63939", 0.9]} />
            <directionalLight
              position={[5, 5, 5]}
              intensity={2.2}
              color="#ffffff"
              castShadow
            />
            <directionalLight
              position={[-3, 3, -3]}
              intensity={1.1}
              color="#e63939"
            />
            <pointLight position={[0, 3, 2]} intensity={1.2} color="#f77f00" />
            <pointLight position={[-2, 1, 2]} intensity={0.8} color="#e63939" />
            <spotLight
              position={[3, 5, 3]}
              angle={0.4}
              penumbra={1}
              intensity={1.5}
              color="#fff"
            />

            <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
              <ATVModel />
            </Float>

            <ContactShadows
              position={[0, -0.7, 0]}
              opacity={0.45}
              scale={8}
              blur={2}
              far={4}
              color="#e63939"
            />
          </Suspense>
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
