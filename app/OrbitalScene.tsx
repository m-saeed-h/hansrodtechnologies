"use client";

import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import OrbitalSphere from "./OrbitalSphere";

export default function OrbitalScene() {
  // For visitors who prefer reduced motion, render one still frame instead of animating.
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute left-1/2 top-[43%] h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 sm:h-[650px] sm:w-[650px] md:h-[760px] md:w-[760px]">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.5]}
        frameloop={reduceMotion ? "demand" : "always"}
      >
        <OrbitalSphere />
      </Canvas>
    </div>
  );
}
