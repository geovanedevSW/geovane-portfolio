import { useEffect, useRef, useState } from "react";
import { LiquidGlass, LiquidGlassNavbar } from "@/components/ui/liquid-glass";
import { FlowButton } from "@/components/ui/flow-button";
import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { EarthIcon } from "@/components/icons/earth";
import { MoonIcon } from "@/components/icons/moon";
import { SunIcon } from "@/components/icons/sun";

interface NavbarProps {
  language: "pt" | "en";
  toggleLanguage: () => void;
  theme: string | undefined;
  setTheme: (theme: string) => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
  en: boolean;
  t: (pt: string, english: string) => string;
}

export function Navbar({
  toggleLanguage,
  theme,
  setTheme,
  activeSection,
  setActiveSection,
  en,
  t,
}: NavbarProps) {
  const [navIndicator, setNavIndicator] = useState({ left: 0, width: 0, visible: false });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 768) setIsMenuOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const updateIndicator = () => {
      const activeLink = nav.querySelector<HTMLAnchorElement>(`a[href="#${activeSection}"]`);
      if (!activeLink) return;
      setNavIndicator({ left: activeLink.offsetLeft, width: activeLink.offsetWidth, visible: true });
    };

    updateIndicator();
    const resizeObserver = new ResizeObserver(updateIndicator);
    resizeObserver.observe(nav);
    window.addEventListener("resize", updateIndicator);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateIndicator);
    };
  }, [activeSection]);

  const navLinks = [
    { id: "inicio", label: t("Início", "Home") },
    { id: "sobre", label: t("Sobre", "About") },
    { id: "experiencia", label: t("Experiência", "Experience") },
    { id: "tecnologias", label: t("Tecnologias", "Technologies") },
    { id: "projetos", label: t("Projetos", "Projects") },
    { id: "contato", label: t("Contato", "Contact") },
  ];

  return (
    <>
      <a className="skip-link" href="#inicio">
        {t("Pular para o conteúdo", "Skip to content")}
      </a>

      <LiquidGlassNavbar
        asChild
        material="clear"
        appearance={theme === "dark" ? "dark" : "light"}
        refraction={36}
        bezel={20}
        blur={1}
        fallbackBlur={2}
        saturation={1.8}
        brightness={theme === "dark" ? 1.4 : 1.08}
        className="site-nav fixed"
      >
        <header className="site-nav-inner" aria-label={t("Navegação principal", "Main navigation")}>
          <div className="nav-preference-controls" role="group" aria-label={t("Preferências do site", "Site preferences")}>
            <button
              className="preference-button"
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={t("Alternar tema", "Toggle theme")}
              title={t("Alternar tema", "Toggle theme")}
            >
              {theme === "dark" ? <SunIcon size={17} /> : <MoonIcon size={17} />}
            </button>
            <button
              className="preference-button language-preference"
              type="button"
              onClick={toggleLanguage}
              aria-label={t("PT: mudar idioma para inglês", "EN: switch language to Portuguese")}
              title={t("Mudar idioma", "Switch language")}
            >
              <EarthIcon size={17} />
              <span>{en ? "EN" : "PT"}</span>
            </button>
          </div>

          <nav ref={navRef} className="nav-links" aria-label={t("Seções do portfólio", "Portfolio sections")}>
            <span
              className="nav-active-indicator"
              aria-hidden="true"
              style={{
                left: navIndicator.left,
                width: navIndicator.width,
                opacity: navIndicator.visible ? 1 : 0,
              }}
            />
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={activeSection === link.id ? "location" : undefined}
                onClick={() => setActiveSection(link.id)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <FlowButton
            text={t("Meu Currículo", "My Resume")}
            className="nav-availability"
            href="/curriculo.pdf"
            target="_blank"
            rel="noreferrer"
            aria-label={t("Abrir meu currículo em PDF", "Open my resume PDF")}
          />

          <button
            className="preference-button mobile-menu-toggle"
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? t("Fechar menu", "Close menu") : t("Abrir menu", "Open menu")}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            )}
          </button>
        </header>
      </LiquidGlassNavbar>

      {/* Sempre montado (escondido via CSS) para o vidro calcular seus mapas
          antes do primeiro clique; montar só ao abrir atrasava a abertura. */}
      <div
        className={`mobile-nav-backdrop${isMenuOpen ? " is-open" : ""}`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />
      <LiquidGlass
        asChild
        material="clear"
        appearance={theme === "dark" ? "dark" : "light"}
        refraction={36}
        bezel={20}
        blur={1}
        fallbackBlur={10}
        saturation={1.8}
        brightness={1.08}
        className={`mobile-nav-panel fixed${isMenuOpen ? " is-open" : ""}`}
      >
        <div
          className="mobile-nav-panel-inner"
          role="dialog"
          aria-modal="true"
          aria-label={t("Menu de navegação", "Navigation menu")}
          aria-hidden={!isMenuOpen}
          inert={!isMenuOpen}
        >
              <nav className="mobile-nav-links" aria-label={t("Links do menu", "Menu links")}>
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    aria-current={activeSection === link.id ? "location" : undefined}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span>{link.label}</span>
                    <ArrowRightIcon size={16} />
                  </a>
                ))}
              </nav>
              <div className="mobile-nav-divider" />
              <FlowButton
                text={t("Meu Currículo", "My Resume")}
                className="mobile-nav-cv"
                href="/curriculo.pdf"
                target="_blank"
                rel="noreferrer"
                aria-label={t("Abrir meu currículo em PDF", "Open my resume PDF")}
                onClick={() => setIsMenuOpen(false)}
              />
        </div>
      </LiquidGlass>
    </>
  );
}

