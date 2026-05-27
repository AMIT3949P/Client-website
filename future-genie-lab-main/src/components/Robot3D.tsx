import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles, Environment } from "@react-three/drei";
import { useRef, useMemo, useEffect } from "react";
import * as THREE from "three";

/* ══════════════════════════════════════════════════
   PREMIUM MECH ROBOT — Iron-Man-meets-Gundam style
   ══════════════════════════════════════════════════ */

const CYAN = "#00ffe7";
const GOLD = "#ffd700";
const PURPLE = "#7b2fff";
const DARK = "#06131f";
const MID = "#0a2238";
const ARMOR = "#0d2d42";

/* ── Shared materials ── */
const useArmorMat = (emissiveColor = CYAN, emissiveIntensity = 0.03) =>
  useMemo(() => new THREE.MeshStandardMaterial({
    color: ARMOR,
    emissive: emissiveColor,
    emissiveIntensity,
    metalness: 0.92,
    roughness: 0.12,
  }), []);

/* ═══ HEAD — sleek visor helmet ═══ */
const Head = () => {
  const groupRef = useRef<THREE.Group>(null);
  const visorRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y = Math.sin(t * 0.4) * 0.12;
    groupRef.current.rotation.x = Math.sin(t * 0.25) * 0.06;
    // Visor pulse
    if (visorRef.current) {
      visorRef.current.emissiveIntensity = 1.2 + Math.sin(t * 3) * 0.3;
    }
  });

  return (
    <group ref={groupRef} position={[0, 2.65, 0]}>
      {/* Helmet main */}
      <mesh>
        <sphereGeometry args={[0.42, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.65]} />
        <meshStandardMaterial color={ARMOR} metalness={0.95} roughness={0.1} />
      </mesh>
      {/* Helmet lower jaw */}
      <mesh position={[0, -0.15, 0.02]}>
        <boxGeometry args={[0.7, 0.25, 0.55]} />
        <meshStandardMaterial color={MID} metalness={0.9} roughness={0.15} />
      </mesh>
      {/* Helmet crest / fin */}
      <mesh position={[0, 0.38, -0.05]}>
        <boxGeometry args={[0.06, 0.2, 0.35]} />
        <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={0.8} />
      </mesh>
      {/* Visor — wide continuous band */}
      <mesh position={[0, 0.05, 0.32]}>
        <boxGeometry args={[0.65, 0.14, 0.06]} />
        <meshStandardMaterial ref={visorRef} color={CYAN} emissive={CYAN} emissiveIntensity={1.2} transparent opacity={0.9} />
      </mesh>
      {/* Visor frame top */}
      <mesh position={[0, 0.13, 0.3]}>
        <boxGeometry args={[0.7, 0.02, 0.08]} />
        <meshStandardMaterial color={DARK} metalness={0.95} roughness={0.1} />
      </mesh>
      {/* Visor frame bottom */}
      <mesh position={[0, -0.03, 0.3]}>
        <boxGeometry args={[0.7, 0.02, 0.08]} />
        <meshStandardMaterial color={DARK} metalness={0.95} roughness={0.1} />
      </mesh>
      {/* Side vents */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.38, -0.05, 0.1]}>
          {[0, 1, 2].map((i) => (
            <mesh key={i} position={[0, i * 0.06 - 0.06, 0]}>
              <boxGeometry args={[0.04, 0.03, 0.15]} />
              <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={0.3} transparent opacity={0.6} />
            </mesh>
          ))}
        </group>
      ))}
      {/* Antenna nubs */}
      {[-1, 1].map((side) => (
        <mesh key={`ant${side}`} position={[side * 0.28, 0.35, -0.1]}>
          <cylinderGeometry args={[0.015, 0.01, 0.18]} />
          <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={1.5} />
        </mesh>
      ))}
    </group>
  );
};

/* ═══ NECK ═══ */
const Neck = () => (
  <group position={[0, 2.3, 0]}>
    <mesh>
      <cylinderGeometry args={[0.1, 0.15, 0.18, 8]} />
      <meshStandardMaterial color={MID} metalness={0.9} roughness={0.2} />
    </mesh>
    {/* Neck rings */}
    {[0.05, -0.05].map((y) => (
      <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.13, 0.012, 8, 16]} />
        <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={0.4} transparent opacity={0.5} />
      </mesh>
    ))}
  </group>
);

