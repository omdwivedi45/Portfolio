import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Target, Wrench, TrendingUp } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AmbientGrid from "@/components/ui/AmbientGrid";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import ProjectVisual from "@/components/ui/ProjectVisual";
import { PROJECTS, USER_PROFILE } from "@/data/portfolioData";

interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return {};
  return {
    title: `${p.title} — ${p.subtitle} | ${USER_PROFILE.name}`,
    description: p.problem,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { id } = await params;
  const idx = PROJECTS.findIndex((p) => p.id === id);
  if (idx === -1) notFound();
  const project = PROJECTS[idx];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  const sections = [
    { icon: Target, label: "Business problem & strategy", body: project.problem },
    { icon: Wrench, label: "Architecture & execution", body: project.execution },
    { icon: TrendingUp, label: "Outcome & impact", body: project.impact },
  ];

  return (
    <div className="min-h-screen bg-ink-950 text-zinc-200">
      <Navbar />
      <main>
        <section className="relative overflow-hidden pt-36 pb-16">
          <AmbientGrid />
          <div className="container-x relative z-10 max-w-5xl">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-zinc-300 transition-colors hover:border-violet-400/50 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" /> All projects
            </Link>

            <Reveal className="mt-10">
              <div className="flex items-center gap-3 font-mono text-xs text-zinc-500">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                  <Icon name={project.icon} className="h-5 w-5" />
                </span>
                <span>
                  {project.index} / {project.category} / {project.year}
                </span>
              </div>
              <h1 className="mt-6 font-display text-5xl font-semibold leading-[1] tracking-[-0.03em] text-white md:text-7xl">
                {project.title}
              </h1>
              <p className="mt-4 text-xl text-zinc-400 md:text-2xl">{project.subtitle}</p>
            </Reveal>

            <Reveal delay={0.1} className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
              {project.metrics.map((m) => (
                <div key={m.label} className="surface p-5">
                  <p className="font-display text-2xl font-semibold text-gradient">{m.value}</p>
                  <p className="mt-1 text-xs text-zinc-500">{m.label}</p>
                </div>
              ))}
              <div className="surface p-5">
                <p className="flex items-center gap-2 text-sm font-medium text-white">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> Status
                </p>
                <p className="mt-1 text-xs text-zinc-500">{project.status}</p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="pb-24">
          <div className="container-x max-w-5xl">
            <Reveal>
              <ProjectVisual id={project.id} />
            </Reveal>

            <div className="mt-16 space-y-12">
              {sections.map(({ icon: I, label, body }, i) => (
                <Reveal key={label} delay={i * 0.05} className="grid gap-4 md:grid-cols-12 md:gap-10">
                  <div className="md:col-span-4">
                    <p className="flex items-center gap-2 text-sm font-medium text-violet-300">
                      <I className="h-4 w-4" /> {label}
                    </p>
                  </div>
                  <p className="text-lg leading-relaxed text-zinc-300 md:col-span-8">{body}</p>
                </Reveal>
              ))}

              <Reveal className="grid gap-4 md:grid-cols-12 md:gap-10">
                <p className="text-sm font-medium text-violet-300 md:col-span-4">Tech stack</p>
                <div className="flex flex-wrap gap-2 md:col-span-8">
                  {project.tags.map((t) => (
                    <span key={t} className="chip font-mono">
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>

              <Reveal className="grid gap-4 md:grid-cols-12 md:gap-10">
                <p className="text-sm font-medium text-violet-300 md:col-span-4">My role</p>
                <p className="text-lg text-zinc-300 md:col-span-8">
                  {project.role} · {USER_PROFILE.currentRole.company}
                </p>
              </Reveal>
            </div>

            <Link
              href={`/projects/${next.id}`}
              className="surface gradient-border group mt-20 flex items-center justify-between gap-6 p-8 transition-colors"
            >
              <div>
                <p className="text-xs uppercase tracking-wider text-zinc-500">Next project</p>
                <p className="mt-2 font-display text-2xl font-semibold text-white md:text-3xl">{next.title}</p>
                <p className="text-zinc-400">{next.subtitle}</p>
              </div>
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white text-zinc-950 transition-transform group-hover:translate-x-1">
                <ArrowRight className="h-5 w-5" />
              </span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
