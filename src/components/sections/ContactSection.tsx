import { useState } from "react";
import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right";
import { GithubIcon } from "@/components/icons/github";
import { LinkedinIcon } from "@/components/icons/linkedin";
import { MailIcon, CopyIcon, CheckCircleIcon } from "@/components/icons/static-icons";

interface ContactSectionProps {
  en: boolean;
  t: (pt: string, english: string) => string;
}

export function ContactSection({ en, t }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("gviniciossalesp@gmail.com");
    } catch {
      return; // sem permissão de clipboard: não mostra "Copiado!" à toa
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <section className="contact-section" id="contato" aria-labelledby="contact-title">
      <div className="contact-inner section-shell">
        <div className="contact-layout">
          <div className="contact-hero reveal">
            <h2 id="contact-title">
              {en ? (
                <>Let&apos;s talk<br /> about development.</>
              ) : (
                <>Vamos conversar<br /> sobre desenvolvimento.</>
              )}
            </h2>
            <p>
              {t(
                "Obrigado por chegar até aqui. Se meu trabalho ou minha trajetória fizerem sentido para você, fique à vontade para entrar em contato.",
                "Thank you for getting this far. If my work or journey resonates with you, feel free to get in touch."
              )}
            </p>
          </div>

          <div className="contact-grid reveal reveal-delay-2">
            {/* div + link esticado: um <button> não pode ficar dentro de um <a> */}
            <div className="contact-card contact-email-card">
              <div className="contact-card-header">
                <div className="contact-card-title-group">
                  <MailIcon size={18} />
                  <h3>E-mail</h3>
                </div>
                <ArrowUpRightIcon className="contact-card-arrow" size={17} />
              </div>
              <div className="contact-email-body">
                <a className="contact-email-text contact-card-link" href="mailto:gviniciossalesp@gmail.com">
                  gviniciossalesp@gmail.com
                </a>
                <button
                  type="button"
                  className={`contact-copy-btn ${copiedEmail ? "is-copied" : ""}`}
                  onClick={handleCopyEmail}
                  aria-label={copiedEmail ? t("E-mail copiado!", "Email copied!") : t("Copiar e-mail", "Copy email")}
                  title={copiedEmail ? t("Copiado!", "Copied!") : t("Copiar e-mail", "Copy email")}
                >
                  {copiedEmail ? (
                    <>
                      <CheckCircleIcon size={14} className="contact-copy-check" />
                      <span>{t("Copiado!", "Copied!")}</span>
                    </>
                  ) : (
                    <>
                      <span>{t("Copiar", "Copy")}</span>
                      <CopyIcon size={13} />
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="contact-subgrid">
              <a
                className="contact-card contact-subcard"
                href="https://linkedin.com/in/geovanevinicios"
                target="_blank"
                rel="noreferrer"
              >
                <div className="contact-card-header">
                  <div className="contact-card-title-group">
                    <LinkedinIcon size={18} />
                    <h3>LinkedIn</h3>
                  </div>
                  <ArrowUpRightIcon className="contact-card-arrow" size={17} />
                </div>
                <p className="contact-subcard-desc">
                  {t("Conectar e trocar ideias", "Connect and share ideas")}
                </p>
              </a>

              <a
                className="contact-card contact-subcard"
                href="https://github.com/geovanedevSW"
                target="_blank"
                rel="noreferrer"
              >
                <div className="contact-card-header">
                  <div className="contact-card-title-group">
                    <GithubIcon size={18} />
                    <h3>GitHub</h3>
                  </div>
                  <ArrowUpRightIcon className="contact-card-arrow" size={17} />
                </div>
                <p className="contact-subcard-desc">
                  {t("Explorar repositórios e código", "Explore repositories and code")}
                </p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

