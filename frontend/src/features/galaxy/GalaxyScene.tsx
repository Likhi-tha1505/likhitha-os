import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import { lazy, Suspense } from "react";
import { Component, type ErrorInfo, type ReactNode } from "react";
import * as THREE from "three";
import type { PlanetId } from "../../pages/UniversePage";
import type { CharacterState } from "../character/dialogue";

const MiniLikhitha = lazy(() => import("../character/MiniLikhitha"));

class CharacterBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Mini Likhitha could not be loaded", error, info);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function CharacterFallback() {
  return (
    <group position={[3.7, 1.2, -1.4]} scale={0.48}>
      <mesh>
        <capsuleGeometry args={[0.38, 0.82, 8, 16]} />
        <meshStandardMaterial color="#5426A8" emissive="#5426A8" emissiveIntensity={0.22} />
      </mesh>
      <mesh position={[0, 0.86, 0]}>
        <sphereGeometry args={[0.48, 20, 20]} />
        <meshStandardMaterial color="#10102B" roughness={0.42} />
      </mesh>
    </group>
  );
}

type GalaxySceneProps = {
  selectedPlanet: PlanetId | null;
  onSelectPlanet: (planet: PlanetId | null) => void;
  reducedMotion: boolean;
  onCharacterActivate: () => void;
  characterState: CharacterState;
  quality: "high" | "balanced" | "low";
};

const planetConfig: Array<{
  id: PlanetId;
  label: string;
  color: string;
  radius: number;
  orbit: number;
  offset: number;
  accent: string;
  surface: "rings" | "nodes" | "bands" | "halo" | "strata" | "orbit";
}> = [
  { id: "about", label: "About", color: "#C4B5FD", accent: "#5426A8", radius: 0.28, orbit: 2.2, offset: 0.15, surface: "rings" },
  { id: "skills", label: "Skills", color: "#60A5FA", accent: "#10102B", radius: 0.34, orbit: 3.15, offset: 1.05, surface: "nodes" },
  { id: "projects", label: "Projects", color: "#8B5CF6", accent: "#C4B5FD", radius: 0.42, orbit: 4.1, offset: 2.0, surface: "bands" },
  { id: "achievements", label: "Achievements", color: "#F5C78E", accent: "#5426A8", radius: 0.32, orbit: 5.05, offset: 3.05, surface: "halo" },
  { id: "education", label: "Education", color: "#9DE8D0", accent: "#10102B", radius: 0.36, orbit: 5.9, offset: 4.05, surface: "strata" },
  { id: "contact", label: "Contact", color: "#F2A7C3", accent: "#5426A8", radius: 0.29, orbit: 6.75, offset: 5.1, surface: "orbit" },
];

function CameraController({
  selectedPlanet,
  reducedMotion,
}: {
  selectedPlanet: PlanetId | null;
  reducedMotion: boolean;
}) {
  const { camera } = useThree();

  useFrame((_, delta) => {
    const config = planetConfig.find((planet) => planet.id === selectedPlanet);
    const targetPosition = config
      ? new THREE.Vector3(
          Math.cos(config.offset) * config.orbit,
          0.7,
          Math.sin(config.offset) * config.orbit,
        ).multiplyScalar(0.72)
      : new THREE.Vector3(0, 7.5, 11);

    const smoothing = reducedMotion ? 1 : 1 - Math.exp(-delta * 2.4);
    camera.position.lerp(targetPosition, smoothing);
    camera.lookAt(config ? new THREE.Vector3(
      Math.cos(config.offset) * config.orbit,
      0,
      Math.sin(config.offset) * config.orbit,
    ) : new THREE.Vector3(0, 0, 0));
  });

  return null;
}

function CentralStar({ reducedMotion }: { reducedMotion: boolean }) {
  const starRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (starRef.current && !reducedMotion) {
      starRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <group>
      <mesh ref={starRef}>
        <sphereGeometry args={[0.82, 32, 32]} />
        <meshStandardMaterial
          color="#C4B5FD"
          emissive="#5426A8"
          emissiveIntensity={2.2}
          roughness={0.35}
        />
      </mesh>
      <mesh scale={1.28}>
        <sphereGeometry args={[0.82, 32, 32]} />
        <meshBasicMaterial color="#8B5CF6" transparent opacity={0.12} side={THREE.BackSide} />
      </mesh>
      <pointLight color="#C4B5FD" intensity={28} distance={18} />
    </group>
  );
}

function OrbitLine({ radius }: { radius: number }) {
  const points = useMemo(() => {
    const curve = new THREE.EllipseCurve(0, 0, radius, radius, 0, Math.PI * 2);
    return curve.getPoints(128).map((point) => new THREE.Vector3(point.x, 0, point.y));
  }, [radius]);

  const line = useMemo(() => {
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({
      color: "#A7A0C2",
      transparent: true,
      opacity: 0.2,
    });
    return new THREE.LineLoop(geometry, material);
  }, [points]);
  return <primitive object={line} />;
}

