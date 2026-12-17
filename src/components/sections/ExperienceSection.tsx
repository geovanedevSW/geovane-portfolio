import { useEffect, useRef } from "react";
import type { ExperienceItem } from "@/types/portfolio";

interface ExperienceSectionProps {
  en: boolean;
  t: (pt: string, english: string) => string;
  items: ExperienceItem[];
}

export function ExperienceSection({ en, t, items }: ExperienceSectionProps) {
  const experienceListRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = experienceListRef.current;
    if (!list) return;

    let frame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const itemNodes = [...list.querySelectorAll<HTMLElement>(".experience-item")];
        if (itemNodes.length === 0) return;

        const triggerY = window.innerHeight * 0.62;
        let lastPassedIdx = -1;

        itemNodes.forEach((item, index) => {
          const marker = item.querySelector<HTMLElement>(".experience-marker");
          if (!marker) return;
          const rect = marker.getBoundingClientRect();
          const isPassed = rect.top <= triggerY;

          // Preenchimento contínuo: a linha acompanha o scroll até o próximo marcador.
          const fill = item.querySelector<HTMLElement>(".experience-spine-fill");
          if (fill) {
            const fillRect = fill.parentElement!.querySelector<HTMLElement>(".experience-spine-line")!.getBoundingClientRect();
            const progress = Math.min(1, Math.max(0, (triggerY - fillRect.top) / fillRect.height));
            fill.style.setProperty("--fill", progress.toFixed(4));
          }
          if (isPassed) {
            item.classList.add("is-passed");
            lastPassedIdx = index;
          } else {
            item.classList.remove("is-passed");
          }
        });

        itemNodes.forEach((item, index) => {
          item.classList.toggle("is-current", index === lastPassedIdx);
        });
      });
    };

    // Só mede quando a lista está perto da viewport: ler getBoundingClientRect
    // com a seção fora da tela forçava o layout dela no carregamento
    // (anulando o content-visibility da seção).
    let listening = false;
    const setListening = (on: boolean) => {
      if (on === listening) return;
      listening = on;
      const method = on ? "addEventListener" : "removeEventListener";
      window[method]("scroll", updateProgress, { passive: true } as AddEventListenerOptions);
      window[method]("resize", updateProgress);
      if (on) updateProgress();
    };

    const observer = new IntersectionObserver(
      ([entry]) => setListening(entry.isIntersecting),
      { rootMargin: "50% 0px" }
    );
    observer.observe(list);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      setListening(false);
    };
  }, []);

  return (
    <section className="work-section section-shell" id="experiencia" aria-labelledby="work-title">
      <div className="section-heading reveal">
        <div>
          <p className="section-kicker">{t("Trajetória profissional", "Professional journey")}</p>
          <h2 id="work-title">{t("Experiência que conecta áreas.", "Experience connecting disciplines.")}</h2>
        </div>
        <p className="section-intro">
          {t(
            "Minha jornada passou por suporte, sistemas, marketing digital e análise de dados, sempre perto de quem usa e constrói tecnologia.",
            "My career has spanned IT support, systems, digital marketing, and data analysis, always working closely with the people who use and build technology."
          )}
        </p>
      </div>

      <div className="experience-list" ref={experienceListRef}>
        {items.map((item, index) => {
          const roleTitle = en && item.roleEn ? item.roleEn : item.role;
          const periodText = en && item.periodEn ? item.periodEn : item.period;
          const detailsText = en && item.detailsEn ? item.detailsEn : item.details;
          const isLast = index === items.length - 1;

          return (
            <article
              className={`experience-item reveal reveal-delay-${Math.min(index + 1, 5)}`}
              key={`${item.role}-${item.period}`}
            >
              <div className="experience-period">
                <span className="experience-period-text">{periodText}</span>
                {item.isLatest && (
                  <span className="experience-latest-badge">
                    <svg
                      className="experience-latest-check"
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="experience-latest-info">
                      <strong className="experience-latest-title">{t("Mais recente", "Latest")}</strong>
                    </span>
                  </span>
                )}
              </div>

              <div className="experience-spine" aria-hidden="true">
                {!isLast && (
                  <>
                    <span className="experience-spine-line" />
                    <span className="experience-spine-fill" />
                  </>
                )}
                <span className="experience-marker">
                  <span className="experience-marker-inner" />
                </span>
              </div>

              <div className="experience-content">
                <div className="experience-role-header">
                  <h3>{roleTitle}</h3>
                </div>
                <p className="experience-company">
                  {item.company} <span className="experience-bullet">·</span> {item.location}
                </p>
                <p className="experience-details">{detailsText}</p>
                {item.tags && item.tags.length > 0 && (
                  <div className="experience-tags">
                    {item.tags.map((tag) => (
                      <span className="experience-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