/* ═══ TORSO — layered armor plates ═══ */
const Torso = () => {
  const coreRef = useRef<THREE.MeshStandardMaterial>(null);
  const coreRingRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (coreRef.current) coreRef.current.emissiveIntensity = 1.5 + Math.sin(t * 3) * 0.8;
    if (coreRingRef.current) coreRingRef.current.rotation.z = t * 2;
  });

  return (
    <group position={[0, 1.4, 0]}>
      {/* Main chest */}
      <mesh>
        <boxGeometry args={[1.2, 1.1, 0.65]} />
        <meshStandardMaterial color={ARMOR} metalness={0.92} roughness={0.12} />
      </mesh>

      {/* Upper chest plate (layered) */}
      <mesh position={[0, 0.2, 0.33]}>
        <boxGeometry args={[1.0, 0.55, 0.04]} />
        <meshStandardMaterial color={MID} metalness={0.9} roughness={0.15} />
      </mesh>

      {/* Lower ab plate */}
      <mesh position={[0, -0.35, 0.33]}>
        <boxGeometry args={[0.8, 0.35, 0.04]} />
        <meshStandardMaterial color={DARK} metalness={0.9} roughness={0.15} />
      </mesh>
      {/* Ab line details */}
      {[-0.12, 0.12].map((x) => (
        <mesh key={x} position={[x, -0.35, 0.36]}>
          <boxGeometry args={[0.008, 0.3, 0.01]} />
          <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={0.3} transparent opacity={0.4} />
        </mesh>
      ))}

      {/* ── ARC REACTOR ── */}
      {/* Outer housing */}
      <mesh position={[0, 0.18, 0.36]}>
        <cylinderGeometry args={[0.22, 0.22, 0.04, 32]} />
        <meshStandardMaterial color={DARK} metalness={0.95} roughness={0.1} />
      </mesh>
      {/* Inner glow */}
      <mesh position={[0, 0.18, 0.39]}>
        <circleGeometry args={[0.17, 32]} />
        <meshStandardMaterial ref={coreRef} color={CYAN} emissive={CYAN} emissiveIntensity={2} />
      </mesh>
      {/* Spinning ring */}
      <mesh ref={coreRingRef} position={[0, 0.18, 0.385]}>
        <ringGeometry args={[0.17, 0.21, 6]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.6} transparent opacity={0.7} />
      </mesh>
      {/* Outer gold ring */}
      <mesh position={[0, 0.18, 0.375]}>
        <ringGeometry args={[0.21, 0.23, 32]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.3} transparent opacity={0.4} />
      </mesh>

      {/* Chest edge lines */}
      <lineSegments position={[0, 0, 0]}>
        <edgesGeometry args={[new THREE.BoxGeometry(1.21, 1.11, 0.66)]} />
        <lineBasicMaterial color={CYAN} transparent opacity={0.15} />
      </lineSegments>

      {/* Side chest vents */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.55, 0.1, 0.2]}>
          {[0, 1, 2, 3].map((i) => (
            <mesh key={i} position={[side * 0.05, i * 0.07 - 0.1, 0]}>
              <boxGeometry args={[0.12, 0.04, 0.2]} />
              <meshStandardMaterial color={DARK} metalness={0.9} roughness={0.15} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
};

/* ═══ SHOULDER PAD ═══ */
const Shoulder = ({ side }: { side: number }) => (
  <group position={[side * 0.78, 2.05, 0]}>
    {/* Main shoulder armor */}
    <mesh>
      <boxGeometry args={[0.35, 0.18, 0.45]} />
      <meshStandardMaterial color={ARMOR} metalness={0.92} roughness={0.12} />
    </mesh>
    {/* Upper ridge */}
    <mesh position={[side * 0.05, 0.1, 0]}>
      <boxGeometry args={[0.3, 0.04, 0.5]} />
      <meshStandardMaterial color={MID} metalness={0.9} roughness={0.15} />
    </mesh>
    {/* Accent light */}
    <mesh position={[side * 0.18, 0, 0.23]}>
      <circleGeometry args={[0.04, 16]} />
      <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={1} />
    </mesh>
    {/* Edge line */}
    <lineSegments>
      <edgesGeometry args={[new THREE.BoxGeometry(0.36, 0.19, 0.46)]} />
      <lineBasicMaterial color={CYAN} transparent opacity={0.2} />
    </lineSegments>
  </group>
);

/* ═══ ARM with upper+forearm+hand ═══ */
const Arm = ({ side }: { side: number }) => {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.6 + side) * 0.08;
    }
  });

  return (
    <group ref={ref} position={[side * 0.82, 1.55, 0]}>
      {/* Upper arm */}
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[0.22, 0.5, 0.22]} />
        <meshStandardMaterial color={ARMOR} metalness={0.92} roughness={0.12} />
      </mesh>
      {/* Elbow joint */}
      <mesh position={[0, -0.4, 0]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color={MID} metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Forearm */}
      <mesh position={[0, -0.7, 0]}>
        <boxGeometry args={[0.2, 0.45, 0.24]} />
        <meshStandardMaterial color={ARMOR} metalness={0.92} roughness={0.12} />
      </mesh>
      {/* Forearm armor plate */}
      <mesh position={[side * 0.07, -0.7, 0.13]}>
        <boxGeometry args={[0.1, 0.35, 0.04]} />
        <meshStandardMaterial color={MID} metalness={0.9} roughness={0.15} />
      </mesh>
      {/* Wrist light */}
      <mesh position={[0, -0.85, 0.13]}>
        <boxGeometry args={[0.1, 0.02, 0.02]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.8} />
      </mesh>
      {/* Hand */}
      <mesh position={[0, -1.0, 0]}>
        <boxGeometry args={[0.15, 0.15, 0.18]} />
        <meshStandardMaterial color={MID} metalness={0.85} roughness={0.2} />
      </mesh>
      {/* Fingers */}
      {[-0.04, 0, 0.04].map((z) => (
        <mesh key={z} position={[0, -1.12, z]}>
          <boxGeometry args={[0.03, 0.1, 0.04]} />
          <meshStandardMaterial color={DARK} metalness={0.8} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
};

/* ═══ WAIST / HIP ═══ */
const Waist = () => (
  <group position={[0, 0.7, 0]}>
    <mesh>
      <boxGeometry args={[0.9, 0.25, 0.55]} />
      <meshStandardMaterial color={MID} metalness={0.9} roughness={0.15} />
    </mesh>
    {/* Belt light */}
    <mesh position={[0, 0, 0.28]}>
      <boxGeometry args={[0.5, 0.03, 0.02]} />
      <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={0.5} transparent opacity={0.6} />
    </mesh>
    {/* Hip armor skirt */}
    {[-1, 1].map((side) => (
      <mesh key={side} position={[side * 0.35, -0.15, 0.1]}>
        <boxGeometry args={[0.25, 0.2, 0.4]} />
        <meshStandardMaterial color={ARMOR} metalness={0.92} roughness={0.12} />
      </mesh>
    ))}
    {/* Center front skirt */}
    <mesh position={[0, -0.18, 0.2]}>
      <boxGeometry args={[0.3, 0.2, 0.15]} />
      <meshStandardMaterial color={ARMOR} metalness={0.92} roughness={0.12} />
    </mesh>
  </group>
);

/* ═══ LEG with thigh + shin + foot ═══ */
const Leg = ({ side }: { side: number }) => {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5 + side * 2) * 0.04;
    }
  });

  return (
    <group ref={ref} position={[side * 0.3, 0.35, 0]}>
      {/* Thigh */}
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[0.28, 0.55, 0.28]} />
        <meshStandardMaterial color={ARMOR} metalness={0.92} roughness={0.12} />
      </mesh>
      {/* Thigh accent */}
      <mesh position={[side * 0.04, -0.2, 0.15]}>
        <boxGeometry args={[0.15, 0.35, 0.03]} />
        <meshStandardMaterial color={MID} metalness={0.9} roughness={0.15} />
      </mesh>
      {/* Knee joint */}
      <mesh position={[0, -0.52, 0.02]}>
        <sphereGeometry args={[0.13, 16, 16]} />
        <meshStandardMaterial color={DARK} metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Knee cap */}
      <mesh position={[0, -0.52, 0.14]}>
        <boxGeometry args={[0.15, 0.12, 0.06]} />
        <meshStandardMaterial color={ARMOR} metalness={0.92} roughness={0.12} />
      </mesh>
      {/* Knee light */}
      <mesh position={[0, -0.52, 0.18]}>
        <circleGeometry args={[0.03, 16]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={1.2} />
      </mesh>
      {/* Shin */}
      <mesh position={[0, -0.85, 0]}>
        <boxGeometry args={[0.24, 0.5, 0.26]} />
        <meshStandardMaterial color={ARMOR} metalness={0.92} roughness={0.12} />
      </mesh>
      {/* Shin plate */}
      <mesh position={[0, -0.85, 0.14]}>
        <boxGeometry args={[0.18, 0.4, 0.03]} />
        <meshStandardMaterial color={MID} metalness={0.9} roughness={0.15} />
      </mesh>
      {/* Ankle */}
      <mesh position={[0, -1.15, 0]}>
        <boxGeometry args={[0.2, 0.1, 0.2]} />
        <meshStandardMaterial color={DARK} metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Foot */}
      <mesh position={[0, -1.25, 0.06]}>
        <boxGeometry args={[0.28, 0.1, 0.42]} />
        <meshStandardMaterial color={ARMOR} metalness={0.92} roughness={0.12} />
      </mesh>
      {/* Toe cap */}
      <mesh position={[0, -1.25, 0.3]}>
        <boxGeometry args={[0.22, 0.08, 0.08]} />
        <meshStandardMaterial color={MID} metalness={0.9} roughness={0.15} />
      </mesh>
      {/* Foot thruster */}
      <mesh position={[0, -1.3, -0.08]}>
        <circleGeometry args={[0.06, 16]} />
        <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={0.4} transparent opacity={0.4} />
      </mesh>
    </group>
  );
};

