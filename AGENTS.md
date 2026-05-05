# AGENTS.md

Website académico científico de página única (SPA) sobre microbioma e sistema imunitário. Construído com TanStack Start e Netlify.

## Project Overview

Plataforma de aprendizagem científica interativa sobre interações microbiota–sistema imunitário, dirigida a estudantes de medicina e ciências biomédicas. Sem IA, sem base de dados — conteúdo estático com interatividade React pura.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + CSS custom |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
src/
├── routes/
│   ├── __root.tsx   # HTML shell, meta tags, Google Fonts (Inter + Merriweather)
│   └── index.tsx    # Toda a aplicação: 11 secções académicas + componentes interativos
├── styles.css       # Tailwind + animações scroll, tooltips CSS, quiz states
└── router.tsx       # TanStack Router config
```

## Key Concepts

### File-Based Routing (TanStack Router)

Routes are defined by files in `src/routes/`:

- `__root.tsx` - Root layout wrapping all pages
- `index.tsx` - Route for `/`
- `api.*.ts` - Server API endpoints (e.g., `api.resume-chat.ts` → `/api/resume-chat`)

### Component Architecture (all in `src/routes/index.tsx`)

- `Tooltip` — tooltip CSS puro com dicionário de termos científicos (`terms` object)
- `FadeSection` — wrapper com IntersectionObserver para fade-in por scroll
- `Section` — wrapper de secção com badge numerado e título
- `PathwayDiagram` — SVG interativo: nós clicáveis → painel de explicação
- `MicrobiomeExplorer` — barras comparativas saudável vs. disbiose com toggle
- `Quiz` — 5 perguntas com progresso, explicação pós-resposta, feedback final
- `CriticalThinking` — afirmações científicas com agree/disagree e análise fundamentada

## Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite plugins: TanStack Start, Netlify, Tailwind, Content Collections |
| `tsconfig.json` | TypeScript config with `@/*` path alias for `src/*` |
| `netlify.toml` | Build command, output directory, dev server settings |
| `content-collections.ts` | Zod schemas for jobs and education frontmatter |
| `styles.css` | Tailwind imports + CSS custom properties (oklch colors) |

## Development Commands

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview production build
```

## Conventions

### Naming
- Components: PascalCase
- Utilities/hooks: camelCase
- Routes: kebab-case files

### Styling
- Tailwind CSS utility classes
- `cn()` helper for conditional class merging
- CSS variables for theme tokens in `styles.css`

### TypeScript
- Strict mode enabled
- Import paths use `@/` alias
- Zod for runtime validation
- Type-only imports with `type` keyword

### State Management
- React hooks for local state
- Zustand if you need it for global state
### Marketing Site with AI Assistant

Marketing site with TanStack AI chat assistant. No Stripe checkout.

**AI tools available:**
- `getProducts` - Get all products from catalog
- `recommendProduct` - Display product recommendation card (MUST use for recommendations)

**Components:** ProductAIAssistant, ProductRecommendation

**Dependencies:** @tanstack/ai, streamdown

## Environment Variables

Nenhuma necessária (site estático, sem IA, sem base de dados). Para adicionar IA, configurar `ANTHROPIC_API_KEY` no painel Netlify.
