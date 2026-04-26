import Link from "next/link";

import { ArrowLeft, BriefcaseBusiness, GraduationCap, ShieldCheck } from "lucide-react";

import { contactLinks, education, focusAreas, missionTimeline, projects } from "@/data/portfolio";

export default function ResumePage() {
  return (
    <main className="min-h-screen px-4 py-24">
      <div className="section-shell">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-5 py-3 text-xs uppercase tracking-[0.28em] text-slate-200 backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white/12"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>

        <div className="glass-panel mt-8 rounded-[40px] p-8 md:p-12">
          <p className="text-xs uppercase tracking-[0.42em] text-sky-100/75">Resume Snapshot</p>
          <h1 className="mt-5 font-display text-5xl tracking-[-0.05em] text-white md:text-6xl">Akansh Pandey</h1>
          <p className="mt-4 text-lg text-slate-200">
            Cybersecurity Undergraduate | Security Researcher | Penetration Testing Enthusiast
          </p>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">
            Cybersecurity undergraduate pursuing B.Sc. (Hons) Cyber Security at K.R. Mangalam University with hands-on experience in penetration testing, vulnerability assessment, Linux hardening, attack simulation, and security testing.
          </p>

          <div className="mt-10 grid gap-8 xl:grid-cols-3">
            <section className="space-y-5 xl:col-span-2">
              <div>
                <div className="flex items-center gap-3 text-sky-100">
                  <GraduationCap className="h-5 w-5" />
                  <h2 className="text-xs uppercase tracking-[0.34em]">Education</h2>
                </div>
                <div className="mt-5 space-y-4">
                  {education.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.09),rgba(255,255,255,0.03))] p-5"
                    >
                      <h3 className="font-display text-2xl tracking-[-0.03em] text-white">{item.title}</h3>
                      <p className="mt-2 text-slate-200">{item.institution}</p>
                      <p className="mt-3 text-xs uppercase tracking-[0.28em] text-slate-400">{item.period}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-3 text-sky-100">
                  <BriefcaseBusiness className="h-5 w-5" />
                  <h2 className="text-xs uppercase tracking-[0.34em]">Experience</h2>
                </div>
                <div className="mt-5 space-y-4">
                  {missionTimeline.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.09),rgba(255,255,255,0.03))] p-5"
                    >
                      <h3 className="font-display text-2xl tracking-[-0.03em] text-white">{item.title}</h3>
                      <p className="mt-2 text-slate-200">{item.company}</p>
                      <p className="mt-3 text-xs uppercase tracking-[0.28em] text-slate-400">{item.period}</p>
                      <div className="mt-4 grid gap-2">
                        {item.bullets.map((bullet) => (
                          <p key={bullet} className="text-sm leading-6 text-slate-300">
                            {bullet}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <aside className="space-y-5">
              <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.09),rgba(255,255,255,0.03))] p-5">
                <div className="flex items-center gap-3 text-sky-100">
                  <ShieldCheck className="h-5 w-5" />
                  <h2 className="text-xs uppercase tracking-[0.34em]">Focus Areas</h2>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  {focusAreas.map((area) => (
                    <span key={area} className="rounded-full border border-white/10 bg-white/8 px-4 py-2 text-sm text-slate-200">
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.09),rgba(255,255,255,0.03))] p-5">
                <p className="text-xs uppercase tracking-[0.34em] text-sky-100/75">Selected Projects</p>
                <div className="mt-4 space-y-4">
                  {projects.map((project) => (
                    <div key={project.title}>
                      <h3 className="text-lg text-white">{project.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-300">{project.objective}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.09),rgba(255,255,255,0.03))] p-5">
                <p className="text-xs uppercase tracking-[0.34em] text-sky-100/75">Contact</p>
                <div className="mt-4 space-y-3">
                  {contactLinks.map((link) => (
                    <div key={link.label}>
                      <p className="text-xs uppercase tracking-[0.28em] text-slate-400">{link.label}</p>
                      <p className="mt-1 text-sm text-slate-200">{link.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </main>
  );
}
