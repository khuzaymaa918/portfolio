"use client";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b border-white/5 bg-black">

      <div className="max-w-[1400px] mx-auto px-8 md:px-12 w-full flex justify-between items-center">

        {/* LEFT */}
        <div className="text-sm tracking-[0.3em] text-white/80">
          KM.
        </div>

        {/* RIGHT */}
        <nav className="hidden md:flex gap-8 text-sm text-white/50">

          <a href="#about" className="hover:text-white transition">
            About
          </a>

          <a href="#projects" className="hover:text-white transition">
            Projects
          </a>

        </nav>

      </div>
    </header>
  );
}