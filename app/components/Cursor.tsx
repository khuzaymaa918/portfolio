"use client";

import { useEffect, useState } from "react";

export default function Cursor() {

    const [hovering, setHovering] = useState(false);

useEffect(() => {
  const handleEnter = () => setHovering(true);
  const handleLeave = () => setHovering(false);

  const links = document.querySelectorAll("a, button");

  links.forEach((el) => {
    el.addEventListener("mouseenter", handleEnter);
    el.addEventListener("mouseleave", handleLeave);
  });

  return () => {
    links.forEach((el) => {
      el.removeEventListener("mouseenter", handleEnter);
      el.removeEventListener("mouseleave", handleLeave);
    });
  };
}, []);

  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [ring, setRing] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  // smooth lag effect for outer ring
  useEffect(() => {
    const lerp = (start: number, end: number, factor: number) =>
      start + (end - start) * factor;

    const animate = () => {
      setRing((prev) => ({
        x: lerp(prev.x, pos.x, 0.15),
        y: lerp(prev.y, pos.y, 0.15),
      }));
      requestAnimationFrame(animate);
    };

    animate();
  }, [pos]);

  return (
    <>
      {/* OUTER RING */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[999]"
        style={{
          transform: `translate(${ring.x - 20}px, ${ring.y - 20}px)`,
        }}
      >
        <div className="w-10 h-10 border border-white/40 rounded-full" />
      </div>

      {/* INNER DOT */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[999]"
        style={{
          transform: `translate(${pos.x - 4}px, ${pos.y - 4}px)`,
        }}
      >
        <div className="w-2 h-2 bg-white rounded-full" />
      </div>
    </>
  );
}