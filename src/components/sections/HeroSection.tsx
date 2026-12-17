import { useEffect, useState } from "react";
import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { GithubIcon } from "@/components/icons/github";
import { LinkedinIcon } from "@/components/icons/linkedin";

function TypewriterPhrase() {
  const [phrase, setPhrase] = useState("front-end");
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timeout = 0;
    const transitionPhrase = () => {
      setIsTransitioning(true);
      timeout = window.setTimeout(() => {
        setPhrase((current) => (current === "front-end" ? "back-end" : "front-end"));
        setIsTransitioning(false);
        timeout = window.setTimeout(transitionPhrase, 2400);
      }, 220);
    };

    timeout = window.setTimeout(transitionPhrase, 2200);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <span className="hero-typing-group">
      <span className="hero-typing-wrap">
        <span className="hero-typing-sizer" aria-hidden="true">front-end</span>
        <span className={`hero-typing${isTransitioning ? " is-transitioning" : ""}`} aria-hidden="true">{phrase}</span>
      </span>
      <span className="hero-typing-dot" aria-hidden="true">.</span>
      <span className="sr-only">front-end e back-end.</span>
    </span>
  );
}

interface HeroSectionProps {
  t: (pt: string, english: string) => string;
  setActiveSection: (section: string) => void;
}

export function HeroSection({ t, setActiveSection }: HeroSectionProps) {
  return (
    <section className="hero page-shell" id="inicio" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title" className="reveal">Geovane Vinicios</h1>
        <p className="hero-role reveal reveal-delay-1">
          {t("Desenvolvedor ", "Developer ")} <TypewriterPhrase />
        </p>
        <p className="hero-description reveal reveal-delay-2">
          {t(
            "Construo aplicações web de ponta a ponta: a interface em React, a API e o banco de dados em Node.js.",
            "I build web applications end to end: the interface in React, the API and the database in Node.js."
          )}
        </p>
        <div className="hero-actions reveal reveal-delay-3">
          <a className="button-link button-dark" href="#projetos">
            {t("Ver projetos", "View projects")} <ArrowRightIcon className="inline-icon" size={18} />
          </a>
          <div className="hero-secondary-group">
            <div className="hero-social-links" aria-label={t("Redes sociais", "Social media")}>
              <a className="hero-social-link" href="https://linkedin.com/in/geovanevinicios" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <LinkedinIcon size={17} />
              </a>
              <a className="hero-social-link" href="https://github.com/geovanedevSW" target="_blank" rel="noreferrer" aria-label="GitHub">
                <GithubIcon size={17} />
              </a>
            </div>
          </div>
        </div>
      </div>
      <a
        className="scroll-cue reveal reveal-delay-5"
        href="#sobre"
        onClick={() => setActiveSection("sobre")}
        aria-label={t("Rolar para a seção Sobre", "Scroll to About section")}
      >
        <span className="scroll-cue-mouse" aria-hidden="true">
          <span className="scroll-cue-wheel" />
        </span>
      </a>
    </section>
  );
}

