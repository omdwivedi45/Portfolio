"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useMotionTemplate } from "framer-motion";
import { ArrowRight, Download, MapPin, Github, Linkedin, Mail, Phone, Sparkles } from "lucide-react";
import NeonButton from "@/components/ui/NeonButton";
import AmbientGrid from "@/components/ui/AmbientGrid";
import CountUp from "@/components/ui/CountUp";
import { USER_PROFILE, SOCIAL_LINKS } from "@/data/portfolioData";

const SOCIAL_ICONS = { Github, Linkedin, Mail, Phone } as const;

const ease = [0.22, 1, 0.36, 1] as const;
const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.8, delay, ease },
});

function RoleRotator({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % roles.length), 2600);
    return () => clearInterval(t);
  }, [roles.length]);

  return (
    <span className="relative inline-flex h-[1.25em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease }}
          className="text-gradient whitespace-nowrap"
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function SplitLetters({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  return (
    <span aria-hidden className={`inline-block overflow-hidden pb-[0.08em] align-bottom ${className}`}>
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "110%", rotate: 8, opacity: 0 }}
          animate={{ y: "0%", rotate: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: delay + i * 0.045, ease }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

function TiltPortrait({ children }: { children: React.ReactNode }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 150, damping: 18 });
  const glareX = useTransform(mx, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(my, [-0.5, 0.5], ["0%", "100%"]);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.18), transparent 55%)`;

  return (
    <motion.div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className="relative aspect-[4/5] [transform-style:preserve-3d]"
    >
      {children}
      <motion.div aria-hidden style={{ background: glare }} className="pointer-events-none absolute inset-0 z-20 rounded-[2.1rem] mix-blend-overlay" />
    </motion.div>
  );
}

export default function HeroSection() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pt-32 pb-16">
      <AmbientGrid />

      <div className="container-x relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Copy */}
          <div className="lg:col-span-7">
            <motion.div {...fadeUp(0.1)}>
              <a
                href="#experience"
                className="group inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-1.5 pr-4 text-xs text-zinc-300 backdrop-blur transition-colors hover:border-violet-400/40"
              >
                <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 font-medium text-emerald-300">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>
                  Now
                </span>
                {USER_PROFILE.currentRole.title} @ {USER_PROFILE.currentRole.company}
                <ArrowRight className="h-3.5 w-3.5 text-zinc-500 transition-transform group-hover:translate-x-0.5" />
              </a>
            </motion.div>

            <motion.p {...fadeUp(0.2)} className="mt-8 font-mono text-sm text-zinc-500">
              Hi, I&apos;m
            </motion.p>
            <h1
              aria-label={USER_PROFILE.name}
              className="mt-2 font-display text-[clamp(3rem,8vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-white"
            >
              <SplitLetters text="Omprakash" delay={0.3} />
              <br />
              <SplitLetters text="Dwivedi." delay={0.6} className="text-zinc-500" />
            </h1>

            <motion.div {...fadeUp(0.4)} className="mt-6 font-display text-2xl font-medium tracking-tight text-zinc-200 sm:text-3xl">
              <RoleRotator roles={USER_PROFILE.roles} />
            </motion.div>

            <motion.p {...fadeUp(0.5)} className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {USER_PROFILE.headline} From LLM workflows with{" "}
              <span className="text-zinc-200">LangChain &amp; LangGraph</span> to multi-tenant{" "}
              <span className="text-zinc-200">FastAPI</span> services running in production on{" "}
              <span className="text-zinc-200">AWS</span>.
            </motion.p>

            <motion.div {...fadeUp(0.6)} className="mt-10 flex flex-wrap items-center gap-3">
              <NeonButton href="#projects" icon={<ArrowRight className="h-4 w-4" />}>
                View my work
              </NeonButton>
              <NeonButton
                href={USER_PROFILE.resumeUrl}
                download={USER_PROFILE.resumeFileName}
                variant="ghost"
                icon={<Download className="h-4 w-4" />}
              >
                Download resume
              </NeonButton>
            </motion.div>

            <motion.div {...fadeUp(0.7)} className="mt-10 flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-2">
                {SOCIAL_LINKS.map((link) => {
                  const I = SOCIAL_ICONS[link.icon as keyof typeof SOCIAL_ICONS] ?? Mail;
                  return (
                    <a
                      key={link.name}
                      href={link.url}
                      target={link.url.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      aria-label={link.name}
                      title={link.name}
                      className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition-all hover:-translate-y-0.5 hover:border-violet-400/50 hover:text-white"
                    >
                      <I className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
              <span className="hidden h-5 w-px bg-white/10 sm:block" />
              <span className="flex items-center gap-1.5 text-sm text-zinc-500">
                <MapPin className="h-4 w-4" /> {USER_PROFILE.location}
              </span>
            </motion.div>
          </div>

          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease }}
            className="relative mx-auto w-full max-w-[420px] lg:col-span-5"
          >
            <TiltPortrait>
              {/* rotating gradient ring */}
              <div className="absolute -inset-[2px] overflow-hidden rounded-[2.2rem]">
                <div className="absolute inset-[-50%] animate-spin-slow bg-[conic-gradient(from_0deg,#8b5cf6,transparent_30%,#22d3ee_50%,transparent_70%,#6366f1)]" />
              </div>
              <div className="absolute -inset-10 -z-10 rounded-full bg-violet-600/20 blur-3xl" />

              <div className="relative h-full overflow-hidden rounded-[2.1rem] bg-ink-900">
                <Image
                  src={USER_PROFILE.avatarUrl}
                  alt={USER_PROFILE.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 420px"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/10 to-transparent" />
                <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/10 bg-ink-950/70 p-4 backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-display text-base font-semibold text-white">{USER_PROFILE.name}</p>
                      <p className="text-xs text-zinc-400">B.Tech CSE (AI &amp; ML) · {USER_PROFILE.education.score}</p>
                    </div>
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-violet-500/15 text-violet-300">
                      <Sparkles className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.7, ease }}
                className="absolute -top-4 right-6 z-30 hidden sm:block [transform:translateZ(40px)]"
              >
                <div className="rounded-full border border-white/10 bg-ink-900/80 px-3 py-1.5 font-mono text-[11px] text-violet-200 backdrop-blur-xl">
                  LangGraph · FastAPI · AWS
                </div>
              </motion.div>
            </TiltPortrait>
          </motion.div>
        </div>

        {/* Impact metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease }}
          className="mt-20 grid grid-cols-2 overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-xl md:grid-cols-4"
        >
          {USER_PROFILE.metrics.map((m, i) => (
            <div
              key={m.label}
              className={`group relative p-6 md:p-8 ${i % 2 === 1 ? "border-l" : ""} ${i > 1 ? "border-t md:border-t-0" : ""} ${
                i === 2 ? "md:border-l" : ""
              } border-white/[0.07]`}
            >
              <div className="font-display text-3xl font-semibold tracking-tight text-white md:text-5xl">
                <CountUp value={m.value} prefix={m.prefix} suffix={m.suffix} decimals={m.decimals} />
              </div>
              <p className="mt-2 text-sm font-medium text-zinc-200">{m.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500">{m.detail}</p>
              <span className="absolute inset-x-6 bottom-0 h-px scale-x-0 bg-gradient-to-r from-violet-400 to-cyan-300 transition-transform duration-500 group-hover:scale-x-100" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
