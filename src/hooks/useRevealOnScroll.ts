import { useEffect } from "react";

const SELECTOR = ".reveal, .reveal-scale";

/**
 * Adiciona `is-revealed` aos elementos `.reveal` / `.reveal-scale` quando
 * entram na viewport (uma vez só). Com `prefers-reduced-motion`, revela
 * tudo imediatamente.
 */
export function useRevealOnScroll() {
  useEffect(() => {
    const elements = document.querySelectorAll(SELECTOR);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
