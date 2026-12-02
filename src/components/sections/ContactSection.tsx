"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Send, CheckCircle2, MapPin, Phone, Linkedin, Github, Loader2, ExternalLink, Copy, Check } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Reveal from "@/components/ui/Reveal";
import { USER_PROFILE } from "@/data/portfolioData";

interface ContactFormData {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

const gmailUrl = (d: ContactFormData) => {
  const subject = d.subject ? `[Portfolio] ${d.subject}` : `[Portfolio] Message from ${d.name}`;
  const body = `Name: ${d.name}\nEmail: ${d.email}\nSubject: ${d.subject || "N/A"}\n\n${d.message}`;
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(USER_PROFILE.email)}&su=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
};

const inputCls =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 transition-all focus:border-violet-400/60 focus:bg-white/[0.05] focus:outline-none focus:ring-4 focus:ring-violet-500/10";

export default function ContactSection() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [lastData, setLastData] = useState<ContactFormData | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setSubmitting(true);
    setLastData(data);
    window.open(gmailUrl(data), "_blank");
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } catch (e) {
      console.warn("Contact API request failed:", e);
    }
    setSubmitting(false);
    setSubmitted(true);
    reset();
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(USER_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  const channels = [
    { icon: Mail, label: "Email", value: USER_PROFILE.email, href: `mailto:${USER_PROFILE.email}` },
    { icon: Phone, label: "Phone", value: USER_PROFILE.phone, href: `tel:${USER_PROFILE.phone.replace(/\s/g, "")}` },
    { icon: MapPin, label: "Location", value: USER_PROFILE.location },
  ];

  return (
    <section id="contact" className="section overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[140px]" />
      <div className="container-x relative">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title="Let's build something"
          highlight="intelligent."
          description="Open to conversations about AI products, LLM applications, automation and backend engineering."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SpotlightCard className="h-full p-8">
              <div className="flex h-full flex-col">
                <h3 className="font-display text-2xl font-semibold text-white">Get in touch directly</h3>
                <p className="mt-2 text-sm text-zinc-400">I usually reply within a day.</p>

                <div className="mt-8 space-y-3">
                  {channels.map(({ icon: I, label, value, href }) => {
                    const inner = (
                      <>
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-500/10 text-violet-300">
                          <I className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[11px] uppercase tracking-wider text-zinc-500">{label}</span>
                          <span className="block truncate text-sm text-zinc-100">{value}</span>
                        </span>
                      </>
                    );
                    const cls =
                      "flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3.5 transition-colors";
                    return href ? (
                      <a key={label} href={href} className={`${cls} hover:border-violet-400/40`}>
                        {inner}
                      </a>
                    ) : (
                      <div key={label} className={cls}>
                        {inner}
                      </div>
                    );
                  })}
                </div>

                <button
                  onClick={copyEmail}
                  className="mt-4 inline-flex items-center gap-2 self-start text-xs text-zinc-400 transition-colors hover:text-white"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "Email copied" : "Copy email address"}
                </button>

                <div className="mt-auto flex gap-3 pt-10">
                  <a
                    href={USER_PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-zinc-200 transition-colors hover:border-violet-400/50 hover:text-white"
                  >
                    <Linkedin className="h-4 w-4" /> LinkedIn
                  </a>
                  <a
                    href={USER_PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-zinc-200 transition-colors hover:border-violet-400/50 hover:text-white"
                  >
                    <Github className="h-4 w-4" /> GitHub
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <SpotlightCard className="h-full p-8">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex h-full flex-col items-center justify-center py-12 text-center"
                  >
                    <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-400/10 text-emerald-300">
                      <CheckCircle2 className="h-8 w-8" />
                    </span>
                    <h4 className="mt-6 font-display text-2xl font-semibold text-white">Gmail is ready to send</h4>
                    <p className="mt-2 max-w-sm text-sm text-zinc-400">
                      A Gmail compose window opened with your message pre-filled. Hit send there and I&apos;ll get it.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                      <button
                        onClick={() => lastData && window.open(gmailUrl(lastData), "_blank")}
                        className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-zinc-950"
                      >
                        <ExternalLink className="h-4 w-4" /> Reopen Gmail
                      </button>
                      <button
                        onClick={() => setSubmitted(false)}
                        className="rounded-full border border-white/10 px-5 py-2.5 text-sm text-zinc-300 hover:text-white"
                      >
                        Send another
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="c-name" className="mb-2 block text-xs font-medium text-zinc-400">
                          Name
                        </label>
                        <input id="c-name" placeholder="Your name" {...register("name", { required: "Please enter your name" })} className={inputCls} />
                        {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name.message}</p>}
                      </div>
                      <div>
                        <label htmlFor="c-email" className="mb-2 block text-xs font-medium text-zinc-400">
                          Email
                        </label>
                        <input
                          id="c-email"
                          type="email"
                          placeholder="you@company.com"
                          {...register("email", {
                            required: "Please enter your email",
                            pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "That email doesn't look right" },
                          })}
                          className={inputCls}
                        />
                        {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email.message}</p>}
                      </div>
                    </div>
                    <div>
                      <label htmlFor="c-subject" className="mb-2 block text-xs font-medium text-zinc-400">
                        Subject <span className="text-zinc-600">(optional)</span>
                      </label>
                      <input id="c-subject" placeholder="AI Developer role, project, collaboration…" {...register("subject")} className={inputCls} />
                    </div>
                    <div>
                      <label htmlFor="c-message" className="mb-2 block text-xs font-medium text-zinc-400">
                        Message
                      </label>
                      <textarea
                        id="c-message"
                        rows={6}
                        placeholder="Tell me a bit about what you're working on…"
                        {...register("message", { required: "Please write a message" })}
                        className={`${inputCls} resize-none`}
                      />
                      {errors.message && <p className="mt-1.5 text-xs text-rose-400">{errors.message.message}</p>}
                    </div>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 via-indigo-500 to-cyan-500 px-6 py-3.5 text-sm font-medium text-white shadow-[0_10px_40px_-10px_rgba(139,92,246,0.7)] transition-all hover:shadow-[0_10px_50px_-6px_rgba(139,92,246,0.9)] disabled:opacity-60"
                    >
                      {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
                      {submitting ? "Opening Gmail…" : "Send message"}
                    </button>
                    <p className="text-center text-xs text-zinc-600">Opens Gmail with your message pre-filled.</p>
                  </motion.form>
                )}
              </AnimatePresence>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
