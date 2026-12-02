import { TECH_MARQUEE } from "@/data/portfolioData";

function Row({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="mask-fade-x overflow-hidden">
      <div
        className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]"
        style={reverse ? { animationDirection: "reverse", animationDuration: "48s" } : undefined}
      >
        {doubled.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-lg text-zinc-500 md:text-xl">
            <span className="cursor-default transition-colors duration-300 hover:text-white">{t}</span>
            <span className="h-1.5 w-1.5 rotate-45 bg-violet-400/50" />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function TechMarquee() {
  const half = Math.ceil(TECH_MARQUEE.length / 2);
  return (
    <div className="relative space-y-4 border-y border-white/[0.06] bg-white/[0.015] py-6">
      <Row items={TECH_MARQUEE.slice(0, half)} />
      <Row items={TECH_MARQUEE.slice(half)} reverse />
    </div>
  );
}
