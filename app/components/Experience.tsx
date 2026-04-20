"use client";
import { motion } from "framer-motion";

const exp = [
  {
    year: "2025",
    role: "AI Research Intern",
    company: "CloudxLab",
    desc: "Authored technical blogs on AI in healthcare and data systems."
  },
  {
    year: "2024",
    role: "Hackathon Finalist",
    company: "CI DeCode",
    desc: "Built OSINT-based analysis system for digital footprint mapping."
  },
];

export default function Experience() {
  return (
    <section className="px-8 md:px-12 py-40 md:py-48">

      <div className="max-w-[1400px] mx-auto">

        <div className="text-xs tracking-[0.3em] text-white/40 mb-16">
          03 / EXPERIENCE
        </div>

        {exp.map((e, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="grid md:grid-cols-[150px_1fr] gap-12 py-12 border-t border-white/5"
          >
            <div className="text-white/30">{e.year}</div>

            <div>
              <h3 className="text-xl text-white/90">{e.role}</h3>
              <p className="text-white/40">{e.company}</p>
              <p className="text-white/50 mt-2 max-w-xl">{e.desc}</p>
            </div>
          </motion.div>
        ))}

      </div>
    </section>
  );
}