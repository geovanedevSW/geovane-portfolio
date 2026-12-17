import type { ExperienceItem, SkillCard, ProjectItem } from "@/types/portfolio";
import { createElement } from "react";
import { techGroupsData } from "@/data/tech-icons";

export const experience: ExperienceItem[] = [
  {
    role: "Analista de Riscos",
    roleEn: "Risk Analyst",
    company: "Stellar Gaming",
    location: "Belo Horizonte, MG",
    period: "Ago 2026 — Out 2026",
    periodEn: "Aug 2026 — Oct 2026",
    isLatest: true,
    details: "Consultas SQL no Databricks, investigação de padrões e automação de tarefas recorrentes.",
    detailsEn: "SQL queries on Databricks, pattern investigation, and recurrent task automation.",
    tags: ["Databricks", "SQL", "Automação", "Análise de Dados"],
  },
  {
    role: "Analista de Marketing Júnior",
    roleEn: "Junior Marketing Analyst",
    company: "Stellar Gaming",
    location: "Belo Horizonte, MG",
    period: "Jan 2025 — Ago 2026",
    periodEn: "Jan 2025 — Aug 2026",
    details: "Desenvolvimento e manutenção de páginas e landing pages com HTML, CSS e JavaScript via CMS.",
    detailsEn: "Development and maintenance of landing pages and websites with HTML, CSS, and JavaScript via CMS.",
    tags: ["JavaScript", "HTML5 & CSS3", "CMS", "Landing Pages"],
  },
  {
    role: "Analista de Sistemas Júnior",
    roleEn: "Junior Systems Analyst",
    company: "Stellar Gaming",
    location: "Belo Horizonte, MG",
    period: "Mai 2024 — Jan 2025",
    periodEn: "May 2024 — Jan 2025",
    details: "Levantamento de requisitos, documentação de regras de negócio, homologações e investigação de falhas.",
    detailsEn: "Requirements gathering, business rules documentation, QA homologations, and failure troubleshooting.",
    tags: ["Regras de Negócio", "QA & Homologação", "SQL", "Requisitos"],
  },
  {
    role: "Assistente de TI",
    roleEn: "IT Assistant",
    company: "Stellar Gaming",
    location: "Belo Horizonte, MG",
    period: "Mai 2023 — Mai 2024",
    periodEn: "May 2023 — May 2024",
    details: "Testes funcionais, identificação de bugs, desenvolvimento de páginas web e suporte técnico N2.",
    detailsEn: "Functional testing, bug diagnosis, web page development, and Tier 2 technical support.",
    tags: ["Testes Funcionais", "Web Dev", "Suporte N2", "Troubleshooting"],
  },
  {
    role: "Jovem Aprendiz em Suporte de TI",
    roleEn: "IT Support Apprentice",
    company: "Assprom",
    location: "Belo Horizonte, MG",
    period: "Jan 2022 — Fev 2023",
    periodEn: "Jan 2022 — Feb 2023",
    details: "Suporte a usuários e apoio à instalação e manutenção de equipamentos.",
    detailsEn: "End-user support and hardware/software maintenance assistance.",
    tags: ["Suporte ao Usuário", "Hardware", "Manutenção Preventiva"],
  },
];

export const aboutSkillCards: SkillCard[] = [
  {
    title: "Frontend",
    icon: (
      createElement("svg", {
        width: "15",
        height: "15",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
      },
        createElement("polyline", { points: "16 18 22 12 16 6" }),
        createElement("polyline", { points: "8 6 2 12 8 18" })
      )
    ),
    tags: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5 & CSS3"],
  },
  {
    title: "Backend & APIs",
    icon: (
      createElement("svg", {
        width: "15",
        height: "15",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
      },
        createElement("rect", { width: "20", height: "8", x: "2", y: "2", rx: "2", ry: "2" }),
        createElement("rect", { width: "20", height: "8", x: "2", y: "14", rx: "2", ry: "2" }),
        createElement("line", { x1: "6", x2: "6.01", y1: "6", y2: "6" }),
        createElement("line", { x1: "6", x2: "6.01", y1: "18", y2: "18" })
      )
    ),
    tags: ["Node.js", "Express", "APIs RESTful", "MongoDB", "PostgreSQL"],
  },
  {
    title: "Dados & Qualidade",
    titleEn: "Data & Quality",
    icon: (
      createElement("svg", {
        width: "15",
        height: "15",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
      },
        createElement("ellipse", { cx: "12", cy: "5", rx: "9", ry: "3" }),
        createElement("path", { d: "M3 5V19A9 3 0 0 0 15 21.8" }),
        createElement("path", { d: "M3 12A9 3 0 0 0 15 14.8" }),
        createElement("path", { d: "m16 19 2 2 4-4" })
      )
    ),
    tags: ["SQL", "Databricks", "Git", "Postman", "Testes funcionais"],
    tagsEn: ["SQL", "Databricks", "Git", "Postman", "Functional testing"],
  },
];

