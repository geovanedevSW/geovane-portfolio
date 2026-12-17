import type { ReactNode } from "react";

export type Language = "pt" | "en";

export interface ExperienceItem {
  role: string;
  roleEn: string;
  company: string;
  location: string;
  period: string;
  periodEn: string;
  isLatest?: boolean;
  details: string;
  detailsEn: string;
  tags: string[];
}

export interface SkillCard {
  title: string;
  titleEn?: string;
  icon: ReactNode;
  tags: string[];
  tagsEn?: string[];
}

export interface ProjectItem {
  title: string;
  titleEn: string;
  kind: string;
  kindEn: string;
  description: string;
  descriptionEn: string;
  tags: string[];
  tagsEn?: string[];
  liveUrl?: string;
  githubUrl?: string;
  link: string;
  image?: string;
  mock?: ProjectMock;
}


export interface ProjectMockLine {
  text: string;
  textEn?: string;
  tone?: "cmd" | "ok" | "warn" | "muted";
}

export interface ProjectMock {
  title: string;
  lines: ProjectMockLine[];
}
