import Link from "next/link";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import ProjectVisual from "@/components/ui/ProjectVisual";
import { PROJECTS, SIDE_PROJECTS } from "@/data/portfolioData";

const ACCENTS = {
  violet: { text: "text-violet-300", bg: "bg-violet-500/10", border: "border-violet-400/25", glow: "rgba(139,92,246,0.16)" },
  cyan: { text: "text-cyan-300", bg: "bg-cyan-400/10", border: "border-cyan-400/25", glow: "rgba(34,211,238,0.13)" },
  emerald: { text: "text-emerald-300", bg: "bg-emerald-400/10", border: "border-emerald-400/25", glow: "rgba(52,211,153,0.13)" },
};

export default function ProjectsSection() {
  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHeader
          index="03"
          eyebrow="Key projects"
          title="Products shipped,"
          highlight="problems solved."
          description="Production systems built at Finbook Advisors — each one framed by the business problem, how it was built, and the measurable impact."
        />

        <div className="space-y-8">
          {PROJECTS.map((p, i) => {
            const a = ACCENTS[p.accent];
            const flip = i % 2 === 1;
            return (
              <Reveal key={p.id}>
                <SpotlightCard className="p-5 md:p-8" glow={a.glow}>
                  <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-12">
                    <div className={`flex flex-col ${flip ? "lg:order-2" : ""}`}>
                      <div className="flex items-center gap-3">
                        <span className={`grid h-11 w-11 place-items-center rounded-xl border ${a.border} ${a.bg} ${a.text}`}>
                          <Icon name={p.icon} className="h-5 w-5" />
                        </span>
                        <div className="font-mono text-xs text-zinc-500">
                          <span className={a.text}>{p.index}</span> / {p.category}
                        </div>
                      </div>

                      <h3 className="mt-6 font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">{p.title}</h3>
                      <p className="mt-1 text-lg text-zinc-400">{p.subtitle}</p>

                      <div className="mt-6 space-y-4 text-[15px] leading-relaxed">
                        <div>
                          <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">Problem</p>
                          <p className="mt-1 text-zinc-300">{p.problem}</p>
                        </div>
                        <div>
                          <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">Impact</p>
                          <p className="mt-1 text-zinc-300">{p.impact}</p>
                        </div>
                      </div>

                      <div className="mt-6 grid grid-cols-3 gap-2">
                        {p.metrics.map((m) => (
                          <div key={m.label} className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                            <p className={`font-display text-lg font-semibold md:text-xl ${a.text}`}>{m.value}</p>
                            <p className="mt-0.5 text-[11px] leading-tight text-zinc-500">{m.label}</p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 flex flex-wrap gap-1.5">
                        {p.tags.map((t) => (
                          <span key={t} className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-zinc-400">
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="mt-auto flex flex-wrap items-center gap-4 pt-8">
                        <Link
                          href={`/projects/${p.id}`}
                          className="group/link inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 transition-shadow hover:shadow-[0_0_30px_-6px_rgba(167,139,250,0.8)]"
                        >
                          Read case study
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                        </Link>
                        <span className="flex items-center gap-2 text-xs text-zinc-500">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> {p.status}
                        </span>
                      </div>
                    </div>

                    <div className={flip ? "lg:order-1" : ""}>
                      <ProjectVisual id={p.id} />
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>

        {/* Academic & personal */}
        <Reveal className="mb-8 mt-24 flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Academic &amp; personal</p>
            <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white">More things I&apos;ve built</h3>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {SIDE_PROJECTS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} className="h-full">
              <SpotlightCard className="flex h-full flex-col p-7">
                <div className="flex h-full flex-col">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-violet-300">
                      <Icon name={p.icon} className="h-5 w-5" />
                    </span>
                    <div className="flex items-center gap-2">
                      {p.githubUrl && (
                        <a
                          href={p.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Source code"
                          className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-zinc-400 transition-colors hover:border-violet-400/50 hover:text-white"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                      {p.liveUrl && (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Live demo"
                          className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-zinc-400 transition-colors hover:border-violet-400/50 hover:text-white"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                  <h4 className="mt-6 font-display text-xl font-semibold text-white">{p.title}</h4>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{p.description}</p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                    {p.stack.map((t) => (
                      <span key={t} className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-zinc-400">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
