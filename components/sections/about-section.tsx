"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPinned, Radar, Shield } from "lucide-react";

import { GlassCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { education, expertisePanels, focusAreas } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 md:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Identity File"
          title="Operator dossier arranged like a private intelligence brief instead of a conventional about page."
          description="Academic foundation, practical experimentation, and focus areas are presented as layered operational records built for internship and analyst opportunities."
        />

        <div className="mt-12 grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <GlassCard className="ops-panel-alt min-h-[26rem] p-6 md:p-8">
              <div className="relative flex h-full flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-white/14 bg-white/10 px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-slate-100">
                      Security Researcher
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/4 px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-slate-300">
                      New Delhi
                    </span>
                  </div>
                  <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-200">
                    Cybersecurity undergraduate pursuing B.Sc. (Hons) Cyber Security at K.R. Mangalam University with hands-on exposure to penetration testing, vulnerability assessment, Linux hardening, and security-focused project building.
                  </p>
                </div>

                <div className="mt-10 grid gap-4 md:grid-cols-3">
                  {expertisePanels.map((panel, index) => {
                    const Icon = panel.icon;
                    return (
                      <motion.div
                        key={panel.title}
                        whileHover={{ y: -6, x: index === 1 ? 4 : 0 }}
                        className="rounded-[28px] border border-white/10 bg-white/6 p-5"
                      >
                        <Icon className="h-5 w-5 text-sky-100" />
                        <h3 className="mt-5 font-display text-xl tracking-[-0.03em] text-white">{panel.title}</h3>
                        <p className="mt-3 text-sm leading-6 text-slate-300">{panel.description}</p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </GlassCard>
          </Reveal>

          <div className="grid gap-5">
            <Reveal delay={0.1}>
              <GlassCard className="ops-panel-soft panel-drift p-6">
                <div className="flex items-center gap-3 text-sky-100">
                  <MapPinned className="h-5 w-5" />
                  <p className="hud-label text-[10px]">Command Node</p>
                </div>
                <p className="mt-4 font-display text-3xl tracking-[-0.05em] text-white">New Delhi, India</p>
                <p className="mt-4 text-sm leading-6 text-slate-300">
                  Currently seeking cybersecurity internships and entry-level analyst roles.
                </p>
              </GlassCard>
            </Reveal>

            <Reveal delay={0.16}>
              <GlassCard className="ops-panel min-h-[12rem] p-6">
                <div className="flex items-center gap-3 text-sky-100">
                  <Shield className="h-5 w-5" />
                  <p className="hud-label text-[10px]">Focus Areas</p>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  {focusAreas.map((area) => (
                    <span key={area} className="rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm text-slate-200">
                      {area}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </Reveal>
          </div>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[0.84fr_1.08fr_0.92fr]">
          {education.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <GlassCard className={index === 1 ? "ops-panel-soft translate-y-6 p-6" : "p-6"}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="hud-label text-[10px] text-sky-100/75">{item.accent}</p>
                    <h3 className="mt-4 font-display text-2xl tracking-[-0.03em] text-white">{item.title}</h3>
                  </div>
                  {index === 0 ? (
                    <GraduationCap className="h-5 w-5 text-sky-100" />
                  ) : (
                    <Radar className="h-5 w-5 text-sky-100" />
                  )}
                </div>
                <p className="mt-5 text-lg text-slate-200">{item.institution}</p>
                <p className="mt-4 text-sm uppercase tracking-[0.32em] text-slate-400">{item.period}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
