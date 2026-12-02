"use client";

import { motion } from "framer-motion";
import { FileText, GitMerge, ReceiptText, Monitor, Lock, Server, Database, ArrowRight } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-950/80">
      <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 font-mono text-[11px] text-zinc-500">{label}</span>
      </div>
      <div className="absolute inset-0 top-10 bg-grid opacity-40" />
      <div className="relative p-5 md:p-6">{children}</div>
    </div>
  );
}

function ArthvikVisual() {
  const steps = [
    { icon: FileText, title: "Bank statement", sub: "PDF · XLSX · CSV", color: "text-violet-300 bg-violet-500/10" },
    { icon: GitMerge, title: "Ledger matching", sub: "LangGraph agent", color: "text-indigo-300 bg-indigo-500/10" },
    { icon: ReceiptText, title: "Draft vouchers", sub: "Ready for review", color: "text-cyan-300 bg-cyan-400/10" },
  ];
  return (
    <Frame label="arthvik.ai / bank-to-voucher">
      <div className="space-y-3">
        {steps.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 * i, duration: 0.6, ease }}
            className="flex items-center gap-4 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3.5"
          >
            <span className={`grid h-10 w-10 place-items-center rounded-lg ${s.color}`}>
              <s.icon className="h-4 w-4" />
            </span>
            <div className="flex-1">
              <p className="text-sm font-medium text-white">{s.title}</p>
              <p className="text-xs text-zinc-500">{s.sub}</p>
            </div>
            <span className="font-mono text-[10px] text-zinc-600">0{i + 1}</span>
          </motion.div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 font-mono text-[10px]">
        {["GST", "TDS", "Inventory"].map((t) => (
          <div key={t} className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2 text-zinc-400">
            {t}
            <span className="h-3 w-5 rounded-full bg-emerald-400/70 p-[2px]">
              <span className="block h-2 w-2 translate-x-2 rounded-full bg-white" />
            </span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function ForecastVisual() {
  // actual vs forecast (illustrative curve shape; festive peak around Oct–Nov)
  const actual = [38, 42, 40, 46, 50, 48, 58, 76, 88, 70, 54, 50];
  const forecast = [40, 41, 42, 45, 49, 50, 60, 74, 85, 72, 56, 51];
  const w = 320;
  const h = 150;
  const toPath = (arr: number[]) =>
    arr.map((v, i) => `${i === 0 ? "M" : "L"}${(i / (arr.length - 1)) * w},${h - (v / 100) * h}`).join(" ");
  return (
    <Frame label="forecast-api / illustrative curve">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <p className="text-xs text-zinc-500">Holdout accuracy</p>
          <p className="font-display text-3xl font-semibold text-white">~96%</p>
        </div>
        <div className="flex gap-3 text-[11px] text-zinc-400">
          <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 bg-zinc-500" />Actual</span>
          <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 bg-cyan-300" />Forecast</span>
        </div>
      </div>
      <svg viewBox={`0 0 ${w} ${h + 10}`} className="w-full overflow-visible">
        <defs>
          <linearGradient id="fc-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect x={(6.5 / 11) * w} y="0" width={(2.5 / 11) * w} height={h} fill="#8b5cf6" opacity="0.08" rx="6" />
        <text x={(7.75 / 11) * w} y="12" textAnchor="middle" className="fill-violet-300 font-mono" fontSize="8">festive</text>
        <path d={`${toPath(forecast)} L${w},${h} L0,${h} Z`} fill="url(#fc-fill)" />
        <path d={toPath(actual)} fill="none" stroke="#71717a" strokeWidth="1.5" strokeDasharray="3 3" />
        <motion.path
          d={toPath(forecast)}
          fill="none"
          stroke="#67e8f9"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease }}
        />
      </svg>
      <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
          <p className="text-zinc-500">Error vs baseline</p>
          <p className="mt-0.5 font-mono text-white">4.2% <span className="text-zinc-600">vs 6.4%</span></p>
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
          <p className="text-zinc-500">Customer-level error</p>
          <p className="mt-0.5 font-mono text-white">40.8% → <span className="text-cyan-300">27.8%</span></p>
        </div>
      </div>
    </Frame>
  );
}

function TallyVisual() {
  const nodes = [
    { icon: Monitor, title: "TallyPrime", sub: "XML port" },
    { icon: Lock, title: "Sync EXE", sub: "Incremental" },
    { icon: Server, title: "Ingest API", sub: "HTTPS · 443" },
    { icon: Database, title: "MongoDB", sub: "Per tenant" },
  ];
  return (
    <Frame label="tally-sync / connector.exe">
      <div className="grid grid-cols-2 gap-3">
        {nodes.map((n, i) => (
          <motion.div
            key={n.title}
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12 * i, duration: 0.5, ease }}
            className="relative rounded-xl border border-white/[0.07] bg-white/[0.03] p-4"
          >
            <n.icon className="h-5 w-5 text-emerald-300" />
            <p className="mt-3 text-sm font-medium text-white">{n.title}</p>
            <p className="text-xs text-zinc-500">{n.sub}</p>
            <span className="absolute right-3 top-3 font-mono text-[10px] text-zinc-600">0{i + 1}</span>
          </motion.div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 overflow-hidden rounded-xl border border-emerald-400/20 bg-emerald-400/5 px-4 py-3 font-mono text-[11px] text-emerald-200">
        <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-emerald-400" />
        <span className="truncate">ledgers · vouchers · invoices · GST · stock</span>
        <ArrowRight className="ml-auto h-3.5 w-3.5 shrink-0" />
      </div>
    </Frame>
  );
}

export default function ProjectVisual({ id }: { id: string }) {
  if (id === "arthvik-ai") return <ArthvikVisual />;
  if (id === "sales-forecasting") return <ForecastVisual />;
  return <TallyVisual />;
}
