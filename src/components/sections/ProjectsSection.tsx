import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right";
import { GithubIcon } from "@/components/icons/github";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectsSectionProps {
  en: boolean;
  t: (pt: string, english: string) => string;
  projects: ProjectItem[];
}

export function ProjectsSection({ en, t, projects }: ProjectsSectionProps) {
  return (
    <section className="projects-section section-shell" id="projetos" aria-labelledby="projects-title">
      <div className="section-heading reveal">
        <div>
          <p className="section-kicker">{t("Portfólio em código", "Code portfolio")}</p>
          <h2 id="projects-title">{t("Projetos em destaque.", "Featured projects.")}</h2>
        </div>
        <p className="section-intro">
          {t(
            "Uma seleção do que construí até agora. Todo projeto tem o código aberto no GitHub e, quando publicado, o link do site no ar.",
            "A selection of what I've built so far. Every project has its code open on GitHub and, when deployed, a link to the live site."
          )}
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <article className={`project-card reveal reveal-delay-${index + 1}`} key={project.title}>
            <div className="project-card-top">
              {project.image ? (
                <div className="project-card-image-wrap">
                  <img
                    src={project.image}
                    alt=""
                    loading="lazy"
                    width={1024}
                    height={508}
                  />
                </div>
              ) : project.mock ? (
                <div className="project-card-image-wrap project-mock-terminal" aria-hidden="true">
                  <div className="project-mock-bar">
                    <span className="project-mock-dot" />
                    <span className="project-mock-dot" />
                    <span className="project-mock-dot" />
                    <span className="project-mock-bar-title">{project.mock.title}</span>
                  </div>
                  <div className="project-mock-body">
                    <div className="project-terminal">
                      {project.mock.lines.map((line) => (
                        <span className={`project-terminal-${line.tone ?? "muted"}`} key={line.text}>
                          {en && line.textEn ? line.textEn : line.text}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}

              <p className="project-card-kind">{en ? project.kindEn : project.kind}</p>
              <div className="project-card-header">
                <h3>
                  {/* Link esticado: o card inteiro abre o projeto; os botões ficam por cima. */}
                  <a className="project-card-link" href={project.liveUrl || project.githubUrl || project.link} target="_blank" rel="noreferrer">
                    {en ? project.titleEn : project.title}
                  </a>
                </h3>
              </div>
              <p className="project-card-description">{en ? project.descriptionEn : project.description}</p>
              <div className="project-card-tags" aria-label={t("Tecnologias utilizadas", "Technologies used")}>
                {(en && project.tagsEn ? project.tagsEn : project.tags).map((tag) => (
                  <span className="project-card-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-card-footer">
              <div className="project-card-actions">
                {project.liveUrl && (
                  <a
                    className="project-btn-primary"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${t("Ver site do projeto", "View project website")} ${en ? project.titleEn : project.title}`}
                  >
                    <span>{t("Ver site", "View site")}</span>
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </a>
                )}
                <a
                  className="project-btn-secondary"
                  href={project.githubUrl || project.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${t("Ver código no GitHub", "View code on GitHub")} ${en ? project.titleEn : project.title}`}
                >
                  <GithubIcon size={15} />
                  <span>{t("Código", "Code")}</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="projects-actions reveal reveal-delay-4">
        <a className="button-link button-dark" href="https://github.com/geovanedevSW" target="_blank" rel="noreferrer">
          {t("Ver todos os repositórios", "View all repositories")} <ArrowUpRightIcon size={16} />
        </a>
      </div>
    </section>
  );
}

