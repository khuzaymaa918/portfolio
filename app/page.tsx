"use client";

import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Navbar from "./components/Navbar";
import Experience from "./components/Experience";
import Contact from "./components/Contact";


export default function Home() {
  return (
<main className="relative">

  {/* BACKGROUND GLOW */}
  <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_40%)]" />

  <Navbar />
  <Hero />
  <About />
  <Projects />
  <Experience />
  <Contact />
</main>
  );
}