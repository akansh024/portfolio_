"use client";

import { useEffect, useState } from "react";

import { AnimatePresence, motion } from "framer-motion";

import { terminalFeed } from "@/data/portfolio";

export function SiteLoader() {
  const [visible, setVisible] = useState(true);
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    const lineTimer = window.setInterval(() => {
      setLineIndex((current) => {
        if (current >= terminalFeed.length - 1) {
          window.clearInterval(lineTimer);
          return current;
        }

        return current + 1;
      });
    }, 420);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 2400);

    return () => {
      window.clearInterval(lineTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="site-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeOut" } }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#030713]"
        >
          <div className="relative w-[min(560px,calc(100%-2rem))] overflow-hidden rounded-[36px] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.09),rgba(12,19,31,0.82))] p-8 shadow-[0_30px_80px_rgba(3,10,24,0.45)] backdrop-blur-2xl">
            <div className="absolute inset-0 cyber-grid opacity-20" />
            <div className="relative flex items-center justify-between text-xs uppercase tracking-[0.4em] text-sky-100/70">
              <span>Defense Kernel</span>
              <span>Booting</span>
            </div>
            <div className="relative mt-8 space-y-3 text-sm text-slate-300">
              {terminalFeed.map((line, index) => (
                <motion.p
                  key={line}
                  initial={{ opacity: 0.15, x: -8 }}
                  animate={{
                    opacity: index <= lineIndex ? 1 : 0.12,
                    x: index <= lineIndex ? 0 : -8
                }}
                className="font-mono"
              >
                  <span className="mr-3 text-sky-200">$</span>
                  {line}
                </motion.p>
              ))}
            </div>
            <div className="relative mt-10 h-2 overflow-hidden rounded-full bg-white/8">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.15, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-white via-sky-200 to-sky-400"
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
