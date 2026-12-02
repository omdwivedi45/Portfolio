"use client";

import { useEffect, useRef } from "react";

/** Aurora blobs + grid + a cursor-following spotlight. Purely decorative. */
export default function AmbientGrid() {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = spotRef.current;
    if (!el) return;
    let frame = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${e.clientX - 350}px, ${e.clientY - 350}px, 0)`;
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      <div className="absolute inset-0 bg-grid mask-radial opacity-70" />
      <div className="absolute -top-40 left-[10%] h-[520px] w-[520px] rounded-full bg-violet-600/25 blur-[130px] animate-aurora" />
      <div
        className="absolute top-[20%] right-[-10%] h-[460px] w-[460px] rounded-full bg-indigo-500/20 blur-[130px] animate-aurora"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="absolute bottom-[-20%] left-[35%] h-[420px] w-[420px] rounded-full bg-cyan-400/10 blur-[130px] animate-aurora"
        style={{ animationDelay: "-12s" }}
      />
      <div
        ref={spotRef}
        className="absolute left-0 top-0 hidden h-[700px] w-[700px] rounded-full opacity-60 md:block"
        style={{
          background: "radial-gradient(circle, rgba(139,92,246,0.14) 0%, rgba(99,102,241,0.05) 40%, transparent 70%)",
          transform: "translate3d(-999px,-999px,0)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-950" />
    </div>
  );
}
