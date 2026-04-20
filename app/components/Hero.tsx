"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-between px-8 md:px-12 py-16">

      {/* TOP */}
      <div className="text-xs tracking-[0.3em] text-white/40">
        PORTFOLIO — 2026
      </div>

      {/* CENTER */}
      <div>
        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[clamp(6rem,14vw,12rem)] font-semibold tracking-[-0.08em] leading-[0.85]"
        >
          Khuzayma
        </motion.h1>

        <div className="text-white/30 text-4xl my-2">/</div>

        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="text-[clamp(6rem,14vw,12rem)] font-semibold tracking-[-0.08em] leading-[0.85]"
        >
          Mushtaq
        </motion.h1>
      </div>

      {/* BOTTOM */}
      <div className="flex justify-between items-end text-sm text-white/50">

        <div>
          <p className="text-white/80 text-base">
            Computer Science & Computing Mathematics student.
          </p>
          <p className="mt-1 text-white/60">
            Building intelligent systems through code, AI, and Web3.
          </p>
        </div>

        <div className="text-right hidden md:block text-white/60">
          <p>Based in Amherst, MA</p>
          <p>UMass Amherst · Honors College</p>
        </div>

      </div>

    </section>
  );
}