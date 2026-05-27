import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars, Trail } from "@react-three/drei";
import { useRef, useMemo, useEffect, useState } from "react";
import * as THREE from "three";

/* ── Infinite cyber grid that scrolls toward camera ── */
const CyberGrid = () => {
  const mat = useRef<THREE.ShaderMaterial>(null);

  const shader = useMemo(() => ({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color("#00ffe7") },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColor;
      varying vec2 vUv;
      void main() {
        vec2 uv = vUv * 40.0;
        uv.y += uTime * 2.0;
        vec2 grid = abs(fract(uv - 0.5) - 0.5) / fwidth(uv);
        float line = min(grid.x, grid.y);
        float alpha = 1.0 - min(line, 1.0);
        float fade = smoothstep(0.0, 0.4, vUv.y) * smoothstep(1.0, 0.6, vUv.y);
        alpha *= fade * 0.25;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
  }), []);

  useFrame((state) => {
    if (mat.current) mat.current.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4, 0]}>
      <planeGeometry args={[80, 80, 1, 1]} />
      <shaderMaterial ref={mat} {...shader} transparent side={THREE.DoubleSide} />
    </mesh>
  );
};

/* ── Neon wireframe shapes that orbit slowly ── */
const OrbitShape = ({ radius, speed, offset, shape, color }: {
  radius: number; speed: number; offset: number; shape: string; color: string;
}) => {
  const ref = useRef<THREE.Mesh>(null);
  const geo = useMemo(() => {
    switch (shape) {
      case "oct": return new THREE.OctahedronGeometry(0.5);
      case "ico": return new THREE.IcosahedronGeometry(0.45);
      case "tor": return new THREE.TorusGeometry(0.35, 0.15, 8, 16);
      case "tet": return new THREE.TetrahedronGeometry(0.5);
      case "dod": return new THREE.DodecahedronGeometry(0.4);
      default: return new THREE.BoxGeometry(0.5, 0.5, 0.5);
    }
  }, [shape]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed + offset;
    ref.current.position.x = Math.cos(t) * radius;
    ref.current.position.z = Math.sin(t) * radius;
    ref.current.position.y = Math.sin(t * 1.5) * 1.5;
    ref.current.rotation.x = t * 0.7;
    ref.current.rotation.y = t * 0.5;
  });

  return (
    <mesh ref={ref} geometry={geo}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.6}
        wireframe
        transparent
        opacity={0.7}
      />
    </mesh>
  );
};

/* ── Shooting comets that leave trails ── */
const ShootingComet = ({ delay }: { delay: number }) => {
  const ref = useRef<THREE.Mesh>(null);
  const startTime = useRef(delay);

  useFrame((state) => {
    if (!ref.current) return;
    const t = ((state.clock.elapsedTime - startTime.current) % 8);
    if (t < 0) return;
    const progress = t / 4;
    ref.current.position.x = -15 + progress * 30;
    ref.current.position.y = 8 - progress * 6;
    ref.current.position.z = -10 + Math.sin(progress * Math.PI) * 3;
    ref.current.visible = t < 4;
  });

  return (
    <Trail width={0.3} length={8} color="#00ffe7" attenuation={(w) => w * w}>
      <mesh ref={ref}>
        <sphereGeometry args={[0.05]} />
        <meshStandardMaterial color="#00ffe7" emissive="#00ffe7" emissiveIntensity={3} />
      </mesh>
    </Trail>
  );
};

/* ── Floating particles that react to mouse ── */
const ReactiveParticles = () => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const count = 200;
  const mouse = useRef(new THREE.Vector2(0, 0));
  const { viewport } = useThree();

  const data = useMemo(() =>
    Array.from({ length: count }, () => ({
      pos: new THREE.Vector3(
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20 - 5
      ),
      speed: 0.2 + Math.random() * 0.8,
      offset: Math.random() * Math.PI * 2,
      scale: 0.02 + Math.random() * 0.04,
    })), []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const mx = mouse.current.x * viewport.width * 0.5;
    const my = mouse.current.y * viewport.height * 0.5;

    data.forEach((d, i) => {
      const t = state.clock.elapsedTime * d.speed + d.offset;
      dummy.position.set(
        d.pos.x + Math.sin(t) * 0.5,
        d.pos.y + Math.cos(t * 0.7) * 0.3,
        d.pos.z
      );

      // Mouse repulsion
      const dx = dummy.position.x - mx;
      const dy = dummy.position.y - my;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 3) {
        const force = (3 - dist) * 0.15;
        dummy.position.x += (dx / dist) * force;
        dummy.position.y += (dy / dist) * force;
      }

      dummy.scale.setScalar(d.scale);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshStandardMaterial color="#00ffe7" emissive="#00ffe7" emissiveIntensity={2} transparent opacity={0.8} />
    </instancedMesh>
  );
};

/* ── Volumetric light beams ── */
const LightBeams = () => {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.05;
  });

  return (
    <group ref={ref}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, 4, 0]} rotation={[0, (i * Math.PI * 2) / 3, 0.3]}>
          <coneGeometry args={[8, 20, 4, 1, true]} />
          <meshStandardMaterial
            color={i === 1 ? "#7b2fff" : "#00ffe7"}
            transparent
            opacity={0.015}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
};

/* ── Main 3D Background Scene ── */
const Scene3DBackground = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const shapes = useMemo(() => [
    { radius: 8, speed: 0.15, offset: 0, shape: "oct", color: "#00ffe7" },
    { radius: 10, speed: 0.1, offset: 2, shape: "ico", color: "#ffd700" },
    { radius: 12, speed: 0.08, offset: 4, shape: "tor", color: "#7b2fff" },
    { radius: 9, speed: 0.12, offset: 1, shape: "tet", color: "#00ffe7" },
    { radius: 11, speed: 0.09, offset: 3, shape: "dod", color: "#ffd700" },
    { radius: 7, speed: 0.18, offset: 5, shape: "box", color: "#7b2fff" },
    { radius: 13, speed: 0.07, offset: 1.5, shape: "oct", color: "#00ffe7" },
    { radius: 6, speed: 0.2, offset: 3.5, shape: "ico", color: "#ffd700" },
  ], []);

  return (
    <div className="fixed inset-0 z-0" style={{ pointerEvents: "none" }}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: "transparent" }}
      >
        <CameraScroll scrollY={scrollY} />
        <ambientLight intensity={0.15} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#00ffe7" distance={30} />
        <pointLight position={[-5, -3, 3]} intensity={0.8} color="#7b2fff" distance={25} />
        <pointLight position={[0, -5, -5]} intensity={0.5} color="#ffd700" distance={20} />

        <Stars radius={80} depth={60} count={2500} factor={4} saturation={0} fade speed={0.3} />

        {shapes.map((s, i) => (
          <OrbitShape key={i} {...s} />
        ))}

        <ReactiveParticles />
        <CyberGrid />
        <LightBeams />
        <ShootingComet delay={0} />
        <ShootingComet delay={3} />
        <ShootingComet delay={6} />
      </Canvas>
    </div>
  );
};

/* ── Camera parallax on scroll ── */
const CameraScroll = ({ scrollY }: { scrollY: number }) => {
  const { camera } = useThree();

  useFrame(() => {
    const target = scrollY * 0.002;
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, -target, 0.05);
    camera.rotation.x = THREE.MathUtils.lerp(camera.rotation.x, -target * 0.03, 0.05);
  });

  return null;
};

export default Scene3DBackground;
