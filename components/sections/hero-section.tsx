"use client";

import dynamic from "next/dynamic";

import { motion } from "framer-motion";
import { ArrowDownRight, Download, ShieldEllipsis } from "lucide-react";

import { CtaButton } from "@/components/ui/cta-button";
import { Reveal } from "@/components/ui/reveal";
import { education, focusAreas, heroPills, heroStats, missionMetrics } from "@/data/portfolio";

const CyberScene = dynamic(
  () => import("@/components/scene/cyber-scene").then((mod) => mod.CyberScene),
  { ssr: false }
);

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen overflow-hidden pt-28 md:pt-32">
      <div className="absolute inset-0">
        <CyberScene />
      </div>

      <div className="section-shell relative flex min-h-[calc(100vh-7rem)] flex-col justify-center pb-14">
        <div className="grid gap-5 xl:grid-cols-[0.34fr_1fr_0.42fr]">
          <Reveal className="panel-drift-slow">
            <aside className="glass-panel ops-panel flex h-full flex-col justify-between rounded-[34px] p-5 md:p-6">
              <div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="hud-label text-[10px] text-sky-100/70">Identity Stack</p>
                    <h2 className="mt-3 font-display text-2xl tracking-[-0.05em] text-white">Akansh Pandey</h2>
                  </div>
                  <span className="status-dot" />
                </div>
                <p className="mt-6 text-sm leading-7 text-slate-300">
                  Cybersecurity undergraduate pursuing B.Sc. (Hons) Cyber Security at K.R. Mangalam University with hands-on exposure to penetration testing, vulnerability assessment, Linux hardening, and security-focused project building.
                </p>
              </div>

              <div className="mt-8 space-y-4">
                <div className="rounded-[26px] border border-white/10 bg-white/6 p-4">
                  <p className="hud-label text-[10px] text-slate-400">Current Mission</p>
                  <p className="mt-3 text-base text-white">{education[0]?.title}</p>
                  <p className="mt-2 text-sm text-slate-400">{education[0]?.institution}</p>
                </div>
                <div className="rounded-[26px] border border-white/10 bg-white/6 p-4">
                  <p className="hud-label text-[10px] text-slate-400">Focus Array</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {focusAreas.map((area) => (
                      <span key={area} className="rounded-full border border-white/10 bg-white/8 px-3 py-2 text-xs text-slate-200">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </Reveal>

          <div className="relative">
            <Reveal>
              <div className="glass-panel ops-panel-soft relative rounded-[40px] px-6 py-7 md:px-8 md:py-8">
                <div className="absolute right-5 top-5 rounded-full border border-white/10 bg-white/8 px-3 py-1">
                  <span className="hud-label text-[10px] text-sky-100/80">Private Cyber Operations Console</span>
                </div>

                <div className="relative max-w-4xl">
                  <div className="inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/8 px-4 py-2 backdrop-blur-xl">
                    <ShieldEllipsis className="h-4 w-4 text-sky-100" />
                    <span className="hud-label text-[10px] text-slate-200">Cinematic Defense Interface</span>
                  </div>

                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="display-ultra mt-8 max-w-4xl font-display text-[clamp(4.4rem,11vw,8.8rem)] leading-[0.82] text-white"
                  >
                    Akansh <span className="text-gradient">Pandey</span>
                  </motion.h1>

                  <Reveal delay={0.16} className="mt-6 max-w-3xl">
                    <p className="hud-label text-[11px] text-sky-100/75 md:text-xs">
                      Cybersecurity Undergraduate | Security Researcher | Penetration Testing Enthusiast
                    </p>
                  </Reveal>

                  <Reveal delay={0.24} className="mt-7 max-w-2xl">
                    <p className="text-xl leading-8 text-slate-200 md:text-2xl">
                      Securing digital systems. Building resilient futures.
                    </p>
                  </Reveal>

                  <Reveal delay={0.32} className="mt-9 flex flex-wrap gap-3">
                    <CtaButton href="#projects">Access Project Vault</CtaButton>
                    <CtaButton href="#contact" variant="secondary">
                      Initiate Secure Channel
                    </CtaButton>
                    <CtaButton href="/resume" variant="ghost" className="gap-2">
                      <Download className="h-4 w-4" />
                      Download Clearance File
                    </CtaButton>
                  </Reveal>
                </div>

                <Reveal delay={0.4} className="mt-10 grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
                  <div className="rounded-[30px] border border-white/10 bg-white/6 p-5">
                    <div className="flex items-center justify-between">
                      <p className="hud-label text-[10px] text-slate-400">Profile Signals</p>
                      <ArrowDownRight className="h-4 w-4 text-sky-100" />
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {heroPills.map((pill) => (
                        <span key={pill} className="rounded-full border border-white/10 bg-white/8 px-3 py-2 text-xs text-slate-200">
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[30px] border border-white/10 bg-white/6 p-5">
                    <p className="hud-label text-[10px] text-slate-400">Location</p>
                    <p className="mt-3 text-2xl text-white">New Delhi, India</p>
                    <p className="mt-4 text-sm leading-6 text-slate-300">
                      Building security-focused systems and learning to think like both defender and adversary.
                    </p>
                  </div>
                </Reveal>
              </div>
            </Reveal>

            <Reveal delay={0.46} className="mt-5 panel-drift">
              <div className="glass-panel ops-panel-alt relative rounded-[34px] p-5 md:mx-10">
                <div className="grid gap-4 sm:grid-cols-3">
                  {missionMetrics.map((metric) => (
                    <div key={metric.label} className="rounded-[24px] border border-white/10 bg-white/7 p-4">
                      <p className="font-display text-4xl tracking-[-0.06em] text-white">{metric.value}</p>
                      <p className="mt-3 text-sm uppercase tracking-[0.22em] text-slate-400">{metric.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal className="panel-drift-slow">
            <aside className="glass-panel ops-panel-alt flex h-full flex-col rounded-[34px] p-5 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="hud-label text-[10px] text-sky-100/70">Live Telemetry</p>
                  <h2 className="mt-3 font-display text-2xl tracking-[-0.05em] text-white">Threat View</h2>
                </div>
                <span className="status-dot" />
              </div>

              <div className="mt-7 space-y-4">
                {heroStats.map((stat) => (
                  <div key={stat.label} className="rounded-[26px] border border-white/10 bg-white/6 p-4">
                    <p className="font-display text-4xl tracking-[-0.06em] text-white">{stat.value}</p>
                    <p className="mt-3 text-sm leading-6 text-slate-300">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-[26px] border border-white/10 bg-white/6 p-4">
                <p className="hud-label text-[10px] text-slate-400">Readiness</p>
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between text-sm text-slate-300">
                    <span>Signal Integrity</span>
                    <span>98%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/8">
                    <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-white via-sky-200 to-sky-400" />
                  </div>
                  <div className="flex items-center justify-between text-sm text-slate-300">
                    <span>Ops Presence</span>
                    <span>Online</span>
                  </div>
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
