"use client";

import { motion } from "framer-motion";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { skillGroups } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 md:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Capability Matrix"
          title="Tactical skill modules arranged like an internal systems console instead of a static skill list."
          description="Each cluster is treated like a live capability node with clipped surfaces, hover lift, and precise hierarchy."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            const shapeClass = index % 2 === 0 ? "ops-panel" : "ops-panel-alt";

            return (
              <Reveal key={group.title} delay={index * 0.08}>
                <motion.article
                  whileHover={{ y: -8, rotateX: 1.5, rotateY: index % 2 === 0 ? -1.5 : 1.5 }}
                  transition={{ type: "spring", stiffness: 180, damping: 18 }}
                  className={`glass-panel ${shapeClass} group relative rounded-[34px] p-6 md:p-8`}
                >
                  <div className="relative flex items-center gap-4">
                    <div className="rounded-2xl border border-white/12 bg-white/10 p-3">
                      <Icon className="h-6 w-6 text-sky-100" />
                    </div>
                    <div>
                      <p className="hud-label text-[10px] text-sky-100/75">Capability Module</p>
                      <h3 className="mt-2 font-display text-2xl tracking-[-0.03em] text-white">{group.title}</h3>
                    </div>
                  </div>

                  <div className="relative mt-8 flex flex-wrap gap-3">
                    {group.items.map((skill) => (
                      <motion.div
                        key={skill}
                        whileHover={{ scale: 1.04 }}
                        className="rounded-full border border-white/12 bg-white/8 px-4 py-3 text-sm text-slate-200 transition duration-300 hover:border-white/24 hover:bg-white/12 hover:text-white hover:shadow-[0_18px_34px_rgba(120,168,255,0.18)]"
                      >
                        {skill}
                      </motion.div>
                    ))}
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
