import { useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { VendoraSection } from "./components/VendoraSection";
import { SkillsSection } from "./components/SkillsSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { CompetitionSection } from "./components/CompetitionSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { ProgramsJoinedSection } from "./components/ProgramsJoinedSection";
import { ContactSection } from "./components/ContactSection";

export default function App() {
  useEffect(() => {
    document.documentElement.classList.add("motion-ready");
    return () => document.documentElement.classList.remove("motion-ready");
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <VendoraSection />
        <SkillsSection />
        <ProjectsSection />
        <CompetitionSection />
        <ExperienceSection />
        <ProgramsJoinedSection />
        <ContactSection />
      </main>
    </>
  );
}
