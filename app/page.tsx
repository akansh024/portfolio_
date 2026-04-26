import { AboutSection } from "@/components/sections/about-section";
import { CertificationsSection } from "@/components/sections/certifications-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { FooterSection } from "@/components/sections/footer-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[40rem] bg-[radial-gradient(circle_at_top,rgba(167,218,255,0.18),transparent_58%)] blur-3xl" />
      <div className="glass-ring left-[-12rem] top-[24rem] h-80 w-80" />
      <div className="glass-ring right-[-10rem] top-[58rem] h-72 w-72" />
      <div className="glass-ring left-[8%] top-[88rem] h-56 w-56 opacity-35" />
      <div className="ambient-line pointer-events-none absolute left-1/2 top-[9rem] hidden h-px w-[min(72rem,84vw)] -translate-x-1/2 opacity-60 md:block" />
      <HeroSection />
      <div className="relative z-10 -mt-10 space-y-0 md:-mt-20">
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <CertificationsSection />
        <ContactSection />
      </div>
      <FooterSection />
    </main>
  );
}