export const projects: ProjectItem[] = [
  {
    title: "Portfólio UGC & Creator",
    titleEn: "UGC & Creator Portfolio",
    kind: "Site em produção",
    kindEn: "Live website",
    description: "Portfólio web moderno e responsivo desenvolvido para criador de conteúdo UGC, com layout fluido e foco em conversão.",
    descriptionEn: "Modern and responsive web portfolio built for UGC creators, featuring fluid layout and conversion focus.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://www.jhenifernogueira.com.br/",
    githubUrl: "https://github.com/geovanedevSW/portfolio-jn-ugc",
    link: "https://www.jhenifernogueira.com.br/",
    image: "/project-ugc.webp",
  },
  {
    title: "Stoqia API",
    titleEn: "Stoqia API",
    kind: "API REST · Back-end",
    kindEn: "REST API · Back-end",
    description: "API REST de controle de estoque com transferências entre depósitos. Usa transações ACID, lock pessimista no PostgreSQL e idempotência para impedir saldo negativo e race conditions.",
    descriptionEn: "Inventory REST API with transfers between warehouses. Uses ACID transactions, pessimistic locking in PostgreSQL, and idempotency keys to prevent negative stock and race conditions.",
    tags: ["NestJS", "TypeScript", "PostgreSQL", "Docker", "Jest"],
    githubUrl: "https://github.com/geovanedevSW/stoqia-api",
    link: "https://github.com/geovanedevSW/stoqia-api",
    mock: {
      title: "stoqia-api — transfers",
      lines: [
        { text: "POST /transfers  A → B  qty 1", tone: "cmd" },
        { text: "POST /transfers  A → C  qty 1", tone: "cmd" },
        { text: "201 Created · lock FOR UPDATE", tone: "ok" },
        { text: "422 Estoque insuficiente", textEn: "422 Insufficient stock", tone: "warn" },
      ],
    },
  },
  {
    title: "Prospec Engine",
    titleEn: "Prospec Engine",
    kind: "Plataforma Full Stack",
    kindEn: "Full Stack platform",
    description: "Plataforma full stack de prospecção de comércios locais: coleta dados do Google Maps, qualifica leads, gera protótipos de site e conduz a abordagem pelo WhatsApp.",
    descriptionEn: "Full stack prospecting platform for local businesses: collects Google Maps data, qualifies leads, generates website prototypes, and runs outreach over WhatsApp.",
    tags: ["React", "Node.js", "Express", "SQLite", "TypeScript"],
    githubUrl: "https://github.com/geovanedevSW/prospec-engine",
    link: "https://github.com/geovanedevSW/prospec-engine",
    mock: {
      title: "prospec-engine",
      lines: [
        { text: "discover --niche barbearia", textEn: "discover --niche barbershop", tone: "cmd" },
        { text: "38 leads · 12 sem site", textEn: "38 leads · 12 without website", tone: "muted" },
        { text: "protótipo gerado e publicado", textEn: "prototype generated and deployed", tone: "ok" },
        { text: "WhatsApp: abordagem enviada", textEn: "WhatsApp: outreach sent", tone: "ok" },
      ],
    },
  },
];

// O globo mostra exatamente as tecnologias declaradas nos chips (tech-icons.ts).
export const technologySlugs = techGroupsData.flatMap((group) => group.items.map((item) => item.slug));

