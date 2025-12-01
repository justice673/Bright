import { DemoOne } from "@/components/ui/etheral-shadow-demo";
import { Navbar } from "@/components/ui/navbar";
import { AboutSection } from "@/components/ui/about-section";
import { ProjectsSection } from "@/components/ui/projects-section";
import { SkillsSection } from "@/components/ui/skills-section";
import { ContactSection } from "@/components/ui/contact-section";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-black text-white">
      <Navbar />
      <main className="pt-20">
        <DemoOne />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
    </div>
  );
}

