import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import type { PlanetId } from "../../pages/UniversePage";
import type { CharacterState } from "./dialogue";

type MiniLikhithaProps = {
  selectedPlanet: PlanetId | null;
  reducedMotion: boolean;
  onActivate: () => void;
  characterState: CharacterState;
};

export default function MiniLikhitha({
  selectedPlanet,
  reducedMotion,
  onActivate,
  characterState,
}: MiniLikhithaProps) {
  const { scene } = useGLTF("/assets/character/mini-likhitha.glb");
  const modelRef = useRef<THREE.Group>(null);
  const clone = useMemo(() => scene.clone(true), [scene]);
  const trail = useMemo(() => {
    const positions = new Float32Array(30 * 3);
    for (let index = 0; index < 30; index += 1) {
      positions[index * 3] = -0.45 - index * 0.018;
      positions[index * 3 + 1] = -0.12 - index * 0.006;
      positions[index * 3 + 2] = -0.2;
    }
    return positions;
  }, []);

  useFrame(({ clock }, delta) => {
    if (!modelRef.current) return;
    const time = reducedMotion ? 0 : clock.elapsedTime;
    const selectedIndex = selectedPlanet
      ? ["about", "skills", "projects", "achievements", "education", "contact"].indexOf(selectedPlanet)
      : -1;
    const target = selectedIndex >= 0
      ? new THREE.Vector3(
          Math.cos((selectedIndex + 1) * 1.03) * 2.25,
          1.15,
          Math.sin((selectedIndex + 1) * 1.03) * 2.25,
        )
      : new THREE.Vector3(3.7, 1.2, -1.4);

    const smoothing = reducedMotion ? 1 : 1 - Math.exp(-delta * 1.8);
    modelRef.current.position.lerp(target, smoothing);
    modelRef.current.position.y += reducedMotion ? 0 : Math.sin(time * 1.1) * 0.002;

    if (characterState === "TRAVELLING" || characterState === "RETURNING") {
      modelRef.current.rotation.z = Math.sin(time * 2.4) * 0.08;
      modelRef.current.rotation.y += delta * 0.35;
    } else if (characterState === "THINKING") {
      modelRef.current.rotation.z = -0.12;
    } else if (characterState === "CELEBRATING") {
      modelRef.current.position.y += reducedMotion ? 0 : Math.sin(time * 3) * 0.02;
      modelRef.current.rotation.z = 0;
    } else {
      modelRef.current.rotation.z *= 1 - Math.min(delta * 4, 1);
    }

    const lookTarget = selectedIndex >= 0
      ? new THREE.Vector3(
          Math.cos((selectedIndex + 1) * 1.03) * 3.15,
          0,
          Math.sin((selectedIndex + 1) * 1.03) * 3.15,
        )
      : new THREE.Vector3(0, 0, 0);
    modelRef.current.lookAt(lookTarget);
  });

  return (
    <group ref={modelRef} position={[3.7, 1.2, -1.4]} scale={0.48}>
      <primitive
        object={clone}
        onClick={(event: { stopPropagation: () => void }) => {
          event.stopPropagation();
          onActivate();
        }}
      />
      <points position={[-0.35, -0.15, -0.25]}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[trail, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#60A5FA" size={0.025} transparent opacity={0.38} />
      </points>
    </group>
  );
}

useGLTF.preload("/assets/character/mini-likhitha.glb");
