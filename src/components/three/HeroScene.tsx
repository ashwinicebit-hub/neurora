"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

interface NeuralSculptureProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

function NeuralSculpture({ pointerRef }: NeuralSculptureProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);

  const nodePositions = useMemo<[number, number, number][]>(
    () => [
      [1.85, 0.75, 0.45],
      [-1.75, 0.95, -0.35],
      [1.45, -1.25, -0.65],
      [-1.55, -1.05, 0.75],
      [0.25, 1.9, -0.55],
      [-0.35, -1.85, -0.45],
    ],
    []
  );

  const lineGeometry = useMemo(() => {
    const points: number[] = [];
    for (const [x, y, z] of nodePositions) {
      points.push(0, 0, 0, x, y, z);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(points, 3)
    );
    return geometry;
  }, [nodePositions]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      const targetY = pointerRef.current.x * 0.35 + t * 0.14;
      const targetX = pointerRef.current.y * 0.25 + Math.sin(t * 0.4) * 0.08;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        Math.min(1, delta * 3)
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        Math.min(1, delta * 3)
      );
    }
    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += delta * 0.18;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.x -= delta * 0.14;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central low-poly metallic core */}
      <mesh>
        <icosahedronGeometry args={[0.92, 1]} />
        <meshStandardMaterial
          color="#1C1B19"
          metalness={0.65}
          roughness={0.32}
          flatShading
        />
      </mesh>

      {/* Inner warm orange wireframe shell */}
      <mesh scale={1.06}>
        <icosahedronGeometry args={[0.92, 1]} />
        <meshBasicMaterial color="#F26A38" wireframe transparent opacity={0.45} />
      </mesh>

      {/* Orbital Ring 1 — Vibrant Orange */}
      <mesh ref={ringOneRef} rotation={[Math.PI / 3, 0.3, 0]}>
        <torusGeometry args={[1.65, 0.025, 12, 64]} />
        <meshStandardMaterial color="#F26A38" metalness={0.4} roughness={0.35} />
      </mesh>

      {/* Orbital Ring 2 — Warm Yellow */}
      <mesh ref={ringTwoRef} rotation={[-Math.PI / 4, -0.5, 0.4]}>
        <torusGeometry args={[1.95, 0.02, 12, 64]} />
        <meshStandardMaterial color="#E6B85C" metalness={0.45} roughness={0.35} />
      </mesh>

      {/* Neural connection lines */}
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#77736C" transparent opacity={0.5} />
      </lineSegments>

      {/* Peripheral Geometric Nodes */}
      {nodePositions.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <octahedronGeometry args={[idx % 2 === 0 ? 0.16 : 0.12, 0]} />
          <meshStandardMaterial
            color={idx % 3 === 0 ? "#F26A38" : idx % 3 === 1 ? "#E6B85C" : "#EFECE5"}
            metalness={0.4}
            roughness={0.3}
          />
        </mesh>
      ))}
    </group>
  );
}

interface HeroSceneProps {
  isVisible: boolean;
}

export default function HeroScene({ isVisible }: HeroSceneProps) {
  const pointerRef = useRef({ x: 0, y: 0 });

  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-sm border border-[#E2DDD3] bg-[#EFECE5]/60"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        pointerRef.current = { x, y };
      }}
      onPointerLeave={() => {
        pointerRef.current = { x: 0, y: 0 };
      }}
    >
      <div className="bg-editorial-grid absolute inset-0 opacity-60" />

      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.4], fov: 42 }}
        frameloop={isVisible ? "always" : "never"}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        aria-label="Interactive 3D geometric neural network sculpture"
      >
        {/* Warm lighting only — zero blue */}
        <ambientLight intensity={0.9} color="#FFF8EC" />
        <directionalLight position={[4, 5, 4]} intensity={1.8} color="#FFE4B5" />
        <directionalLight position={[-4, -3, 2]} intensity={0.9} color="#F26A38" />
        <NeuralSculpture pointerRef={pointerRef} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.06}
          rotateSpeed={0.8}
        />
      </Canvas>

      <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#77736C]">
        <span>NEURORA // NEURAL CORE</span>
        <span className="hidden sm:inline">DRAG OR HOVER TO ORBIT</span>
        <span className="sm:hidden">DRAG TO ORBIT</span>
      </div>
    </div>
  );
}