function Planet({
  config,
  selected,
  reducedMotion,
  onSelect,
}: {
  config: (typeof planetConfig)[number];
  selected: boolean;
  reducedMotion: boolean;
  onSelect: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock, pointer }) => {
    if (!groupRef.current) return;
    const speed = reducedMotion ? 0 : 0.025 + config.orbit * 0.002;
    const angle = config.offset + (reducedMotion ? 0 : clock.elapsedTime * speed);
    const floatOffset = reducedMotion ? 0 : Math.sin(clock.elapsedTime * 0.7 + config.offset) * 0.08;
    groupRef.current.position.set(
      Math.cos(angle) * config.orbit,
      floatOffset,
      Math.sin(angle) * config.orbit,
    );
    const activeScale = selected ? 1.25 : hovered ? 1.12 : 1;
    const targetScale = activeScale * (1 + (reducedMotion ? 0 : Math.sin(clock.elapsedTime * 1.2 + config.offset) * 0.012));
    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.09);

    const blink = reducedMotion
      ? 1
      : Math.sin(clock.elapsedTime * 1.05 + config.offset) > 0.985
        ? 0.12
        : 1;
    if (leftEyeRef.current) leftEyeRef.current.scale.y = blink;
    if (rightEyeRef.current) rightEyeRef.current.scale.y = blink;

    const eyeX = THREE.MathUtils.clamp(pointer.x * 0.018, -0.018, 0.018);
    const eyeY = THREE.MathUtils.clamp(pointer.y * 0.018, -0.018, 0.018);
    if (leftEyeRef.current) leftEyeRef.current.position.x = -config.radius * 0.34 + eyeX;
    if (rightEyeRef.current) rightEyeRef.current.position.x = config.radius * 0.34 + eyeX;
    if (leftEyeRef.current) leftEyeRef.current.position.y = config.radius * 0.12 + eyeY;
    if (rightEyeRef.current) rightEyeRef.current.position.y = config.radius * 0.12 + eyeY;
  });

  return (
    <group
      ref={groupRef}
      name={`${config.id}-planet`}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "default";
      }}
      onClick={(event) => {
        event.stopPropagation();
        onSelect();
      }}
    >
      <mesh
        castShadow
        receiveShadow
      >
        <sphereGeometry args={[config.radius, 24, 24]} />
        <meshStandardMaterial
          color={config.color}
          emissive={config.color}
          emissiveIntensity={selected ? 1.05 : hovered ? 0.72 : 0.34}
          roughness={0.48}
          metalness={0.12}
        />
      </mesh>

      {config.surface === "rings" && (
        <mesh rotation={[1.38, 0.18, 0.3]} scale={1.28}>
          <torusGeometry args={[config.radius * 1.12, 0.018, 8, 32]} />
          <meshBasicMaterial color={config.accent} transparent opacity={0.82} />
        </mesh>
      )}
      {config.surface === "nodes" && (
        <>
          {[-0.72, 0, 0.72].map((x) => (
            <mesh key={x} position={[x * config.radius, 0.48 * config.radius, config.radius * 0.82]}>
              <sphereGeometry args={[0.025, 12, 12]} />
              <meshBasicMaterial color={config.accent} />
            </mesh>
          ))}
        </>
      )}
      {config.surface === "bands" && (
        <>
          <mesh position={[0, 0.34 * config.radius, 0]} rotation={[0.2, 0, 0]} scale={[1.02, 0.12, 1.02]}>
            <torusGeometry args={[config.radius, 0.018, 8, 36]} />
            <meshBasicMaterial color={config.accent} transparent opacity={0.75} />
          </mesh>
          <mesh position={[0, -0.34 * config.radius, 0]} rotation={[0.2, 0, 0]} scale={[1.02, 0.12, 1.02]}>
            <torusGeometry args={[config.radius, 0.018, 8, 36]} />
            <meshBasicMaterial color={config.accent} transparent opacity={0.55} />
          </mesh>
        </>
      )}
      {config.surface === "halo" && (
        <mesh scale={1.18}>
          <torusGeometry args={[config.radius, 0.025, 8, 40]} />
          <meshBasicMaterial color={config.accent} transparent opacity={0.72} />
        </mesh>
      )}
      {config.surface === "strata" && (
        <>
          {[-0.38, 0, 0.38].map((y) => (
            <mesh key={y} position={[0, y * config.radius, config.radius * 0.86]} scale={[1.8, 0.08, 0.15]}>
              <sphereGeometry args={[0.12, 12, 12]} />
              <meshBasicMaterial color={config.accent} transparent opacity={0.72} />
            </mesh>
          ))}
        </>
      )}
      {config.surface === "orbit" && (
        <>
          <mesh rotation={[1.1, 0.12, 0]} scale={1.32}>
            <torusGeometry args={[config.radius, 0.018, 8, 32]} />
            <meshBasicMaterial color={config.accent} transparent opacity={0.82} />
          </mesh>
          <mesh position={[config.radius * 1.32, 0, 0]}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshBasicMaterial color="#F5F3FF" />
          </mesh>
        </>
      )}

      <mesh
        ref={leftEyeRef}
        position={[-config.radius * 0.34, config.radius * 0.12, config.radius * 0.93]}
        scale={[1, 1, 0.45]}
      >
        <sphereGeometry args={[config.radius * 0.075, 12, 12]} />
        <meshStandardMaterial color="#080817" roughness={0.3} />
      </mesh>
      <mesh
        ref={rightEyeRef}
        position={[config.radius * 0.34, config.radius * 0.12, config.radius * 0.93]}
        scale={[1, 1, 0.45]}
      >
        <sphereGeometry args={[config.radius * 0.075, 12, 12]} />
        <meshStandardMaterial color="#080817" roughness={0.3} />
      </mesh>
      <mesh
        position={[0, -config.radius * 0.18, config.radius * 0.94]}
        scale={[1.05, selected ? 0.55 : 0.28, 0.35]}
      >
        <sphereGeometry args={[config.radius * 0.08, 12, 12]} />
        <meshBasicMaterial color={hovered || selected ? "#F5F3FF" : config.accent} transparent opacity={0.82} />
      </mesh>

      {selected && (
        <mesh scale={1.55}>
          <sphereGeometry args={[config.radius, 20, 20]} />
          <meshBasicMaterial color={config.color} transparent opacity={0.12} side={THREE.BackSide} />
        </mesh>
      )}
    </group>
  );
}

