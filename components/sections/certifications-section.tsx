"use client";

import { motion } from "framer-motion";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { certifications, events } from "@/data/portfolio";

export function CertificationsSection() {
  return (
    <section id="certifications" className="relative py-24 md:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Clearance Records"
          title="Certifications and event exposure presented like validated access records."
          description="These modules reinforce technical growth, ecosystem exposure, and an active learning pattern in cybersecurity and adjacent tech communities."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="grid gap-5">
            {certifications.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} delay={index * 0.08}>
                  <motion.article whileHover={{ y: -8 }} className={`glass-panel ${index === 0 ? "ops-panel" : "ops-panel-alt"} rounded-[34px] p-6 md:p-8`}>
                    <div className="flex items-center gap-4">
                      <div className="rounded-2xl border border-white/12 bg-white/10 p-3">
                        <Icon className="h-6 w-6 text-sky-100" />
                      </div>
                      <div>
                        <p className="hud-label text-[10px] text-sky-100/75">Validated Clearance</p>
                        <h3 className="mt-2 font-display text-2xl tracking-[-0.03em] text-white">{item.title}</h3>
                        <p className="mt-2 text-slate-300">{item.issuer}</p>
                      </div>
                    </div>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.12}>
            <div className="glass-panel ops-panel-soft rounded-[34px] p-6 md:p-8">
              <p className="hud-label text-[10px] text-sky-100/75">Event Access Log</p>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {events.map((event, index) => (
                  <motion.div
                    key={event}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.07, duration: 0.5 }}
                    whileHover={{ scale: 1.02 }}
                    className="rounded-[28px] border border-white/10 bg-white/7 p-5 text-base leading-7 text-slate-200"
                  >
                    {event}
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
