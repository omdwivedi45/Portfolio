"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { MapPin, Calendar, ArrowUpRight, X } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Reveal from "@/components/ui/Reveal";
import { EXPERIENCES } from "@/data/portfolioData";

export default function ExperienceSection() {
  const [photo, setPhoto] = useState<{ src: string; alt: string } | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 75%", "end 60%"] });
  const railScale = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });

  return (
    <section id="experience" className="section">
      <div className="container-x">
        <SectionHeader
          index="02"
          eyebrow="Experience"
          title="Where I've been"
          highlight="building."
          description="From client-facing roadmaps to shipping AI products for a Chartered Accountancy firm."
        />

        <div ref={timelineRef} className="relative">
          {/* timeline rail: faint track + gradient that draws in as you scroll */}
          <div className="absolute left-[11px] top-2 bottom-2 w-px bg-white/[0.06] md:left-[calc(25%-1px)]" />
          <motion.div
            style={{ scaleY: railScale }}
            className="absolute left-[11px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-violet-400 via-indigo-400 to-cyan-300 shadow-[0_0_12px_rgba(139,92,246,0.8)] md:left-[calc(25%-1px)]"
          />

          <div className="space-y-10">
            {EXPERIENCES.map((exp, idx) => (
              <Reveal key={exp.id} delay={idx * 0.1}>
                <div className="relative grid gap-6 pl-10 md:grid-cols-4 md:gap-10 md:pl-0">
                  {/* node */}
                  <span className="absolute left-0 top-2 grid h-[23px] w-[23px] place-items-center rounded-full border border-violet-400/50 bg-ink-950 md:left-[calc(25%-12px)]">
                    <span className={`h-2 w-2 rounded-full ${exp.isCurrent ? "bg-emerald-400 shadow-[0_0_12px_#34d399]" : "bg-violet-400"}`} />
                  </span>

                  {/* meta */}
                  <div className="md:pr-10 md:text-right">
                    <p className="flex items-center gap-2 font-mono text-xs text-zinc-400 md:justify-end">
                      <Calendar className="h-3.5 w-3.5" /> {exp.period}
                    </p>
                    <p className="mt-2 flex items-center gap-2 text-sm text-zinc-500 md:justify-end">
                      <MapPin className="h-3.5 w-3.5" /> {exp.location}
                    </p>
                    {exp.isCurrent && (
                      <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> Current role
                      </span>
                    )}
                  </div>

                  {/* card */}
                  <div className="md:col-span-3">
                    <SpotlightCard className="p-7 md:p-9">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <h3 className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl">{exp.role}</h3>
                          <p className="mt-1 text-base text-violet-300">{exp.company}</p>
                        </div>
                        {exp.image && (
                          <button
                            onClick={() => setPhoto({ src: exp.image!, alt: exp.company })}
                            className="group/photo relative h-16 w-16 overflow-hidden rounded-2xl border border-white/10"
                            aria-label={`View photo at ${exp.company}`}
                          >
                            <Image src={exp.image} alt={exp.company} fill sizes="64px" className="object-cover transition-transform duration-500 group-hover/photo:scale-110" />
                            <span className="absolute inset-0 grid place-items-center bg-black/40 opacity-0 transition-opacity group-hover/photo:opacity-100">
                              <ArrowUpRight className="h-4 w-4 text-white" />
                            </span>
                          </button>
                        )}
                      </div>

                      <p className="mt-5 text-zinc-300">{exp.summary}</p>

                      <ul className="mt-6 space-y-4">
                        {exp.achievements.map((a, i) => (
                          <li key={i} className="flex gap-4 text-[15px] leading-relaxed text-zinc-400">
                            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-violet-400 to-cyan-300" />
                            <span>{a}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7 flex flex-wrap gap-2 border-t border-white/[0.06] pt-6">
                        {exp.skills.map((s) => (
                          <span key={s} className="chip">
                            {s}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {photo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPhoto(null)}
            className="fixed inset-0 z-[100] grid place-items-center bg-black/85 p-4 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-[75vh] w-full max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-ink-900"
            >
              <Image src={photo.src} alt={photo.alt} fill sizes="90vw" className="object-contain" />
              <button
                onClick={() => setPhoto(null)}
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-black/60 text-white"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
