"use client";

import { useSyncExternalStore } from "react";
import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import OrbitalSphere from "./OrbitalSphere";

/** Watches the data-theme attribute on <html>, so the 3D scene re-colours when the theme changes. */
function subscribeToTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function useIsLightTheme() {
  return useSyncExternalStore(
    subscribeToTheme,
    () => document.documentElement.getAttribute("data-theme") === "light",
    () => false,
  );
}

export default function OrbitalScene() {
  // For visitors who prefer reduced motion, render one still frame instead of animating.
  const reduceMotion = useReducedMotion();
  const light = useIsLightTheme();

  return (
    <div className="pointer-events-none absolute left-1/2 top-[43%] h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 sm:h-[650px] sm:w-[650px] md:h-[760px] md:w-[760px]">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.5]}
        frameloop={reduceMotion ? "demand" : "always"}
      >
        <OrbitalSphere light={light} />
      </Canvas>
    </div>
  );
}
