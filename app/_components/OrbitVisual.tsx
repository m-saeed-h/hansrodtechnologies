"use client";

import { motion } from "framer-motion";

/** The glowing orbit illustration (homepage About section; South Africa hero). Decorative only. */
export default function OrbitVisual({
  label,
  from = "right",
  animateOnLoad = false,
}: {
  label: string;
  /** Which side it slides in from. */
  from?: "left" | "right";
  /** true: play the entrance on page load (for heroes). false: play when scrolled into view. */
  animateOnLoad?: boolean;
}) {
  const hidden = { opacity: 0, x: from === "right" ? 35 : -35 };
  const shown = { opacity: 1, x: 0 };

  return (
    <motion.div
      initial={hidden}
      {...(animateOnLoad
        ? { animate: shown }
        : { whileInView: shown, viewport: { once: true } })}
      transition={{ duration: 0.9, delay: animateOnLoad ? 0.2 : 0 }}
      aria-hidden="true"
      className="relative mx-auto flex aspect-square w-full max-w-[480px] items-center justify-center"
    >
      <div className="absolute inset-10 rounded-full bg-blue-600/20 blur-[90px]" />

      <div className="relative flex aspect-square w-[85%] items-center justify-center rounded-full border border-brand/20 bg-linear-to-br from-blue-500/10 via-surface to-page shadow-[0_0_80px_-30px_#087BFF]">
        <div className="absolute inset-5 rounded-full border border-blue-400/20" />
        <div className="absolute inset-12 rounded-full border border-blue-400/10" />

        <div className="absolute h-full w-full rounded-full border border-dashed border-blue-400/30 motion-safe:animate-[spin_25s_linear_infinite]" />

        <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-brand/20 shadow-[0_0_60px_#087BFF]">
          <div className="h-16 w-16 rounded-full bg-linear-to-br from-cyan-300 via-brand to-blue-900 shadow-[0_0_35px_#087BFF]" />
        </div>

        <div className="absolute left-[8%] top-[28%] h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_20px_#00C8FF]" />
        <div className="absolute right-[12%] top-[35%] h-2.5 w-2.5 rounded-full bg-brand shadow-[0_0_20px_#087BFF]" />
        <div className="absolute bottom-[15%] left-[30%] h-2.5 w-2.5 rounded-full bg-blue-300 shadow-[0_0_20px_#087BFF]" />

        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-brand/20 bg-page/80 px-5 py-2 text-xs font-semibold tracking-widest text-accent backdrop-blur-md">
          {label}
        </div>
      </div>
    </motion.div>
  );
}
