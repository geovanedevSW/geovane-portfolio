# Portfólio — Geovane

Portfólio pessoal em página única (SPA), bilíngue (pt-BR / EN), com tema claro/escuro, animações de entrada por scroll e uma nuvem 3D interativa de tecnologias. Construído com React 19, TypeScript, Vite e Tailwind CSS v4.

![Hero em tema escuro](docs/screenshots/hero-dark.png)

## Sumário

- [Funcionalidades](#funcionalidades)
- [Stack](#stack)
- [Começando](#começando)
- [Scripts](#scripts)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Editando o conteúdo](#editando-o-conteúdo)
- [Estilos e design tokens](#estilos-e-design-tokens)
- [Deploy](#deploy)
- [Capturas de tela](#capturas-de-tela)

## Funcionalidades

- **Seções:** Início, Sobre, Experiência, Tecnologias, Projetos e Contato.
- **Bilíngue (pt-BR / EN):** alternância de idioma que atualiza os textos e o atributo `lang` do documento, com persistência após recarregar.
- **Tema claro/escuro:** gerenciado por `next-themes`, persistido entre visitas.
- **Navegação com scroll spy:** o menu destaca a seção visível (`useScrollSpy`); no mobile, menu colapsável que fecha com `Escape`.
- **Reveal on scroll:** elementos entram com animação ao aparecer na viewport (`useRevealOnScroll`), respeitando `prefers-reduced-motion`.
- **Nuvem de tecnologias interativa:** esfera 3D de ícones (`react-icon-cloud`) carregada sob demanda (lazy) para não pesar o carregamento inicial.
- **Contato:** botão para copiar o e-mail com confirmação visual e download do currículo em PDF.
- **Componentes visuais:** botão animado (`flow-button`) e efeito *liquid glass*, com animações via `motion`.
- **Acessibilidade:** atenção a contraste nos dois temas, foco visível, alvos de toque adequados e suporte a `prefers-reduced-motion`.

## Stack

| Área | Tecnologia |
| --- | --- |
| UI | React 19, TypeScript 5.9 |
| Build | Vite 7 + `@vitejs/plugin-react` |
| Estilo | Tailwind CSS 4 (`@tailwindcss/vite`), CSS modular por seção, `class-variance-authority` |
| Animação | `motion`, CSS (`motion.css`) |
| Tema | `next-themes` |
| Ícones | SVGs próprios em `src/components/icons`, `react-icon-cloud` |
| Hospedagem | Vercel |

## Começando

**Pré-requisitos:** Node.js 20+ e npm.

```bash
npm install
npm run dev
```

A aplicação sobe em `http://localhost:5173`.

## Scripts

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento com HMR |
| `npm run build` | Type-check (`tsc -b`) e build de produção em `dist/` |
| `npm run preview` | Serve o build de produção localmente |

## Estrutura do projeto

```
├── docs/
│   └── screenshots/           # capturas usadas neste README
├── public/                    # assets estáticos (currículo, imagens, favicon)
├── src/
│   ├── components/
│   │   ├── icon-cloud/        # nuvem 3D de ícones (lazy)
│   │   ├── icons/             # ícones SVG em componentes
│   │   ├── layout/            # Navbar e Footer
│   │   ├── sections/          # uma seção da página por arquivo
│   │   └── ui/                # componentes reutilizáveis (flow-button, liquid-glass)
│   ├── data/
│   │   ├── portfolio.ts       # experiência, skills, projetos, tecnologias
│   │   └── tech-icons.ts      # slugs dos ícones da nuvem
│   ├── hooks/                 # useScrollSpy, useRevealOnScroll
│   ├── lib/utils.ts           # utilitários (ex.: cn)
│   ├── styles/                # tokens, base, motion e CSS por seção
│   ├── types/portfolio.ts     # tipos do conteúdo
│   ├── App.tsx                # composição das seções, idioma e tema
│   └── main.tsx               # ponto de entrada
├── vercel.json
└── vite.config.ts             # alias "@" → src
```

## Editando o conteúdo

Todo o conteúdo dinâmico fica em `src/data/portfolio.ts`, tipado por `src/types/portfolio.ts`. Cada item tem campos em português e um par com sufixo `En` para a versão em inglês:

```ts
{
  role: "Analista de Riscos",
  roleEn: "Risk Analyst",
  company: "Stellar Gaming",
  period: "Ago 2026 — Out 2026",
  periodEn: "Aug 2026 — Oct 2026",
  isLatest: true,
  details: "…",
  detailsEn: "…",
  tags: ["Databricks", "SQL"],
}
```

- **Experiência:** array `experience`.
- **Cards de habilidades (Sobre):** `aboutSkillCards`.
- **Projetos:** `projects` (imagens em `public/`, ex.: `project-ugc.webp`).
- **Tecnologias da nuvem:** `technologySlugs`.
- **Currículo:** substitua `public/curriculo.pdf` mantendo o nome.
- **Foto do hero:** `public/geovane-cutout.webp`.

Para adicionar uma nova seção, crie o componente em `src/components/sections/`, o CSS em `src/styles/sections/`, inclua-o em `App.tsx` e adicione o `id` em `SECTION_IDS` para que o scroll spy o reconheça.

## Estilos e design tokens

- `src/styles/tokens.css`: cores, espaçamentos e tipografia como variáveis CSS, com valores para os temas claro e escuro.
- `src/styles/base.css` e `shared.css`: reset e padrões compartilhados.
- `src/styles/motion.css`: animações e o tratamento de `prefers-reduced-motion`.
- `src/styles/sections/*.css`: estilo isolado de cada seção.

Altere os tokens antes de editar valores pontuais, para manter os dois temas consistentes.

## Deploy

O projeto está configurado para a **Vercel** (`vercel.json`): framework Vite, com rewrite de todas as rotas para `index.html`. Basta importar o repositório na Vercel; o build usa `npm run build` e publica `dist/`.

Para outro host estático, publique o conteúdo de `dist/` e configure o fallback para `index.html`.

## Capturas de tela

| Hero (claro) | Experiência (claro) |
| --- | --- |
| ![Hero claro](docs/screenshots/hero-light.png) | ![Experiência](docs/screenshots/experience-light.png) |

| Tecnologias (hover) | Contato (e-mail copiado) |
| --- | --- |
| ![Tecnologias](docs/screenshots/technology-hover.png) | ![Contato](docs/screenshots/contact-copied.png) |
