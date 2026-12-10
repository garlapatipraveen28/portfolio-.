"use client";

import { motion } from "framer-motion";

export default function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,#000_55%,transparent_100%)]" />

      {/* Top-left electric indigo glow */}
      <motion.div
        animate={{
          x: [0, 28, -12, 0],
          y: [0, 18, -16, 0],
          scale: [1, 1.06, 0.96, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-indigo-500/18 dark:bg-indigo-600/20 blur-[110px]"
      />

      {/* Top-right cyan glow */}
      <motion.div
        animate={{
          x: [0, -24, 16, 0],
          y: [0, -18, 24, 0],
          scale: [1, 0.95, 1.05, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-16 -right-32 h-[26rem] w-[26rem] rounded-full bg-cyan-400/16 dark:bg-cyan-500/15 blur-[110px]"
      />

      {/* Lower ambient violet glow */}
      <motion.div
        animate={{
          x: [0, 20, -20, 0],
          y: [0, -20, 15, 0],
        }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-10rem] left-1/3 h-[24rem] w-[28rem] rounded-full bg-violet-500/12 dark:bg-violet-600/15 blur-[120px]"
      />
    </div>
  );
}
