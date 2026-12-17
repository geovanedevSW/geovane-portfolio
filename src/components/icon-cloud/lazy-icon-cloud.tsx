import { lazy, Suspense, useEffect, useRef, useState } from "react";

const IconCloud = lazy(() =>
  import("@/components/icon-cloud/interactive-icon-cloud").then((module) => ({
    default: module.IconCloud,
  }))
);

interface LazyIconCloudProps {
  iconSlugs: string[];
}

function CloudSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="icon-cloud-skeleton"
    >
      <div className="icon-cloud-skeleton-circle" />
      <div className="icon-cloud-skeleton-glow" />
    </div>
  );
}

export function LazyIconCloud({ iconSlugs }: LazyIconCloudProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" }
    );

    const element = containerRef.current;
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="lazy-icon-cloud-container"
    >
      {shouldLoad ? (
        <Suspense fallback={<CloudSkeleton />}>
          <IconCloud iconSlugs={iconSlugs} />
        </Suspense>
      ) : (
        <CloudSkeleton />
      )}
    </div>
  );
}

