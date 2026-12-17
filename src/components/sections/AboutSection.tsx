import { GraduationCapIcon } from "@/components/icons/graduation-cap";
import { MapPinIcon } from "@/components/icons/map-pin";
import type { SkillCard } from "@/types/portfolio";

interface AboutSectionProps {
  en: boolean;
  t: (pt: string, english: string) => string;
  skillCards: SkillCard[];
}

export function AboutSection({ en, t, skillCards }: AboutSectionProps) {
  return (
    <section className="about-section section-shell" id="sobre" aria-labelledby="about-title">
      <div className="portrait-stage reveal reveal-scale reveal-delay-1" aria-label={t("Retrato de Geovane", "Portrait of Geovane")}>
        <div className="portrait-image-wrap">
          <img
            src="/geovane-cutout-680.webp"
            srcSet="/geovane-cutout-340.webp 340w, /geovane-cutout-680.webp 680w"
            sizes="(max-width: 380px) 100vw, 340px"
            width={340}
            height={453}
            alt="Geovane Vinicios sorrindo, em um retrato recortado"
            loading="lazy"
            decoding="async" />
        </div>
      </div>
      <div className="about-copy">
        <div className="about-kicker-wrap reveal reveal-delay-1">
          <span className="about-kicker-text">{t("Sobre mim", "About me")}</span>
          <span className="about-kicker-line" aria-hidden="true" />
        </div>

        <h2 id="about-title" className="reveal reveal-delay-1">
          {t("Gosto de entender o problema antes de escolher a tecnologia.", "I like to understand the problem before choosing the technology.")}
        </h2>

        <p className="about-intro-text reveal reveal-delay-2">
          {en ? (
            <>
              I study Software Engineering at Estácio and build <strong>end-to-end solutions</strong> as a Full Stack Developer. I connect modern, responsive, intuitive interfaces with solid back-end architecture, API design, and <strong>data modeling</strong>. <strong>From systems analysis</strong> and IT support, I bring the discipline of investigating issues, testing critical workflows, and delivering reliable software.
            </>
          ) : (
            <>
              Estudo Engenharia de Software na Estácio e construo <strong>soluções ponta a ponta</strong> como Desenvolvedor Full Stack. Uno a criação de interfaces modernas, responsivas e intuitivas à estruturação sólida de APIs, regras de negócio e <strong>modelagem de dados</strong>. <strong>Trago da análise de sistemas</strong> e suporte técnico a disciplina de investigar falhas, validar fluxos e entregar software confiável.
            </>
          )}
        </p>

        <div className="about-skill-grid">
          {skillCards.map((card, index) => {
            const cardTitle = en && card.titleEn ? card.titleEn : card.title;
            const tags = en && card.tagsEn ? card.tagsEn : card.tags;
            return (
              <div className={"about-skill-card reveal reveal-delay-" + (index + 2)} key={card.title}>
                <div className="about-skill-card-header">
                  <h3>{cardTitle}</h3>
                  <span className="about-skill-card-icon" aria-hidden="true">{card.icon}</span>
                </div>
                <div className="about-skill-tags">
                  {tags.map((tag) => (
                    <span className="about-skill-tag" key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="about-bottom-bar reveal reveal-delay-5">
          <div className="about-info-item">
            <span className="about-info-icon" aria-hidden="true">
              <GraduationCapIcon size={17} />
            </span>
            <div className="about-info-text">
              <strong>{t("Engenharia de Software", "Software Engineering")}</strong>
              <span>Estácio · 2026–2030 · {t("em andamento", "in progress")}</span>
            </div>
          </div>

          <div className="about-info-item">
            <span className="about-info-icon" aria-hidden="true">
              <MapPinIcon size={17} />
            </span>
            <div className="about-info-text">
              <strong>Contagem, Minas Gerais</strong>
              <span>{t("Disponível para Presencial, Híbrido & Remoto", "Available for In-person, Hybrid & Remote")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

