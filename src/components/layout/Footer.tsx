import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { USER_PROFILE } from "@/data/portfolioData";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06]">
      <div className="container-x py-16">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="font-display text-[clamp(2.5rem,7vw,5.5rem)] font-semibold leading-none tracking-[-0.04em] text-white/90">
              Omprakash<span className="text-gradient">.</span>
            </p>
            <p className="mt-4 max-w-md text-sm text-zinc-500">{USER_PROFILE.tagline}</p>
          </div>
          <div className="flex items-center gap-2">
            {[
              { href: USER_PROFILE.github, icon: Github, label: "GitHub" },
              { href: USER_PROFILE.linkedin, icon: Linkedin, label: "LinkedIn" },
              { href: `mailto:${USER_PROFILE.email}`, icon: Mail, label: "Email" },
            ].map(({ href, icon: I, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-zinc-400 transition-all hover:-translate-y-0.5 hover:border-violet-400/50 hover:text-white"
              >
                <I className="h-4 w-4" />
              </a>
            ))}
            <a
              href="/#home"
              aria-label="Back to top"
              className="ml-2 grid h-11 w-11 place-items-center rounded-full bg-white text-zinc-950 transition-transform hover:-translate-y-0.5"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-zinc-600 sm:flex-row">
          <p>© {new Date().getFullYear()} {USER_PROFILE.name}. All rights reserved.</p>
          <p>Built with Next.js, Tailwind CSS &amp; Framer Motion · {USER_PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}
