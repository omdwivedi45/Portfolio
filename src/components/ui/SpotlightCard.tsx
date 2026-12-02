"use client";

import { MouseEvent, ReactNode, useRef } from "react";
import { cn } from "@/lib/utils";

/** Card with a soft radial glow that follows the cursor and a gradient border on hover. */
export default function SpotlightCard({
  children,
  className,
  glow = "rgba(139, 92, 246, 0.16)",
}: {
  children: ReactNode;
  className?: string;
  glow?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={cn("surface gradient-border group relative overflow-hidden transition-colors duration-500", className)}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), ${glow}, transparent 65%)` }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
