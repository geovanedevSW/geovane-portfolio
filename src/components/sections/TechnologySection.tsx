import type { CSSProperties } from "react";
import { bringIconToFront, resumeCloudRotation } from "@/components/icon-cloud/icon-cloud-controls";
import { LazyIconCloud } from "@/components/icon-cloud/lazy-icon-cloud";
import { techGroupsData } from "@/data/tech-icons";

interface TechnologySectionProps {
  en: boolean;
  t: (pt: string, english: string) => string;
  slugs: string[];
}

export function TechnologySection({ en, t, slugs }: TechnologySectionProps) {
  return (
    <section className="technology-section section-shell" id="tecnologias" aria-labelledby="technology-title">
      <div className="technology-layout">
        <div className="technology-copy">
          <div className="reveal">
            <p className="section-kicker">{t("Stack e conhecimentos", "Stack and knowledge")}</p>
            <h2 id="technology-title">
              {en ? (
                <>Full Stack mindset.<br /><span>Continuous craft.</span></>
              ) : (
                <>Visão Full Stack.<br /><span>Evolução contínua.</span></>
              )}
            </h2>
          </div>
          <p className="technology-description reveal reveal-delay-1">
            {t(
              "Com base sólida em JavaScript e TypeScript, desenvolvo da interface ao servidor: componho designs modernos no React e estruturo APIs REST, regras de negócio e persistência de dados no Node.js.",
              "With a solid foundation in JavaScript and TypeScript, I develop from client to server: composing modern interfaces in React and building REST APIs, business logic, and data persistence in Node.js."
            )}
          </p>
          <div className="technology-groups" onMouseLeave={resumeCloudRotation}>
            {techGroupsData.map((group, index) => (
              <article className={`technology-group reveal reveal-delay-${index + 2}`} key={group.title}>
                <p className="technology-group-title">{en ? group.titleEn : group.title}</p>
                <div className="tech-chips-grid">
                  {group.items.map((item) => (
                    <button
                      type="button"
                      key={item.slug}
                      className="tech-chip"
                      onMouseEnter={() => bringIconToFront(item.slug)}
                      onFocus={() => bringIconToFront(item.slug)}
                      onBlur={resumeCloudRotation}
                      onClick={() => bringIconToFront(item.slug)}
                      title={`${item.name} (${t("focar no globo 3D", "focus in 3D cloud")})`}
                      aria-label={`${item.name}, ${t("trazer para frente no globo 3D", "bring to front in 3D cloud")}`}
                      style={{ "--tech-color": item.hex } as CSSProperties}
                    >
                      <span className="tech-chip-icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                          <path d={item.path} />
                        </svg>
                      </span>
                      <span className="tech-chip-name">{item.name}</span>
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="technology-cloud-wrap reveal reveal-scale reveal-delay-2">
          <LazyIconCloud iconSlugs={slugs} />
          <p className="cloud-hint-pointer">{t("Explore as tecnologias com o cursor", "Explore technologies with your cursor")}</p>
          <p className="cloud-hint-touch">{t("Toque em uma tecnologia para destacá-la no globo", "Tap a technology to highlight it in the globe")}</p>
        </div>
      </div>
    </section>
  );
}

