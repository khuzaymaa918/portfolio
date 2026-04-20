"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="border-t border-white/10 mt-20 md:mt-32 px-8 md:px-12 py-40 md:py-48">

      <div className="max-w-[1400px] mx-auto">

        {/* SECTION LABEL */}
        <div className="text-xs tracking-[0.3em] text-white/40 mb-16">
          {"01 / ABOUT"}
        </div>

        <div className="grid md:grid-cols-2 gap-16">

          {/* LEFT */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-medium tracking-[-0.04em]"
          >
            Who I am
          </motion.h2>

          {/* RIGHT */}
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-lg text-white/70 leading-relaxed max-w-xl"
          >
            I’m a Computer Science and Computing Mathematics student at UMass Amherst.
            I build across AI, full-stack systems, and real-time infrastructure,
            focusing on creating high-impact products through code and data.
          </motion.p>

        </div>

      </div>
    </section>
  );
}