/* ═══ BACKPACK / THRUSTER PACK ═══ */
const Backpack = () => (
  <group position={[0, 1.6, -0.38]}>
    {/* Main pack */}
    <mesh>
      <boxGeometry args={[0.7, 0.8, 0.25]} />
      <meshStandardMaterial color={DARK} metalness={0.9} roughness={0.15} />
    </mesh>
    {/* Thruster nozzles */}
    {[-0.2, 0.2].map((x) => (
      <group key={x} position={[x, -0.2, -0.1]}>
        <mesh>
          <cylinderGeometry args={[0.08, 0.1, 0.2, 8]} />
          <meshStandardMaterial color={MID} metalness={0.9} roughness={0.15} />
        </mesh>
        <mesh position={[0, -0.08, 0]}>
          <circleGeometry args={[0.08, 16]} />
          <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={0.3} transparent opacity={0.3} />
        </mesh>
      </group>
    ))}
    {/* Wing fins */}
    {[-1, 1].map((side) => (
      <mesh key={side} position={[side * 0.45, 0.15, -0.05]}>
        <boxGeometry args={[0.15, 0.55, 0.08]} />
        <meshStandardMaterial color={ARMOR} metalness={0.92} roughness={0.12} />
      </mesh>
    ))}
    {/* Pack light */}
    <mesh position={[0, 0.2, -0.13]}>
      <boxGeometry args={[0.15, 0.04, 0.01]} />
      <meshStandardMaterial color={PURPLE} emissive={PURPLE} emissiveIntensity={1} />
    </mesh>
  </group>
);

