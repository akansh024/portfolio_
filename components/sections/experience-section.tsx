"use client";

import { motion } from "framer-motion";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { missionMetrics, missionTimeline } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 md:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Mission Log"
          title="Operational experience framed as a private mission record with metrics, timeline context, and action logs."
          description="Internship work is treated like a live operation log, emphasizing learning, responsibility, and defensive execution."
        />

        <div className="mt-12 grid gap-6 xl:grid-cols-[0.34fr_0.66fr]">
          <Reveal>
            <div className="glass-panel ops-panel sticky top-28 rounded-[36px] p-6 md:p-8">
              <p className="hud-label text-[10px] text-sky-100/75">Operational Metrics</p>
              <div className="mt-8 space-y-4">
                {missionMetrics.map((metric) => (
                  <div key={metric.label} className="rounded-[26px] border border-white/10 bg-white/7 p-5">
                    <p className="font-display text-4xl tracking-[-0.06em] text-white">{metric.value}</p>
                    <p className="mt-3 text-sm uppercase tracking-[0.28em] text-slate-400">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="space-y-6">
            {missionTimeline.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} delay={index * 0.08}>
                  <motion.article
                    whileHover={{ x: 4 }}
                    className={`glass-panel ${index % 2 === 0 ? "ops-panel-alt" : "ops-panel"} relative rounded-[36px] p-6 md:p-8`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full border border-white/14 bg-white/10 px-4 py-2 text-[11px] uppercase tracking-[0.34em] text-slate-100">
                        Active Mission
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.34em] text-slate-300">
                        {item.period}
                      </span>
                    </div>

                    <div className="mt-6 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-3xl tracking-[-0.05em] text-white">{item.title}</h3>
                        <p className="mt-3 text-lg text-slate-200">{item.company}</p>
                      </div>
                      <div className="rounded-[20px] border border-white/12 bg-white/10 p-3">
                        <Icon className="h-5 w-5 text-sky-100" />
                      </div>
                    </div>

                    <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300">{item.summary}</p>

                    <div className="mt-8 grid gap-3 md:grid-cols-2">
                      {item.bullets.map((bullet) => (
                        <div key={bullet} className="rounded-[22px] border border-white/10 bg-white/7 px-4 py-3 text-sm text-slate-200">
                          {bullet}
                        </div>
                      ))}
                    </div>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
