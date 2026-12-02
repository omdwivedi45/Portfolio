"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Award, X, ZoomIn } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Reveal from "@/components/ui/Reveal";
import { CERTIFICATES, GALLERY_ITEMS } from "@/data/portfolioData";

type Viewing = { src: string; title: string; sub: string } | null;

export default function CertificatesSection() {
  const [viewing, setViewing] = useState<Viewing>(null);

  return (
    <section id="certifications" className="section">
      <div className="container-x">
        <SectionHeader
          index="05"
          eyebrow="Certifications & training"
          title="Always"
          highlight="learning."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATES.map((c, i) => (
            <Reveal key={c.id} delay={(i % 3) * 0.08} className="h-full">
              <SpotlightCard className="h-full">
                <button
                  onClick={() => setViewing({ src: c.image, title: c.title, sub: c.issuer })}
                  className="flex h-full w-full flex-col text-left"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-3xl border-b border-white/[0.06] bg-white/[0.02]">
                    <Image
                      src={c.image}
                      alt={c.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-transparent to-transparent" />
                    <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-xs text-violet-300">
                      <Award className="h-3.5 w-3.5" />
                      {c.issuer}
                      {c.date && <span className="text-zinc-600">· {c.date}</span>}
                    </div>
                    <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-white">{c.title}</h3>
                    <p className="mt-2 text-sm text-zinc-400">{c.description}</p>
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                      {c.skills.map((s) => (
                        <span key={s} className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 text-[11px] text-zinc-400">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        {/* Gallery */}
        <Reveal id="gallery" className="mb-8 mt-24">
          <p className="eyebrow">Gallery</p>
          <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white">Moments &amp; milestones</h3>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {GALLERY_ITEMS.map((g, i) => (
            <Reveal key={g.id} delay={i * 0.06}>
              <button
                onClick={() => setViewing({ src: g.image, title: g.title, sub: g.caption })}
                className="group relative block aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900 text-left"
              >
                <Image
                  src={g.image}
                  alt={g.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent" />
                <div className="absolute inset-x-4 bottom-4">
                  <span className="rounded-full border border-white/15 bg-black/40 px-2.5 py-0.5 text-[10px] text-zinc-200 backdrop-blur">
                    {g.category}
                  </span>
                  <p className="mt-2 font-display text-sm font-semibold text-white">{g.title}</p>
                  <p className="text-xs text-zinc-400">{g.caption}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {viewing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setViewing(null)}
            className="fixed inset-0 z-[100] grid place-items-center bg-black/85 p-4 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-ink-900"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] px-6 py-4">
                <div>
                  <p className="font-display font-semibold text-white">{viewing.title}</p>
                  <p className="text-xs text-violet-300">{viewing.sub}</p>
                </div>
                <button
                  onClick={() => setViewing(null)}
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/5 text-zinc-300 hover:text-white"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="relative h-[70vh] max-h-[640px] w-full bg-ink-950">
                <Image src={viewing.src} alt={viewing.title} fill sizes="90vw" className="object-contain p-3" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