function StarField({ reducedMotion }: { reducedMotion: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const values = new Float32Array(900 * 3);
    for (let index = 0; index < 900; index += 1) {
      const radius = 10 + Math.random() * 26;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      values[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
      values[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      values[index * 3 + 2] = radius * Math.cos(phi);
    }
    return values;
  }, []);

  useFrame((_, delta) => {
    if (pointsRef.current && !reducedMotion) {
      pointsRef.current.rotation.y += delta * 0.008;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#C4B5FD" size={0.045} sizeAttenuation transparent opacity={0.72} />
    </points>
  );
}

function Nebula() {
  return (
    <group>
      <mesh position={[-7, 2, -9]} scale={[5, 2.2, 1]}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshBasicMaterial color="#5426A8" transparent opacity={0.09} side={THREE.BackSide} />
      </mesh>
      <mesh position={[8, -3, -12]} scale={[4, 1.8, 1]}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshBasicMaterial color="#60A5FA" transparent opacity={0.055} side={THREE.BackSide} />
      </mesh>
    </group>
  );
}

export default function GalaxyScene({
  selectedPlanet,
  onSelectPlanet,
  reducedMotion,
  onCharacterActivate,
  characterState,
  quality,
}: GalaxySceneProps) {
  const dpr: [number, number] =
    quality === "high" ? [1, 2] : quality === "low" ? [0.75, 1] : [1, 1.5];
  return (
    <Canvas
      className="galaxy-canvas"
      dpr={dpr}
      camera={{ position: [0, 7.5, 11], fov: 48, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onPointerMissed={() => onSelectPlanet(null)}
    >
      <color attach="background" args={["#080817"]} />
      <fog attach="fog" args={["#080817", 12, 38]} />
      <ambientLight intensity={0.35} />
      <StarField reducedMotion={reducedMotion} />
      <Nebula />
      <CentralStar reducedMotion={reducedMotion} />
      {planetConfig.map((planet) => (
        <group key={planet.id}>
          <OrbitLine radius={planet.orbit} />
          <Planet
            config={planet}
            selected={selectedPlanet === planet.id}
            reducedMotion={reducedMotion}
            onSelect={() =>
              onSelectPlanet(selectedPlanet === planet.id ? null : planet.id)
            }
          />
        </group>
      ))}
      <CharacterBoundary fallback={<CharacterFallback />}>
        <Suspense fallback={null}>
          <MiniLikhitha
            selectedPlanet={selectedPlanet}
            reducedMotion={reducedMotion}
            onActivate={onCharacterActivate}
            characterState={characterState}
          />
        </Suspense>
      </CharacterBoundary>
      <CameraController
        selectedPlanet={selectedPlanet}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
}
