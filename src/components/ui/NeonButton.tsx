"use client";

import { ReactNode, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface NeonButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  icon?: ReactNode;
  external?: boolean;
  download?: string;
  className?: string;
}

/** Link-button that is gently pulled toward the cursor (magnetic hover). */
export default function NeonButton({
  href,
  children,
  variant = "primary",
  icon,
  external,
  download,
  className,
}: NeonButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 15 });

  const base =
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-medium transition-[box-shadow,background-color,border-color] duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/60";
  const styles =
    variant === "primary"
      ? "bg-white text-zinc-950 hover:shadow-[0_0_40px_-6px_rgba(167,139,250,0.75)]"
      : "border border-white/12 bg-white/[0.03] text-zinc-100 backdrop-blur hover:border-violet-400/50 hover:bg-white/[0.06]";

  return (
    <motion.a
      ref={ref}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      download={download}
      style={{ x, y }}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        x.set((e.clientX - (r.left + r.width / 2)) * 0.3);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.4);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileTap={{ scale: 0.96 }}
      className={cn(base, styles, className)}
    >
      {variant === "primary" && (
        <span
          aria-hidden
          className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-violet-300/40 to-transparent opacity-0 transition-all duration-700 group-hover:left-full group-hover:opacity-100"
        />
      )}
      <span className="relative">{children}</span>
      {icon && <span className="relative transition-transform duration-300 group-hover:translate-x-0.5">{icon}</span>}
    </motion.a>
  );
}
