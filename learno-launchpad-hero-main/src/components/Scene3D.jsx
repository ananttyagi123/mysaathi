import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Float,
  ContactShadows,
  Environment,
  Sparkles,
  RoundedBox,
  MeshDistortMaterial,
  Sphere,
  GradientTexture,
} from "@react-three/drei";

const AnimatedBackdrop = () => (
  <group position={[0, 0.5, -1.2]}>
    <Float speed={0.6} rotationIntensity={0.2} floatIntensity={0.3}>
      <Sphere args={[1.6, 48, 48]}>
        <MeshDistortMaterial color="#f7efe5" distort={0.18} speed={0.9}>
          <GradientTexture stops={[0, 0.5, 1]} colors={["#f7efe5", "#fbcfe8", "#bfdbfe"]} size={128} />
        </MeshDistortMaterial>
      </Sphere>
    </Float>
    <Sparkles count={55} speed={0.3} opacity={0.25} scale={4} color="#f472b6" />
  </group>
);

const Tablet = () => (
  <group position={[0, 0.42, 0]}>
    <RoundedBox args={[1.5, 1, 0.08]} radius={0.08} smoothness={6} position={[0, 0.1, 0]}>
      <meshStandardMaterial color="#1f2937" metalness={0.15} roughness={0.35} />
    </RoundedBox>
    <RoundedBox args={[1.32, 0.85, 0.02]} radius={0.05} position={[0, 0.18, 0.05]}>
      <meshStandardMaterial color="#fdf2f8" emissive="#fce7f3" emissiveIntensity={0.2} />
    </RoundedBox>
    <RoundedBox args={[0.58, 0.34, 0.04]} radius={0.04} position={[-0.05, 0.48, 0.08]}>
      <meshStandardMaterial color="#fef9c3" />
    </RoundedBox>
    <RoundedBox args={[0.46, 0.08, 0.03]} radius={0.02} position={[0.28, 0.33, 0.07]}>
      <meshStandardMaterial color="#bfdbfe" />
    </RoundedBox>
    <RoundedBox args={[0.46, 0.08, 0.03]} radius={0.02} position={[0.28, 0.2, 0.07]}>
      <meshStandardMaterial color="#fbcfe8" />
    </RoundedBox>
    <RoundedBox args={[0.46, 0.08, 0.03]} radius={0.02} position={[0.28, 0.07, 0.07]}>
      <meshStandardMaterial color="#fde68a" />
    </RoundedBox>
  </group>
);

const Character = () => {
  const group = useRef();

  useFrame(({ clock }) => {
    if (!group.current) return;
    const t = clock.getElapsedTime();
    group.current.rotation.y = Math.sin(t * 0.6) * 0.25;
    group.current.position.y = Math.sin(t * 1.2) * 0.04;
  });

  return (
    <group ref={group} position={[0, -0.1, 0]}>
      <Float speed={1.2} rotationIntensity={0.45} floatIntensity={0.6}>
        <group>
          <group>
            <mesh position={[0, 1.1, 0]} castShadow>
              <sphereGeometry args={[0.28, 32, 32]} />
              <meshStandardMaterial color="#f1c27d" roughness={0.55} />
            </mesh>
            <mesh position={[0, 1.22, -0.02]} scale={[1.05, 0.55, 1.05]}>
              <sphereGeometry args={[0.28, 32, 32]} />
              <meshStandardMaterial color="#2d1b0f" roughness={0.4} />
            </mesh>
            <mesh position={[-0.1, 1.08, 0.22]} scale={[0.12, 0.12, 0.05]}>
              <sphereGeometry args={[0.28, 16, 16]} />
              <meshStandardMaterial color="#111827" />
            </mesh>
            <mesh position={[0.1, 1.08, 0.22]} scale={[0.12, 0.12, 0.05]}>
              <sphereGeometry args={[0.28, 16, 16]} />
              <meshStandardMaterial color="#111827" />
            </mesh>
            <mesh position={[0, 0.96, 0.28]} scale={[0.14, 0.02, 0.06]}>
              <sphereGeometry args={[0.28, 16, 16]} />
              <meshStandardMaterial color="#f59e0b" roughness={0.5} />
            </mesh>
          </group>
          <RoundedBox args={[0.55, 0.85, 0.45]} radius={0.15} position={[0, 0.4, 0]}>
            <meshStandardMaterial color="#6366f1" roughness={0.42} />
          </RoundedBox>
          <RoundedBox args={[0.18, 0.6, 0.18]} radius={0.05} position={[-0.25, -0.1, 0]}>
            <meshStandardMaterial color="#111827" />
          </RoundedBox>
          <RoundedBox args={[0.18, 0.6, 0.18]} radius={0.05} position={[0.25, -0.1, 0]}>
            <meshStandardMaterial color="#111827" />
          </RoundedBox>
          <RoundedBox args={[0.5, 0.14, 0.18]} radius={0.06} position={[0, 0.7, 0.28]} rotation={[0, 0, 0.4]}>
            <meshStandardMaterial color="#6366f1" />
          </RoundedBox>
          <RoundedBox args={[0.5, 0.14, 0.18]} radius={0.06} position={[0, 0.7, -0.28]} rotation={[0, 0, -0.4]}>
            <meshStandardMaterial color="#6366f1" />
          </RoundedBox>
          <RoundedBox args={[0.55, 0.12, 0.32]} radius={0.08} position={[0, 0.68, 0]}>
            <meshStandardMaterial color="#f59e0b" />
          </RoundedBox>
          <RoundedBox args={[0.5, 0.32, 0.1]} radius={0.08} position={[0.02, 0.6, 0.22]} rotation={[0.1, 0.05, 0.25]}>
            <meshStandardMaterial color="#fde68a" />
          </RoundedBox>
        </group>
      </Float>
      <Tablet />
    </group>
  );
};

const Scene3D = () => {
  return (
    <div className="w-full h-[420px] md:h-[520px] rounded-3xl border border-white/30 bg-gradient-to-br from-[#fef9f5] via-white to-[#eef2ff] overflow-hidden shadow-xl">
      <Canvas
        shadows
        camera={{ position: [0, 1.2, 4.2], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={["#fdf7f2"]} />
        <ambientLight intensity={0.75} />
        <directionalLight
          position={[4, 6, 4]}
          intensity={0.9}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <spotLight
          position={[-4, 6, 2]}
          angle={0.5}
          penumbra={0.4}
          intensity={0.9}
          color="#f472b6"
        />

        <Suspense fallback={null}>
          <Environment preset="studio" />
          <AnimatedBackdrop />
          <Character />
        </Suspense>

        <ContactShadows
          position={[0, -0.75, 0]}
          opacity={0.55}
          blur={2.8}
          far={1.5}
          resolution={1024}
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 2.5}
          maxPolarAngle={(Math.PI / 2) * 1.1}
        />
      </Canvas>
    </div>
  );
};

export default Scene3D;
