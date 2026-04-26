"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, SendHorizonal } from "lucide-react";

import { CtaButton } from "@/components/ui/cta-button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { contactLinks } from "@/data/portfolio";

export function ContactSection() {
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="section-shell">
        <div className="glass-panel ops-panel-alt relative rounded-[40px] p-6 md:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(183,220,255,0.22),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_30%)]" />
          <div className="relative grid gap-10 xl:grid-cols-[0.88fr_1.12fr]">
            <div>
              <SectionHeading
                eyebrow="Secure Transmission Interface"
                title="Open a private channel for internships, analyst opportunities, or security-focused collaborations."
                description="This final module is designed like a controlled transmission terminal so outreach feels immediate, premium, and intentional."
              />

              <div className="mt-10 grid gap-3">
                {contactLinks.map((link, index) => {
                  const Icon = link.icon;

                  return (
                    <Reveal key={link.label} delay={index * 0.06}>
                      <a
                        href={link.href}
                        target={link.href.startsWith("http") ? "_blank" : undefined}
                        rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                        className="group flex items-center justify-between rounded-[26px] border border-white/10 bg-white/6 px-5 py-4 transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/10"
                      >
                        <div className="flex items-center gap-4">
                          <div className="rounded-2xl border border-white/12 bg-white/10 p-3">
                            <Icon className="h-5 w-5 text-sky-100" />
                          </div>
                          <div>
                            <p className="hud-label text-[10px] text-sky-100/70">{link.label}</p>
                            <p className="mt-2 text-sm text-slate-200 md:text-base">{link.value}</p>
                          </div>
                        </div>
                        <ArrowUpRight className="h-5 w-5 text-slate-400 transition group-hover:text-white" />
                      </a>
                    </Reveal>
                  );
                })}
              </div>
            </div>

            <Reveal delay={0.12}>
              <motion.form
                whileHover={{ y: -4 }}
                className="ops-panel rounded-[34px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.09),rgba(255,255,255,0.04))] p-6 backdrop-blur-2xl md:p-8"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="hud-label text-[10px] text-sky-100/75">Transmission Form</p>
                    <h3 className="mt-3 font-display text-3xl tracking-[-0.04em] text-white">Initiate secure conversation</h3>
                  </div>
                  <SendHorizonal className="h-6 w-6 text-sky-100" />
                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  <label className="grid gap-2 text-sm text-slate-300">
                    Name
                    <input
                      type="text"
                      placeholder="Your name"
                      className="rounded-2xl border border-white/10 bg-white/8 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-white/24 focus:bg-white/10"
                    />
                  </label>
                  <label className="grid gap-2 text-sm text-slate-300">
                    Email
                    <input
                      type="email"
                      placeholder="you@example.com"
                      className="rounded-2xl border border-white/10 bg-white/8 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-white/24 focus:bg-white/10"
                    />
                  </label>
                  <label className="grid gap-2 text-sm text-slate-300 md:col-span-2">
                    Subject
                    <input
                      type="text"
                      placeholder="Internship, collaboration, project..."
                      className="rounded-2xl border border-white/10 bg-white/8 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-white/24 focus:bg-white/10"
                    />
                  </label>
                  <label className="grid gap-2 text-sm text-slate-300 md:col-span-2">
                    Message
                    <textarea
                      rows={6}
                      placeholder="Tell me about the opportunity or project."
                      className="rounded-[24px] border border-white/10 bg-white/8 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-white/24 focus:bg-white/10"
                    />
                  </label>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <CtaButton href="#contact">Initiate Secure Channel</CtaButton>
                  <p className="text-sm leading-6 text-slate-400">
                    Designed to leave a premium final impression and make outreach feel immediate.
                  </p>
                </div>
              </motion.form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
