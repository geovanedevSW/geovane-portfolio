let isHoveringTech = false;
let targetTimer: ReturnType<typeof setTimeout> | null = null;
let currentTargetSlug: string | null = null;

export function bringIconToFront(slug: string) {
  if (typeof window === "undefined") return;
  isHoveringTech = true;

  if (targetTimer) {
    clearTimeout(targetTimer);
    targetTimer = null;
  }

  if (currentTargetSlug === slug) {
    const tcInstance = (window as unknown as {
      TagCanvas?: {
        tc?: Record<string, { yaw: number; pitch: number; initial: null }>;
      };
    }).TagCanvas?.tc?.["canvas-icon-cloud"];
    if (tcInstance) {
      tcInstance.yaw = 0;
      tcInstance.pitch = 0;
      tcInstance.initial = null;
    }
    return;
  }

  targetTimer = setTimeout(() => {
    currentTargetSlug = slug;
    const tcAny = (window as unknown as {
      TagCanvas?: {
        TagToFront?: (
          id: string,
          options: {
            id: string;
            time?: number;
            active?: boolean;
            callback?: (tcInstance: { yaw: number; pitch: number; initial: null }) => void;
          }
        ) => boolean;
        tc?: Record<string, { yaw: number; pitch: number; initial: null }>;
      };
    });

    if (tcAny.TagCanvas?.TagToFront) {
      try {
        tcAny.TagCanvas.TagToFront("canvas-icon-cloud", {
          id: `tag-${slug}`,
          time: 650,
          active: true,
          callback: (tcInstance) => {
            if (isHoveringTech) {
              if (tcInstance) {
                tcInstance.yaw = 0;
                tcInstance.pitch = 0;
                tcInstance.initial = null;
              }
            } else {
              if (tcInstance) {
                tcInstance.yaw = 0.003;
                tcInstance.pitch = -0.003;
              }
            }
          },
        });
      } catch {
        // ignore
      }
    }
  }, 40);
}

export function resumeCloudRotation() {
  if (typeof window === "undefined") return;
  isHoveringTech = false;
  currentTargetSlug = null;

  if (targetTimer) {
    clearTimeout(targetTimer);
    targetTimer = null;
  }

  const tcAny = window as unknown as {
    TagCanvas?: {
      SetSpeed?: (id: string, speed: [number, number]) => boolean;
      tc?: Record<string, { yaw: number; pitch: number; initial: [number, number] | null; maxSpeed: number }>;
    };
  };

  const tcInstance = tcAny.TagCanvas?.tc?.["canvas-icon-cloud"];
  if (tcInstance) {
    tcInstance.initial = [0.08, -0.08];
    tcInstance.yaw = 0.08 * (tcInstance.maxSpeed || 0.035);
    tcInstance.pitch = -0.08 * (tcInstance.maxSpeed || 0.035);
  } else if (tcAny.TagCanvas?.SetSpeed) {
    tcAny.TagCanvas.SetSpeed("canvas-icon-cloud", [0.08, -0.08]);
  }
}

