"use client";
import { motion } from "framer-motion";

const projects = [
  {
    index: "01",
    name: "PayPerPlay",
    desc: "Real-time micropayments on Solana.",
    year: "2026",
  },
  {
    index: "02",
    name: "Sir Alibi",
    desc: "Agent-based automation system.",
    year: "2026",
  },
  {
    index: "03",
    name: "Crewlytics",
    desc: "Workload prediction platform.",
    year: "2026",
  },
];

export default function Projects() {
  return (
    <section className="border-t border-white/10 mt-20 md:mt-32 px-8 md:px-12 py-40 md:py-48">

      <div className="max-w-[1400px] mx-auto">

        <div className="text-xs tracking-[0.3em] text-white/40 mb-16">
          02 / PROJECTS
        </div>

        {projects.map((p, i) => (
          <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ x: 8 }}
          transition={{ duration: 0.4 }}
          className="group grid md:grid-cols-[100px_1fr_auto] gap-12 py-16 border-t border-white/10 transition-all duration-300 hover:bg-white/[0.02]"
          >

            {/* INDEX */}
            <div className="text-white/30 tracking-[0.2em]">
              {p.index}
            </div>

            {/* TITLE */}
            <div>
              <h3 className="text-5xl md:text-6xl font-medium tracking-[-0.06em] text-white/80 group-hover:text-white transition">
                {p.name}
              </h3>
              <p className="text-white/50 mt-2">
                {p.desc}
              </p>
            </div>

            {/* YEAR */}
            <div className="text-white/40 text-right group-hover:translate-x-1 transition">
              {p.year} →
            </div>

          </motion.div>
        ))}

      </div>
    </section>
  );
}