/* ═══ HOLOGRAPHIC RINGS orbiting the robot ═══ */
const HoloRings = () => {
  const r1 = useRef<THREE.Mesh>(null);
  const r2 = useRef<THREE.Mesh>(null);
  const r3 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (r1.current) { r1.current.rotation.x = t * 0.25; r1.current.rotation.y = t * 0.4; }
    if (r2.current) { r2.current.rotation.x = t * 0.35 + 1; r2.current.rotation.z = t * 0.25; }
    if (r3.current) { r3.current.rotation.y = t * 0.45 + 2; r3.current.rotation.z = t * 0.15; }
  });

  return (
    <group position={[0, 1.3, 0]}>
      <mesh ref={r1}>
        <torusGeometry args={[2.2, 0.008, 8, 128]} />
        <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={0.5} transparent opacity={0.25} />
      </mesh>
      <mesh ref={r2}>
        <torusGeometry args={[2.5, 0.006, 8, 128]} />
        <meshStandardMaterial color={PURPLE} emissive={PURPLE} emissiveIntensity={0.5} transparent opacity={0.2} />
      </mesh>
      <mesh ref={r3}>
        <torusGeometry args={[2.8, 0.005, 8, 128]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.3} transparent opacity={0.15} />
      </mesh>
    </group>
  );
};

