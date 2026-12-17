import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import type { Language } from "@/types/portfolio";
import { experience, aboutSkillCards, projects, technologySlugs } from "@/data/portfolio";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { TechnologySection } from "@/components/sections/TechnologySection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";

const SECTION_IDS = ["inicio", "sobre", "experiencia", "tecnologias", "projetos", "contato"];

export default function App() {
  const [language, setLanguage] = useState<Language>(
    () => (localStorage.getItem("language") as Language) || "pt"
  );
  const { theme, setTheme } = useTheme();

  const en = language === "en";
  const t = (pt: string, english: string) => (en ? english : pt);

  const toggleLanguage = () =>
    setLanguage((current) => {
      const next = current === "pt" ? "en" : "pt";
      localStorage.setItem("language", next);
      document.documentElement.lang = next === "en" ? "en" : "pt-BR";
      return next;
    });

  useEffect(() => {
    document.documentElement.lang = en ? "en" : "pt-BR";
  }, [en]);

  const [activeSection, setActiveSection] = useScrollSpy(SECTION_IDS);
  useRevealOnScroll();

  return (
    <>
      {(["top"] as const).map((edge) => (
        <div key={edge} className={`edge-blur edge-blur--${edge}`} aria-hidden="true">
          <i /><i /><i /><i /><i />
        </div>
      ))}
      <Navbar
        language={language}
        toggleLanguage={toggleLanguage}
        theme={theme}
        setTheme={setTheme}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        en={en}
        t={t}
      />

      <main>
        <HeroSection t={t} setActiveSection={setActiveSection} />
        <AboutSection en={en} t={t} skillCards={aboutSkillCards} />
        <ExperienceSection en={en} t={t} items={experience} />
        <TechnologySection en={en} t={t} slugs={technologySlugs} />
        <ProjectsSection en={en} t={t} projects={projects} />
        <ContactSection en={en} t={t} />
      </main>

      <Footer t={t} />
    </>
  );
}
