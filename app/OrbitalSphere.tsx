"use client";

import { Float, Sparkles } from "@react-three/drei";

/** Dark theme: navy metal sphere glowing blue. Light theme: pale frosted sphere with a blue core. */
const PALETTE = {
  dark: {
    ambient: 0.5,
    sphere: "#09264A",
    metalness: 0.75,
    emissive: "#0044AA",
    emissiveIntensity: 0.8,
    innerRing: "#168BFF",
    outerRing: "#69C4FF",
    sparkles: "#168BFF",
  },
  light: {
    ambient: 1.1,
    sphere: "#EAF3FF",
    metalness: 0.2,
    emissive: "#9CC8FF",
    emissiveIntensity: 0.25,
    innerRing: "#087BFF",
    outerRing: "#4DA3FF",
    sparkles: "#087BFF",
  },
};

export default function OrbitalSphere({ light = false }: { light?: boolean }) {
  const c = light ? PALETTE.light : PALETTE.dark;

  return (
    <>
      <ambientLight intensity={c.ambient} />

      <pointLight position={[3, 3, 3]} intensity={4} color="#087BFF" />
      <pointLight position={[-3, -2, 2]} intensity={3} color="#00C8FF" />

      <Float speed={1.1} rotationIntensity={0.2} floatIntensity={0.2}>
        <group>
          <mesh>
            <sphereGeometry args={[1.35, 64, 64]} />
            <meshPhysicalMaterial
              color={c.sphere}
              metalness={c.metalness}
              roughness={0.18}
              clearcoat={1}
              emissive={c.emissive}
              emissiveIntensity={c.emissiveIntensity}
            />
          </mesh>

          <mesh>
            <sphereGeometry args={[0.62, 48, 48]} />
            <meshBasicMaterial color="#087BFF" transparent opacity={0.9} />
          </mesh>

          <mesh rotation={[0.8, 0.3, 0.4]}>
            <torusGeometry args={[1.85, 0.015, 16, 160]} />
            <meshBasicMaterial color={c.innerRing} />
          </mesh>

          <mesh rotation={[1.3, 0.8, 0.2]}>
            <torusGeometry args={[2.1, 0.01, 16, 160]} />
            <meshBasicMaterial color={c.outerRing} transparent opacity={0.8} />
          </mesh>
        </group>
      </Float>

      <Sparkles count={100} scale={[5, 5, 5]} size={2} speed={0.35} color={c.sparkles} />
    </>
  );
}
