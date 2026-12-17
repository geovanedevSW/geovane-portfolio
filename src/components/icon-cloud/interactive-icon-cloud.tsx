"use client";

import { memo, useEffect, useMemo, useState } from "react";
import {
  Cloud,
  fetchSimpleIcons,
  renderSimpleIcon,
  type SimpleIcon,
} from "react-icon-cloud";
import { useTheme } from "next-themes";

const cloudOptions = {
  clickToFront: 750,
  depth: 0.95,
  imageScale: 2,
  initial: [0.08, -0.08],
  outlineColour: "transparent",
  reverse: true,
  tooltip: "native" as const,
  tooltipDelay: 0,
  wheelZoom: false,
  maxSpeed: 0.035,
  minSpeed: 0.015,
  decel: 0.95,
  dragControl: false,
  shuffleTags: true,
  noSelect: true,
  animTiming: "Smooth" as const,
};

type IconData = Awaited<ReturnType<typeof fetchSimpleIcons>>;

function renderCustomIcon(icon: SimpleIcon, theme: string) {
  const isDark = theme === "dark";
  const bgHex = isDark ? "#080510" : "#f3f4f6";
  const fallbackHex = isDark ? "#ffffff" : "#000000";
  const minContrastRatio = 100;

  return renderSimpleIcon({
    icon,
    bgHex,
    fallbackHex,
    minContrastRatio,
    size: 42,
    aProps: {
      id: `tag-${icon.slug}`,
      href: "#tecnologias",
      target: undefined,
      rel: undefined,
      onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        e.stopPropagation();
      },
      ref: (node: HTMLAnchorElement | null) => {
        if (node) {
          node.onclick = (e) => {
            e.preventDefault();
            return false;
          };
        }
      },
    },
  });
}

import { bringIconToFront, resumeCloudRotation } from "@/components/icon-cloud/icon-cloud-controls";
export { bringIconToFront, resumeCloudRotation };

export type DynamicCloudProps = {
  iconSlugs: string[];
};

export const IconCloud = memo(function IconCloud({ iconSlugs }: DynamicCloudProps) {
  const [icons, setIcons] = useState<IconData | null>(null);
  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme ?? "light";

  useEffect(() => {
    fetchSimpleIcons({ slugs: iconSlugs }).then(setIcons);
  }, [iconSlugs]);

  const renderedIcons = useMemo(() => {
    if (!icons) return null;
    return Object.values(icons.simpleIcons).map((icon) =>
      renderCustomIcon(icon, theme),
    );
  }, [icons, theme]);

  const cloudElement = useMemo(() => {
    if (!renderedIcons) return null;
    return (
      <Cloud id="icon-cloud" options={cloudOptions}>
        <>{renderedIcons}</>
      </Cloud>
    );
  }, [renderedIcons]);

  if (!cloudElement) {
    return <div className="icon-cloud-placeholder" style={{ minHeight: 420 }} aria-hidden="true" />;
  }

  return cloudElement;
});
