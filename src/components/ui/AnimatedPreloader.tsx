"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/** Short branded intro (~1.4s) shown once per session. */
export default function AnimatedPreloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem("od-intro-seen")) {
      setVisible(false);
      return;
    }
    const start = performance.now();
    const duration = 1300;
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setProgress(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) frame = requestAnimationFrame(tick);
      else
        setTimeout(() => {
          sessionStorage.setItem("od-intro-seen", "1");
          setVisible(false);
        }, 200);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[200] grid place-items-center bg-ink-950"
        >
          <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[120px]" />
          <div className="relative w-64 text-center">
            <motion.div
              initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-semibold tracking-[-0.03em] text-white"
            >
              Omprakash<span className="text-gradient">.</span>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="mt-2 font-mono text-[11px] uppercase tracking-[0.3em] text-zinc-500"
            >
              AI Developer
            </motion.p>
            <div className="mt-8 h-px w-full overflow-hidden bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-violet-500 via-indigo-400 to-cyan-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-3 font-mono text-[11px] tabular-nums text-zinc-600">{progress}%</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
