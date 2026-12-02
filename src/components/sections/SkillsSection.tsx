"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import { SKILL_CATEGORIES } from "@/data/portfolioData";

// 4-column bento: [2,1,1] / [1,1,2]
const LAYOUT = ["lg:col-span-2", "", "", "", "", "lg:col-span-2"];

export default function SkillsSection() {
  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeader
          index="04"
          eyebrow="Technical skills"
          title="The stack behind"
          highlight="the products."
          description="Generative AI, production backends, cloud operations and the accounting domain knowledge that ties them together."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {SKILL_CATEGORIES.map((cat, i) => (
            <Reveal key={cat.id} delay={(i % 3) * 0.08} className={LAYOUT[i]}>
              <SpotlightCard className="h-full p-7">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon name={cat.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs text-zinc-600">
                    {String(cat.skills.length).padStart(2, "0")} skills
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-white">{cat.title}</h3>
                <motion.div
                  className="mt-5 flex flex-wrap gap-2"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-60px" }}
                  variants={{ show: { transition: { staggerChildren: 0.04, delayChildren: 0.2 } } }}
                >
                  {cat.skills.map((s) => (
                    <motion.span
                      variants={{
                        hidden: { opacity: 0, y: 10, scale: 0.9 },
                        show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 260, damping: 20 } },
                      }}
                      whileHover={{ y: -2 }}
                      key={s}
                      className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-[13px] text-zinc-300 transition-colors hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-white"
                    >
                      {s}
                    </motion.span>
                  ))}
                </motion.div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
