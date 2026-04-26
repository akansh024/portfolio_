"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Globe2 } from "lucide-react";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="section-shell">
        <div className="grid gap-10 xl:grid-cols-[0.34fr_0.66fr]">
          <div className="xl:sticky xl:top-28 xl:self-start">
            <SectionHeading
              eyebrow="Classified Projects Vault"
              title="Project intelligence files opened through a premium secure vault experience."
              description="Each project is presented like a controlled-access operation brief with objective, problem framing, highlights, and deployment intent."
            />
          </div>

          <div className="space-y-6">
            {projects.map((project, index) => {
              const Icon = project.icon;

              return (
                <Reveal key={project.title} delay={index * 0.08}>
                  <motion.article
                    whileHover={{ y: -8 }}
                    transition={{ type: "spring", stiffness: 180, damping: 22 }}
                    className={`glass-panel ${index % 2 === 0 ? "ops-panel" : "ops-panel-alt"} group relative rounded-[38px] p-7 md:p-9`}
                  >
                    <div className="absolute inset-y-10 left-0 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent" />
                    <div className="absolute right-6 top-6 rounded-full border border-white/10 bg-white/8 px-3 py-1">
                      <span className="hud-label text-[10px] text-slate-200">{project.status}</span>
                    </div>

                    <div className="relative grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
                      <div>
                        <div className="flex items-center gap-4">
                          <div className="rounded-[22px] border border-white/12 bg-white/10 p-3">
                            <Icon className="h-7 w-7 text-sky-100" />
                          </div>
                          <div>
                            <p className="hud-label text-[10px] text-sky-100/75">{project.accent}</p>
                            <h3 className="mt-2 font-display text-4xl tracking-[-0.06em] text-white md:text-5xl">{project.title}</h3>
                          </div>
                        </div>
                        <p className="mt-6 max-w-xl text-xl leading-8 text-slate-200">{project.objective}</p>

                        <div className="mt-8 flex flex-wrap gap-3">
                          {project.tools.map((tool) => (
                            <span key={tool} className="rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm text-slate-200">
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="grid gap-4">
                        <div className="rounded-[28px] border border-white/10 bg-white/6 p-5">
                          <p className="hud-label text-[10px] text-sky-100/75">Situation</p>
                          <p className="mt-4 text-base leading-7 text-slate-300">{project.problem}</p>
                        </div>

                        <div className="rounded-[28px] border border-white/10 bg-white/6 p-5">
                          <p className="hud-label text-[10px] text-sky-100/75">Objectives</p>
                          <div className="mt-4 grid gap-3">
                            {project.highlights.map((highlight) => (
                              <div key={highlight} className="rounded-[22px] border border-white/10 bg-white/7 px-4 py-3">
                                <div className="flex items-start gap-3">
                                  <div className="mt-1 h-2 w-2 rounded-full bg-sky-100 shadow-[0_0_12px_rgba(195,226,255,0.8)]" />
                                  <p className="text-sm leading-6 text-slate-200">{highlight}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-3 pt-1">
                          <a
                            href="https://github.com/akanshpandey"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-3 rounded-full border border-white/14 bg-white/10 px-5 py-3 text-xs uppercase tracking-[0.28em] text-white transition hover:-translate-y-0.5 hover:bg-white/14"
                          >
                            <Github className="h-4 w-4" />
                            Open GitHub
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                          <a
                            href="#contact"
                            className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/6 px-5 py-3 text-xs uppercase tracking-[0.28em] text-slate-200 transition hover:-translate-y-0.5 hover:bg-white/10"
                          >
                            <Globe2 className="h-4 w-4" />
                            Request Access
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        </div>
                      </div>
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
