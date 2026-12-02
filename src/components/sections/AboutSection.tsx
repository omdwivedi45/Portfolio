import Image from "next/image";
import { GraduationCap, MapPin, Briefcase, Mail } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import { USER_PROFILE } from "@/data/portfolioData";

export default function AboutSection() {
  const { education } = USER_PROFILE;

  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeader
          index="01"
          eyebrow="About"
          title="Turning ambiguous business problems into"
          highlight="reliable AI software."
        />

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Summary */}
          <Reveal className="lg:col-span-7">
            <SpotlightCard className="h-full p-8 md:p-10">
              <p className="eyebrow mb-6">Professional summary</p>
              <div className="space-y-5 text-[17px] leading-relaxed text-zinc-300">
                {USER_PROFILE.summary.map((p, i) => (
                  <p key={i} className={i === 0 ? "text-xl leading-relaxed text-white md:text-2xl md:leading-snug font-display" : ""}>
                    {p}
                  </p>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Quick facts */}
          <div className="grid gap-5 lg:col-span-5">
            <Reveal delay={0.1}>
              <SpotlightCard className="p-6">
                <div className="flex items-center gap-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-white/10">
                    <Image src={USER_PROFILE.avatarUrl} alt={USER_PROFILE.name} fill sizes="64px" className="object-cover object-top" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-lg font-semibold text-white">{USER_PROFILE.name}</p>
                    <p className="text-sm text-violet-300">{USER_PROFILE.title}</p>
                  </div>
                </div>
                <dl className="mt-6 grid gap-3 text-sm">
                  {[
                    { icon: Briefcase, label: "Currently", value: `${USER_PROFILE.currentRole.title}, ${USER_PROFILE.currentRole.company}` },
                    { icon: MapPin, label: "Based in", value: USER_PROFILE.location },
                    { icon: Mail, label: "Email", value: USER_PROFILE.email },
                  ].map(({ icon: I, label, value }) => (
                    <div key={label} className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
                      <I className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
                      <div className="min-w-0">
                        <dt className="text-[11px] uppercase tracking-wider text-zinc-500">{label}</dt>
                        <dd className="truncate text-zinc-200">{value}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={0.2}>
              <SpotlightCard className="p-6" glow="rgba(34, 211, 238, 0.12)">
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cyan-400/10 text-cyan-300">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-zinc-500">Education · {education.period}</p>
                    <p className="mt-1 font-display text-base font-semibold text-white">
                      {education.degree} — {education.field}
                    </p>
                    <p className="mt-1 text-sm text-zinc-400">{education.institution}</p>
                    <span className="chip mt-3 border-cyan-400/20 bg-cyan-400/5 text-cyan-200">{education.score}</span>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>

        {/* Focus areas */}
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {USER_PROFILE.focusAreas.map((f, i) => (
            <Reveal key={f.title} delay={0.08 * i}>
              <SpotlightCard className="h-full p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                  <Icon name={f.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.description}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
