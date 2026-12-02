import { Download, ExternalLink, FileText, CheckCircle2 } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Reveal from "@/components/ui/Reveal";
import { USER_PROFILE, EXPERIENCES, PROJECTS, SIDE_PROJECTS, CERTIFICATES } from "@/data/portfolioData";

export default function ResumeSection() {
  const highlights = [
    `${EXPERIENCES.length} roles — currently ${USER_PROFILE.currentRole.title} at ${USER_PROFILE.currentRole.company}`,
    `${PROJECTS.length} production projects + ${SIDE_PROJECTS.length} academic & personal builds`,
    "Generative AI, FastAPI backends, AWS operations & accounting domain",
    `${USER_PROFILE.education.degree}, CSE (AI & ML) · ${USER_PROFILE.education.score}`,
    `${CERTIFICATES.length} certifications & training programmes`,
  ];

  return (
    <section id="resume" className="section">
      <div className="container-x">
        <SectionHeader
          index="06"
          eyebrow="Resume"
          title="Everything on"
          highlight="one page."
          description="Preview the latest version right here, or download the PDF."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SpotlightCard className="h-full p-8">
              <div className="flex h-full flex-col">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 text-white shadow-[0_0_30px_-6px_rgba(139,92,246,0.8)]">
                  <FileText className="h-5 w-5" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold text-white">{USER_PROFILE.name}</h3>
                <p className="mt-1 text-sm text-zinc-400">{USER_PROFILE.tagline}</p>

                <ul className="mt-8 space-y-3.5">
                  {highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-sm text-zinc-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-col gap-3 pt-10">
                  <a
                    href={USER_PROFILE.resumeUrl}
                    download={USER_PROFILE.resumeFileName}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-zinc-950 transition-shadow hover:shadow-[0_0_36px_-6px_rgba(167,139,250,0.85)]"
                  >
                    <Download className="h-4 w-4" /> Download PDF
                  </a>
                  <a
                    href={USER_PROFILE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-6 py-3 text-sm text-zinc-100 transition-colors hover:border-violet-400/50"
                  >
                    <ExternalLink className="h-4 w-4" /> Open in new tab
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8">
            <div className="surface overflow-hidden p-2">
              <div className="flex items-center justify-between px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                </div>
                <span className="truncate font-mono text-[11px] text-zinc-500">{USER_PROFILE.resumeFileName}</span>
                <span className="w-12" />
              </div>
              <object
                data={`${USER_PROFILE.resumeUrl}#view=FitH&toolbar=0&navpanes=0`}
                type="application/pdf"
                className="h-[620px] w-full rounded-2xl bg-white md:h-[780px]"
                aria-label="Resume preview"
              >
                <div className="grid h-[420px] place-items-center rounded-2xl bg-ink-900 p-8 text-center">
                  <div>
                    <FileText className="mx-auto h-10 w-10 text-violet-300" />
                    <p className="mt-4 text-zinc-300">Inline preview isn&apos;t supported on this device.</p>
                    <a
                      href={USER_PROFILE.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-zinc-950"
                    >
                      <ExternalLink className="h-4 w-4" /> Open resume
                    </a>
                  </div>
                </div>
              </object>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
