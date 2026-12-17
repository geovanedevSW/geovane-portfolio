import { ArrowUpIcon } from "@/components/icons/arrow-up";

interface FooterProps {
  t: (pt: string, english: string) => string;
}

export function Footer({ t }: FooterProps) {
  return (
    <footer className="site-footer section-shell">
      <p className="footer-copy">© {new Date().getFullYear()} Geovane Vinicios</p>
      <p>
        {t(
          "Desenvolvimento Full Stack · Contagem e região, MG",
          "Full Stack Development · Contagem area, Brazil"
        )}
      </p>
      <a href="#inicio" className="back-top">
        {t("Voltar ao topo", "Back to top")} <ArrowUpIcon size={16} />
      </a>
    </footer>
  );
}