/* ═══ ENERGY PLATFORM the robot stands on ═══ */
const EnergyPlatform = () => {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ringRef.current) ringRef.current.rotation.z = state.clock.elapsedTime * 0.5;
  });

  return (
    <group position={[0, -1.0, 0]}>
      {/* Glowing disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.8, 64]} />
        <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={0.15} transparent opacity={0.08} side={THREE.DoubleSide} />
      </mesh>
      {/* Spinning hexagonal ring */}
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[1.3, 1.5, 6]} />
        <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={0.4} transparent opacity={0.2} side={THREE.DoubleSide} />
      </mesh>
      {/* Outer ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[1.7, 1.75, 64]} />
        <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={0.5} transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

/* ═══ ORBITING DATA PARTICLES ═══ */
const DataParticles = () => {
  const groupRef = useRef<THREE.Group>(null);
  const particles = useMemo(() =>
    Array.from({ length: 30 }, (_, i) => ({
      angle: (i / 30) * Math.PI * 2,
      radius: 1.6 + Math.random() * 0.8,
      speed: 0.2 + Math.random() * 0.5,
      y: -0.3 + Math.random() * 3.2,
      size: 0.015 + Math.random() * 0.025,
      color: i % 3 === 0 ? GOLD : i % 3 === 1 ? PURPLE : CYAN,
    })), []);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.children.forEach((child, i) => {
      const p = particles[i];
      const t = state.clock.elapsedTime * p.speed + p.angle;
      child.position.x = Math.cos(t) * p.radius;
      child.position.z = Math.sin(t) * p.radius;
      child.position.y = p.y + Math.sin(t * 2) * 0.15;
    });
  });

  return (
    <group ref={groupRef}>
      {particles.map((p, i) => (
        <mesh key={i}>
          <sphereGeometry args={[p.size]} />
          <meshStandardMaterial color={p.color} emissive={p.color} emissiveIntensity={3} />
        </mesh>
      ))}
    </group>
  );
};

/* ═══ MOUSE-FOLLOWING CAMERA ═══ */
const MouseCamera = () => {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame(() => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouse.current.x * 1.0, 0.03);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 1.2 - mouse.current.y * 0.6, 0.03);
    camera.lookAt(0, 1.0, 0);
  });

  return null;
};

/* ═══════════════════════════════════
   MAIN ROBOT 3D EXPORT
   ═══════════════════════════════════ */
const Robot3D = () => (
  <div className="w-[460px] h-[560px]">
    <Canvas
      camera={{ position: [0, 1.2, 5.5], fov: 38 }}
      gl={{ alpha: true, antialias: true }}
    >
      <MouseCamera />

      {/* Lighting */}
      <ambientLight intensity={0.2} />
      <directionalLight position={[3, 5, 4]} intensity={1.0} color="#ffffff" />
      <pointLight position={[2, 3, 3]} intensity={1.5} color={CYAN} distance={15} />
      <pointLight position={[-2, 0, 2]} intensity={0.8} color={PURPLE} distance={12} />
      <pointLight position={[0, -1, 3]} intensity={0.5} color={GOLD} distance={10} />
      <spotLight position={[0, 6, 3]} intensity={1.5} angle={0.3} penumbra={0.6} color={CYAN} />

      <Float speed={1.0} rotationIntensity={0.08} floatIntensity={0.5}>
        <group>
          <Head />
          <Neck />
          <Torso />
          <Shoulder side={-1} />
          <Shoulder side={1} />
          <Arm side={-1} />
          <Arm side={1} />
          <Waist />
          <Leg side={-1} />
          <Leg side={1} />
          <Backpack />
          <EnergyPlatform />
          <HoloRings />
          <DataParticles />
        </group>
      </Float>

      <Sparkles count={60} size={1.8} speed={0.3} opacity={0.5} color={CYAN} scale={7} />
      <Sparkles count={25} size={1.2} speed={0.2} opacity={0.3} color={GOLD} scale={5} />
    </Canvas>
  </div>
);

export default Robot3D;
