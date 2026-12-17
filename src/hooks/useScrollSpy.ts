import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Retorna a seção visível no momento e um setter para forçar a seleção
 * (ex.: ao clicar num link da navbar antes de a rolagem terminar).
 *
 * - No topo da página (< 100px) a primeira seção fica ativa.
 * - No fim da página a última seção fica ativa, mesmo que seja curta demais
 *   para alcançar a linha de referência.
 * - Fora disso, vence a última seção cujo topo passou de 35% da viewport.
 * - Após uma seleção manual, o spy fica pausado até a rolagem suave terminar,
 *   para o indicador não voltar à seção atual nem passar pelas intermediárias.
 */
export function useScrollSpy(sectionIds: readonly string[]) {
  const [activeSection, setActiveSection] = useState(sectionIds[0]);
  const lockedRef = useRef(false);
  const unlockTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    let ticking = false;

    const updateActive = () => {
      ticking = false;
      if (lockedRef.current) return;

      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY < 100) {
        setActiveSection(sectionIds[0]);
        return;
      }

      if (scrollY + windowHeight >= docHeight - 50) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        return;
      }

      const targetPoint = scrollY + windowHeight * 0.35;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && targetPoint >= el.offsetTop) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    // Libera o spy quando a rolagem para: sem scroll por 150ms (fallback
    // para navegadores sem `scrollend`) ou no próprio evento `scrollend`.
    const scheduleUnlock = (delay: number) => {
      window.clearTimeout(unlockTimerRef.current);
      unlockTimerRef.current = window.setTimeout(() => {
        lockedRef.current = false;
      }, delay);
    };

    const handleScroll = () => {
      if (lockedRef.current) {
        scheduleUnlock(150);
        return;
      }
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateActive);
      }
    };

    const handleScrollEnd = () => {
      if (lockedRef.current) scheduleUnlock(0);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("scrollend", handleScrollEnd);
    updateActive();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scrollend", handleScrollEnd);
      window.clearTimeout(unlockTimerRef.current);
    };
  }, [sectionIds]);

  const selectSection = useCallback((section: string) => {
    lockedRef.current = true;
    // Se não houver rolagem (já está na seção), libera mesmo assim.
    window.clearTimeout(unlockTimerRef.current);
    unlockTimerRef.current = window.setTimeout(() => {
      lockedRef.current = false;
    }, 1000);
    setActiveSection(section);
  }, []);

  return [activeSection, selectSection] as const;
}
