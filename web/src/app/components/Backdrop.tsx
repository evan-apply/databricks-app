"use client";

import { useEffect, useRef } from "react";

export default function Backdrop() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let t = 0;
    const animate = () => {
      t += 0.0025;
      const x1 = 55 + Math.sin(t) * 10;
      const y1 = -5 + Math.cos(t * 0.8) * 6;
      const x2 = -5 + Math.cos(t * 0.7) * 8;
      const y2 = 85 + Math.sin(t * 1.2) * 8;
      el.style.background = `radial-gradient(800px 400px at ${x1}% ${y1}%, rgba(244,117,33,0.18), transparent 60%), radial-gradient(700px 360px at ${x2}% ${y2}%, rgba(255,193,112,0.16), transparent 60%)`;
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
    />
  );
}


