"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  highlight: string;
  description?: string;
  align?: "left" | "center";
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function SectionHeader({
  index,
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
}: SectionHeaderProps) {
  const centered = align === "center";
  const words = [
    ...title.split(" ").map((w) => ({ w, hl: false })),
    ...highlight.split(" ").map((w) => ({ w, hl: true })),
  ];

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className={`mb-14 md:mb-20 ${centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}
    >
      <motion.div
        variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease } } }}
        className={`mb-5 flex items-center gap-3 ${centered ? "justify-center" : ""}`}
      >
        <span className="font-mono text-xs text-zinc-500">{index}</span>
        <motion.span
          variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.8, delay: 0.1, ease } } }}
          className="h-px w-10 origin-left bg-gradient-to-r from-violet-400/70 to-transparent"
        />
        <span className="eyebrow">{eyebrow}</span>
      </motion.div>

      <h2
        aria-label={`${title} ${highlight}`}
        className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl"
      >
        {words.map(({ w, hl }, i) => (
          <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.1em] align-bottom">
            <motion.span
              className={`inline-block ${hl ? "text-gradient" : ""}`}
              variants={{
                hidden: { y: "105%", opacity: 0 },
                show: { y: "0%", opacity: 1, transition: { duration: 0.75, delay: 0.08 + i * 0.06, ease } },
              }}
            >
              {w}
            </motion.span>
            {i < words.length - 1 && " "}
          </span>
        ))}
      </h2>

      {description && (
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 14 },
            show: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.15 + words.length * 0.06, ease } },
          }}
          className={`mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 md:text-lg ${centered ? "mx-auto" : ""}`}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
