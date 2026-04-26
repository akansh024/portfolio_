"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { motion } from "framer-motion";

import { CtaButton } from "@/components/ui/cta-button";

const navItems = [
  { label: "Console", href: "#hero" },
  { label: "Vault", href: "#projects" },
  { label: "Mission", href: "#experience" },
  { label: "Transmit", href: "#contact" }
];

export function SiteChrome() {
  const [active, setActive] = useState("#hero");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((section): section is HTMLElement => section instanceof HTMLElement);

    const update = () => {
      const threshold = window.innerHeight * 0.28;
      let current = "#hero";

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= threshold && rect.bottom >= threshold) {
          current = `#${section.id}`;
          break;
        }
      }

      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });

    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-[120] px-4 py-5"
    >
      <div className="section-shell flex justify-center">
        <div className="glass-panel ops-panel-soft relative flex w-full max-w-5xl items-center justify-between gap-3 rounded-full px-4 py-3 md:px-6">
          <div className="flex items-center gap-4">
            <Link href="#hero" className="font-display text-sm uppercase tracking-[0.45em] text-white">
              AP
            </Link>
            <div className="hidden items-center gap-2 md:flex">
              <span className="status-dot" />
              <span className="hud-label text-[10px] text-slate-400">Private Console</span>
            </div>
          </div>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="dock-link hud-label text-[10px]" data-active={active === item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <CtaButton href="#contact" variant="secondary" className="px-4 py-2 text-[11px]">
            Initiate Link
          </CtaButton>
        </div>
      </div>
    </motion.header>
  );
}
